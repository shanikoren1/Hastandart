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

- **Language**: Hebrew, RTL (`dir="rtl"`, `lang="he"`)
- **Look**: warm sunset tones over a dark night background (`#0C0C11`), orange-to-peach gradient (`#FF7A2F` → `#FFE1BF`), matching shanikoren.com
- **Fonts**: Outfit (headings) + Inter (body), Heebo for Hebrew. Self-hosted in `public/fonts/` — never load them from Google
- **Copy**: one short sentence per section. Never invent testimonials, numbers or clients

## Contact CTAs

- WhatsApp: `https://wa.me/972545212666`
- Email: `mailto:hello@hastandart.com`

## Architecture

- `public/home.html` — the whole landing page (static HTML, inline CSS and JS), served at `/`
- `public/privacy.html`, `terms.html`, `accessibility.html` — legal pages, served at `/privacy`, `/terms`, `/accessibility`
- `next.config.ts` — `beforeFiles` rewrites that map the clean URLs to those files
- `public/llms.txt`, `robots.txt`, `sitemap.xml` — search and AI-engine files; keep the FAQ in `home.html`, its JSON-LD and `llms.txt` in sync
- `app/api/survey/` — POST endpoint for the guide form (forwards to Formspree, records marketing consent)
- `app/layout.tsx` — only wraps Next.js fallbacks such as the 404 page

## Design Rules

- Every clickable thing is a filled shape with a verb and an arrow, with hover, focus-visible and active states
- Motion never blocks reading or a click; with reduced motion the page is complete and still
- Check desktop and phone, no horizontal scroll, and run an accessibility check before shipping
