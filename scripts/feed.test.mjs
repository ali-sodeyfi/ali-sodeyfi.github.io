import test from "node:test";
import assert from "node:assert/strict";
import { homepagePaths, languages, readSiteFile } from "./test-helpers.mjs";

test("RSS feeds exist per language and list articles newest first", async () => {
  for (const language of languages) {
    const xml = await readSiteFile(language === "fa" ? "feed.xml" : `${language}/feed.xml`);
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
  for (const page of homepagePaths) {
    const html = await readSiteFile(page);
    assert.match(html, /rel="alternate" type="application\/rss\+xml"[^>]*feed\.xml/, page);
  }
});
