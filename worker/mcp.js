// Read-only MCP server for alisodeyfi.ir (Streamable HTTP, stateless).
// Public reading only: no auth, and no write/publish/delete tools exist.
// Content comes from data/mcp-content.json on the site itself, which the
// generator rebuilds from the catalog on every publishing run with
// published articles only; anything still future-dated at request time
// is dropped here as a second guard. See MCP_SETUP.md.

const SITE_URL = "https://alisodeyfi.ir";
const DEFAULT_DATA_URL = `${SITE_URL}/data/mcp-content.json`;
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const LANGUAGES = ["fa", "en", "ar"];
const MAX_BODY_BYTES = 32768;
const RATE_LIMIT_PER_MINUTE = 60;
const DATA_CACHE_MS = 5 * 60 * 1000;

let dataCache = { at: 0, value: null };
const rateBuckets = new Map();

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (path === "/" || path === "/health") {
      return json({
        ok: true,
        name: "alisodeyfi-mcp",
        description:
          "Read-only MCP server for alisodeyfi.ir: search and read published articles, book summaries and author profiles in Persian, English and Arabic.",
        endpoint: `${url.origin}/mcp`,
        transport: "streamable-http",
        tools: TOOLS.map((tool) => tool.name),
        site: SITE_URL,
      });
    }
    if (path !== "/mcp") return json({ ok: false, error: "Not found" }, 404);
    if (request.method !== "POST") {
      return json(
        { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Method not allowed: this stateless server accepts POST only." } },
        405,
        { Allow: "POST, OPTIONS" },
      );
    }
    if (!rateLimit(request)) {
      return json(
        { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Rate limit exceeded; retry in a minute." } },
        429,
        { "Retry-After": "60" },
      );
    }

    const contentType = (request.headers.get("Content-Type") ?? "").split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return rpcError(null, -32700, "Content-Type must be application/json.", 415);
    }
    const text = await request.text();
    if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
      return rpcError(null, -32600, "Request body too large.", 413);
    }
    let message;
    try {
      message = JSON.parse(text);
    } catch {
      return rpcError(null, -32700, "Parse error: body is not valid JSON.", 400);
    }

    const messages = Array.isArray(message) ? message : [message];
    if (!messages.length || messages.length > 10) {
      return rpcError(null, -32600, "Invalid request batch.", 400);
    }
    const responses = [];
    for (const item of messages) {
      const response = await handleMessage(item, env);
      if (response) responses.push(response);
    }
    if (!responses.length) return new Response(null, { status: 202, headers: corsHeaders() });
    return json(Array.isArray(message) ? responses : responses[0]);
  },
};

async function handleMessage(message, env) {
  if (!message || typeof message !== "object" || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcErrorBody(message?.id ?? null, -32600, "Invalid JSON-RPC request.");
  }
  const { id, method, params } = message;
  const isNotification = id === undefined || id === null;
  try {
    switch (method) {
      case "initialize": {
        const requested = params?.protocolVersion;
        return rpcResult(id, {
          protocolVersion: SUPPORTED_PROTOCOLS.includes(requested) ? requested : SUPPORTED_PROTOCOLS[0],
          capabilities: { tools: {} },
          serverInfo: { name: "alisodeyfi-mcp", version: "1.0.0" },
          instructions:
            "Read-only access to alisodeyfi.ir (Ali Sodeyfi's notes on building companies, marketplaces, growth and investment). Search in Persian, English or Arabic with search_content, then read full text with get_article/get_book. Always cite the returned site URL. Content is original summaries/adaptations; the sourceUrl field points to the original work.",
        });
      }
      case "notifications/initialized":
      case "notifications/cancelled":
        return null;
      case "ping":
        return rpcResult(id, {});
      case "tools/list":
        return rpcResult(id, { tools: TOOLS });
      case "tools/call": {
        const name = params?.name;
        const args = params?.arguments ?? {};
        if (typeof name !== "string" || !args || typeof args !== "object" || Array.isArray(args)) {
          return rpcErrorBody(id, -32602, "tools/call needs a tool name and an arguments object.");
        }
        const result = await callTool(name, args, env);
        return rpcResult(id, result);
      }
      default:
        return isNotification ? null : rpcErrorBody(id, -32601, `Method not found: ${method}`);
    }
  } catch (error) {
    if (error instanceof ToolError) {
      return rpcResult(id, {
        content: [{ type: "text", text: error.message }],
        isError: true,
      });
    }
    return rpcErrorBody(id, -32603, "Internal error.");
  }
}

class ToolError extends Error {}

const languageSchema = { type: "string", enum: LANGUAGES, description: "Response language: fa, en or ar. Default fa." };
const limitSchema = { type: "integer", minimum: 1, maximum: 20, description: "Maximum results (1-20). Default 10." };

const TOOLS = [
  {
    name: "search_content",
    description:
      "Search published articles, book summaries and authors on alisodeyfi.ir. Query may be Persian, English or Arabic; Persian/Arabic letter variants and ZWNJ are normalized. Returns titles, summaries and site URLs to cite.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search words, e.g. «اعتماد بازارگاه» or 'product market fit'." },
        type: { type: "string", enum: ["all", "article", "book", "author"], description: "Restrict to articles, books or authors. Default all." },
        language: languageSchema,
        limit: limitSchema,
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_article",
    description: "Get the full text of one published article by slug, with summary, takeaways, practical advice and the site URL to cite.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Article slug from search_content or latest_published." },
        language: languageSchema,
      },
      required: ["slug"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_book",
    description: "Get a published book summary by slug: full summary text plus, when available, the detailed book page content (about, part-by-part structure, key ideas, who should read it) and site URLs to cite.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Book slug from search_content or latest_published." },
        language: languageSchema,
      },
      required: ["slug"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_author",
    description: "Get an author profile by slug (from search_content): localized names, bio and their published articles/books with site URLs.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Author slug from search_content." },
        language: languageSchema,
      },
      required: ["slug"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_topics",
    description: "List the site's topic categories with published article/book counts and topic page URLs.",
    inputSchema: { type: "object", properties: { language: languageSchema } },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "latest_published",
    description: "List the most recently published articles and book summaries, newest first, with site URLs.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["all", "article", "book"], description: "Restrict to articles or books. Default all." },
        language: languageSchema,
        limit: limitSchema,
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

async function callTool(name, args, env) {
  const language = validLanguage(args.language);
  const data = await loadData(env);
  switch (name) {
    case "search_content": return toolResult(searchContent(data, args, language));
    case "get_article": return toolResult(getArticle(data, args, language, "article"));
    case "get_book": return toolResult(getArticle(data, args, language, "book"));
    case "get_author": return toolResult(getAuthor(data, args, language));
    case "list_topics": return toolResult(listTopics(data, language));
    case "latest_published": return toolResult(latestPublished(data, args, language));
    default: throw new ToolError(`Unknown tool: ${name}`);
  }
}

function toolResult(structured) {
  return {
    content: [{ type: "text", text: JSON.stringify(structured, null, 1) }],
    structuredContent: structured,
  };
}

async function loadData(env) {
  const now = Date.now();
  if (dataCache.value && now - dataCache.at < DATA_CACHE_MS) return dataCache.value;
  const response = await fetch(env.MCP_DATA_URL || DEFAULT_DATA_URL, {
    headers: { Accept: "application/json" },
    cf: { cacheTtl: 300, cacheEverything: true },
  });
  if (!response.ok) throw new ToolError("Site content is temporarily unavailable; retry shortly.");
  const raw = await response.json();
  const articles = (raw.articles ?? []).filter(
    (article) => !article.publishAt || Date.parse(article.publishAt) <= now,
  );
  const slugs = new Set(articles.map((article) => article.slug));
  const value = {
    generatedAt: raw.generatedAt ?? null,
    categories: raw.categories ?? [],
    articles,
    authors: (raw.authors ?? [])
      .map((author) => ({ ...author, articleSlugs: (author.articleSlugs ?? []).filter((slug) => slugs.has(slug)) }))
      .filter((author) => author.articleSlugs.length),
  };
  dataCache = { at: now, value };
  return value;
}

// --- tools ---

function articleUrl(article, language) {
  return article.type === "book"
    ? `${SITE_URL}/books/${article.slug}/${language}/`
    : `${SITE_URL}/articles/${article.slug}/${language}/`;
}

function articleCard(article, language) {
  return {
    slug: article.slug,
    type: article.type,
    title: article.seoTitle?.[language] || article.title,
    originalTitle: article.title,
    ...(article.bookTitle ? { bookTitle: article.bookTitle } : {}),
    author: article.author,
    category: article.category,
    year: article.year,
    publishAt: article.publishAt,
    summary: article.summary?.[language] ?? "",
    tags: article.tags?.[language] ?? [],
    url: articleUrl(article, language),
    sourceUrl: article.sourceUrl,
  };
}

function searchContent(data, args, language) {
  const query = validQuery(args.query);
  const type = validType(args.type, ["all", "article", "book", "author"]);
  const limit = validLimit(args.limit);
  const terms = normalize(query).split(" ").filter(Boolean);
  if (!terms.length) throw new ToolError("Query is empty after normalization.");

  const scored = [];
  if (type !== "author") {
    for (const article of data.articles) {
      if (type !== "all" && article.type !== type) continue;
      const score = scoreArticle(article, terms);
      if (score > 0) scored.push({ score, card: articleCard(article, language) });
    }
  }
  if (type === "all" || type === "author") {
    for (const author of data.authors) {
      const score = scoreText(
        [author.name, ...Object.values(author.names ?? {}), ...Object.values(author.bio ?? {})].join(" "),
        terms,
      );
      if (score > 0) {
        scored.push({
          score,
          card: {
            slug: author.slug,
            type: "author",
            title: author.names?.[language] || author.name,
            summary: author.bio?.[language] ?? "",
            publishedCount: author.articleSlugs.length,
            url: `${SITE_URL}/authors/${author.slug}/${language}/`,
          },
        });
      }
    }
  }
  scored.sort((a, b) => b.score - a.score);
  return {
    query,
    language,
    totalMatches: scored.length,
    results: scored.slice(0, limit).map((entry) => entry.card),
  };
}

function scoreArticle(article, terms) {
  const weighted = [
    [article.title, 8],
    [article.bookTitle ?? "", 8],
    [Object.values(article.seoTitle ?? {}).join(" "), 6],
    [article.author, 6],
    [Object.values(article.tags ?? {}).flat().join(" "), 4],
    [Object.values(article.summary ?? {}).join(" "), 3],
    [essayText(article.essay), 1],
  ];
  let score = 0;
  for (const [text, weight] of weighted) score += weight * scoreText(text, terms);
  // Prefer results matching every query term somewhere over partial hits.
  const combined = ` ${normalize(weighted.map(([text]) => text).join(" "))} `;
  if (terms.every((term) => combined.includes(term))) score += 25;
  return score;
}

function essayText(essay) {
  if (!essay) return "";
  return LANGUAGES.flatMap((language) => {
    const part = essay[language] ?? {};
    return [...(part.paragraphs ?? []), ...(part.takeaways ?? []), ...(part.advice ?? [])];
  }).join(" ");
}

function scoreText(text, terms) {
  const haystack = ` ${normalize(text)} `;
  let score = 0;
  for (const term of terms) if (haystack.includes(term)) score += 1;
  if (terms.length > 1 && haystack.includes(terms.join(" "))) score += terms.length;
  return score;
}

function getArticle(data, args, language, type) {
  const slug = validSlug(args.slug);
  const article = data.articles.find((entry) => entry.slug === slug);
  if (!article) throw new ToolError(`No published ${type} with slug "${slug}". Use search_content to find valid slugs.`);
  if (article.type !== type) {
    throw new ToolError(
      `"${slug}" is a ${article.type}, not a ${type}; use ${article.type === "book" ? "get_book" : "get_article"} instead.`,
    );
  }
  const essay = article.essay?.[language] ?? article.essay?.fa ?? null;
  const result = {
    ...articleCard(article, language),
    language,
    source: article.source,
    paragraphs: essay?.paragraphs ?? [],
    takeaways: essay?.takeaways ?? [],
    advice: essay?.advice ?? [],
    ...(article.aliTake?.[language] ? { aliTake: article.aliTake[language] } : {}),
    citeAs: articleUrl(article, language),
  };
  if (type === "book" && article.bookDetail) {
    const detail = article.bookDetail;
    result.bookDetail = {
      subtitle: detail.subtitle?.[language] ?? null,
      about: detail.about?.[language] ?? [],
      parts: (detail.parts ?? []).map((part) => ({
        title: part.title?.[language] ?? "",
        text: part.text?.[language] ?? "",
        detail: part.detail?.[language] ?? [],
      })),
      keyIdeas: detail.keyIdeas?.[language] ?? [],
      whoShouldRead: detail.whoShouldRead?.[language] ?? null,
    };
    result.summaryUrl = `${SITE_URL}/articles/${article.slug}/${language}/`;
  }
  return result;
}

function getAuthor(data, args, language) {
  const slug = validSlug(args.slug);
  const author = data.authors.find((entry) => entry.slug === slug);
  if (!author) throw new ToolError(`No author with slug "${slug}". Use search_content to find valid slugs.`);
  const bySlug = new Map(data.articles.map((article) => [article.slug, article]));
  return {
    slug: author.slug,
    name: author.names?.[language] || author.name,
    names: author.names,
    bio: author.bio?.[language] ?? "",
    url: `${SITE_URL}/authors/${author.slug}/${language}/`,
    works: author.articleSlugs
      .map((workSlug) => bySlug.get(workSlug))
      .filter(Boolean)
      .map((article) => articleCard(article, language)),
  };
}

function listTopics(data, language) {
  return {
    language,
    topics: data.categories.map((category) => {
      const inCategory = data.articles.filter((article) => article.category === category.id);
      return {
        id: category.id,
        label: category.label?.[language] ?? category.id,
        labels: category.label,
        articles: inCategory.filter((article) => article.type === "article").length,
        books: inCategory.filter((article) => article.type === "book").length,
        url: `${SITE_URL}/topics/${category.id}/${language}/`,
      };
    }),
  };
}

function latestPublished(data, args, language) {
  const type = validType(args.type, ["all", "article", "book"]);
  const limit = validLimit(args.limit);
  const dated = data.articles
    .filter((article) => type === "all" || article.type === type)
    .sort((a, b) => String(b.publishAt ?? "").localeCompare(String(a.publishAt ?? "")));
  return { language, results: dated.slice(0, limit).map((article) => articleCard(article, language)) };
}

// --- validation & normalization ---

function validLanguage(value) {
  if (value === undefined) return "fa";
  if (!LANGUAGES.includes(value)) throw new ToolError("language must be one of: fa, en, ar.");
  return value;
}

function validLimit(value) {
  if (value === undefined) return 10;
  if (!Number.isInteger(value) || value < 1 || value > 20) throw new ToolError("limit must be an integer between 1 and 20.");
  return value;
}

function validType(value, allowed) {
  if (value === undefined) return "all";
  if (!allowed.includes(value)) throw new ToolError(`type must be one of: ${allowed.join(", ")}.`);
  return value;
}

function validQuery(value) {
  if (typeof value !== "string" || !value.trim()) throw new ToolError("query must be a non-empty string.");
  if (value.length > 200) throw new ToolError("query is too long (max 200 characters).");
  return value.trim();
}

function validSlug(value) {
  if (typeof value !== "string" || !/^[a-z0-9][a-z0-9-]{0,199}$/.test(value)) {
    throw new ToolError("slug must be lowercase letters, digits and hyphens, as returned by search_content.");
  }
  return value;
}

// Persian/Arabic-insensitive normalization: Arabic letter variants fold to
// Persian forms, diacritics/tatweel drop, ZWNJ becomes a space, and
// Persian/Arabic digits become ASCII.
export function normalize(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/ـ/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/[ؤئ]/g, "ی")
    .replace(/[أإآ]/g, "ا")
    .replace(/‌/g, " ")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[^a-z0-9؀-ۿ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function rateLimit(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const minute = Math.floor(Date.now() / 60000);
  const key = `${ip}:${minute}`;
  const count = (rateBuckets.get(key) ?? 0) + 1;
  rateBuckets.set(key, count);
  if (rateBuckets.size > 10000) {
    for (const existing of rateBuckets.keys()) {
      if (!existing.endsWith(`:${minute}`)) rateBuckets.delete(existing);
    }
  }
  return count <= RATE_LIMIT_PER_MINUTE;
}

// --- JSON-RPC / HTTP helpers ---

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function rpcErrorBody(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function rpcError(id, code, message, status) {
  return json(rpcErrorBody(id, code, message), status);
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, MCP-Protocol-Version, Mcp-Session-Id, Last-Event-ID",
    "Access-Control-Expose-Headers": "Mcp-Session-Id",
  };
}

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(), ...extraHeaders },
  });
}
