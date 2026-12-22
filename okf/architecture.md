---
type: Reference
title: "Architecture"
description: "How the banking hub site is built - MDX pipeline, routes, build-time TL;DR, related posts, glossary, TOC, search, SEO, ads and hosting."
tags: [architecture, nextjs, mdx, pagefind, workers]
generated: { by: "omp/gemini-4-carbon", at: "2026-12-22T20:00:00Z" }
---

# Architecture

## Rendering

- Next.js 16 static export with `basePath: '/blog/banking'`. The Worker serves `out/` with `assets.base_path: '/blog/banking'`, so HTML that links `/blog/banking/_next/...` maps to `out/_next/...`.
- `lib/posts.ts` reads every MDX file at build time and validates frontmatter with valibot (`lib/frontmatter.ts`).
- `lib/mdx.ts` compiles each post with `@mdx-js/mdx` and these remark plugins (`lib/remark/plugins.ts`):
  - `remarkGfm` for tables.
  - `remarkMermaid`: ` ```mermaid ` blocks become `<Mermaid chart>`; mermaid loads only when the diagram is near the screen.
  - `remarkGlossary`: reads the `## Glossary` table and wraps the first use of each term in `<Term>`, a native HTML popover (no JavaScript).
  - `remarkHeadings`: heading ids and the TOC list.
  - `remarkFaq`: questions (h3) under a `## FAQ` heading become FAQPage JSON-LD.
- MDX components: `components/mdx/` (`NotAdvice`, `Callout`, `ToolLink`, `Chart`, `Mermaid`, `Term`, scrolling tables).
- `Chart` renders a data table in static HTML and loads recharts lazily (`ChartRenderer.tsx`).

## Routes

- `app/page.tsx`: hub home (topics, complete guides, latest).
- `app/[...path]/page.tsx`: one catch-all for posts (`/<slug>/`), categories (`/<category>/`), subcategories (`/<category>/<sub>/`) and pages (`.../page/N/`, 20 posts per page). `lib/routes.ts` lists every path.
- Empty subcategory listings are `noindex` and left out of the sitemap.

## Post page

- Left sidebar: kit shell, categories as collapsible groups with post counts.
- Right sidebar (from 1280px): "On this page" TOC with `fumadocs-core/toc` active-section marking. Below 1280px an in-content "Contents" list.
- TL;DR from frontmatter `tldr` (written by Claude Code, no AI in CI). Related posts scored at build time (subcategory, shared tags, category, pillar).
- Supporting posts link to their category pillar. Sources list with the last-checked date.
- JSON-LD: Article, BreadcrumbList and FAQPage when a FAQ exists.
- Ads: one `AdSlot` below the article, only when `NEXT_PUBLIC_ADS_ENABLED`, client and `NEXT_PUBLIC_ADSENSE_SLOT_POST` are set and the post is not `sensitive`. Auto ads are off.
- Nothing is sticky (shell rule).

## Search

- `pagefind --site out --output-subdir pagefind` runs after the build. Only `data-pagefind-body` (the article) is indexed.
- `components/shell/BlogShell.tsx` loads `/blog/banking/pagefind/pagefind.js` and sets Pagefind `baseUrl` to `/blog/banking/`.

## Checks and hosting

- `scripts/postbuild.ts` flattens RSC segment files and fails if HTML links `/_next/` without the base path.
- `scripts/check-budget.ts`: 300 KB gzip first-load JS per page (blog limit). `scripts/check-files.ts`: fail above 19,000 files.
- `.github/workflows/ci.yml` runs typecheck, lint, test, build, budget and file count. `deploy.yml` runs `wrangler deploy` on `main` with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- Worker `oriz-blog-banking`, assets only, no `main`, `not_found_handling: 404-page`. Preview on workers.dev; oriz.in routes are added in the Finalize stage.

## Repository location (2026-12-11)

- Submodule `hubs/oriz-blog-banking` of `chirag127/oriz-guides` (blog umbrella), which sits at `guides/` in `chirag127/oriz-root` (top umbrella).
- The build uses no paths outside this repository. Kit packages (`@chirag127/layout`, `seo`, `consent`, `ads`) install from `vendor/*.tgz`, so the move needed no code or CI change.
