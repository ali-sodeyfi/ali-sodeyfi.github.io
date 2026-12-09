import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readRuntimeSource, runtimeModulePaths } from "./runtime-modules.mjs";
import { readStyleSource, styleModulePaths } from "./style-modules.mjs";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("shared helpers are not self-recursive and dead calendar code stays removed", async () => {
  const script = await readRuntimeSource(fileURLToPath(root));
  const generator = await readFile(new URL("scripts/generator/helpers.mjs", root), "utf8");
  const styles = await readStyleSource(fileURLToPath(root));

  assert.match(script, /function getDictionary\(language\) \{\s+return translations\[language\] \?\? translations\.fa;/);
  assert.match(generator, /function getDictionary\(data, language\) \{\s+return data\.translations\[language\] \?\? data\.translations\.fa;/);
  assert.match(generator, /function getDirection\(language\) \{\s+return language === "en" \? "ltr" : "rtl";/);
  assert.ok(!script.includes("contentCalendar"), "dead calendar code must stay out of the runtime modules");
  assert.ok(!styles.includes("content-calendar"), "dead calendar styles must stay out of styles.css");
});

test("homepages load runtime modules deferred and in manifest order", async () => {
  for (const [path, prefix] of [["index.html", "./"], ["en/index.html", "../"], ["ar/index.html", "../"]]) {
    const html = await readFile(new URL(path, root), "utf8");
    const loaded = [...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map((m) => m[1]);
    assert.deepEqual(
      loaded,
      runtimeModulePaths.map((modulePath) => `${prefix}${modulePath}?v=20261209-modules`),
      path,
    );
  }
});

test("styles.css imports style modules in manifest cascade order", async () => {
  const entry = await readFile(new URL("styles.css", root), "utf8");
  const imported = [...entry.matchAll(/@import url\("\.\/(css\/[^"?]+)(?:\?[^"]*)?"\);/g)].map((m) => m[1]);
  assert.deepEqual(imported, styleModulePaths);
});

test("generator entry point stays a thin wiring layer over modules", async () => {
  const entry = await readFile(new URL("scripts/generate-article-pages.mjs", root), "utf8");
  assert.ok(entry.split("\n").length < 120, "entry point must stay small");
  for (const mod of ["helpers", "homepage", "site-data", "article-page", "indexes"]) {
    assert.match(entry, new RegExp(`from "\\./generator/${mod}\\.mjs"`), mod);
    const source = await readFile(new URL(`scripts/generator/${mod}.mjs`, root), "utf8");
    assert.ok(source.length > 0, mod);
  }
});
