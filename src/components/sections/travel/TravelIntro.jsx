import Flora from "@/components/ui/Flora";

export default function TravelIntro() {
  return (
    <section className="pt-page md:mt-5">
      <div className="container flex flex-col items-center text-center">
        <h1 className="sr-only">Travel & Accommodations</h1>
        <Flora
          place="travel-top"
          src="/images/travel/bouquet-pink.webp"
          width={640}
          height={558}
          sizes="(min-width: 48rem) 16vw, 38vw"
          priority
        />
        <p className="mt-10 max-w-200 text-lead md:mt-12" data-reveal>
          Thank you for making the journey to celebrate with us!
          <br className="max-md:hidden" /> We look forward to welcoming you to the French Riviera this September.
        </p>
      </div>
    </section>
  );
}
