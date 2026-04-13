# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Hastandart Premium Landing Page

Hebrew RTL informational landing page for hastandart.com — a premium minimalist productivity/workspace brand.

## Important: Next.js Version

This is Next.js 16, which has breaking changes — APIs, conventions, and file structure may differ from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before writing any Next.js-specific code. Heed deprecation notices.

## Dev Commands

```bash
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run start     # Start production server
npm run lint      # ESLint
```

Screenshot workflow (visual QA):
```bash
node screenshot.mjs http://localhost:3000
```

## Brand

- **Language**: Hebrew, RTL — `dir="rtl"` on root `<html>`
- **Primary color**: `#4B3A3A` (dark brown) — used for text, buttons, accents
- **Background**: `#FAF8F5` (warm cream)
- **Accent**: `#C9A882` (warm gold)
- **Font pairing**: Frank Ruhl Libre (serif headings) + Heebo (body, Hebrew-optimized)

## Contact CTAs

- WhatsApp: `https://wa.me/972545212666`
- Email: `mailto:hastandart1@gmail.com`

## Image Assets

Place all images in `public/images/`. Expected files:
- `logo_standart_.png` — navbar + hero
- `תמונת_רקע.jpg` — hero full-bleed background
- `ארגונית.png`, `laptop_case.jpg`, `owala_ורוד_32.png`, `paparlike.jpg`, `type_C_apple_carplay.png` — product images

Products without images use `https://placehold.co/` until real assets are provided.

## Architecture

- `app/layout.tsx` — root layout, `dir="rtl"` + `lang="he"`, Google Fonts (Frank Ruhl Libre + Heebo)
- `app/page.tsx` — assembles all section components
- `app/globals.css` — Tailwind v4 `@theme` with brand tokens, base RTL styles
- `components/` — Navbar, Hero, About, Products, ContactCTA, Footer

## Data & API Layer

- `data/products.json` — product catalog (name, price, description, image path)
- `app/api/get-products/` — GET endpoint serving product data
- `app/api/save-prices/` — POST endpoint for price updates
- `app/admin/` — admin page for managing prices

## Design Rules

- Tailwind v4 is used (`@import "tailwindcss"` in globals.css, `@theme` block for custom tokens)
- Custom brand colors defined in `globals.css @theme` — not in a config file
- Shadows: layered, brown-tinted, low opacity
- No default Tailwind blue/indigo — brand brown `#4B3A3A` is primary
- Every interactive element must have hover + focus-visible + active states
