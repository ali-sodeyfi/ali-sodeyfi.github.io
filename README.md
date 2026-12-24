# Ali Sodeyfi Personal Website

Trilingual (Persian, English, Arabic) static site for Ali Sodeyfi: notes on
building companies, product, growth, leadership, ideas, and funding.
No framework and no package manager — plain HTML/CSS/JavaScript, JSON data,
and Node scripts that generate the static output committed to this repo.

## Documentation

- `ARCHITECTURE.md` — system overview, module map, data model, tests
- `CONTENT_AUTOMATION.md` — scheduled publishing, article requests,
  book summaries, and the step-by-step workflow for adding an article
- `ADMIN_SETUP.md` — optional admin panel and its Cloudflare Worker
- `MCP_SETUP.md` — read-only MCP server for agents (search/read published
  articles, books and authors in fa/en/ar), plus generated `llms.txt` /
  `llms-full.txt` discovery maps and official-registry `server.json`

## Structure

- `index.html`, `en/index.html`, `ar/index.html` — homepages with the
  article archive (Persian is the template; en/ar are generated)
- `articles/<slug>/<lang>/index.html` — generated article pages
- `topics/<category>/<lang>/index.html` — generated topic pages
- `js/` — homepage runtime: ten ordered classic modules (`00-core.js` …
  `09-app.js`) sharing one global scope; load order is locked by the
  manifest in `scripts/runtime-modules.mjs`
- `data/article-catalog.json` — article card/search metadata, fetched at
  startup
- `data/article-essays.json` — trilingual essay bodies keyed by article
  title, lazy-loaded by the reader
- `css/` — ten ordered style modules (`00-foundation.css` …
  `09-print.css`); `styles.css` is their generated bundle (do not edit),
  concatenated in cascade order (manifest in `scripts/style-modules.mjs`)
- `article-page.css` — article-page styling
- `feed.xml`, `en/feed.xml`, `ar/feed.xml` — generated RSS feeds
- `sitemap.xml` — generated sitemap
- `content-overrides.json` — site copy overrides and the scheduled
  publishing queue (see `CONTENT_AUTOMATION.md`)
- `article-requests.json` — requested articles/books awaiting preparation
- `scripts/generate-article-pages.mjs` — static-site generator (thin entry
  point; rendering in `scripts/generator/`)
- `scripts/*.test.mjs` — test suite (Node's built-in runner)
- `admin/` and `worker/` — optional admin panel and its Cloudflare Worker,
  plus `worker/mcp.js`, the read-only MCP worker fed by the generated
  published-only `data/mcp-content.json`
- `manifest.webmanifest`, `service-worker.js`, `offline.html`,
  `assets/icons/` — installable PWA: pages and article data are
  network-first (daily publishing is never masked by cache), static
  assets are stale-while-revalidate, and `admin/`, `worker/`, `scripts/`,
  `reports/`, `content-overrides.json`, `article-requests.json` and the
  service worker itself are never cached (same-origin GET only). Bump
  `CACHE_NAME` in `service-worker.js` when the precache list changes
- `404.html`, `robots.txt`, `.well-known/security.txt`, `_headers` —
  not-found page, crawler rules, security contact, and host header rules
  (the last only applies on hosts that read `_headers`)

## Current state (2026-12-12)

Snapshot, kept in sync by `scripts/docs-audit.test.mjs`: 587 catalog
articles (458 book summaries), 478 scheduled site items running daily
from 2026-12-25 to 2028-04-15, and 169 tests in 38 test files. The queue
details live in `CONTENT_AUTOMATION.md`.

## Development

Requirements: Node.js (for the generator and tests) and a checkout with
full Git history, so sitemap `lastmod` dates stay accurate.

Regenerate article pages, homepages, topic pages, sitemap, and feeds after
changing the catalog, essays, runtime, or queue:

```bash
node scripts/generate-article-pages.mjs
node --test scripts/*.test.mjs
```

Do not hand-edit generated pages; change `js/`, `css/`, `data/`, or
`scripts/` and regenerate. Only commit when every test passes.

## Adding an article (summary)

1. Add the catalog entry to `data/article-catalog.json` (unique English
   `title`, one valid `category`, localized `tags`/`summary`, source
   attribution). Book summaries add `contentType: "book-summary"` and
   `bookTitle`.
2. Add the essay to `data/article-essays.json` under the exact same
   `title`, with `fa`/`en`/`ar` bodies.
3. Add a `publishing.queue` item in `content-overrides.json` with the
   derived `articleSlug` and a `publishAt` in `Asia/Tehran` time.
4. Regenerate and run all tests (commands above), then commit.

The full worked example, including JSON snippets and the scheduled-
visibility rules, is in `CONTENT_AUTOMATION.md`.

## Rules that keep the site intact

- **Font:** Vazirmatn is the Persian/Arabic font. Keep its files, the
  `@font-face` in `css/00-foundation.css`, the homepage preload,
  `font-display: swap`, and the fallback stack. A test guards this.
- **Order matters:** `js/` modules load in filename order and `css/`
  modules cascade in import order. Never reorder either without checking
  the manifests in `scripts/runtime-modules.mjs` and
  `scripts/style-modules.mjs`.
- **Scheduled articles stay hidden** (excluded from homepage, topics,
  sitemap, feeds; `noindex` on their pages) until their `publishAt` is
  due and the site is regenerated.
- **Original summaries only:** no direct quotations or close reproduction
  of source articles/books; attribute author, source, and year, and
  distinguish editorial interpretation from the author's claims.
