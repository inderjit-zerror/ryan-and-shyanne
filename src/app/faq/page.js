import JsonLd from "@/components/seo/JsonLd";
import ComingSoon from "@/components/ui/ComingSoon";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/faq");

// Holding page — the designed sections go in src/components/sections/faq/
export default function FaqPage() {
  return (
    <>
      <JsonLd data={pageSchema("/faq", { type: "WebPage" })} />
      <ComingSoon title="Questions">Answers to the questions we hear most will be gathered here soon.</ComingSoon>
    </>
  );
}
