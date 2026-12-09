import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { languages, readSiteFile, runtimeSource, styleSource } from "./test-helpers.mjs";

// Guard the trilingual UI: complete dictionaries, correct scripts and
// digits per language, direction-aware alignment, and locale-consistent
// number/date formatting (fa-IR / en-US / ar-EG, matching og:locale).

async function loadTranslations() {
  const source = await readSiteFile("js/01-translations.js");
  return vm.runInNewContext(`${source}\ntranslations;`, {});
}

test("translation dictionaries have identical, non-empty keys", async () => {
  const translations = await loadTranslations();
  const reference = Object.keys(translations.fa).sort();
  for (const language of languages) {
    assert.deepEqual(Object.keys(translations[language]).sort(), reference, language);
    for (const [key, value] of Object.entries(translations[language])) {
      assert.ok(String(value).trim().length > 0, `${language}.${key} is empty`);
    }
  }
});

test("placeholders match across languages", async () => {
  const translations = await loadTranslations();
  for (const key of Object.keys(translations.fa)) {
    const placeholders = languages.map((language) =>
      [...String(translations[language][key]).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(","),
    );
    assert.ok(placeholders.every((item) => item === placeholders[0]), `${key}: ${placeholders}`);
  }
});

test("each language uses its own script and digits", async () => {
  const translations = await loadTranslations();
  for (const [key, value] of Object.entries(translations.fa)) {
    assert.ok(!/[0-9]/.test(value), `fa.${key} has Latin digits: ${value}`);
    assert.ok(!/[يك]/.test(value), `fa.${key} has Arabic yeh/kaf: ${value}`);
  }
  for (const [key, value] of Object.entries(translations.en)) {
    assert.ok(!/[\u0600-\u06FF]/.test(value), `en.${key} has Arabic script: ${value}`);
  }
  for (const [key, value] of Object.entries(translations.ar)) {
    assert.ok(!/[یکگچپژ]/.test(value), `ar.${key} has Persian-only letters: ${value}`);
    assert.ok(!value.includes("\u200c"), `ar.${key} has a zero-width non-joiner`);
  }
});

test("number and date formatting use full locales", async () => {
  const source = await runtimeSource();
  assert.ok(source.includes('"ar-EG"'), "Arabic formatting must use ar-EG (Arabic-Indic digits)");
  assert.ok(!/toLocaleString\(language\)/.test(source), "bare language tag loses digit system");
  assert.ok(!/DateTimeFormat\("ar"/.test(source), "bare ar locale loses digit system");
});

test("mobile alignment follows direction instead of forcing RTL", async () => {
  const css = await styleSource();
  assert.ok(css.includes("text-align: start"), "hero alignment should be direction-aware");
  assert.ok(
    !/(?<!\] )\.article-card-links \{\s*direction: rtl/.test(css),
    "card links must not force RTL on the English page",
  );
  assert.ok(css.includes('[dir="rtl"] .article-card-links'), "RTL card-link rule stays scoped");
});
