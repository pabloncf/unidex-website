# UNIDEX Website

Marketing and landing site for **UNIDEX** — a workflow automation agency based in Prague, Czech Republic.

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 6 |
| Routing | Wouter |
| Styling | Tailwind CSS v3 + CSS custom properties |
| UI primitives | Radix UI (accordion) |
| Data fetching | TanStack React Query |
| Toasts | Sonner |
| Language | TypeScript 5 (strict) |
| Fonts | Outfit (display) · Inter Variable (body) |

The backend (tRPC + Express + Drizzle ORM + MySQL) runs separately on the Manus platform. The frontend ships a mock tRPC client (`src/lib/trpc.ts`) so the UI runs fully without a backend — the consultation form simulates a successful submission. Swap the mock for a real `@trpc/client` setup when connecting to the live API.

## Getting Started

```bash
cd Website
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc + vite build
npm run preview  # preview the production build
```

## Project Structure

```
Website/
├── index.html                    # HTML entry — SEO meta, font preloads, skip link
├── src/
│   ├── main.tsx                  # React root, mounts App
│   ├── App.tsx                   # App shell — QueryClient, router, layout
│   ├── index.css                 # Tailwind base/components/utilities
│   ├── styles/
│   │   └── tokens.css            # Design system CSS custom properties
│   ├── pages/
│   │   └── Home.tsx              # Composition of all 10 sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx        # Sticky nav + sitemap trigger
│   │   │   ├── SiteMap.tsx       # Slide-in drawer, focus trap, Escape to close
│   │   │   └── Footer.tsx        # Legal address + nav links
│   │   ├── sections/             # One file per homepage section
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Industries.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── CaseStudies.tsx
│   │   │   ├── ROICalculator.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Reviews.tsx
│   │   │   ├── FAQ.tsx
│   │   │   └── Contact.tsx
│   │   ├── forms/
│   │   │   └── ConsultationForm.tsx
│   │   └── ui/
│   │       ├── accordion.tsx     # Radix accordion wrapper
│   │       └── sonner.tsx        # Toast wrapper
│   ├── data/
│   │   ├── home.ts               # All section copy and structured data
│   │   ├── navigation.ts         # Nav items + site map tree
│   │   └── reviews.ts            # Full 15-company review archive
│   ├── hooks/
│   │   ├── useCookieConsent.ts   # Persisted to localStorage
│   │   └── useROI.ts             # ROI calculator state + memoised result
│   └── lib/
│       ├── trpc.ts               # Mock tRPC client (replace for production)
│       └── utils.ts              # cn() — clsx + tailwind-merge
├── tailwind.config.js
├── vite.config.ts                # @ alias → src/
├── tsconfig.json
└── postcss.config.js
```

## Design System

The design language is a **Framer-inspired dark canvas** (`#030507`) adapted for the UNIDEX brand. See `style-example/example.md` for the full reference.

**Key rules:**
- Single chromatic accent: **UNIDEX green** (`#16e0af` / `--accent`) replaces Framer's accent-blue
- Display font: **Outfit** (geometric sans, GT Walsheim substitute)
- Body font: **Inter Variable** with OpenType features `cv01 cv05 cv09 cv11 ss03 ss07 dlig`
- Letter-spacing scales aggressively negative with size (`--display-xxl-tracking: -0.052em`)
- Surface hierarchy: canvas → surface-1 → surface-2 (no light-mode)
- CSS tokens live in `src/styles/tokens.css`; use them in components via `var(--token-name)`

## Accessibility

- Skip-to-content link in `index.html`
- Site map drawer: focus trap, scroll lock, Escape key, `aria-modal`
- Hero video: pauses on `prefers-reduced-motion`
- `prefers-reduced-motion` global override in `tokens.css`
- All form fields have `<label>` + `id` associations
- All images have `alt` text; decorative layers use `aria-hidden="true"`

## Notes

- The `/reviews` route is not yet implemented; the "See more reviews" link is a placeholder for the future page. The full 15-company review data is ready in `src/data/reviews.ts`.
- Two Radix UI packages (`@radix-ui/react-collapsible`, `@radix-ui/react-tooltip`) are listed in `package.json` but no longer used. Run `npm uninstall @radix-ui/react-collapsible @radix-ui/react-tooltip` to remove them.
- Analytics script in `index.html` reads `VITE_ANALYTICS_ENDPOINT` and `VITE_ANALYTICS_WEBSITE_ID` from env; set these in `.env.local` for production.
