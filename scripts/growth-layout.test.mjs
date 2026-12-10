import test from "node:test";
import assert from "node:assert/strict";
import { languages, readHomepage, readSiteFile } from "./test-helpers.mjs";
import { renderAliTake } from "./generator/article-page.mjs";
import { getTopicArticles, topicHubs } from "./generator/indexes.mjs";
import { isMarketplaceTrustArticle } from "./generator/helpers.mjs";

// Guard the growth layout: selected notes first (honestly labelled as
// upcoming, not fabricated articles), short work path, RSS-forward
// newsletter with an inactive form, library secondary, topic hubs, and
// "برداشت من" only from approved editorial data.

test("homepages lead with selected notes, then work, newsletter, library", async () => {
  for (const language of languages) {
    const html = await readHomepage(language);
    const order = ["selected", "work", "newsletter", "articles", "contact"]
      .map((id) => html.indexOf(`id="${id}"`));
    assert.ok(order.every((index) => index >= 0), `${language} missing section`);
    assert.deepEqual([...order].sort((a, b) => a - b), order, `${language} section order`);
    assert.ok(html.includes('class="selected-card"'), language);
    assert.equal(html.split('class="selected-card"').length - 1, 3, language);
    // Selected topics link to real topic archives in the same language.
    for (const topic of ["marketplace-trust", "leadership", "funding"]) {
      assert.ok(html.includes(`href="/topics/${topic}/${language}/"`),
        `${language} selected link ${topic}`);
    }
  }
  const fa = await readHomepage("fa");
  assert.ok(fa.includes("یادداشت‌هایی درباره ساختن"));
  assert.ok(fa.includes("من علی سدیفی‌ام"));
  for (const title of [
    "اعتماد محصول اصلی بازارگاه است",
    "تیم خوب را چطور می‌شناسم؟",
    "سرمایه فقط پول نیست",
  ]) {
    assert.ok(fa.includes(title), title);
  }
  // Honest labelling: upcoming topics, not published articles.
  assert.equal(fa.split("هنوز منتشر نشده").length - 1 >= 3, true);
  // Short work path: exactly the five named contexts, no EduTech card.
  const work = fa.slice(fa.indexOf('id="work"'), fa.indexOf('id="newsletter"'));
  for (const name of ["باسلام", "۱۰۰ استارتاپ", "همیان", "آکادمی تکانش", "حیاط"]) {
    assert.ok(work.includes(name), name);
  }
  assert.ok(!work.includes("EduTech"), "work path stays short");
});

test("newsletter form is inactive and stores nothing; RSS is prominent", async () => {
  for (const language of languages) {
    const html = await readHomepage(language);
    const feed = language === "fa" ? "/feed.xml" : `/${language}/feed.xml`;
    assert.ok(html.includes(`href="${feed}" data-rss-link`), `${language} RSS link`);
    const form = html.match(/<form class="newsletter-form"[\s\S]*?<\/form>/)?.[0] ?? "";
    assert.ok(form, `${language} newsletter form`);
    assert.ok(!/\baction=/.test(form), `${language} form must not submit anywhere`);
    assert.match(form, /id="newsletter-email"[^>]*disabled/);
    assert.match(form, /type="submit" disabled/);
  }
  const fa = await readHomepage("fa");
  assert.ok(fa.includes("فرم خبرنامه هنوز فعال نیست"));
  assert.ok(fa.includes("هیچ ایمیلی دریافت یا ذخیره نمی‌شود"));
});

test("aliTake renders only from approved editorial data", () => {
  assert.equal(renderAliTake({}, "fa", "برداشت من"), "");
  assert.equal(renderAliTake({ aliTake: { status: "draft", fa: ["نظر"] } }, "fa", "برداشت من"), "");
  assert.equal(renderAliTake({ aliTake: { status: "approved", fa: [] } }, "fa", "برداشت من"), "");
  assert.equal(renderAliTake({ aliTake: { status: "approved", en: ["x"] } }, "fa", "برداشت من"), "");
  const html = renderAliTake(
    { aliTake: { status: "approved", fa: ["برداشت تأییدشده <b>"] } }, "fa", "برداشت من");
  assert.ok(html.includes("برداشت من"));
  assert.ok(html.includes("برداشت تأییدشده &lt;b&gt;"), "escaped");
});

test("topic hubs cover the five reference topics with internal links", async () => {
  const hubs = ["building", "marketplace-trust", "growth", "leadership", "funding"];
  const sitemap = await readSiteFile("sitemap.xml");
  for (const hub of hubs) {
    assert.ok(topicHubs[hub], hub);
    for (const language of languages) {
      const html = await readSiteFile(`topics/${hub}/${language}/index.html`);
      assert.ok(html.includes(topicHubs[hub].label[language]), `${hub}/${language} label`);
      assert.ok(html.includes(topicHubs[hub].intro[language]), `${hub}/${language} intro`);
      assert.ok(html.includes(`<link rel="canonical" href="https://alisodeyfi.ir/topics/${hub}/${language}/" />`),
        `${hub}/${language} canonical`);
      assert.ok(html.includes('hreflang="x-default"'), `${hub}/${language} hreflang`);
      assert.ok(sitemap.includes(`https://alisodeyfi.ir/topics/${hub}/${language}/`),
        `${hub}/${language} sitemap`);
      for (const other of hubs.filter((id) => id !== hub)) {
        assert.ok(html.includes(`href="/topics/${other}/${language}/"`),
          `${hub}/${language} links ${other}`);
      }
    }
  }
});

test("marketplace-trust hub only lists matching published articles", () => {
  const data = {
    futureScheduledSlugs: new Set(["future-trust"]),
    getArticleSlug: (article) => article.slug,
    articleCatalog: [
      { slug: "trust-one", category: "product", title: "Trust", tags: {}, summary: { fa: "اعتماد" } },
      { slug: "future-trust", category: "product", title: "Trust later", tags: {}, summary: { fa: "اعتماد" } },
      { slug: "other", category: "growth", title: "Growth", tags: {}, summary: { fa: "رشد" } },
    ],
  };
  assert.deepEqual(
    getTopicArticles(data, "marketplace-trust").map((a) => a.slug), ["trust-one"]);
  assert.equal(isMarketplaceTrustArticle(data.articleCatalog[2]), false);
});
