import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  homepagePaths,
  languages,
  readSiteFile,
  runtimeSource,
  siteRootPath,
  styleSource,
} from "./test-helpers.mjs";

// Guard the 2026-12-09 semantic HTML audit: article pages jumped from the
// h1 straight to an h3 feedback heading (and back to an h2 for related
// articles), topic pages hid the language links inside the "other topics"
// nav landmark, and the admin language switcher claimed role="tablist"
// while its buttons are aria-pressed toggles, not tabs. The feedback
// heading stays h3 in the homepage reader, where it sits under the
// articles h2 next to the daily article h3.

async function generatedPages() {
  const pages = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.name.endsWith(".html") && !entry.name.startsWith("google")) {
        pages.push(path);
      }
    }
  }
  await walk(siteRootPath);
  return pages;
}

test("every page has one h1, one main and no skipped heading level", async () => {
  const pages = await generatedPages();
  assert.ok(pages.length > 1500, `expected the full page set, got ${pages.length}`);
  for (const path of pages) {
    const html = await readFile(path, "utf8");
    const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(
      (match) => ({ level: Number(match[1]), text: match[2].replace(/<[^>]+>/g, "").trim() }),
    );
    assert.equal(
      headings.filter((heading) => heading.level === 1).length,
      1,
      `${path} must have exactly one h1`,
    );
    assert.equal(headings[0]?.level, 1, `${path} first heading must be the h1`);
    let previous = 0;
    for (const heading of headings) {
      assert.ok(heading.text, `${path} has an empty h${heading.level}`);
      assert.ok(
        !(previous && heading.level > previous + 1),
        `${path} skips from h${previous} to h${heading.level} ("${heading.text.slice(0, 40)}")`,
      );
      previous = heading.level;
    }
    assert.equal(
      (html.match(/<main[\s>]/gi) ?? []).length,
      1,
      `${path} must have exactly one main landmark`,
    );
    const navs = [...html.matchAll(/<nav\b([^>]*)>/gi)];
    if (navs.length > 1) {
      for (const nav of navs) {
        assert.match(nav[1], /aria-label(ledby)?=/, `${path} has an unlabeled nav among several`);
      }
    }
  }
});

test("feedback heading level matches its page context and stays styled", async () => {
  for (const language of languages) {
    const article = await readSiteFile(`articles/7-powers/${language}/index.html`);
    assert.match(article, /<h2 id="article-feedback-title">/, `${language} article feedback is h2`);
    assert.doesNotMatch(article, /<h3 id="article-feedback-title">/);
    const topic = await readSiteFile(`topics/growth/${language}/index.html`);
    assert.equal(
      (topic.match(/<nav aria-label=/g) ?? []).length,
      2,
      `${language} topic page separates topic and language nav landmarks`,
    );
  }
  const runtime = await runtimeSource();
  assert.match(runtime, /<h3 id="article-feedback-title">/, "homepage reader feedback stays h3");
  const css = await styleSource();
  assert.match(css, /\.article-feedback h2,\s*\.article-feedback h3 \{/);
  assert.match(css, /\[dir="rtl"\] \.article-feedback h2,/);
});

test("form controls are labeled and ids/aria references resolve", async () => {
  const representative = [
    ...homepagePaths,
    "articles/7-powers/fa/index.html",
    "topics/growth/fa/index.html",
    "404.html",
    "offline.html",
    "admin/index.html",
  ];
  for (const page of representative) {
    const html = await readSiteFile(page);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${page} has duplicate ids`);
    for (const match of html.matchAll(/aria-(?:labelledby|describedby|controls)="([^"]+)"/g)) {
      for (const id of match[1].split(/\s+/)) {
        assert.ok(ids.includes(id), `${page} aria reference #${id} has no target`);
      }
    }
    // Controls wrapped in a <label> are labeled by that label; the rest
    // need aria-label(ledby) or a label[for] pointing at their id.
    const outsideLabels = html.replace(/<label\b[\s\S]*?<\/label>/gi, "");
    for (const match of outsideLabels.matchAll(/<(input|textarea|select)\b([^>]*)>/gi)) {
      const type = match[2].match(/type="([^"]+)"/)?.[1] ?? "text";
      if (["hidden", "submit", "button"].includes(type)) continue;
      const id = match[2].match(/id="([^"]+)"/)?.[1];
      const labeled =
        /aria-label(ledby)?=/.test(match[2]) ||
        (id && new RegExp(`<label[^>]*for="${id}"`).test(html));
      assert.ok(labeled, `${page} has an unlabeled ${match[1]}: ${match[2].trim().slice(0, 60)}`);
    }
    assert.doesNotMatch(html, /role="tablist"/, `${page} must not claim tablist without tabs`);
  }
});
