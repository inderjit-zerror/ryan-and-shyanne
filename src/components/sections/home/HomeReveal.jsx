"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import HomeScrollCue from "./HomeScrollCue";

/*
 * The landing choreography. The page opens on a field of flowers (`veil`) fixed over the screen;
 * the content (`children`) is held in place underneath for one "runway" of scrolling while:
 *
 *   1. the flowers leave one by one, each on its own cue, as the visitor scrolls. Browsers with
 *      scroll-driven animations do this in CSS, off the main thread ("Landing" in globals.css),
 *      which is what keeps it smooth on slow devices; the others get the same thing from GSAP
 *   2. past REVEAL_AT the navbar and each element marked data-landing-item settle into place
 *   3. the runway ends and the page scrolls on as usual
 *
 * Scrolling back up plays it all in reverse. `data-landing` on the root is what globals.css
 * reads to hold the navbar back (veiled), keep it still (revealed) and release it (past).
 */

/** Must match the @supports condition around flower-clear in globals.css */
const CSS_SCROLL_ANIMATION = "(animation-timeline: scroll()) and (animation-range: 0px 1px)";
/** Share of the runway over which the scroll button fades */
const CUE_FADE = 0.05;
/** Point on the runway where the content starts to arrive — the last flowers are still leaving */
const REVEAL_AT = 0.58;
/** Pixels scrolled beyond the runway before the navbar goes back to hiding on scroll */
const PAST_AFTER = 96;
/** Seconds the scroll button takes to glide through the flowers; scrolling by hand interrupts it */
const GLIDE = 3.6;
const glideEase = gsap.parseEase("sine.inOut");

const ENTER = { autoAlpha: 1, y: 0, duration: 1.4, ease: "power3.out" };

export default function HomeReveal({ veil, children }) {
  const root = useRef(null);
  const [phase, setPhase] = useState("veiled");

  useGSAP(
    () => {
      const el = root.current;
      const stage = el.querySelector("[data-landing-stage]");
      const runway = el.querySelector("[data-landing-runway]");
      const cue = el.querySelector("[data-landing-cue]");
      const flowers = gsap.utils.toArray("[data-flower]", el);
      const items = gsap.utils.toArray("[data-landing-item]", el);
      const runwayLength = () => runway.offsetHeight;

      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" },
        ({ conditions }) => {
          const { motion } = conditions;
          const from = { autoAlpha: 0, y: motion ? 26 : 0 };

          const scrubOver = (share) => ({
            trigger: el,
            start: "top top",
            end: () => `+=${runwayLength() * share}`,
            scrub: motion ? 0.9 : true,
            invalidateOnRefresh: true,
          });

          gsap.to(cue, { autoAlpha: 0, ease: "none", scrollTrigger: scrubOver(CUE_FADE) });

          // 1. Flowers, where CSS can't: one scrubbed timeline as long as the runway, a cue per flower
          if (!CSS.supports(CSS_SCROLL_ANIMATION)) {
            const clearing = gsap.timeline({ scrollTrigger: scrubOver(1) });

            flowers.forEach((flower) => {
              const read = (name) => parseFloat(flower.style.getPropertyValue(name));
              const at = read("--from");
              const duration = read("--to") - at;
              clearing.to(flower, { autoAlpha: 0, duration, ease: "power1.inOut" }, at);
              if (!motion) return;
              // A little lift as it goes: drifts off its spot, away from the centre of the field
              clearing.to(
                flower,
                {
                  scale: 1.14,
                  xPercent: read("--drift-x"),
                  yPercent: read("--drift-y"),
                  rotation: read("--drift-turn"),
                  duration,
                  ease: "power1.in",
                },
                at,
              );
            });
            // Pad to the full runway, so the content rests on screen before the page moves on
            clearing.to({}, { duration: 1 - clearing.duration() });
          }

          // 2. Content: what fits on the first screen arrives together, in order; the rest
          //    waits until it is actually scrolled to (the runway pushes that further down)
          //    Where an item sits in the stage, whatever the scroll position or its own offset.
          const topOf = (item) =>
            item.getBoundingClientRect().top - stage.getBoundingClientRect().top - Number(gsap.getProperty(item, "y"));
          const first = items.filter((item) => topOf(item) < window.innerHeight * 0.86);
          const later = items.filter((item) => !first.includes(item));

          const arrival = gsap.timeline({ paused: true }).fromTo(first, from, { ...ENTER, stagger: 0.16 }, 0.15);

          ScrollTrigger.create({
            trigger: el,
            start: () => `top+=${runwayLength() * REVEAL_AT} top`,
            // "past" only once the page has really moved on: where everything fits on one screen
            // there is nothing left to scroll, and the navbar should stay
            end: () => `top+=${runwayLength() + PAST_AFTER} top`,
            onEnter: () => {
              setPhase("revealed");
              arrival.timeScale(1).play();
            },
            onLeave: () => setPhase("past"),
            onEnterBack: () => setPhase("revealed"),
            onLeaveBack: () => {
              setPhase("veiled");
              arrival.timeScale(2).reverse();
            },
          });

          later.forEach((item) => {
            gsap.fromTo(item, from, {
              ...ENTER,
              scrollTrigger: {
                trigger: el,
                start: () =>
                  `top+=${Math.max(runwayLength() * REVEAL_AT, topOf(item) + runwayLength() - window.innerHeight * 0.88)} top`,
                toggleActions: "play none none reverse",
              },
            });
          });
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  /** To the end of the runway: flowers gone, content settled on screen */
  const glideToContent = () => {
    const runway = root.current.querySelector("[data-landing-runway]");
    const top = root.current.getBoundingClientRect().top + window.scrollY + runway.offsetHeight;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (window.lenis) window.lenis.scrollTo(top, still ? { immediate: true } : { duration: GLIDE, easing: glideEase });
    else window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div ref={root} data-landing={phase} className="relative">
      <div data-landing-stage className="sticky top-0 min-h-svh">
        {children}
      </div>

      {/* Scroll distance spent on the reveal; the stage sticks for exactly this long */}
      <div data-landing-runway aria-hidden="true" className="h-runway" />

      <div data-landing-veil aria-hidden="true" className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
        {veil}
      </div>

      <HomeScrollCue onActivate={glideToContent} />
    </div>
  );
}
