import { Fragment } from "react";
import { siteConfig } from "@/config/site";

/** "The wedding of" · the couple's names in calligraphy · the date and place */
export default function HomeHero() {
  const { eyebrow, couple, month, days, year, place } = siteConfig.event;

  return (
    <section className="pt-header">
      <div className="container flex flex-col items-center pt-20 text-center md:pt-40">
        <p data-landing-item className="text-label-lg text-ink">
          {eyebrow}
        </p>

        <h1 data-landing-item className="mt-5 text-script text-accent md:mt-12.5">
          {couple.join(" & ")}
        </h1>

        <p data-landing-item className="text-label-lg mt-5 text-ink md:mt-12.5">
          <time dateTime={siteConfig.event.start.slice(0, 10)}>
            {month}{" "}
            {days.map(({ day, ordinal }, i) => (
              <Fragment key={day}>
                {i > 0 && " & "}
                {day}
                <sup>{ordinal}</sup>
              </Fragment>
            ))}
            , {year}
          </time>
          <br />
          {place}
        </p>
      </div>
    </section>
  );
}
