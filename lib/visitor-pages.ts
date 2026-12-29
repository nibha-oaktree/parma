// Open each destination here only after its replacement has been reviewed.
export const finishedPages: readonly string[] = ["/"];

export function isFinished(path: string) {
  return finishedPages.includes(path);
}

// Existing aliases remain recognizable during the page-by-page review.
const previousPages = new Set([
  "/estate", "/stay", "/experiences", "/services", "/activities",
  "/restore", "/wellness", "/create", "/gather", "/camp-rv",
  "/events", "/gallery", "/journal", "/philosophy", "/meet-the-founder",
  "/healing-earth", "/around-parma", "/contact", "/privacy", "/terms",
  "/accessibility",
]);

export function isPreviousPage(path: string) {
  return !isFinished(path) && previousPages.has(path);
}
