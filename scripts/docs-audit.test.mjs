import test from "node:test";
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { readSiteFile, readSiteJson, siteRoot } from "./test-helpers.mjs";
import { runtimeModulePaths } from "./runtime-modules.mjs";
import { styleModulePaths } from "./style-modules.mjs";

// Guard documentation sync: README/ARCHITECTURE must describe the actual
// runtime/style modules and PWA, and the dated queue snapshot in
// CONTENT_AUTOMATION.md must match the catalog, queue, and test files.
// When a batch changes those numbers, update the snapshot in the same
// commit instead of weakening this test.

test("docs list every runtime and style module from the manifests", async () => {
  const [readme, architecture] = await Promise.all([
    readSiteFile("README.md"),
    readSiteFile("ARCHITECTURE.md"),
  ]);
  for (const path of [...runtimeModulePaths, ...styleModulePaths]) {
    assert.ok(architecture.includes(`\`${path}\``), `ARCHITECTURE.md missing ${path}`);
  }
  assert.match(readme, /ten ordered classic modules/);
  assert.match(readme, /ten ordered style modules/);
  assert.match(architecture, /concatenates the ten/);
  assert.ok(!/\bnine\b/.test(architecture), "stale nine-module claim");
});

test("docs describe the PWA caching contract", async () => {
  const [readme, architecture] = await Promise.all([
    readSiteFile("README.md"),
    readSiteFile("ARCHITECTURE.md"),
  ]);
  for (const doc of [readme, architecture]) {
    for (const term of [
      "manifest.webmanifest",
      "service-worker.js",
      "offline.html",
      "network-first",
      "stale-while-revalidate",
      "content-overrides.json",
      "CACHE_NAME",
    ]) {
      assert.ok(doc.includes(term), `missing ${term}`);
    }
  }
  assert.match(architecture, /## PWA \/ offline/);
  assert.match(architecture, /never\s+cached/);
});

test("queue snapshot in CONTENT_AUTOMATION matches catalog, queue, tests", async () => {
  const [content, catalog, overrides, scriptFiles] = await Promise.all([
    readSiteFile("CONTENT_AUTOMATION.md"),
    readSiteJson("data/article-catalog.json"),
    readSiteJson("content-overrides.json"),
    readdir(new URL("scripts/", siteRoot)),
  ]);
  const match = content.match(
    /<!-- docs-snapshot: catalog=(\d+) book-summaries=(\d+) scheduled-site=(\d+) scheduled-from=([\d-]+) scheduled-through=([\d-]+) test-files=(\d+) -->/,
  );
  assert.ok(match, "docs-snapshot comment missing");
  const [, catalogCount, bookSummaries, scheduledSite, from, through, testFiles] = match;

  const scheduled = overrides.publishing.queue
    .filter((item) => item.channel === "site" && item.status === "scheduled")
    .sort((a, b) => a.publishAt.localeCompare(b.publishAt));

  assert.equal(Number(catalogCount), catalog.length, "catalog count");
  assert.equal(
    Number(bookSummaries),
    catalog.filter((article) => article.contentType === "book-summary").length,
    "book summary count",
  );
  assert.equal(Number(scheduledSite), scheduled.length, "scheduled site count");
  assert.equal(from, scheduled[0].publishAt.slice(0, 10), "scheduled from");
  assert.equal(through, scheduled.at(-1).publishAt.slice(0, 10), "scheduled through");
  assert.equal(
    Number(testFiles),
    scriptFiles.filter((name) => name.endsWith(".test.mjs")).length,
    "test file count",
  );
});
