import { finishedPages, isPreviousPage, isFinished, previousHome, previousExperience, previousStory } from "../lib/visitor-pages";
import { visitorOrigin } from "../lib/launch";
import { published, publishedOne } from "../lib/cms-server";
import { pages } from "../lib/content";
import { ensureNearbyUpgrade } from '../lib/nearby-upgrade';
import handler from "vinext/server/fetch-handler";
import { ensureCreativeUpgrade } from "../lib/creative-upgrade";
import { ensureBrandUpgrade } from "../lib/brand-upgrade";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

async function previousDestination(path: string) {
  if (isFinished(path)) return false;
  if (isPreviousPage(path)) return true;
  if (Object.hasOwn(pages, path.slice(1))) return true;
  const detail = /^\/(stay|events|journal)\/([^/]+)$/.exec(path);
  if (!detail) return false;
  const [, section, slug] = detail;
  if (section === "stay") {
    return (await published("residences")).some(row => row.id === slug);
  }
  if (isFinished("/story")) return false;
  return (await published(section === "events" ? "events" : "journal")).some(({ data }) =>
    data.slug === slug && (section !== "journal" || String(data.date) <= new Date().toISOString().slice(0, 10))
  );
}

const worker = {
  fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    return runWithConnectorBinding(binding, async () => {
      // Keep the CMS, owner previews, files and API endpoints on their normal paths.
      const requested = new URL(request.url).pathname;
      const path = requested.replace(/\/+$/, "") || "/";
      const mode = (env as unknown as { SITE_MODE?: string }).SITE_MODE;
      const dashboard = /^\/(?:api\/)?admin(?:\/|$)/i.test(path);
      const hidden = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" };
      if (dashboard && mode !== "review") {
        // Only trust identity headers from the Sites edge, with no alternate origin.
        const visitor = request.headers.get("oai-authenticated-user-id");
        const email = request.headers.get("oai-authenticated-user-email")?.toLowerCase();
        const owner = (env as unknown as { ADMIN_OWNER_EMAIL?: string }).ADMIN_OWNER_EMAIL;
        if (!visitor || !email || !owner || email !== owner.trim().toLowerCase()) {
          return new Response("Forbidden", {status:403, headers:hidden});
        }
      }
      if (mode !== "review" && path === "/api/reservations") {
        return new Response(null, {status:403, headers:hidden});
      }
      const live = mode === "launch";
      if (path === "/robots.txt") {
        const rules = live ? "Allow: /\nDisallow: /admin\nDisallow: /api/\n" : "Disallow: /\n";
        const address = live ? visitorOrigin((await publishedOne("settings","site"))?.webAddress) : "";
        return new Response("User-agent: *\n" + rules + (live ? "Sitemap: " + address + "/sitemap.xml\n" : ""),
          {headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
      }
      if (path === "/sitemap.xml") {
        const base = visitorOrigin((await publishedOne("settings","site"))?.webAddress);
        const urls = finishedPages.map(page => "<url><loc>" + base + page + "</loc></url>");
        return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join("") + "</urlset>",
          { headers: {"Content-Type":"application/xml", "Cache-Control":"no-store"} });
      }
      if (["GET", "HEAD"].includes(request.method)) {
        const address = path.replace(/\/index\.html$/, "");
        const destination = previousHome(address) || previousExperience(address) || previousStory(address);
        if (destination || await previousDestination(address)) {
          return new Response(null, {
            status: 307,
            headers: {
              Location: destination || "/",
              "Cache-Control": "private, no-store",
              "X-Robots-Tag": "noindex",
            },
          });
        }
      }
      await ensureBrandUpgrade((env as unknown as { DB?: D1Database }).DB);
      await ensureCreativeUpgrade((env as unknown as { DB?: D1Database }).DB);
      await ensureNearbyUpgrade((env as unknown as { DB?: D1Database }).DB);
      const response=await handler.fetch(request,env,ctx);

      if(path==='/admin'||path.startsWith('/admin/')||path.startsWith('/api/admin/')){
        const secured=new Response(response.body,response);
        secured.headers.set('Cache-Control','private, no-store, max-age=0');
        secured.headers.set('X-Robots-Tag','noindex, nofollow');
        secured.headers.append('Vary','Cookie');
        return secured;
      }
      if (response.headers.get("Content-Type")?.includes("text/html")) {
        const result = new Response(response.body, response);
        result.headers.set("Cache-Control","private, no-store");
        if (!live || !isFinished(path) || response.status !== 200) {
          result.headers.set("X-Robots-Tag","noindex, nofollow");
          return result;
        }
        const base = visitorOrigin((await publishedOne("settings","site"))?.webAddress);
        const link = base + path;
        const photo = base + "/estate-media/DJI_0236-HDR-2400.jpg";
        return new HTMLRewriter()
          .on('meta[property="og:image"],meta[name="twitter:image"]', {
            element(tag) { tag.remove(); }
          })
          .on("head", {
          element(head) {
            head.append(`<link rel="canonical" href="${link}"><meta property="og:url" content="${link}"><meta property="og:image" content="${photo}"><meta name="twitter:image" content="${photo}">`, {html:true});
          }
        }).transform(result);
      }
      return response;
    });
  },
};

export default worker;
