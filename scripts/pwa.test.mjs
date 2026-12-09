import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { homepagePaths, readSiteFile, readSiteJson, siteRoot } from "./test-helpers.mjs";

// Guard the PWA/offline pass: installable manifest with real PNG icons,
// manifest + apple-touch-icon + theme-color on every page type, and a
// service worker that is network-first for pages/data and never caches
// admin, worker or the editable content-overrides file.

async function pngSize(path) {
  const buffer = await readFile(new URL(path, siteRoot));
  assert.equal(buffer.toString("ascii", 1, 4), "PNG", path);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

test("manifest is installable and its icons exist at declared sizes", async () => {
  const manifest = await readSiteJson("manifest.webmanifest");
  assert.equal(manifest.name.includes("علی سدیفی"), true);
  assert.ok(manifest.short_name);
  assert.equal(manifest.start_url, "/");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.theme_color, "#0e7068");
  assert.equal(manifest.background_color, "#f2f5ee");
  assert.equal(manifest.lang, "fa");
  assert.equal(manifest.dir, "rtl");

  const byPurpose = (purpose) =>
    manifest.icons.filter((icon) => icon.purpose === purpose);
  assert.ok(byPurpose("any").some((icon) => icon.sizes === "192x192"));
  assert.ok(byPurpose("any").some((icon) => icon.sizes === "512x512"));
  assert.ok(byPurpose("maskable").some((icon) => icon.sizes === "512x512"));
  for (const icon of manifest.icons) {
    assert.equal(icon.type, "image/png");
    const [width, height] = icon.sizes.split("x").map(Number);
    assert.deepEqual(await pngSize(icon.src.slice(1)), { width, height }, icon.src);
  }
  assert.deepEqual(await pngSize("assets/icons/apple-touch-icon.png"), {
    width: 180,
    height: 180,
  });
});

test("every page type links manifest, apple icon and theme-color", async () => {
  const pages = [
    ...homepagePaths,
    "404.html",
    "offline.html",
    "articles/blitzscaling-book-summary/fa/index.html",
    "topics/growth/fa/index.html",
  ];
  for (const path of pages) {
    const html = await readSiteFile(path);
    assert.match(html, /<link rel="manifest" href="[^"]*manifest\.webmanifest" \/>/, path);
    assert.match(html, /<link rel="apple-touch-icon" href="[^"]*apple-touch-icon\.png" \/>/, path);
    assert.match(html, /<meta name="theme-color" content="#0e7068" \/>/, path);
    if (!homepagePaths.includes(path)) {
      assert.match(html, /serviceWorker.*register\("\/service-worker\.js"\)/s, path);
    }
  }
  // Homepage registration lives in the runtime bundle, not inline.
  const app = await readSiteFile("js/09-app.js");
  assert.match(app, /navigator\.serviceWorker\.register\("\/service-worker\.js"\)/);
});

test("service worker precaches only existing shell paths", async () => {
  const sw = await readSiteFile("service-worker.js");
  const precache = [...sw.matchAll(/"(\/[^"]*)"/g)]
    .map((match) => match[1])
    .filter((path) => !path.endsWith("/feed.xml"));
  const shell = precache.slice(0, precache.indexOf("/js/09-app.js") + 1);
  assert.ok(shell.includes("/offline.html"));
  assert.ok(shell.includes("/assets/fonts/Vazirmatn-variable.woff2"));
  for (const path of shell) {
    const file = path === "/" ? "index.html" : path.slice(1);
    const target = file.endsWith("/") ? `${file}index.html` : file;
    await readFile(new URL(target, siteRoot)); // throws if missing
  }
});

test("service worker never caches admin, worker or editable overrides", async () => {
  const sw = await readSiteFile("service-worker.js");
  for (const excluded of ["/admin/", "/worker/", "/content-overrides.json"]) {
    assert.ok(sw.includes(`"${excluded}"`), excluded);
  }
  assert.match(sw, /request\.method !== "GET"/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
  // Pages/data network-first with offline fallback; no cache-first HTML.
  assert.match(sw, /request\.mode === "navigate"[\s\S]*networkFirst\(request, "\/offline\.html"\)/);
  assert.match(sw, /url\.pathname\.startsWith\("\/data\/"\)[\s\S]*networkFirst\(request\)/);
  assert.match(sw, /staleWhileRevalidate\(request\)/);
  // Old cache versions are dropped on activate.
  assert.match(sw, /key !== CACHE_NAME[\s\S]*caches\.delete\(key\)/);
});
