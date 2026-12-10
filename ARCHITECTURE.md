# Architecture

`alisodeyfi.ir` is a trilingual (Persian, English, Arabic) static site. There
is no build framework and no package manager: plain HTML, CSS, classic
JavaScript modules, JSON data, and Node scripts that generate the static
output committed to this repository. The generated files are the deployable
site; the sources below are what you edit.

## System overview

```text
data/article-catalog.json ─┐
data/article-essays.json ──┤
content-overrides.json ────┼─► scripts/generate-article-pages.mjs
js/*.js (runtime source) ──┤        │
index.html (fa template) ──┘        ▼
                    index.html · en/ · ar/ · articles/<slug>/<lang>/
                    topics/<category>/<lang>/ · authors/<slug>/<lang>/ · sitemap.xml · feed.xml ×3

Browser: homepage loads js/00…09 (defer, in order), fetches
data/article-catalog.json at startup and data/article-essays.json lazily
when the reader opens. Static archive cards in the HTML remain as the
no-JavaScript / fetch-failure fallback. A service worker
(`service-worker.js`, registered by `js/09-app.js` on homepages and inline
on generated pages) makes the site an installable PWA — see
"PWA / offline" below.

Scheduler: server cron → scripts/run-publishing-cron.sh →
scripts/sync-scheduled-publishing.mjs → scripts/publish-scheduled-content.mjs
promotes due queue items in content-overrides.json (see CONTENT_AUTOMATION.md).
```

## Sources vs generated output

| Edit these | Generated — do not hand-edit |
| --- | --- |
| `data/article-catalog.json`, `data/article-essays.json` | `articles/<slug>/<lang>/index.html` |
| `content-overrides.json` (queue/translations) | `topics/<category>/<lang>/index.html` |
| `js/*.js`, `css/*.css`, `article-page.css` | `styles.css` (bundle), `en/index.html`, `ar/index.html` |
| `index.html` (Persian homepage template) | static archive cards inside all homepages |
| `scripts/**` | `sitemap.xml`, `feed.xml`, `en/feed.xml`, `ar/feed.xml` |

Regenerate after any source change:

```bash
node scripts/generate-article-pages.mjs
node --test scripts/*.test.mjs
```

Run the generator from a checkout with full Git history so sitemap
`lastmod` dates stay accurate (details in `CONTENT_AUTOMATION.md`).

## Runtime modules (`js/`)

The homepage runtime is ten classic scripts sharing one global scope. They
load with `defer` in filename order; `scripts/runtime-modules.mjs` is the
manifest the generator and tests use, and a guard test locks the order.
There are no imports/exports between them — later modules use globals
declared by earlier ones, so never reorder or rename casually.

| Module | Responsibility |
| --- | --- |
| `js/00-core.js` | Shared constants and small helpers |
| `js/01-translations.js` | UI dictionary for fa/en/ar |
| `js/02-article-data.js` | Categories; lazy loading of catalog and essays JSON; fallback essay |
| `js/03-scheduling.js` | Dates, daily-article selection, slug derivation |
| `js/04-publishing.js` | Loading/normalizing the publishing plan from `content-overrides.json` |
| `js/05-seo-urls.js` | Canonical/share URLs and SEO metadata helpers |
| `js/06-reader.js` | Article reader rendering, escaping, feedback block |
| `js/07-archive.js` | Archive cards, category filter, live search |
| `js/08-advisor.js` | Keyword-based article advisor over the catalog |
| `js/09-app.js` | Language application, event wiring, initialization |

Data loading is deliberately split: the lightweight catalog
(`data/article-catalog.json`, card/search metadata) is fetched at startup,
while the heavy essay bodies (`data/article-essays.json`) load only when the
reader renders, with a fallback text and retry on failure. Keep new heavy
content out of the runtime modules; a test guards the gzip size budget.

## Styles (`styles.css`, `css/`, `article-page.css`)

`styles.css` is a generated bundle: the generator concatenates the ten
modules in `css/` in their original cascade order, so the browser makes
one stylesheet request instead of following an `@import` chain. Edit
`css/*.css`, never `styles.css`. Later modules intentionally override
earlier ones (dated visual passes), so the module order is load-bearing —
`scripts/style-modules.mjs` is the manifest and a guard test locks the
bundle to it. The only rewrite in the bundle is the Vazirmatn path
(`../assets/` in `css/00-foundation.css` becomes `./assets/` at root).
Duplicate selectors across modules are deliberate; do not merge them
without checking the cascade.

| Module | Responsibility |
| --- | --- |
| `css/00-foundation.css` | Vazirmatn `@font-face`, design tokens, base, header, hero |
| `css/01-sections.css` | Page sections, work timeline, thesis |
| `css/02-articles.css` | Advisor, reader, archive, cards, contact, footer |
| `css/03-responsive.css` | Responsive breakpoints for the base layer |
| `css/04-visual-refresh.css` | Visual refresh pass (overrides) |
| `css/05-text-rhythm.css` | RTL text-rhythm and mobile readability |
| `css/06-premium-ui.css` | Premium UI pass (overrides) |
| `css/07-executive-ui.css` | Executive UI refinement (overrides) |
| `css/08-reading-a11y.css` | Reading polish, accessibility, reduced-motion, forced-colors, archive search |
| `css/09-print.css` | Print layout; the design is intentionally light-only (`color-scheme: light`) |

`article-page.css` styles generated article pages separately.

**Font rule:** Vazirmatn is the Persian/Arabic font. Keep its files under
`assets/fonts/`, the `@font-face` in `css/00-foundation.css`, the preload in
the homepages, `font-display: swap`, and the fallback stack. A font test
guards all of this. Do not subset or replace the font casually — Persian
digits and zero-width non-joiner coverage depend on it.

## Data model (`data/`)

- `data/article-catalog.json` — a JSON array; one object per article:
  `title` (unique; also the essay key and slug source), `category` (one of
  `ideas`, `product`, `growth`, `funding`, `building`, `leadership`),
  `author`, `source`, `year` (string), `url`, localized `tags` and
  `summary` (`{fa, en, ar}`), and optional localized `seoTitle` /
  `seoDescription`. Book
  summaries add `contentType: "book-summary"` and `bookTitle`. Optional
  `aliTake` carries Ali's own approved view ("برداشت من"):
  `{ "status": "approved", "fa": ["..."], "en": ["..."], "ar": ["..."] }`.
  The section renders only when `status` is `"approved"` and that language
  has non-empty paragraphs; absent/draft data renders nothing. Never
  synthesize a personal view for Ali from the essay or summary.
- `data/article-essays.json` — an object keyed by the exact catalog
  `title`; each value has `fa`, `en`, `ar`, each with `paragraphs`,
  `takeaways`, and `advice` arrays. Every catalog article must have its own
  essay in all three languages; a test enforces this (a missing essay once
  silently fell back to generic text).
- `content-overrides.json` — editable site copy (`translations`) plus the
  publishing queue (`publishing.queue`). It is the source of truth for
  scheduled publishing; see `CONTENT_AUTOMATION.md`.
- `article-requests.json` — requested source articles/books awaiting
  preparation; not publication-ready items.

The article slug is derived from the English `title` (lowercased,
non-alphanumerics collapsed to `-`); queue items reference it as
`articleSlug`.

## Homepage growth layout, topic hubs, newsletter

Homepage order (all three languages): clear introduction of Ali Sodeyfi
("یادداشت‌هایی درباره ساختن"), selected notes, a short work path
(Basalam, 100Startups, Hamyan, Tekanesh Academy, Hayat), newsletter/RSS,
then the article library as a secondary section, then contact. The three
selected titles are upcoming-note topics, explicitly labelled as not yet
published; their links go to the related topic archives, never to a
fabricated article page.

Topic hubs (`topicHubs` in `scripts/generator/indexes.mjs`) strengthen the
reference topics: startup building (`topics/building/`), growth
(`topics/growth/`), team & leadership (`topics/leadership/`), investing
(`topics/funding/`), plus the cross-category marketplace-and-trust archive
(`topics/marketplace-trust/`, articles whose title/tags/summaries actually
mention marketplaces, platforms or trust; scheduled articles excluded).
Hub pages carry an intro, a "start here" list, internal links to sibling
hubs, canonical/hreflang, and sitemap entries; article pages link back to
their topic hub (and to marketplace-trust when they belong there).

Newsletter: there is no email-collection backend, so the homepage form is
deliberately disabled and labelled as not active yet — it receives and
stores nothing. RSS (`feed.xml`, `en/feed.xml`, `ar/feed.xml`) is the
active subscription path until a real, safe newsletter service is chosen.

## Generator (`scripts/generate-article-pages.mjs`, `scripts/generator/`)

The entry point is a thin wiring layer; rendering lives in modules:

| Module | Responsibility |
| --- | --- |
| `scripts/generator/config.mjs` | Site URL, stylesheet version, feedback email |
| `scripts/generator/helpers.mjs` | Escaping, locale/direction, URL helpers |
| `scripts/generator/site-data.mjs` | Evaluates the `js/` runtime in a VM sandbox with a DOM stub to reuse its data and renderers |
| `scripts/generator/homepage.mjs` | Localized homepages and static archive cards |
| `scripts/generator/article-page.mjs` | Full trilingual article document, related links, feedback |
| `scripts/generator/indexes.mjs` | `sitemap.xml`, topic pages, RSS feeds |
| `scripts/generator/authors.mjs` | Trilingual author profiles (`authors/<slug>/<lang>/`), licensed real portraits from `scripts/generator/author-photos.mjs` (local copies in `assets/authors/`, credit + licence on the profile) with initials-avatar fallback, bios; profiles without a published article stay noindex and out of the sitemap |

Supporting scripts: `scripts/sitemap-dates.mjs` (Git-based `lastmod`),
`scripts/related-articles.mjs` (curated reading groups),
`scripts/audit-article-translations.mjs` (monthly translation audit),
`scripts/runtime-modules.mjs` / `scripts/style-modules.mjs` (manifests).

The generator reads the publishing queue: articles whose site item is
`scheduled` with a future `publishAt` are excluded from the homepage
archive, topic pages, sitemap, and feeds, and their pages carry
`noindex, nofollow` until due. When an item becomes due, regenerate and
push even if no new article was added, or it stays unlisted.

## Scheduled publishing

```text
content-overrides.json publishing.queue[]
  { id, channel, target, articleSlug, publishAt (Asia/Tehran offset), status }
        │  server cron, every 5 minutes
        ▼
scripts/run-publishing-cron.sh → scripts/sync-scheduled-publishing.mjs
        ▼
scripts/publish-scheduled-content.mjs
  due site items      → status "published" (+ publishedAt)
  due external items  → status "ready"     (+ readyAt)
```

With `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO` (and optionally
`GITHUB_BRANCH`, `CONTENT_PATH`) set on the server, the sync runner reads
and writes `content-overrides.json` through the GitHub API so the repo
stays the source of truth; otherwise it updates the local file. Social
channels are only marked `ready` — no social publisher is connected.
Full details and the daily-article workflow are in `CONTENT_AUTOMATION.md`.

## PWA / offline

`manifest.webmanifest` (Persian, RTL, `display: standalone`, theme
`#0e7068`) plus PNG icons under `assets/icons/` (192, 512, maskable 512,
apple-touch 180) make the site installable; every page type links the
manifest, apple-touch icon, and theme-color. `service-worker.js`
precaches the shell (three homepages, `offline.html`, `404.html`, styles,
the ten `js/` modules, icons, and the Vazirmatn font) and then:

- navigations and article data/feeds/sitemap are **network-first**, so
  daily publishing is never masked by a stale cache; unseen pages fall
  back to `offline.html` when offline;
- static assets (CSS/JS/font/images/manifest) are
  **stale-while-revalidate**;
- only same-origin GET requests are handled, and `admin/`, `worker/`,
  `scripts/`, `reports/`, `content-overrides.json`,
  `article-requests.json`, and `service-worker.js` itself are **never
  cached**;
- old cache versions are deleted on activate. Bump `CACHE_NAME` when the
  precache list changes. `scripts/pwa.test.mjs` guards all of this.

These files are hand-maintained, not generated.

## Tests (`scripts/*.test.mjs`)

Node's built-in test runner; shared setup lives in
`scripts/test-helpers.mjs`. Run everything before committing:

```bash
node --test scripts/*.test.mjs
```

As of 2026-12-10 the suite is 160 tests in 36 files (snapshot kept in
sync by `scripts/docs-audit.test.mjs`). Coverage includes:
catalog/essay completeness and content quality, categories, archive
search and runtime behavior (filtering, reader fallback/escaping, essay
loading cache/retry, scheduling, plan normalization), advisor matching,
RSS feeds, sitemap dates, scheduled visibility, SEO metadata and audit,
trilingual/i18n quality (lang/dir, canonical, hreflang), internal-link
and navigation integrity, topic pages, font integrity,
performance/accessibility, responsive, print/light-only, forms/search,
media, JavaScript and CSS audits, semantic HTML, security, PWA/offline,
bundle-size budget, documentation sync, and refactor guards (module
order, cascade order, thin generator entry point).

## Admin panel (optional)

`admin/` plus `worker/admin-api.js` (Cloudflare Worker) implement an
optional admin panel. It is inert while `apiBase` in
`admin/admin-config.js` is empty; see `ADMIN_SETUP.md` before enabling it.
