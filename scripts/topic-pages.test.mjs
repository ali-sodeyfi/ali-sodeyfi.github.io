import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("topic pages exist for every category and language and are in the sitemap", async () => {
  const sitemap = await readFile(new URL("../sitemap.xml", import.meta.url), "utf8");
  for (const category of ["ideas", "product", "growth", "funding", "building", "leadership"]) {
    for (const language of ["fa", "en", "ar"]) {
      const html = await readFile(
        new URL(`../topics/${category}/${language}/index.html`, import.meta.url), "utf8");
      assert.match(html, /<h1>/, `${category}/${language}`);
      assert.ok(sitemap.includes(`https://alisodeyfi.ir/topics/${category}/${language}/`));
    }
  }
});
