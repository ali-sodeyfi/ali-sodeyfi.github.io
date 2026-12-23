import assert from "node:assert/strict";
import test from "node:test";
import { buildLlmsFullTxt, buildLlmsTxt, MCP_SERVER_URL } from "./generator/llms.mjs";
import { readSiteFile } from "./test-helpers.mjs";

// Guard tests for agent discovery: llms.txt follows the Markdown map
// convention, is generated from published-only MCP content, advertises
// the read-only MCP endpoint, and the official-registry metadata stays
// valid enough to publish under the alisodeyfi.ir namespace.

test("llms builders use only the supplied published content", () => {
  const content = {
    categories: [
      { id: "growth", label: { fa: "رشد و مشتری", en: "Growth & customers", ar: "النمو والعملاء" } },
    ],
    articles: [
      {
        slug: "published-one",
        title: "Published One",
        type: "article",
        category: "growth",
        author: "Example Author",
        summary: { fa: "خلاصه فارسی", en: "English summary.", ar: "ملخص" },
        seoTitle: { fa: "منتشرشده", en: "Published One", ar: "منشور" },
      },
      {
        slug: "published-book",
        title: "Published Book",
        type: "book",
        category: "growth",
        author: "Book Author",
        summary: { fa: "خلاصه کتاب", en: "Book summary.", ar: "ملخص الكتاب" },
        seoTitle: { fa: "کتاب منتشرشده", en: "Published Book", ar: "كتاب منشور" },
      },
    ],
    authors: [
      {
        slug: "example-author",
        name: "Example Author",
        names: { fa: "نویسنده نمونه", en: "Example Author", ar: "مؤلف" },
        bio: { fa: "بیو", en: "Bio.", ar: "سيرة" },
        articleSlugs: ["published-one"],
      },
    ],
  };

  for (const text of [buildLlmsTxt(content), buildLlmsFullTxt(content)]) {
    assert.match(text, /^# Ali Sodeyfi — علی سدیفی\n\n> /);
    assert.match(text, /1 published article summaries, 1 published book summaries and 1 author profiles/);
    assert.ok(text.includes(MCP_SERVER_URL));
    for (const tool of [
      "search_content", "get_article", "get_book",
      "get_author", "list_topics", "latest_published",
    ]) assert.ok(text.includes(`\`${tool}\``), tool);
    assert.ok(text.includes("https://alisodeyfi.ir/articles/published-one/fa/"));
    assert.ok(text.includes("https://alisodeyfi.ir/books/published-book/fa/"));
    assert.ok(!text.includes("future-secret"));
  }
  assert.ok(buildLlmsFullTxt(content).includes("https://alisodeyfi.ir/authors/example-author/fa/"));
});

test("generated llms files match published MCP content and exclude future items", async () => {
  const [llms, full, contentText, overridesText, generator] = await Promise.all([
    readSiteFile("llms.txt"),
    readSiteFile("llms-full.txt"),
    readSiteFile("data/mcp-content.json"),
    readSiteFile("content-overrides.json"),
    readSiteFile("scripts/generate-article-pages.mjs"),
  ]);
  const content = JSON.parse(contentText);
  const overrides = JSON.parse(overridesText);
  const articles = content.articles.filter((item) => item.type === "article").length;
  const books = content.articles.filter((item) => item.type === "book").length;

  for (const text of [llms, full]) {
    assert.match(text, /^# Ali Sodeyfi — علی سدیفی\n\n> /);
    assert.ok(text.includes(`${articles} published article summaries`));
    assert.ok(text.includes(`${books} published book summaries`));
    assert.ok(text.includes(`${content.authors.length} author profiles`));
    assert.ok(text.includes(MCP_SERVER_URL));
    assert.ok(text.includes("https://alisodeyfi.ir/.well-known/mcp.json"));
  }
  for (const item of content.articles) {
    const section = item.type === "book" ? "books" : "articles";
    assert.ok(full.includes(`https://alisodeyfi.ir/${section}/${item.slug}/fa/`), item.slug);
  }
  const future = overrides.publishing.queue.filter(
    (item) => item.channel === "site" && item.status === "scheduled"
      && Date.parse(item.publishAt) > Date.now(),
  );
  for (const item of future) {
    assert.ok(!llms.includes(`/${item.articleSlug}/`), `future leaked into llms.txt: ${item.articleSlug}`);
    assert.ok(!full.includes(`/${item.articleSlug}/`), `future leaked into llms-full.txt: ${item.articleSlug}`);
  }
  assert.match(generator, /buildLlmsTxt\(mcpContent\)/);
  assert.match(generator, /buildLlmsFullTxt\(mcpContent\)/);
});

test("official MCP registry metadata and domain proof are publishable", async () => {
  const server = JSON.parse(await readSiteFile("server.json"));
  assert.equal(server.name, "ir.alisodeyfi/alisodeyfi-mcp");
  assert.ok(server.description.length >= 1 && server.description.length <= 100);
  assert.match(server.version, /^\d+\.\d+\.\d+$/);
  assert.deepEqual(server.remotes, [{ type: "streamable-http", url: MCP_SERVER_URL }]);
  assert.equal(server.websiteUrl, "https://alisodeyfi.ir/");

  const proof = await readSiteFile(".well-known/mcp-registry-auth");
  assert.match(proof.trim(), /^v=MCPv1; k=ed25519; p=[A-Za-z0-9+/]+={0,2}$/);
  assert.ok(Buffer.byteLength(proof) <= 4096);
});
