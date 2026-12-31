import Image from "next/image";

/**
 * A loose watercolour flower or spray beside a page's content — decoration only. `place` picks
 * its size, position and turn from "Pages" in globals.css; the parent must be positioned.
 */
export default function Flora({ place, src, width, height, sizes, priority = false }) {
  return (
    <div data-flora={place} data-reveal="fade" aria-hidden="true">
      <Image src={src} alt="" width={width} height={height} sizes={sizes} priority={priority} />
    </div>
  );
}
