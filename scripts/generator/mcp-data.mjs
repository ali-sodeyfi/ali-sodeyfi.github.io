// Builds data/mcp-content.json: the published-only content feed the
// read-only MCP worker (worker/mcp.js) serves to agents. Regenerated on
// every site build, so the daily publishing run refreshes it. Future
// scheduled articles are never included; the worker additionally drops
// anything whose publishAt is still in the future at request time.
import { siteUrl } from "./config.mjs";
import { collectAuthors, getAuthorBio, getAuthorDisplayName } from "./authors.mjs";
import { isBook } from "./books.mjs";

function approvedAliTake(article) {
  const take = article.aliTake;
  if (take?.status !== "approved") return null;
  const out = {};
  for (const language of ["fa", "en", "ar"]) {
    if (Array.isArray(take[language]) && take[language].length) out[language] = take[language];
  }
  return Object.keys(out).length ? out : null;
}

function publicBookDetail(detail) {
  if (!detail) return null;
  const { aliTake, ...rest } = detail;
  const take = approvedAliTake({ aliTake });
  return take ? { ...rest, aliTake: take } : rest;
}

export function buildMcpContent(data, queue, now = Date.now()) {
  const siteItems = new Map(
    queue
      .filter((item) => item.channel === "site" && item.articleSlug)
      .map((item) => [item.articleSlug, item]),
  );
  const isPublished = (slug) => {
    const item = siteItems.get(slug);
    if (!item) return true; // legacy articles published before the queue
    if (item.status === "published") return true;
    return item.status === "scheduled" && Date.parse(item.publishAt) <= now;
  };

  const articles = [];
  for (const article of data.articleCatalog) {
    const slug = data.getArticleSlug(article);
    if (!isPublished(slug)) continue;
    const item = siteItems.get(slug);
    articles.push({
      slug,
      title: article.title,
      ...(article.bookTitle ? { bookTitle: article.bookTitle } : {}),
      type: isBook(article) ? "book" : "article",
      category: article.category,
      author: article.author,
      source: article.source ?? null,
      year: article.year ?? null,
      sourceUrl: article.url ?? null,
      tags: article.tags ?? {},
      summary: article.summary ?? {},
      seoTitle: article.seoTitle ?? {},
      publishAt: item?.publishAt ?? null,
      essay: data.articleEssays[article.title] ?? null,
      bookDetail: isBook(article) ? publicBookDetail(data.bookDetails?.[slug]) : null,
      aliTake: approvedAliTake(article),
    });
  }
  articles.sort((a, b) => String(b.publishAt ?? "").localeCompare(String(a.publishAt ?? "")));

  const publishedSlugs = new Set(articles.map((article) => article.slug));
  const authors = collectAuthors(data)
    .map((author) => {
      const published = author.published.filter((article) =>
        publishedSlugs.has(data.getArticleSlug(article)));
      if (!published.length) return null;
      const scoped = { ...author, articles: published, published };
      return {
        slug: author.slug,
        name: author.name,
        names: {
          fa: getAuthorDisplayName(author.name, "fa"),
          en: author.name,
          ar: getAuthorDisplayName(author.name, "ar"),
        },
        bio: {
          fa: getAuthorBio(data, scoped, "fa"),
          en: getAuthorBio(data, scoped, "en"),
          ar: getAuthorBio(data, scoped, "ar"),
        },
        articleSlugs: published.map((article) => data.getArticleSlug(article)),
      };
    })
    .filter(Boolean);

  return {
    generatedAt: new Date(now).toISOString(),
    site: siteUrl,
    categories: data.articleCategories,
    articles,
    authors,
  };
}
