import DevHint from "@/components/ui/DevHint";
import TextLink from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";
import { hotels } from "@/data/travel";

/** How each hotel takes bookings: Le Negresco by form, Beau Rivage by email */
function Booking({ hotel }) {
  const email = <TextLink href={`mailto:${hotel.email}`}>{hotel.email}</TextLink>;

  if (hotel.formUrl === undefined) {
    return (
      <p>
        To reserve your room, email {email} with your arrival and departure dates. The hotel will send you a payment
        link to complete your booking.
      </p>
    );
  }

  return (
    <>
      <p>
        To reserve a room, fill out {hotel.formUrl ? <TextLink href={hotel.formUrl}>this form</TextLink> : "this form"},
        and return it directly to the hotel for reservations: {email}.
      </p>
      {!hotel.formUrl && <DevHint file="src/data/travel.js">the {hotel.name} reservation form (formUrl)</DevHint>}
    </>
  );
}

export default function TravelHotels() {
  return (
    <section className="container pt-section">
      <div className="flex flex-col items-center text-center" data-reveal="stagger">
        <h2 className="text-title text-taupe">Where to Stay</h2>
        <p className="mt-6 max-w-150 text-body md:leading-snug">
          We’ve reserved rooms for our guests at two hotels in central Nice. <br className="max-md:hidden" />
          <strong>Please mention {siteConfig.name}’s wedding when contacting either hotel.</strong>
        </p>
      </div>

      <div
        className="mx-auto mt-stack grid max-w-300 text-center max-md:divide-y max-md:divide-muted/60 md:grid-cols-2 md:divide-x md:divide-muted/60"
        data-reveal="stagger"
      >
        {hotels.map((hotel) => (
          <article
            key={hotel.name}
            className="text-body max-md:py-8 max-md:first:pt-0 max-md:last:pb-0 md:px-10 md:leading-snug"
          >
            <h3 className="secondary-font text-body font-normal tracking-normal uppercase">
              <TextLink href={hotel.url}>{hotel.name}</TextLink>
            </h3>
            <p>
              <TextLink href={hotel.mapUrl} className="decoration-transparent">
                {hotel.address}
              </TextLink>
            </p>
            <p className="mt-6 mb-6">{hotel.text}</p>
            <Booking hotel={hotel} />
          </article>
        ))}
      </div>
    </section>
  );
}
