import test from "node:test";
import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import { homepagePaths, readSiteFile, siteRoot, styleSource } from "./test-helpers.mjs";

test("Vazirmatn font file, preload and fallbacks stay intact", async () => {
  const font = await stat(new URL("assets/fonts/Vazirmatn-variable.woff2", siteRoot));
  assert.ok(font.size > 50_000, "font file must not be truncated or subset away");
  const css = await styleSource();
  assert.match(css, /@font-face \{[^}]*font-family: "Vazirmatn";[^}]*Vazirmatn-variable\.woff2[^}]*font-display: swap;/s);
  assert.match(css, /font-family: "Vazirmatn", Tahoma, "Segoe UI", Arial, sans-serif;/);
  for (const page of homepagePaths) {
    const html = await readSiteFile(page);
    assert.match(html, /rel="preload"[^>]*Vazirmatn-variable\.woff2[^>]*as="font"[^>]*crossorigin/, page);
  }
});
