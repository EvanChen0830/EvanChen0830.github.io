# Evan Chen — Personal Website & Open Research Notebook

Personal portfolio and quantitative research publication built with [Astro](https://astro.build), MDX, and build-time KaTeX math rendering. Deployed automatically to GitHub Pages at [evanchen0830.github.io](https://evanchen0830.github.io/).

## Architecture

- **Framework**: Astro 5 (static output, zero-JS by default, MDX for interactive/diagrammatic guides)
- **Design**: Editorial academic publication aesthetic — warm archival paper light mode & deep charcoal ink dark mode, `Newsreader` display headings, `Inter` body text, `JetBrains Mono` technical metadata, sticky top navigation, `⌘K` instant search modal, and sticky right-rail scroll-spy Table of Contents on long-form guides.
- **Math**: Build-time `remark-math` + `rehype-katex` with self-hosted KaTeX CSS/fonts (zero client math flicker).
- **Diagrams**: Build-time inline SVGs via `<SvgFig />` inheriting light/dark CSS color tokens (`--feat`, `--label`, `--ticker`, `--time`, `--guide`) with click-to-expand lightbox, plus on-demand theme-reactive `<Mermaid />`.
- **Password-Protected Blocks**: Client-side Web Crypto (`PBKDF2` + `AES-256-GCM`) via `<Protected />` and `npm run protect`.

## Requirements

- Node.js ≥ 22

## Local Development

```sh
npm install
npm run dev
```

Visit `http://localhost:4321`.

Other scripts:

```sh
npm run check     # TypeScript & Astro type checks
npm run build     # Production build into ./dist
npm run preview   # Preview built ./dist locally
```

## Directory Layout

- `src/content/quant/<stage>/` — Quant research guides (`universe`, `factor`, `feature-evaluation`, `model`, `alpha-evaluation`), served at `/quant/<stage>/<slug>/`
- `src/content/ml/` — Machine learning notes, served at `/machine-learning/<slug>/`
- `src/assets/diagrams/` — Inline SVG diagrams rendered via `<SvgFig src="..." />`
- `src/data/` — Single sources of truth:
  - `site.ts` — Author profile, navigation, career timeline, research principles
  - `pipeline.ts` — Five-stage quantitative research pipeline metadata
  - `projects.ts` — Portfolio showcase items
  - `research_tree.yaml` — 10-layer, 55-topic MFT Research Map
- `src/components/` — Reusable editorial & MDX components (`SvgFig`, `Callout`, `FigKey`, `Pipeline`, `Mermaid`, `Protected`, `ResearchTree`, `SearchModal`, `TableOfContents`)
- `public/` — Static assets served verbatim (`diffusion-intro-summary.pdf`, `favicon.svg`, `robots.txt`)

## Authoring a New Guide

Create a `.md` (pure Markdown + LaTeX) or `.mdx` (when using `<SvgFig>`, `<Callout>`, `<Pipeline>`, `<Mermaid>`, or `<Protected>`) under `src/content/quant/<stage>/` or `src/content/ml/`:

```mdx
---
title: "My New Guide"
description: "One-sentence summary shown in listings and metadata."
date: 2026-12-22
stage: "model"
tags: ["diffusion", "quant-research"]
math: true
featured: false
draft: false
---

import SvgFig from '../../../components/SvgFig.astro';
import Callout from '../../../components/Callout.astro';
```

## Password-Locking a Section

Encrypt a scratch Markdown file (never commit the plaintext file):

```sh
npm run protect -- "your-strong-password" /tmp/secret.md
```

Paste the printed `<Protected ... />` snippet into your `.mdx` file and import `Protected` from `../../../components/Protected.astro`.

## Deployment

Pushes to the `develop` branch trigger `.github/workflows/deploy.yml`, which installs dependencies with Node 22, runs `npm run build`, and publishes `./dist` to GitHub Pages.
