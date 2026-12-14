import assert from "node:assert/strict";
import { access, readdir } from "node:fs/promises";
import test from "node:test";
import { categoryIds, languages, readSiteFile, siteRoot } from "./test-helpers.mjs";

// Guard test from the 2026-12-09 SEO / structured-data audit. It walks
// every generated page in the three languages and locks in: unique
// titles/descriptions/canonicals, self-canonicals, a complete reciprocal
// hreflang set, consistent Open Graph/Twitter metadata, parseable
// JSON-LD, a sitemap that matches the indexable set exactly (with
// hreflang alternates and lastmod), a robots.txt whose disallowed paths
// exist, and RSS channels/items with the required fields.

const siteUrl = "https://alisodeyfi.ir";

const unescapeHtml = (value) =>
  value
    .replace(/&#039;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

function metaContent(head, attribute, key) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${key}"\\s+content="([^"]*)"`,
    "i",
  );
  const match = head.match(pattern);
  return match ? unescapeHtml(match[1]) : null;
}

async function collectPages() {
  const pages = [];
  const walk = async (directory, prefix) => {
    for (const entry of await readdir(new URL(directory, siteRoot), {
      withFileTypes: true,
    })) {
      const path = `${prefix}${entry.name}`;
      if (entry.isDirectory()) {
        if (["admin", "worker", "scripts", "js", "css", "assets", "data", "reports"].includes(path)) {
          continue;
        }
        await walk(`${path}/`, `${path}/`);
      } else if (entry.name === "index.html") {
        pages.push(path);
      }
    }
  };
  await walk("", "");
  return pages.sort();
}

const pageUrl = (path) =>
  path === "index.html" ? `${siteUrl}/` : `${siteUrl}/${path.slice(0, -"index.html".length)}`;

async function loadPages() {
  const pages = new Map();
  for (const path of await collectPages()) {
    const html = await readSiteFile(path);
    const head = html.split("</head>")[0];
    const hreflangs = Object.fromEntries(
      [...head.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map(
        ([, language, href]) => [language, href],
      ),
    );
    const structuredData = [
      ...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    ].map(([, json]) => JSON.parse(json));
    pages.set(path, {
      path,
      url: pageUrl(path),
      lang: head.match(/<html lang="([^"]*)"/)?.[1] ?? null,
      title: unescapeHtml(head.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? ""),
      description: metaContent(head, "name", "description"),
      canonical: head.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? null,
      robots: metaContent(head, "name", "robots") ?? "",
      hreflangs,
      og: Object.fromEntries(
        [...head.matchAll(/<meta\s+property="og:([^"]*)"\s+content="([^"]*)"/g)].map(
          ([, key, value]) => [key, unescapeHtml(value)],
        ),
      ),
      twitter: Object.fromEntries(
        [...head.matchAll(/<meta\s+name="twitter:([^"]*)"\s+content="([^"]*)"/g)].map(
          ([, key, value]) => [key, unescapeHtml(value)],
        ),
      ),
      structuredData,
    });
  }
  return pages;
}

let pagesPromise;
const loadPagesOnce = () => (pagesPromise ??= loadPages());
const indexablePages = async () =>
  [...(await loadPagesOnce()).values()].filter((page) => !page.robots.includes("noindex"));

test("indexable pages have unique titles, descriptions and self-canonicals", async () => {
  const pages = await indexablePages();
  assert.ok(pages.length >= 300, `only ${pages.length} indexable pages`);
  for (const field of ["title", "description", "canonical"]) {
    const seen = new Map();
    for (const page of pages) {
      assert.ok(page[field], `${page.path} is missing ${field}`);
      assert.ok(!seen.has(page[field]), `duplicate ${field}: ${page.path} and ${seen.get(page[field])}`);
      seen.set(page[field], page.path);
    }
  }
  for (const page of pages) {
    assert.equal(page.canonical, page.url, `${page.path} canonical is not itself`);
    assert.ok(
      page.description.length >= 50 && page.description.length <= 170,
      `${page.path} description length ${page.description.length}`,
    );
  }
});

test("every page declares a complete reciprocal hreflang set", async () => {
  const pages = await loadPagesOnce();
  for (const page of pages.values()) {
    for (const language of [...languages, "x-default"]) {
      assert.ok(page.hreflangs[language], `${page.path} missing hreflang ${language}`);
    }
    assert.equal(page.hreflangs["x-default"], page.hreflangs.fa, page.path);
    assert.equal(page.hreflangs[page.lang], page.canonical, page.path);
    for (const language of languages) {
      const alternatePath = page.hreflangs[language].slice(siteUrl.length + 1) + "index.html";
      const alternate = pages.get(alternatePath === "index.html" ? "index.html" : alternatePath);
      assert.ok(alternate, `${page.path} hreflang ${language} target missing`);
      assert.equal(alternate.hreflangs[page.lang], page.canonical, `${page.path} -> ${language}`);
    }
  }
});

test("Open Graph and Twitter metadata agree with title, description and canonical", async () => {
  for (const page of await indexablePages()) {
    assert.equal(page.og.title, page.title, page.path);
    assert.equal(page.og.description, page.description, page.path);
    assert.equal(page.og.url, page.canonical, page.path);
    assert.ok(page.og.type && page.og.site_name && page.og.locale, page.path);
    assert.match(page.og.image ?? "", /^https:\/\/alisodeyfi\.ir\/assets\//, page.path);
    const isAuthorPhoto = page.path.startsWith("authors/") && page.og.image.includes("/assets/authors/");
    assert.equal(page.og["image:width"], isAuthorPhoto ? "480" : "1200", page.path);
    assert.equal(page.og["image:height"], isAuthorPhoto ? "480" : "630", page.path);
    assert.ok(page.og["image:alt"], page.path);
    assert.equal(page.twitter.card, isAuthorPhoto ? "summary" : "summary_large_image", page.path);
    assert.equal(page.twitter.title, page.title, page.path);
    assert.equal(page.twitter.description, page.description, page.path);
    assert.equal(page.twitter.image, page.og.image, page.path);
  }
});

test("structured data parses and carries the required fields per page type", async () => {
  const pages = await loadPagesOnce();
  for (const page of pages.values()) {
    assert.ok(page.structuredData.length >= 1, `${page.path} has no JSON-LD`);
    for (const data of page.structuredData) {
      assert.equal(data["@context"], "https://schema.org", page.path);
    }
    if (page.path.startsWith("articles/")) {
      const article = page.structuredData.find((data) => data["@type"] === "Article");
      assert.ok(article, page.path);
      assert.equal(article.headline, page.title, page.path);
      assert.equal(article.mainEntityOfPage, page.canonical, page.path);
      assert.equal(article.inLanguage, page.lang, page.path);
      assert.equal(article.author?.name, "Ali Sodeyfi", page.path);
      assert.equal(article.image?.["@type"], "ImageObject", page.path);
      assert.ok(article.articleSection, page.path);
      assert.ok(article.keywords, page.path);
      const breadcrumb = page.structuredData.find((data) => data["@type"] === "BreadcrumbList");
      assert.ok(breadcrumb, `${page.path} missing breadcrumb`);
      const last = breadcrumb.itemListElement.at(-1);
      assert.equal(last.item, page.canonical, page.path);
    } else if (page.path.startsWith("topics/")) {
      const graph = page.structuredData[0]["@graph"] ?? [];
      const collection = graph.find((data) => data["@type"] === "CollectionPage");
      assert.ok(collection, page.path);
      assert.equal(collection.url, page.canonical, page.path);
      assert.equal(collection.inLanguage, page.lang, page.path);
      assert.ok(collection.mainEntity?.itemListElement?.length > 0, page.path);
      assert.ok(graph.some((data) => data["@type"] === "BreadcrumbList"), page.path);
    } else if (page.path.startsWith("authors/")) {
      const types = page.structuredData.map((data) => data["@type"]);
      assert.ok(types.includes("ProfilePage"), page.path);
      assert.ok(types.includes("Person") || types.includes("Organization"), page.path);
      assert.ok(types.includes("WebSite"), page.path);
      const profile = page.structuredData.find((data) => data["@type"] === "ProfilePage");
      assert.equal(profile.url, page.canonical, page.path);
      assert.equal(profile.inLanguage, page.lang, page.path);
      assert.ok(profile.mainEntity?.name, page.path);
    } else if (page.path.startsWith("books/")) {
      const graph = page.structuredData[0]["@graph"] ?? [];
      const main = graph.find((data) => data["@type"] === "Book" || data["@type"] === "CollectionPage");
      assert.ok(main, page.path);
      assert.equal(main.url, page.canonical, page.path);
      assert.ok(graph.some((data) => data["@type"] === "BreadcrumbList"), page.path);
    } else if (page.path.startsWith("image-credits/")) {
      const types = page.structuredData.map((data) => data["@type"]);
      assert.ok(types.includes("WebPage"), page.path);
    } else {
      const types = page.structuredData.map((data) => data["@type"]);
      assert.ok(types.includes("Person") && types.includes("WebSite"), page.path);
    }
  }
});

test("sitemap matches the indexable set with hreflang alternates and lastmod", async () => {
  const sitemap = await readSiteFile("sitemap.xml");
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => ({
    loc: body.match(/<loc>([^<]+)<\/loc>/)?.[1],
    lastmod: body.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? null,
    alternates: Object.fromEntries(
      [...body.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map(
        ([, language, href]) => [language, href],
      ),
    ),
  }));
  const indexableUrls = new Set((await indexablePages()).map((page) => page.url));
  assert.deepEqual(new Set(entries.map((entry) => entry.loc)), indexableUrls);
  for (const entry of entries) {
    assert.match(entry.lastmod ?? "", /^\d{4}-\d{2}-\d{2}$/, entry.loc);
    for (const language of [...languages, "x-default"]) {
      assert.ok(entry.alternates[language], `${entry.loc} missing sitemap hreflang ${language}`);
    }
    assert.equal(entry.alternates["x-default"], entry.alternates.fa, entry.loc);
    assert.ok(Object.values(entry.alternates).includes(entry.loc), entry.loc);
  }
});

test("robots.txt points at the sitemap and only disallows existing paths", async () => {
  const robots = await readSiteFile("robots.txt");
  assert.ok(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`));
  const disallowed = [...robots.matchAll(/^Disallow:\s*(\S+)$/gm)].map(([, path]) => path);
  for (const required of ["/admin/", "/worker/", "/scripts/"]) {
    assert.ok(disallowed.includes(required), `robots.txt should disallow ${required}`);
  }
  for (const path of disallowed) {
    await access(new URL(path.slice(1), siteRoot));
  }
});

test("RSS feeds carry channel description and complete indexable items", async () => {
  const indexableUrls = new Set((await indexablePages()).map((page) => page.url));
  for (const language of languages) {
    const feedPath = language === "fa" ? "feed.xml" : `${language}/feed.xml`;
    const xml = await readSiteFile(feedPath);
    const channel = xml.split("<item>")[0];
    assert.match(channel, /<description>[^<]+<\/description>/, feedPath);
    assert.match(channel, new RegExp(`<language>${language}</language>`), feedPath);
    assert.ok(
      channel.includes(`href="${siteUrl}/${language === "fa" ? "" : `${language}/`}feed.xml"`),
      `${feedPath} atom self link`,
    );
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, body]) => body);
    assert.ok(items.length >= 90, feedPath);
    let dated = 0;
    for (const item of items) {
      const link = item.match(/<link>([^<]+)<\/link>/)?.[1];
      assert.ok(indexableUrls.has(link), `${feedPath} item not indexable: ${link}`);
      assert.ok(item.includes(`<guid isPermaLink="true">${link}</guid>`), feedPath);
      assert.match(item, /<dc:creator>Ali Sodeyfi<\/dc:creator>/, feedPath);
      const category = item.match(/<category>([^<]*)<\/category>/)?.[1] ?? "";
      assert.ok(category && !categoryIds.includes(category), `${feedPath} category: ${category}`);
      const pubDate = item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1];
      if (pubDate) {
        dated += 1;
        assert.ok(Number.isFinite(Date.parse(pubDate)), `${feedPath} pubDate ${pubDate}`);
      }
    }
    assert.ok(dated >= 80, `${feedPath} only ${dated} dated items`);
  }
});
