import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateRuntime,
  homepagePaths,
  readHomepage,
  readSiteFile,
  runtimeSource,
} from "./test-helpers.mjs";

test("search normalizes Persian/Arabic variants, digits and ZWNJ", async () => {
  const { normalizeSearchText } = await evaluateRuntime({
    slices: [["function normalizeSearchText", "function renderArticleArchiveCards"]],
    exports: ["normalizeSearchText"],
  });
  assert.equal(normalizeSearchText("يك كتاب ۱۲٣"), "یک کتاب 123");
  assert.equal(normalizeSearchText("می‌شود"), "میشود");
  const script = await runtimeSource();
  assert.match(script, /queryTokens\.every\(\(token\) => searchText\.includes\(token\)\)/);
  assert.match(script, /articleNoResultsLabel/);
});

test("homepage forms label fields and link errors in all languages", async () => {
  for (const path of homepagePaths) {
    const html = await readSiteFile(path);
    assert.match(html, /<label class="article-search" for="article-search">/);
    assert.match(html, /id="article-search" name="q"[^>]*aria-controls="article-archive-list"[^>]*enterkeyhint="search"/);
    assert.match(html, /data-advisor-input[^>]*aria-describedby="article-advisor-error"/);
    assert.match(html, /type="submit" data-advisor-submit/);
    assert.match(html, /id="article-advisor-error" data-advisor-error/);
  }
  const script = await runtimeSource();
  assert.match(script, /advisorInput\.setAttribute\("aria-invalid", "true"\)/);
  assert.match(script, /data-feedback-message[^>]*maxlength="2000"[^>]*aria-describedby="article-feedback-status"/);
  assert.doesNotMatch(script, /data-advisor-submit\]\"\)\?\.addEventListener\("click"/);
});

test("admin login fields are named, described and digit-normalized", async () => {
  const html = await readSiteFile("admin/index.html");
  const script = await readSiteFile("admin/admin.js");
  assert.match(html, /name="phone"[^>]*aria-describedby="auth-status"/);
  assert.match(html, /name="code"[^>]*aria-describedby="auth-status"/);
  assert.match(html, /id="auth-status" data-auth-status/);
  assert.match(html, /data-raw-json[^>]*aria-label=/);
  assert.match(script, /normalizeDigits\(phoneInput\.value\.trim\(\)\)/);
  assert.match(script, /normalizeDigits\(codeInput\.value\.trim\(\)\)/);
});
