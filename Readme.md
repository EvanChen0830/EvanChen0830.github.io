# Evan Chen — Research Projects & Technical Blog

Personal academic website built with [Astro 5](https://astro.build), MDX, and build-time KaTeX math rendering. Focused on **Diffusion & Deep Generative Models** and **Multi-Player CFR & Mean Field Games**.

## Content Architecture

The site separates writing into two distinct collections:

1. **Research Projects** (`src/content/projects/*.{md,mdx}` → `/projects/<slug>/`)
   - Academic Project Page layout (`ProjectLayout.astro`): centered title/authors/venue header, action links (`Paper`, `Code`, `Slides`, `Demo`), full-width teaser visual (`diagram` inline SVG or `image`), formal `Abstract`, `Key Contributions`, and full write-up with sticky TOC.
   - Any project with `highlight: true` automatically appears in the `nturll.xyz/about`-style **Research Highlights** showcase on `/` and `/about/`.
   - Supported tracks: `track: "diffusion"` or `track: "cfr-mfg"`.
   - `page: "showcase"` uses `ShowcaseLayout.astro` instead: one column of text and large films. Put `<Film name="NAME" label="..." />` in the MDX; it plays `public/films/NAME.mp4` (phones: `NAME-small.mp4`, poster: `NAME.webp`).

2. **Blog** (`src/content/blog/*.{md,mdx}` → `/blog/<slug>/`)
   - Editorial long-form reading layout (`ArticleLayout.astro`) for derivations, paper notes, and tutorials.
   - Supported tracks: `track: "diffusion"`, `track: "cfr-mfg"`, or `track: "notes"`.

## Local Development

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # TypeScript & Astro type checks
npm run build     # Production build into ./dist
```

## Example Front Matter

### New Research Project (`src/content/projects/my-project.mdx`)

```yaml
---
title: "My Research Project"
subtitle: "Concise subtitle"
description: "One-sentence TL;DR shown in Research Highlights and meta tags."
abstract: "Full academic abstract shown in the Project Page and collapsible Abstract toggle."
date: 2026-12-22
status: "Active" # Active | Preprint | Published | In Progress | Open-Source
venue: "Research Project"
authors: "Tsung-Yu (Evan) Chen"
track: "cfr-mfg" # diffusion | cfr-mfg
topics: ["Multi-Player CFR", "Mean Field Games"]
highlight: true
diagram: "cfr/teaser.svg" # optional: relative to src/assets/diagrams/
# image: "/images/teaser.webp" # optional: static image under public/
keyResults:
  - "First key result or contribution"
links:
  - { label: "Code", href: "https://github.com/EvanChen0830/...", external: true }
---
```

### New Blog Post (`src/content/blog/my-post.mdx`)

```yaml
---
title: "Understanding Score-Based Diffusion"
description: "Derivation of score matching, reverse-time SDEs, and probability flow ODEs."
date: 2026-12-22
track: "diffusion" # diffusion | cfr-mfg | notes
series: "Diffusion Foundations" # optional
tags: ["diffusion", "score-matching", "sde"]
math: true
---
```

## Deployment

Pushes to `develop` trigger `.github/workflows/deploy.yml`, which builds `./dist` with Node 22 and publishes to GitHub Pages.
