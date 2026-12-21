# Adding an Insights article

Insights articles are markdown files in this repository. There is no admin
page. An article goes live when its pull request is merged into `main`.

## The file

Add `src/content/insights/<slug>.md`. The filename, without `.md`, is the URL:
`positioning-before-logo.md` becomes `/insights/positioning-before-logo/`.

Start from an existing article. The top of the file is this block, then the
body in markdown:

```
---
title: Sentence case title
description: One sentence for search results, 120 to 160 characters.
category: Brand
date: 2026-10-18
readTime: 6 min read
lead: >
  Two or three sentences, set apart above the body.
relatedService: brand-identity
relatedWork: floks-speaks
---
```

| Field | Rule |
| --- | --- |
| `title`, `description`, `lead` | Required. |
| `category` | Required. Existing ones: AI workflow, Brand, Distribution, Market. |
| `date` | Required, `YYYY-MM-DD`. Sets the order of the listing. |
| `readTime` | Required, written as `6 min read`. |
| `draft` | Optional. `draft: true` builds the page but keeps it off `/insights/`. |
| `relatedService` | Optional. A service slug from `SERVICES` in `src/site.ts`. |
| `relatedWork` | Optional. A case study slug from `PROJECTS` in `src/site.ts`. |

The body uses `##` for section headings. Copy rules apply as everywhere on the
site: write MavelogxDigital with that exact casing, no em or en dashes, and no
named hosts, frameworks or form handlers.

## Publishing

1. Create a branch and commit the file.
2. Open a pull request into `main`.
3. Wait for the **Guards** check. It builds the site and runs `npm run qa`.
   Open the result and read it before merging.
4. Merge. Netlify rebuilds and the article is live in a few minutes.

To check locally first: `npm run build`, then `npm run qa`.

## If the guards fail

| Message | Fix |
| --- | --- |
| `relatedService ... is not a service slug` | Use a slug from `SERVICES` in `src/site.ts`. |
| `relatedWork ... is not a case study slug` | Use a slug from `PROJECTS` in `src/site.ts`. |
| Build error naming a field | A required field is missing or mistyped. |
| Banned glyph or retired phrase | Remove the dash or phrase it names. |
