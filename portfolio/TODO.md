# Portfolio Development TODO

## Current Status

Current Task: None — cinematic animation upgrade + content/layout reorganization pass complete and QA-verified.
Status: Production-ready. Build/lint/typecheck all clean; full responsive sweep (1920→390) and reduced-motion sweep both verified via Playwright screenshots, zero console errors. See "Cinematic Animation Update" and "Portfolio Layout & Content Organization" sections below for the full task list and completed-work log.
Next Task: Add `RESEND_API_KEY` to your environment so the contact form can actually send (unrelated to this pass — carried over from earlier). Also: deploy — see "Deploying" below.

## Cinematic Animation Update

- [x] Audit existing animation system — framer-motion only (no GSAP/Lenis), one shared `Reveal` scroll-reveal component, hero portrait had zero entrance animation (biggest gap), no masked-image-reveal or parallax anywhere, no hover motion on project cards
- [x] Define animation tokens — `src/lib/motion.ts` (`EASE_PREMIUM`, `DURATION`, `STAGGER`, `PARALLAX`), migrated into `reveal.tsx`, `hero.tsx`, `contact-modal.tsx`
- [x] Implement page-load animation — hero portrait mask/scale entrance (delay 0.25s) → headline word-reveal (existing, retimed off tokens) → subtext (0.5s) → header fade-in (0.6s), no spinner/loader
- [x] Implement hero reveal — portrait now uses `MaskedImageReveal` (clip-path inset + scale 1.04→1 + opacity) plus scroll parallax (0→30px); existing CSS mask-image (grid bleed-through) left untouched
- [x] Implement editorial text reveals — extracted Hero's per-word line-mask logic into `src/components/text-reveal.tsx` (`TextReveal`), reused for project titles (word-level, never letter-by-letter)
- [x] Implement image mask reveals — `src/components/masked-image-reveal.tsx` (`MaskedImageReveal`), used for the hero portrait and every project visual
- [x] Implement project scroll reveals — image → number/eyebrow → title → description → metadata → CTA, via incremental `STAGGER`-derived delays in `project-case.tsx`
- [x] Implement project hover animations — `project-visual.tsx` now has a restrained `scale: 1.03` hover + subtle overlay wash (previously zero hover feedback beyond the custom cursor's label swap)
- [x] Refine parallax — `src/hooks/use-parallax.ts` (`useScroll`/`useTransform`, previously unused anywhere), applied to hero portrait (30px) and project visuals (15px), scaled down on mobile, zeroed under reduced motion
- [x] Refine navigation animation — `header.tsx` now fades/slides in on load (opacity+y, 0.6s delay); mobile menu unchanged (already appropriate)
- [x] Refine SAY HELLO animation — no change needed, hover/press states already restrained
- [x] Refine contact modal animation — added internal heading→description→fields/CTA stagger (`contact-modal.tsx`), migrated easing to `EASE_PREMIUM`
- [x] Refine 3D animation — fixed `abstract-geometry.tsx`'s framerate-dependent `lerp` (flat 0.05/frame) to delta-scaled `THREE.MathUtils.damp`; no structural changes
- [x] Implement Quick Kiss typography motion — read as "the site's current major display typeface" (Satoshi, per the latest typography pass — no reference image ever arrived for a literal "Quick Kiss" font, and it isn't a real/available font); `TextReveal` gives it the same restrained word-level reveal treatment site-wide
- [x] Implement micro-interactions — no new micro-interactions added beyond what's listed above; existing button/link/input transitions were already restrained and left as-is
- [x] Implement reduced-motion support — every new primitive (`TextReveal`, `MaskedImageReveal`, `useParallax`, header entrance, modal stagger) checks `useReducedMotion()` and degrades to static/instant
- [x] Optimize mobile animations — `useParallax` scales distance by 0.4× under 767px; no other mobile-specific tuning needed (existing 3D/cursor mobile reductions untouched)
- [x] Run performance QA — see QA section below
- [x] Run visual QA — see QA section below
- [x] Final animation polish — see QA section below

## Portfolio Layout & Content Organization

- [x] Audit current portfolio content structure — see the full audit notes folded into the sections below
- [x] Group all Works together — already the case (Work/`projects-section.tsx` was already the single Work home); trimmed `github-section.tsx`'s repo list from 4 to 1 so it no longer re-lists the 3 projects already shown in Work, keeping only the genuinely-extra repo plus a "View more on GitHub" CTA
- [x] Group all Education/Study data together — Education (`education.tsx`) is the single authoritative source; trimmed `about.tsx`'s EE-degree paragraph from a full repeated narrative to a one-line pointer
- [x] Remove duplicate content — see above (About, GitHub section)
- [x] Remove FSC — n/a, this portfolio's data used "F.Sc. Pre-Engineering" (Pakistani system) — removed from `content.ts`
- [x] Remove Matriculation — removed from `content.ts`; only the in-progress B.Sc. Electrical Engineering entry remains in `education`
- [x] Harmonize Work section two-color system — not touched; the existing dark/light card system and its `accent-deep`/`cream` tokens were already palette-derived from a prior pass, and the brief's own scope note said not to change project theme/layout unnecessarily
- [x] Add project preview images — no real screenshots exist anywhere for any of the 3 projects (confirmed, and per your own decision on this), so `src/components/project-cover-art.tsx` adds an abstract, code-drawn, palette-consistent cover composition per project (seat-map motif for Cinefest, kanban-lane motif for Vibe-Management, audit-checklist motif for Website Excorcism) — not a fabricated screenshot
- [x] Enlarge certification typography — `education.tsx` certification names now render at `.text-display-3` (was plain body text), provider moved to its own smaller eyebrow-style line with its logo
- [x] Enlarge project typography — project titles now use the shared `TextReveal` at `.text-display-2` (unchanged size, but now the visually dominant element now that the watermark number is shrunk — see next item)
- [x] Add logos to Tools — `simple-icons` installed; `src/lib/tool-icons.ts` + `src/components/tool-icon.tsx` wired into `stack-section.tsx` (icon inherits `currentColor`, not raw brand hex, to stay in the site's palette)
- [x] Add appropriate logos to Evidence — folded into Certifications per your decision (no separate Evidence section invented); each certification now shows its provider's logo (Coursera)
- [x] Remove Design System section — deleted `uiux-section.tsx` entirely and its `page.tsx` usage; it was never linked from nav, so no nav cleanup was needed there; renumbered the eyebrow labels that followed it (GitHub 07→06, Contact 08→07)
- [x] Add GitHub button below Gmail — `footer.tsx` restructured: email first and prominent, GitHub + LinkedIn as bordered buttons directly below, reusing the existing accent/border palette
- [x] Add LinkedIn button below Gmail — same change as above
- [x] Verify social profile links — `footer.tsx` reuses `identity.github`/`identity.linkedin` from `content.ts` (already-real, previously-verified URLs) — no invented links
- [x] Clean navigation — confirmed no "Design System" nav entry existed to remove; nothing else needed pruning
- [x] Test responsive layout — see QA section below
- [x] Run visual QA — see QA section below
- [x] Final content/layout polish — see QA section below

Also folded the giant translucent watermark project number in `project-visual.tsx` down into a small "number + status" row (matches the brief's own "project number — small but visible" hierarchy), freeing visual weight for the title.

### Real bug found and fixed during QA — reduced-motion hydration (two-stage)

Playwright's reduced-motion QA pass (see below) caught a genuine, reproducible defect that a normal build/lint/typecheck pass can't see, since it only manifests for a real visitor whose OS has "reduce motion" turned on:

1. **First failure mode**: `TextReveal`/`MaskedImageReveal`'s reduced-motion branch rendered a structurally different subtree (plain text instead of the sr-only/aria-hidden per-word markup) than what SSR produces — SSR always computes with `reduced=false` (no `window` on the server), so any client with reduced-motion enabled hydrates into a *different* tree than the server sent, which React can't reconcile and remounts from scratch (confirmed via a live hydration error, not a guess). Fixed by always rendering the identical DOM structure regardless of `reduced`.
2. **Second, subtler failure mode**, introduced by the first fix: setting `initial`/`animate` to `undefined` when reduced (rather than removing the branch) tells framer-motion "don't touch this element's style" — which left it stuck at the *server's* hidden-pose inline style (`opacity:0`, translated/scaled/clipped) forever, since React's hydration explicitly does not patch mismatched style attributes on its own. Confirmed live: the entire hero (image, headline, CTAs) rendered invisible under reduced motion. Root-caused by comparing against the one component that never showed this bug (`ContactModal`'s overlay), which always passes a real `initial`/`animate` target and only zeros the *transition duration* — never the target itself. Applied that same pattern to `Reveal`, `TextReveal`, `MaskedImageReveal`, `Hero`'s subtext block, and `Header`'s new entrance (the last two inherited the exact same latent bug from a pre-existing, pre-this-pass pattern already in the codebase). Reverified clean via a repeated Playwright pass with `reducedMotion: "reduce"` context emulation — zero console/page errors, full page content visible immediately, both stages fixed.

## Hero Portrait Recolor + Satoshi/Clash Display Typography + Seam Fix

- [x] Recolor the hero portrait's background — segmented the person out with ML-based background removal (`rembg`, `u2net_human_seg`, run locally), then remapped only the non-person pixels' luminance onto a three-stop ramp anchored on `--color-ink`/`--color-ink-2` (deep shadow → `#221e1c`, mid → `#4a413c`, lamp-glow highlight → a lightened ink tone), instead of a flat fill — this preserves the original photo's depth/shading/detail (desk edge, chair silhouette, lamp glow are all still visible) while recoloring it from the old black/amber studio grade into the new site palette. The person (face, hair, skin tone, sweater, watch, hands) is byte-identical to the source in that region — verified via close crops at the hairline, wrist/desk edge, and shoulder/chair boundary, all clean with no halo.
- [x] Swap display + body typography to Satoshi (headings) and Clash Display (body text) — both are Fontshare-exclusive fonts, confirmed absent from this Next.js install's actual Google Fonts catalog (1,942 fonts, checked directly, not assumed) alongside Fraunces/Inter's replacement, so self-hosted both via `next/font/local` rather than a runtime CDN `<link>`, keeping the zero-CLS/preloaded behavior the site already had. Fetched real `.woff2` files directly from Fontshare's own CDN (Satoshi: 400/500/700/900; Clash Display: 400/500/600/700 — Clash Display's four weights map exactly onto Tailwind's `font-normal/medium/semibold/bold`, so no synthesized/faux-bold anywhere in body copy).
- [x] Retuned `.text-display-1/2/3` and `.text-mega-number` off Fraunces' variable-font in-between weights (600/580/520) onto Satoshi's actual static weights (900/700/500) — using a weight Satoshi doesn't have would force browser font-synthesis (fake bold), which looks soft/blurry compared to a real weight.
- [x] Fixed one leftover `font-semibold` (600) on the decorative giant project-number digit in `project-visual.tsx` — Satoshi has no 600 weight at all (its real weights are 300/400/500/700/900); moved it to `font-bold` (700, real) instead of leaving it to synthesize.
- [x] Fixed the hero portrait's left-edge blend into the page background — the previous approach painted a flat `ink`-colored gradient on top of the photo, which matched *color* but not the page's decorative grid/glow texture (`SpatialBackground`, a fixed full-viewport layer sitting behind all page content), so the photo's opaque rectangle still read as a hard seam against the textured flat panel next to it (confirmed with pixel sampling: the grid lines simply stopped dead at the image's left edge). Replaced the painted-gradient overlay with a `mask-image` (CSS alpha mask, `lg:`-only, matching the original's desktop-only scoping) directly on the image container — the photo's own left edge now fades to true transparency, letting the real fixed background layer show through underneath instead of an approximation of it, so the grid/glow pattern now continues unbroken through the transition. Verified at 1024–1920px: no visible seam at any width; mobile's bordered photo card (a different, intentionally-discrete layout) is untouched.
- [x] Full QA: `tsc --noEmit`, lint, and production build all clean; responsive sweep at 1920/1440/1280/1024/768/430/390/375 — zero overflow, zero console errors at every width. Playwright reinstalled temporarily for screenshot verification, removed afterward.

## Visual Design System Update

- [x] Inspect existing color system — found the full token set in `globals.css`'s `@theme inline` block, consumed everywhere via Tailwind utility classes (`bg-ink`, `text-accent`, etc.) rather than scattered hex, which made this a centralized, low-risk swap for 90% of usages
- [x] Replace color tokens — new palette mapped onto the *existing* token names (adapting values, not architecture, per the brief): `--color-ink: #4a413c`, `--color-paper: #ebefee`, `--color-accent: #bb6c43`, `--color-accent-2: #c8906d`, `--color-mute: #ccb499`, plus two new *computed* variants explained below
- [x] Remove outdated colors — every hardcoded old hex (`#ff5a1f`, `#050505`, `#f5f5f2`, etc.) found and replaced across favicons, OG image, manifest, 3D scene, and CSS gradients; final search confirms zero remaining
- [x] Update typography system — Fraunces (serif, editorial, huge optical-size range) replaces Bricolage Grotesque as the display font; Inter (body) and JetBrains Mono (eyebrows/metadata) unchanged
- [x] Update font loading — swapped the `next/font/google` import, one variable font file (no explicit weights requested, matching how the site already loaded Bricolage), zero new loading mechanism
- [x] Update hero typography — hero image, composition, and copy untouched; only the color/font tokens it already referenced changed underneath it
- [x] Update navigation — header monogram, nav links, and both "Say hello" triggers re-themed
- [x] Update project sections — eyebrows, tags, links, glass panel shadow, and the decorative visual-panel grid all re-themed; the dark/light alternating section pattern itself (an existing layout decision) was preserved, not touched
- [x] Update buttons — see the accent-contrast note below; every CTA re-themed
- [x] Update SAY HELLO contact interface — modal chrome, inputs, focus states, submit button, error/success colors all re-themed; zero functional changes
- [x] Update 3D colors — `abstract-geometry.tsx`'s accent/line colors updated, and the previously-unused secondary accent (`#c8906d`) now actually appears on one of the three orbiting satellites, plus in the WebGL-unavailable static-fallback gradient
- [x] Update borders/dividers — `--color-line`/`--color-line-strong`/`--color-cream-line` rebuilt from the new palette (warm tan/dark-brown based) instead of the old pure white/black-based rgba
- [x] Check accessibility contrast — see "Contrast work" below; this was the largest part of the pass
- [x] Test responsive typography — 1920/1440/1280/1024/768/430/390/375, zero overflow, zero console errors
- [x] Run visual QA — real Playwright screenshots of every section, both project-card themes, the contact modal, and mobile, reviewed directly
- [x] Final polish — see remaining notes below

### Contrast work — the part that took real engineering, not just copy-paste

The requested palette is inherently lower-contrast than the old one: the old dark background was near-black (`#050505`); the new one (`#4a413c`) is a mid-tone warm brown, so the same "accent-colored text on dark background" pattern used for nearly every eyebrow label site-wide dropped from a very safe ratio to **2.53:1** — well under the 4.5:1 AA minimum. The brief anticipated this exactly ("if a color combination has insufficient contrast, adjust usage through... a suitable tonal variation while staying faithful to the new palette"), so instead of shipping illegible labels or picking colors by eye, I computed real fixes:

- **`--color-accent-light: #d6a68e`** — the accent hue lightened (same hue/saturation, higher lightness) until it cleared 4.5:1 against the new dark background (verified: 4.59:1). This is what every eyebrow label, nav hover, footer link, and inline text link on a dark section now uses instead of literal `text-accent` — about 25 individual usages across every component, found via systematic grep and fixed one by one, not a blanket search-replace (borders, decorative dots, and the design-system demo swatches intentionally kept the literal accent color, since those aren't text a visitor needs to read).
- **`--color-accent-deep: #9d5b38`** — the accent hue darkened until it cleared 4.5:1 against the light `#ebefee` project-card surface (verified: 4.54:1). This replaces the old `accent-deep` token's exact same job (it already existed for this reason, from the original orange palette) — no new architecture, just a recomputed value.
- **Primary CTA buttons** (hero "View work", contact form "Send message", the skip-to-content link): the brief's literal spec (`bg: #BB6C43`, `text: #EBEFEE`) only reaches 3.39:1 — below AA for normal text. Rather than silently ship that or unilaterally ignore the requested background color, I used `accent-deep` as the button *background* (a tonal variation of the same accent, not a different color) with `paper` text on top — 4.54:1, AA-compliant — and moved the hover state to literal `accent` (lighter, genuinely "toward `#c8906d`" as the brief's hover guidance asks, even though it doesn't land exactly on the secondary accent, since that specific combination measured only 2.36:1).
- **Focus rings**: the sitewide `:focus-visible` outline needed a color that works on both the dark and light surfaces, and no single accent tone does. It now defaults to `accent-light` (correct for ~90% of the site) with a `.on-light` scoping class applied to light-themed project cards overriding it to `accent-deep`.
- Verified all of this isn't just theoretical: pulled real computed styles back out of the rendered DOM (`getComputedStyle` + actual luminance math on live pages, not just my own hex inputs) and confirmed the numbers match exactly — 4.59:1, 7.67:1, 8.57:1 as computed.

### Typography direction — no reference image actually arrived, and "Quick Kiss" isn't a real font

Two things worth flagging directly: the brief repeatedly says "the attached visual reference," but no image came through with this message — I want you to know that rather than have it look like I ignored it. And I checked "Quick Kiss" against this exact Next.js install's full Google Fonts catalog (1,942 fonts) — it doesn't exist; nothing even starts with "Quick" except "Quicksand," which isn't a plausible match. Per the brief's own fallback instructions for both scenarios, I chose **Fraunces**: a real, well-established editorial serif with a huge optical-size axis (9–144pt) built for exactly this — full-weight-range warmth at hero scale, clean and legible at body-adjacent sizes, and a design pedigree that shows up constantly in premium portfolio/editorial work. Used it as the *one* display font for H1/H2/H3 (`text-display-1/2/3`), which also satisfies the separate "Quick Kiss for hero + selected headings, clean sans for everything else" instruction without introducing a fourth typeface — Inter still handles body/nav/buttons/forms, JetBrains Mono still handles eyebrows/metadata. If you can share the actual reference image, I'll compare and adjust.

### Known, pre-existing note (not from this pass)

Not something this pass touched or needs to fix, but worth being aware of if you're evaluating the ESC-to-close behavior on the contact modal again: there's a documented, unrelated main-thread contention issue from the persistent WebGL background (see the hero-image build entry below) that can occasionally make ESC feel delayed in this specific dev/test environment. It's environmental, not a regression from this color/type pass.

## SAY HELLO Contact System

- [x] Audit existing SAY HELLO button — was a plain `mailto:` link in both desktop nav and mobile menu; no backend existed at all (confirmed zero API routes/server actions in earlier audits)
- [x] Design contact interface — modal dialog, editorial dark styling, underline-style inputs, no glassmorphism/generic SaaS look
- [x] Add form fields — Name, Email, Subject, Message, optional Company
- [x] Add client-side validation — shared with server via `src/lib/contact-validation.ts` (one function, not duplicated logic)
- [x] Add server-side validation — same shared function, re-run authoritatively in the API route
- [x] Implement email delivery — Resend, from `onboarding@resend.dev` (no domain verification needed) to `identity.email`, visitor's email as Reply-To
- [x] Configure environment variables — `RESEND_API_KEY` added to `.env.example` as a placeholder only
- [x] Add rate limiting — in-memory, 3 requests / 10 min / IP, applied before validation so it also blocks invalid-payload floods
- [x] Add spam protection — honeypot field (`website`), invisible to real visitors, silently accepted-but-dropped if filled
- [x] Add loading state — "Sending…" with a spinner, submit button disabled, duplicate submits blocked
- [x] Add success state — "Message sent." + confirmation copy + "Send another message"
- [x] Add error state — generic "Something went wrong" message, no internals ever exposed (verified via curl against a real 500)
- [x] Add accessibility — Radix Dialog (focus trap, ESC, focus restoration, ARIA wiring) rather than hand-rolled, since getting all of that right from scratch is exactly where subtle a11y bugs creep in
- [x] Add mobile behavior — modal becomes a scrollable card with a fixed (non-scrolling) close button; body scroll locked while open
- [x] Test email delivery — full request/response flow verified end-to-end; actual delivery to your inbox could not be verified in this session (no real API key available here) — see Known Issues
- [x] Test responsive behavior — 1920/1440/1024/768/430/390/375, all clean, zero overflow, zero console errors
- [x] Final QA — see below

### Real bugs found and fixed during QA (not just polish)

Two genuine, reproducible bugs were caught and fixed before calling this done — both were the kind that pass a casual glance-test but break on real interaction patterns:

1. **Stale validation state.** The first implementation stored field errors in their own `useState` and manually kept it in sync from `onChange`/`onBlur` handlers reading `form` via closure. Under a specific but very real sequence (submit empty → then fill a field that was already marked "touched"), the error could fail to clear even though the field now held valid input — confirmed by direct DOM inspection, not guesswork. Fixed by making `errors` a value *derived fresh every render* from `form` via `useMemo`, so there's no separate state to fall out of sync in the first place — the class of bug is now structurally impossible, not just patched at this one call site.
2. **Layout shift breaking the submit click.** Clicking "Send message" immediately after finishing the last field (the completely ordinary way to use this form) sometimes did nothing at all — no error, no loading state, nothing. Root cause, confirmed via native (non-React) event listeners and `elementFromPoint`: blurring a field synchronously inserted new error text above the button, shifting it down mid-click, so the pointer's mouseup landed on empty space instead of the button. Fixed by giving every field's error slot a fixed `min-h` regardless of whether an error is showing, so the layout never shifts and the button never moves under the pointer.
3. **Backdrop click not dismissing.** Found the same way — `Dialog.Content`'s own positioning wrapper was a full-viewport flex box, so "empty" backdrop space was structurally *inside* Content's DOM subtree, and Radix correctly treats an inside click as inside (i.e., never dismisses). Fixed by separating the full-viewport centering layer (a plain `pointer-events-none` div) from `Dialog.Content` (now just the visible card, `pointer-events-auto`), so backdrop clicks pass through to the Overlay the way Radix expects.

### A known, pre-existing environmental issue re-surfaced during QA

While stress-testing ESC-to-close, it failed intermittently (~1 in 5) in this session's headless test browser. Isolated it precisely: 8/8 reliable with the persistent WebGL background disabled (`prefers-reduced-motion`), consistently flaky with it enabled. This is the exact same software-rendering/no-GPU main-thread contention documented in the build-7 hero image entry below — not a defect in the dialog code, which uses Radix's own well-tested ESC handling unmodified. Real visitors on real (GPU-accelerated) hardware shouldn't hit this; flagging it here rather than either ignoring it or "fixing" code that isn't actually broken.

### Contact system — what's left (needs you, specifically)

- **`RESEND_API_KEY` is not set anywhere** — I have no way to create a Resend account or obtain a real key on your behalf. Sign up free at resend.com with `m.zeeshan.masood0151@gmail.com`, grab an API key from resend.com/api-keys, add it to `.env.local` for local testing and to Vercel's Environment Variables for production. Until then, the form fails gracefully (friendly error, no crash, no leaked internals) rather than pretending to work.
- **Sender address is Resend's shared `onboarding@resend.dev`** — this works with zero setup but can only deliver to the email you signed up to Resend with. Once you have a real domain (see the existing `NEXT_PUBLIC_SITE_URL` note below) and verify it with Resend, update the `from` address in `src/app/api/contact/route.ts` for fully production-grade sending.
- **Rate limiting is in-memory, per serverless instance** — appropriate for a portfolio contact form, but won't coordinate across concurrent Vercel instances/regions or survive a cold start. Documented directly in `src/lib/rate-limit.ts`.

### Hero image integration — what changed and one real bug found

Used the text-free 1920×1080-equivalent (actual file: 1672×941, same 16:9) portrait you provided — identified it among 3 files in your Downloads folder by matching pixel content against what was pasted in chat, since Claude Code doesn't get a direct file path for pasted images. The other two files there (`01_46_48 PM.png`, `01_48_35 PM.png`) are ChatGPT mockup drafts with baked-in UI text/stats — correctly not used, per your own instruction that the image must stay text-free.

- Converted the source PNG (1.5MB) to an optimized JPEG (`src/assets/hero-portrait.jpg`, 104KB, quality 90 + mozjpeg) via `sharp`, then static-imported it into `hero.tsx` through `next/image` so width/height/blur-data are inferred automatically.
- **Desktop (`lg:` and up)**: portrait sits `absolute inset-y-0 right-0`, `object-cover`, using its own negative space so the site's existing 3D wireframe background still reads on the left where the copy sits. Its left edge feathers into the ink background via a gradient overlay (the same blending technique already used for the light project cards), rather than a hard rectangular cutoff.
- **Mobile/tablet (below `lg`)**: portrait becomes an in-flow rounded card above the copy — guarantees the face is never covered by text at any width, rather than trying to overlay text on a cropped mobile background.
- Added one restrained "Layer 4" technical detail per the brief: real city-level coordinates for Lahore in the corner of the image, in the existing mono/eyebrow style. No street address or other personal location data — consistent with the privacy stance already documented in `content.ts`.
- `next.config.ts`: added `images.qualities: [75, 85]` (Next 16 requires an explicit allowlist for non-default quality values) to allow `quality={85}` on this LCP image.
- Used `preload` (not `priority` — deprecated in Next 16 in favor of `preload`, confirmed via the bundled docs) since this is the hero's LCP element.

**Real bug found and fixed, not just a design choice**: initially shipped with `placeholder="blur"`. QA at unusual-but-real viewport heights (e.g. a maximized browser on a 1440×1400+ display) showed the hero's name and CTA entrance animation getting stuck permanently at its hidden state — reproducible, not a flake (confirmed via direct DOM/style inspection across repeated runs). Bisected it methodically: ruled out the 3D background (disabled WebGL entirely, bug persisted), ruled out the general layout structure (swapped the image for a plain div, bug vanished), then isolated it to `placeholder="blur"` specifically — `fill` alone was fine. Root cause: the blur placeholder is a CSS `filter: blur()` over the placeholder image, and its cost scales with the rendered pixel area; over a very tall `fill` container (this image's height is pinned to the full section height) that filter is expensive enough to stall the main thread, which also stalls the entrance animation since both compete for the same thread. Fixed by dropping `placeholder="blur"` — with `preload` already forcing eager load, the real image arrives fast enough that the blur-up nicety wasn't buying much anyway. Reverified clean across 10 width/height combinations afterward, including the exact case that broke.

QA: `tsc`, lint, and full production build all clean. Reinstalled Playwright temporarily, screenshotted the hero at every required breakpoint (1920/1440/1280/1024/768/430/390/375) plus targeted stress-tests at unusual heights, confirmed zero console errors, zero overflow, correct face visibility at every size, and correct `/_next/image` optimization pipeline (verified the actual `srcset`/`sizes` output and a direct `200` from the optimized-image endpoint). Removed Playwright afterward.

### CV integration — decisions you may want to revisit

The uploaded CV describes an Electrical Engineering undergrad (UET Lahore) with C/Python/Arduino coursework and two academic hardware projects — it does not mention the three shipped web projects already on this site (Cinefest, Vibe-Management, Website Excorcism) at all. Per the brief's own conflict rule ("keep the safer verified information, document the issue"), I treated this as **additive, not contradictory**: the CV simply covers a different slice of your life (academics) than the portfolio (shipped software), so I kept the existing "Software Engineer · Full-Stack · UI/UX" positioning and the three projects exactly as they were, and layered the CV content in as new, clearly-scoped sections. Judgment calls worth knowing about:

- **New "04 — Education" section** (`src/components/education.tsx`) between Journey and Stack: degree timeline (B.Sc. Electrical Engineering, in progress; F.Sc.; Matriculation), the CM Laptop Scheme merit note, your 3 Coursera certifications, and your 2 academic hardware projects (solar night lights, DC motor lifting system) — shown as academic record, not as "Selected work" cards, since neither has a live URL/repo and they're a different caliber than the shipped products.
- **About section** now has one added paragraph naming the EE degree and framing the self-taught software work as built *alongside* it, not instead of it — this is new, real information that wasn't on the site before.
- **Privacy**: your CV's home address (81-A, Tipu Block, New Garden Town, Lahore) and phone number were intentionally left off the public site — I only used city-level location (e.g. "Kala Shah Kaku, Pakistan") inside Education entries. Say the word if you actually want a phone number or general "based in Lahore" line added.
- **Skipped**: the CV's generic "public speaking / event organizing" line — too vague/unspecific (no named event or organization) to present as a concrete achievement without embellishing it.
- **Not added to the Stack section** (`stack-section.tsx`): C, C++, Arduino, circuit prototyping. That section's own copy claims "everything here has shipped in at least one of the projects above" — none of the three showcased products use those, so adding them there would make that section's claim false. They're represented instead in Education/About where they belong.
- **JSON-LD** (`layout.tsx`): added `alumniOf` (UET Lahore) and `hasCredential` (the 3 certifications) to the `Person` schema, and expanded `knowsAbout` with Electrical Engineering / C / C++ / Python.

If you'd rather the EE background lead the positioning (e.g., a dual "Electrical Engineering Student · Full-Stack Developer" headline instead of the current software-first framing), tell me and I'll adjust the Hero/meta copy — I deliberately didn't change that without checking, since it reframes the whole site's identity.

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

### 2026-08-22 (build 10 — cinematic animation upgrade + content/layout reorganization)

Motion system:

- Audited the existing animation architecture first (framer-motion only, no GSAP/Lenis; one shared `Reveal` component; hero portrait had zero entrance animation; no masked-image-reveal or parallax anywhere) before writing anything, per the brief's own explicit instruction.
- Added `src/lib/motion.ts` (`EASE_PREMIUM`, `DURATION`, `STAGGER`, `PARALLAX` tokens) and migrated `reveal.tsx`/`hero.tsx`/`contact-modal.tsx` off scattered magic numbers.
- Extracted Hero's existing per-word line-mask logic into `src/components/text-reveal.tsx` (`TextReveal`), reused for project titles — word/line granularity only, never letter-by-letter, per the brief.
- Built `src/components/masked-image-reveal.tsx` (`MaskedImageReveal`) — clip-path inset + scale + opacity entrance — applied to the hero portrait (previously unanimated) and every project visual.
- Built `src/hooks/use-parallax.ts` (`useScroll`/`useTransform`, previously unused anywhere in the codebase) — subtle scroll parallax on the hero portrait (30px) and project visuals (15px), scaled down on mobile, zeroed under reduced motion.
- Added restrained hover feedback to `project-visual.tsx` (scale 1.03 + overlay wash) — previously the only hover feedback was the custom cursor's own label swap.
- Choreographed `project-case.tsx`'s reveal order (image → number/eyebrow → title → description → metadata → CTA) via incremental `STAGGER`-derived delays.
- Added a load-in fade to `header.tsx` (previously instant, no entrance) and an internal heading→fields→CTA stagger inside `contact-modal.tsx`.
- Fixed a real, pre-existing technical quirk in `three/abstract-geometry.tsx`: the core wireframe's pointer/scroll-follow easing used a flat `lerp(..., 0.05)` per frame, which is framerate-dependent (snappier at high refresh rates) — replaced with delta-scaled `THREE.MathUtils.damp`. No structural 3D changes.

Content/layout reorganization:

- Removed F.Sc. Pre-Engineering and Matriculation from `content.ts`'s `education` array per explicit instruction — only the in-progress B.Sc. Electrical Engineering entry remains. Verified `layout.tsx`'s JSON-LD `alumniOf` (reads `education[0]`) is unaffected, since that entry wasn't touched.
- Deleted `uiux-section.tsx` entirely (the closest match to a "Design System" section — unlinked from nav, generic demo tiles, its own heading literally read "the design system, showing its own work") and removed its usage from `page.tsx`; renumbered the eyebrow labels that followed it.
- Trimmed `github-section.tsx`'s repo list from 4 to 1 (removed the 3 that duplicated projects already shown in Work) and added a "View more on GitHub" CTA.
- Trimmed `about.tsx`'s EE-degree paragraph from a full repeated narrative down to a one-line pointer, now that Education is the single authoritative source.
- Restructured `footer.tsx`: email listed first and prominent, GitHub + LinkedIn as bordered buttons directly below (reusing real, already-existing URLs from `content.ts` — no invented links).
- Added real brand logos via the `simple-icons` package (`src/lib/tool-icons.ts` + `src/components/tool-icon.tsx`, `fill: currentColor` so they inherit the site's palette rather than raw brand colors) to `stack-section.tsx` (Tools) and `education.tsx`'s certifications (folded "Evidence" into Certifications per your decision, rather than inventing an empty new section).
- Enlarged certification typography in `education.tsx` (`.text-display-3` for the cert name, was plain body text) and shrank `project-visual.tsx`'s giant watermark project number into a small "number + status" row, freeing visual weight for the title — both per the brief's own stated hierarchy.
- Built `src/components/project-cover-art.tsx` — abstract, code-drawn, palette-consistent cover art per project (seat-map motif / kanban-lane motif / audit-checklist motif), since no real project screenshots exist anywhere in the repo and none should be fabricated as fake screenshots (your own decision from the clarifying questions asked before implementation).

QA — two real bugs found and fixed, not just polish (full details under "Real bug found and fixed during QA" above the Known Issues section):

- A two-stage reduced-motion hydration bug, caught only by testing with `prefers-reduced-motion: reduce` actually emulated in a real browser (not just visual screenshots) — first a structural hydration mismatch (content flashing/duplicating), then, after that fix, a worse regression where the entire hero silently rendered invisible and stuck. Root-caused by comparing against the one pre-existing component that never showed the bug (`ContactModal`'s overlay) and matching its pattern (always a real animation target, zero out only the transition duration) across `Reveal`, `TextReveal`, `MaskedImageReveal`, `Hero`, and `Header`.
- `npm run build`, `npm run lint`, `npx tsc --noEmit` all clean. Reinstalled Playwright temporarily (matching this project's established QA pattern from prior builds): screenshotted every section at 1920/1440/1024/768/390, a dedicated project-card hover state, the contact modal, and a full `prefers-reduced-motion: reduce` sweep — zero console/page errors, zero overflow, confirmed real content (not a guess) at every breakpoint. Removed Playwright afterward.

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

### 2026-08-20 (build 9 — visual design system: new color palette + Fraunces typography)

- Inspected the existing token architecture (`globals.css` `@theme inline`) and confirmed the whole site consumes color via Tailwind utility classes, not scattered hex — meaning most of this update was a values-only swap in one file, not a component-by-component rewrite.
- Replaced every color token with the requested palette, computed two new AA-safe tonal variants (`accent-light` for text on the dark surface, `accent-deep` recomputed for text/button-fills on the light surface) after finding the literal accent color fails contrast against the new, lighter mid-tone dark background — documented in full above.
- Swapped Bricolage Grotesque for Fraunces (a real Google Font, verified against this Next.js install's actual font catalog) as the single display/heading font, since "Quick Kiss" isn't a real font and no reference image was attached to compare against; tuned letter-spacing/line-height for the serif's different proportions.
- Went through all ~16 components using color tokens individually — not a blanket find-replace — deciding per-usage whether literal accent (borders, decorative dots, demo swatches) or the new AA-safe variant (readable text, focus rings, button fills) was correct.
- Fixed every hardcoded hex outside the token system: favicons, OG image, manifest theme colors, the 3D scene's material colors, the WebGL-fallback CSS gradient, and several inline rgba() values in the hero vignette and project-visual grid pattern.
- Gave the previously-unused secondary accent (`#c8906d`) an actual home — one of the 3D scene's three orbiting satellites, the WebGL-fallback glow, and the design-system demo swatches — since the brief asked for it in multiple sections and it wasn't appearing anywhere in the live UI before.
- QA: `tsc`, lint, and full production build clean. Reinstalled Playwright temporarily: full-page and per-section screenshots reviewed directly (not just pass/fail assertions), a dedicated script that pulled real computed styles + luminance math out of the live DOM to confirm rendered contrast matches what was calculated, and the full 8-breakpoint responsive sweep (1920 → 375) with zero overflow and zero console errors. Removed Playwright afterward.
- Global search confirmed zero remaining traces of the old palette (`#ff5a1f`, `#050505`, `#f5f5f2`, etc.) or the old font name anywhere in `src/`.

### 2026-08-20 (build 8 — SAY HELLO contact system)

- Inspected the existing header, package.json, and codebase — confirmed there was no email/backend infrastructure at all to reuse (zero API routes, zero server actions), so the whole system was built from scratch rather than adapted from something existing.
- Added `resend` (email delivery) and `@radix-ui/react-dialog` (accessible dialog primitive — focus trap, ESC, focus restoration, ARIA wiring, all handled correctly by a well-tested library rather than hand-rolled) as new dependencies. No other new infrastructure.
- Built `src/lib/contact-validation.ts` — one validation function shared by both the client form and the server route, so they can never drift out of sync.
- Built `src/lib/rate-limit.ts` — in-memory, 3 requests/10 min/IP, with its serverless limitations documented inline.
- Built `src/app/api/contact/route.ts` — validates, rate-limits, honeypot-checks, escapes all user input before it goes into the HTML email body, sends via Resend with the visitor's email as Reply-To, never leaks internals in error responses (verified via curl against real error paths: missing fields, invalid email, honeypot-filled, oversized payload, rate-limit-exceeded, and a genuine 500 from the email provider).
- Built `src/components/contact-modal.tsx` — the full modal UI: editorial styling matching the existing design tokens, loading/success/error states, inline field validation, honeypot, focus management.
- Wired it into `src/components/header.tsx` — the desktop "Say hello" link became a real button (same position/typography/style) that opens the modal; the mobile menu's email link now does the same instead of a bare `mailto:`.
- Found and fixed two real bugs during QA (stale validation state; a layout-shift bug that could silently swallow a legitimate submit click) — both detailed above under "Real bugs found and fixed." Re-verified clean after each fix via isolated, repeated Playwright tests, not just a single pass.
- QA: `tsc`, lint, and full production build all clean (`/api/contact` correctly built as a dynamic route, everything else stayed static). Reinstalled Playwright temporarily for the full interaction test matrix — dialog open/close (button, ESC, backdrop, inside-click-does-not-close), focus management, validation errors, loading/success/error states, honeypot invisibility, and all 7 required breakpoints (1920 → 375) with zero console errors and zero overflow. Removed Playwright afterward.
- Updated `.env.example` with `RESEND_API_KEY` as a placeholder only — no real secret committed anywhere.

### 2026-08-20 (build 7 — hero image integration)

- Located the pasted hero image among 3 candidates in Downloads by matching pixel content (Claude Code doesn't receive a file path for images pasted directly into chat); confirmed the other two were ChatGPT mockup drafts with baked-in text and correctly excluded them.
- Converted the source to an optimized JPEG via `sharp` (1.5MB → 104KB, no visible quality loss) and static-imported it into `hero.tsx` via `next/image`.
- Rebuilt the Hero layout: desktop shows the portrait absolutely positioned on the right with a feathered left edge blending into the existing dark/3D background; mobile shows it as an in-flow rounded card above the copy so the face is never covered by text. Copy, CTAs, and the name-reveal animation are unchanged.
- Added `images.qualities: [75, 85]` to `next.config.ts` (required by Next 16 to allow non-default image quality); used `preload` (not the deprecated `priority`) since this is the LCP element.
- Found and fixed a real bug: `placeholder="blur"` on the full-height `fill` image caused the CSS blur filter to stall the main thread hard enough to permanently freeze the hero's entrance animation at certain (tall) viewport heights. Bisected to confirm it wasn't the 3D background or general layout, isolated it to the blur placeholder specifically, removed it, reverified clean across 10 width/height combinations including the one that broke.
- QA: `tsc`, lint, full production build clean. Playwright screenshots at all 8 required breakpoints plus stress-test heights, zero console errors, zero overflow, verified the `/_next/image` responsive pipeline directly via curl. Playwright removed afterward.

### 2026-08-20 (build 6 — CV integration)

- Read the uploaded CV in full; cross-referenced every fact against the existing `src/lib/content.ts`, the current section components, and `TODO.md` before writing anything.
- Extracted verified, CV-only facts not previously on the site: B.Sc. Electrical Engineering (UET Lahore, 2024–2028, in progress), F.Sc. Pre-Engineering (Punjab Group of Colleges, 2022–2024), Matriculation (St. Joseph's High School, 2020–2022), the CM Laptop Scheme merit note, 3 Coursera certifications, and 2 academic hardware projects (solar-powered night lights, DC motor weight-lifting system).
- Added `education`, `certifications`, and `academicProjects` arrays to `src/lib/content.ts` with a note documenting that the CV's home address and phone number are deliberately excluded from public content.
- Built a new `src/components/education.tsx` section (reusing the existing Journey/Stack visual vocabulary — divide-y timeline, eyebrow labels, no skill bars or percentage ratings) and wired it into `page.tsx` between Journey and Stack as section "04", renumbering Stack/UI-UX/GitHub/Contact to 05–08.
- Enriched `about.tsx` with one added paragraph naming the EE degree and positioning self-taught software as built alongside it, not instead of it — real new information, not a rewrite of the existing full-stack narrative.
- Expanded `layout.tsx` JSON-LD: added `alumniOf` (derived from `education[0]`, not hardcoded) and `hasCredential` (mapped from `certifications`) to the `Person` schema; extended `knowsAbout` with Electrical Engineering / C / C++ / Python; added "Electrical Engineering" and "UET Lahore" to meta keywords.
- Deliberately did **not** touch: the three shipped projects, the Stack section's tool list (its own copy claims everything there shipped in a showcased project — none of the CV's hardware/EE skills qualify), the Hero/primary positioning, or GitHub/LinkedIn/email.
- QA: `tsc --noEmit` clean, `npm run lint` clean, `npm run build` clean (fully static, same 9 routes as before). Reinstalled Playwright temporarily, screenshotted the new Education section and the updated About section at 1440/1024/768/390/375, confirmed zero horizontal overflow, zero console errors, and correct content at every breakpoint (one false-positive in my own test script, caused by the `text-eyebrow` class's CSS `text-transform: uppercase` changing what `innerText()` returns — not a real bug). Removed Playwright afterward.
- Ran a final global search for old-identity terms plus the CV's address/phone — zero hits in `src/`.

---

## Known Issues

- No reference image was actually attached to the visual-design-system request, and "Quick Kiss" is not a real/available font (checked against this project's full Google Fonts catalog). Used Fraunces as a well-reasoned editorial-serif substitute per the brief's own fallback instructions — if you can share the real reference image, I'll compare and adjust the typography to match more closely.
- `RESEND_API_KEY` is not set anywhere — the contact form is fully built and tested end-to-end except for actual email delivery, which needs your own Resend account/key (I can't create one for you). Until it's set, submissions fail with a friendly error instead of crashing.
- The contact form's sender is Resend's shared `onboarding@resend.dev` address, which can only deliver to the email you sign up to Resend with — fine for now since that's your own inbox, but worth switching to a verified domain address once you have one.
- Rate limiting on `/api/contact` is in-memory per serverless instance — real protection against a casual flood, but not distributed across concurrent instances/regions. Documented in `src/lib/rate-limit.ts`.
- `NEXT_PUBLIC_SITE_URL` still falls back to a placeholder domain (`https://muhammadzeeshan.vercel.app`) until set on deploy.
- No moodboard or real project screenshots have been supplied at any point; `ProjectVisual` still uses original typographic/graphic panels rather than fabricated screenshots.
- The `/ui-ux-pro-max` skill has not been available in any build session.

## Next Steps

1. Sign up for Resend (free) and add `RESEND_API_KEY` locally and on Vercel, then send yourself a real test message through the "Say hello" form.
2. Deploy and set `NEXT_PUBLIC_SITE_URL` to the real production domain.
3. If real project screenshots become available, wire them into `src/components/project-visual.tsx`.
4. Optional: submit the sitemap to Google Search Console / Bing Webmaster Tools once the real domain is live.
