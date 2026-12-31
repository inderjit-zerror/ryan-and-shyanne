import Image from "next/image";

/** The two venues on the coast, in watercolour */
export default function WeddingWeekendMap() {
  return (
    <section className="container pt-16">
      <div className="mx-auto w-full max-w-197" data-reveal>
        <Image
          src="/images/wedding-weekend/map.webp"
          alt="Watercolour map of the coast: the Anantara in Nice, for the welcome drinks, and Villa Ephrussi in Saint-Jean-Cap-Ferrat, for the wedding"
          width={1435}
          height={852}
          sizes="(min-width: 48rem) 55vw, 92vw"
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
