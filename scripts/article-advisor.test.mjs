import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluateRuntime, languages, readHomepage, readSiteJson } from "./test-helpers.mjs";

const articleCatalog = await readSiteJson("data/article-catalog.json");
const { rankAdvisorArticles } = await evaluateRuntime({
  prelude: `let articleCatalog = ${JSON.stringify(articleCatalog)};`,
  slices: [
    ["const articleCategories =", "const currentScriptUrl ="],
    ["const advisorCategoryCues =", "function appendAdvisorMessage"],
  ],
  exports: ["rankAdvisorArticles"],
});

test("matches a Persian idea-validation challenge to idea articles", () => {
  const results = rankAdvisorArticles("نمی دانم ایده ام را چطور اعتبارسنجی کنم");
  assert.equal(results.length, 3);
  assert.equal(results[0].article.category, "ideas");
});

test("matches funding and team challenges to their topics", () => {
  assert.equal(rankAdvisorArticles("برای جذب سرمایه و تقسیم سهام مشکل داریم")[0].article.category, "funding");
  assert.equal(rankAdvisorArticles("تیم ما در تمرکز و اولویت بندی اختلاف دارد")[0].article.category, "leadership");
});

test("prioritizes first-customer guidance over general startup advice", () => {
  const results = rankAdvisorArticles("مشتری پیدا نمی کنم و نمی دانم از کجا شروع کنم");
  assert.equal(results[0].article.title, "How to Get Your First Customers");
  assert.equal(rankAdvisorArticles("كيف أجد العملاء الأوائل؟")[0].article.title, "How to Get Your First Customers");
});

test("recognizes English and Arabic phrasing without changing the article corpus", () => {
  assert.equal(rankAdvisorArticles("How can I validate my idea with users?")[0].article.category, "ideas");
  assert.equal(rankAdvisorArticles("كيف أقنع المستثمرين بجمع التمويل؟")[0].article.category, "funding");
  assert(articleCatalog.length > 50);
});

test("does not invent a match for empty or unrelated input", () => {
  assert.equal(rankAdvisorArticles(" ").length, 0);
  assert.equal(rankAdvisorArticles("cooking pasta recipe").length, 0);
});

for (const language of languages) {
  test(`${language} homepage contains the advisor form`, async () => {
    const html = await readHomepage(language);
    assert.match(html, /data-article-advisor/);
    assert.match(html, /data-advisor-form/);
    assert.match(html, /data-advisor-input/);
    assert.match(html, /data-advisor-log/);
    assert.match(html, /<button[^>]+type="submit"[^>]+data-advisor-submit/);
  });
}
