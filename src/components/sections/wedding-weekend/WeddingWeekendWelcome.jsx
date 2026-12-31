import Flora from "@/components/ui/Flora";
import TextLink from "@/components/ui/TextLink";
import { welcomeDrinks } from "@/data/weekend";
import WeddingWeekendEvent from "./WeddingWeekendEvent";

export default function WeddingWeekendWelcome() {
  const { title, day, time, place, venue, dressCode } = welcomeDrinks;

  return (
    <section className="relative overflow-x-clip pt-page">
      <Flora
        place="weekend-right"
        src="/images/wedding-weekend/bougainvillea-right.webp"
        width={620}
        height={1302}
        sizes="(min-width: 48rem) 17vw, 27vw"
        priority
      />
      <div className="container">
        <h1 className="sr-only">Wedding Weekend</h1>
        <div className="md:w-[47%] md:pt-5">
          <WeddingWeekendEvent title={title} day={day}>
            <p className="mt-6 text-lead uppercase">{time}</p>
            <p className="mt-6 text-lead uppercase">
              {place}
              <br />
              <TextLink href={venue.url}>{venue.name}</TextLink>
            </p>
            <p className="mt-6 text-lead uppercase">Dress code: {dressCode}</p>
          </WeddingWeekendEvent>
        </div>
      </div>
    </section>
  );
}
