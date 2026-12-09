import test from "node:test";
import assert from "node:assert/strict";
import { homepagePaths, readSiteFile, styleSource } from "./test-helpers.mjs";

// Guard the responsive pass: viewport meta everywhere, media/long
// content cannot force horizontal overflow, form text avoids iOS
// focus zoom, and narrow headers shrink instead of clipping.

test("homepages declare a device-width viewport", async () => {
  for (const path of homepagePaths) {
    const html = await readSiteFile(path);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1" \/>/, path);
  }
});

test("media and long content cannot overflow horizontally", async () => {
  const css = await styleSource();
  assert.match(css, /img,\s*svg,\s*video,\s*iframe \{\s*max-width: 100%;/);
  assert.match(css, /\.article-body table,\s*\.article-body pre \{[^}]*overflow-x: auto;/);
  assert.match(css, /\.article-body a,[^}]*overflow-wrap: anywhere;/);
  const articleCss = await readSiteFile("article-page.css");
  assert.match(articleCss, /\.article-page-body table,[^}]*overflow-x: auto;/);
});

test("form text is at least 16px to avoid iOS focus zoom", async () => {
  const css = await styleSource();
  assert.match(
    css,
    /\.article-search input,\s*\.article-advisor-form textarea,\s*\.article-feedback-field textarea \{\s*font-size: 1rem;/,
  );
});

test("narrow headers and hero actions shrink instead of clipping", async () => {
  const css = await styleSource();
  assert.match(css, /@media \(max-width: 620px\) \{[^}]*\.brand,[^}]*min-width: 0;/s);
  assert.match(css, /@media \(max-width: 380px\) \{\s*\.hero-actions \{\s*grid-template-columns: 1fr;/);
  const articleCss = await readSiteFile("article-page.css");
  assert.match(articleCss, /@media \(max-width: 640px\) \{[\s\S]*\.article-page-brand \{\s*min-width: 0;/);
  assert.match(articleCss, /\.article-page-languages \{\s*flex: none;/);
});

test("breakpoints cover mobile, tablet and desktop widths", async () => {
  const css = await styleSource();
  for (const width of [360, 620, 900, 1100]) {
    assert.ok(css.includes(`@media (max-width: ${width}px)`), `missing ${width}px breakpoint`);
  }
  assert.ok(css.includes("overflow-x: clip"), "page must clip stray horizontal overflow");
});
