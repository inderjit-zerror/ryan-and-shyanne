import Flora from "@/components/ui/Flora";
import TextLink from "@/components/ui/TextLink";
import { weddingDay } from "@/data/weekend";
import WeddingWeekendEvent from "./WeddingWeekendEvent";

export default function WeddingWeekendDay() {
  const { title, day, ceremony, after, venue, dressCode, note } = weddingDay;

  return (
    <section className="relative overflow-hidden pt-16 pb-60 md:pb-36">
      <Flora
        place="weekend-left"
        src="/images/wedding-weekend/bougainvillea-left.webp"
        width={820}
        height={479}
        sizes="(min-width: 48rem) 22vw, 42vw"
      />
      <div className="container">
        <div className="ml-auto md:w-[47%]">
          <WeddingWeekendEvent title={title} day={day}>
            <p className="mt-6 text-lead uppercase">
              {ceremony}
              <br />
              {after}
            </p>
            <p className="mt-6 text-lead uppercase">
              <TextLink href={venue.url} className="decoration-transparent">
                {venue.name}
              </TextLink>
            </p>
            <p className="mt-6 text-lead uppercase">Dress code: {dressCode}</p>
            <p className="mt-1 text-body text-balance uppercase">{note}</p>
          </WeddingWeekendEvent>
        </div>
      </div>
    </section>
  );
}
