import test from "node:test";
import assert from "node:assert/strict";
import { readSiteFile, readSiteJson } from "./test-helpers.mjs";

test("future scheduled articles are excluded from public indexes", async () => {
  const overrides = await readSiteJson("content-overrides.json");
  const future = (overrides.publishing?.queue ?? []).filter((item) =>
    item.channel === "site" && item.status === "scheduled"
    && Date.parse(item.publishAt) > Date.now());
  const sitemap = await readSiteFile("sitemap.xml");
  const feed = await readSiteFile("feed.xml");
  const homepage = await readSiteFile("index.html");
  for (const item of future) {
    assert.ok(!sitemap.includes(`/articles/${item.articleSlug}/`), `sitemap: ${item.articleSlug}`);
    assert.ok(!feed.includes(`/articles/${item.articleSlug}/`), `feed: ${item.articleSlug}`);
    assert.ok(!homepage.includes(`/articles/${item.articleSlug}/`), `homepage: ${item.articleSlug}`);
    const page = await readSiteFile(`articles/${item.articleSlug}/fa/index.html`);
    assert.match(page, /name="robots" content="noindex, nofollow"/, item.articleSlug);
  }
});

test("article schema credits Ali as author with localized headline", async () => {
  const page = await readSiteFile("articles/blitzscaling-book-summary/fa/index.html");
  assert.match(page, /"author":\{"@type":"Person","name":"Ali Sodeyfi"/);
  assert.match(page, /"headline":"خلاصه کتاب بلیتس‌اسکیلینگ/);
  assert.match(page, /"datePublished":"2026-12-09"/);
  assert.match(page, /"image":\{"@type":"ImageObject","url":"https:\/\/alisodeyfi\.ir\/assets\/ali-sodeyfi\.jpg"/);
});
