# PARMA Private Studio — owner guide

## Open your dashboard

Go to **https://parma-nature-estate.fondbee1024.chatgpt.site/admin** and choose **Sign in with ChatGPT**. Use the account that owns this Site. Its verified email has been configured as the initial owner on the server. There is no public admin signup or shared dashboard password.

The public website remains public. Signing in does not grant someone administrative access: their verified account must match the configured owner or an active account added by that owner.

## A simple publishing rhythm

1. Choose Homepage, Residences, Estate facilities, Events & retreats, Journal, Social profiles, or Site settings.
2. Make your changes and select **Save draft**. The current public version stays as it is.
3. Select **Preview draft** to open a private preview. You must save first.
4. Select **Publish** to make the saved version live. If you have unsaved edits, Publish saves and validates them first.

Use **Revision history** to restore an earlier version as a draft. Publishing is still a separate step. If another session has changed an entry, the dashboard asks you to reload rather than overwriting that work.

The initial homepage, settings, residences, and facilities start with the existing verified content. Editing them creates database records; no source-code changes are needed. Empty specifications stay unconfirmed until supplied.

## Homepage

Edit the headline, subtitle, hero photo or video, introduction, featured experiences, calls to action, and Life at PARMA photographs. Featured experiences have individual title, description, destination, and photograph controls. The section list supports drag-and-drop or up/down buttons, with a visibility checkbox for each section. Keep an image selected as a poster when using a hero video. Videos are muted; reduced-motion visitors see the poster.

## Photos, videos, and albums

Open **Media library**. Choose a category and optionally type an album name; using a new name creates that album grouping. Drag up to 20 files onto the upload area, or click it to choose files.

- Photos: JPEG, PNG, or WebP, up to 12 MB each.
- Videos: MP4 or WebM, up to 30 MB each. Encode videos for the web before uploading; automatic video transcoding is not included.
- Photographs are automatically decoded, resized to up to 2400, 1280, and 640 pixels, and encoded as WebP in the browser. The upload strips embedded photo metadata. Server-side signature and size checks validate the uploaded files.
- New files are private. You can view them in the signed-in library, but anonymous visitors cannot retrieve them.
- Open an asset to change its name, description, alt text, category, album, featured status, order, or optional social-post URL.
- Add useful alt text before publishing. **Publish to public gallery** makes the file publicly viewable and adds it to the main gallery.
- Selecting private media in a draft does not expose it. Publishing content makes its selected assets public after validation.
- Assign published photographs to **COMMUNITY** for the automatic Life at PARMA curation. Homepage-selected photographs can also be arranged in the homepage editor.
- Use the arrows or drag files to reorder the library. The homepage and residence gallery editors have their own order controls.
- Replacing a published file asks for confirmation, because every place using that asset changes. Deleting a file also asks for confirmation. Published references block deletion or making that asset private; unassign or unpublish those references first.

The library includes a photo/video picker wherever a content editor needs a media asset. No social platform is scraped, and no automatic social feed is configured.

## Residences and facilities

Each residence has independent specifications, amenities, gallery, availability flags, minimum stay, and pricing. Unpublish a listing to remove it from public Stay pages. House 1–5 are retained; the editor also supports additional listings if the estate’s confirmed inventory changes.

Facilities have their own descriptions, photographs, amenities, access rules, availability, inquiry label/category, and public section. The public sections are Estate, Restore, Camp & RV, Gather, and Create. Unpublishing removes that facility’s managed listing. General editorial introductions and the explicitly conceptual map remain separate from facility records.

Do not enter unverified counts, prices, hookup specifications, access permissions, or event capacities. The website keeps unknown details blank or marked for confirmation.

## Events and journal

Add an event, set a unique lowercase URL slug, choose its date/category, add details and a poster, then save and publish. Capacity appears publicly only when you enter a limit and confirm it is verified. Publishing requires confirmation that the event is lawful; controlled-substance event descriptions are blocked. External registration links must use HTTPS. The website does not sell tickets or accept payments. Mark completed events as completed or unpublish them.

Journal stories support headings, bold, italic, lists, and HTTPS links through a safe Markdown editor. Raw HTML is displayed as text rather than executed. Each story has an image, category, date, introduction, and SEO fields. Stories dated in the future stay out of the public journal until their publication date; they must already have been published by an administrator. A private preview remains available to authorized editors.

## Social profiles and contact details

Use **Social profiles** to add Instagram, Facebook, YouTube, TikTok, Pinterest, WhatsApp, or a custom HTTPS link. Publish a profile and enable its visibility to show it in the footer and Contact page. Disable it and publish again to remove it from public display.

Use **Site settings** for the estate name, tagline, public contact email/phone, general location, logo, favicon, and SEO defaults. Keep the location general; no private street address is required. Public contact information is separate from server-only notification credentials.

## Inquiry inbox

Owners and administrators can search/filter inquiries, open contact details and plans, change the stage to new/contacted/pending/closed, add private notes, and export the current filtered results as CSV. Private notes and contact details never appear on public pages. CSV exports are limited to the latest 2,000 matching records and include formula-safety escaping.

**Email delivery is not yet connected.** A Resend API key, verified sender, and management destination were not provided. Until those are configured, public submissions show a clear error and do not claim to be received. Database and media storage are provisioned separately and do not require an email provider.

To offer a direct fallback, enter an owner-approved business email or phone under **Site settings**. These fields are public and separate from the server-only notification addresses. The Contact page can show the fallback while the online form is unavailable.

Once delivery is configured, inquiries are saved in D1 first, with management/guest emails sent through the provider. Provider acceptance is not a guarantee of inbox placement. A failed email attempt retains the saved inquiry, records `email_failed`, and shows an honest saved-but-not-delivered error. Check such records in the inbox; an automatic retry queue is not included.

## People and permissions

Only the owner can open **People & permissions** to authorize or disable another verified email.

- **Owner:** content, publishing, inquiries, media, and role management.
- **Administrator:** content, publishing, inquiries, and media; cannot grant roles.
- **Editor:** draft content and private media; cannot publish, view inquiries, or grant roles.

The configured owner cannot be removed from this screen. Changing the Site owner requires changing the server-only owner configuration with the Site’s hosting controls. Authorizing an email does not send an invitation email; share the dashboard URL with that person separately.

## Services and deployment

The site extends its existing Cloudflare D1 backend and Sites-managed ChatGPT authentication. Supabase was not added because a backend already exists. R2 stores media privately; a server route authorizes private reads and serves only published files anonymously.

The tracked `.openai/hosting.json` declares `DB` (D1) and `BUCKET` (R2). Sites provisions them and applies schema migrations on deployment. `drizzle/0000_known_fenris.sql` is the original inquiry schema; `0001_military_jackal.sql` adds the CMS tables. Do not edit an already-applied migration.

Server-only runtime configuration:

| Key | Purpose | Status |
| --- | --- | --- |
| `ADMIN_OWNER_EMAIL` | Verified ChatGPT email allowed to bootstrap the owner role | Configured as a secret |
| `RATE_LIMIT_SALT` | Hashes inquiry request-address identifiers | Configured as a secret |
| `RESEND_API_KEY` | Resend key with sending permission for the approved sender domain | Missing at Sprint 008 inspection |
| `INQUIRY_FROM_EMAIL` | Owner-approved sender address on a [domain verified in Resend](https://resend.com/docs/dashboard/domains/introduction) | Missing at Sprint 008 inspection |
| `INQUIRY_TO_EMAIL` | Owner-approved and monitored management inbox | Missing at Sprint 008 inspection |

The inquiry handler also requires the existing D1 `DB` binding with the `inquiries` and `inquiry_rate_limits` tables. With separately approved setup and publication, verify one controlled inquiry in D1, the management inbox, and a controlled guest inbox. Provider acceptance alone does not verify receipt. The production check for Sprint 008 confirmed key presence only. Store the [sending key](https://resend.com/docs/dashboard/api-keys/introduction) in the production environment as a secret and keep the sender and recipient server-side.

Set runtime values with Sites environment controls, then deploy the saved version to apply the new environment revision. Never place secrets in public settings, browser code, the hosting manifest, or `NEXT_PUBLIC_*` variables. No custom domain or automatic social API integration is configured.

For source changes, use the retained Sites workflow: obtain a source credential for this Site, open the existing checkout with the helper, build/check, push the exact source, save its archive-backed version, and deploy using the public audience operation. Preserve the current public audience. Routine dashboard publishing writes the content database and needs no code deployment.

## Developer checks and local preview

```sh
pnpm typecheck
pnpm lint
pnpm test:cms
pnpm build
```

The application uses Next.js App Router conventions compiled by Vinext for Sites/Cloudflare Workers. Keep the starter’s Vite/Sites integrations.

For local testing, use an untracked `.dev.vars` with `ADMIN_OWNER_EMAIL=seedy@sites.test` and a local-only `RATE_LIMIT_SALT`. The Sites development plugin strips forged identity headers and provides a local sign-in fixture only on loopback. This fixture is not included in production. Do not copy local test values into production configuration.

Build to generate `dist/server/wrangler.json`. Apply the two migrations to the local database once, in order, using the starter README’s local D1 commands. Then run `pnpm dev` and open the printed local URL. Local DB/media state is separate from production.

`pnpm test:integration` uses only localhost and intentionally mutates disposable local fixtures to verify authorization, drafts, preview, publishing, media visibility, upload validation, event/journal pages, referenced-file protection, and the honest disconnected email state. Never run CMS mutation tests against production. `scripts/check-site.mjs` checks public routes. `scripts/check-editor.mjs` is for the separately configured local editor fixture; it verifies restricted roles.

## Remaining owner content

Authentic estate photos, house specifications, social profiles, actual events, and journal stories still need to be supplied. Empty event/journal pages are deliberate; no events, stories, testimonials, approvals, or prices have been invented. Physical accessibility, lake permissions, event approvals, and final legal/booking information still need confirmation.
