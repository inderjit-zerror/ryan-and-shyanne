import { siteConfig } from "@/config/site";

const { days, venue, venueUrl } = siteConfig.event;

/**
 * The weekend's two events, for the Wedding Weekend page. Copy from the content document.
 * `day` comes from siteConfig.event.days, so the dates are only written once.
 */
export const welcomeDrinks = {
  title: "Welcome Drinks",
  day: days[0],
  time: "8:30 pm onwards",
  place: "Anantara Plaza Nice Hotel,",
  floor: "Rooftop,",
  venue: { name: "SEEN by Olivier Sky Bar", url: "https://www.anantara.com/en/plaza-nice/restaurants/seen-bar" },
  dressCode: "Cocktail attire",
};

export const weddingDay = {
  title: "Wedding Day",
  day: days[1],
  ceremony: "6:30pm ceremony (Jardin florentin)",
  after: "Followed by dinner, drinks & dancing",
  venue: { name: venue, url: venueUrl },
  dressCode: "Black tie",
  note: "P.S: We do not recommend high heels at this venue",
};
