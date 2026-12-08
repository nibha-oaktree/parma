# PARMA by Nibha — Project status

Updated: 8 December 2026

## Current state
Pre-launch website. Owner accepted Sprint 001 and authorized Sprint 002 on 8 December 2026. Sprint 002 is complete: prioritized issues and the markdown roadmap below establish GitHub product tracking. Sprint 003 has not started. Website code and functionality are preserved. Live deployment remains unauthorized.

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
- Existing saved CMS records with an empty hero field need the selected photograph set through the admin; the source default does not override saved owner content.
- Local CMS records/media uploads are deliberately excluded from Git. A source checkout does not contain production guest data or runtime CMS state.
- Full production build, exhaustive regression and production CMS permissions/delivery tests are outstanding.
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
| 1 | P1 | [Inquiry availability, persistence and delivery](https://github.com/nibha-oaktree/parma/issues/1) | Proposed Sprint 003; awaiting approval | Secure runtime configuration and explicit approval for a controlled live test |
| 2 | P1 | [Reproducible build and critical route regression](https://github.com/nibha-oaktree/parma/issues/2) | Backlog | Approved verification sprint |
| 3 | P1 | [Property facts, offerings and policy copy](https://github.com/nibha-oaktree/parma/issues/3) | Awaiting owner input | Confirmed public facts and policy decisions |
| 4 | P1 | [CMS access, drafts and persistence](https://github.com/nibha-oaktree/parma/issues/4) | Backlog | Isolated test environment/accounts |
| 5 | P2 | [Saved CMS hero photograph](https://github.com/nibha-oaktree/parma/issues/5) | Backlog | Isolated reproduction; approval before changing owner content |
| 6 | P2 | [Authentic Life at PARMA gallery](https://github.com/nibha-oaktree/parma/issues/6) | Backlog | Owner-approved media and rights |
| 7 | P2 | [Homepage video and brand-film/reel plan](https://github.com/nibha-oaktree/parma/issues/7) | Backlog | Owner-selected footage and creative approval |
| 8 | P3 | [The Living Landscape / Beyond PARMA](https://github.com/nibha-oaktree/parma/issues/8) | Later discovery | Review existing routes and owner scope |
| 9 | P3 | [Seasonal events](https://github.com/nibha-oaktree/parma/issues/9) | Later backlog | Confirmed event details; use existing CMS |
| 10 | P3 | [Healing Earth](https://github.com/nibha-oaktree/parma/issues/10) | Future discovery | Owner offering/claims decisions |

Existing gallery, events, Beyond PARMA and Healing Earth routes are implemented baselines; these issues request review, curation or bounded future scope, not replacement systems. Existing brand/creative direction and media inventory are prior-direction inputs, not newly completed Sprint 002 deliverables.

Board workflow: Backlog / Awaiting owner input → Approved sprint → In progress → Owner review → Done. Move work only when its actual state changes; close issues with evidence and owner acceptance where required. No work is currently in progress.

## Next proposed sprint — not authorized
Sprint 003: investigate inquiry availability and verification readiness (#1), targeting 15 minutes of active work. Start with local inspection, mocked/disconnected behavior and sanitized findings. Request specific owner authorization and controlled mailbox/runtime configuration before sending any real inquiry. Report a concrete result or blocker; do not deploy or begin other backlog items. Await owner approval before starting.

## Outstanding tasks
1. Owner review of Sprint 002 results and decision on Sprint 003.
2. Securely provide approved facts/test configuration as needed; never paste credentials or guest records into public issues.
3. Complete approved readiness work before proposing launch. Live publication requires separate explicit owner approval.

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

Public-content review for Sprint 002: issues and the status update contain only public project scope, repository paths, priorities and verification criteria. No credentials, private guest records, raw media or confidential runtime values were added. Sprint 002 stops here for owner review; Sprint 003 is unstarted.
