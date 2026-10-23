# Phase 3 update

The private CMS, owner sign-in, media library, events, journal, social settings, and inquiry inbox are now implemented. Start with [the current owner and deployment guide](ADMIN-GUIDE.md). The notes below describe the original website baseline; where they differ, use ADMIN-GUIDE.md.

# PARMA — Private Nature Estate

A complete responsive estate website with nine main destinations, five residence detail pages, a conceptual interactive map, filtered gallery and lightbox, legal/accessibility pages, and a server-processed inquiry system.

## Run locally

Use Node 22.13+ and pnpm. The app uses React 19, TypeScript, Next.js App Router conventions, Tailwind CSS 4, Motion, and Lucide. For Sites hosting, Vinext builds the App Router application for Cloudflare Workers. This is a Next-compatible Vinext deployment, not a standard `next build` deployment. Keep the starter’s `sites()` Vite integration.

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:5173. In Codex environments use the Sites installation helper instead of running competing package installers. The installed bundled pnpm may be version 11; its required native build scripts are allowlisted in `pnpm-workspace.yaml`.

```sh
pnpm typecheck
pnpm lint
pnpm build
node scripts/check-site.mjs
```

The last command expects the dev server on port 5173; set `TEST_ORIGIN` to check another running instance. It never sends a real inquiry when integrations are connected. Build output is in `dist/`.

## Content editing

Edit `lib/content.ts` for the origin/contact information, navigation, all five residence records, estate features, camping/RV/wellness/gather/create offerings, gallery categories and images, and inquiry types. The data is separate from presentation so a CMS adapter can replace it later.

Residence bedrooms, bathrooms, capacities, amenities, minimum stays, and pricing are deliberately unconfirmed. Replace each residence’s description, image, and data only with verified information. Add actual property photography to `public/images/` and use `/images/filename.webp` in the content data. Update the homepage hero source in `app/page.tsx` and its disclaimer once authentic photography is available.

All current images are labeled stock placeholders. `SiteImage` requests responsive image widths from the stock image service. For local replacement images, export optimized WebP/AVIF variants and update the adapter to emit their `srcset`, or connect a CMS image service. The homepage hero loads eagerly; below-the-fold images load lazily. Fonts load from Google Fonts with serif/sans fallbacks.

Gallery entries support `kind: 'video'`, `src`, and `poster` for real videos, or the default photo kind. Add media only when approved property files exist. Provide descriptive titles and captions. No property film is currently available.

The estate map is intentionally conceptual, clearly labeled and not to scale. Replace the illustration and point coordinates only after receiving an accurate site plan. No map point is a real location claim. The five houses are grouped under residences until their positions are confirmed.

## Connect inquiries

Current status: **email integration is not connected**. No live email credentials or destination address were supplied. The form checks `/api/inquiries` and displays a clear setup notice. Valid submissions return 503 until all services exist; it never pretends a disconnected inquiry succeeded.

1. `.openai/hosting.json` declares the `DB` D1 binding. Sites provisions this database and applies the Drizzle migration during publication.
2. Configure these **server-only runtime values** through Sites environment settings (not source files):
   - `RESEND_API_KEY`: transactional email provider key.
   - `INQUIRY_FROM_EMAIL`: sender on a verified sending domain.
   - `INQUIRY_TO_EMAIL`: confirmed property management destination.
   - `RATE_LIMIT_SALT`: a high-entropy secret used only for hashing rate-limit identifiers.
3. For local Workers preview, place equivalent values in an untracked `.dev.vars` file. See `.env.example` for key names. Never place secrets in `NEXT_PUBLIC_*`, the content file, or the hosting manifest.
4. Apply local D1 migrations before connected local testing. Hosted and local databases are separate. Use the starter README’s local D1 migration commands; generate future schema changes with `pnpm db:generate`.
5. Verify your sending domain, then submit one authorized inquiry with a controlled guest mailbox. Check the D1 record, management notification, and guest acknowledgment. This live test cannot be completed without credentials.

The API validates on both client and server, rejects cross-origin writes and oversized requests, checks a honeypot and submission timing, and uses an atomic persistent database counter to allow five attempts per request-address hash per hour. Expired rate records are cleaned on subsequent submissions. Raw IP addresses are not stored. Use a platform edge WAF/managed challenge for additional abuse protection if public traffic warrants it.

On submission, the API saves an inquiry first and sends the management and guest emails through Resend’s batch endpoint. A success response requires a saved record and provider acceptance. Provider acceptance is not a guarantee of inbox delivery. Failed email sends retain the inquiry with `email_failed` and return an honest saved-but-not-delivered error, including a reference; operators must review these records and retry notifications. The system does not include an administrative inbox or background email retry worker.

## Deployment

The private Sites identity is persisted in `.openai/hosting.json`. Reuse it for edits. Use the Sites workflow helper to run the build, commit/push the exact source state, and package `dist/` with its deployment manifest. Publish the saved version using the private deployment tool. Do not create another Site for this checkout or put credentials into shell arguments. The original starter README documents the platform runtime and local migrations.

For another hosting platform, keep the App Router components and adapt the Cloudflare-specific inquiry database binding and runtime environment access in `app/api/inquiries/route.ts`. Standard Next hosting requires an appropriate database adapter and a deployment configuration for that host.

## Before public launch

Supply authentic photography, verified house data, property management email and sender credentials, and the actual site plan. Confirm event uses/capacities, RV specifications, lake access, workshop access, and physical accessibility. Confirm the operator’s legal identity, privacy contact, data retention schedule, and booking terms; the supplied privacy and terms pages explicitly identify these open items. No prices, testimonials, approvals, or unknown property details have been invented.

The site is initially owner-private. Changing its audience is a separate owner decision.
