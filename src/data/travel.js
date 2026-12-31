import { siteConfig } from "@/config/site";

/** Travel & Accommodations — places and hotels. Copy from the content document. */
export const airport = {
  name: "Nice Côte d’Azur Airport (NCE)",
  url: "https://www.nice.aeroport.fr/en",
};

/** How to reach the villa, linked from the shuttle section */
export const villaAccessUrl = "https://www.villa-ephrussi.com/en/prepare-your-visit/access-conditions";

const mapsSearch = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const hotels = [
  {
    name: "Le Negresco",
    url: "https://www.lenegresco.com/en",
    address: "37 Prom. des Anglais, 06000 Nice",
    mapUrl: mapsSearch("Le Negresco, 37 Promenade des Anglais, 06000 Nice, France"),
    text: "One of Nice’s most iconic hotels, Le Negresco overlooks the Mediterranean from the famed Promenade des Anglais. The city’s main shopping district is a short stroll from its doors, and the hotel is an easy drive from Nice Côte d’Azur Airport.",
    email: "reservations@lenegresco.com",
    /**
     * The hotel's reservation form. The content document links to a Gmail attachment only its
     * owner can open: put the PDF in public/files/ and its path here ("/files/le-negresco.pdf").
     */
    formUrl: "",
  },
  {
    name: "Hôtel Beau Rivage",
    url: "https://www.hotelnicebeaurivage.com/en/",
    address: "24 rue Saint-François de Paule, 06300 Nice",
    mapUrl: mapsSearch("Hôtel Beau Rivage, 24 rue Saint-François de Paule, 06300 Nice, France"),
    text: "This Old Town hotel is a short stroll from the beach and the flower market on Cours Saleya.",
    email: "beaurivage@3ahotels.com",
  },
];

/** The four places marked on the Google map, west to east; Google names each one on the map */
const mapStops = ["Nice Côte d'Azur Airport", "Le Negresco, Nice", "Hôtel Beau Rivage, Nice", siteConfig.event.venue];

/** Google's embed for several places at once (the drive between them); it needs no API key */
export const mapEmbedUrl = (() => {
  const [from, ...to] = mapStops.map(encodeURIComponent);
  return `https://www.google.com/maps?saddr=${from}&daddr=${to.join("+to:")}&hl=en&output=embed`;
})();
