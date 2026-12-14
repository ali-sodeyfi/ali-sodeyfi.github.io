import assert from "node:assert/strict";
import test from "node:test";
import {
  languages,
  readSiteFile,
  readSiteJson,
  slugifyArticleTitle,
} from "./test-helpers.mjs";
import { getAuthorSlug } from "./generator/authors.mjs";
import { authorPhotos } from "./generator/author-photos.mjs";
import { access } from "node:fs/promises";

// Guard test for author profiles (2026-12-10): every catalog author has a
// trilingual profile, article bylines link to it with a licensed real
// portrait where documented in author-photos.mjs (initials avatar
// otherwise), no "Author" kicker sits above the name, profiles list only
// published articles, and profiles without a published article stay
// noindex and out of the sitemap.

async function fixtures() {
  const [catalog, overrides, sitemap] = await Promise.all([
    readSiteJson("data/article-catalog.json"),
    readSiteJson("content-overrides.json"),
    readSiteFile("sitemap.xml"),
  ]);
  const now = Date.now();
  const futureSlugs = new Set(
    overrides.publishing.queue
      .filter((item) => item.channel === "site" && item.status === "scheduled"
        && Date.parse(item.publishAt) > now)
      .map((item) => item.articleSlug),
  );
  const authors = new Map();
  for (const article of catalog) {
    const slug = getAuthorSlug(article.author);
    if (!authors.has(slug)) authors.set(slug, { name: article.author, slug, published: [], future: [] });
    const entry = authors.get(slug);
    (futureSlugs.has(slugifyArticleTitle(article.title)) ? entry.future : entry.published).push(article);
  }
  return { catalog, sitemap, futureSlugs, authors: [...authors.values()] };
}

test("every author has a trilingual profile with avatar, bio and article list", async () => {
  const { authors, sitemap } = await fixtures();
  assert.ok(authors.length > 100, `only ${authors.length} authors`);
  for (const author of authors) {
    for (const language of languages) {
      const html = await readSiteFile(`authors/${author.slug}/${language}/index.html`);
      const photo = authorPhotos[author.name];
      if (photo) {
        assert.ok(html.includes(`class="author-avatar author-avatar-large author-photo" src="/assets/authors/${photo.file}"`), `${author.slug}/${language} photo`);
        assert.ok(!html.includes(photo.licence), `${author.slug}/${language} no photo licence on profile`);
        assert.ok(!html.includes(photo.credit), `${author.slug}/${language} no photo credit on profile`);
        assert.ok(!html.includes(photo.source), `${author.slug}/${language} no photo source on profile`);
        assert.ok(html.includes(`class="image-credits-link" href="/image-credits/${language}/"`), `${author.slug}/${language} footer image credits link`);
      } else {
        assert.ok(html.includes('class="author-avatar author-avatar-large"'), `${author.slug}/${language} avatar`);
      }
      assert.ok(!html.includes('class="article-kicker"'), `${author.slug}/${language} no author kicker`);
      assert.ok(html.includes(author.name.replace(/&/g, "&amp;")), `${author.slug}/${language} name`);
      assert.ok(html.includes('class="author-profile-bio"'), `${author.slug}/${language} bio`);
      assert.ok(html.includes('"@type":"ProfilePage"'), `${author.slug}/${language} ProfilePage`);
      assert.ok(
        html.includes(`<link rel="canonical" href="https://alisodeyfi.ir/authors/${author.slug}/${language}/" />`),
        `${author.slug}/${language} canonical`,
      );
      for (const article of author.published) {
        const isBook = Boolean(article.bookTitle) || article.contentType === "book-summary";
        const expected = isBook
          ? `/books/${slugifyArticleTitle(article.title)}/${language}/`
          : `/articles/${slugifyArticleTitle(article.title)}/${language}/`;
        assert.ok(
          html.includes(expected),
          `${author.slug}/${language} missing published ${article.title}`,
        );
      }
      for (const article of author.future) {
        assert.ok(
          !html.includes(`/articles/${slugifyArticleTitle(article.title)}/`),
          `${author.slug}/${language} leaks future ${article.title}`,
        );
      }
      const inSitemap = sitemap.includes(`https://alisodeyfi.ir/authors/${author.slug}/${language}/`);
      if (author.published.length) {
        assert.ok(inSitemap, `${author.slug}/${language} should be in sitemap`);
        assert.ok(!html.includes("noindex"), `${author.slug}/${language} should be indexable`);
      } else {
        assert.ok(!inSitemap, `${author.slug}/${language} must stay out of sitemap`);
        assert.ok(html.includes("noindex, nofollow"), `${author.slug}/${language} must be noindex`);
      }
    }
  }
});

test("article bylines link avatar and author name to the profile", async () => {
  const { catalog } = await fixtures();
  for (const article of catalog) {
    const slug = slugifyArticleTitle(article.title);
    const authorSlug = getAuthorSlug(article.author);
    for (const language of languages) {
      const html = await readSiteFile(`articles/${slug}/${language}/index.html`);
      assert.ok(
        html.includes(`class="article-author-link" href="/authors/${authorSlug}/${language}/"`),
        `${slug}/${language} author link`,
      );
      const photo = authorPhotos[article.author];
      if (photo) {
        assert.ok(html.includes(`class="author-avatar author-photo" src="/assets/authors/${photo.file}"`), `${slug}/${language} byline photo`);
      } else {
        assert.ok(html.includes('class="author-avatar"'), `${slug}/${language} avatar`);
      }
    }
  }
});

test("documented author photos exist locally with source and licence", async () => {
  const entries = Object.entries(authorPhotos);
  assert.ok(entries.length > 0, "expected at least one licensed author photo");
  for (const [name, photo] of entries) {
    assert.ok(photo.file && photo.source && photo.licence && photo.credit, `${name} photo metadata`);
    await access(new URL(`../assets/authors/${photo.file}`, import.meta.url));
  }
});

test("photo credits live only on the separate image credits pages", async () => {
  for (const language of languages) {
    const html = await readSiteFile(`image-credits/${language}/index.html`);
    for (const [name, photo] of Object.entries(authorPhotos)) {
      assert.ok(html.includes(name.replace(/&/g, "&amp;")), `${language} credits ${name}`);
      assert.ok(html.includes(photo.credit), `${language} credits credit ${name}`);
      assert.ok(html.includes(photo.licence), `${language} credits licence ${name}`);
      assert.ok(html.includes(photo.source), `${language} credits source ${name}`);
    }
  }
});

test("homepage, archive cards and topic pages link author avatar and name", async () => {
  const { catalog, authors } = await fixtures();
  const published = catalog.find((article) => article.author === "Sam Altman");
  assert.ok(published, "Sam Altman article fixture");
  for (const language of languages) {
    const homepage = language === "fa" ? "index.html" : `${language}/index.html`;
    const html = await readSiteFile(homepage);
    assert.ok(html.includes(`class="article-card-author" href="/authors/sam-altman/${language}/"`), `${language} homepage author link`);
    assert.ok(html.includes(`src="/assets/authors/${authorPhotos["Sam Altman"].file}"`), `${language} homepage author photo`);
    assert.ok(!html.includes("Village Global"), `${language} homepage no photo credit`);
  }
  const topic = await readSiteFile("topics/building/fa/index.html");
  assert.ok(topic.includes('class="article-card-author" href="/authors/sam-altman/fa/"'), "topic author link");
  assert.ok(authors.length > 0);
});
