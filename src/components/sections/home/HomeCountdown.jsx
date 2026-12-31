"use client";

import Image from "next/image";
import { Fragment, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";

/*
 * Days · hours · minutes until the ceremony (siteConfig.event.start). The server can't know
 * the visitor's "now", so it renders dashes and the figures appear on hydration; after that the
 * clock is re-read every second but only re-renders when the minute changes. `start` carries
 * Nice's UTC offset, so every visitor sees the same time left, wherever they are.
 */

const TARGET = new Date(siteConfig.event.start).getTime();

const subscribe = (onTick) => {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
};
/** Whole minutes left: a minute that has begun to run out no longer counts */
const minutesLeft = () => Math.max(0, Math.floor((TARGET - Date.now()) / 60_000));
const unknown = () => null;

const pad = (value) => String(value).padStart(2, "0");

export default function HomeCountdown() {
  const left = useSyncExternalStore(subscribe, minutesLeft, unknown);

  const units = [
    { label: "Days", value: left === null ? null : Math.floor(left / 1440) },
    { label: "Hours", value: left === null ? null : Math.floor((left % 1440) / 60) },
    { label: "Minutes", value: left === null ? null : left % 60 },
  ];

  return (
    <section className="relative overflow-hidden pt-20 pb-36 md:pt-38 md:pb-48">
      <div className="container flex flex-col items-center text-center">
        <div
          data-landing-item
          role="timer"
          aria-label="Time until the wedding"
          className="flex items-start justify-center text-muted"
        >
          {units.map(({ label, value }, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <span aria-hidden="true" className="flex w-5 justify-center opacity-80 md:w-20">
                  <span className="text-count">:</span>
                </span>
              )}
              <p className="flex w-24 flex-col items-center md:w-40">
                <span className="text-count opacity-85">{value === null ? "––" : pad(value)}</span>
                <span className="text-label mt-2 opacity-75">{label}</span>
              </p>
            </Fragment>
          ))}
        </div>

        <p data-landing-item className="text-label-lg mt-8 text-muted opacity-75">
          Until the wedding
        </p>
      </div>

      {/* Two sprays from the flower field, tucked into the bottom corners (placed in globals.css) */}
      <div data-landing-item aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/home/flowers/corner-left.webp"
          alt=""
          width={720}
          height={567}
          sizes="(min-width: 48rem) 17vw, 36vw"
          data-corner-flower="left"
        />
        <Image
          src="/images/home/flowers/corner-right.webp"
          alt=""
          width={720}
          height={627}
          sizes="(min-width: 48rem) 18vw, 38vw"
          data-corner-flower="right"
        />
      </div>
    </section>
  );
}
