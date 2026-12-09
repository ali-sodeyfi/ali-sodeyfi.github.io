import assert from "node:assert/strict";
import { test } from "node:test";
import { languages, readSiteJson, runtimeSource } from "./test-helpers.mjs";

const source = await runtimeSource();
const articleCatalog = await readSiteJson("data/article-catalog.json");
const articleEssays = await readSiteJson("data/article-essays.json");

test("every catalog article has its own essay in all three languages", () => {
  for (const article of articleCatalog) {
    const essay = articleEssays[article.title];
    assert(essay, `Missing essay for ${article.title}`);
    for (const language of languages) {
      assert(essay[language]?.paragraphs?.length > 0, `${article.title} ${language} paragraphs`);
      assert(essay[language]?.takeaways?.length > 0, `${article.title} ${language} takeaways`);
    }
  }
});

test("essays are lazy-loaded from data file, not embedded in runtime modules", () => {
  assert(!source.includes("const articleEssays = {"), "essays must not be embedded");
  assert(source.includes('new URL("data/article-essays.json"'), "lazy fetch URL");
  assert(source.includes("loadArticleEssays()"), "lazy loader is wired into the reader");
  assert(!source.includes('"title": "Persuade xor Discover"'), "catalog must not be embedded");
  assert(source.includes('new URL("data/article-catalog.json"'), "catalog fetch URL");
});
