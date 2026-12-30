import JsonLd from "@/components/seo/JsonLd";
import ComingSoon from "@/components/ui/ComingSoon";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/wedding-weekend");

// Holding page — the designed sections go in src/components/sections/wedding-weekend/
export default function WeddingWeekendPage() {
  return (
    <>
      <JsonLd data={pageSchema("/wedding-weekend", { type: "WebPage" })} />
      <ComingSoon title="Wedding Weekend">
        The full schedule for welcome drinks in Nice and the wedding day at Villa Ephrussi de Rothschild will be shared
        here soon.
      </ComingSoon>
    </>
  );
}
