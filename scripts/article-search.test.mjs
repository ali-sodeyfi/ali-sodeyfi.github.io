import test from "node:test";
import assert from "node:assert/strict";
import { readHomepage, runtimeSource } from "./test-helpers.mjs";

test("archive search input exists and filtering combines category and query", async () => {
  const html = await readHomepage("fa");
  const script = await runtimeSource();
  assert.match(html, /type="search"[^>]*data-article-search/);
  assert.match(script, /data-search-text=/);
  assert.match(script, /matchesCategory && matchesQuery/);
  assert.match(script, /articleSearchInput\?\.addEventListener\("input"/);
  for (const label of ["جستجو در مقاله‌ها", "Search articles", "ابحث في المقالات"]) {
    assert.ok(script.includes(label), label);
  }
});
