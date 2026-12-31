import { siteConfig } from "@/config/site";

/** One event: its name in calligraphy, the date, then its details in centred capitals */
export default function WeddingWeekendEvent({ title, day, children }) {
  const { month, year, start } = siteConfig.event;
  const isoDate = `${start.slice(0, 8)}${String(day.day).padStart(2, "0")}`;

  return (
    <div className="flex flex-col items-center text-center" data-reveal="stagger">
      <h2 className="text-script-sm whitespace-nowrap text-accent">{title}</h2>
      <p className="mt-2 text-lead uppercase">
        <time dateTime={isoDate}>
          {month} {day.day}
          <sup>{day.ordinal}</sup>, {year}
        </time>
      </p>
      {children}
    </div>
  );
}
