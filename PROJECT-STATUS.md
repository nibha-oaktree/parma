# PARMA by Nibha — Project status

Updated: 8 December 2026

## Current state
Pre-launch website; Sprint 001 ready for owner review. Existing development work preserved. GitHub is a source backup only; no live website publication authorized or performed by this change. Sprint 002 has not started.

## Existing features
- PARMA by Nibha branding and editorial, responsive layouts.
- Estate, stays/residences, Create, Gather, Restore, gallery, journal, events, contact and policy routes.
- Beyond PARMA regional page and editable introduction.
- Administrative content management, media library, homepage editing, draft previews and access controls.
- Inquiry form and inquiry links; delivery still requires independent verification.
- Cinematic hero supports owner-selected photograph/video and reduced-motion controls.

These describe implemented code, not a claim that every feature has passed end-to-end production verification.

## Sprint 001
Ready for review:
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

## Outstanding tasks
1. Owner review of Sprint 001 styling and desktop/mobile screenshots.
2. Verify inquiry configuration and delivery in a separately authorized test.
3. Review remaining content/media and production configuration before launch.
4. Propose any next sprint only after owner approval. Obtain explicit approval before live publication.

## Public repository safeguards
Credential-pattern and private-key scans covered candidate source files and all reachable historical blobs before push. No live credentials or private guest records were found in that scope. Environment examples contain blank values. Local environment files, databases, local runtime state, generated output and credentials are ignored. The original photo is not committed; the optimized derivative contains no retained source EXIF metadata. Future commits still require review.

## GitHub connection
Remote: https://github.com/nibha-oaktree/parma.git
Branch: main (tracking origin/main).
Reviewed website commit: 0b30781af6c0e66097c321ff14e3e197aa7681b1.
Synchronization: reviewed source commit successfully pushed using HTTPS as nibha-oaktree on 8 December 2026. Authentication blocker resolved. This follow-up updates project status only.

Before push, checks found no repository webhooks, Actions workflows, GitHub Pages site, deployment history, or active local push hook. GitHub Actions is enabled but no workflow is present in the pushed source. No configured deployment trigger was found; no hosting or production deployment command was run.

Public-file safeguards reconfirmed: 306 reachable historical blobs scanned with no credential-pattern/private-key findings; environment example values are blank; local environment files, databases, generated outputs and private runtime state remain ignored. This is a scoped review, not a guarantee against every possible secret format.

No website design or functionality changes were made during synchronization. Sprint 002 remains unstarted. Stop for owner review.
