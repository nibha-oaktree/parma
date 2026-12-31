// Run on a clean source checkout. Only writes to a newly-created staging directory.
import { rmSync, mkdirSync, readFileSync, writeFileSync, cpSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
const stage = resolve(process.argv[2] || ".");
assert(!existsSync(stage), "Use a fresh directory outside the repository");
assert(!stage.startsWith(root + "/"));
mkdirSync(stage);
for (const entry of ["app","components","hooks","lib","worker","scripts","tests","public",
  "package.json","tsconfig.json","next-env.d.ts","vite.config.ts","postcss.config.mjs","drizzle.config.ts",".openai/hosting.json"]) {
  if (existsSync(entry)) cpSync(entry,join(stage,entry), {
    recursive:true,
    filter:file=>!/(?:^|\/)\.env|\.DS_Store$/.test(file)
  });
}

// The first release is email-link only. Keep the full CMS and rehearsal in the
// original tree. Omit private dashboard routes, all test handlers and mail code.
function change(file,transform) {
  const src = readFileSync(join(stage,file),"utf8");
  const body = transform(src);
  assert.notEqual(src,body,"Check the release boundary in "+file);
  writeFileSync(join(stage,file),body);
}
function omit(file) {
  // The destination is a new copy only. Original worktrees are never modified.
  const target=join(stage,file);
  assert(target.startsWith(stage+"/") && existsSync(target));
  rmSync(target,{recursive:true});
}

for(const name of ["api/reservations","api/inquiries","api/admin","admin","media"]) omit("app/"+name);
change("app/layout.tsx",s=>s.replace('import { Reservations } from "@/components/reservations";','')
  .replace("{reviewMode() && <Reservations />}",""));
change("components/visitor-message.tsx",s=>{
  const start=s.indexOf("export function SayHello");
  assert(start>0);
  return s.slice(0,s.indexOf("import { inquirySchema"))+
    'export function MessageForm(_: {email:string;small?:boolean}) { return null; }\n'+
    s.slice(start).replace(/\{forms \? <p>[\s\S]*?\{forms && open && .*?\/\>\}/,
    '<p><a href={"mailto:" + email}>{email}</a></p>');

});
change("components/visitor-link.tsx",s=>s.slice(0,s.indexOf('  if (href === "#reservations")'))+s.slice(s.indexOf('  if (!isFinished(href))')));
change("lib/launch.ts",s=>'export function reviewMode() { return false; }\nexport function inquiryEnabled() { return false; }\n\n'+s.slice(s.indexOf("export function visitorOrigin")));
change("worker/index.ts",s=>{
  // Visitor requests must never trigger legacy data upgrades on the live database.
  for (const name of ["Brand","Creative","Nearby"]) {
    const lines = s.split("\n");
    const keep = lines.filter(line => !line.startsWith("import { ensure"+name+"Upgrade }") &&
      !line.trimStart().startsWith("await ensure"+name+"Upgrade("));
    assert.equal(lines.length - keep.length, 2, "Check upgrade guard: "+name);
    s = keep.join("\n");
  }
  assert(!s.includes("Upgrade("));
  const start=s.indexOf('      const dashboard =');
  const end=s.indexOf('      if (path === "/robots.txt")');
  assert(start>0 && end>start);
  return s.slice(0,start)+`      // This visitor-only delivery contains no dashboard, form or test endpoints.
      const routes = decodeURIComponent(path).replaceAll(/\\\\/g,"/");
      if (/^\\/+(?:admin|api)(?:\\/|$)/i.test(routes)) {
        return new Response(null, {status:403,headers:{"Cache-Control":"private, no-store","X-Robots-Tag":"noindex"}});
      }
      const live = mode === "launch";
`+s.slice(end);
});
for (const file of ["app/page.tsx","app/estate/page.tsx","app/story/page.tsx","app/experiences/page.tsx","components/seasonal-photos.tsx","components/cottage-photo.tsx","components/lake-film.tsx"]) {
  change(file,s=>s.replaceAll("/_review/","/visitor-media/").replaceAll('runtime().SEASONS_PREVIEW === "1"','true').replaceAll('runtime().SEASONS_PREVIEW !== "1"','false'));
}

change("lib/content.ts",s=>s.replace(/^  \["Reservations", "#reservations"\],?$/m,""));
change("components/estate-footer.tsx",s=>s.replace('.filter(([, href]) => review || href !== "#reservations")','').replace(/ className=\{href === "#reservations" [^}]+\}/,""));
change("components/estate-ui.tsx",s=>s.replace('.filter(([, href]) => review || href !== "#reservations")','').replace('(review ? "#reservations" : "/contact")','"/contact"'));

change("components/inquiry-form.tsx", () =>
  'export function InquiryForm(_props: Record<string, unknown>) { return null; }\n');

// Also clean unused server-rendered variants. A retired route can still create
// a server chunk even though visitors receive a redirect.
for (const file of ["components/visit-guide.tsx","app/stay/page.tsx"]) {
  change(file,s=>s.replaceAll("/_review/","/visitor-media/"));
}
change("app/privacy/page.tsx",s => s.replace(/\{reviewMode\(\) \? \([\s\S]+?: inquiryEnabled\(\) \? \(/,"{inquiryEnabled() ? ("));
change("components/living-community.tsx",s=>s.replace(/\{review \? "Private review[^"]*" : ("[^"]*")\}/,'{$1}'));
change("app/estate/estate-field-guide.tsx",s=>s.replace(/<p className="estate-field-kicker">Private review[^<]*<\/p>/,''));
