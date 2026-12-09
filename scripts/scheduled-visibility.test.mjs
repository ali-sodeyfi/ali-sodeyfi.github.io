import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("future scheduled articles are excluded from public indexes", async () => {
  const overrides = JSON.parse(
    await readFile(new URL("../content-overrides.json", import.meta.url), "utf8"));
  const future = (overrides.publishing?.queue ?? []).filter((item) =>
    item.channel === "site" && item.status === "scheduled"
    && Date.parse(item.publishAt) > Date.now());
  const sitemap = await readFile(new URL("../sitemap.xml", import.meta.url), "utf8");
  const feed = await readFile(new URL("../feed.xml", import.meta.url), "utf8");
  const homepage = await readFile(new URL("../index.html", import.meta.url), "utf8");
  for (const item of future) {
    assert.ok(!sitemap.includes(`/articles/${item.articleSlug}/`), `sitemap: ${item.articleSlug}`);
    assert.ok(!feed.includes(`/articles/${item.articleSlug}/`), `feed: ${item.articleSlug}`);
    assert.ok(!homepage.includes(`/articles/${item.articleSlug}/`), `homepage: ${item.articleSlug}`);
    const page = await readFile(
      new URL(`../articles/${item.articleSlug}/fa/index.html`, import.meta.url), "utf8");
    assert.match(page, /name="robots" content="noindex, nofollow"/, item.articleSlug);
  }
});

test("article schema credits Ali as author with localized headline", async () => {
  const page = await readFile(
    new URL("../articles/blitzscaling-book-summary/fa/index.html", import.meta.url), "utf8");
  assert.match(page, /"author":\{"@type":"Person","name":"Ali Sodeyfi"/);
  assert.match(page, /"headline":"خلاصه کتاب بلیتس‌اسکیلینگ/);
  assert.match(page, /"datePublished":"2026-12-09"/);
  assert.match(page, /"image":"https:\/\/alisodeyfi\.ir\/assets\/ali-sodeyfi\.jpg"/);
});
