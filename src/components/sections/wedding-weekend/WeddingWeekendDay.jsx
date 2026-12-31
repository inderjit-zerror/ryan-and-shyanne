import Flora from "@/components/ui/Flora";
import TextLink from "@/components/ui/TextLink";
import { weddingDay } from "@/data/weekend";
import WeddingWeekendEvent from "./WeddingWeekendEvent";

export default function WeddingWeekendDay() {
  const { title, day, schedule, venue, dressCode, note } = weddingDay;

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
            <ul className="mt-6 flex flex-col text-lead uppercase max-md:gap-3">
              {schedule.map(({ time, what, where }) => (
                <li key={time}>
                  {time} {what} <span className="max-md:block">({where})</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lead uppercase">
              <TextLink href={venue.url}>{venue.name}</TextLink>
            </p>
            <p className="mt-6 text-lead uppercase">Dress code: {dressCode}</p>
            <p className="mt-1 text-body text-balance uppercase">{note}</p>
          </WeddingWeekendEvent>
        </div>
      </div>
    </section>
  );
}
