import assert from "node:assert/strict";
import { test } from "node:test";
import {
  categoryIds, languages, readSiteJson, slugifyArticleTitle,
} from "./test-helpers.mjs";

// Content-quality guard for the article catalog: every article must carry
// complete trilingual metadata so archive cards, search, feeds and topic
// pages never render a half-empty entry. Summaries and tags are checked for
// presence and sane shape only; editorial wording stays a human decision.
const catalog = await readSiteJson("data/article-catalog.json");
const essays = await readSiteJson("data/article-essays.json");

test("every article has complete core metadata", () => {
  const titles = new Set();
  const slugs = new Set();
  for (const article of catalog) {
    for (const field of ["title", "author", "source", "year", "url"]) {
      assert.equal(typeof article[field], "string", `${article.title}: ${field}`);
      assert(article[field].trim(), `${article.title}: empty ${field}`);
      assert.equal(article[field], article[field].trim(),
        `${article.title}: stray whitespace in ${field}`);
    }
    assert(categoryIds.includes(article.category),
      `${article.title}: unknown category ${article.category}`);
    assert.match(article.year, /^\d{4}$/, `${article.title}: year`);
    const year = Number(article.year);
    assert(year >= 1700 && year <= 2100, `${article.title}: implausible year`);
    assert(article.url.startsWith("https://"),
      `${article.title}: source URL must be https`);
    assert(!titles.has(article.title), `duplicate title ${article.title}`);
    titles.add(article.title);
    const slug = slugifyArticleTitle(article.title);
    assert(slug && !slugs.has(slug), `duplicate slug ${slug}`);
    slugs.add(slug);
    if (article.contentType === "book-summary") {
      assert(article.bookTitle?.trim(),
        `${article.title}: book summary without bookTitle`);
    }
  }
});

test("summaries are complete, trilingual and not duplicated", () => {
  for (const language of languages) {
    const seen = new Set();
    for (const article of catalog) {
      const summary = article.summary?.[language];
      assert.equal(typeof summary, "string",
        `${article.title}: missing ${language} summary`);
      assert(summary.length >= 40 && summary.length <= 320,
        `${article.title}: ${language} summary length ${summary.length}`);
      assert(!summary.includes("  "),
        `${article.title}: double space in ${language} summary`);
      assert(!seen.has(summary),
        `${article.title}: duplicated ${language} summary`);
      seen.add(summary);
    }
  }
  for (const article of catalog) {
    assert(!/[؀-ۿ]/.test(article.summary.en),
      `${article.title}: Arabic script in English summary`);
    assert(!/[پچگژ]/.test(article.summary.ar),
      `${article.title}: Persian letters in Arabic summary`);
  }
});

test("tags are balanced across languages with no duplicates", () => {
  for (const article of catalog) {
    const counts = languages.map((language) => article.tags?.[language]?.length);
    assert(counts.every((count) => count >= 3 && count <= 4),
      `${article.title}: tag counts ${counts}`);
    assert.equal(new Set(counts).size, 1,
      `${article.title}: tag counts differ across languages`);
    for (const language of languages) {
      const tags = article.tags[language];
      assert(tags.every((tag) => tag.trim() && tag === tag.trim()),
        `${article.title}: blank or padded ${language} tag`);
      assert.equal(new Set(tags.map((tag) => tag.toLowerCase())).size,
        tags.length, `${article.title}: duplicate ${language} tag`);
    }
  }
});

test("seo titles, when present, cover all three languages", () => {
  for (const article of catalog) {
    if (!article.seoTitle) continue;
    for (const language of languages) {
      assert(article.seoTitle[language]?.trim(),
        `${article.title}: seoTitle missing ${language}`);
    }
  }
});

test("every catalog article has a non-empty essay in all languages", () => {
  assert.equal(Object.keys(essays).length, catalog.length);
  for (const article of catalog) {
    const essay = essays[article.title];
    assert(essay, `${article.title}: missing essay`);
    for (const language of languages) {
      const paragraphs = essay[language]?.paragraphs;
      assert(Array.isArray(paragraphs) && paragraphs.length >= 2,
        `${article.title}: ${language} essay paragraphs`);
      assert(paragraphs.every((paragraph) => paragraph.trim().length >= 40),
        `${article.title}: stub paragraph in ${language} essay`);
    }
  }
});
