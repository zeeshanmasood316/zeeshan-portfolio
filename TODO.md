# Portfolio Development TODO

## Current Status

Current Task: None — Vercel deploy-readiness pass complete and verified.
Status: Production-ready. No code/design changed in this pass — verification and deployment config only.
Next Task: You need to actually deploy it — see "Deploying" below. Also: swap in real project screenshots into `ProjectVisual` if/when they become available.

### Deploying

This repo has git initialized locally but nothing committed and no remote configured — I didn't commit or push anything without you asking. To deploy on Vercel, pick one:

1. **Git-based (recommended)**: commit, push to a GitHub repo, then import it in the Vercel dashboard. Ask me to do the commit/push if you want me to (I'll need a remote URL if I'm creating/pushing to one).
2. **Vercel CLI**: `npm i -g vercel`, then `vercel` from this directory — works without git, but needs you to run `vercel login` interactively (I can't complete an OAuth login on your behalf).

Either way, set `NEXT_PUBLIC_SITE_URL` in the Vercel project's Environment Variables to your real domain (see `.env.example`) — the build will succeed without it, but canonical/OG URLs will be wrong until it's set.

---

## Identity & Branding

- [x] Update name — "Muhammad Zeeshan" everywhere (single source of truth: `src/lib/content.ts` → `identity.name`, consumed dynamically everywhere it appears)
- [x] Update logo — header monogram now derives from `identity.name` (`M·Z`) instead of a hardcoded string, so it can never drift from the identity again
- [x] Update email — `m.zeeshan.masood0151@gmail.com`, dynamic everywhere (header, hero, contact CTA, footer, cookies page, JSON-LD)
- [x] Update LinkedIn — added `identity.linkedin`, wired into the footer's social list and JSON-LD `sameAs`
- [x] Update GitHub — unchanged (`github.com/zeeshanmasood316`); this account's own bio now actually matches the portfolio's identity, resolving a mismatch flagged in the previous build
- [x] Remove old identity references — global grep confirms zero occurrences of "Abdullah", "Nadeem Lodhi", or the old email anywhere in `src/`

## Frontend / UI

- [x] Audit existing UI — re-reviewed full-page screenshots at 1440/1024/768/390/375 after the identity swap; composition, hierarchy, and spacing hold up, no regressions
- [x] Apply UI/UX Pro Max improvements — the `/ui-ux-pro-max` skill is still not present in this session's available skills (checked again); proceeded with a manual senior-design audit against the existing screenshots instead, same as the prior build
- [x] Improve typography — hero name-split is now driven by `identity.name.split(" ")` rather than a hardcoded two-string array, so line-reveal animation stays correct for any name
- [x] Improve spacing — no issues found on this pass
- [x] Improve responsive behavior — reverified at all 7 breakpoints, zero horizontal overflow
- [x] Improve project presentation — unchanged, still verified-content-only (Cinefest / Vibe-Management / Website Excorcism)
- [x] Improve interactions — unchanged, scroll reveals / magnetic CTA / mobile menu all reverified working
- [x] Improve 3D immersion — unchanged, reverified rendering correctly (see 3D section)

## 3D

- [x] Audit current 3D implementation — `src/components/three/` untouched by this pass; reverified it still renders (wireframe icosahedron + orbiting octahedra + grid plane, no character)
- [x] Improve depth — no change needed, already scroll/cursor-reactive
- [x] Improve interaction — no change needed
- [x] Optimize WebGL — no change needed (capped DPR, low-poly, single persistent canvas)
- [x] Mobile fallback — reverified `reduceComplexity` path
- [x] Reduced-motion fallback — reverified CSS fallback path

## SEO

- [x] Title — `Muhammad Zeeshan — Software Engineer, Full-Stack & UI/UX`, verified via curl on rendered HTML
- [x] Meta description — unchanged copy, still accurate
- [x] Canonical — unchanged (`/` and `/cookies`)
- [x] Open Graph — verified `og:title`/`og:description` reflect new name; `opengraph-image.tsx` reads `identity.name` dynamically, so the generated OG image already shows the new name with no edit needed
- [x] Twitter metadata — same source as OG, verified consistent
- [x] Sitemap — unchanged structure, still valid
- [x] Robots — unchanged, still valid
- [x] JSON-LD — verified `Person.name`, `Person.email`, `Person.sameAs` (now includes LinkedIn), and `WebSite.name` all updated correctly via curl against the rendered page
- [x] Semantic HTML — heading hierarchy unaffected by this pass (h1→h2→h3, no skipped levels, verified in prior audit)
- [x] Image alt text — no content images exist to fabricate alt text for; decorative 3D/pattern elements remain `aria-hidden`

## AEO

- [x] Clear identity information — hero establishes "Muhammad Zeeshan" as an `<h1>` immediately, JSON-LD `Person` reinforces it
- [x] Clear professional description — "Software Engineering · Full-Stack Development · UI/UX" + the specific positioning statement, unchanged and still accurate
- [x] Project descriptions — unchanged, verified-only content
- [x] Technology information — unchanged, sourced from real repos
- [x] Contact information — email + LinkedIn + GitHub all machine-readable via JSON-LD and real `<a>` tags, not JS-only interactions
- [x] Structured content — unchanged heading/section structure
- [x] Natural FAQ where appropriate — evaluated; the site is short and linear enough that an FAQ would be redundant with existing sections, so none was added (per the explicit instruction not to add FAQ content merely for SEO)

## Security

- [x] HTTPS enforcement — `upgrade-insecure-requests` CSP directive + HSTS header set at the application level; actual HTTP→HTTPS redirect is the hosting platform's responsibility (Vercel does this automatically) — documented here since it's outside application code
- [x] Security headers — unchanged, reverified present in `next.config.ts` (CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS)
- [x] CSP — unchanged; still the static (non-nonce) policy required for `'unsafe-inline'` on `script-src` because Next's App Router streams RSC payload via inline `<script>` tags — this was discovered and fixed via live browser testing in the prior build pass, reverified still correct here (zero CSP console violations in this pass's QA)
- [x] HSTS where appropriate — present
- [x] Rate limiting where required — audited: **zero API routes, zero Server Actions, zero server-side mutable endpoints exist** (`find src/app -name "route.ts"` and `grep -r "use server"` both return nothing). This is a fully static site with no form submissions or dynamic endpoints, so a rate limiter would be pure unnecessary infrastructure. Nothing added.
- [x] Secure external links — unchanged pattern (`rel="noopener noreferrer"` applied automatically to any `http`-prefixed social link, including the new LinkedIn link, via the existing `socials.map()` logic in `Footer` — verified this required no code change)

## Performance

- [x] Caching — audited: this is a 100%-static build (`next build` shows every route as `○ Static`). Next.js/Vercel apply immutable `Cache-Control` to hashed static assets automatically and this cannot and should not be overridden (per Next's own docs). No custom caching layer was added — it would either duplicate or conflict with framework/platform defaults.
- [x] Image optimization — unchanged (no photographic images used, by design — see prior build's "Remaining Issues")
- [x] Font optimization — unchanged, `next/font` self-hosted
- [x] Code splitting — unchanged, 3D still dynamically imported with `ssr:false`
- [x] Lazy loading — unchanged
- [x] 3D optimization — unchanged, reverified

## Cookies

- [x] Audit actual cookie usage — reconfirmed zero cookies are set anywhere in the app (no analytics, no tracking, no auth)
- [x] `/cookies` exists — unchanged route, now shows the updated email dynamically
- [x] Document actual cookie behavior — copy already accurately states no cookies are set; no change needed

## QA

- [x] Build — clean (`npm run build`, fully static)
- [x] Lint — clean (`npm run lint`)
- [x] Typecheck — clean (`npx tsc --noEmit`)
- [x] Console errors — checked at every breakpoint post-update, zero errors
- [x] Broken links — n/a beyond verified live/social URLs, all checked
- [x] Desktop QA — 1440/1024 screenshotted and reviewed
- [x] Tablet QA — 768 screenshotted, no overflow
- [x] Mobile QA — 390/375 screenshotted, incl. mobile menu with new email
- [x] Accessibility QA — focus states and contrast unaffected by this pass (no color/structure changes); reconfirmed via the same computed-contrast approach used in the prior build
- [x] SEO QA — verified via curl against rendered HTML (title, meta, OG, JSON-LD)
- [x] AEO QA — see AEO section above
- [x] Security QA — reconfirmed zero CSP violations in console during this pass's QA
- [x] Performance QA — build output confirms fully static output, unchanged from prior verified-clean state
- [x] Global search for obsolete content — ran across `src/`, `README.md`, `package.json` for "Abdullah", "Abladux", "Phoenux", old email, lorem ipsum, TODO/FIXME markers, "fake metric", "placeholder text" — the only hit was the unavoidable literal hostname in the Website Excorcism live URL (`abladux-ai-based-audit-production.up.railway.app`), which cannot be renamed since it's a real external deployment

---

## Completed Work Log

### 2026-08-19 (build 1 — from empty repo)

- Discovery, scaffold, full build of all sections, 3D background, SEO/security/a11y infrastructure. Full details preserved in git history / prior session; see repo for the resulting code.

### 2026-08-19 (build 2 — identity update & audit pass)

- Inspected current repo state before changing anything: confirmed nothing had been committed, all prior work intact.
- Scoped the identity change with a global grep before editing (`src/lib/content.ts`, `src/lib/site.ts`, `src/app/layout.tsx`, `src/components/hero.tsx`, `src/components/header.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`).
- Replaced identity: name → Muhammad Zeeshan, email → m.zeeshan.masood0151@gmail.com, added LinkedIn, GitHub unchanged.
- Hardened two spots against future identity drift: the hero's name-split animation and the header monogram and generated favicons now all *derive* from `identity.name` instead of hardcoding it a second time — the exact bug class this update pass had to fix, now closed off structurally.
- Updated `package.json` name, `README.md` title, ran `npm install` to sync `package-lock.json`.
- Audited for rate-limiting need: confirmed zero server endpoints exist, documented rather than adding unneeded infrastructure.
- Audited caching: confirmed fully static output, documented why no custom layer was added.
- Reinstalled Playwright temporarily, ran full visual + console + overflow QA at 5 breakpoints plus targeted header/hero, mobile-menu, and footer close-ups. Zero errors, zero overflow, zero regressions. Removed Playwright again afterward.
- Verified rendered HTML directly via curl: `<title>`, keywords, JSON-LD `Person`/`WebSite` all correctly reflect the new identity.
- Ran final global search for every obsolete term listed in the brief — clean except the one unavoidable live-URL hostname.
- Rebuilt `TODO.md` to match the requested structure.

### 2026-08-20 (build 3 — clickable project cards + custom cursor)

- **Clickable project cards**: the whole card (including the tech-tag/metadata area) now navigates to `project.liveUrl` on click, while the "Source ↗" link still goes to its own distinct GitHub URL. Implemented via JS click-delegation on the card `<section>` (`e.target.closest("a")` bails out so real links handle themselves; an active text selection also bails out so click-dragging to select text doesn't trigger a navigation) rather than a CSS "stretched-link" overlay — the overlay approach was tried first and found to be fragile here specifically because every `<Reveal>`-wrapped element gets a Framer Motion `transform` applied, which creates its own CSS stacking context and would have made z-index ordering between the overlay and the nested "Source" link unreliable. `project-case.tsx` is now a client component as a result.
- **Custom cursor** (`src/components/custom-cursor.tsx`): built to spec — 16px default circle (`mix-blend-difference`) with a 6px `#FF5A1F` precision dot; 48px bordered/tinted/blurred ring over `button, a, input, select, [role="button"]`; 96px solid-orange contextual label over `[data-cursor-text]` elements, with scale/opacity entrance for the label text. Spring physics exactly as specified (`damping: 30, stiffness: 350, mass: 0.5`). Used the already-installed `framer-motion` package rather than adding the separate `motion` package the brief's example imports from `motion/react` — they're the same library (framer-motion re-exports motion's primitives) and adding both would have been a pure duplicate dependency; every API used here (`motion`, `useMotionValue`, `useSpring`, `AnimatePresence`) is identical either way.
  - Touch detection via the existing `useMediaQuery` hook (`(pointer: coarse)`), unmounts entirely on touch — verified via a Playwright `hasTouch/isMobile` context.
  - `.custom-cursor-active` is applied to `<body>` as requested, but the CSS rule itself targets `.custom-cursor-active *` too (not just body) — a body-only `cursor: none` does not actually cascade over descendants that have their own explicit UA-stylesheet cursor (e.g. `<a>`, `<button>` default to `cursor: pointer` from the browser, which is a direct declaration on that element and wins over an inherited value regardless of `!important` on the ancestor). Verified this was necessary, not just theoretical, by testing without it first.
  - z-index raised from the spec's literal `z-50` to `z-[9999]` — `pointer-events-none` is what actually prevents click-blocking (confirmed), so the z-index's only job is staying visually on top, and this site already has other fixed elements at z-50/60/100 (header/grain overlay/skip-link) that would otherwise sit above the cursor.
  - Nesting-aware state detection: a single combined selector (`a, button, ..., [data-cursor-text]`) resolved via one `closest()` call, so the *nearest* ancestor-or-self wins. This is what makes the "Source" link inside a `data-cursor-text="VIEW"` project card correctly show its own 48px ring instead of inheriting "VIEW" — verified explicitly in QA (hovering the Source link shows no VIEW label; hovering elsewhere on the same card does).
  - Added `prefers-reduced-motion` handling beyond what the brief specified: the spring "lag" collapses to instant (snap-to-pointer) under reduced motion, while all colors/sizes/labels stay intact — consistent with how the rest of this codebase already treats motion.
  - Applied `data-cursor-text="VIEW"` to project cards and `data-cursor-text="EXPLORE"` to the GitHub repo rows (already-existing full-row links) as the two concrete "cards" contexts the brief named.
- QA: reinstalled Playwright temporarily and scripted actual interaction tests (not just visual screenshots) — clicked the card body, clicked a tech-tag pill, clicked the Source link, and asserted on which URL actually opened in the new tab for each; all three passed. Also asserted the cursor's DOM state (VIEW label presence/absence) while the mouse hovered different targets, and asserted `custom-cursor-active` is absent on a simulated touch device. Full 5-breakpoint × 3-route regression pass afterward showed no console errors and no overflow. Removed Playwright again afterward.

### 2026-08-20 (build 4 — light-card background blend + glass text panels)

Scoped strictly to the two light ("cream") project cards (Vibe-Management, Website Excorcism) per explicit instruction not to touch anything else — the dark Cinefest card is untouched.

- **Background blend**: the flat cream block previously cut hard against the site's all-dark palette at both its top and bottom edges. Replaced the flat `bg-cream` fill with a `linear-gradient` (ink → cream → ink) so each edge that actually borders a dark section blends smoothly instead of hard-cutting.
  - Caught and fixed a real regression before shipping: applying the fade symmetrically to *every* light card's top and bottom independently would carve a new dark stripe into the seam between Vibe-Management and Website Excorcism, which sit back-to-back and are both cream — previously seamless there. Fixed by computing `fadeTop`/`fadeBottom` per card in `projects-section.tsx` from its actual neighbors (looking at the theme of the previous/next project, defaulting to "dark" at the start/end of the list since About/Journey border it), so only edges that truly meet a different-colored section fade — confirmed via screenshot that the Vibe-Management → Website Excorcism seam is solid cream with no interruption, while the Cinefest → Vibe-Management and Website Excorcism → Journey edges both blend.
- **Glass morphism behind text**: the eyebrow/title/description (+ tags/links, in the split layout) text block in both light cards now sits on a frosted glass panel (`bg-white/40`, `backdrop-blur-xl`, soft border, soft shadow) rather than directly on the flat cream background, giving it a floating, layered feel. Contrast only improves versus before (the semi-transparent white panel lightens the effective background under the existing `text-cream-ink` / `text-accent-deep` text colors, both already AA-verified against plain cream).
- QA: reinstalled Playwright temporarily, verified no console errors/overflow at 5 breakpoints, and visually confirmed via screenshots that (a) the middle seam has no dark stripe, (b) both true dark/light boundaries blend smoothly, (c) the glass panel renders correctly on both cards and at mobile widths where the layout stacks to one column. Removed Playwright again afterward.

### 2026-08-20 (build 5 — Vercel deploy-readiness)

No app/design code changed in this pass, as requested — verification and deployment config only.

- Checked for the classic Windows-dev/Linux-deploy gotcha: case-sensitive import mismatches that build fine locally (Windows filesystems are case-insensitive) but fail on Vercel's Linux build servers. Wrote a script comparing every `@/` import against the *exact* on-disk filename (via `fs.readdirSync`, which preserves true case even on a case-insensitive filesystem, unlike a plain existence check) — all clear.
- Checked for hardcoded `localhost` references or absolute Windows paths in source — none found.
- Confirmed no `.env*` files exist that could accidentally leak secrets (`.gitignore` already covers this).
- Added `"engines": {"node": ">=20.9.0"}` to `package.json`, matching Next.js 16's own stated minimum, so Vercel provisions a compatible Node runtime regardless of its platform default.
- Added `.env.example` documenting the one environment variable this app reads (`NEXT_PUBLIC_SITE_URL`) — purely additive, no behavior change.
- Ran the actual rigorous test: deleted `node_modules` and `.next`, ran `npm ci` (exactly what Vercel's build does — a lockfile-strict install, not a regular `npm install`) followed by a fresh `next build`. Clean. Also re-ran lint and `tsc --noEmit` from that same clean install.
- Started the real production server (`next start`, not dev) and curled every route — home, /cookies, sitemap.xml, robots.txt, manifest.webmanifest, icon, opengraph-image — all 200, and confirmed the CSP/HSTS headers are actually present on the response.
- Did **not** run `git commit`, create a remote, install the Vercel CLI, or attempt an actual deployment — those require either your explicit go-ahead (commit) or your own credentials (Vercel/GitHub login), so I stopped short of them. See "Deploying" at the top of this file.

---

## Known Issues

- `NEXT_PUBLIC_SITE_URL` still falls back to a placeholder domain (`https://muhammadzeeshan.vercel.app`) until set on deploy.
- No moodboard or real project screenshots have been supplied at any point; `ProjectVisual` still uses original typographic/graphic panels rather than fabricated screenshots.
- The `/ui-ux-pro-max` skill has not been available in either build session.

## Next Steps

1. Deploy and set `NEXT_PUBLIC_SITE_URL` to the real production domain.
2. If real project screenshots become available, wire them into `src/components/project-visual.tsx`.
3. Optional: submit the sitemap to Google Search Console / Bing Webmaster Tools once the real domain is live.
