import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readRuntimeSource } from "./runtime-modules.mjs";

test("archive search input exists and filtering combines category and query", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const script = await readRuntimeSource(fileURLToPath(new URL("../", import.meta.url)));
  assert.match(html, /type="search" data-article-search/);
  assert.match(script, /data-search-text=/);
  assert.match(script, /matchesCategory && matchesQuery/);
  assert.match(script, /articleSearchInput\?\.addEventListener\("input"/);
  for (const label of ["جستجو در مقاله‌ها", "Search articles", "ابحث في المقالات"]) {
    assert.ok(script.includes(label), label);
  }
});
