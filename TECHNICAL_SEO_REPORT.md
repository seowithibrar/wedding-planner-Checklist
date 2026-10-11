# Technical SEO Report — weddingplanningchecklists.org

**Date:** 2026-10-12
**Branch:** `technical-seo-fixes`
**Scope:** Technical foundation only. No URLs changed, no pages deleted, no content rewritten, design untouched.

## What was broken → what was fixed

| # | Issue | Severity | Fix | Verification |
|---|-------|----------|-----|--------------|
| 1 | **Stale `public/sitemap.xml` shadowed the dynamic sitemap generator** (`src/pages/sitemap.xml.ts`). The static file had a **duplicate URL** (`/blog/the-ultimate-...-wedding` listed twice) and no hreflang. The live site was serving the stale file. | High | Deleted `public/sitemap.xml`. The dynamic route now generates the sitemap at build time. | `dist/sitemap.xml`: 357 URLs (51 entries × 7 language variants), **zero duplicates**, hreflang alternates present on every URL. |
| 2 | **Default `og:image` pointed to `/og-image.jpg`, which does not exist** — every page without a custom image served a broken OG image (bad for social sharing / Discover). | High | Default changed to `/wedding-planning-checklist-hero.jpg` (existing asset) in `src/lib/seo.ts`. | Built HTML: `og:image = https://www.weddingplanningchecklists.org/wedding-planning-checklist-hero.jpg` ✅ |
| 3 | **36 `<img>` tags missing `width`/`height`** across 8 pages (checklists + tools) — layout shift (CLS) risk. | Medium | Injected real pixel dimensions (read from the actual files via PIL) into each tag. 4 dynamic-src tags in components left untouched (dimensions can't be hardcoded). | `grep` confirms 36 tags now carry width/height; build passes. |
| 4 | **Blog article hero image missing `fetchpriority="high"`** (it's the LCP element, `loading="eager"` was already set). | Medium | Added `fetchpriority="high"` in `BlogArticlePage.astro`. (HomePage, ChecklistPage, BlogListPage already had it.) | Source updated; build passes. |
| 5 | **Stray `src/content/blog/Untitled-1.txt`** in the content directory. | Low | Deleted. (Glob only picks up md/mdx, so it was inert — hygiene only.) | — |

## What was checked and is healthy (no action needed)

- **Canonicals:** every page self-references via `BaseLayout`; language-aware canonical logic correct.
- **Hreflang:** reciprocal `en + 6 languages + x-default` on all indexable pages; all localized variants actually build (verified via `getStaticPaths` + 364 built pages).
- **robots.txt:** allows all, declares sitemap. Correct.
- **noindex:** only on 404 pages. Correct.
- **Headings:** exactly one H1 per page template (HomePage, ChecklistPage, ToolPage, BlogArticlePage, BlogListPage).
- **Schema:** valid `Article + FAQPage + BreadcrumbList` `@graph` JSON-LD on checklist/blog pages; Organization + WebSite on homepage.
- **Redirects:** migration redirect map present in both `astro.config.mjs` and `vercel.json` (`.html` → clean URLs, old tool slugs → new). No chains detected in config.
- **Trailing slash:** `trailingSlash: 'never'` (Astro) + `cleanUrls` (Vercel) — consistent.
- **Security headers:** HSTS (with preload), nosniff, X-Frame-Options DENY, Referrer-Policy — all set in `vercel.json`.
- **Fonts:** `media="print"` + onload swap pattern — non-blocking. Good.
- **i18n routes:** `/ur /hi /es /fr /de /ar` variants build for all pages.

## What remains (needs you)

1. **Deploy this branch and monitor GSC for 30 days:** submit the new sitemap in Search Console, watch Coverage for the hreflang variant URLs (`/ur/...` etc.) getting indexed, and confirm the duplicate-URL warning disappears.
2. **Real Core Web Vitals:** run PageSpeed Insights on homepage + 1 checklist + 1 tool + 1 blog post (mobile). The code-level fixes above (dimensions, fetchpriority) help, but lab/field data is the proof.
3. **Redirect dedup (low):** the same redirects exist in both `astro.config.mjs` and `vercel.json`. Harmless (Vercel merges them) but it's double maintenance — pick one source of truth when convenient.
4. **Sitemap `lastmod` is hardcoded** (`2026-09-22` in `sitemap.xml.ts`). Consider generating it from git/file mtime later.
5. **`@astrojs/sitemap` is installed but unused** (custom generator is used instead). Can be uninstalled to slim the build.
6. **GSC-dependent checks I could not run:** manual actions, actual indexation counts, crawl stats, mobile usability report — needs your Search Console access.

## Deploy commands (run on your machine)

```bash
git fetch origin
git checkout technical-seo-fixes
git pull origin technical-seo-fixes   # if pushed
vercel --prod
# then: GSC → Sitemaps → resubmit https://www.weddingplanningchecklists.org/sitemap.xml
```
