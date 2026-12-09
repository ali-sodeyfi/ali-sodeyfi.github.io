import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("archive search input exists and filtering combines category and query", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const script = await readFile(new URL("../script.js", import.meta.url), "utf8");
  assert.match(html, /type="search" data-article-search/);
  assert.match(script, /data-search-text=/);
  assert.match(script, /matchesCategory && matchesQuery/);
  assert.match(script, /articleSearchInput\?\.addEventListener\("input"/);
  for (const label of ["جستجو در مقاله‌ها", "Search articles", "ابحث في المقالات"]) {
    assert.ok(script.includes(label), label);
  }
});
