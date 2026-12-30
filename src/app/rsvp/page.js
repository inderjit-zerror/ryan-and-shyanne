import JsonLd from "@/components/seo/JsonLd";
import ComingSoon from "@/components/ui/ComingSoon";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/rsvp");

// Holding page — the designed sections go in src/components/sections/rsvp/
export default function RsvpPage() {
  return (
    <>
      <JsonLd data={pageSchema("/rsvp", { type: "WebPage" })} />
      <ComingSoon title="RSVP">Invitations are on their way. You will be able to reply here soon.</ComingSoon>
    </>
  );
}
