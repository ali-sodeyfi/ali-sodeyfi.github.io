import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = ["index.html", "en/index.html", "ar/index.html"];

test("homepages preload the font, defer the main script and offer a skip link", async () => {
  for (const page of pages) {
    const html = await readFile(new URL(`../${page}`, import.meta.url), "utf8");
    assert.match(html, /rel="preload"[^>]*Vazirmatn-variable\.woff2[^>]*as="font"/, page);
    assert.match(html, /<script defer src="[^"]*js\/00-core\.js/, page);
    assert.match(html, /class="skip-link" href="#top"/, page);
  }
});

test("stylesheet supports keyboard focus and reduced motion", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  assert.match(css, /\.skip-link:focus-visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});
