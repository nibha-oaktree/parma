import { collectionIds, illustrations, offerings } from "./offerings";
import { z } from "zod";
import { creativeDefaults, creativeSections } from "./creative-content";
import { site, residences, pages } from "./content";
import { founderChapters } from "./founder-story";
export const resources = [
  "homepage",
  "settings",
  "residences",
  "facilities",
  "events",
  "journal",
  "social",
] as const;
export type Resource = (typeof resources)[number];
export type ContentData = Record<string, string | number | boolean | string[]>;
export type ContentRecord = {
  id: string;
  draft: ContentData;
  published: ContentData | null;
  state: string;
  version: number;
  updatedAt: number;
};
export const mediaCategories = [
  "HOMEPAGE",
  "ESTATE",
  "LAKE",
  "KOI POND",
  "HOUSES",
  "CAMPING",
  "RV",
  "WELLNESS",
  "EVENTS",
  "WORKSHOPS",
  "COMMUNITY",
  "NATURE",
];
export const eventCategories = [
  "Wellness Retreats",
  "Creative Workshops",
  "Music & Dance",
  "Private Gatherings",
  "Weddings",
  "Community Events",
  "Artist Residencies",
];
export const littleBlackBookCategory = "Little Black Book";
export const journalCategories = [
  "Property Updates",
  "Creative Projects",
  "Retreat Announcements",
  "Event Recaps",
  "Community Stories",
  "Artist Features",
  "Nature Photography",
  "Art & Creativity", "Architecture & Design", "Permaculture", "Conscious Living",
  "Healing & Wellbeing", "Environmental Regeneration", "Independent Thinking", "Conversations",
  littleBlackBookCategory,
];
export type Field = {
  key: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "richtext"
    | "number"
    | "date"
    | "url"
    | "email"
    | "checkbox"
    | "select"
    | "media"
    | "gallery"
    | "sections"
    | "experiences";
  options?: string[];
  hint?: string;
};
export const fieldSets: Record<Resource, Field[]> = {
  homepage: [
    { key: "headline", label: "Main headline", type: "textarea" },
    ...Object.keys(creativeDefaults).map((key): Field => ({
      key,
      label: founderChapters.find(chapter => chapter.key === key)?.title ?? ({ownerNoteApproved:"Approve owner’s note for public Story",aroundTitle:"Beyond PARMA heading",aroundText:"Beyond PARMA introduction",philosophyTitle:"Philosophy heading",philosophyText:"Brand philosophy",earthCare:"Earth Care",peopleCare:"People Care",fairShare:"Fair Share",healingTitle:"Healing Earth heading",healingText:"Healing Earth future vision",healingPossibilities:"Future Healing Earth possibilities",conceptTitle:"Future concept heading",conceptText:"Greenhouse tea sanctuary concept",wellnessTitle:"Wellness heading",wellnessText:"Wellness philosophy & verified access information",wellnessFuture:"Future wellness possibilities",founderEnabled:"Show Founder's Note",founderTitle:"Founder's Note heading",founderText:"Founder's Note (optional)",founderStoryEnabled:"Show the full Founder page",invitationTitle:"Invitation heading",invitationText:"Contact & collaboration invitation"} as Record<string,string>)[key],
      type: key === "ownerNoteApproved" || key === "founderEnabled" || key === "founderStoryEnabled" ? "checkbox" : "textarea",
      hint: key === "ownerNoteApproved" ? "After approval, check and publish to show the owner’s note on Story. Clear and publish to hide it." : key === "founderText" ? "Story → Owner's note. Separate paragraphs with a blank line. End a paragraph with a question mark to feature it in large type. The original starter text and an empty note stay hidden." : key === "founderStoryEnabled" ? "Enable after approving all five chapters, then publish the homepage record." : key.startsWith("concept") || key.startsWith("healing") || key === "wellnessFuture" ? "Future vision only. Do not describe an unconfirmed experience as operational or bookable." : undefined,
    })),

    { key: "subtitle", label: "Subtitle" },
    { key: "positioning", label: "Positioning" },
    { key: "heroImage", label: "Hero photograph", type: "media" },
    {
      key: "heroVideo",
      label: "Hero video",
      type: "media",
      hint: "Choose an estate video for the silent looping hero. Keep an estate photograph as its loading poster. Reduced-motion visitors can start the film manually.",
    },
    { key: "introTitle", label: "Introduction heading", type: "textarea" },
    { key: "introText", label: "Introduction text", type: "textarea" },
    { key: "primaryLabel", label: "Primary call to action" },
    { key: "primaryUrl", label: "Primary link", type: "url" },
    { key: "secondaryLabel", label: "Secondary call to action" },
    { key: "secondaryUrl", label: "Secondary link", type: "url" },
    {
      key: "featuredExperiences",
      label: "Featured experiences",
      type: "experiences",
    },
    {
      key: "featuredImages",
      label: "Life at PARMA by Nibha photographs",
      type: "gallery",
    },
    {
      key: "sections",
      label: "Homepage sections",
      type: "sections",
      hint: "Reorder sections and enable or disable each one.",
    },
  ],
  settings: [
    { key: "stayStatus", label: "Stays", type: "select", options: ["Not open yet", "Open"] },
    { key: "name", label: "Site name" },
    { key: "webAddress", label: "Website address", hint: "Full public HTTPS address used for sharing and search." },
    { key: "instagramUrl", label: "Instagram profile address" },
    { key: "facebookUrl", label: "Facebook page address" },
    { key: "whatsappNumber", label: "WhatsApp number", hint: "Include the country code. Leave blank to hide." },
    { key: "tagline", label: "Tagline" },
    { key: "email", label: "Public contact email", type: "email" },
    { key: "phone", label: "Public contact phone" },
    { key: "logo", label: "Logo", type: "media" },
    { key: "favicon", label: "Favicon", type: "media" },
    { key: "seoTitle", label: "Default SEO title" },
    {
      key: "seoDescription",
      label: "Default SEO description",
      type: "textarea",
    },
  ],
  residences: [
    { key: "name", label: "Residence name" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "bedrooms", label: "Bedrooms", type: "number" },
    { key: "studioKitchen", label: "Studio has its own kitchen", type: "select", options: ["Yes", "No"] },
    { key: "bathrooms", label: "Bathrooms", type: "number" },
    { key: "nightlyRate", label: "Nightly rate (USD)", type: "number", hint: "Leave blank until approved. Include required charges other than the separate cleaning fee." },
    { key: "cleaningFee", label: "Cleaning fee (USD)", type: "number" },
    { key: "minimumNights", label: "Minimum stay in nights", type: "number" },
    { key: "capacity", label: "Maximum guests", type: "number" },
    { key: "amenities", label: "Amenities, one per line", type: "textarea" },
    { key: "image", label: "Featured image", type: "media" },
    { key: "gallery", label: "Photo gallery", type: "gallery" },
    {
      key: "shortTerm",
      label: "Accept short-term inquiries",
      type: "checkbox",
    },
    { key: "longTerm", label: "Accept long-term inquiries", type: "checkbox" },
    { key: "minimumStay", label: "Minimum stay" },
    { key: "price", label: "Pricing, only when confirmed" },
  ],
  facilities: [
    { key: "name", label: "Facility or offering name" },
    { key: "experienceLabel", label: "Experiences list wording" },
    { key: "position", label: "Order within section (lower numbers appear first)", type: "number" },
    { key: "description", label: "Description", type: "textarea" },
    {
      key: "group",
      label: "Public section",
      type: "select",
      options: ["estate", "restore", "camp-rv", "gather", "create", ...collectionIds],
    },
    { key: "image", label: "Featured photograph", type: "media" },
    { key: "gallery", label: "Photographs", type: "gallery" },
    { key: "amenities", label: "Amenities", type: "textarea" },
    { key: "availability", label: "Availability information" },
    { key: "rules", label: "Access rules", type: "textarea" },
    { key: "interest", label: "Inquiry category" },
    { key: "inquiryLabel", label: "Inquiry button label" },
  ],
  events: [
    { key: "title", label: "Event title" },
    {
      key: "slug",
      label: "URL slug",
      hint: "Lowercase letters, numbers, and hyphens.",
    },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: eventCategories,
    },
    {
      key: "gatheringYear", label: "Past gathering year",
      hint: "For Story, mark the event completed and enter its year instead of dates. Use the description for two or three lines and choose a cleared photograph.",
    },
    { key: "date", label: "Start date", type: "date" },
    { key: "endDate", label: "End date", type: "date" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "image", label: "Event poster or gathering photo", type: "media" },
    { key: "organizer", label: "Organizer information" },
    { key: "capacity", label: "Verified attendance limit", type: "number" },
    {
      key: "capacityVerified",
      label: "Attendance limit has been verified",
      type: "checkbox",
    },
    {
      key: "registrationUrl",
      label: "External registration link",
      type: "url",
    },
    { key: "completed", label: "Mark as completed and include in Past gatherings", type: "checkbox" },
    {
      key: "lawfulConfirmed",
      label:
        "I confirm this is a lawful event, with no controlled-substance experiences",
      type: "checkbox",
    },
  ],
  journal: [
    { key: "title", label: "Article title" },
    { key: "slug", label: "URL slug" },
    { key: "image", label: "Featured photograph", type: "media" },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: journalCategories,
    },
    { key: "date", label: "Publication date", type: "date" },
    { key: "excerpt", label: "Introduction", type: "textarea" },
    {
      key: "body",
      label: "Story",
      type: "richtext",
      hint: "Use the formatting buttons. HTML is never accepted or rendered.",
    },
    { key: "seoTitle", label: "SEO title" },
    { key: "seoDescription", label: "SEO description", type: "textarea" },
  ],
  social: [
    { key: "name", label: "Profile name" },
    {
      key: "platform",
      label: "Platform",
      type: "select",
      options: [
        "Instagram",
        "Facebook",
        "YouTube",
        "TikTok",
        "Pinterest",
        "WhatsApp",
        "Other",
      ],
    },
    { key: "url", label: "Profile URL", type: "url" },
    { key: "enabled", label: "Show this profile publicly", type: "checkbox" },
  ],
};
const text = z.string().trim().max(30000);
const url = z
  .string()
  .max(2048)
  .refine(
    (v) =>
      !v ||
      (v.startsWith("/") && !v.startsWith("//")) ||
      (/^https:\/\//i.test(v) &&
        (() => {
          try {
            const u = new URL(v);
            return !u.username && !u.password;
          } catch {
            return false;
          }
        })()),
    "Use an https:// URL or a local /path.",
  );
const num = z.union([z.number().finite().min(0).max(100000), z.literal("")]);
const image = url;
function socialAddress(host: string) {
  return text.refine(value => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password &&
        [host, "www." + host].includes(url.host) && url.pathname !== "/";
    } catch { return false; }
  }, "Use a full HTTPS profile link on " + host + ".");
}

const common = { name: text.optional(), title: text.optional() };
export const schemas: Record<Resource, z.ZodType<ContentData>> = {
  homepage: z.object({
    ...Object.fromEntries(Object.entries(creativeDefaults).map(([key,value]) => [key, typeof value === "boolean" ? z.boolean().default(value) : text.default(value)])),
    headline: text.min(1),
    subtitle: text,
    positioning: text,
    heroImage: image,
    heroVideo: image,
    introTitle: text,
    introText: text,
    primaryLabel: text,
    primaryUrl: url,
    secondaryLabel: text,
    secondaryUrl: url,
    featuredExperiences: text.refine(
      (value) =>
        value
          .split("\n")
          .filter(Boolean)
          .every((line) => {
            const parts = line.split("|").map((x) => x.trim());
            return (
              parts.length === 4 &&
              parts[0] &&
              url.safeParse(parts[2]).success &&
              url.safeParse(parts[3]).success
            );
          }),
      "Check each featured experience title and link.",
    ),
    featuredImages: z.array(image).max(30),
    sections: z.array(z.string().max(40)).max(20),
  }),
  settings: z.object({
    stayStatus: z.enum(["Not open yet", "Open"]).default("Not open yet"),
    name: text.min(1),
    tagline: text,
    email: z.union([z.string().email(), z.literal("")]),
    phone: text,
    location: text.default(site.location),
    webAddress: z.string().trim().url().refine(value => {
      if (!URL.canParse(value)) return false;
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password && url.href === url.origin + "/";
    }, "Use the public HTTPS address without a page path.").default(site.origin),
    instagramUrl: socialAddress("instagram.com").default(site.instagram),
    facebookUrl: socialAddress("facebook.com").default(""),
    whatsappNumber: text.refine(value => !value || /^\+?[1-9]\d{6,14}$/.test(value.replace(/[ ().-]/g, "")), "Include the country code and phone number.").default(""),
    logo: image,
    favicon: image,
    seoTitle: text,
    seoDescription: text,
  }),
  residences: z.object({
    ...common,
    name: text.min(1),
    description: text,
    bedrooms: num,
    studioKitchen: z.enum(["Yes", "No"]).optional(),
    bathrooms: num,
    nightlyRate: num.optional().default(""),
    cleaningFee: num.optional().default(""),
    minimumNights: z.union([z.literal(""),z.number().int().positive()]).default(""),
    capacity: num,
    amenities: text,
    image,
    gallery: z.array(image).max(30),
    shortTerm: z.boolean(),
    longTerm: z.boolean(),
    minimumStay: text,
    price: text,
  }),
  facilities: z.object({
    experienceLabel: text.max(100, "Keep each Experiences item to one short line.")
      .refine(value => !/[\r\n]/.test(value), "Enter a single list item.").optional(),
    position: num.optional(),
    name: text.min(1),
    description: text,
    group: z.enum(["estate", "restore", "camp-rv", "gather", "create", ...collectionIds] as [string, ...string[]]),
    image,
    gallery: z.array(image).max(30),
    amenities: text,
    availability: text,
    rules: text,
    interest: text,
    inquiryLabel: text,
  }),
  events: z.object({
    title: text.min(1),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase URL slug."),
    category: z.enum(eventCategories as [string, ...string[]]),
    gatheringYear: z.string().trim().regex(/^(?:[0-9]{4})?$/, "Enter a four-digit year.").default(""),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.").or(z.literal("")),
    endDate: z.string(),
    description: text,
    image,
    organizer: text,
    capacity: num,
    capacityVerified: z.boolean(),
    registrationUrl: url,
    completed: z.boolean(),
    lawfulConfirmed: z.boolean(),
  }).refine(d => d.gatheringYear
    ? d.completed && !d.date && !d.endDate && Number(d.gatheringYear) > 0 && Number(d.gatheringYear) <= new Date().getUTCFullYear()
    : Boolean(d.date), {
      path: ["gatheringYear"],
      message: "Choose a start date, or mark a gathering completed and enter its past year without dates.",
    }),
  journal: z.object({
    title: text.min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    image,
    category: z.enum(journalCategories as [string, ...string[]]),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    excerpt: text,
    body: text,
    seoTitle: text,
    seoDescription: text,
  }),
  social: z.object({
    name: text.min(1),
    platform: z.enum([
      "Instagram",
      "Facebook",
      "YouTube",
      "TikTok",
      "Pinterest",
      "WhatsApp",
      "Other",
    ]),
    url: url.refine(
      (v) => /^https:\/\//i.test(v),
      "Enter a full https:// profile URL.",
    ),
    enabled: z.boolean(),
  }),
};
export const homepageDefault: ContentData = {
  ...creativeDefaults,
  headline: "What if it could\nbe different?",
  subtitle: "An evolving world of nature, art, ideas, and human connection.",
  positioning: "A home for curious minds.",
  heroImage: "/estate-media/DJI_0236-HDR-2400.jpg",
  heroVideo: "",
  introTitle:
    "Some places are meant to be\ndiscovered, not defined.",
  introText:
    "Where wilderness meets imagination. Where conversations wander, ideas take shape, and the ordinary begins to feel unfamiliar.\n\nA place to question, create, restore, and belong.",
  primaryLabel: "Enter the estate",
  primaryUrl: "/estate",
  secondaryLabel: "Our way of thinking",
  secondaryUrl: "/philosophy",
  featuredExperiences: `Stay | A home away from home, immersed in nature. | /stay |
Create | A space for imagination, experimentation, and expression. | /create |
Gather | Where different minds, ideas, and experiences meet. | /gather |
Restore | An invitation to slow down, reconnect, and renew. | /restore | `,
  featuredImages: [],
  sections: creativeSections,
};
export const settingsDefault: ContentData = {
  stayStatus: "Not open yet",
  name: site.name,
  webAddress: site.origin,
  instagramUrl: site.instagram,
  facebookUrl: "",
  whatsappNumber: "",
  tagline: "A home for curious minds.",
  email: "",
  phone: "",
  location: site.location,
  logo: "",
  favicon: "",
  seoTitle: site.name,
  seoDescription: site.location,
};
export function defaults(
  resource: Resource,
): { id: string; data: ContentData }[] {
  if (resource === "homepage") return [{ id: "home", data: homepageDefault }];
  if (resource === "settings") return [{ id: "site", data: settingsDefault }];
  if (resource === "residences")
    return residences.map((h) => ({
      id: h.slug,
      data: {
        name: h.name,
        description: h.description,
        bedrooms: "",
        bathrooms: "",
        capacity: "",
        amenities: "",
        image: h.image,
        gallery: [],
        shortTerm: true,
        longTerm: true,
        minimumStay: "",
        price: "",
      },
    }));
  if (resource === "facilities") {
    const list = [
      [
        "private-lake",
        "Private lake",
        "A five-acre private lake.",
        "estate",
      ],
      [
        "koi-pond",
        "Koi pond",
        "A peaceful one-acre pond with koi fish.",
        "estate",
      ],
      [
        "sauna",
        "Sauna",
        "Heat, stillness, and relaxation surrounded by nature.",
        "restore",
      ],
      ["steam", "Steam room", "A restorative steam experience.", "restore"],
      [
        "cold-plunge",
        "Cold plunge",
        "Invigorating cold-water immersion.",
        "restore",
      ],
      [
        "camping",
        "Tent camping",
        "Designated tent camping areas in a private natural setting.",
        "camp-rv",
      ],
      [
        "rv",
        "RV hookups",
        "RV parking and available hookups. Specifications remain to be confirmed.",
        "camp-rv",
      ],
      [
        "indoor",
        "Indoor gathering space",
        "Flexible spaces for workshops, meetings, and smaller gatherings.",
        "gather",
      ],
      [
        "outdoor",
        "Outdoor gathering grounds",
        "Spaces for retreats and private celebrations, subject to verified capacity and approvals.",
        "gather",
      ],
      [
        "woodworking",
        "Woodworking",
        "A dedicated space for woodworking and craftsmanship.",
        "create",
      ],
      [
        "welding",
        "Welding & fabrication",
        "Facilities for metalworking and creative fabrication.",
        "create",
      ],
      [
        "cultivation",
        "Mushroom cultivation",
        "Learn how to grow culinary mushrooms, from preparing the growing medium to caring for a crop.",
        "create",
      ],
    ];
    const existing = list.map(([id, name, description, group]) => ({
      id,
      data: {
        name,
        description,
        group,
        image: "",
        gallery: [],
        amenities: "",
        availability: "By inquiry, subject to confirmation",
        rules:
          "Subject to availability, appropriate supervision, safety requirements, and applicable permissions.",
        interest:
          group === "create"
            ? "Creative Workshop"
            : group === "restore"
              ? "Wellness Retreat"
              : group === "camp-rv"
                ? id === "rv"
                  ? "RV Stay / RV Hookup"
                  : "Tent Camping"
                : "General Inquiry",
        inquiryLabel: "Inquire about this experience",
      },
    }));
    // Keep the original cultivation record and its permissions on Create.
    return [...existing, ...offerings.filter(item => item.id !== "cultivation").map((item, index) => ({
      id: item.id,
      data: {
        ...item, position: (index + 1) * 10,
        image: illustrations[item.id] ? "/illustrations/" + illustrations[item.id][0] + ".jpg" : "",
        gallery: [], amenities: "", availability: "", rules: "",
        inquiryLabel: "Ask about this",
      },
    }))];
  }
  return [];
}
export function blank(resource: Resource): ContentData {
  const data: ContentData = {};
  for (const field of fieldSets[resource])
    data[field.key] =
      field.type === "checkbox"
        ? false
        : field.type === "gallery" || field.type === "sections"
          ? []
          : field.type === "select"
            ? field.options![0]
            : "";
  return data;
}
export const labelFor = (record: ContentRecord) =>
  String(record.draft.name || record.draft.title || record.id);
export const isStock = (src: string) => src.includes("images.unsplash.com") || src.startsWith("/illustrations/");
export function validateForPublish(resource: Resource, data: ContentData) {
  if (resource === "events") {
    if (data.gatheringYear && (!data.completed || !data.image || !String(data.description).trim()))
      throw new Error("Add a photograph and a short memory before publishing a past gathering.");
    if (!data.lawfulConfirmed)
      throw new Error("Confirm this is a lawful event before publishing.");
    if (data.capacity !== "" && !data.capacityVerified)
      throw new Error("Verify attendance capacity before publishing.");
    if (
      /\b(ayahuasca|psilocybin|psychedelic|controlled substance)\b/i.test(
        String(data.title) + " " + String(data.description),
      )
    )
      throw new Error("Controlled-substance events cannot be published.");
    if (data.endDate && String(data.endDate) < String(data.date))
      throw new Error("The event end date must follow its start date.");
  }
}
// No HTML passes through journal rendering. Only a small Markdown subset is supported.
export const experiencePages = pages;
