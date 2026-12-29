import type { ContentData } from "./cms-shared";
import { studioId, type homes } from "./visitor-pages";

const bedroomWords = ["", "One bedroom", "Two bedrooms", "Three bedrooms", "Four bedrooms", "Five bedrooms"];

// Keep these display defaults out of the raw draft and publication history.
export function homeSummary(home: typeof homes[number], record: ContentData) {
  const stored = String(record.name || "").trim();
  const name = !stored || /^House \d+$/i.test(stored) ? home.name : stored;
  const count = Number(record.bedrooms) || home.bedrooms;
  const bedrooms = bedroomWords[count] || `${count} bedrooms`;
  const kitchen = home.id === studioId && record.studioKitchen !== "No";
  return { name, fact: kitchen ? bedrooms + ", with its own kitchen" : bedrooms };
}
