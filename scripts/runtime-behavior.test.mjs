import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluateRuntime } from "./test-helpers.mjs";

// Behavioral coverage for the homepage runtime: these tests execute the
// real search/filter, reader and scheduling functions in a sandbox
// instead of only asserting that their source text exists.

const catalogFixture = [
  {
    title: "First Customers", author: "A", source: "S", year: 2024,
    category: "growth", url: "https://example.com/a",
    tags: { fa: ["مشتری"], en: ["customers"], ar: ["عملاء"] },
    summary: { fa: "خلاصه", en: "Find users", ar: "ملخص" },
  },
  {
    title: "Pricing <Basics>", author: "B", source: "S", year: 2023,
    category: "product", url: "https://example.com/b", contentType: "book-summary",
    tags: { en: ["pricing"] },
    summary: { en: "Charge money" },
  },
];

async function loadArchive() {
  const cards = [
    { dataset: { articleTopic: "growth", searchText: "first customers مشتری" }, hidden: false },
    { dataset: { articleTopic: "product", searchText: "pricing basics" }, hidden: false },
    { dataset: { articleTopic: "growth", searchText: "growth loops" }, hidden: false },
  ];
  const buttons = ["all", "growth", "product"].map((id) => ({
    dataset: { articleCategory: id },
    attrs: {},
    setAttribute(name, value) { this.attrs[name] = value; },
  }));
  const status = { innerHTML: "" };
  const runtime = await evaluateRuntime({
    prelude: `
      let articleCatalog = ${JSON.stringify(catalogFixture)};
      let selectedArticleCategory = "all";
      let articleSearchQuery = "";
      const setSearchQuery = (value) => { articleSearchQuery = value; };
      const getSelectedCategory = () => selectedArticleCategory;
      const replaceHistoryState = () => {};
      const getDictionary = () => ({
        articleAllTopicsLabel: "All topics",
        articleArchiveReadOnSiteLabel: "Read here",
        articleReadLabel: "Source",
        articleCountLabel: "{count} articles",
      });
      const getArticlePageUrl = (article, language) =>
        "https://alisodeyfi.ir/articles/" + article.title.toLowerCase().replace(/[^a-z]+/g, "-") + "/" + language + "/";
      const getArticleContentTypeLabel = (article) =>
        article.contentType === "book-summary" ? "Book summary" : "";
      const getArticleCredit = (article) => article.source + " · " + article.year;
      const escapeHtml = (value) => String(value).replace(/&/g, "&amp;")
        .replace(/</g, "&lt;").replace(/>/g, "&gt;");
    `,
    slices: [
      ["const articleCategories =", "const currentScriptUrl ="],
      ["function numberLocale", "function getTehranDate"],
      ["function getArticleCategory", "function renderArticles"],
    ],
    exports: [
      "filterArticleArchive", "renderArticleArchiveCards", "renderArticleFilters",
      "setSearchQuery", "getSelectedCategory",
    ],
    sandbox: {
      window: { history: { state: {}, replaceState() {} } },
      articleListContainer: { querySelectorAll: () => cards },
      articleFiltersContainer: { querySelectorAll: () => buttons },
      articleResultsStatus: status,
    },
  });
  return { ...runtime, cards, buttons, status };
}

test("archive filter combines category and search query", async () => {
  const { filterArticleArchive, setSearchQuery, cards, buttons, status } = await loadArchive();

  filterArticleArchive("growth", "en");
  assert.deepEqual(cards.map((card) => card.hidden), [false, true, false]);
  assert.equal(buttons[1].attrs["aria-pressed"], "true");
  assert.equal(buttons[0].attrs["aria-pressed"], "false");
  assert.match(status.innerHTML, /2 articles/);

  setSearchQuery("  CUSTOMERS ");
  filterArticleArchive("growth", "en");
  assert.deepEqual(cards.map((card) => card.hidden), [false, true, true]);

  setSearchQuery("pricing");
  filterArticleArchive("growth", "en");
  assert.deepEqual(cards.map((card) => card.hidden), [true, true, true]);
  assert.match(status.innerHTML, /0 articles/);

  setSearchQuery("");
  filterArticleArchive("all", "en");
  assert.deepEqual(cards.map((card) => card.hidden), [false, false, false]);
});

test("archive filter ignores an unknown category without changing state", async () => {
  const { filterArticleArchive, getSelectedCategory, cards } = await loadArchive();
  filterArticleArchive("growth", "en");
  filterArticleArchive("nope", "en");
  assert.equal(getSelectedCategory(), "growth");
  assert.deepEqual(cards.map((card) => card.hidden), [false, true, false]);
});

test("archive cards carry searchable text and filters carry counts", async () => {
  const { renderArticleArchiveCards, renderArticleFilters } = await loadArchive();
  const cards = renderArticleArchiveCards("en");
  assert.match(cards, /data-article-topic="growth" data-search-text="[^"]*مشتری/);
  assert.match(cards, /Pricing &lt;Basics&gt;/);
  assert.match(cards, /Book summary/);
  const filters = renderArticleFilters("en");
  assert.match(filters, /data-article-category="all"[^>]*aria-pressed="true"/);
  assert.match(filters, /data-article-category="growth"[^>]*>[\s\S]*?>1</);
});

async function loadReader() {
  return evaluateRuntime({
    prelude: `
      let articleEssays = {
        "Known Article": {
          fa: { paragraphs: ["پاراگراف اصلی"], takeaways: ["نکته اصلی"], advice: ["قدم اول"] },
          en: { paragraphs: ["Main paragraph"], takeaways: ["Main point"] },
        },
      };
      const email = "ali@example.com";
      const getDictionary = () => ({
        articleFeedbackUseful: "Useful", articleFeedbackQuestion: "Question",
        articleFeedbackDisagree: "Disagree", articleFeedbackLabel: "Feedback",
        articleFeedbackTitle: "What did it clarify?",
        articleFeedbackIntro: "Pick one", articleFeedbackPlaceholder: "Your note",
        articleFeedbackEmailHint: "Opens mail", articleFeedbackSubmit: "Send",
      });
      const getArticlePageUrl = (article, language) =>
        "https://alisodeyfi.ir/articles/x/" + language + "/";
      const getArticleSlug = () => "known-article";
      const readStoredValue = (key) =>
        key === "article-feedback:known-article:fa" ? "useful" : null;
    `,
    slices: [
      ["const defaultArticleEssay =", "function getDailyArticleIndex"],
      ["function escapeHtml", "function getArticleCategory"],
    ],
    exports: [
      "escapeHtml", "getArticleEssay", "renderArticleTags",
      "renderParagraphs", "renderArticleFeedback", "getArticleFeedbackKey",
    ],
  });
}

test("reader uses the article's own essay and expands it to the minimum", async () => {
  const { getArticleEssay } = await loadReader();
  const essay = getArticleEssay({ title: "Known Article", source: "S" }, "fa");
  assert.equal(essay.paragraphs[0], "پاراگراف اصلی");
  assert.ok(essay.paragraphs.length >= 5);
  assert.ok(essay.takeaways.length >= 5);
  assert.deepEqual([...essay.advice], ["قدم اول"]);
});

test("reader falls back to the default essay for unknown articles and languages", async () => {
  const { getArticleEssay } = await loadReader();
  const essay = getArticleEssay({ title: "Unknown", source: "S" }, "de");
  assert.ok(essay.paragraphs.length >= 4);
  assert.ok(essay.paragraphs[0].includes("founders"));
});

test("reader escapes HTML in tags, paragraphs and feedback", async () => {
  const { escapeHtml, renderArticleTags, renderParagraphs, renderArticleFeedback, getArticleFeedbackKey } =
    await loadReader();
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#039;&amp;&#039;&lt;/a&gt;");
  assert.match(renderArticleTags({ tags: { en: ["<b>tag</b>"] } }, "fa"), /&lt;b&gt;tag&lt;\/b&gt;/);
  assert.equal(renderParagraphs(["<script>"]), "<p>&lt;script&gt;</p>");
  const feedback = renderArticleFeedback({ title: 'Known "Article"' }, "fa");
  assert.match(feedback, /data-feedback-choice="useful"[^>]*aria-pressed="true"/);
  assert.match(feedback, /data-feedback-title="Known &quot;Article&quot;"/);
  assert.equal(getArticleFeedbackKey({ title: "Known Article" }, "fa"),
    "article-feedback:known-article:fa");
});

test("essays loader caches success and retries after failure", async () => {
  let calls = 0;
  const { loadArticleEssays } = await evaluateRuntime({
    prelude: `const siteScriptUrl = new URL("https://alisodeyfi.ir/");`,
    slices: [["const articleEssaysUrl", "const defaultArticleEssay ="]],
    exports: ["loadArticleEssays"],
    sandbox: {
      URL,
      fetch: async () => {
        calls += 1;
        if (calls === 1) return { ok: false, status: 503 };
        return { ok: true, json: async () => ({ A: { fa: {} } }) };
      },
    },
  });
  assert.equal(await loadArticleEssays(), null);
  assert.equal((await loadArticleEssays()).A.fa && true, true);
  assert.equal((await loadArticleEssays()).A.fa && true, true);
  assert.equal(calls, 2, "successful load must be cached");
});

async function loadScheduling() {
  return evaluateRuntime({
    prelude: `
      let articleCatalog = [{ title: "Alpha" }, { title: "Beta" }, { title: "Gamma" }];
      let publishingPlan = null;
      const setPlan = (value) => { publishingPlan = value; };
    `,
    slices: [
      ["function getDailyArticleIndex", "function getTehranDate"],
      ["function getArticleSlug", "function getArticleContentTypeLabel"],
      ["function isPlainObject", "async function loadContentOverrides"],
    ],
    exports: [
      "getDailyArticleIndex", "getLatestScheduledSiteArticleIndex",
      "normalizePublishingPlan", "setPlan",
    ],
  });
}

test("scheduling picks the latest due site article and ignores the rest", async () => {
  const { getLatestScheduledSiteArticleIndex, setPlan } = await loadScheduling();
  const past = new Date(Date.now() - 60_000).toISOString();
  const older = new Date(Date.now() - 3_600_000).toISOString();
  const future = new Date(Date.now() + 3_600_000).toISOString();
  setPlan({ queue: [
    { channel: "site", articleSlug: "alpha", publishAt: older, status: "published" },
    { channel: "site", articleSlug: "beta", publishAt: past, status: "scheduled" },
    { channel: "site", articleSlug: "gamma", publishAt: future, status: "scheduled" },
    { channel: "site", articleSlug: "gamma", publishAt: past, status: "draft" },
    { channel: "instagram", articleSlug: "gamma", publishAt: past, status: "published" },
  ]});
  assert.equal(getLatestScheduledSiteArticleIndex(), 1);

  setPlan({ queue: [
    { target: "site", articleSlug: "missing", publishAt: past, status: "published" },
  ]});
  assert.equal(getLatestScheduledSiteArticleIndex(), null);
});

test("daily article falls back to a stable in-range index without a plan", async () => {
  const { getDailyArticleIndex, setPlan } = await loadScheduling();
  setPlan(null);
  const first = getDailyArticleIndex();
  assert.ok(first >= 0 && first < 3);
  assert.equal(getDailyArticleIndex(), first);
});

test("publishing plan normalization drops invalid items and fills defaults", async () => {
  const { normalizePublishingPlan } = await loadScheduling();
  assert.equal(normalizePublishingPlan(null), null);
  assert.equal(normalizePublishingPlan([]), null);
  const plan = normalizePublishingPlan({
    queue: [
      { publishAt: "2026-12-10T06:00:00+03:30", articleSlug: "alpha" },
      { publishAt: "not-a-date", articleSlug: "beta" },
      "junk",
      { articleSlug: "gamma" },
    ],
  });
  assert.equal(plan.timezone, "Asia/Tehran");
  assert.equal(plan.queue.length, 1);
  assert.equal(plan.queue[0].channel, "site");
  assert.equal(plan.queue[0].status, "scheduled");
  assert.equal(plan.queue[0].articleSlug, "alpha");
});
