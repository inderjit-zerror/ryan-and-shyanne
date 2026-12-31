import Flora from "@/components/ui/Flora";
import TextLink from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";
import { villaAccessUrl } from "@/data/travel";
import { telHref } from "@/utils/format";

export default function TravelShuttle() {
  const { event, planner } = siteConfig;
  const weddingDay = event.days.at(-1);

  return (
    <section className="relative overflow-hidden pt-section pb-44 md:pb-60">
      <div className="container flex flex-col items-center text-center" data-reveal="stagger">
        <h2 className="text-title text-taupe">Private Wedding Shuttle</h2>
        <p className="mt-6 max-w-185 text-body md:leading-snug">
          On Monday, {event.month} {weddingDay.day}
          <sup>{weddingDay.ordinal}</sup>, {event.year}, we’ll provide private, round-trip transportation for our guests
          between central Nice and <TextLink href={villaAccessUrl}>{event.venue}</TextLink> in Saint-Jean-Cap-Ferrat.
        </p>
        <p className="mt-2 max-w-185 text-body md:mt-0 md:leading-snug">
          The shuttle will depart from a meeting point within walking distance of both hotels. If you prefer another
          hotel or a vacation rental, we recommend staying in the same area.
        </p>
        <p className="mt-6 text-body md:leading-snug">
          Pick-up location in Nice — TBD
          <br />
          Final shuttle from the villa — 2:00 am
        </p>
        <p className="mt-6 text-body md:leading-snug">
          Earlier return shuttles to Nice will run throughout the evening.
        </p>
        <p className="max-w-150 text-body max-md:mt-2 md:leading-snug">
          For any questions about transportation, please reach out to our planning team at{" "}
          <TextLink href={`mailto:${planner.email}`}>{planner.email}</TextLink> or by phone{" "}
          <TextLink href={telHref(planner.phone)} className="whitespace-nowrap">
            {planner.phone}
          </TextLink>
          .
        </p>
      </div>
      <Flora
        place="travel-bottom"
        src="/images/travel/bouquet-peach.webp"
        width={640}
        height={538}
        sizes="(min-width: 48rem) 16vw, 36vw"
      />
    </section>
  );
}
