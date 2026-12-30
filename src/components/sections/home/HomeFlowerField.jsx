import Image from "next/image";
import { FIELD, flowers } from "@/data/flowers";

/*
 * The field of watercolour flowers that opens the home page, laid out as in the design's
 * 1440 × 1018 frame (positions are percentages of it, so it scales with the screen). Each flower
 * is its own layer: HomeReveal fades the wrappers out one by one on scroll, in the order of
 * `at`; the image inside blooms in once on load (CSS, see "Landing" in globals.css).
 */

const pct = (value, of) => `${((value / of) * 100).toFixed(3)}%`;

/** The field is as wide as the screen, or wider when the screen is taller than the frame */
const sizes = (width) => {
  const share = (width / FIELD.width) * 100;
  return `(max-aspect-ratio: ${FIELD.width}/${FIELD.height}) ${((share * FIELD.width) / FIELD.height).toFixed(1)}vh, ${share.toFixed(1)}vw`;
};

export default function HomeFlowerField() {
  return (
    <div data-flower-field>
      {flowers.map((flower) => (
        <div
          key={flower.id}
          data-flower
          data-at={flower.at}
          data-dx={flower.drift[0]}
          data-dy={flower.drift[1]}
          data-turn={flower.turn}
          style={{
            left: pct(flower.x, FIELD.width),
            top: pct(flower.y, FIELD.height),
            width: pct(flower.width, FIELD.width),
            aspectRatio: `${flower.intrinsic[0]} / ${flower.intrinsic[1]}`,
          }}
        >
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
