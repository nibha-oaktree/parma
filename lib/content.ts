import { offerings } from "./offerings";
import { BRAND_NAME } from "./brand";
export const site = {
  name: BRAND_NAME,
  origin: "https://parma-nature-estate.nibha-swarup.chatgpt.site",
  location: "Nevada City, California",
  instagram: "https://www.instagram.com/parmabynibha/",
  email: "",
};
export const nav = [
  ["The Estate", "/estate"],
  ["Sanctuaries", "/sanctuaries"],
  ["Experiences", "/experiences"],
  ["Story", "/story"],
  ["Get in touch", "/contact"],
  ["Reservations", "#reservations"],
] as const;
export const photos = {
  lake: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=85",
  forest:
    "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85",
  cabin:
    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85",
  camp: "https://images.unsplash.com/photo-1478131143081-fd1d858f9eaa?auto=format&fit=crop&w=1400&q=85",
  water:
    "https://images.unsplash.com/photo-1439853949212-09789eaf2f1f?auto=format&fit=crop&w=1400&q=85",
  gathering:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=85",
  creative:
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=85",
  nature:
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=85",
};
export const interests: string[] = [
  ...new Set(offerings.filter(item => item.group !== "independent").map(item => item.interest)),
  "Short-Term House Rental",
  "Long-Term House Rental",
  "Entire Estate Rental",
  "Tent Camping",
  "RV Stay / RV Hookup",
  "Wedding",
  "Private Event",
  "Music or Dance Gathering",
  "Wellness Retreat",
  "Sweat Lodge",
  "Creative Workshop",
  "Artist Residency",
  "Mushroom Cultivation Workshop",
  "General Inquiry",
  "Other",
];
export const residences = Array.from({ length: 5 }, (_, i) => ({
  slug: `house-${i + 1}`,
  name: `House ${i + 1}`,
  image: [
    photos.cabin,
    photos.forest,
    photos.water,
    photos.nature,
    photos.cabin,
  ][i],
  description:
    "A private residence within the estate, with room to settle into the slower rhythm of the foothills.",
  bedrooms: "To be confirmed",
  bathrooms: "To be confirmed",
  capacity: "To be confirmed",
  minimumStay: "To be confirmed",
  price: "Available on inquiry",
  amenities: "House-specific amenities to be confirmed",
  availability: "Short-term and long-term availability on inquiry",
}));
export const estateFeatures = [
  ["The land", "25 acres of private land in the Sierra Nevada foothills."],
  [
    "The lake",
    "A five-acre private lake surrounded by natural beauty. Lake activities and access are to be confirmed.",
  ],
  ["The koi pond", "A peaceful one-acre pond with koi fish."],
  ["The residences", "Five houses for short-term stays and long-term living."],
  [
    "The wellness facilities",
    "Sauna, steam, and cold plunge. Access by arrangement.",
  ],
  [
    "The gathering grounds",
    "Indoor and outdoor spaces for retreats, weddings, and private gatherings, subject to approvals.",
  ],
  [
    "The creative spaces",
    "Woodworking, welding, and mushroom cultivation facilities.",
  ],
  [
    "The campgrounds",
    "Designated areas for tent camping and nature-based stays.",
  ],
  [
    "RV accommodations",
    "RV parking and hookups. Site specifications to be confirmed.",
  ],
  [
    "Estate infrastructure",
    "Concrete roads throughout the property and 24-hour backup generator capability during outages.",
  ],
];
export const experiences = [
  {
    number: "01",
    label: "STAY A LITTLE LONGER",
    title: "A place to call your own.",
    text: "Five private residences. A weekend away, a season of inspiration, or an estate all to yourselves.",
    image: photos.cabin,
    href: "/sanctuaries",
    link: "Explore the residences",
  },
  {
    number: "02",
    label: "SLEEP UNDER THE STARS",
    title: "Closer to the wild.",
    text: "Tent camping and RV stays for those who prefer their mornings with a little more sky.",
    image: photos.camp,
    href: "/camp-rv",
    link: "Discover camp & RV",
  },
  {
    number: "03",
    label: "MAKE SOMETHING MEANINGFUL",
    title: "Good things happen together.",
    text: "Gather your people. Celebrate a milestone. Give your next idea the space it deserves.",
    image: photos.gathering,
    href: "/gather",
    link: "Find your gathering place",
  },
];
export const pages: Record<
  string,
  {
    eyebrow: string;
    title: string;
    intro: string;
    image: string;
    interest: string;
    cta: string;
    items: string[][];
  }
> = {
  "camp-rv": {
    eyebrow: "CAMP & RV",
    title: "Less between you\nand the outdoors.",
    intro:
      "Camp under the Sierra sky. A private 25-acre setting for quiet nights, unhurried mornings, and a different kind of escape.",
    image: photos.camp,
    interest: "Tent Camping",
    cta: "Inquire about camping",
    items: [
      [
        "Tent camping",
        "Designated camping areas in natural surroundings. Ask about access to estate amenities and facilities.",
      ],
      [
        "Group camping",
        "Bring your community for a private camping experience. Retreat and event packages can be discussed by inquiry.",
      ],
      [
        "RV stays",
        "RV parking areas and available hookups within a private estate setting. Short-term and extended-stay inquiries welcome.",
      ],
      [
        "The details",
        "Site counts, electrical amperage, water and sewer connections, vehicle-size limits, and included facilities are to be confirmed.",
      ],
    ],
  },
  wellness: {
    eyebrow: "WELLNESS & RITUALS",
    title: "Return to nature.\nReturn to yourself.",
    intro:
      "Find your own rhythm in the space between heat, water, and the forest. Restorative experiences, thoughtfully arranged.",
    image: photos.water,
    interest: "Wellness Retreat",
    cta: "Plan a wellness retreat",
    items: [
      ["Sauna", "Heat, stillness, and relaxation surrounded by nature."],
      ["Steam", "A restorative steam experience."],
      ["Cold plunge", "Invigorating cold-water immersion."],
      [
        "Sweat lodges",
        "A possible future experience, subject to appropriate facilitation, safety arrangements, permissions, and availability. Not a current bookable program.",
      ],
      [
        "Meditation & reflection",
        "Quiet contemplation and connection with the natural world.",
      ],
      [
        "Private wellness retreats",
        "Space for facilitators and retreat organizers to plan lawful wellness and spiritual gatherings.",
      ],
    ],
  },
  gather: {
    eyebrow: "GATHER AT PARMA by Nibha",
    title: "Different minds.\nCommon ground.",
    intro:
      "Where different minds, ideas, and experiences meet. Intimate gatherings, music, workshops, retreats, weddings, and celebrations — each beginning with a conversation.",
    image: photos.gathering,
    interest: "Private Event",
    cta: "Ask about a gathering",
    items: [
      [
        "Weddings",
        "Intimate ceremonies, outdoor celebrations, and private estate weddings, subject to approvals.",
      ],
      [
        "Private events",
        "Birthdays, anniversaries, reunions, and occasions that deserve their own setting.",
      ],
      [
        "Retreats",
        "Wellness retreats, yoga gatherings, creative workshops, and group experiences.",
      ],
      [
        "Music & dance",
        "Music, movement, and cultural exchange in a natural setting. Any gathering depends on verified capacity, appropriate permissions, sound arrangements, and safety planning.",
      ],
      [
        "Creative festivals",
        "Art, music, performance, and community-centered gatherings, subject to necessary approvals.",
      ],
      [
        "Indoor gatherings",
        "Flexible spaces for workshops, meetings, ceremonies, and smaller events.",
      ],
    ],
  },
  create: {
    eyebrow: "ARTISTS & MAKERS",
    title: "Let imagination\nget its hands dirty.",
    intro:
      "Wood, metal, thought, and possibility. A place for craftsmanship, artistic experimentation, and ideas that need room to take shape. Ask about a space or propose a project. Workshop access and creative stays need individual confirmation.",
    image: photos.creative,
    interest: "Creative Workshop",
    cta: "Explore creative opportunities",
    items: [
      ["Woodworking", "A dedicated space for woodworking and craftsmanship."],
      [
        "Welding & fabrication",
        "Facilities for metalworking and creative fabrication.",
      ],
      [
        "Mushroom cultivation",
        "A space dedicated to growing mushrooms and exploring cultivation practices.",
      ],
      [
        "Artist residencies",
        "Potential extended stays for artists and makers looking to immerse themselves in a project.",
      ],
      [
        "Workshops & collaborations",
        "We welcome proposals for workshops and creative exchanges. A program and dates would need to be agreed together.",
      ],
      [
        "Working safely",
        "All workshop access is subject to availability, supervision, equipment requirements, and safety policies.",
      ],
    ],
  },
};
pages.restore = pages.wellness;
export const galleryCategories = [
  "All",
  "Estate",
  "Lake",
  "Residences",
  "Camping",
  "RV Areas",
  "Wellness",
  "Events",
  "Creative Spaces",
  "Nature",
];
export type GalleryMedia = {
  src: string;
  category: string;
  title: string;
  kind?: "photo" | "video";
  poster?: string;
};
export const gallery: GalleryMedia[] = [
  { src: photos.lake, category: "Estate", title: "A sense of wilderness" },
  { src: photos.cabin, category: "Residences", title: "A slower way to stay" },
  { src: photos.water, category: "Lake", title: "Still water, open sky" },
  { src: photos.camp, category: "Camping", title: "Under the stars" },
  { src: photos.forest, category: "RV Areas", title: "A wooded setting" },
  { src: photos.water, category: "Wellness", title: "A moment to restore" },
  { src: photos.gathering, category: "Events", title: "Around the table" },
  {
    src: photos.creative,
    category: "Creative Spaces",
    title: "Ideas taking shape",
  },
  { src: photos.nature, category: "Nature", title: "Among the trees" },
];
export const inquiryHref = (interest = "General Inquiry", house = "") =>
  `/contact?interest=${encodeURIComponent(interest)}${house ? `&accommodation=${encodeURIComponent(house)}` : ""}`;
