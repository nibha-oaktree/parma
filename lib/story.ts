import type { ContentData } from "./cms-shared";

export function gatheringYear(data: ContentData) {
  if (!data.completed) return "";
  const today = new Date().toISOString().slice(0, 10);
  const year = String(data.gatheringYear || "");
  if (year) return year <= today.slice(0, 4) ? year : "";
  const date = String(data.endDate || data.date || "");
  return date && date <= today ? date.slice(0, 4) : "";
}
