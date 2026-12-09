# Content Automation

`content-overrides.json` is the source of truth for scheduled publishing.

## Data model

- `translations`: editable site copy.
- `publishing.queue`: dated items with `publishAt`, `channel`, `target`, `articleSlug`, and `status`.

## Requested articles

`article-requests.json` holds user-requested source articles awaiting preparation. Before selecting a new daily source, process the oldest `pending` request whose title and URL are not already in `articleCatalog`. Prepare the attributed multilingual summary and generated pages, then add the site publishing item through the normal daily workflow. Mark the request `completed` with `completedAt` and `articleSlug` only after its article and publishing item exist. If the article already exists, link the request to it instead of creating a duplicate.

Pending requests are not publication-ready items and must not be promoted by the five-minute publishing cron. A source access problem should be recorded on the request; it must not be silently treated as completion. Keep summaries within the source's permitted limits; do not reproduce a full copyrighted article to meet a paragraph target.

### Book summaries

The request list also accepts `contentType: "book-summary"`; existing requests without a type are articles. A book summary is distinct from an article or interview about that book: preserve both requests, use distinct titles, source URLs and slugs, and deduplicate within the source work rather than rejecting a book because its subject appeared in an article.

When preparing a book request, retain `bookTitle`, author(s), publisher, publication year and ISBN when available. Display the localized content label (`خلاصهٔ کتاب` / `Book summary` / `ملخص كتاب`) on its card and reading page. Keep topic categories such as `growth` separate from the content type. Include the central argument, main concepts, useful applications and limits of the approach, with links to the book/publisher and supporting primary sources. Clearly distinguish editorial analysis from the authors' ideas. State when the synthesis relies on authorized excerpts and author explanations rather than full-book access. Use original concise prose, not a replacement translation or chapter-by-chapter reproduction. Prepare the supported languages and validate the generated pages through the normal workflow before marking a request completed.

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

- Site items become `published`.
- Social channels such as LinkedIn and Instagram story are marked `ready` until a real API publisher is connected.
- Keep publish times in `Asia/Tehran`.

## Article topics

Every item in `articleCatalog` in `data/article-catalog.json` must have one primary `category`: `ideas`, `product`, `growth`, `funding`, `building`, or `leadership`. Choose the main subject, not every related tag. The multilingual topic labels live in `articleCategories`.

The archive includes all articles, including the featured article, so counts do not change with the daily selection. Runtime and generated homepages share `renderArticleArchiveCards`; do not maintain a second list. Without JavaScript, all categorized article links remain visible.

After adding an article, run `node scripts/generate-article-pages.mjs` and `node --test scripts/article-categories.test.mjs`. The generator rejects articles with missing or unknown categories.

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

`articleCatalog` (card/search metadata) lives in `data/article-catalog.json`
and is fetched at startup; the trilingual essay bodies live in
`data/article-essays.json`, keyed by article title, and are fetched lazily by
the homepage reader. When adding an article, add the catalog entry to
`data/article-catalog.json` and the essay to `data/article-essays.json`,
then regenerate pages and run all tests.
