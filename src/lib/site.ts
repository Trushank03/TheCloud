import { IMG } from "./media";

export const SITE = {
  name: "The Cloud Family Salon",
  marathi: "द क्लाउड फॅमिली सलुन",
  tagline: "Where style meets comfort",
  phone: "088283 26133",
  phoneHref: "tel:+918828326133",
  wa: "918828326133",
  address: ["Shop 4, Ambe Bhakti Apartment", "Plot 17, Sector 5, Ghansoli", "Navi Mumbai, Maharashtra 400701"],
  landmark: "Nearby Manmohan Mithaiwala",
  plus: "4292+3X Navi Mumbai",
  hours: "Open · Closes 10 PM",
  instagram: "https://www.instagram.com/thecloudfamilysalon",
  handle: "@thecloudfamilysalon",
  rating: 5.0,
  reviews: 541,
  followers: 812,
  posts: 148,
  mapsLink: "https://www.google.com/maps/search/?api=1&query=The+Cloud+Family+Salon+Ghansoli+Navi+Mumbai",
  mapsEmbed: "https://www.google.com/maps?q=The+Cloud+Family+Salon+Ghansoli+Navi+Mumbai&output=embed",
};

export const NAV = [
  { to: "/", label: "Home", sub: "The front door" },
  { to: "/services", label: "Rituals", sub: "Hair · Skin · Nails · Makeup · Grooming" },
  { to: "/offers", label: "Festival Offers", sub: "Seasonal pricing" },
  { to: "/gallery", label: "Gallery", sub: "Photographs & reels" },
  { to: "/about", label: "Our Story", sub: "Style, with comfort" },
  { to: "/book", label: "Reserve", sub: "Book your slot" },
];

export interface Offer {
  id: string;
  title: string;
  note: string;
  price?: number;
  badge?: string;
}

/** Straight from the Festival Offers poster. Edit freely. */
export const OFFERS: Offer[] = [
  { id: "nano", title: "Nanoplastia", note: "Any length", price: 5499 },
  { id: "btox", title: "B-Tox Hair Botox", note: "Deep restorative smoothing", price: 3999 },
  { id: "global", title: "Global Colour + Haircut", note: "Haircut on the house", price: 3499, badge: "Haircut free" },
  { id: "highlight", title: "Hair Highlight", note: "Dimension, done softly", price: 3499 },
  { id: "root", title: "Root Touch-up + Haircut + Spa", note: "Female haircut and hair spa included", price: 1999 },
  { id: "spacut", title: "Hair Spa + Haircut", note: "Reset, nourish, shape", price: 1199 },
  { id: "wax", title: "Waxing + Clean-up + Full Hand / Leg + Haircut + Hair Spa", note: "The complete refresh", price: 2499 },
  { id: "activator", title: "Activator Spa", note: "Scalp & hair revival", price: 1500 },
  { id: "mani", title: "Luxury Pedicure + Manicure", note: "Hands and feet, pampered", price: 999 },
  { id: "facial", title: "Luxury Facial", note: "Brightening, calming, glowing", badge: "20% off" },
];

export interface Service {
  key: string;
  num: string;
  name: string;
  line: string;
  image: string;
  image2: string;
  items: { name: string; desc: string }[];
}

export const SERVICES: Service[] = [
  {
    key: "hair",
    num: "01",
    name: "Hair",
    line: "Cuts, colour and care, shaped around you.",
    image: IMG.hair1,
    image2: IMG.hair2,
    items: [
      { name: "Haircut & Styling", desc: "Considered cuts for every length, finished with a blow-dry that holds." },
      { name: "Global Colour", desc: "Even, luminous all-over colour with a soft, natural depth." },
      { name: "Highlights & Balayage", desc: "Hand-placed light for that sun-washed caramel dimension." },
      { name: "Root Touch-up", desc: "Seamless colour at the roots, so the whole look stays fresh." },
      { name: "Nanoplastia & B-Tox", desc: "Smoothing and restorative treatments for frizz, shine and strength." },
      { name: "Hair Spa & Activator Spa", desc: "Scalp-first rituals to nourish, revive and relax." },
    ],
  },
  {
    key: "skin",
    num: "02",
    name: "Skin",
    line: "Slow, glowing rituals for the face and body.",
    image: IMG.skin2,
    image2: IMG.skin4,
    items: [
      { name: "Luxury Facial", desc: "A calming deep-care facial to brighten and rebalance." },
      { name: "Clean-up", desc: "A quick, clarifying refresh for skin that needs a little light." },
      { name: "Waxing", desc: "Gentle, tidy waxing for full hand, leg and more." },
    ],
  },
  {
    key: "nails",
    num: "03",
    name: "Nails",
    line: "Hands and feet, treated like they matter.",
    image: IMG.nails1,
    image2: IMG.nails4,
    items: [
      { name: "Luxury Manicure", desc: "Shaping, cuticle care and a flawless polish finish." },
      { name: "Luxury Pedicure", desc: "A soothing soak, scrub and polish, start to toes." },
      { name: "Nail Care & Finish", desc: "From classic French to a bold colour, as you like." },
    ],
  },
  {
    key: "makeup",
    num: "04",
    name: "Makeup",
    line: "For every celebration, from quiet to grand.",
    image: IMG.makeup1,
    image2: IMG.makeup3,
    items: [
      { name: "Party & Occasion Makeup", desc: "Camera-ready, comfortable and made to last the evening." },
      { name: "Bridal Makeup", desc: "A calm morning and a look that is unmistakably you." },
      { name: "Hair & Makeup Together", desc: "One chair, one story. Book hair and makeup as a pair." },
    ],
  },
  {
    key: "grooming",
    num: "05",
    name: "Grooming",
    line: "Sharp, clean and unfussy, for him.",
    image: IMG.groom1,
    image2: IMG.groom2,
    items: [
      { name: "Men's Haircut", desc: "Precise cuts and fades with a proper finish." },
      { name: "Beard Styling", desc: "Shaped, trimmed and tidied with care." },
      { name: "Grooming & Clean-up", desc: "A quick refresh before the week or the occasion." },
    ],
  },
];
