# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm ci            # install (CI uses Node 20)
npm run dev       # dev server at http://localhost:3000
npm run build     # static export to ./out (also runs ESLint)
npm run lint      # next lint
npx tsc --noEmit  # type-check — the build does NOT fail on type errors
```

On Windows, PowerShell's execution policy blocks the `npm`/`npx` scripts: run them from Git Bash. There is no test framework in this project. The checkout lives in a OneDrive folder: if `next dev` crashes with `EINVAL ... readlink .next\...`, delete `.next` and restart.

## Architecture

Personal website built from a "dataviz / data-journalism" Next.js 14 boilerplate (App Router, TypeScript, Tailwind, shadcn/ui, d3). Much of the current page content (`src/app/page.tsx`, `src/data/data.ts`, metadata in `layout.tsx`) is still placeholder text from that boilerplate.

- **Static export only**: `next.config.mjs` sets `output: "export"` (production builds only — `next dev` 14.x otherwise errors on dynamic routes), so no server features (API routes, server actions, dynamic routes without `generateStaticParams`, `next/image` optimization, etc.).
- **basePath on GitHub Pages**: when `GITHUB_ACTIONS` is set, `next.config.mjs` derives `basePath`/`assetPrefix` from `GITHUB_REPOSITORY` (→ `/my_website`). Locally there is no prefix. Use `next/link` and relative-safe asset paths so links work in both. To reproduce the Pages build locally: `GITHUB_ACTIONS=1 GITHUB_REPOSITORY=x/my_website npm run build`. `trailingSlash` is off (pages export as `blog.html`), so internal links must not end with `/`: `/blog/` returns 404 on Pages.
- **`typescript.ignoreBuildErrors: true`**: type errors do not break the build; run `tsc --noEmit` to catch them.
- **Typography is global**: `src/app/globals.css` styles bare `h1`–`h3`, `p`, `ul`, `a`, `blockquote` (shadcn typography look), so article-style pages are written with plain HTML tags rather than Tailwind classes. Theme colors are CSS variables (`--primary`, `--chart-1..5`, light + `.dark`) consumed by `tailwind.config.ts`.
- **UI components**: shadcn/ui in `src/components/ui/` (add more with `npx shadcn-ui@latest add <component>`, config in `components.json`); `cn()` helper in `src/lib/utils.ts`. Import alias `@/*` → `src/*`.
- **Blog**: posts are `src/content/blog/<slug>.mdx` (front matter: `title`, `description`, `date`, optional `cover`/`coverAlt`, and `originalUrl`/`originalSource` for the "first published on…" note — `originalSource` alone renders as plain text, e.g. for a dead site). `src/lib/blog.ts` reads them with gray-matter at build time; `/blog` lists them and `/blog/[slug]` renders them with `next-mdx-remote/rsc` (`generateStaticParams` + `dynamicParams = false`). The MDX component map is in `src/components/blog/mdx-components.tsx`: `## Danger 1 : Titre — sous-titre` headings are split into kicker/title/subtitle and feed the table of contents; `<Figure src="/blog/<slug>/x.jpg" alt caption wide />` (files in `public/blog/<slug>/`; `wide` as for Embed), `<Callout title>`, `<YouTube id title />` (click-to-load, youtube-nocookie) and `<Embed src height wide caption />` (iframe; `wide` breaks out of the text column up to 1100px). Fenced code blocks are styled by its `pre`; there is no remark-gfm, so tables are written as JSX `<table>` with Tailwind classes (Tailwind scans `.mdx`). A new MDX component must be added to that map. Any raw `<img>`/`<iframe>` URL starting with `/` must go through `withBasePath()` (`src/lib/utils.ts`), since `next/image` is not used.
- **Charts**: two kinds. (1) `src/dataviz/<chart>/` holds hand-written SVG React components using d3 only for scales/math (`d3-scale`, `d3-array`), not for DOM manipulation; data lives in `src/data/`. (2) Self-contained interactive pages in `public/dataviz/*.html`, shown in articles via `<Embed>`; such a page can post `{ type: "embed-height", height }` to its parent window and the iframe resizes to fit.

## Deployment

Pushing to `main` triggers `.github/workflows/gh-pages.deploy.yml`: `npm ci` → `npm run build` → adds `.nojekyll` → publishes `out/` to the `gh-pages` branch (JamesIves action). GitHub Pages serves that branch at https://houcem-ds46.github.io/my_website/. The workflow needs `contents: write` permission (and repo Settings → Actions → Workflow permissions set to read/write).
