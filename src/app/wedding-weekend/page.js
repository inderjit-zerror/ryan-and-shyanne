import { WeddingWeekendDay, WeddingWeekendMap, WeddingWeekendWelcome } from "@/components/sections/wedding-weekend";
import JsonLd from "@/components/seo/JsonLd";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/wedding-weekend");

export default function WeddingWeekendPage() {
  return (
    <>
      <JsonLd data={pageSchema("/wedding-weekend")} />
      <WeddingWeekendWelcome />
      <WeddingWeekendMap />
      <WeddingWeekendDay />
    </>
  );
}
