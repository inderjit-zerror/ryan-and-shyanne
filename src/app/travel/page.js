import JsonLd from "@/components/seo/JsonLd";
import ComingSoon from "@/components/ui/ComingSoon";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/travel");

// Holding page — the designed sections go in src/components/sections/travel/
export default function TravelPage() {
  return (
    <>
      <JsonLd data={pageSchema("/travel", { type: "WebPage" })} />
      <ComingSoon title="Travel & Stay">
        How to reach Nice, where to stay and the private wedding shuttle — all the details will be here soon.
      </ComingSoon>
    </>
  );
}
