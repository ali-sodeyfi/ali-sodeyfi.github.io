import test from "node:test";
import assert from "node:assert/strict";
import { homepagePaths, readSiteFile, styleSource } from "./test-helpers.mjs";

// Guard the dark/print audit pass. The site is a light-only design, so
// it must declare that consistently (CSS + meta) instead of letting
// browsers auto-darken it; print output must drop navigation and
// interactive widgets and lay articles out as plain paper text.

test("light-only color scheme is declared in CSS and page heads", async () => {
  const css = await styleSource();
  assert.match(css, /:root \{\s*color-scheme: light;/);
  for (const path of [...homepagePaths, "404.html"]) {
    const html = await readSiteFile(path);
    assert.match(html, /<meta name="color-scheme" content="light" \/>/, path);
  }
  // Generated article and topic pages carry the same declaration.
  const article = await readSiteFile("articles/blitzscaling-book-summary/fa/index.html");
  assert.match(article, /<meta name="color-scheme" content="light" \/>/);
  const topic = await readSiteFile("topics/growth/fa/index.html");
  assert.match(topic, /<meta name="color-scheme" content="light" \/>/);
});

test("no half-finished dark palette sneaks in without a full pass", async () => {
  const css = await styleSource();
  assert.ok(
    !/\@media \(prefers-color-scheme: dark\)/.test(css),
    "dark mode needs a full contrast pass over the hard-coded light colors first",
  );
  const articleCss = await readSiteFile("article-page.css");
  assert.ok(!/\@media \(prefers-color-scheme: dark\)/.test(articleCss));
});

test("print layout hides navigation and interactive widgets", async () => {
  const css = await styleSource();
  assert.match(css, /@page \{\s*margin: 18mm 16mm;/);
  assert.match(
    css,
    /@media print \{[\s\S]*\.site-header,[\s\S]*\.article-advisor,[\s\S]*\.article-feedback,[\s\S]*display: none !important;/,
  );
  const articleCss = await readSiteFile("article-page.css");
  assert.match(
    articleCss,
    /@media print \{[\s\S]*\.article-page-header,[\s\S]*\.article-related,[\s\S]*display: none !important;/,
  );
});

test("printed articles are plain paper text with readable source links", async () => {
  const css = await styleSource();
  assert.match(css, /@media print \{[\s\S]*body \{[^}]*background: #fff;[^}]*color: #000;/);
  assert.match(css, /\.article-body a\[href\^="http"\]::after \{\s*content: " \(" attr\(href\) "\)";/);
  assert.match(css, /\.article-body thead \{\s*display: table-header-group;/);
  assert.match(css, /p,\s*li \{\s*orphans: 3;\s*widows: 3;/);
  const articleCss = await readSiteFile("article-page.css");
  assert.match(articleCss, /@media print \{[\s\S]*\.article-page-card \{[^}]*border: none;[^}]*box-shadow: none;/);
  assert.match(articleCss, /\.article-page-body \{[^}]*max-width: none;/);
});
