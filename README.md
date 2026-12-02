# Portfolio — Zhalgas Nurdaulet

Personal site of a first-year Big Data Analysis student, in Russian, English and Kazakh.

**Live:** https://nurdaulet-zhalgas.vercel.app · [English](https://nurdaulet-zhalgas.vercel.app/en) · [Қазақша](https://nurdaulet-zhalgas.vercel.app/kk)

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, Lucide icons, deployed on Vercel.

## What is inside

- Statically generated page per language (`/`, `/en`, `/kk`) with `hreflang`, canonical links, sitemap and robots.txt.
- Project showcase with filters and expandable details.
- `Ctrl+K` command palette, usable from the keyboard.
- Mobile section menu, skip link, visible focus and reduced-motion support.
- Open Graph image generated in code.
- One-page PDF resumes generated from a script.

## How it was built

The first version was made with Antigravity. It was then audited and fixed with Claude Code, and the fixes went through a [pull request](https://github.com/NurdauletZhalgas/portfolio/pull/1). The code was written by AI agents; I set the goals, made the decisions and checked the results.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
npm run resume     # rebuild the PDF resumes (needs Chrome or Edge)
```

## Layout

| Path | Contents |
| --- | --- |
| `src/data/` | All site text, per language |
| `src/app/[locale]/` | Layout, metadata and page |
| `src/components/` | Page and command palette |
| `scripts/resume.mjs` | PDF resume generator |
