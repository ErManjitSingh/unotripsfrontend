export const KASHMIR_ADS = {
  phoneDisplay: "+91-7876505119",
  phoneTel: "+917876505119",
  whatsapp: "917876505119",
  brand: "Uno Trips",
  defaultH1:
    "Best Kashmir Tour Packages 2026 - Save up to 60% on Customized Trips",
  description:
    "Book customized Kashmir tour packages 2026 - Srinagar, Gulmarg, Pahalgam, Sonamarg & honeymoon trips. Save up to 60%. Hotels, houseboats, transfers & trip assistance. Free quote on WhatsApp.",
  landingPage: "Kashmir Landing Page",
  path: "/meta/kashmir",
  img: "/meta/kashmir",
  tourismReg: "JK/TOUR/1287/2024",
  gstin: "02AABCU9603R1ZM",
  badges: ["IATO", "TAAI", "TripAdvisor 2026 Travellers' Choice"] as const,
} as const;

export type KmPackageFocus =
  | "classic"
  | "sonamarg"
  | "ladakh"
  | "honeymoon"
  | "family"
  | "luxury";

export type KmPackage = {
  id: string;
  anchor: string;
  title: string;
  shortTitle: string;
  duration: string;
  nights: string;
  route: string[];
  highlights: string[];
  priceFrom: string;
  priceValue: number;
  image: string;
  focus: KmPackageFocus[];
  inclusions: string[];
  itinerary: string[];
  bestSeller?: boolean;
  rating: number;
  reviewCount: number;
  hotelLabel: string;
  breakfastLabel: string;
  transferLabel: string;
  sightseeingLabel: string;
  locationLine: string;
  galleryImages: string[];
  highlightBullets: string[];
  extraPhotoCount: number;
};

export const KM_INCLUSIONS = [
  { label: "Meals", icon: "meal" as const },
  { label: "Private Transfers", icon: "transfer" as const },
  { label: "Hotels / Houseboat", icon: "hotel" as const },
  { label: "Sightseeing", icon: "sight" as const },
  { label: "Trip Assistance", icon: "assist" as const },
] as const;

const IMG = KASHMIR_ADS.img;

export const KM_PACKAGES: KmPackage[] = [
  {
    id: "kashmir-classic-6d5n",
    anchor: "KashmirClassic",
    title: "Kashmir Classic",
    shortTitle: "Kashmir Classic",
    duration: "5N / 6D",
    nights: "Srinagar 2N, Gulmarg 1N, Pahalgam 2N",
    route: ["Srinagar", "Gulmarg", "Pahalgam"],
    highlights: ["Dal Lake Shikara", "Gulmarg Gondola", "Pahalgam valleys"],
    priceFrom: "\u20B9 14,999",
    priceValue: 14999,
    image: `${IMG}/kashmir-classic.jpg`,
    focus: ["classic"],
    inclusions: ["Hotels / Houseboat", "Daily Breakfast", "Private Cab", "Sightseeing"],
    bestSeller: true,
    rating: 4.8,
    reviewCount: 286,
    hotelLabel: "3 Star",
    breakfastLabel: "Daily",
    transferLabel: "Private Cab",
    sightseeingLabel: "8+ Places",
    locationLine: "Srinagar (2N) \u2022 Gulmarg (1N) \u2022 Pahalgam (2N)",
    galleryImages: [
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/kashmir-sonamarg.jpg`,
      `${IMG}/kashmir-honeymoon.jpg`,
      `${IMG}/kashmir-family.jpg`,
    ],
    highlightBullets: [
      "Shikara ride on Dal Lake",
      "Gulmarg Gondola experience",
      "Pahalgam & Betaab Valley",
      "Mughal Gardens & Old City",
    ],
    extraPhotoCount: 12,
    itinerary: [
      "Day 1: Arrival in Srinagar & Shikara ride on Dal Lake",
      "Day 2: Srinagar sightseeing - Mughal Gardens & Old City",
      "Day 3: Day trip to Gulmarg Gondola",
      "Day 4: Transfer to Pahalgam & valley walk",
      "Day 5: Pahalgam leisure / Betaab Valley",
      "Day 6: Return to Srinagar & departure",
    ],
  },
  {
    id: "kashmir-sonamarg-7d6n",
    anchor: "KashmirSonamarg",
    title: "Kashmir + Sonamarg",
    shortTitle: "Kashmir + Sonamarg",
    duration: "6N / 7D",
    nights: "Srinagar, Sonamarg, Pahalgam circuit",
    route: ["Srinagar", "Sonamarg", "Pahalgam"],
    highlights: ["Thajiwas Glacier", "Complete valley circuit"],
    priceFrom: "\u20B9 17,999",
    priceValue: 17999,
    image: `${IMG}/kashmir-sonamarg.jpg`,
    focus: ["sonamarg", "classic"],
    inclusions: ["Hotels", "Breakfast", "Private Cab", "Sightseeing"],
    rating: 4.8,
    reviewCount: 164,
    hotelLabel: "3 Star",
    breakfastLabel: "Daily",
    transferLabel: "Private Cab",
    sightseeingLabel: "9+ Places",
    locationLine: "Srinagar \u2022 Sonamarg \u2022 Pahalgam",
    galleryImages: [
      `${IMG}/kashmir-sonamarg.jpg`,
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/kashmir-family.jpg`,
      `${IMG}/hero.webp`,
    ],
    highlightBullets: [
      "Full day Sonamarg & Thajiwas Glacier",
      "Shikara sunrise on Dal Lake",
      "Gulmarg Gondola experience",
      "Betaab Valley in Pahalgam",
    ],
    extraPhotoCount: 10,
    itinerary: [
      "Day 1: Arrival in Srinagar & houseboat / hotel check-in",
      "Day 2: Shikara sunrise on Dal Lake & Mughal Gardens",
      "Day 3: Full day Sonamarg & Thajiwas Glacier",
      "Day 4: Gulmarg Gondola experience",
      "Day 5: Transfer to Pahalgam - Betaab Valley",
      "Day 6: Pahalgam leisure & Srinagar Old City walk",
      "Day 7: Departure",
    ],
  },
  {
    id: "kashmir-ladakh-combo-10d9n",
    anchor: "KashmirLadakh",
    title: "Kashmir + Ladakh Combo",
    shortTitle: "Kashmir + Ladakh Combo",
    duration: "9N / 10D",
    nights: "Srinagar to Leh circuit",
    route: ["Srinagar", "Leh", "Nubra", "Pangong"],
    highlights: ["Highway drive", "Nubra", "Pangong Lake"],
    priceFrom: "\u20B9 34,999",
    priceValue: 34999,
    image: `${IMG}/kashmir-ladakh.jpg`,
    focus: ["ladakh"],
    inclusions: ["Stay", "Transfers", "Permits support", "Sightseeing"],
    rating: 4.9,
    reviewCount: 112,
    hotelLabel: "3 Star",
    breakfastLabel: "As Plan",
    transferLabel: "SUV / Cab",
    sightseeingLabel: "12+ Places",
    locationLine: "Srinagar \u2022 Leh \u2022 Nubra \u2022 Pangong",
    galleryImages: [
      `${IMG}/kashmir-ladakh.jpg`,
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/kashmir-luxury.jpg`,
      `${IMG}/hero.webp`,
    ],
    highlightBullets: [
      "Srinagar to Leh highway drive",
      "Nubra Valley via Khardung La",
      "Pangong Lake overnight",
      "Dal Lake houseboat stay",
    ],
    extraPhotoCount: 15,
    itinerary: [
      "Day 1: Arrival Srinagar & Dal Lake houseboat stay",
      "Day 2: Srinagar sightseeing",
      "Day 3: Srinagar to Leh highway drive",
      "Day 4: Leh acclimatization & local monasteries",
      "Day 5: Nubra Valley safari via Khardung La",
      "Day 6: Nubra leisure / Diskit",
      "Day 7: Pangong Lake overnight",
      "Day 8: Return to Leh",
      "Day 9: Leh free day / shopping",
      "Day 10: Departure",
    ],
  },
  {
    id: "kashmir-honeymoon-6d5n",
    anchor: "HoneymoonTour",
    title: "Kashmir Honeymoon Package",
    shortTitle: "Kashmir Honeymoon Package",
    duration: "5N / 6D",
    nights: "Srinagar / Gulmarg couple stay",
    route: ["Srinagar", "Dal Lake", "Gulmarg"],
    highlights: ["Houseboat", "Private Shikara", "Couple Gondola"],
    priceFrom: "\u20B9 18,999",
    priceValue: 18999,
    image: `${IMG}/kashmir-honeymoon.jpg`,
    focus: ["honeymoon"],
    inclusions: ["Couple Stay", "Breakfast", "Shikara", "Private Cab"],
    rating: 4.9,
    reviewCount: 198,
    hotelLabel: "4 Star",
    breakfastLabel: "Daily",
    transferLabel: "Private Cab",
    sightseeingLabel: "6+ Places",
    locationLine: "Srinagar (3N) \u2022 Gulmarg (2N)",
    galleryImages: [
      `${IMG}/kashmir-honeymoon.jpg`,
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/kashmir-luxury.jpg`,
      `${IMG}/hero.webp`,
    ],
    highlightBullets: [
      "Luxury houseboat welcome on Dal Lake",
      "Private sunset Shikara ride",
      "Couple gondola experience at Gulmarg",
      "Tulip Garden / romance day (seasonal)",
    ],
    extraPhotoCount: 11,
    itinerary: [
      "Day 1: Arrival & luxury houseboat welcome on Dal Lake",
      "Day 2: Private sunset Shikara & Mughal Gardens",
      "Day 3: Couple gondola experience at Gulmarg",
      "Day 4: Tulip Garden / local Srinagar romance day",
      "Day 5: Leisure & couple photoshoot points",
      "Day 6: Departure",
    ],
  },
  {
    id: "kashmir-family-7d6n",
    anchor: "FamilyTour",
    title: "Kashmir Family Package",
    shortTitle: "Kashmir Family Package",
    duration: "6N / 7D",
    nights: "Srinagar, Gulmarg, Pahalgam",
    route: ["Srinagar", "Gulmarg", "Pahalgam"],
    highlights: ["Family hotels", "Pony ride", "Kid-friendly"],
    priceFrom: "\u20B9 16,999",
    priceValue: 16999,
    image: `${IMG}/kashmir-family.jpg`,
    focus: ["family"],
    inclusions: ["Family Hotels", "Breakfast", "Private Cab", "Sightseeing"],
    rating: 4.8,
    reviewCount: 224,
    hotelLabel: "3 Star",
    breakfastLabel: "Daily",
    transferLabel: "Private Cab",
    sightseeingLabel: "7+ Places",
    locationLine: "Srinagar (2N) \u2022 Gulmarg (2N) \u2022 Pahalgam (2N)",
    galleryImages: [
      `${IMG}/kashmir-family.jpg`,
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/kashmir-sonamarg.jpg`,
      `${IMG}/hero.webp`,
    ],
    highlightBullets: [
      "Family-friendly houseboat / hotel stays",
      "Gulmarg snow / meadow activities",
      "Pahalgam pony ride & picnic spots",
      "Srinagar street food & shopping",
    ],
    extraPhotoCount: 9,
    itinerary: [
      "Day 1: Arrival Srinagar & family houseboat / hotel stay",
      "Day 2: Dal Lake Shikara & floating market",
      "Day 3: Gulmarg snow / meadow activities",
      "Day 4: Transfer to Pahalgam",
      "Day 5: Pahalgam pony ride & family picnic spots",
      "Day 6: Srinagar street food tour & shopping",
      "Day 7: Departure",
    ],
  },
  {
    id: "kashmir-luxury-7d6n",
    anchor: "LuxuryTour",
    title: "Kashmir Luxury Experience",
    shortTitle: "Kashmir Luxury Experience",
    duration: "6N / 7D",
    nights: "Premium Srinagar stay",
    route: ["Srinagar", "Dal Lake", "Gulmarg"],
    highlights: ["5-star stays", "Private cruise", "Butler"],
    priceFrom: "\u20B9 42,999",
    priceValue: 42999,
    image: `${IMG}/kashmir-luxury.jpg`,
    focus: ["luxury"],
    inclusions: ["5-Star Stay", "Breakfast", "Private Cab", "Butler Assist"],
    rating: 4.9,
    reviewCount: 76,
    hotelLabel: "5 Star",
    breakfastLabel: "Daily",
    transferLabel: "Private Cab",
    sightseeingLabel: "Private Tours",
    locationLine: "Srinagar luxury \u2022 Dal Lake \u2022 Gulmarg",
    galleryImages: [
      `${IMG}/kashmir-luxury.jpg`,
      `${IMG}/kashmir-honeymoon.jpg`,
      `${IMG}/kashmir-classic.jpg`,
      `${IMG}/hero.webp`,
    ],
    highlightBullets: [
      "5-star / heritage hotel check-in",
      "Private Dal Lake cruise & butler service",
      "Exclusive Mughal Gardens private tour",
      "Premium Gulmarg gondola experience",
    ],
    extraPhotoCount: 14,
    itinerary: [
      "Day 1: Arrival & 5-star / heritage hotel check-in",
      "Day 2: Private Dal Lake cruise & butler service",
      "Day 3: Exclusive Mughal Gardens private tour",
      "Day 4: Gulmarg premium gondola experience",
      "Day 5: Leisure spa / curated Srinagar experiences",
      "Day 6: Free day with personal assistance",
      "Day 7: Departure",
    ],
  },
];

export const KM_TESTIMONIALS = [
  {
    name: "Ananya & Rohan",
    tag: "Honeymoon - Srinagar Gulmarg",
    quote:
      "Houseboat stay and private Shikara at sunset made our Kashmir honeymoon feel magical. WhatsApp support was instant.",
    rating: 5,
  },
  {
    name: "Kapoor Family",
    tag: "Family - Classic Circuit",
    quote:
      "Kids loved Gulmarg and Pahalgam pony rides. Hotels were clean, cabs on time, zero stress for elders.",
    rating: 5,
  },
  {
    name: "Sneha M.",
    tag: "Combo - Kashmir Ladakh",
    quote:
      "Srinagar to Leh highway and Pangong overnight were handled perfectly. Best value for a long Himalayan trip.",
    rating: 5,
  },
] as const;

export const KM_BEST_TIME = [
  {
    season: "Apr - Jun",
    label: "Tulips & Pleasant",
    detail: "Best for Srinagar gardens, Gulmarg meadows & family trips",
  },
  {
    season: "Jul - Aug",
    label: "Lush Valleys",
    detail: "Green landscapes; occasional showers — plan flexible days",
  },
  {
    season: "Sep - Nov",
    label: "Clear Autumn",
    detail: "Crisp views of peaks — great for photography & honeymoons",
  },
  {
    season: "Dec - Feb",
    label: "Snow Season",
    detail: "Gulmarg snow experiences; dress warm & check road status",
  },
] as const;

const H1_BY_KEYWORD: Record<string, string> = {
  honeymoon: "Best Kashmir Honeymoon Packages 2026 - Save up to 60%",
  family: "Best Kashmir Family Tour Packages 2026 - Save up to 60%",
  gulmarg: "Best Gulmarg Tour Packages 2026 - Save up to 60%",
  srinagar: "Best Srinagar Tour Packages 2026 - Save up to 60%",
  ladakh: "Best Kashmir Ladakh Combo Packages 2026 - Save up to 60%",
  luxury: "Best Kashmir Luxury Packages 2026 - Save up to 60%",
};

/** Resolve H1 from ?h1= / ?headline= / ?kw= Ads params */
export function resolveKashmirAdsH1(
  h1?: string | string[] | null,
  headline?: string | string[] | null,
  kw?: string | string[] | null,
): string {
  const pick = (v?: string | string[] | null) =>
    (Array.isArray(v) ? v[0] : v)?.trim() || "";

  const raw = pick(h1) || pick(headline) || pick(kw);
  if (!raw) return KASHMIR_ADS.defaultH1;

  const lower = raw.toLowerCase();
  if (H1_BY_KEYWORD[lower]) return H1_BY_KEYWORD[lower];

  const orderedKeys = ["honeymoon", "family", "ladakh", "luxury", "gulmarg", "srinagar"];
  if (raw.length < 40) {
    for (const key of orderedKeys) {
      if (lower.includes(key)) {
        return H1_BY_KEYWORD[key];
      }
    }
  }

  if (raw.length > 3 && raw.length < 120) {
    return raw;
  }

  return KASHMIR_ADS.defaultH1;
}
