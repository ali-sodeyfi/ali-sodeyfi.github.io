import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const locales = { fa: "fa_IR", en: "en_US", ar: "ar_EG" };

test("topic pages carry localized description and og:locale in every language", async () => {
  for (const category of ["ideas", "product", "growth", "funding", "building", "leadership"]) {
    for (const [language, locale] of Object.entries(locales)) {
      const html = await readFile(
        new URL(`../topics/${category}/${language}/index.html`, import.meta.url), "utf8");
      assert.ok(html.includes(`<meta property="og:locale" content="${locale}" />`), `${category}/${language}`);
      const description = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] ?? "";
      assert.ok(description.length >= 50, `${category}/${language} description too short`);
      assert.ok(html.includes(`dir="${language === "en" ? "ltr" : "rtl"}"`), `${category}/${language}`);
    }
  }
});

test("localized homepages localize the article search label and placeholder", async () => {
  const expected = {
    en: ["Search articles", "Title, author, or topic…"],
    ar: ["ابحث في المقالات", "العنوان أو المؤلف أو الموضوع…"],
  };
  for (const [language, [label, placeholder]] of Object.entries(expected)) {
    const html = await readFile(new URL(`../${language}/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`aria-label="${label}"`), language);
    assert.ok(html.includes(`placeholder="${placeholder}"`), language);
  }
});

test("article meta descriptions stay within search-result length", async () => {
  const root = new URL("../articles/", import.meta.url);
  for (const slug of await readdir(root)) {
    for (const language of Object.keys(locales)) {
      let html;
      try {
        html = await readFile(new URL(`${slug}/${language}/index.html`, root), "utf8");
      } catch { continue; }
      const description = (html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] ?? "")
        .replace(/&#039;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      assert.ok(description.length > 0 && description.length <= 170, `${slug}/${language}: ${description.length}`);
      assert.ok(html.includes("og:locale:alternate"), `${slug}/${language}`);
    }
  }
});
