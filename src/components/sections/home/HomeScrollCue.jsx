"use client";

import { RiArrowDownLine } from "@remixicon/react";

/** How far the button leans towards the cursor: a share of the cursor's distance from its centre */
const PULL = 0.22;

/*
 * The "Scroll" button over the flowers. It leans towards the cursor, its green disc floods the pill
 * on hover, and a click glides to the invitation (`onActivate`). HomeReveal fades the outer
 * element out as soon as the page scrolls; the motion is in "Landing" in globals.css.
 */
export default function HomeScrollCue({ onActivate }) {
  const lean = (event) => {
    if (event.pointerType !== "mouse") return;
    const area = event.currentTarget;
    const box = area.getBoundingClientRect();
    area.style.setProperty("--lean-x", `${(event.clientX - box.left - box.width / 2) * PULL}px`);
    area.style.setProperty("--lean-y", `${(event.clientY - box.top - box.height / 2) * PULL}px`);
  };

  const settle = ({ currentTarget: area }) => {
    area.style.removeProperty("--lean-x");
    area.style.removeProperty("--lean-y");
  };

  return (
    <div
      data-landing-cue
      data-landing-veil
      onPointerMove={lean}
      onPointerLeave={settle}
      className="fixed bottom-2 left-1/2 z-60 -translate-x-1/2 p-6"
    >
      <div className="animate-cue-in">
        <button
          type="button"
          onClick={onActivate}
          data-scroll-cue
          className="group relative flex items-center gap-5 overflow-hidden rounded-full border border-accent/15 bg-paper py-1.5 pr-1.5 pl-7 text-accent shadow-cue"
        >
          {/* The disc behind the arrow; it grows to fill the pill */}
          <span
            aria-hidden="true"
            className="absolute right-1.5 size-10 rounded-full bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-900 group-focus-visible:scale-900"
          />
          <span className="relative text-label font-normal transition-colors duration-300 group-hover:text-paper group-focus-visible:text-paper">
            Scroll<span className="sr-only"> to the invitation</span>
          </span>
          <span aria-hidden="true" className="relative center size-10 overflow-hidden rounded-full text-paper">
            <span className="animate-scroll-cue">
              {/* Two arrows, one waiting above: on hover the first drops out and the second follows it in */}
              <span className="relative block transition-transform duration-700 ease-out-expo group-hover:translate-y-10 group-focus-visible:translate-y-10">
                <RiArrowDownLine className="size-4.5" />
                <RiArrowDownLine className="absolute bottom-10 left-0 size-4.5" />
              </span>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
