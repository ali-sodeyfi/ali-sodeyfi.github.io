# Ali Sodeyfi Personal Website

Trilingual (Persian, English, Arabic) static site for Ali Sodeyfi: notes on
building companies, product, growth, leadership, ideas, and funding.

## Structure

- `index.html`, `en/index.html`, `ar/index.html` — homepages with the article archive
- `articles/<slug>/<lang>/index.html` — generated article pages
- `js/` — homepage runtime modules (load order in `scripts/runtime-modules.mjs`)
- `data/` — article catalog and essays, lazy-loaded by the runtime
- `styles.css` — stylesheet entry point; rules live in `css/` modules
  imported in cascade order (manifest in `scripts/style-modules.mjs`)
- `article-page.css` — article-page styling
- `feed.xml`, `en/feed.xml`, `ar/feed.xml` — generated RSS feeds
- `sitemap.xml` — generated sitemap
- `content-overrides.json` — scheduled publishing queue (see `CONTENT_AUTOMATION.md`)
- `admin/` and `worker/` — optional admin panel and its Cloudflare Worker

## Development

Regenerate article pages, homepages, sitemap, and feeds after changing the
catalog or essays in `data/` (run from a checkout with full Git history so
sitemap `lastmod` dates stay accurate):

```bash
node scripts/generate-article-pages.mjs
node --test scripts/*.test.mjs
```

Do not hand-edit generated article pages; change `js/`, `data/`, or
`scripts/generate-article-pages.mjs` and regenerate.
