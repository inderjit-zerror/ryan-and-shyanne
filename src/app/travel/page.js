import { TravelGettingThere, TravelHotels, TravelIntro, TravelShuttle } from "@/components/sections/travel";
import JsonLd from "@/components/seo/JsonLd";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/travel");

export default function TravelPage() {
  return (
    <>
      <JsonLd data={pageSchema("/travel")} />
      <TravelIntro />
      <TravelGettingThere />
      <TravelHotels />
      <TravelShuttle />
    </>
  );
}
