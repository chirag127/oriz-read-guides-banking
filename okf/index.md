---
okf_version: "0.3"
title: Oriz blog banking knowledge
description: Content layout, frontmatter, site architecture, migration state and decisions for the banking, credit and insurance blog hub (oriz.in/blog/banking/).
license: "MIT"
---

# Oriz blog banking knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL rules, migration choices and facts corrected from the old articles.
- [Architecture](architecture.md): how the Next.js static site renders the MDX posts, routes, search, SEO, ads and hosting.

## Location

- `chirag127/oriz-blog-banking`, the submodule `hubs/oriz-blog-banking` of the blog umbrella `chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (moved 2026-12-11).
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules) live in the umbrella.

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs stay flat at `/blog/<slug>/` through the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`).
- `src/`, `scripts/`: the Astro site. See [Architecture](architecture.md).
