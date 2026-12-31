import { siteConfig } from "@/config/site";

const { days, venue, venueUrl } = siteConfig.event;

/**
 * The weekend's two events, for the Wedding Weekend page. Copy from the content document.
 * `day` comes from siteConfig.event.days, so the dates are only written once.
 */
export const welcomeDrinks = {
  title: "Welcome Drinks",
  day: days[0],
  time: "8:30pm – midnight",
  place: "Anantara Plaza Nice Hotel, Rooftop,",
  venue: { name: "SEEN by Olivier Sky Bar", url: "https://www.anantara.com/en/plaza-nice/restaurants/seen-bar" },
  dressCode: "Cocktail attire",
};

export const weddingDay = {
  title: "Wedding Day",
  day: days[1],
  // The document marks these times "need to confirm"
  schedule: [
    { time: "6:30pm", what: "ceremony", where: "Jardin florentin" },
    { time: "7–8pm", what: "cocktail hour", where: "Jardin à la française" },
    { time: "8:30–11pm", what: "dinner", where: "Jardin à la française" },
    { time: "11pm onward", what: "reception", where: "la Villa" },
  ],
  venue: { name: venue, url: venueUrl },
  dressCode: "Black tie",
  note: "P.S. The garden paths are gravel — we do not recommend high heels at this venue",
};
