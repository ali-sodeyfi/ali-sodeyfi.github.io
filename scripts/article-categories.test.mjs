import assert from "node:assert/strict";
import { test } from "node:test";
import {
  countOccurrences, evaluateRuntime, languages, readHomepage, readSiteJson,
  slugifyArticleTitle,
} from "./test-helpers.mjs";

const { articleCategories } = await evaluateRuntime({
  slices: [["const articleCategories =", "const currentScriptUrl ="]],
  exports: ["articleCategories"],
});
const articleCatalog = await readSiteJson("data/article-catalog.json");
const overrides = await readSiteJson("content-overrides.json");
const futureSlugs = new Set((overrides.publishing?.queue ?? [])
  .filter((item) => item.channel === "site" && item.status === "scheduled"
    && Date.parse(item.publishAt) > Date.now())
  .map((item) => item.articleSlug));
const visibleCatalog = articleCatalog.filter(
  (article) => !futureSlugs.has(slugifyArticleTitle(article.title)),
);
const categoryIds = new Set(articleCategories.map((category) => category.id));

test("topic IDs are unique and every topic is named in all three languages", () => {
  assert.equal(categoryIds.size, articleCategories.length);
  assert(!categoryIds.has("all"), "all is reserved for the reset filter");
  for (const category of articleCategories) {
    assert.match(category.id, /^[a-z]+$/);
    for (const language of languages) {
      assert(category.label[language]?.trim());
    }
  }
});

test("every article has exactly one valid topic and no topic is empty", () => {
  for (const article of articleCatalog) {
    assert(categoryIds.has(article.category), article.title);
  }
  const counts = articleCategories.map((category) =>
    articleCatalog.filter((article) => article.category === category.id).length,
  );
  assert(counts.every((count) => count > 0));
  assert.equal(counts.reduce((sum, count) => sum + count, 0), articleCatalog.length);
});

for (const language of languages) {
  test(`generated ${language} homepage retains every published article and its topic without JavaScript`, async () => {
    const html = await readHomepage(language);
    const archive = html.split("<!-- STATIC_ARTICLE_LINKS_START -->")[1]
      ?.split("<!-- STATIC_ARTICLE_LINKS_END -->")[0];
    assert(archive);
    assert.equal((archive.match(/data-article-topic="/g) ?? []).length, visibleCatalog.length);
    for (const category of articleCategories) {
      const count = visibleCatalog.filter((article) => article.category === category.id).length;
      assert.equal(countOccurrences(archive, `data-article-topic="${category.id}"`), count);
      const label = category.label[language].replaceAll("&", "&amp;");
      assert.equal(countOccurrences(archive, `class="article-category-label">${label}</span>`), count);
    }
    assert.equal((archive.match(new RegExp(`/articles/[^"]+/${language}/"`, "g")) ?? []).length, visibleCatalog.length * 2);
    assert(!archive.includes("undefined"));
  });
}
