import { FaqList } from "@/components/sections/faq";
import JsonLd from "@/components/seo/JsonLd";
import { answeredFaqs } from "@/data/faqs";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/faq");

export default function FaqPage() {
  return (
    <>
      {/* An FAQPage only once there are answers to publish */}
      <JsonLd data={pageSchema("/faq", { faqs: answeredFaqs, type: "WebPage" })} />
      <FaqList />
    </>
  );
}
