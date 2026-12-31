// Run only in a fresh, private visitor staging directory after stage-launch.mjs.
// Never log the launch inputs or commit the generated copy.
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync, cpSync } from "node:fs";
import { resolve } from "node:path";
const [inputs, variant] = process.argv.slice(2);
assert(["on", "off"].includes(variant));
assert(!existsSync("app/admin") && !existsSync("drizzle") && !existsSync("app/media"));
const read = name => readFileSync(resolve(inputs, name), "utf8").trim();
const contact = read("local-contact.txt");
assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact));
const note = variant === "on" ? read("note.txt") : "";
if (variant === "on") assert(note.length > 0);
const settings = {
  email: contact, webAddress: "https://parmabynibha.com",
  instagramUrl: "https://www.instagram.com/parmabynibha/",
  stayStatus: "Not open yet", facebookUrl: "", whatsappNumber: "",
};
function edit(file, transform) {
  const before = readFileSync(file, "utf8");
  const after = transform(before);
  assert.notEqual(before, after, file);
  writeFileSync(file, after, {mode: 0o600});
}
edit("worker/index.ts", s => s.replace(/const mode = .*SITE_MODE;?/, 'const mode = "launch";'));
edit("lib/cms-server.ts", s => {
  const end = s.indexOf("export const runtime");
  assert(end > 0);
  return s.slice(0,end).replace('import { env } from "cloudflare:workers";','') + `
export const runtime = (): CmsEnv => ({});
export const published = cache(async (resource: Resource): Promise<{ id: string; data: ContentData }[]> => {
  if (resource === "settings") return [{id:"site",data:{...settingsDefault,...${JSON.stringify(settings)}}}];
  return defaults(resource);
});
export async function publishedOne(resource: Resource, id?: string) {
  return (await published(resource)).find(row => !id || row.id === id)?.data;
}
export const publicMedia = cache(async (_category?: string, _album?: string, _kind?: "image"): Promise<Record<string,unknown>[]> => []);
`;
});
edit("app/story/page.tsx", s => {
  const start = s.indexOf("  const note =");
  const end = s.indexOf("  const paragraphs");
  assert(start > 0 && end > start);
  return s.slice(0,start) + "  const note: string = " + JSON.stringify(note) + ";\n" + s.slice(end);
});
cpSync(resolve(inputs,"fonts"),"public/fonts",{recursive:true});
edit("app/globals.css", s => s.replace(/^@import url\("https:\/\/fonts.googleapis.com.*$/m,"")
  .replace('@import "./appearance.css";', `@import "./appearance.css";
@font-face { font-family:"DM Sans"; font-weight:100 1000; font-display:swap; src:url("/fonts/dm.ttf") format("truetype"); }
@font-face { font-family:"Libre Caslon Display"; font-weight:400; font-display:swap; src:url("/fonts/caslon.ttf") format("truetype"); }`));
// The visitor worker has no staff routes. Omit staff-only action modules too.
for (const name of ["admin-auth", "cms-actions"]) {
  const { unlinkSync } = await import("node:fs");
  unlinkSync("lib/" + name + ".ts");
}
