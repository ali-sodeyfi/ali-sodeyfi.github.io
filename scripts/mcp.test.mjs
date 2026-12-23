import assert from "node:assert/strict";
import test from "node:test";
import worker, { normalize } from "../worker/mcp.js";
import { readSiteFile } from "./test-helpers.mjs";

// Guard tests for the read-only MCP worker: protocol handshake, tool
// list contains no write tools, Persian/Arabic-normalized search works,
// future-scheduled content never leaks, and input validation rejects
// bad slugs/limits/languages.

const DATA = {
  generatedAt: "2026-12-23T00:00:00.000Z",
  categories: [
    { id: "growth", label: { fa: "رشد و مشتری", en: "Growth & customers", ar: "النمو والعملاء" } },
  ],
  articles: [
    {
      slug: "trust-in-marketplaces",
      title: "Trust in Marketplaces",
      type: "article",
      category: "growth",
      author: "Paul Graham",
      source: "Paul Graham",
      year: "2020",
      sourceUrl: "https://example.com/trust",
      tags: { fa: ["اعتماد", "بازارگاه"], en: ["trust"], ar: ["الثقة"] },
      summary: { fa: "اعتماد، محصول اصلی بازارگاه است.", en: "Trust is the product.", ar: "الثقة هي المنتج." },
      seoTitle: { fa: "اعتماد در بازارگاه", en: "Trust in Marketplaces", ar: "الثقة في الأسواق" },
      publishAt: "2026-12-20T06:00:00+03:30",
      essay: {
        fa: { paragraphs: ["بند اول درباره اعتماد."], takeaways: ["نکته"], advice: ["پیشنهاد"] },
        en: { paragraphs: ["First paragraph."], takeaways: [], advice: [] },
        ar: { paragraphs: ["فقرة."], takeaways: [], advice: [] },
      },
      bookDetail: null,
      aliTake: null,
    },
    {
      slug: "future-secret",
      title: "Future Secret",
      type: "article",
      category: "growth",
      author: "Paul Graham",
      tags: { fa: ["اعتماد"], en: [], ar: [] },
      summary: { fa: "نباید دیده شود", en: "", ar: "" },
      seoTitle: { fa: "آینده", en: "Future", ar: "" },
      publishAt: "2999-01-01T06:00:00+03:30",
      essay: { fa: { paragraphs: ["مخفی"], takeaways: [], advice: [] } },
      bookDetail: null,
      aliTake: null,
    },
  ],
  authors: [
    {
      slug: "paul-graham",
      name: "Paul Graham",
      names: { fa: "پل گراهام", en: "Paul Graham", ar: "بول غراهام" },
      bio: { fa: "بیو", en: "Bio", ar: "سيرة" },
      articleSlugs: ["trust-in-marketplaces", "future-secret"],
    },
  ],
};

async function rpc(method, params, id = 1) {
  const original = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify(DATA), { headers: { "Content-Type": "application/json" } });
  try {
    const response = await worker.fetch(
      new Request("https://mcp.example/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.7" },
        body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
      }),
      {},
    );
    return { status: response.status, body: await response.json() };
  } finally {
    globalThis.fetch = original;
  }
}

test("normalize folds Arabic variants, ZWNJ and digits", () => {
  assert.equal(normalize("اعتماد‌ي بازارگاه ۱۲۳"), "اعتماد ی بازارگاه 123");
  assert.equal(normalize("كتاب"), "کتاب");
});

test("initialize negotiates protocol and tools/list is read-only", async () => {
  const init = await rpc("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "t", version: "1" } });
  assert.equal(init.body.result.protocolVersion, "2025-03-26");
  assert.equal(init.body.result.serverInfo.name, "alisodeyfi-mcp");

  const list = await rpc("tools/list", {});
  const names = list.body.result.tools.map((tool) => tool.name);
  assert.deepEqual(names.sort(), [
    "get_article", "get_author", "get_book", "latest_published", "list_topics", "search_content",
  ]);
  for (const tool of list.body.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true, tool.name);
    assert.doesNotMatch(tool.name, /^(write|publish|delete|create|update|send)_/i);
  }
});

test("Persian search finds the article and never the future one", async () => {
  const search = await rpc("tools/call", {
    name: "search_content",
    arguments: { query: "اعتماد بازارگاه", language: "fa" },
  });
  const result = search.body.result.structuredContent;
  assert.equal(result.results[0].slug, "trust-in-marketplaces");
  assert.equal(result.results[0].url, "https://alisodeyfi.ir/articles/trust-in-marketplaces/fa/");
  assert.ok(!JSON.stringify(result).includes("future-secret"));

  const future = await rpc("tools/call", {
    name: "get_article",
    arguments: { slug: "future-secret" },
  });
  assert.equal(future.body.result.isError, true);
});

test("get_article returns full text with citation URL", async () => {
  const got = await rpc("tools/call", {
    name: "get_article",
    arguments: { slug: "trust-in-marketplaces", language: "fa" },
  });
  const result = got.body.result.structuredContent;
  assert.deepEqual(result.paragraphs, ["بند اول درباره اعتماد."]);
  assert.equal(result.citeAs, "https://alisodeyfi.ir/articles/trust-in-marketplaces/fa/");
});

test("validation rejects bad slug, limit, language and unknown tool", async () => {
  for (const [name, args] of [
    ["get_article", { slug: "../etc" }],
    ["search_content", { query: "اعتماد", limit: 99 }],
    ["search_content", { query: "اعتماد", language: "de" }],
    ["delete_article", { slug: "trust-in-marketplaces" }],
  ]) {
    const response = await rpc("tools/call", { name, arguments: args });
    assert.equal(response.body.result.isError, true, name);
  }
});

test("generated mcp-content.json holds published articles only", async () => {
  const content = JSON.parse(await readSiteFile("data/mcp-content.json"));
  const overrides = JSON.parse(await readSiteFile("content-overrides.json"));
  const future = new Set(
    overrides.publishing.queue
      .filter((item) => item.channel === "site" && item.status === "scheduled"
        && Date.parse(item.publishAt) > Date.now())
      .map((item) => item.articleSlug),
  );
  assert.ok(content.articles.length > 0);
  for (const article of content.articles) {
    assert.ok(!future.has(article.slug), `future article leaked: ${article.slug}`);
  }
  const generator = await readSiteFile("scripts/generate-article-pages.mjs");
  assert.match(generator, /mcp-content\.json/);
  assert.match(generator, /buildMcpContent/);
});
