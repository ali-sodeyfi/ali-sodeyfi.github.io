#!/usr/bin/env node

// Static-site generator entry point. Rendering lives in
// scripts/generator/ (config, helpers, homepage, site-data,
// article-page, indexes); this file only wires inputs to outputs.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getSitemapDates, validateSitemapDate } from "./sitemap-dates.mjs";
import { readRuntimeSource } from "./runtime-modules.mjs";
import { buildStyleBundle } from "./style-modules.mjs";
import { cleanTrailingWhitespace } from "./generator/helpers.mjs";
import { injectStaticArticleLinks, renderLocalizedHomepage } from "./generator/homepage.mjs";
import { getSiteData } from "./generator/site-data.mjs";
import { getPageHtml } from "./generator/article-page.mjs";
import { buildFeed, buildSitemap, getTopicPageHtml } from "./generator/indexes.mjs";
import { collectAuthors, getAuthorPageHtml, getImageCreditsPageHtml } from "./generator/authors.mjs";
import { collectBooks, getBookPageHtml, getBooksIndexHtml } from "./generator/books.mjs";
import { authorPhotos } from "./generator/author-photos.mjs";
import { buildMcpContent } from "./generator/mcp-data.mjs";
import { buildLlmsFullTxt, buildLlmsTxt } from "./generator/llms.mjs";

const siteRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const scriptPath = join(siteRoot, "js");
const essaysPath = join(siteRoot, "data", "article-essays.json");
const catalogPath = join(siteRoot, "data", "article-catalog.json");
const articleRoot = join(siteRoot, "articles");
const sitemapPath = join(siteRoot, "sitemap.xml");
const homepagePath = join(siteRoot, "index.html");

async function main() {
  const source = await readRuntimeSource(siteRoot);
  const homepageSource = await readFile(homepagePath, "utf8");
  const articleEssays = JSON.parse(await readFile(essaysPath, "utf8"));
  const articleCatalog = JSON.parse(await readFile(catalogPath, "utf8"));
  const data = getSiteData(source, articleEssays, articleCatalog, scriptPath);
  data.bookDetails = JSON.parse(await readFile(join(siteRoot, "data", "book-details.json"), "utf8"));
  const overrides = JSON.parse(await readFile(join(siteRoot, "content-overrides.json"), "utf8"));
  const queue = overrides?.publishing?.queue ?? [];
  const now = Date.now();
  data.futureScheduledSlugs = new Set(queue
    .filter((item) => item.channel === "site" && item.status === "scheduled"
      && Date.parse(item.publishAt) > now)
    .map((item) => item.articleSlug));
  data.publishDates = new Map(queue
    .filter((item) => item.channel === "site" && item.articleSlug && item.publishAt)
    .map((item) => [item.articleSlug, item.publishAt.slice(0, 10)]));
  const buildDate = validateSitemapDate(process.env.SITEMAP_LASTMOD ?? new Date().toISOString().slice(0, 10));

  const mcpContent = buildMcpContent(data, queue, now);
  await writeFile(join(siteRoot, "data", "mcp-content.json"), `${JSON.stringify(mcpContent)}\n`, "utf8");
  await writeFile(join(siteRoot, "llms.txt"), buildLlmsTxt(mcpContent), "utf8"); await writeFile(join(siteRoot, "llms-full.txt"), buildLlmsFullTxt(mcpContent), "utf8");
  await writeFile(join(siteRoot, "styles.css"), await buildStyleBundle(siteRoot), "utf8");
  await writeFile(
    join(siteRoot, "data", "author-photos.json"),
    `${JSON.stringify(Object.fromEntries(Object.entries(authorPhotos).map(([name, photo]) => [name, photo.file])), null, 1)}\n`,
    "utf8",
  );
  await mkdir(articleRoot, { recursive: true });
  await writeFile(homepagePath, injectStaticArticleLinks(homepageSource, data, "fa"), "utf8");
  for (const language of ["en", "ar"]) {
    const directory = join(siteRoot, language);
    await mkdir(directory, { recursive: true });
    await writeFile(
      join(directory, "index.html"),
      renderLocalizedHomepage(homepageSource, data, language),
      "utf8",
    );
  }

  for (const article of data.articleCatalog) {
    const slug = data.getArticleSlug(article);

    for (const language of ["fa", "en", "ar"]) {
      const directory = join(articleRoot, slug, language);
      await mkdir(directory, { recursive: true });
      await writeFile(
        join(directory, "index.html"),
        cleanTrailingWhitespace(getPageHtml(data, article, language)),
        "utf8",
      );
    }
  }

  for (const category of [...data.articleCategories, { id: "marketplace-trust", label: {} }]) {
    for (const language of ["fa", "en", "ar"]) {
      const directory = join(siteRoot, "topics", category.id, language);
      await mkdir(directory, { recursive: true });
      await writeFile(join(directory, "index.html"), getTopicPageHtml(data, category, language), "utf8");
    }
  }

  const writePage = async (parts, html) => {
    await mkdir(join(siteRoot, ...parts), { recursive: true });
    await writeFile(join(siteRoot, ...parts, "index.html"), cleanTrailingWhitespace(html), "utf8");
  };
  const authors = collectAuthors(data);
  for (const author of authors) for (const language of ["fa", "en", "ar"])
    await writePage(["authors", author.slug, language], getAuthorPageHtml(data, author, language));
  const books = collectBooks(data);
  for (const language of ["fa", "en", "ar"]) {
    await writePage(["books", language], getBooksIndexHtml(data, language));
    for (const book of books) await writePage(["books", book.slug, language], getBookPageHtml(data, book, language));
    await writePage(["image-credits", language], getImageCreditsPageHtml(language));
  }

  await writeFile(sitemapPath, buildSitemap(data, getSitemapDates(siteRoot, buildDate)), "utf8");
  for (const language of ["fa", "en", "ar"]) {
    const feedPath = language === "fa" ? join(siteRoot, "feed.xml") : join(siteRoot, language, "feed.xml");
    await writeFile(feedPath, buildFeed(data, language, buildDate), "utf8");
  }
  console.log(`Generated ${data.articleCatalog.length * 3} article pages, ${authors.length * 3} author pages, ${books.length * 3} book pages and sitemap.xml.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack ?? error.message : error);
  process.exit(1);
});
