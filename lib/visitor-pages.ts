// Open each destination here only after its replacement has been reviewed.
export const finishedPages: readonly string[] = ["/", "/estate", "/sanctuaries", "/experiences", "/story", "/contact", "/privacy", "/terms", "/accessibility"];

export function isFinished(path: string) {
  return finishedPages.includes(path);
}

const storyAliases = new Set(["/philosophy", "/meet-the-founder", "/healing-earth", "/journal"]);

export function previousStory(path: string) {
  if (isFinished("/story") && storyAliases.has(path)) return "/story";
}

// Existing aliases remain recognizable during the page-by-page review.
const previousPages = new Set([
  "/homes", "/stay", "/services", "/activities",
  "/restore", "/wellness", "/create", "/gather", "/camp-rv",
  "/events", "/gallery", "/journal", "/philosophy", "/meet-the-founder",
  "/healing-earth", "/around-parma", "/contact", "/privacy", "/terms",
  "/accessibility",
]);

export function isPreviousPage(path: string) {
  return !isFinished(path) && previousPages.has(path);
}

// Keep anchors stable even when the owner changes a displayed residence name.
export const homes = [
  { id: "house-1", anchor: "madrone", name: "Madrone", bedrooms: 2 },
  { id: "house-2", anchor: "manzanita", name: "Manzanita", bedrooms: 2 },
  { id: "house-3", anchor: "cedar", name: "Cedar", bedrooms: 2 },
  { id: "house-4", anchor: "dogwood", name: "Dogwood", bedrooms: 2 },
  { id: "house-5", anchor: "studio", name: "The Studio", bedrooms: 1 },
] as const;

export const studioId = homes.find(home => home.anchor === "studio")!.id;

export function previousHome(path: string) {
  if (!isFinished("/sanctuaries")) return;
  if (path === "/gallery") return "/estate";
  if (path === "/homes" || path === "/stay") return "/sanctuaries";
  const home = homes.find(({ id }) => path === "/stay/" + id);
  if (home) return "/sanctuaries#" + home.anchor;
}

const activityAliases = new Set([
  "/services", "/activities", "/restore", "/create", "/gather", "/camp-rv", "/events",
]);

export function previousExperience(path: string) {
  if (!isFinished("/experiences") || isFinished(path)) return;
  if (path === "/around-parma") return "/experiences#hidden-gems";
  if (activityAliases.has(path)) {
    return "/experiences";
  }
}
