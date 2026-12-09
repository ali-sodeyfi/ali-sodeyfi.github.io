import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("script.js", root), "utf8");
const start = source.indexOf("const articleCatalog =");
const end = source.indexOf("const defaultArticleEssay =");
assert(start > 0 && end > start, "Article catalog and essays must exist");
const { articleCatalog, articleEssays } = vm.runInNewContext(
  source.slice(start, end) + ";({ articleCatalog, articleEssays })",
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
