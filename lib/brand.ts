export const BRAND_NAME = "PARMA by Nibha";
/** Rebrand visible copy without changing URLs, email addresses or identifiers. */
export function rebrandText(text: string): string {
  return text.replace(
    /https?:\/\/[^\s<>"']+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|\bPARMA(?: Nature Estate)?(?: by Nibha)?\b/gi,
    (match) => /^(https?:\/\/)|@/i.test(match) ? match : BRAND_NAME,
  );
}
const copyFields = new Set([
  "name", "title", "description", "headline", "subtitle", "positioning",
  "introTitle", "introText", "primaryLabel", "secondaryLabel", "tagline",
  "seoTitle", "seoDescription", "featuredExperiences", "body", "content",
  "excerpt", "alt", "amenities", "availability", "minimumStay", "price",
]);
export function rebrandContent(data: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(data).map(([key, value]) => [
    key, copyFields.has(key) && typeof value === "string" ? rebrandText(value) : value,
  ]));
}
