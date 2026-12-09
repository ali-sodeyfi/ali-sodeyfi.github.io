import test from "node:test";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { readdir, readFile, stat } from "node:fs/promises";
import { homepagePaths, readSiteFile, runtimeSource, siteRoot } from "./test-helpers.mjs";

// Performance budgets (gzip bytes unless noted), set from the
// 2026-12-09 audit with headroom. Tighten them when assets shrink;
// do not raise them to make a regression pass without an audit.
const budgets = {
  runtimeJsGzip: 40_000, // audit: ~23.4 KB
  styleBundleGzip: 18_000, // audit: ~13.4 KB
  homepageHtmlGzip: 45_000, // audit: ~37.8 KB (static archive cards)
  logoBytesEach: 55_000, // raw; largest is tekanesh.svg ~49.9 KB
  logoBytesTotal: 95_000, // raw; audit after optimization: ~87.9 KB
};

test("runtime modules gzip size stays within the agreed budget", async () => {
  const gzipped = gzipSync(await runtimeSource()).length;
  assert.ok(
    gzipped < budgets.runtimeJsGzip,
    `runtime modules gzip is ${gzipped} bytes; split data before growing further`,
  );
});

test("style bundle gzip size stays within budget", async () => {
  const gzipped = gzipSync(await readSiteFile("styles.css")).length;
  assert.ok(gzipped < budgets.styleBundleGzip, `styles.css gzip is ${gzipped} bytes`);
});

test("homepage HTML gzip size stays within budget", async () => {
  for (const page of homepagePaths) {
    const gzipped = gzipSync(await readSiteFile(page)).length;
    assert.ok(
      gzipped < budgets.homepageHtmlGzip,
      `${page} gzip is ${gzipped} bytes; archive cards grow with the catalog`,
    );
  }
});

test("logo assets stay within per-file and total budgets", async () => {
  const logosDir = new URL("assets/logos/", siteRoot);
  let total = 0;
  for (const name of await readdir(logosDir)) {
    if (!/\.(png|jpe?g|svg|webp)$/i.test(name)) continue;
    const { size } = await stat(new URL(name, logosDir));
    total += size;
    assert.ok(size < budgets.logoBytesEach, `${name} is ${size} bytes`);
  }
  assert.ok(total < budgets.logoBytesTotal, `logos total ${total} bytes`);
});

test("below-fold logo images are lazy-loaded", async () => {
  for (const page of homepagePaths) {
    const html = await readSiteFile(page);
    for (const img of html.matchAll(/<img[^>]*assets\/logos\/[^>]*>/g)) {
      assert.match(img[0], /loading="lazy"/, `${page}: ${img[0]}`);
    }
  }
});
