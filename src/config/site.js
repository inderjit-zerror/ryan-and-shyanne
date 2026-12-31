/*
 * site.js — the one file to edit for a new brand.
 *
 * Everything here feeds the whole site: page titles and descriptions, social cards, the
 * JSON-LD structured data Google and AI assistants read about the brand, sitemap.xml,
 * robots.txt, llms.txt, the web manifest, the generated favicon and OG image, the header
 * and footer menus, and every contact detail shown on the pages.
 *
 * Empty values are fine: they're left out of the markup and hidden on the live site
 * (in development they show as a dashed "add this" hint).
 */

// Production URL: NEXT_PUBLIC_SITE_URL, else the Vercel production domain, else local dev
const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export const siteConfig = {
  // ---------- Brand ---------------------------------------------------------------
  name: "Shyanne & Ryan",
  /** Registered company name, when it differs from the brand name */
  legalName: "Shyanne & Ryan",
  /** Other names people search for — short forms, old names, "Brand Studio" — so Google ties them to this site */
  alternateNames: ["Shy & Ry", "Ryan & Shyanne"],
  tagline: "5th & 6th September 2027, Saint-Jean-Cap-Ferrat",
  /**
   * ~150 characters: what the brand is, what it offers, where. The default meta description,
   * social card text and schema description.
   */
  description:
    "The wedding of Shyanne & Ryan — 5th & 6th September 2027 in Saint-Jean-Cap-Ferrat on the French Riviera. The weekend, travel, where to stay and RSVP.",
  /**
   * The answer you want Google's AI Overview (or ChatGPT) to give for "what is <brand>":
   * who, what, for whom, where, since when. Plain facts, 2–4 sentences, no slogans.
   * Shown on the home and about pages and in llms.txt.
   */
  summary:
    "Shyanne & Ryan are getting married on 6th September 2027 at Villa Ephrussi de Rothschild in Saint-Jean-Cap-Ferrat, France, with welcome drinks in Nice the evening before. This site has the weekend's schedule, travel and hotel details, and the RSVP.",

  url: siteUrl,
  locale: "en_US", // Open Graph locale
  language: "en", // <html lang> and schema inLanguage

  // ---------- The wedding ---------------------------------------------------------
  /** The landing page's headline, date line and countdown read these */
  event: {
    eyebrow: "The wedding of",
    couple: ["Shyanne", "Ryan"],
    /** Shown under the names; each day's ordinal is set as a superscript */
    month: "September",
    days: [
      { day: 5, ordinal: "th" },
      { day: 6, ordinal: "th" },
    ],
    year: 2027,
    place: "Saint-Jean-Cap-Ferrat, France",
    /** What the countdown runs to: the ceremony, 6:30pm in Nice (CEST, UTC+2) */
    start: "2027-09-06T18:30:00+02:00",
    venue: "Villa Ephrussi de Rothschild",
    venueUrl: "https://www.villa-ephrussi.com/",
  },
  /** The planning team: guests' contact for the shuttle (travel page) */
  planner: {
    email: "rsvp@montecarloweddings.com",
    phone: "+377 93 50 35 95",
  },

  // ---------- Assets --------------------------------------------------------------
  /** Header, footer and the logo Google shows in the brand's knowledge panel */
  logo: "/logo.svg",
  /** 1200×630 social card. "/og" is drawn from this file (src/app/og/route.js); a designed one: public/og.jpg → "/og.jpg" */
  ogImage: "/og",
  /** For the generated favicon, apple icon and social card, and the browser bar — match globals.css */
  colors: {
    background: "#faf8f2", // --color-paper (ivory)
    foreground: "#677641", // --color-accent (green) — the social card's backdrop
    accent: "#f3e9dd", // --color-surface (beige)
  },

  // ---------- SEO -----------------------------------------------------------------
  keywords: ["Shyanne and Ryan wedding", "Saint-Jean-Cap-Ferrat wedding", "Villa Ephrussi de Rothschild"],
  /** "@handle" for X / Twitter cards */
  twitterHandle: "",

  // ---------- Entity: what search engines and AI assistants learn about the brand ----
  entity: {
    /**
     * schema.org type:
     *   "Organization"        a company or brand
     *   "LocalBusiness"       a place customers visit — or a subtype: "ProfessionalService",
     *                         "Restaurant", "Store", "HealthAndBeautyBusiness", "RealEstateAgent"…
     *   "OnlineStore"         sells online
     *   "Person"              a personal portfolio (name = the person)
     */
    type: "Organization",
    /** Person: their role, e.g. "Product designer" */
    jobTitle: "",
    /** Person: where they work — ties the person to the company in Google's eyes */
    worksFor: { name: "", url: "" },
    /** A photo for the brand — Person: a portrait; LocalBusiness: the storefront. e.g. "/images/about/portrait.jpg" */
    image: "",
    foundingDate: "", // "2021" or "2021-04-15"
    /** [{ name: "Jane Doe", jobTitle: "Founder", sameAs: ["https://www.linkedin.com/in/…"] }] */
    founders: [],
    areaServed: [],
    /** Topics the brand is an authority on: ["Interior design", "Residential architecture"] */
    knowsAbout: [],
    // LocalBusiness only
    priceRange: "", // "₹₹"
    openingHours: [], // ["Mo-Fr 10:00-19:00", "Sa 10:00-14:00"]
    geo: { latitude: "", longitude: "" },
    /**
     * Other profiles of the same brand: Google Business Profile, Wikipedia, Wikidata,
     * Crunchbase, Behance… (the social links below are added automatically)
     */
    sameAs: [],
  },

  // ---------- Contact -------------------------------------------------------------
  contact: {
    email: "",
    phone: "", // international format: "+91 98765 43210"
    whatsapp: "", // digits with country code: "919876543210"
    hours: "", // "Mon–Sat, 10:00–19:00 IST"
  },
  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "", // ISO code
  },
  /** Google Maps link to the address */
  mapUrl: "",

  socials: {
    instagram: "",
    linkedin: "",
    facebook: "",
    x: "",
    youtube: "",
    behance: "",
    dribbble: "",
    pinterest: "",
    github: "",
  },
};

/**
 * Every page of the site. Drives each page's <title> and meta description (createPageMetadata),
 * sitemap.xml, llms.txt, breadcrumbs and — through `nav` / `legal` — the menus.
 *
 * Add a page: add it here, then create src/app/<path>/page.js and src/components/sections/<page>/.
 *   schemaType  WebPage type for structured data: "AboutPage", "ContactPage", "CollectionPage"…
 *   nav         listed in the header, mobile menu and footer
 *   cta         with nav: shown as the outlined button instead of a plain link
 *   legal       listed in the footer's bottom bar (privacy, terms)
 *   noIndex     kept out of search results and the sitemap
 */
export const siteRoutes = [
  {
    path: "/",
    label: "Home",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    path: "/wedding-weekend",
    label: "Wedding Weekend",
    title: "Wedding Weekend",
    description:
      "Welcome drinks in Nice on 5th September and the wedding day at Villa Ephrussi de Rothschild on 6th September 2027.",
    priority: 0.8,
    changeFrequency: "monthly",
    nav: true,
    noIndex: true, // until the couple confirm the schedule
  },
  {
    path: "/travel",
    label: "Travel & Accommodations",
    title: "Travel & Accommodations",
    description: "Getting to Nice, where to stay and the private wedding shuttle to Saint-Jean-Cap-Ferrat.",
    priority: 0.8,
    changeFrequency: "monthly",
    nav: true,
    noIndex: true,
  },
  {
    path: "/faq",
    label: "FAQ",
    title: "FAQ",
    description: `Answers to common questions about ${siteConfig.name}'s wedding weekend.`,
    priority: 0.6,
    changeFrequency: "monthly",
    schemaType: "FAQPage",
    nav: true,
    noIndex: true,
  },
  {
    path: "/rsvp",
    label: "RSVP",
    title: "RSVP",
    description: `Let ${siteConfig.name} know whether you can join them.`,
    priority: 0.6,
    changeFrequency: "monthly",
    nav: true,
    /** Drawn as the outlined button at the end of the menu */
    cta: true,
    noIndex: true,
  },
];

/** Never crawled (robots.txt) */
export const privatePaths = ["/api/"];

const toLink = ({ label, path }) => ({ label, href: path });

export const navigation = {
  /**
   * Header, mobile menu and footer. For a one-page site, list section anchors instead:
   * [{ label: "Work", href: "/#work" }, { label: "Contact", href: "/#contact" }]
   */
  main: siteRoutes.filter((route) => route.nav && !route.cta).map(toLink),
  /** The outlined button after the links (RSVP) */
  cta: siteRoutes.filter((route) => route.nav && route.cta).map(toLink)[0],
  /** Footer bottom bar */
  legal: siteRoutes.filter((route) => route.legal).map(toLink),
};
