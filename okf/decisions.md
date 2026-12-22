---
type: Reference
title: "Decisions"
description: "Decisions behind the banking blog hub content (taxonomy, layout, frontmatter, YMYL rules, migration and corrected facts)."
tags: [decisions, blog, banking, ymyl, migration]
generated: { by: "omp/gemini-4-carbon", at: "2026-12-22T20:00:00Z" }
---

# Decisions

## Taxonomy (2026-12-11)

- Hub `banking` = banking, credit and insurance. 8 categories, 51 subcategories, from the 16-hub taxonomy research (blog16/taxonomy.md, round 21).
- Categories: `accounts-deposits`, `upi-payments`, `loans`, `credit-score`, `credit-cards`, `health-insurance`, `life-insurance`, `general-insurance`.
- Insurance lives in this hub (the round 21 prep question "which hub owns insurance" is answered by the taxonomy).

## Layout and frontmatter (2026-12-11)

- Files at `content/<category>/<subcategory>/<slug>.mdx`. URLs flat: `/blog/<slug>/`.
- Frontmatter: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (Chirag Singhal), `published`, `updated`, `lastChecked`, `ymyl`, `sensitive`, `sources` (URLs).
- Every post is `ymyl: true`. None is `sensitive: true` (no health or medical treatment content here; health insurance is a financial product).
- Every post opens with `<NotAdvice />`, then "In short", then a glossary, then depth, then an India vs the world section and a "What changed from the old posts" section.
- No runtime AI. All text was written by Claude Code (round 21 decision: no AI in CI).

## Migration (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated. Old repos are read-only from here.
- Sources: 22 oriz-site library articles (banking 6, loans-credit 8, education-financing 2, health-insurance 6), their duplicates in `personal-finance-encyclopedia/legacy/rupee-realism`, 2 NRI library articles with a banking side, and the 23-file `lifetime-free-credit-cards-india` blog series.
- The lifetime-free series is merged into the credit card pillar as method only. Its bank-by-bank card lists and employer-targeted offers were not re-verified, so they were not republished.
- Pending items carry a `note` with the target subcategory.

## Facts corrected from the old articles (checked 2026-12-11)

- Health PED and specific-disease waiting period: maximum 36 months (IRDAI 2024 health master circular), not 48.
- Moratorium: 60 continuous months, not 8 years.
- Insurance Ombudsman award ceiling: Rs 30 lakh (Ombudsman Rules 2017 as amended), not Rs 50 lakh.
- Room-rent proportionate deduction usually excludes medicines, consumables, implants, devices and diagnostics.
- DICGC: joint accounts with the same holders in the same order share one Rs 5 lakh limit; a different order is insured separately. Primary co-operative credit societies are not insured.
- Bank-interest TDS: Rs 50,000 / Rs 1,00,000 (senior) per bank under section 393 of the Income-tax Act 2025. Form 121 replaces 15G/15H. Section 153 replaces 80TTA/80TTB. Section 126 replaces 80D.
- Credit cards: late fee and past-due reporting only after more than 3 days past due (2026 amendment). Supreme Court set aside the NCDRC 30% interest cap on 20 Dec 2024.
- Credit reporting: four monthly reference dates from 1 July 2026; Rs 100 per day compensation after 30 days.
- DICGC risk-based premium from 1 April 2026 (8 to 12 paise per Rs 100). UK FSCS limit GBP 120,000 from 1 Dec 2025.
