import Image from "next/image";
import { FADE_LENGTH, FADE_SPREAD, FIELD, flowers } from "@/data/flowers";

/*
 * The field of watercolour flowers that opens the home page. The arrangement is the design's
 * 1440 × 1018 frame, spread over the whole screen: each flower's centre is a percentage of the
 * field, so the full composition shows on any screen shape, while its size follows both sides of
 * the screen and never distorts (the maths is in "Landing" in globals.css).
 *
 * Each flower is its own layer: the wrappers fade out one by one on scroll, in the order of `at`
 * (a scroll-driven CSS animation, or HomeReveal in browsers without those); the image inside
 * blooms in once on load (CSS).
 */

const pct = (value, of) => `${((value / of) * 100).toFixed(3)}%`;

/** Same sum as --flower-unit in globals.css: the average of the field's two scales */
const sizes = (width) => {
  const perWidth = (width * 50) / FIELD.width;
  const perHeight = (width * 50) / FIELD.height;
  return `(max-aspect-ratio: 8/10) ${(perWidth * 0.8 + perHeight).toFixed(1)}vh, calc(${perWidth.toFixed(1)}vw + ${perHeight.toFixed(1)}vh)`;
};

/** Centre of the flower's box on the field, its width in frame px and its height as a share of that */
const place = ({ x, y, width, intrinsic: [w, h] }) => {
  const ratio = h / w;
  return {
    "--x": pct(x + width / 2, FIELD.width),
    "--y": pct(y + (width * ratio) / 2, FIELD.height),
    "--w": width,
    "--ratio": ratio.toFixed(4),
  };
};

/** When the flower leaves, as shares of the runway, and where it drifts to meanwhile */
const leave = ({ at, drift: [x, y], turn }) => ({
  "--from": (at * FADE_SPREAD).toFixed(4),
  "--to": (at * FADE_SPREAD + FADE_LENGTH).toFixed(4),
  "--drift-x": `${x}%`,
  "--drift-y": `${y}%`,
  "--drift-turn": `${turn}deg`,
});

export default function HomeFlowerField() {
  return (
    <div data-flower-field>
      {flowers.map((flower) => (
        <div key={flower.id} data-flower style={{ ...place(flower), ...leave(flower) }}>
          <Image
            src={flower.src}
            alt=""
            fill
            sizes={sizes(flower.width)}
            loading="eager"
            draggable={false}
            style={{
              "--bloom": `${flower.bloom}ms`,
              rotate: flower.rotate ? `${flower.rotate}deg` : undefined,
              scale: flower.flip ? "-1 1" : undefined,
            }}
          />
        </div>
      ))}
    </div>
  );
}
