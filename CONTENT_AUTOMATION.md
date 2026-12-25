# Content Automation

`content-overrides.json` is the source of truth for scheduled publishing.
For the overall system map (runtime/style modules, generator, tests), see
`ARCHITECTURE.md`.

## Data model

- `translations`: editable site copy.
- `publishing.queue`: dated items with `publishAt`, `channel`, `target`, `articleSlug`, and `status`.

## Current queue snapshot (2026-12-25)

<!-- docs-snapshot: catalog=587 book-summaries=458 scheduled-site=477 scheduled-from=2026-12-26 scheduled-through=2028-04-15 test-files=39 -->

The catalog holds 587 articles (458 book summaries). The queue holds 743
items: 581 site items (104 published, 477 scheduled daily at 06:00
Asia/Tehran from 2026-12-26 through 2028-04-15) and 162 external items
(81 LinkedIn, 81 Instagram story) held as `blocked/needs-login` — no
social account is connected, so they are preparation only and the cron
never promotes them (it only promotes `scheduled` items). When a batch
changes these numbers, update this snapshot and the README/ARCHITECTURE
counts in the same commit; `scripts/docs-audit.test.mjs` enforces it.

## Requested articles

`article-requests.json` holds user-requested source articles awaiting preparation. Before selecting a new daily source, process the oldest `pending` request whose title and URL are not already in the catalog. Prepare the attributed multilingual summary and generated pages, then add the site publishing item through the normal daily workflow. Mark the request `completed` with `completedAt` and `articleSlug` only after its article and publishing item exist. If the article already exists, link the request to it instead of creating a duplicate.

Pending requests are not publication-ready items and must not be promoted by the five-minute publishing cron. A source access problem should be recorded on the request; it must not be silently treated as completion. Keep summaries within the source's permitted limits; do not reproduce a full copyrighted article to meet a paragraph target.

### Book summaries

The request list also accepts `contentType: "book-summary"`; existing requests without a type are articles. A book summary is distinct from an article or interview about that book: preserve both requests, use distinct titles, source URLs and slugs, and deduplicate within the source work rather than rejecting a book because its subject appeared in an article.

When preparing a book request, retain `bookTitle`, author(s), publisher, publication year and ISBN when available. Display the localized content label (`خلاصهٔ کتاب` / `Book summary` / `ملخص كتاب`) on its card and reading page. Keep topic categories such as `growth` separate from the content type. Include the central argument, main concepts, useful applications and limits of the approach, with links to the book/publisher and supporting primary sources. Clearly distinguish editorial analysis from the authors' ideas. State the coverage basis honestly — full reading versus publisher/author material and other public sources — when it is not a full-book reading. Use original concise prose, not a replacement translation or chapter-by-chapter reproduction. Prepare the supported languages and validate the generated pages through the normal workflow before marking a request completed.

## Books section (separate from articles)

Books are no longer presented merely as ordinary articles. Catalog entries
with `bookTitle` / `contentType: "book-summary"` get a dedicated section:
`/books/<language>/` index and a detailed `/books/<slug>/<language>/` page
per published book (future-scheduled books join when their slot arrives),
linked from the homepage navigation and from the old summary page, which
keeps working at `/articles/<slug>/<language>/`. Rich per-book detail —
about, part-by-part breakdown, key ideas, who should read it, and Ali's
take (only when explicitly approved; otherwise marked pending) — lives in
`data/book-details.json` keyed by slug and is filled in book by book.
Antifragile was brought forward from 2027-04-16 and featured first on
2026-12-14 at Ali's direction.

## Primary scheduler

The primary scheduler is the Liara server cron running `scripts/run-publishing-cron.sh`.

It runs every 5 minutes, loads the latest `content-overrides.json`, runs the scheduled publisher, and writes the file back to GitHub when `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`, and `CONTENT_PATH` are set on the server. That keeps the repo as the source of truth instead of a local-only copy.

## Shared runner

- `scripts/sync-scheduled-publishing.mjs` is the shared entrypoint.
- `scripts/publish-scheduled-content.mjs` promotes due items.
- `scripts/run-publishing-cron.sh` is a thin server wrapper that can run the same sync path on Liara or any other host.

## Optional fallback

If you want a second copy of the same job on your server, run:

```bash
bash /var/www/ali-sodeyfi/current/scripts/run-publishing-cron.sh
```

Recommended crontab entry:

```cron
*/5 * * * * bash /var/www/ali-sodeyfi/current/scripts/run-publishing-cron.sh >> /var/log/ali-sodeyfi-publishing.log 2>&1
```

Set `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`, and `CONTENT_PATH` on that host if you want the cron job to write back to GitHub instead of only updating the local file.

## Notes

- Due `scheduled` site items become `published`.
- Due `scheduled` social items (LinkedIn, Instagram story) are marked `ready` until a real API publisher is connected. Items in any other status (for example the current `blocked/needs-login` social items) are left untouched.
- Keep publish times in `Asia/Tehran`.

## Article topics

Every entry in the catalog array in `data/article-catalog.json` must have one primary `category`: `ideas`, `product`, `growth`, `funding`, `building`, or `leadership`. Choose the main subject, not every related tag. The multilingual topic labels live in `articleCategories`.

The archive lists published/due articles, including the featured article; future scheduled articles stay hidden until due (see "Scheduled visibility"). Runtime and generated homepages share `renderArticleArchiveCards`; do not maintain a second list. Without JavaScript, all listed categorized article links remain visible.

After adding an article, run `node scripts/generate-article-pages.mjs` and `node --test scripts/article-categories.test.mjs`. The generator rejects articles with missing or unknown categories.

## Ali's own take ("برداشت من") and topic hubs

To publish Ali's personal view on an article, add `aliTake` to its catalog
entry with text Ali has explicitly approved:
`{ "status": "approved", "fa": ["..."], "en": ["..."], "ar": ["..."] }`.
Only `status: "approved"` with non-empty paragraphs for a language renders
the "برداشت من" section (generated article page and homepage reader);
anything else renders nothing. Do not draft a personal view in Ali's voice
from the source essay.

Reference topic hubs map to categories — building = ساخت استارتاپ,
growth = رشد, leadership = تیم و رهبری, funding = سرمایه‌گذاری — plus the
cross-category `topics/marketplace-trust/` archive (بازارگاه و اعتماد),
filled by keyword match over title/tags/summaries with scheduled articles
excluded. Hub copy lives in `topicHubs` in `scripts/generator/indexes.mjs`.

The homepage newsletter form is intentionally inactive (disabled, stores
nothing) until a safe newsletter service exists; RSS is the active path.

## Sitemap dates

Run `node scripts/generate-article-pages.mjs` from a checkout with complete Git history. The generator uses each HTML page's latest commit date for `lastmod`; new or modified HTML pages use the build date. Rebuilding unchanged pages, or committing an unrelated stylesheet, does not refresh their dates.

`SITEMAP_LASTMOD=YYYY-MM-DD` overrides the build date for changed pages only. Without complete Git history (including shallow clones), the generator omits the optional `lastmod` values instead of assigning unsupported dates. Review HTML changes before committing; stylesheet cache-version edits inside HTML still count as file changes.

Run `node --test scripts/sitemap-dates.test.mjs` to check unchanged, edited, staged, new, archive and shallow-clone cases. This follows [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#additional-notes-about-xml-sitemaps) on keeping `lastmod` accurate.

## Scheduled visibility

Articles whose site queue item is `scheduled` with a future `publishAt` are
excluded by the generator from the homepage archive, topic pages, sitemap,
and RSS feeds, and their generated pages carry `noindex, nofollow` until due.
When a scheduled item becomes due, regenerate the site
(`node scripts/generate-article-pages.mjs`), run the tests, and push, even if
no new article is created that day; otherwise the article stays unlisted.

## Article data locations

The runtime `articleCatalog` array (card/search metadata) is loaded from `data/article-catalog.json`
and is fetched at startup; the trilingual essay bodies live in
`data/article-essays.json`, keyed by article title, and are fetched lazily by
the homepage reader. When adding an article, add the catalog entry to
`data/article-catalog.json` and the essay to `data/article-essays.json`,
then regenerate pages and run all tests.

## Adding an article: worked example

Say the new piece is an original summary titled `Example Article Title`.
The slug is derived from the title (`example-article-title`): lowercased,
apostrophes dropped, `&` becomes `and`, other non-alphanumerics collapse
to `-`.

**1. Catalog entry** — append to the array in `data/article-catalog.json`:

```json
{
  "title": "Example Article Title",
  "category": "growth",
  "author": "Author Name",
  "source": "Publisher or Site",
  "year": "2026",
  "url": "https://example.com/source",
  "tags": {
    "fa": ["برچسب"],
    "en": ["tag"],
    "ar": ["وسم"]
  },
  "summary": {
    "fa": "خلاصهٔ فارسی…",
    "en": "English summary…",
    "ar": "الملخص العربي…"
  },
  "seoTitle": {
    "fa": "عنوان جستجو",
    "en": "Example Article Title | Search Title",
    "ar": "عنوان البحث"
  }
}
```

For a book summary, also set `"contentType": "book-summary"` and
`"bookTitle": "Full Book Title"` (see "Book summaries" above).

**2. Essay body** — add to `data/article-essays.json` under the exact same
title. Persian is the fullest version; English and Arabic are concise.
Original prose only — no direct quotations or close reproduction.

```json
"Example Article Title": {
  "fa": {
    "paragraphs": ["بند اول…", "بند دوم…"],
    "takeaways": ["نکتهٔ کلیدی…"],
    "advice": ["پیشنهاد عملی…"]
  },
  "en": {
    "paragraphs": ["First paragraph…"],
    "takeaways": ["Key takeaway…"],
    "advice": ["Practical advice…"]
  },
  "ar": {
    "paragraphs": ["الفقرة الأولى…"],
    "takeaways": ["الخلاصة…"],
    "advice": ["نصيحة عملية…"]
  }
}
```

**3. Publishing queue item** — append to `publishing.queue` in
`content-overrides.json`. Keep `publishAt` in `Asia/Tehran` time with its
offset; daily articles use `06:00` Tehran time.

```json
{
  "id": "2027-01-01-site-example-article-title",
  "channel": "site",
  "target": "site",
  "articleSlug": "example-article-title",
  "publishAt": "2027-01-01T06:00:00+03:30",
  "status": "scheduled"
}
```

**4. Regenerate, test, commit:**

```bash
node scripts/generate-article-pages.mjs
node --test scripts/*.test.mjs
git add -A && git commit   # only when every test passes
```

While `publishAt` is in the future, the generated article pages exist but
carry `noindex, nofollow` and the article is excluded from the homepage
archive, topic pages, sitemap, and feeds. The five-minute cron promotes
the queue item to `published` when due; the site must then be regenerated
and pushed for the article to become listed (see "Scheduled visibility").

## Daily publishing checklist

1. Process the oldest pending item in `article-requests.json` first, if
   any (see "Requested articles").
2. Add catalog entry + essay + queue item as above; never duplicate an
   existing title or slug.
3. Regenerate from a full-history checkout, update the queue snapshot above (and the README/ARCHITECTURE counts) if the batch changed them, and run all tests.
4. Commit and push only on a full test pass; do not hand-edit generated
   pages to fix a failure — fix the source and regenerate.
5. If a previously scheduled article became due today, regenerate and
   push even when no new article was added.
