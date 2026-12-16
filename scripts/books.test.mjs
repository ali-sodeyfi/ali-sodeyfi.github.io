import assert from "node:assert/strict";
import test from "node:test";
import { languages, readSiteFile, readSiteJson, slugifyArticleTitle } from "./test-helpers.mjs";

// Guard test for the books section (2026-12-14): books are separate from
// articles — a trilingual /books/ index, a detailed page per published
// book, Antifragile featured first with its full breakdown, sections
// without real content omitted (no placeholder text), old article
// URLs intact.

async function fixtures() {
  const [catalog, overrides, details, sitemap] = await Promise.all([
    readSiteJson("data/article-catalog.json"),
    readSiteJson("content-overrides.json"),
    readSiteJson("data/book-details.json"),
    readSiteFile("sitemap.xml"),
  ]);
  const now = Date.now();
  const futureSlugs = new Set(
    overrides.publishing.queue
      .filter((item) => item.channel === "site" && item.status === "scheduled"
        && Date.parse(item.publishAt) > now)
      .map((item) => item.articleSlug),
  );
  const books = catalog
    .filter((article) => (article.bookTitle || article.contentType === "book-summary")
      && !futureSlugs.has(slugifyArticleTitle(article.title)))
    .map((article) => ({ article, slug: slugifyArticleTitle(article.title) }));
  return { books, details, sitemap };
}

test("books index lists published books, Antifragile featured first", async () => {
  const { books, sitemap } = await fixtures();
  assert.ok(books.length >= 4, `only ${books.length} published books`);
  for (const language of languages) {
    const html = await readSiteFile(`books/${language}/index.html`);
    assert.ok(html.includes(`<link rel="canonical" href="https://alisodeyfi.ir/books/${language}/" />`));
    assert.ok(sitemap.includes(`https://alisodeyfi.ir/books/${language}/`));
    const firstBookLink = html.indexOf("/books/antifragile/");
    assert.ok(firstBookLink > -1, `${language} antifragile listed`);
    for (const book of books) {
      assert.ok(html.includes(`/books/${book.slug}/${language}/`), `${language} lists ${book.slug}`);
      assert.ok(firstBookLink <= html.indexOf(`/books/${book.slug}/`), `${language} antifragile first`);
    }
  }
});

test("every published book has a detailed trilingual page; article URL intact", async () => {
  const { books, sitemap } = await fixtures();
  for (const book of books) {
    for (const language of languages) {
      const html = await readSiteFile(`books/${book.slug}/${language}/index.html`);
      assert.ok(html.includes(`<link rel="canonical" href="https://alisodeyfi.ir/books/${book.slug}/${language}/" />`));
      assert.ok(sitemap.includes(`https://alisodeyfi.ir/books/${book.slug}/${language}/`));
      assert.ok(html.includes('"@type":"Book"'), `${book.slug}/${language} Book schema`);
      assert.ok(html.includes(`/authors/`), `${book.slug}/${language} author link`);
      assert.ok(!html.includes("book-pending-note"), `${book.slug}/${language} no placeholder note`);
      assert.ok(!html.includes("هنوز منتشر نشده") && !html.includes("در نوبت تکمیل")
        && !html.includes("خلاصه کوتاه در کتابخانه") && !html.includes("منبع و صفحه ناشر"),
        `${book.slug}/${language} no placeholder wording`);
      const articleHtml = await readSiteFile(`articles/${book.slug}/${language}/index.html`);
      assert.ok(articleHtml.includes(`/books/${book.slug}/${language}/`), `${book.slug}/${language} article links to book page`);
    }
  }
});

test("Antifragile detail is complete and empty Ali take section is omitted", async () => {
  const { details } = await fixtures();
  assert.equal(details.antifragile.featured, true);
  assert.equal(details.antifragile.parts.length, 7);
  for (const language of languages) {
    assert.ok(details.antifragile.about[language].length >= 3);
    assert.ok(details.antifragile.keyIdeas[language].length >= 5);
    const html = await readSiteFile(`books/antifragile/${language}/index.html`);
    assert.ok(html.includes("book-parts"), `${language} parts rendered`);
    assert.ok(html.includes("book-key-ideas"), `${language} key ideas rendered`);
    assert.ok(!html.includes("book-ali-take"), `${language} no empty ali take section`);
  }
  const fa = await readSiteFile("books/antifragile/fa/index.html");
  assert.ok(fa.includes("پادشکننده"));
  assert.ok(!fa.includes("برداشت من"), "no empty برداشت من heading");
  // Parts are labelled بخش اول…بخش هفتم (never کتاب یکم…) and each opens
  // to a detailed summary while the one-line summary stays visible closed.
  for (const part of details.antifragile.parts) {
    for (const language of languages) {
      assert.ok(part.detail[language].length >= 3, `${language} part detail paragraphs`);
      assert.ok(part.detail[language].join(" ").length > 400, `${language} part detail is detailed`);
    }
  }
  assert.equal((fa.match(/<details class="book-part">/g) ?? []).length, 7, "seven expandable parts");
  assert.ok(fa.includes("بخش اول"), "first part labelled بخش اول");
  assert.ok(fa.includes("بخش هفتم"), "last part labelled بخش هفتم");
  assert.ok(!fa.includes("کتاب یکم"), "no کتاب یکم label");
});
