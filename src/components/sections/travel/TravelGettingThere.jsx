import TextLink from "@/components/ui/TextLink";
import { airport, mapEmbedUrl } from "@/data/travel";

export default function TravelGettingThere() {
  return (
    <section className="container pt-section md:pt-31">
      <div className="mx-auto grid max-w-300 items-center gap-stack md:grid-cols-2 md:gap-20">
        <div className="text-center" data-reveal="stagger">
          <h2 className="text-title text-taupe">Getting to Nice</h2>
          <p className="mt-6 text-body md:leading-snug">
            <TextLink href={airport.url}>{airport.name}</TextLink> is the closest airport, conveniently located
            approximately 45 minutes by car from the hotel. For guests travelling from further afield, there are also
            excellent international connections via major European and international hubs. Paris Charles de Gaulle
            Airport (CDG) is a particularly convenient alternative, with frequent flights to Nice and a flight time of
            approximately 1.5 hours. We recommend exploring connections via other major airports, including Amsterdam,
            London, Munich, Frankfurt, Zurich, Dubai and Doha, all of which offer excellent international flight
            connections and convenient onward travel to Nice.
          </p>
        </div>

        <div data-reveal>
          <iframe
            src={mapEmbedUrl}
            title="Google map of Nice with the airport, both hotels and Villa Ephrussi de Rothschild marked"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="aspect-square w-full bg-surface md:aspect-7/4"
          />
        </div>
      </div>
    </section>
  );
}
