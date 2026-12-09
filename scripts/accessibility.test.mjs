import test from "node:test";
import assert from "node:assert/strict";
import { homepagePaths, readSiteFile, styleSource } from "./test-helpers.mjs";

// WCAG relative-luminance contrast ratio for two #rrggbb colours.
function contrastRatio(foreground, background) {
  const luminance = (hex) => {
    const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
    const [r, g, b] = channels.map((channel) =>
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [lighter, darker] = [luminance(foreground), luminance(background)]
    .sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function tokenValue(css, name) {
  // Last declaration wins in the cascade, mirroring the browser.
  const matches = [...css.matchAll(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`, "g"))];
  assert.ok(matches.length, `missing token ${name}`);
  return matches.at(-1)[1];
}

test("text colour tokens clear WCAG AA on every site background", async () => {
  const css = await styleSource();
  const backgrounds = [
    "--bg", "--paper", "--paper-soft", "--accent-soft", "--accent-warm-soft",
    "--accent-blue-soft", "--accent-gold-soft", "--accent-rose-soft",
  ].map((name) => tokenValue(css, name));
  const textTokens = [
    "--ink", "--muted", "--accent", "--accent-strong",
    "--accent-warm-text", "--accent-blue-text", "--accent-gold-text",
    "--accent-rose-text", "--muted-text",
  ];
  for (const name of textTokens) {
    const foreground = tokenValue(css, name);
    for (const background of backgrounds) {
      assert.ok(
        contrastRatio(foreground, background) >= 4.5,
        `${name} (${foreground}) on ${background} is below 4.5:1`,
      );
    }
  }
});

test("primary controls keep 44px touch targets", async () => {
  const css = await styleSource();
  assert.match(css, /\.main-nav a,\s*\.language-switcher button,\s*\.button,[\s\S]*?min-height: 2\.75rem;/);
  assert.match(css, /\.article-share-button \{\s*width: 2\.75rem;\s*height: 2\.75rem;/);
  assert.match(css, /\.article-search input \{ min-height: 2\.75rem; \}/);
  const articleCss = await readSiteFile("article-page.css");
  assert.match(articleCss, /\.article-page-languages a \{[\s\S]*?min-width: 2\.75rem;\s*min-height: 2\.75rem;/);
});

test("reduced motion and forced colours are supported", async () => {
  const css = await styleSource();
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?transform: none;/);
  assert.match(css, /@media \(forced-colors: active\) \{[\s\S]*?outline: 3px solid Highlight/);
  assert.match(css, /html \{ scroll-padding-top: 6\.5rem; \}/);
});

test("homepages have a focusable skip target and localized ARIA labels", async () => {
  const expected = {
    "index.html": ["ناوبری اصلی", 'aria-label="زبان"', 'aria-label="فارسی"'],
    "en/index.html": ["Main navigation", 'aria-label="Language"', 'aria-label="English"'],
    "ar/index.html": ["التنقل الرئيسي", 'aria-label="اللغة"', 'aria-label="العربية"'],
  };
  for (const page of homepagePaths) {
    const html = await readSiteFile(page);
    assert.match(html, /<main id="top" tabindex="-1">/, page);
    for (const label of expected[page]) assert.ok(html.includes(label), `${page}: ${label}`);
  }
});

test("article and topic pages have skip links and focusable mains", async () => {
  const article = await readSiteFile("articles/blitzscaling-book-summary/fa/index.html");
  assert.match(article, /<a class="skip-link" href="#top">رد شدن از ناوبری<\/a>/);
  assert.match(article, /<main class="article-page-main" id="top" tabindex="-1">/);
  assert.match(article, /<nav class="article-page-languages" aria-label="زبان">/);
  assert.match(article, /lang="en" hreflang="en" aria-label="English"/);
  const topic = await readSiteFile("topics/growth/fa/index.html");
  assert.match(topic, /<main class="topic-page-main" id="top" tabindex="-1"/);
});
