import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("script.js", root), "utf8");
const start = source.indexOf("const articleCatalog =");
const end = source.indexOf("const articleEssaysUrl =");
assert(start > 0 && end > start, "Article catalog must exist in script.js");
const { articleCatalog } = vm.runInNewContext(
  source.slice(start, end) + ";({ articleCatalog })",
);
const articleEssays = JSON.parse(
  await readFile(new URL("data/article-essays.json", root), "utf8"),
);

test("every catalog article has its own essay in all three languages", () => {
  for (const article of articleCatalog) {
    const essay = articleEssays[article.title];
    assert(essay, `Missing essay for ${article.title}`);
    for (const language of ["fa", "en", "ar"]) {
      assert(essay[language]?.paragraphs?.length > 0, `${article.title} ${language} paragraphs`);
      assert(essay[language]?.takeaways?.length > 0, `${article.title} ${language} takeaways`);
    }
  }
});

test("essays are lazy-loaded from data file, not embedded in script.js", () => {
  assert(!source.includes("const articleEssays = {"), "essays must not be embedded");
  assert(source.includes('new URL("data/article-essays.json"'), "lazy fetch URL");
  assert(source.includes("loadArticleEssays()"), "lazy loader is wired into the reader");
});
