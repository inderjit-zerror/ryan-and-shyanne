import { HomeCountdown, HomeFlowerField, HomeHero, HomeReveal, HomeVilla } from "@/components/sections/home";
import JsonLd from "@/components/seo/JsonLd";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageSchema("/")} />
      {/* The flowers cover the screen first and clear on scroll to uncover the sections inside */}
      <HomeReveal veil={<HomeFlowerField />}>
        <HomeHero />
        <HomeVilla />
        <HomeCountdown />
      </HomeReveal>
    </>
  );
}
