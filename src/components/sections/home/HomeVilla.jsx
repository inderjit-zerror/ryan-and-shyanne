import Image from "next/image";
import { siteConfig } from "@/config/site";

/**
 * The venue in watercolour — the page's one big illustration. It waits behind the flowers, so it
 * loads straight away but lets them go first.
 */
export default function HomeVilla() {
  return (
    <section className="container pt-16 md:pt-30">
      <div data-landing-item className="mx-auto w-full max-w-176">
        <Image
          src="/images/home/villa.webp"
          alt={`Watercolour of ${siteConfig.event.venue}, the pink villa in ${siteConfig.event.place} where the wedding takes place`}
          width={1800}
          height={902}
          sizes="(min-width: 48rem) 49vw, 92vw"
          loading="eager"
          fetchPriority="low"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
