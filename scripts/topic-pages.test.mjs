import test from "node:test";
import assert from "node:assert/strict";
import { categoryIds, languages, readSiteFile } from "./test-helpers.mjs";

test("topic pages exist for every category and language and are in the sitemap", async () => {
  const sitemap = await readSiteFile("sitemap.xml");
  for (const category of categoryIds) {
    for (const language of languages) {
      const html = await readSiteFile(`topics/${category}/${language}/index.html`);
      assert.match(html, /<h1>/, `${category}/${language}`);
      assert.ok(sitemap.includes(`https://alisodeyfi.ir/topics/${category}/${language}/`));
    }
  }
});
