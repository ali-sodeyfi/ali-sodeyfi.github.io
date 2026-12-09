import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readRuntimeSource } from "./runtime-modules.mjs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const source = await readRuntimeSource(fileURLToPath(root));
const articleCatalog = JSON.parse(
  await readFile(new URL("data/article-catalog.json", root), "utf8"),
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

test("essays are lazy-loaded from data file, not embedded in runtime modules", () => {
  assert(!source.includes("const articleEssays = {"), "essays must not be embedded");
  assert(source.includes('new URL("data/article-essays.json"'), "lazy fetch URL");
  assert(source.includes("loadArticleEssays()"), "lazy loader is wired into the reader");
  assert(!source.includes('"title": "Persuade xor Discover"'), "catalog must not be embedded");
  assert(source.includes('new URL("data/article-catalog.json"'), "catalog fetch URL");
});
