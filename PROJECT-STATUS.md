# PARMA by Nibha — Project status

Updated: 11 December 2026

## Current state
**Sprint 015 is ready for private owner review.** The integrated candidate includes Create and Gather, the Founder review and earlier integrated work. Version 6 remains the last recorded public release. On 11 December the public inquiry availability check returned `connected=false`. A working contact route remains a launch priority. No deployment was made.

### Previous milestones
Pre-launch website. Owner accepted Sprint 001 and authorized Sprint 002 on 8 December 2026. Sprint 002 is complete: prioritized issues and the markdown roadmap below establish GitHub product tracking. Sprint 003 identified an inquiry recovery defect, and Sprint 004 implemented and verified the repair in a draft PR. Sprint 005 reproduced the inquiry flow on isolated Workers/D1 and verified inbox access. Issue #1 remains open for owner review and live delivery verification. Nibha explicitly authorized publication of the accepted Sprint 001 cinematic homepage on 8 December 2026. Version 6 is published and publicly verified at the existing PARMA URL. Inquiry delivery remains disconnected. Sprint 008 Contact improvements passed local verification and are ready for owner review in draft PR #11. Nibha accepted Sprints 004 and 005 for their verified local scope only on 8 December 2026. Sprint 006 has a private gallery preview ready for review. Sprint 007 verified the gallery preparation locally. The final photo edit awaits owner selection and rights confirmation. Sprint 009 Beyond PARMA is ready for owner review on a feature branch. Sprint 010’s estate map artistic concept is ready for owner review. Guest-map geography and access are pending in #12. Sprint 011 Old Souls & Wild Hearts is ready for owner review on a branch based on Sprint 009. Sprint 012 Explore the Sierra is ready for owner review on a branch based on Sprint 011. Sprint 013 brings those website improvements and the inquiry draft into one review-only branch. Sprint 014 adds a private first-person founder page for editorial approval on a branch based on the integration.

## Existing features
- PARMA by Nibha branding and editorial, responsive layouts.
- Estate, stays/residences, Create, Gather, Restore, gallery, journal, events, contact and policy routes.
- Beyond PARMA regional page and editable introduction.
- Administrative content management, media library, homepage editing, draft previews and access controls.
- Inquiry form and inquiry links; delivery still requires independent verification.
- Cinematic hero supports owner-selected photograph/video and reduced-motion controls.

These describe implemented code, not a claim that every feature has passed end-to-end production verification.

## Sprint 001
Accepted by owner on 8 December 2026. Delivered:
- Authentic DJI_0236-HDR aerial lake/woodland photograph added as an optimized 2400px hero derivative; original preserved outside source control.
- Restrained cinematic greens, muted highlights, natural shadows and readable overlay.
- Existing branding, typography, layout, inquiry CTA and CMS retained.
- Hero remains editable through Homepage > Hero photograph.
- Mobile framing and bottom spacing keep the lake visible and links clear of the fixed inquiry bar.

Verification completed in the local browser:
- Desktop 1440×1000 and mobile 390×844 screenshots reviewed; photo loaded and no horizontal overflow at those widths.
- Home, Estate, Stay, Create, Gather, Restore, Journal and Contact navigation clicked at both widths.
- Both hero buttons and Inquire / Book destination checked.
- Existing admin hero field and photograph preview inspected.
- TypeScript and Git whitespace checks passed.
- No inquiries submitted; no admin publication action used.

## Known defects and verification limits
- Inquiry availability displayed inconsistently in initial versus later local observations. Email delivery and configuration remain unverified.
- Publication compatibility fix: missing/blank legacy hero fields now render the approved aerial photograph without rewriting CMS records; explicit nonempty photo selections and video settings remain authoritative. The wider CMS review in issue #5 remains outstanding.
- Local CMS records/media uploads are deliberately excluded from Git. A source checkout does not contain production guest data or runtime CMS state.
- Production build passed for the published version. Exhaustive regression and signed-in production CMS permissions/delivery tests remain outstanding.
- Property facts, accommodation specifications, access, rates, availability and future-experience claims require owner confirmation.

## Sprint 002 — completed
Scope: establish simple product tracking; no website implementation or deployment.
- Read the actual main branch, current status, README-PARMA.md, package scripts and inquiry handler; reconciled the prior Product manager direction.
- Checked all existing open/closed issues before creation: none existed. Created ten distinct actionable issues with priorities, acceptance criteria, dependencies and authorization boundaries.
- Recorded Sprint 001 acceptance and this roadmap in this single status file; no separate roadmap/status document is needed.
- GitHub Projects access is unavailable with the current CLI token (missing read:project); the connector exposes no Projects tools. Used issues plus this markdown board without requesting broader access.
- Connector issue writes returned 403; authenticated GitHub CLI completed the authorized issue creation and documentation update.

## Product roadmap and markdown board
P1 = pre-launch verification/content blockers; P2 = CMS configuration and creative enhancement; P3 = later discovery. Priorities are sequencing, not authorization to implement. No P0 emergency is established by current evidence.

| Order | Priority | Work item | Board status | Dependency |
| --- | --- | --- | --- | --- |
| 1 | P1 | [Inquiry availability, persistence and delivery](https://github.com/nibha-oaktree/parma/issues/1) | Sprint 008 Contact branch ready for review | Approved public fallback and separately authorized live email setup and verification |
| 2 | P1 | [Reproducible build and critical route regression](https://github.com/nibha-oaktree/parma/issues/2) | Backlog | Approved verification sprint |
| 3 | P1 | [Property facts, offerings and policy copy](https://github.com/nibha-oaktree/parma/issues/3) | Awaiting owner input | Confirmed public facts and policy decisions |
| 4 | P1 | [CMS access, drafts and persistence](https://github.com/nibha-oaktree/parma/issues/4) | Backlog | Other CMS workflow and permissions checks remain |
| 5 | P2 | [Saved CMS hero photograph](https://github.com/nibha-oaktree/parma/issues/5) | Backlog | Isolated reproduction; approval before changing owner content |
| 6 | P2 | [Authentic Life at PARMA gallery](https://github.com/nibha-oaktree/parma/issues/6) | Gallery preparation verified locally. Sprint 015 archive layout ready for review | Owner photo selection, usage rights and archive credits |
| 7 | P2 | [Homepage video, brand-film/reel and destination snippets](https://github.com/nibha-oaktree/parma/issues/7) | Backlog | Owner-selected footage and creative approval |
| 8 | P3 | [The Living Landscape / Beyond PARMA](https://github.com/nibha-oaktree/parma/issues/8) | Regional guide, Gold Country and Activities preview ready for owner review | Approve copy and photographs. Regional map and directory expansion remain in discovery. |
| 9 | P3 | [Seasonal events](https://github.com/nibha-oaktree/parma/issues/9) | Create and Gather ready for review. Community programming remains in discovery | Confirmed event details and permissions. Use existing CMS |
| 10 | P3 | [Healing Earth](https://github.com/nibha-oaktree/parma/issues/10) | Future discovery, including the sweat lodge concept | Owner decisions on offerings, permissions and safety |
| 11 | P3 | [Hand-illustrated estate map](https://github.com/nibha-oaktree/parma/issues/12) | Concept ready for owner review | Verified overhead base; owner-approved labels and guest access |
| 12 | P2 | [Meet the Founder](https://github.com/nibha-oaktree/parma/issues/13) | Private draft ready for owner review | Nibha’s verified story, previous mushroom project details and approved photos |
| 13 | P2 | [Bring Your Own Adventure arrangements](https://github.com/nibha-oaktree/parma/issues/14) | Backlog | Owner-confirmed access, capacity and restrictions. Dirt biking remains in discovery. |

Existing gallery, events, Beyond PARMA and Healing Earth routes are implemented baselines; these issues request review, curation or bounded future scope, not replacement systems. Existing brand/creative direction and media inventory are prior-direction inputs, not newly completed Sprint 002 deliverables.

Board workflow: Backlog / Awaiting owner input → Approved sprint → In progress → Owner review → Done. Move work only when its actual state changes; close issues with evidence and owner acceptance where required. No execution is currently in progress. Sprints 004 and 005 were accepted for their verified local scope. Sprint 006 awaits owner review. Sprint 007 is waiting on photo selection and website usage rights.

## Sprint 003 — From Curiosity to Reservation (8 December 2026)
Status: Ready for owner review. Authorized 15-minute investigation only; no implementation fixes or new sprint started. Development role performed isolated checks; Program Manager reviewed the harness, reran all 13 checks and independently reproduced the post-save failure. Reviewed main: 8a181c8b9665f9b9bfcbcb807c3c2b95a4bcedb7. Relevant local source files matched GitHub blob hashes.

### Existing guest journey
1. Header “Inquire / book”, homepage invitation and fixed inquiry entry lead to Contact. Residence links preselect category and house; Restore/Wellness, Gather and Create links preselect an interest. Gather also embeds the same form.
2. Accommodation, wellness/retreat, private event, creative workshop/residency, General Inquiry and Other categories already exist. Name, email, interest, a message of at least 20 characters and privacy consent are required; phone, dates, guests, accommodation and source are optional. Wedding/private event/music selections reveal event date, setting, type and budget fields.
3. Contact explicitly says rates, availability and specifications are confirmed individually; an inquiry does not reserve a stay/event. No prices, response deadline or availability promise was added.
4. The form checks GET /api/inquiries. Disconnected state says it cannot save/send and disables submission. Connected submission validates, saves a record first, then attempts management and guest acknowledgment emails.
5. Success thanks the guest; API returns a reference, but the form does not display it. Email acknowledgment explicitly distinguishes inquiry from confirmed reservation. On email failure, the saved reference and no-resubmit warning are shown, but the send button remains available.
6. Admin source provides owner/admin-only inbox, search, category/stage filters, details, email status, private notes, stages new/contacted/pending/closed and CSV export (latest 2,000 matches). Replying uses mailto; this is a manual conversation workflow, not a reservation/payment system.

### Verified evidence
- 13 passing isolated checks: disconnected GET=false and POST=503 with no email; wrong-origin 403; invalid email, missing consent, honeypot and too-fast submission 400; configured GET=true; mocked success 200 with saved details/consent/privacy version and email_accepted status; mocked provider rejection and network exception 502 with retained email_failed records; sixth attempt 429; reopening SQLite retained five records/statuses.
- Actual migration and handler SQL ran against a fresh file-backed SQLite database via a D1-shaped adapter. Cloudflare env was shimmed, and ALL email fetches were mocked. No runtime secrets or existing database records were read.
- Browser review used the actual InquiryForm component bundled into an isolated localhost harness with mocked availability/submission and simplified styling. Confirmed Wellness Retreat and Private Event preselection, conditional event fields, disconnected disabled button, first-invalid-field focus, saved/email-unconfirmed warning and success rendering.
- Program Manager reran the technical harness successfully. This is verified local SQL/handler behavior, not proof of actual Workers/D1 deployment or inbox delivery.

### Defects and smallest recommendations
1. P1 — Duplicate risk after save: inject failure in the final status UPDATE after INSERT and mocked provider acceptance. Result: HTTP 500, generic “Please try again later,” no reference, one retained row with status saved. A retry generates another UUID/idempotency key. Preserve saved reference and no-resubmit guidance for every failure after persistence; prevent accidental resubmission in the form. Consider submission idempotency if needed, without replacing the system.
2. P2 — Impossible dates: validation accepts 2027-02-31 because Date.parse normalizes it. Validate actual calendar dates. Past-date policy remains an owner decision.
3. Readiness limitation — connected means all config values are present; it does not check service health. A deliberately broken DB still gives connected=true, then POST=500. This does not establish the cause of the historical preview inconsistency, which remains unresolved.
4. UX — Prefer owner-approved “Inquire” or “Begin a conversation” over “Inquire / book”; show the returned reference and “not a reservation” in success; retain entered details after errors. Simplify optional date/accommodation fields for general/creative inquiries after owner approval.
5. Recovery — Disconnected state asks guests to return, while public email/phone defaults are empty. Display an approved public fallback contact if supplied; do not invent one. Distinguish connection-check/network failure from genuinely unconfigured services.
6. Operations — Inbox can support a manual high-touch business if an accountable person monitors new, saved and email_failed records and replies outside the site. No automatic email retry, inbox reply composer or confirmed-reservation workflow was found. Add only what owner operations require.
7. Content — “Sweat Lodge” is selectable despite being described elsewhere as future/non-bookable. Review selectable experiences against confirmed current offerings; mark future concept inquiries clearly. See #3. Interest/consent validation messages lack explicit aria-describedby associations in source; complete these in a bounded accessibility fix.

### Unverified and blockers
Actual Workers/D1 persistence, production admin authorization/UI, production service health, verified sender/domain, real management/guest inbox receipt and full styled desktop/mobile regression were not tested. Repository docs say email setup is incomplete; runtime configuration was not inspected, so its current live state is unknown. No live inquiry/email, production CMS mutation, dependency addition, website redesign, payment, paid service or deployment occurred. Historical availability inconsistency is not yet reproduced in its original runtime.

### Owner decisions
Confirm inquiry recipient and operational owner; approve public fallback email/phone and any response-time wording (none assumed); confirm current versus future offerings, permitted inquiry categories and booking-confirmation process; approve a bounded repair sprint. Secure configuration and one controlled live delivery test require separate explicit authorization.

### Sprint 003 handoff — Sprint 004 proposal at the time
15 active minutes; issue #1; GPT-6.2, High reasoning where available; medium complexity. Scope: fix post-save recovery/no-resubmit behavior and display the saved reference using the existing handler/form. Deliverables: focused source change, isolated regression evidence and reviewable mocked preview. Acceptance: a failure after persistence always gives an honest saved reference, does not encourage retry, and cannot accidentally resend from the same form; ordinary success/disconnected/502 behavior and existing brand/CMS remain intact. No real email, configuration changes or deployment. Nibha approval required before starting. Calendar-date and broader UX changes remain separately scoped follow-ups.


## Sprint 004 — Make Every Inquiry Count (8 December 2026)

**Accepted by Nibha on 8 December 2026 for the verified local scope only.** The two-file repair is in [draft PR #11](https://github.com/nibha-oaktree/parma/pull/11), final review commit `fd1cede796b2c3d3ea2a55ba360c762a8c26e164`. The live site is Version 6.

- A confirmed save always returns its inquiry reference, including when the final status update fails. Guests see whether an inquiry was saved, whether email could be confirmed, and guidance against resubmitting. Provider acceptance does not establish inbox delivery.
- The form blocks a second submit while the first is in flight, moves keyboard focus to the result, and closes after a saved or uncertain result. It keeps guest entries and allows retry when the handler confirms that no save occurred.
- Ten isolated handler checks passed using migration SQL on disposable SQLite and a mocked provider. They covered connected/disconnected availability, validation, success, provider rejection and network failure, final status write failure, failure before save, lost save acknowledgment, rate limiting, and persisted rows after database reopen.
- The Program Manager exercised seven scenarios with the actual React form in an isolated local preview. Two rapid submit events produced one request. Saved and uncertain outcomes showed accurate guidance and removed the form. The confirmed unsaved error retained entries and allowed a successful retry. The disconnected form stayed disabled.
- TypeScript, lint for both changed files, CMS checks, local production build, route smoke checks and the approved cinematic homepage image hash passed. The route smoke test used source defaults because the disposable site preview did not have CMS tables. SQLite persistence was verified separately in the handler harness. The browser preview used simulated responses. No live email was sent and no production deployment or configuration change was performed.

**Open in issue #1.** Sprint 005 verified local Workers/D1 and inbox API behavior. Production sign-in and inbox delivery remain unverified. Live inquiry delivery remains disconnected at the last production verification. The availability indicator still checks configuration presence, and the earlier preview mismatch is unresolved. Same-form duplicate protection applies while that form remains open in the page. A reload or another tab starts a separate submission. Calendar-date validation remains a separate defect.

## Sprint 005 — Verify the inquiry inbox (8 December 2026)

**Accepted by Nibha on 8 December 2026 for the verified local scope only.** Ran the compiled Worker for [draft PR #11](https://github.com/nibha-oaktree/parma/pull/11) at `fd1cede796b2c3d3ea2a55ba360c762a8c26e164` in local Miniflare/workerd. Both repository migrations ran against a fresh local D1 fixture. The test runtime intercepted all outbound requests and simulated the email service.

- All nine checks passed. The guest response, saved D1 row, authorized inbox result, and both intercepted email payloads used the same inquiry reference. The three synthetic rows survived a runtime restart.
- The owner and administrator could read the matching inbox record. Signed-out, editor, and unassigned identities received HTTP 403 with no inquiry data. The signed-out page showed the sign-in screen. The owner could change a synthetic conversation stage, and the editor was denied that action.
- Simulated provider rejection returned HTTP 502 with the saved reference and the inbox showed `email_failed`. An injected D1 failure on the final status update also returned HTTP 502 with the original reference and no-resubmit guidance. The row stayed visible in the inbox with status `saved`.
- Availability was true with the isolated configuration and false when the mock mail configuration was removed. This does not establish the cause of the older preview inconsistency.

The local test supplied synthetic identities at the Worker’s platform boundary and checked the rendered admin page and inbox API. Production sign-in, the authenticated browser workflow, real sender configuration and inbox delivery remain unverified. These checks cover the inquiry portion of issue #4. Draft and media workflows and backup/restore remain open. No deployment, live email, or production configuration change took place.

## Sprint 006 — Life at PARMA (8 December 2026)

**Private preview ready for owner review.** Creative and Product reviewed 17 authentic photographs from the local commissioned archive. The published CMS media inventory returned zero assets at the time of review. The opening selection is the previously approved aerial lake and woodland photograph, used for this private review. Seven other archive photographs have proposed captions and alt text in a private shortlist. Gallery approval and usage rights for those candidates remain unverified.

The proposed sequence moves from estate scale to everyday life: The Land (aerial, meadow, woodland), The Waters (shore-level lake reflection, identifiable koi pond), The Wild (wildlife and resident animals), The Seasons (autumn plus a distinct mist, rain, or other seasonal view), and The Art of Living (quiet estate spaces, craft, gathering or wellness in a verified existing space). Missing coverage includes ground-level rolling land, a verified reflection and visible koi, recognizable wildlife and resident animals, distinct seasonal weather, and an unstaged activity in a verified space. Neither candidate pond is identified as the private lake or shown with verified koi.

- Opening caption: “Where the woodland opens to water.” Alt: “Aerial view of a lake bordered by dense woodland in the Sierra Nevada foothills.”
- Exported the opening photograph as 640, 1280 and 2400 px WebP for the local preview. Outputs are 103,662, 398,638 and 1,276,428 bytes, with EXIF, IPTC and XMP absent. Natural color was retained. The gallery card uses responsive sources and the full image is reserved for the lightbox.
- Checked the preview at 1440 × 1000 and 390 × 844 without horizontal overflow. Verified the chapter filters and pending state, separate caption and alt text, and keyboard opening, Escape close and focus return in the existing lightbox. Desktop/mobile screenshots and the private shortlist are saved locally. Multi-photo sequencing and navigation remain unverified.
- The current Gallery and CMS already support filtering, ordering, responsive media and a lightbox. The preview reused the gallery component and existing styling through a local adapter. The public gallery currently uses its title for both the caption and alt text and keys cards by category. A narrow follow-up can map separate captions and alt text, use stable media IDs and check repeated categories. The homepage Life section is separate and can automatically pick up public COMMUNITY assets.

Application code and production content were untouched. Version 6 remains live and the inquiry repair in draft PR #11 remains unmerged. Only sanitized documentation was written to GitHub.

## Sprint 007 — Gallery preparation (8 December 2026)

**Partial. Awaiting owner photo selection and website usage rights.** Nibha authorized continuing the local gallery work. The current repository contains the previously approved aerial as its sole estate photograph. The published CMS inventory still contains no media. The private commissioned archive shortlist still requires per-image approval and confirmation of rights for website use.

The isolated checkout contains a two-file preparation patch for the existing Gallery. It supports separate captions and alt text, optional chapter filters, a clear empty category, and stable cards when a category contains several photographs. Lightbox arrow navigation keeps the current control focused, and Escape returns focus to the thumbnail. The CMS mapping remains as it was. The preparation patch remains local.

TypeScript, lint for the two touched files, the local production build and Git whitespace checks passed. Desktop and 390 × 844 browser checks passed for filters, a repeated category, separate caption and alt text, and lightbox navigation and focus. The repeated-category fixture used two sizes of the same approved aerial solely to check interactions. The owner preview still shows one photograph.

The 8–12 photograph edit remains incomplete. Nibha needs to identify the approved shortlist files, confirm their website usage rights and provide or identify the missing chapter coverage. Use the exact private shortlist from Sprint 006. Application code and photos were not added to GitHub. Version 6 and draft PR #11 were outside this local work.

## Sprint 008 — Make PARMA Contactable (8 December 2026)

**Ready for owner review.** Updated existing [draft PR #11](https://github.com/nibha-oaktree/parma/pull/11). Review branch: `codex/sprint-004-inquiry-reliability`. Exact application commit: `801a774079066fd0585140806d99a04bd001c50e`. Merged current GitHub main `0c6faa57141f46b56aad57802f49c38fc8749649` into that feature branch without replacing the accepted Sprint 004 and 005 work. The PR remains draft and unmerged.

- Contact keeps the existing PARMA introduction. Mobile reading order now puts the inquiry panel immediately after it, ahead of the practical details. The page explains that sending an inquiry does not reserve a stay or event. The existing navigation leads to Contact and topic and accommodation links retain their selections.
- When availability is unknown or the form is unavailable, Contact shows an honest status instead of collecting guest details. Public email and phone links are read only from published Site settings and shown once when valid. The published settings currently contain neither. The page shows a clear unavailable state without inventing a channel. The published fallback can be populated once Nibha identifies an approved business contact.
- Kept PR #11’s duplicate-submit guard, saved reference, safe retry, and saved-but-email-unconfirmed confirmation. The inquiry handler is byte-identical to the accepted PR revision. The cinematic hero, homepage source, and unfinished local gallery work were preserved.

**Verified locally.** TypeScript, targeted ESLint, Git whitespace and the production build passed. All existing route smoke checks and all nine isolated Worker/D1 and inbox checks passed. Actual local browser checks at 1440 × 1000 and 390 × 844 confirmed the Contact layout without horizontal overflow, disconnected and failed availability states, valid synthetic mail/phone links rendered once, topic and accommodation preselection, required-field validation focus, retry after a confirmed unsaved response, saved-reference confirmation and the mobile saved-but-email-unconfirmed outcome. Desktop/mobile screenshots, a connected-form screenshot and a simulated confirmation screenshot are retained in the local sprint folder. The localhost preview uses disposable D1 and intercepted mock email.

**Real email remains disconnected.** Production Sites metadata shows that `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` and `INQUIRY_TO_EMAIL` are absent. `RATE_LIMIT_SALT` is present, and production has the D1 `DB` binding and inquiry tables. Supply a sending key as a server secret, an approved sender on a domain verified in Resend, and an approved monitored management inbox via the server environment. The owner guide on the review branch records those exact requirements. No secret values or contact addresses were inspected or written to GitHub. No production configuration, hosting, DNS, deployment or real email action occurred. Version 6 remains live.

**Deferred proposal — Verify a controlled production inquiry.** Up to 15 active minutes, GPT-6.2 High, medium complexity, under [#1](https://github.com/nibha-oaktree/parma/issues/1) and PR #11. Once Nibha approves the release, production settings, and a single controlled live inquiry, use the approved sender and inbox configuration and review the contact fallback if supplied. Deliver a sanitized receipt record. Acceptance requires the same inquiry reference in D1 and the guest acknowledgment, confirmed receipt in both the guest and management inboxes, and a working fallback if Nibha supplies one. Obtain separate owner approval before any production action.

## Sprint 009 — Beyond Our Gates (8 December 2026)

Related issue [#8](https://github.com/nibha-oaktree/parma/issues/8).

**Ready for owner review.** The existing regional page used a CMS-managed introduction and an expanded destination-card list. The review version keeps the published CMS title and introduction, replaces the card list on this route with five editorial chapters and a four-season index, and keeps the shared contact section. The chapter copy and source links are maintained on the feature branch.

- Covered Ananda Village, the South Yuba, Tahoe National Forest, Sierra Buttes, area lakes, regional fungi education, Nevada City culture, and longer ski excursions to Heavenly, Northstar and Kirkwood. Linked official operators and visitor resources, with access and conditions guidance and a California public health reference on wild mushrooms.
- Studied [PachaMama](https://www.pachamama.com/), [Esalen](https://www.esalen.org/visit) and [Ananda Village](https://anandavillage.org/home/visit-us/) for how they connect a sense of place with practical visitor information. Wrote original text and used the existing PARMA typography and colors. The first version is text-led.
- Build, TypeScript, targeted ESLint, regional-upgrade and CMS checks passed. An isolated Worker/D1 preview verified published CMS copy, draft separation, the cinematic homepage asset and gallery, contact, estate and admin routes. Actual 1440 × 1000 and 390 × 844 browser checks found no horizontal overflow and confirmed chapter navigation. Screenshots and preview are available locally for owner review.
- Review branch [`codex/sprint-009-beyond-our-gates`](https://github.com/nibha-oaktree/parma/tree/codex/sprint-009-beyond-our-gates), exact [commit `c0c3aa63ed1d35dea6809343baabd4be7bbe60cc`](https://github.com/nibha-oaktree/parma/commit/c0c3aa63ed1d35dea6809343baabd4be7bbe60cc). Website code is on the feature branch. Draft PR #11 and unfinished gallery preparation were preserved. The production regional page continues serving its prior version.
- The hand-illustrated estate map is a separate [roadmap item #12](https://github.com/nibha-oaktree/parma/issues/12). The existing concept is an artistic reference. Verified aerial imagery, building positions, entrances, roads, facilities and public access approval are needed before a map can guide guests.

## Sprint 010 — The World of PARMA (8 December 2026)

Related issue [#12](https://github.com/nibha-oaktree/parma/issues/12).

**Artistic concept ready for owner review. Geographic verification pending.** Reviewed the current Estate page and its illustrative map, the owner-approved oblique aerial and available estate reference material, and the [PachaMama illustration](https://www.pachamama.com/). Visible water, woodland, open ground, rooftops and partial roads inform the artwork. The sources lack a verified overhead base, positions and approved guest routes. Existing website descriptions establish the facilities to verify, while the greenhouse tea sanctuary remains a future concept.

A private local Estate preview uses an original naturalist field-journal art study, a visible concept label, descriptive image text and separate links to Stay, Restore, Create, Gather and Camp & RV. It gives the greenhouse a separate future label and links to the existing concept section. The illustration contains no estate geometry or proposed navigation. Desktop (1440 × 1000) and mobile (390 × 844) screenshots were captured. The local build, type check, lint, isolated route and CMS/region checks passed. Browser review confirmed image loading, responsive fit, accessible link names and keyboard navigation to wellness and the greenhouse concept.

The prototype remains local at commit `d2af66088c24c5f9fde099bfeac00d49f01234bd`, based on main `e64d6686e23262af9d9092045d4520308c915149`. GitHub received only this project record and the issue update. The live website, inquiry draft and other feature work were preserved.

**Needed from Nibha:** approval of the creative direction and a private, dated overhead image or measured plan with known orientation and scale. Confirm the entrance, roads and walking routes, names and footprints of all five residences, water features, guest-use landscape areas, wellness, workshops, gathering, camping and RV areas. Approve guest access and public display for each label before drawing an orientation map. Keep private estate materials in owner-controlled storage.

**Proposed Sprint 011 — Verify the estate map base.** GPT-6.2 High, medium complexity, up to 15 active minutes after Nibha supplies the source and approves the sprint. Review the overhead base privately and record verified public labels, access routes, restrictions and unresolved locations. Acceptance requires confirmed orientation, scale, each proposed label and each public route before illustration work advances.

## Sprint 011 — Old Souls & Wild Hearts (8 December 2026)

Related issue [#8](https://github.com/nibha-oaktree/parma/issues/8).

**Ready for owner review.** Sprint 011 adds Old Souls & Wild Hearts to Beyond PARMA, using the Sprint 009 branch as its base and retaining its regional chapters and seasonal index.

- Original Gold Country editorial chapter covers Nevada City and Grass Valley history, Victorian streets, Nisenan history and living culture, historic hotels and cocktail rooms, seasonal food and producers, and the local arts community. All 20 links returned successful public responses; historical and cultural copy was checked against primary sources including [HUṠWEJ](https://www.huswej.org/nisenan-tribe-today), [’Uba Seo](https://www.ubaseo.org/) and [California State Parks](https://www.parks.ca.gov/?page_id=499).
- Nibha’s Little Black Book uses a new category in the existing Journal editor. Eligible published entries appear in the chapter and the Journal. The first entries await Nibha. The two planned photo placements are labeled and shown in the private preview. Final photographs await owner selection and rights confirmation.
- The build, type check, targeted lint, regional and CMS tests passed. An isolated site run confirmed prior guide sections; the approved cinematic homepage image; and filtering of drafts, withdrawn, future-dated and unrelated Journal content. Browser review at 1440 × 1000 and 390 × 844 confirmed responsive width and keyboard chapter navigation. Screenshots and the photography brief are available locally.
- Review branch [`codex/sprint-011-old-souls-wild-hearts`](https://github.com/nibha-oaktree/parma/tree/codex/sprint-011-old-souls-wild-hearts), exact [commit `19d567f95dff6b419121fb1b32793bc056c7dffd`](https://github.com/nibha-oaktree/parma/commit/19d567f95dff6b419121fb1b32793bc056c7dffd). The existing Sprint 009 branch, local Sprint 010 map prototype, unfinished gallery and inquiry work were preserved. The live site continues serving its prior version.

## Sprint 012 — Explore the Sierra (8 December 2026)

Related issue [#8](https://github.com/nibha-oaktree/parma/issues/8).

**Ready for owner review.** A dedicated Explore the Sierra page now links both ways with Beyond PARMA and identifies North San Juan on the San Juan Ridge in Nevada County as PARMA’s starting point. Six collections offer seasonal guidance, expandable activities and operator links: Life on the Ridge, Historic Gold Country, Discover the Lost Sierra, Restore & Reconnect, Beyond the Foothills, and Bring Your Own Adventure. Historic Gold Country points to the existing Old Souls & Wild Hearts chapter.

- Reviewed destination and access information and verified 24 distinct external links. Kentucky Mine and future Sierra Hot Springs events defer to the operators. Equipment access, capacity, parking and hookups at PARMA require advance confirmation. The page gives guests a route to inquire rather than promising access.
- The approved PARMA aerial heads the page. The private preview has six labeled photo placements and space identified for future destination films. No newly uploaded stills were available in the approved Drive collection at review time. Six named Media Library albums support owner-selected published photographs. The Video Editor’s work remains separate.
- Build, TypeScript, targeted lint and existing CMS and regional tests passed. An isolated run checked the route, sitemap, earlier guide, affected links and published photo selection. Private, video and unrelated media were excluded from the cards. Actual browser review at 1440 × 1000 and 390 × 844 verified the aerial, responsive widths, keyboard expansion and mobile interaction. Desktop/mobile screenshots and the photo brief are available locally.
- Sprint 012 review branch [`codex/sprint-012-explore-the-sierra`](https://github.com/nibha-oaktree/parma/tree/codex/sprint-012-explore-the-sierra), exact [commit `0d61005a3a1c0bebb9598aeeb5a558cc1cea0f2c`](https://github.com/nibha-oaktree/parma/commit/0d61005a3a1c0bebb9598aeeb5a558cc1cea0f2c), based on Sprint 011 `19d567f95dff6b419121fb1b32793bc056c7dffd`. The homepage, inquiry work, gallery preparation and estate map prototype were preserved. Production was not deployed.

### Owner roadmap requests

- Meet the Founder and Nibha’s previous mushroom project: [#13](https://github.com/nibha-oaktree/parma/issues/13), awaiting owner narrative and approval.
- Regional interactive experiences map: [#8](https://github.com/nibha-oaktree/parma/issues/8), future discovery for verified public destinations, a text alternative and careful treatment of current access. The [estate map #12](https://github.com/nibha-oaktree/parma/issues/12) has separate geography and guest-access requirements.
- Bring Your Own Adventure: [#14](https://github.com/nibha-oaktree/parma/issues/14), confirm access, parking, capacities, hookups and restrictions before making public promises.
- Cinematic destination snippets: [#7](https://github.com/nibha-oaktree/parma/issues/7), existing creative issue with the Video Editor’s remit recorded.
- Activities & Experiences directory: [#8](https://github.com/nibha-oaktree/parma/issues/8), first editorial page ready for review. Any searchable or expanded directory is future scope.

**Proposed Sprint 013 — Complete the Sierra photo edit.** GPT-6.2 Medium, medium complexity, up to 15 active minutes after Nibha approves the sprint and provides cleared stills. Select one photo per collection, confirm rights and specific alt text, and verify mobile crops and loading. Any public equipment or access detail also requires Nibha’s confirmation. Deployment stays a separate decision.

## Sprint 013 — Bring Everything Together (8 December 2026)

**Integrated candidate ready for owner review.** Review branch [`codex/sprint-013-integrated-review`](https://github.com/nibha-oaktree/parma/tree/codex/sprint-013-integrated-review) at exact [commit `5d784ed7cc16e9bb76a7fb14ae2a3ed78a9488c6`](https://github.com/nibha-oaktree/parma/commit/5d784ed7cc16e9bb76a7fb14ae2a3ed78a9488c6). The branch starts from official main `e875bcbaa65a9e114887558dab88cdb695013722`, which includes the current video report. It contains the approved Sprint 001 cinematic homepage, the inquiry and Contact changes from [draft PR #11](https://github.com/nibha-oaktree/parma/pull/11) at `801a774079066fd0585140806d99a04bd001c50e`, and the Sprint 012 work at `0d61005a3a1c0bebb9598aeeb5a558cc1cea0f2c`, whose history includes Beyond Our Gates and Old Souls & Wild Hearts. Explore the Sierra anchors the region in North San Juan on the San Juan Ridge.

The private, loopback-only combined website review includes Sprint 010’s labeled Estate illustration. The art is served only by the local review process and is absent from GitHub. Ordinary runtime settings retain the baseline Estate map. The review uses a disposable database with inquiry delivery disconnected. The 10-second video sample remains in the owner's private media library pending approval. The approved aerial remains the homepage hero.

**Verification:** Build, TypeScript, targeted lint, brand, creative, regional and CMS checks passed. Isolated execution verified the Activities page and sitemap, prior regional chapters, CMS image selection, ordinary-runtime behavior without review flags, owner draft preview, stale-write protection, publishing and restoring an isolated CMS edit. The existing nine isolated inbox and inquiry checks passed, including shared saved references, role separation, simulated provider rejection, post-save status-write failure and persistence across a worker restart. The disconnected configuration rejected a synthetic submission with zero saved rows. No email provider network requests occurred.

Actual browser checks at 1440 × 1000 and 390 × 844 verified the homepage aerial, responsive width, mobile navigation to Contact and desktop inquiry navigation, the disconnected Contact message, the local Estate illustration, and the Beyond PARMA to Activities to Old Souls & Wild Hearts path. Desktop and mobile screenshots are available locally.

**Outstanding:** Owner review of the combined site. The unfinished gallery prototype and photo shortlist remain separate pending final selection and rights approval. Destination photos, the video sample, verified estate geography and live inquiry delivery remain pending under their respective approval paths. All original branches and local prototypes were preserved. The live website and hosting settings were not changed.

**Proposed Sprint 014 — Resolve guest contact readiness.** GPT-6.2 High, medium complexity, up to 15 active minutes following owner approval. Confirm the preferred public contact and the approved sender and inbox plan, and verify the owner-approved fallback and disconnected behavior in isolation. Require a separate authorization for any deployment, provider configuration or live test. [Issue #1](https://github.com/nibha-oaktree/parma/issues/1)

## Sprint 014 — It Began with a Lake (8 December 2026)

Related issue [#13](https://github.com/nibha-oaktree/parma/issues/13).

**Ready for Nibha’s private editorial and creative review.** The dedicated Meet the Founder page is titled *It Began with a Lake*. Five first-person chapters carry the founder’s recollection of the lake into PARMA’s creative community, its seven pillars, future aspirations and her exact invitation and signoff. Earlier gatherings are described as personal history. The previous mushroom project awaits confirmed details.

- The local review adds a subtle link beneath the existing cinematic hero, the approved lake aerial, and eight labeled placements for a portrait, archival and restoration imagery, wildlife, festivals, collaborations and the mushroom project. No new photographs were included. The full draft and permissions checklist remain in the owner’s local review materials.
- The existing CMS holds five editable chapters and a visibility setting. The founder route and homepage link require all five chapters, the enabled setting and a published record. Review notes and photo placements display only in the private preview. The homepage sends only the fields needed by the hero to the browser.
- Verified the build, TypeScript, targeted lint and CMS, branding, creative and regional regressions. Isolated tests covered draft privacy, disabled and incomplete stories, the publish workflow, review-only labels and sitemap behavior. Actual 1440 × 1000 and 390 × 844 browser checks confirmed layout, chapter navigation, the homepage link and the loaded aerial.
- Review branch [`codex/sprint-014-meet-the-founder`](https://github.com/nibha-oaktree/parma/tree/codex/sprint-014-meet-the-founder), exact [commit `aad2b89c89684ab9485633bdc37869000c438200`](https://github.com/nibha-oaktree/parma/commit/aad2b89c89684ab9485633bdc37869000c438200), based on integrated Sprint 013 `5d784ed7cc16e9bb76a7fb14ae2a3ed78a9488c6`. The cinematic hero source and approved asset were preserved. No website deployment or production CMS edit occurred.

**Owner review pending:** Confirm the timeline, lake age and water source, connection between lakes, cause and scope of the damage, rehabilitation credits, wildlife chronology, festival and collaboration details, the prior mushroom project, and photo rights. Confirm which current activities may be described publicly. Sweat lodges remain a future idea. Dirt biking is recorded for future review in [#14](https://github.com/nibha-oaktree/parma/issues/14).

## Sprint 015 — The Living Community of PARMA (11 December 2026)

**Ready for Nibha’s review.** No matching implementation was found in the active workspace or the GitHub branches. Work resumed from Sprint 014 `aad2b89` with the subsequent project record from main `f8cfe93`. The earlier integrated candidate, existing branches and draft PR #11 remain intact.

- [Review branch](https://github.com/nibha-oaktree/parma/tree/codex/sprint-015-living-community) at [`623fd6436363765359d1a4be552cbfa4a6e9cb91`](https://github.com/nibha-oaktree/parma/commit/623fd6436363765359d1a4be552cbfa4a6e9cb91).
- Create introduces *For the Hearts That Dare* and *The Creative Collective*. Gather introduces *Music Beyond Borders* and *The PARMA Archives*. Both invite community ideas through the existing Contact route. The facilities, event calendar, guest inquiry handling and approved homepage remain in place.
- Archive selection uses up to six public, featured images with alt text from the CMS category COMMUNITY and album PARMA Archives. Artist history awaiting confirmation, six empty media placements, the Founder draft and the estate illustration are confined to the private review. No new photographs, films, bookings or public program dates were added.
- Verified a locked dependency install, Vinext build, TypeScript, CMS, creative, brand and regional tests. After building, run `node scripts/test-community.mjs` to check both ordinary and review modes with disposable records. The checks cover archive inclusion, private and unfeatured exclusions, missing alt text, wrong albums, video exclusion, withdrawal, anonymous admin denial, community links and disconnected delivery.
- The isolated site served the homepage and 13 guest routes. The Founder page returned 404 before enabling the complete local fixture. The private preview showed all five chapters. Browser checks covered Create and Gather at 1440, 390 and 320 CSS pixels with no horizontal overflow. Tested the mobile transition from Create to Gather, archive jumps, the Contact notice and the 2400px aerial. Desktop and mobile captures and the loopback preview were returned privately to Nibha.
- [#6](https://github.com/nibha-oaktree/parma/issues/6) tracks archive permissions. [#9](https://github.com/nibha-oaktree/parma/issues/9) tracks possible residencies, international collaborations, music and sound, creative workshops and community participation. [#10](https://github.com/nibha-oaktree/parma/issues/10) tracks future sweat lodge considerations. Dirt biking is already tracked in [#14](https://github.com/nibha-oaktree/parma/issues/14). These are planning items only.

**Before release** — Confirm founder and festival wording, permissions and archive selections. Resolve guest contact in [#1](https://github.com/nibha-oaktree/parma/issues/1). Review the legacy hostname in page metadata and structured data against the current public URL as part of [#3](https://github.com/nibha-oaktree/parma/issues/3). Property facts, policies, production CMS checks and separate launch approval remain outstanding. No production data was edited, no email was sent, and no website code was merged into main.

## Outstanding tasks
1. Review the private shortlist and identify the approved photographs and their website usage rights. This is the remaining dependency for the Sprint 007 gallery edit.
2. Draft PR #11 remains unmerged. Its release and any live delivery test require separate owner authorization.
3. Confirm public facts, operational ownership and fallback contact as needed; keep credentials and guest records out of public GitHub.
4. Complete separately approved inquiry/CMS readiness work. The homepage publication below is authorized and complete; live email tests, payments, domain changes and further deployments still require separate approval.

## Sprint 001 publication — completed, 8 December 2026
Nibha explicitly approved publication to the existing live PARMA website. This was a bounded publication task, not authorization for Sprint 004 or unrelated inquiry repairs.

- Live URL: https://parma-nature-estate.nibha-swarup.chatgpt.site
- Existing Site identity and public audience retained; no slug/domain/access-policy change, paid service, payment integration or email configuration change.
- Published version: 6 (appgprj_6adb1a8f3dcc8191b62e365eb3616a01~appgver_9644caf361888191a56feb43d4382853).
- Source commit: d6f0910c9757bf88945c697fffd89222913525a3, synchronized to official GitHub and the existing Site source repository.
- Deployment: appgdep_6b17c9975da88191a314266fd52b4168; native status succeeded at 2026-12-08 09:10:59 UTC (16:10:59 Asia/Bangkok).

### Approved asset and bounded compatibility fix
Verified the authentic 2400×1798 aerial photograph at public/estate-media/DJI_0236-HDR-2400.jpg. Publicly served SHA-256 matches the approved local file: 583ea3e45449d7ac94d74539065b8badc3971e130ead754e7d22ae3e7b6234b8.

The only new application source change in this publication was a rendering fallback in components/cinematic-hero.tsx: absent, blank or whitespace-only saved heroImage uses the approved homepage photograph. Explicit nonempty photographs and existing video configuration remain authoritative. The fallback does not write CMS data. Five isolated actual-component render cases passed, including custom photograph/video preservation and unchanged input objects. The approved branding, composition, copy and controls were retained.

### Build and public verification
- TypeScript, CMS unit/content checks, Git whitespace and all existing local HTTP route checks passed. Final production build and Sites archive packaging passed using official Node 22.22.0 after resolving a local bundled-runtime native-module incompatibility; no package/dependency inputs changed.
- Desktop 1440×1000 and mobile 390×844 reviewed locally and on the public website. Approved photo loaded at natural width 2400; document scroll width matched each viewport. Hero text/buttons, lake framing and mobile fixed inquiry bar remained visible. Mobile menu and Contact destination checked locally.
- Unauthenticated public GET requests returned 200 for homepage, Estate, Stay, Create, Gather, Restore, Journal, Contact, admin sign-in page, availability endpoint and approved image. Homepage contains the cinematic hero and approved image URL; admin still requires sign-in.
- Public /api/inquiries reports connected=false, and the form shows its disconnected notice/disabled button. No real inquiry, live email or booking was enabled or submitted.

### CMS preservation evidence and exception
Existing D1 DB and R2 BUCKET bindings and schema files were retained; no database reset, destructive migration, manual CMS publication or media mutation was performed. The pre-existing worker startup routine ensureNearbyUpgrade did run on the first public request: home_content version changed from 1 to 2 with updated_by=beyond-parma-v1. It adds missing regional defaults and a visible Beyond PARMA section when absent. This was existing application behavior in the approved source, not a newly authored regional redesign, but the homepage CMS record was not byte-for-byte unchanged.

Development independently reviewed that routine: existing values override defaults; draft and published data are processed separately; existing hidden regional sections and concurrent edits are preserved. The database tool truncates large JSON fields, so complete before/after field equivalence could not be independently established. No claim of fully unchanged CMS records is made. Signed-in production admin operations and exhaustive end-to-end behavior remain unverified.

Publication and verification are complete. Stop here; no further sprint or deployment is authorized by this task.

## Public repository safeguards
Credential-pattern and private-key scans covered candidate source files and all reachable historical blobs before push. No live credentials or private guest records were found in that scope. Environment examples contain blank values. Local environment files, databases, local runtime state, generated output and credentials are ignored. The original photo is not committed; the optimized derivative contains no retained source EXIF metadata. Future commits still require review.

## GitHub connection
Remote: https://github.com/nibha-oaktree/parma.git
Branch: main (tracking origin/main).
Reviewed website commit: 0b30781af6c0e66097c321ff14e3e197aa7681b1.
Synchronization: reviewed source commit successfully pushed using HTTPS as nibha-oaktree on 8 December 2026. Authentication blocker resolved. The synchronization follow-up updated project status only.

Before push, checks found no repository webhooks, Actions workflows, GitHub Pages site, deployment history, or active local push hook. GitHub Actions is enabled but no workflow is present in the pushed source. No configured deployment trigger was found; no hosting or production deployment command was run.

Public-file safeguards reconfirmed: 306 reachable historical blobs scanned with no credential-pattern/private-key findings; environment example values are blank; local environment files, databases, generated outputs and private runtime state remain ignored. This is a scoped review, not a guarantee against every possible secret format.

No website design or functionality changes were made during synchronization or Sprint 002.

Sprint 002 verification: current main was c00301787161ad720f54585ee268519b1cbe3207 before this documentation update. GitHub CLI confirmed zero repository webhooks, zero Actions workflows and zero deployments before the write. Only PROJECT-STATUS.md is changed by this sprint's commit; ten planning issues were created. No build, runtime CMS change, inquiry submission, dependency change, secret upload or deployment was performed. Earlier verification results above remain historical; they were not rerun in this planning sprint.

Public-content review for Sprint 002: issues and the status update contain only public project scope, repository paths, priorities and verification criteria. No credentials, private guest records, raw media or confidential runtime values were added. This records the historical Sprint 002 stopping point; current Sprint 003 findings are above.







