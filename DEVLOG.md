# Development log — Ankan Man’s personal website

## Read first

This folder is the source of a personal website planned in `Site.md`. The user wants a distinctive design, interactive physics HTML players, and GitHub Pages hosting. **The user explicitly requested a template preview and confirmation before proceeding with the full site.**

Current stage: **v3 approved, uploaded, and successfully published on GitHub Pages.** Live website: https://ankanman.github.io/My-site/ . Repository: https://github.com/AnkanMan/My-site (public, branch `main`; the user made it public). The personal notebook homepage, separate physics/art/geek pages, and all twelve live physics players are deployed and verified. Publishing was explicitly authorized, and the user enabled GitHub Actions as the Pages source. No further setup is required to visit the site.

Current entry points: `index.html` (homepage), `README.md` (editing/hosting guide), `content/collections.js` (art/poems/projects), `scripts/build_site.py` (validated deployment payload). `_site/` and `_site.zip` are generated output. `preview/` contains only current v3 browser screenshots.

The entries below describe the chronological design history; older “awaiting approval” statements and superseded file descriptions are historical, not current blockers.

## 2026-12-12 — Initial template preview

### Scope and design

- Created a responsive, buildless static website with plain HTML, CSS, and JavaScript.
- Proposed direction: a personal observatory, with charcoal/forest backgrounds, lime accents, italic serif headings, an animated particle torus, and an editorial portfolio layout.
- Sections match `Site.md`: personal introduction, Physics I can see, My Artistic Eye (paintings and poems), and Geeky Me.
- Only known personal facts are the name, interests/sections, and GitHub/LinkedIn URLs supplied in `Site.md`. No education, job, achievements, portrait, or original artwork was invented. Biography, artwork, and poems remain explicitly marked placeholders. Decorative artwork and code are illustrative template content.

### Files

- `index.html`: page structure, preview copy, accessible navigation, featured tokamak, art placeholders, and simulation dialog.
- `assets/site.css`: responsive styles, typography, colours, dialog and gallery layout.
- `assets/site.js`: catalogue of all 12 existing players, search/category filtering, on-demand iframe loading, decorative SVG illustrations, and pauseable canvas animation respecting reduced-motion preferences.
- `DEVLOG.md`: this handoff and decisions.
- `.nojekyll`: disables Jekyll processing when deployed as a static GitHub Pages site.

### Physics integration

- All 12 existing HTML players are linked through relative, encoded paths under `Physics I can see/`.
- Clicking a card opens its actual self-contained player in a modal iframe. The full-page link opens the same player separately. Closing the dialog unloads the iframe to stop its work.
- No notebook, Python helper, generated player, video, data file, or scientific explanation has been changed.
- Homepage particle animation and gallery illustrations are decorative geometry, not numerical solutions or recordings of the underlying simulations.
- Read `Physics I can see/PROJECT_CONTEXT.md` before editing any simulation. Durable changes belong in notebook/helper sources, followed by regeneration, with appropriate physics parity checks.

### Hosting approach

- Intended target: GitHub Pages. No backend, npm installation, framework, or build step is needed.
- All local assets/player URLs are relative, so both a username site and a repository subpath are supported.
- Preserve the `Physics I can see/` directory and its names when publishing.
- Deployment instructions/configuration and a curated publishing strategy will be finalized after template approval. Avoid blindly uploading the full research folder: notebooks contain large embedded outputs. Existing project conventions preserve local outputs and clear outputs only in upload copies when notebooks are requested for publishing.
- External GitHub/LinkedIn links are ordinary links; the site has no runtime CDN or font dependencies.

### Local preview

Open `index.html` in a browser, or run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit `http://localhost:8000`.

### Validation

Validation results will be appended after the preview is checked. Existing physics players are being integrated unchanged; comprehensive solver validation is outside this template review.

### Next steps after user response

1. Record approval or requested visual changes here.
2. Refine the approved design and replace placeholders with user-provided biography, paintings, poems, and project selections.
3. Complete browser checks for desktop/mobile, keyboard access, gallery filters, and all simulation launches.
4. Prepare explicit GitHub Pages publishing instructions and a minimal deployment payload; only publish when requested/authorized.

## Maintenance conventions

- Update this log for material changes: date, request, decisions, files, validation, and outstanding work.
- Keep the website static and compatible with GitHub Pages unless the user changes that requirement.
- Preserve existing research assets and the user’s local notebook outputs.
- Do not put credentials, personal secrets, or private profile details in public site assets.

### Preview verification completed

- Parsed the HTML: unique IDs, valid section anchors, and existing local assets.
- Confirmed all 12 catalogue paths point to existing standalone HTML players.
- Headless Chrome checked: 12 rendered cards, category filtering, text search, empty-result state, live bouncing-ball iframe loading, dialog close/iframe unloading, and motion pause.
- Desktop (1440px) and mobile (390px) checks passed without horizontal page overflow.
- Saved browser screenshots in `preview/template-desktop.png`, `preview/template-full.png`, and `preview/template-mobile.png` for template review. These are review artifacts, not required runtime assets.
- Inspected desktop, full-page, and mobile screenshots. No physics solver source was changed or comprehensively retested. Remaining player functionality uses the original files unchanged.
- Browser QA used local file URLs. Actual GitHub Pages deployment and HTTP/subpath verification remain for the post-approval publishing stage.


## 2026-12-12 — Revision 2: separate pages and a bright homepage

### User feedback and current requirements

- The user rejected the original template: “I want different pages for them. Also the Background colour should be light and bright for homepage atleast. Attractive.”
- Re-read `Site.md`, which now explicitly places the personal introduction on the homepage and physics, art, and Geeky Me on separate pages. Geeky Me includes codes, apps, and AI/ML projects.
- The preview-first approval requirement remains active. This revision is not approved or published.

### Implemented

- `index.html`: rebuilt as a light personal homepage with a pale blue background, cobalt text/buttons, peach and lavender accents, a decorative illustrated collage, an animated blue particle torus, three links to the collection pages, and the personal introduction.
- `physics.html`: separate dark physics gallery with the original 12-player integration, search, category filters, featured tokamak, and modal/full-page simulation access.
- `art.html`: separate light page containing painting and poem collections. Local tabs jump to those collections. Content remains explicitly labelled placeholders.
- `geek.html`: separate light page with the illustrative code snippet and collection areas for codes, apps, and AI/ML. App and AI/ML selections are placeholders, not claims about completed projects.
- `assets/light.css`: light theme and new homepage collage, collection links, and responsive layouts.
- `assets/site.css`: added shared page navigation, active-page markers, breadcrumbs, art collection links, project layout, and mobile navigation.
- `assets/site.js`: initializes gallery/dialog/featured torus only on the physics page and the animated canvas only on the homepage. Canvas colours adapt to the light theme. This prevents missing-element errors on art and geek pages.
- All four pages are root-level `.html` files with relative links and shared local assets. They remain buildless and compatible with GitHub Pages repository paths.
- No original simulation, notebook, helper, or research artifact was changed. `Site.md` was read as user-maintained input, not edited.

### Validation and previews

- Verified all local HTML links/assets, section anchors, and unique IDs across four pages.
- Chrome checked all pages at 1440px desktop and 390px mobile: correct active navigation, no horizontal overflow, and no uncaught JavaScript exceptions.
- Verified homepage motion pause and three collection links.
- Verified physics category filtering (3 classical experiments), text search, all 12 cards, live bouncing-ball and tokamak iframe rendering, and unloading the iframe after closing.
- Inspected desktop homepage, mobile homepage, and art page browser screenshots.
- Current review screenshots are `preview/v2-index-desktop.png`, `preview/v2-index-full.png`, `preview/v2-index-mobile.png`, and corresponding `v2-physics-*`, `v2-art-*`, and `v2-geek-*` files. Earlier `template-*` images depict the rejected design and are historical only.
- Browser verification used local file URLs; actual HTTP/subpath deployment remains for the post-approval hosting stage.

### Pending

- User review of the revised template, followed by any requested adjustments.
- Original biography, artwork, poetry, and selected project details.
- Final GitHub Pages publishing preparation after design approval. Nothing has been uploaded or deployed.


## 2026-12-12 — Revision 3: a personal notebook

### Feedback and direction

- User said the homepage looked like a company website and requested something more personal, plus an alternative to the “ankan.” wordmark that represents them.
- Chose **“A Curious Mind”**, subtitled **“notes by Ankan Man”**, as a provisional identity connecting the interests explicitly supplied in `Site.md`. It is a design proposal, not a user-approved final name.
- Homepage is now a personal letter starting “Hi, I’m Ankan. Glad you’re here.” Removed promotional hero copy, CTA buttons, and the three product-style cards.
- Added a quiet notebook index linking to the three separate pages, serif typography, a signature treatment, a graph-paper animated sketch, and a small handwritten-style note.
- Homepage remains bright/light. No personal credentials, location, employment, or original artwork were invented. Introductory prose is proposed first-person copy grounded in the supplied interests.

### Files and scope

- `index.html`: personal letter, social links, notebook margin, and simple index of physics/art/geek pages. Personal intro remains part of the homepage.
- `assets/notebook.css`: homepage-specific layout and styling, including desktop/mobile rules.
- All four page headers and footers now use “A Curious Mind” with an orbital emblem and the author's name.
- `assets/site.css`: shared identity styles across light/dark pages.
- Existing physics integration, other collection content, simulation source files, and `Site.md` were preserved.
- `assets/light.css` retains older homepage design styles for now; current homepage uses new class names and `notebook.css`. Retired styles can be cleaned after design approval.

### Verification

- Rechecked local links/assets, section anchors, and unique IDs on all four pages.
- Chrome: desktop/mobile layouts have no horizontal overflow, navigation marks the correct page, no uncaught JS errors.
- Verified new identity text, three notebook links, and canvas pause.
- Rechecked physics filtering/search and live bouncing-ball/tokamak iframe launches and unloading after closing.
- Inspected `preview/v3-index-desktop.png` and `preview/v3-index-mobile.png`. Full-page and collection-page screenshots also saved with `v3-` prefixes.
- Earlier `template-*` and `v2-*` screenshots are historical and do not represent the current design.

### Status

Awaiting user review of the personal direction and provisional identity. No GitHub upload or publishing occurred. The static relative-link structure remains suitable for GitHub Pages.


## 2026-12-12 — Approved v3 implementation

### Authorization and brief review

- User: “v3 look good for now. I will later let you know if i need any fine tuning. delete the rest in preview. make it now in details. look at site.md also for a review.”
- Re-read `Site.md`: personal introduction belongs on the homepage; Physics I can see, My Artistic Eye, and Geeky Me each require a separate page. Art includes paintings/poems; Geeky Me includes codes/apps/AI–ML.
- All four requirements are implemented. The approved homepage layout and identity were retained. `Site.md` remains user-maintained and was not edited.
- Removed the 15 obsolete `template-*` and `v2-*` preview files. Kept and refreshed only the twelve `v3-*` screenshots (desktop, full-page, mobile for four pages).

### Detailed website

- All pages: removed pending-design-preview labels; added the orbital favicon, author metadata, one top-level heading, and ordinary site colophons.
- Homepage: retained the approved personal letter, notebook index, bright palette, animated sketch, reduced-motion behavior, and social links.
- Physics: added a field guide and per-experiment descriptions, suggested parameter explorations, model limits, and links to the original Python notebooks. Added shareable `physics.html#experiment=ID` links, direct loading from those links, URL/history synchronization, loading feedback, a copy-link button/fallback, Escape handling, and iframe cleanup/focus restoration.
- All twelve simulations continue to use the original self-contained browser players, loaded on demand. No physics code was rewritten.
- Art: replaced demo artwork and template labels with distinct painting and poetry collections and honest empty states. Implemented painting lightboxes and poem readers, preserving Unicode, line breaks, stanza breaks, and keyboard dismissal.
- Geeky Me: replaced generic collection placeholders with three verified public project selections; added Codes/Apps/AI–ML filters, search, tags, notes, source links, and the working local physics-gallery link.
- `content/collections.js`: editable local paintings/poems/projects data. Arrays for original artwork/poetry deliberately remain empty; no original work was supplied.
- `assets/collections.js`: DOM-based rendering of editorial content (text is not interpreted as HTML), collection readers, project filtering/search.
- `assets/light.css`: removed unused rejected-homepage collage/card styles; kept the shared light theme. `assets/notebook.css` remains the approved homepage stylesheet.
- `404.html`: matching missing-page page with recovery for nested links on either repository Pages or username Pages.

### Public-source review

- Used connected GitHub read-only tools to inspect public repository READMEs for project context. Selected only public work suitable for this personal portfolio:
  - `AnkanMan/Physics-I-can-see`: the existing simulation collection, also present locally.
  - `AnkanMan/TIC-TAC-TOE`: README explicitly describes it as the author's first project.
  - `AnkanMan/Basic-Salary-Prediction`: README describes a simple regression model using experience, CGPA, and interview score.
- Do not add unverified claims about qualifications, employment, contribution scope, or working remote demos. An inspected bot README credited an upstream author, so it was not presented as original work. No private repository names/content were added to the website or bookkeeping.
- LinkedIn could not be read through the browsing tool. Its supplied profile URL remains a normal social link; no biography was inferred from it.

### GitHub Pages preparation

- Added `scripts/build_site.py`, which copies only the five site pages, local `assets/` and `content/`, `.nojekyll`, and the twelve HTML simulation players into `_site/`, then checks IDs/local links/anchors and dynamically referenced player files.
- `python3 scripts/build_site.py --zip` also produces `_site.zip`, whose root contents can be uploaded to a GitHub Pages repository.
- The resulting deploy payload is approximately 261 KiB uncompressed. It excludes notebooks, MP4s, phase data, bookkeeping, previews, credentials, and tool state.
- Added `.github/workflows/pages.yml` for source-repository publishing via GitHub Actions on `main` or manual dispatch. It builds/validates `_site` and uses the official Pages configure/upload/deploy actions. Consulted GitHub's official custom-workflow documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages.
- Added `.gitignore` for disposable build output, Python caches, and local env files.
- `README.md` documents local preview, the source map, content examples, minimal static upload, optional Actions publishing, and scientific maintenance conventions.
- The workspace `.git/` is empty read-only metadata, not a usable checkout. No destination website repository has been chosen or connected. No commit, upload, remote mutation, or deployment was attempted. The workflow is prepared but has not run on GitHub.

### Validation completed

- Built `_site/` and `_site.zip`; packaged HTML links/anchors/IDs and all player targets passed validation.
- Ran Chrome against the packaged output over a local HTTP server mounted at `/personal-notebook/`, simulating a GitHub Pages repository subpath.
- Verified all four pages: one `h1`, correct active navigation, no horizontal overflow at 1440px, 390px, and 320px, and no uncaught JavaScript exceptions.
- Physics: all twelve actual player iframes loaded with canvases over HTTP. Checked category counts (3 classical, 4 collective, 5 stochastic), no-match search, explanatory notes and source links, shareable URL creation/direct opening, Escape dismissal, focus restoration, and unloading each iframe.
- Changed the bouncing-ball restitution control as an integration check. Numerical solvers were preserved and were not comprehensively revalidated.
- Homepage: verified reduced-motion preference and pause control.
- Art: checked both empty states; exercised painting and poem readers with temporary browser-only fixtures, including preserved blank lines. Fixtures were never saved to source or screenshots.
- Projects: checked all category filters, text search, no-result state, and links to public source/local simulation gallery.
- Checked nested 404 navigation/styles recover to the correct repository root.
- Refreshed only `preview/v3-*` screenshots and visually inspected the final art, code, and mobile physics views.
- SHA-256 comparison confirmed every file under `Physics I can see/` is byte-for-byte unchanged.
- Temporary QA scripts and browser profiles stayed in `/tmp`; they are not required to use or publish the website.

### Remaining content and hosting

- Original paintings and poems can now be added by editing `content/collections.js` and placing images in `assets/art/`. Editing examples are in `README.md`.
- A longer personal biography/portrait can be supplied later. The current introduction uses only known interests and the approved wording.
- Actual publication needs a chosen GitHub repository and Pages setup. This request was implemented locally and packaged; no hosted URL is being claimed.


## 2026-12-12 — GitHub upload and publication requested

- User explicitly requested: upload the required site files to `AnkanMan/My-site`, update this log, publish the site, and provide its URL.
- Confirmed the repository is private, default branch `main`, and its initial commit is `a11e63121f4dc39fa3e6ca37d7326b335d911a46`. The existing tree contained only a short README.
- Upload scope: all runtime HTML/assets/content and twelve simulation HTML players, plus the build script, Pages workflow, editing guide, `Site.md`, `.gitignore`, and this log. Large research assets, preview images, local tool state, and generated ZIP/build output are excluded.
- Repository visibility is preserved. Publishing a website is authorized; making all repository source/history public is not assumed.
- The connected GitHub tools support content/commit writes and workflow status reads, but provide no Pages-settings or repository-administration write tool. No local GitHub token/CLI/credential helper is available as an alternate configuration path.
- Intended Pages URL, subject to successful deployment: `https://ankanman.github.io/My-site/`. A follow-up entry will record the verified upload and publishing result.


### Upload verified; Pages setup currently pending

- Uploaded 31 required files in commit `e3df289867fbe8ae9f84184a080cfe205d78c7e5` on `main`, preserving the initial commit as parent. Expected-head checking was used for the normal branch update.
- Verified every uploaded blob SHA against its local Git blob hash and verified the complete remote tree.
- First workflow run `49000150673` passed the site build and validation but failed Configure Pages with insufficient Pages-read access in the build job.
- Corrected the workflow by granting only `pages: read` to the build job (deployment retains its existing `pages: write`/OIDC permissions), in commit `3b95a1a835bdd59f9f844da399c5c51ed2c1aec4`.
- Workflow run `49000234499` built all five pages and twelve players successfully, then failed Configure Pages with `Not Found`. Deployment was skipped.
- Asked the user to select GitHub Actions in the repository's Pages settings, because the connector has no Pages-administration write operation. The user replied “GitHub Actions selected.” Retried the failed workflow jobs; build again passed and Configure Pages still returned Not Found. Requested the exact settings-page message to determine the remaining account/configuration requirement.
- The repository remains private on the latest metadata read. It has not been made public by the assistant. Do not infer a plan change or repository-visibility authorization.
- Website source and deployment workflow are uploaded; a published site has not yet been verified. The expected standard URL remains `https://ankanman.github.io/My-site/` once GitHub successfully deploys it.


### Repository made public by the user; deployment retried

- The user replied “I made it public. try again.” Confirmed public visibility through GitHub repository metadata.
- Retried failed jobs in workflow `49000234499` (attempt 3). The build and all link checks passed again; Configure Pages still returned Not Found (job `150716793308`).
- Asked the user to reselect GitHub Actions in Pages settings after the visibility change and verify that the selection persists after refreshing. No site files need changing for this repository setting.
- The assistant did not change repository visibility. Publication remains unverified at this point; a later entry will supersede this status after deployment succeeds.


## 2026-12-12 — GitHub Pages published and verified

- The user completed Pages settings and asked to check. Retried failed workflow jobs after that confirmation.
- **Successful deployment:** https://ankanman.github.io/My-site/ . GitHub's deployment job reported success and returned this URL.
- Workflow: https://github.com/AnkanMan/My-site/actions/runs/49000234499 , attempt 4. Build job `150718926084` and deployment job `150718985075` both completed successfully.
- Deployed runtime commit: `3b95a1a835bdd59f9f844da399c5c51ed2c1aec4`. Later bookkeeping-only commits use `[skip ci]` because they do not change website assets.
- Verified all 24 public runtime files with HTTP requests and SHA-256 comparison against `_site/`: five site pages, six assets, collection data, and all twelve physics HTML players match byte-for-byte.
- `.nojekyll` is not served from the Pages Actions artifact because the artifact uploader excludes hidden files. It is not a runtime dependency and is not required for this custom-workflow deployment.
- Ran headless Chrome against the live HTTPS site: navigation, single page headings, 1440/390/320px layouts, homepage reduced motion/pause, all twelve physics iframes, category/search controls, deep links, Escape/focus restoration, and iframe unloading passed.
- Also verified the live art empty states, readers with browser-only temporary fixtures, project categories/search, and nested missing-page recovery. No uncaught JavaScript exceptions were observed. Test fixtures were never saved to source or screenshots.
- Refreshed only the retained `preview/v3-*` images from the live site. Original scientific files remain unchanged.
- Updated the current status and README locally and in GitHub to replace the pending-publication status with the verified live URL.
- Future website source changes pushed to `main` trigger the existing workflow. Continue editing `content/collections.js` for paintings, poetry, and project selections; the artistic collections currently await the user's own works.


## 2026-12-12 — ASCENT added to Geeky Me / Codes

- User requested adding the ASCENT repository to the Codes collection.
- Verified public repository `AnkanMan/ASCENT_T2`, its Kotlin language metadata, and its README. The README describes a self-development app based on an app by Tirthankar Mandal.
- Added ASCENT to `content/collections.js` under `category: 'codes'`, with its repository link, Kotlin/self-development tags, and the base-app attribution. No unverified app-download or hosted-demo link was added.
- Rebuilt and validated `_site/` and `_site.zip`.
- Uploaded the change in commit `120e3226ead160b51816333d32ee6bc04e6304a0` and published successfully through workflow https://github.com/AnkanMan/My-site/actions/runs/49001822208.
- Verified the live Geeky Me page shows four projects overall and two under Codes; ASCENT search, repository link, attribution, and desktop/mobile layout passed with no JavaScript errors.
- Refreshed only the three `preview/v3-geek-*` images. Updated this log and the README project list locally and on GitHub.
- Live page: https://ankanman.github.io/My-site/geek.html .

## 2026-12-12 — ASCENT moved to Apps

- User corrected the category: ASCENT belongs in Apps, not Codes.
- Changed only ASCENT's category in `content/collections.js` to `apps`; preserved its title, source link, description, and attribution.
- Rebuilt the local deployment payload and ZIP. Published commit `737d9672256b5221a68c26226fe94a5fd93dd803` successfully through workflow https://github.com/AnkanMan/My-site/actions/runs/49002094143.
- Verified the live collection file places ASCENT in Apps and no longer in Codes. This supersedes the preceding entry's category and count: Apps now has ASCENT and Tic-tac-toe; Codes has Physics I can see.
