# Personal portfolio

React + Vite, JavaScript, Tailwind CSS, React Router, and Lucide icons. All content is local; no backend, authentication, or personal information is configured.

## Preview

With Node.js 22+ and npm available:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Production: `npm run build`. Preview that build: `npm run preview`.

If using the workspace's portable Node runtime in PowerShell, enable it for your current terminal first:

```powershell
$env:Path = "$PWD\.tools\node-v22.16.0-win-x64;$env:Path"
npm.cmd run dev
```

## Customize

- `src/data/portfolio.js`: identity, all six projects, experience, education, skills, achievements, articles, contact details, social links, and resume path. Bracketed text is intentionally unfinished content, not a factual claim.
- `public/images/`: local SVG portrait and project placeholders. Replace these and update the paths in the data file; the portrait is referenced in `src/main.jsx`.
- `src/styles/index.css`: responsive visual system, Tailwind import, and reduced-motion rules.
- `src/main.jsx`: shared layout, reusable components, and routed pages.
- `src/services/contentRepository.js`: asynchronous content boundary prepared for a future Supabase implementation. The current frontend uses the local data module directly. Connect this repository to a loading layer when introducing a backend. Build a separately protected admin route and authorization layer then; none exists now.

Project filters derive from project categories. All projects start as Uncategorized so no categories or stacks are invented. Add real categories to enable richer filtering. Blog content is explicitly a draft placeholder. Contact links and resume downloading activate only when real values are supplied. No form pretends to submit information.

For static hosting, configure all non-asset paths to serve `index.html` so React Router deep links work.

## Personalized content

The portfolio now uses the supplied Syaza Shamimi resume information and the shared Drive image `homepageee-1.jpg` (saved locally as `public/images/syaza-portrait.jpg`). LinkedIn, email, phone, and city are populated. Education, experience, programme involvement, skills, awards, and nine projects are editable in `src/data/portfolio.js`. The blog has an intentional empty state. The source PDF was not published as a downloadable resume because it contains preparation notes and unconfirmed details.

Pending confirmation: Watsons dates, undated programme roles, Kampung Champions language, Scentify implemented functionality, and Daily Bloom completed features. Project preview images, dates, and verified outcomes remain placeholders where not supplied.

## WordPress content restoration

Published portfolio content was recovered from the supplied local SQL backup without executing SQL or WordPress code. The frontend now contains 13 projects, 15 experience entries, six blog articles, a personal interests and artwork section, four achievement/activity entries, and an archived resume image. Thirty-three source images were downloaded from the shared Drive folder; duplicate resume images are displayed only once. All referenced images are local. Database options, user records, form submissions, and credentials are not part of the frontend content.

The old site's Turnitin year (2014) is flagged for confirmation. Watsons employment dates and conflicting programme information remain unconfirmed. Specific roles from the supplied resume take precedence over generic WordPress committee role labels. Project destinations were restored from the source content; their current availability was not verified. The Motherboard report uses the matching shared Drive file rather than the previous hosting URL. The archived resume image remains historical; no final resume PDF was supplied.

## Portfolio navigation and exploration

About now contains continuous Story, Education, Experience, and Skills sections. Its menu and in-page navigation scroll to anchors; old /experience and /skills links redirect into About. A floating back-to-top button appears after scrolling, with reduced-motion support.

Experience is grouped newest-first by explicit source years, with undated/conflicting dates in To confirm. Expand each role for details and photos. Achievements have an expandable chronological timeline and type filters. Projects have four editorial discipline groups, search, and a stage filter. Portfolio work is not a claim that every concept is a completed product. Blog articles have editable topic tags, dates, calculated reading time, author metadata, related stories, and tag filtering with shareable URLs.

The updated surface uses ice-blue panels, subtle dot/grid details, white cards, and navy accents. Production builds and content/asset integrity were checked. Browser visual inspection could not be completed because the computer-use approval timed out.

## Resume detail and compact layouts

Full contribution/responsibility bullet lists from the supplied resume information are now editable as `projects[].contributions` and `experience[].responsibilities`. Nine matching projects and twelve matching experience entries include the supplied detail. Additional WordPress-only items retain their available source descriptions. Project detail pages show the contributions alongside a tools/stage summary. Ongoing features and unconfirmed information retain their original qualifications.

Desktop experience groups use two compact columns where space permits, and switch to a single column at 1000px. Achievement entries start collapsed; smaller year markers, spacing, and image limits keep timelines compact. Additional tablet, phone, and narrow-phone rules reduce text sizes and stack detail layouts. No browser visual or device-emulation test was completed in this pass.
