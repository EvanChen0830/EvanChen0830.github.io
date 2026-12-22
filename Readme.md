# Evan Chen — Personal Website & Research Notebook

Personal portfolio and research notebook built with [Astro](https://astro.build), MDX, and build-time KaTeX math rendering. Deployed automatically to GitHub Pages at [evanchen0830.github.io](https://evanchen0830.github.io/).

## Architecture

- **Framework**: Astro 5 (static output, MDX, Sitemap, RSS)
- **Design**: Editorial academic aesthetic — warm archival paper light mode & deep charcoal ink dark mode, `Newsreader` display headings, `Inter` body text, `JetBrains Mono` metadata, top navigation (`Notes` / `Projects` / `About`), `⌘K` instant search modal, and sticky right-rail scroll-spy Table of Contents on articles.
- **Math**: Build-time `remark-math` + `rehype-katex` with self-hosted KaTeX CSS/fonts.
- **Reusable Components**:
  - `<ResearchHighlights />` — `nturll.xyz/about`-style horizontal highlight showcase (left inline SVG or image teaser + right metadata, category filter pills, action buttons, and collapsible Abstract). Automatically hidden while `src/data/highlights.ts` is empty.
  - `<SvgFig />`, `<Callout />`, `<Mermaid />`, `<Protected />` (PBKDF2 + AES-256-GCM Web Crypto password gate).

## Local Development

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # TypeScript & Astro type checks
npm run build     # Production build into ./dist
```

## Where to Add New Content

- **Notes / Articles**: add `.md` or `.mdx` files under `src/content/notes/` (routed at `/notes/<slug>/`).
- **Research Highlights**: add entries to `src/data/highlights.ts` (automatically shown on `/` and `/about/`).
- **Projects**: add entries to `src/data/projects.ts` (shown on `/projects/` and featured ones on `/`).
- **Inline SVG Diagrams**: drop SVGs into `src/assets/diagrams/` and reference via `<SvgFig src="..." />` or `diagram: "..."` in highlights.
- **Profile / Experience**: edit `src/data/site.ts`.

## Deployment

Pushes to `develop` trigger `.github/workflows/deploy.yml`, which builds `./dist` with Node 22 and publishes to GitHub Pages.
