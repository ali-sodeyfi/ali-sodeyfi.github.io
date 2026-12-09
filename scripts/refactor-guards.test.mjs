import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("shared helpers are not self-recursive and dead calendar code stays removed", async () => {
  const script = await readFile(new URL("script.js", root), "utf8");
  const generator = await readFile(new URL("scripts/generate-article-pages.mjs", root), "utf8");
  const styles = await readFile(new URL("styles.css", root), "utf8");

  assert.match(script, /function getDictionary\(language\) \{\s+return translations\[language\] \?\? translations\.fa;/);
  assert.match(generator, /function getDictionary\(data, language\) \{\s+return data\.translations\[language\] \?\? data\.translations\.fa;/);
  assert.match(generator, /function getDirection\(language\) \{\s+return language === "en" \? "ltr" : "rtl";/);
  assert.ok(!script.includes("contentCalendar"), "dead calendar code must stay out of script.js");
  assert.ok(!styles.includes("content-calendar"), "dead calendar styles must stay out of styles.css");
});
