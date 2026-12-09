import test from "node:test";
import assert from "node:assert/strict";
import { homepagePaths, readSiteFile, styleSource } from "./test-helpers.mjs";

test("homepages preload the font, defer the main script and offer a skip link", async () => {
  for (const page of homepagePaths) {
    const html = await readSiteFile(page);
    assert.match(html, /rel="preload"[^>]*Vazirmatn-variable\.woff2[^>]*as="font"/, page);
    assert.match(html, /<script defer src="[^"]*js\/00-core\.js/, page);
    assert.match(html, /class="skip-link" href="#top"/, page);
  }
});

test("stylesheet supports keyboard focus and reduced motion", async () => {
  const css = await styleSource();
  assert.match(css, /\.skip-link:focus-visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});
