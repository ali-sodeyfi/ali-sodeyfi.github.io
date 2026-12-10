import assert from "node:assert/strict";
import test from "node:test";
import { runtimeModulePaths } from "./runtime-modules.mjs";
import { buildStyleBundle } from "./style-modules.mjs";
import { readSiteFile, runtimeSource, siteRootPath, styleSource } from "./test-helpers.mjs";

test("shared helpers are not self-recursive and dead calendar code stays removed", async () => {
  const script = await runtimeSource();
  const generator = await readSiteFile("scripts/generator/helpers.mjs");
  const styles = await styleSource();

  assert.match(script, /function getDictionary\(language\) \{\s+return translations\[language\] \?\? translations\.fa;/);
  assert.match(generator, /function getDictionary\(data, language\) \{\s+return data\.translations\[language\] \?\? data\.translations\.fa;/);
  assert.match(generator, /function getDirection\(language\) \{\s+return language === "en" \? "ltr" : "rtl";/);
  assert.ok(!script.includes("contentCalendar"), "dead calendar code must stay out of the runtime modules");
  assert.ok(!styles.includes("content-calendar"), "dead calendar styles must stay out of styles.css");
});

test("homepages load runtime modules deferred and in manifest order", async () => {
  for (const [path, prefix] of [["index.html", "./"], ["en/index.html", "../"], ["ar/index.html", "../"]]) {
    const html = await readSiteFile(path);
    const loaded = [...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map((m) => m[1]);
    assert.deepEqual(
      loaded,
      [...runtimeModulePaths.map((modulePath) => `${prefix}${modulePath}?v=20261209-modules`),
       "/site-config.js", "/js/site-tools.js"],
      path,
    );
  }
});

test("styles.css is the generated bundle of style modules in cascade order", async () => {
  const bundle = await readSiteFile("styles.css");
  assert.ok(!bundle.includes("@import"), "bundle must not reintroduce an @import chain");
  assert.equal(bundle, await buildStyleBundle(siteRootPath));
});

test("generator entry point stays a thin wiring layer over modules", async () => {
  const entry = await readSiteFile("scripts/generate-article-pages.mjs");
  assert.ok(entry.split("\n").length < 120, "entry point must stay small");
  for (const mod of ["helpers", "homepage", "site-data", "article-page", "indexes"]) {
    assert.match(entry, new RegExp(`from "\\./generator/${mod}\\.mjs"`), mod);
    const source = await readSiteFile(`scripts/generator/${mod}.mjs`);
    assert.ok(source.length > 0, mod);
  }
});
