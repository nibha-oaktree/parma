import { ensureNearbyUpgrade } from '../lib/nearby-upgrade';
import handler from "vinext/server/fetch-handler";
import { ensureCreativeUpgrade } from "../lib/creative-upgrade";
import { ensureBrandUpgrade } from "../lib/brand-upgrade";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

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
      await ensureBrandUpgrade((env as unknown as { DB?: D1Database }).DB);
      await ensureCreativeUpgrade((env as unknown as { DB?: D1Database }).DB);
      await ensureNearbyUpgrade((env as unknown as { DB?: D1Database }).DB);
      const response=await handler.fetch(request,env,ctx);
      const path=new URL(request.url).pathname;
      if(path==='/admin'||path.startsWith('/admin/')||path.startsWith('/api/admin/')){
        const secured=new Response(response.body,response);
        secured.headers.set('Cache-Control','private, no-store, max-age=0');
        secured.headers.set('X-Robots-Tag','noindex, nofollow');
        secured.headers.append('Vary','Cookie');
        return secured;
      }
      return response;
    });
  },
};

export default worker;
