// Link & navigation audit guards: fragment targets exist, new-tab links
// are rel-safe, no empty hrefs, and every indexable page is reachable by
// following internal links from a homepage (no orphan topic pages).
import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { categoryIds, homepagePaths, languages, readHomepage, readSiteFile, siteRootPath } from "./test-helpers.mjs";

const root = siteRootPath;

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".git") continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(path));
    else if (entry.name.endsWith(".html")) files.push(path);
  }
  return files;
}

let pagesPromise;
function loadPages() {
  pagesPromise ??= (async () => {
    const pages = new Map();
    for (const file of await htmlFiles(root)) {
      const html = await readFile(file, "utf8");
      pages.set(relative(root, file), {
        html,
        ids: new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])),
        anchors: [...html.matchAll(/<a\b([^>]*)>/g)].map((match) => match[1]),
      });
    }
    return pages;
  })();
  return pagesPromise;
}

function anchorHref(attrs) {
  return (attrs.match(/\bhref="([^"]*)"/) || [])[1];
}

function isInternal(href) {
  return href.startsWith("#") || href.startsWith("/") || href.startsWith(".")
    || href.startsWith("https://alisodeyfi.ir") || !/^https?:/.test(href);
}

function targetPage(fromRel, href) {
  let path = href.split("#")[0].split("?")[0];
  if (!path) return fromRel;
  if (path.startsWith("https://alisodeyfi.ir")) path = path.slice("https://alisodeyfi.ir".length) || "/";
  const absolute = path.startsWith("/") ? join(root, path) : resolve(dirname(join(root, fromRel)), path);
  let rel = relative(root, absolute);
  if (rel === "" || rel === ".") rel = "index.html";
  else if (!/\.[a-z0-9]+$/i.test(rel)) rel = join(rel, "index.html");
  return rel;
}

test("fragment links point at an existing id on the target page", async () => {
  const pages = await loadPages();
  const broken = [];
  for (const [rel, page] of pages) {
    for (const attrs of page.anchors) {
      const href = anchorHref(attrs);
      if (!href || !href.includes("#") || !isInternal(href)) continue;
      const fragment = decodeURIComponent(href.split("#")[1]);
      if (!fragment) continue;
      const target = pages.get(targetPage(rel, href));
      if (target && !target.ids.has(fragment)) broken.push(`${rel} -> ${href}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("no empty hrefs and every target=_blank link is rel-safe", async () => {
  const pages = await loadPages();
  const problems = [];
  for (const [rel, page] of pages) {
    for (const attrs of page.anchors) {
      const href = anchorHref(attrs);
      if (href === undefined) continue;
      if (href === "" || href === "#") problems.push(`${rel} empty href`);
      const target = (attrs.match(/\btarget="([^"]*)"/) || [])[1];
      const relAttr = (attrs.match(/\brel="([^"]*)"/) || [])[1] || "";
      if (target === "_blank" && !/noopener|noreferrer/.test(relAttr)) {
        problems.push(`${rel} unsafe _blank: ${href}`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test("every indexable page is reachable from a homepage (no orphans)", async () => {
  const pages = await loadPages();
  const visited = new Set(homepagePaths);
  const queue = [...homepagePaths];
  while (queue.length) {
    const current = queue.shift();
    for (const attrs of pages.get(current)?.anchors ?? []) {
      const href = anchorHref(attrs);
      if (!href || /^(mailto:|tel:|data:|javascript:)/.test(href) || !isInternal(href)) continue;
      const target = targetPage(current, href);
      if (pages.has(target) && !visited.has(target)) {
        visited.add(target);
        queue.push(target);
      }
    }
  }
  const orphans = [...pages.entries()]
    .filter(([rel, page]) => !visited.has(rel) && !/noindex/.test(page.html)
      && !/^google[0-9A-Za-z]+\.html$/.test(rel))
    .map(([rel]) => rel);
  assert.deepEqual(orphans, []);
});

test("each homepage links to all topic pages in its own language", async () => {
  for (const language of languages) {
    const html = await readHomepage(language);
    for (const categoryId of categoryIds) {
      assert.ok(
        html.includes(`href="/topics/${categoryId}/${language}/"`),
        `${language} homepage missing topic link ${categoryId}`,
      );
    }
  }
});

test("topic pages link to sibling topics and other languages", async () => {
  for (const language of languages) {
    for (const categoryId of categoryIds) {
      const html = await readSiteFile(`topics/${categoryId}/${language}/index.html`);
      for (const other of categoryIds.filter((id) => id !== categoryId)) {
        assert.ok(html.includes(`href="/topics/${other}/${language}/"`),
          `topics/${categoryId}/${language} missing sibling ${other}`);
      }
      for (const otherLanguage of languages.filter((item) => item !== language)) {
        assert.ok(html.includes(`href="/topics/${categoryId}/${otherLanguage}/"`),
          `topics/${categoryId}/${language} missing language ${otherLanguage}`);
      }
    }
  }
});
