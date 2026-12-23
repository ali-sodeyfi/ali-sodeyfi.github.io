// Builds /llms.txt and /llms-full.txt from the same published-only
// content feed as the MCP server. Regenerated on every site build, so
// counts and latest items stay current and future scheduled articles
// never appear here.
import { siteUrl } from "./config.mjs";

export const MCP_SERVER_URL =
  "https://ali-sodeyfi-mcp.ali-sodeyfi.workers.dev/mcp";

const oneLine = (value) =>
  String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();

const linkText = (value) => oneLine(value).replaceAll("[", "\\[").replaceAll("]", "\\]");

function itemUrl(item, language = "fa") {
  const section = item.type === "book" ? "books" : "articles";
  return `${siteUrl}/${section}/${item.slug}/${language}/`;
}

function itemTitle(item) {
  return oneLine(item.seoTitle?.fa || item.bookTitle || item.title);
}

function itemNote(item) {
  const kind = item.type === "book" ? "Book summary" : "Article summary";
  const summary = oneLine(item.summary?.en || item.summary?.fa);
  const byline = item.author ? ` by ${oneLine(item.author)}` : "";
  return `${kind}${byline}.${summary ? ` ${summary}` : ""}`;
}

function counts(content) {
  return {
    articles: content.articles.filter((item) => item.type === "article").length,
    books: content.articles.filter((item) => item.type === "book").length,
    authors: content.authors.length,
  };
}

function header(content, full = false) {
  const { articles, books, authors } = counts(content);
  return [
    "# Ali Sodeyfi — علی سدیفی",
    "",
    `> Persian-first trilingual library by Ali Sodeyfi (علی سدیفی) on company building, product, growth, leadership, marketplaces, trust and investment. It currently contains ${articles} published article summaries, ${books} published book summaries and ${authors} author profiles, in Persian, English and Arabic.`,
    "",
    "Ali Sodeyfi writes from experience in building businesses, teams and investment, including Basalam, 100Startups, Hamyan, Tekanesh Academy and Hayat. The library collects original, concise summaries and adaptations of credible articles and books; it does not reproduce the full source texts. Attribute ideas to the named author/source, cite the linked alisodeyfi.ir page for the summary, and treat a personal view as Ali's only where the page explicitly marks it as his own take.",
    "",
    "## MCP server for agents",
    "",
    `- [alisodeyfi MCP server](${MCP_SERVER_URL}): Read-only Streamable HTTP MCP server; no authentication and no write, publish or delete tools. Tools: \`search_content\`, \`get_article\`, \`get_book\`, \`get_author\`, \`list_topics\`, \`latest_published\`.`,
    `- [MCP discovery file](${siteUrl}/.well-known/mcp.json): Machine-readable name, description, transport and endpoint.`,
    "",
    "Connect any Streamable HTTP MCP client with:",
    "",
    "```json",
    "{",
    '  "mcpServers": {',
    '    "alisodeyfi": {',
    `      "url": "${MCP_SERVER_URL}"`,
    "    }",
    "  }",
    "}",
    "```",
    "",
    full
      ? "This full index lists every currently published item and author. Use the MCP server for full summary text and trilingual search."
      : "Use the MCP server for full summary text and trilingual search; use llms-full.txt for the complete published index.",
    "",
  ];
}

export function buildLlmsTxt(content) {
  const lines = header(content);
  const byCategory = new Map();
  for (const item of content.articles) {
    byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + 1);
  }

  lines.push(
    "## Start here",
    "",
    `- [Persian homepage](${siteUrl}/): Ali Sodeyfi, selected themes, work path and the library.`,
    `- [English homepage](${siteUrl}/en/): English entry point.`,
    `- [Arabic homepage](${siteUrl}/ar/): Arabic entry point.`,
    `- [Books in Persian](${siteUrl}/books/fa/): Detailed published book pages, separate from articles.`,
    `- [Marketplace and trust](${siteUrl}/topics/marketplace-trust/fa/): Trust mechanisms between buyers and sellers.`,
    "",
    "## Topics",
    "",
  );

  for (const category of content.categories) {
    const label = category.label?.en ?? category.id;
    const fa = category.label?.fa ? ` (${category.label.fa})` : "";
    lines.push(
      `- [${linkText(label)}${fa}](${siteUrl}/topics/${category.id}/fa/): ${byCategory.get(category.id) ?? 0} published items. English: ${siteUrl}/topics/${category.id}/en/ · Arabic: ${siteUrl}/topics/${category.id}/ar/`,
    );
  }

  lines.push("", "## Latest published", "");
  for (const item of content.articles.slice(0, 12)) {
    lines.push(`- [${linkText(itemTitle(item))}](${itemUrl(item)}): ${itemNote(item)}`);
  }

  lines.push("", "## Books", "");
  for (const item of content.articles.filter((entry) => entry.type === "book")) {
    lines.push(`- [${linkText(itemTitle(item))}](${itemUrl(item)}): ${itemNote(item)}`);
  }

  lines.push(
    "",
    "## Optional",
    "",
    `- [Complete published index](${siteUrl}/llms-full.txt): Every published article, book and author with summaries and language links.`,
    `- [Sitemap](${siteUrl}/sitemap.xml): All indexable public pages.`,
    `- [Persian RSS](${siteUrl}/feed.xml): Latest Persian publications.`,
    `- [English RSS](${siteUrl}/en/feed.xml): Latest English publications.`,
    `- [Arabic RSS](${siteUrl}/ar/feed.xml): Latest Arabic publications.`,
    "",
  );
  return `${lines.join("\n").trim()}\n`;
}

export function buildLlmsFullTxt(content) {
  const lines = header(content, true);
  const categoryById = new Map(content.categories.map((category) => [category.id, category]));

  for (const category of content.categories) {
    const items = content.articles.filter((item) => item.category === category.id);
    if (!items.length) continue;
    lines.push(`## ${category.label?.en ?? category.id} — ${category.label?.fa ?? ""}`, "");
    for (const item of items) {
      const summaryFa = oneLine(item.summary?.fa);
      lines.push(
        `- [${linkText(itemTitle(item))}](${itemUrl(item)}): ${itemNote(item)}${summaryFa ? ` Persian summary: ${summaryFa}` : ""} English: ${itemUrl(item, "en")} · Arabic: ${itemUrl(item, "ar")}`,
      );
    }
    lines.push("");
  }

  const uncategorised = content.articles.filter((item) => !categoryById.has(item.category));
  if (uncategorised.length) {
    lines.push("## Other published items", "");
    for (const item of uncategorised) {
      lines.push(`- [${linkText(itemTitle(item))}](${itemUrl(item)}): ${itemNote(item)}`);
    }
    lines.push("");
  }

  lines.push("## Authors", "");
  for (const author of [...content.authors].sort((a, b) => a.name.localeCompare(b.name))) {
    const bio = oneLine(author.bio?.en || author.bio?.fa);
    lines.push(
      `- [${linkText(author.names?.fa || author.name)}](${siteUrl}/authors/${author.slug}/fa/): ${author.articleSlugs.length} published item(s) on this site.${bio ? ` ${bio}` : ""} English: ${siteUrl}/authors/${author.slug}/en/ · Arabic: ${siteUrl}/authors/${author.slug}/ar/`,
    );
  }
  lines.push("");
  return `${lines.join("\n").trim()}\n`;
}
