# Muhammad Zeeshan — Portfolio

A premium, editorial, technically-driven portfolio built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, and React Three Fiber.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` config in `src/app/globals.css`)
- **Motion:** Framer Motion (scroll reveals, magnetic CTA), with full `prefers-reduced-motion` support
- **3D:** React Three Fiber + drei — a lazily-loaded, WebGL-gated abstract geometry background with a static CSS fallback
- **Content:** all copy in `src/lib/content.ts` is sourced from verified, real project/GitHub data — see the file header for sourcing notes

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Environment

- `NEXT_PUBLIC_SITE_URL` — the canonical production URL, used for metadata, sitemap, and Open Graph. Defaults to a placeholder if unset; **set this on deploy**.

## Structure

- `src/app/` — routes, metadata, sitemap/robots, generated icons & OG image
- `src/components/` — page sections and shared UI
- `src/components/three/` — the 3D background (canvas + fallback + hooks-gated mounting)
- `src/lib/content.ts` — all portfolio content (identity, projects, stack, journey)
- `src/lib/site.ts` — site-level constants (URL, name, tagline)
