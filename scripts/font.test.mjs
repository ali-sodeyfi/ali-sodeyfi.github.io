import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readStyleSource } from "./style-modules.mjs";

test("Vazirmatn font file, preload and fallbacks stay intact", async () => {
  const font = await stat(new URL("../assets/fonts/Vazirmatn-variable.woff2", import.meta.url));
  assert.ok(font.size > 50_000, "font file must not be truncated or subset away");
  const css = await readStyleSource(fileURLToPath(new URL("../", import.meta.url)));
  assert.match(css, /@font-face \{[^}]*font-family: "Vazirmatn";[^}]*Vazirmatn-variable\.woff2[^}]*font-display: swap;/s);
  assert.match(css, /font-family: "Vazirmatn", Tahoma, "Segoe UI", Arial, sans-serif;/);
  for (const page of ["index.html", "en/index.html", "ar/index.html"]) {
    const html = await readFile(new URL(`../${page}`, import.meta.url), "utf8");
    assert.match(html, /rel="preload"[^>]*Vazirmatn-variable\.woff2[^>]*as="font"[^>]*crossorigin/, page);
  }
});
