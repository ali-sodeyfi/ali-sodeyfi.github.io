import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("RSS feeds exist per language and list articles newest first", async () => {
  const feeds = { fa: "../feed.xml", en: "../en/feed.xml", ar: "../ar/feed.xml" };
  for (const [language, path] of Object.entries(feeds)) {
    const xml = await readFile(new URL(path, import.meta.url), "utf8");
    assert.match(xml, /<rss version="2\.0"/, language);
    assert.match(xml, new RegExp(`<language>${language}</language>`));
    const items = xml.match(/<item>/g) ?? [];
    assert.ok(items.length >= 90, `${language} feed has ${items.length} items`);
    assert.ok(xml.indexOf("blitzscaling-book-summary") < xml.indexOf("</channel>"));
    assert.ok(
      xml.indexOf("blitzscaling-book-summary") < xml.lastIndexOf("<item>"),
      "newest article should come first",
    );
  }
});

test("homepages advertise their RSS feed", async () => {
  for (const page of ["index.html", "en/index.html", "ar/index.html"]) {
    const html = await readFile(new URL(`../${page}`, import.meta.url), "utf8");
    assert.match(html, /rel="alternate" type="application\/rss\+xml"[^>]*feed\.xml/, page);
  }
});
