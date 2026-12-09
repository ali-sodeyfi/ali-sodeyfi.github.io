// Index outputs: sitemap.xml, per-topic listing pages and RSS feeds.
import { siteUrl, stylesheetVersion } from "./config.mjs";
import {
  escapeHtml,
  getArticleUrl,
  getDirection,
  getFeedUrl,
  getHomepagePath,
  getHomepageUrl,
  getTopicUrl,
  isFutureScheduled,
} from "./helpers.mjs";

export function buildSitemap(data, dates) {
  const urls = [
    `${siteUrl}/`,
    getHomepageUrl("en"),
    getHomepageUrl("ar"),
  ];

  data.articleCategories.forEach((category) => {
    ["fa", "en", "ar"].forEach((language) => urls.push(getTopicUrl(category.id, language)));
  });

  data.articleCatalog.forEach((article) => {
    if (isFutureScheduled(data, article)) return;
    const slug = data.getArticleSlug(article);
    ["fa", "en", "ar"].forEach((language) => {
      urls.push(getArticleUrl(slug, language));
    });
  });

  const body = urls
    .map((url) => {
      const file = `${new URL(url).pathname.slice(1)}index.html`;
      const lastmod = dates.get(file);
      const dateTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeHtml(url)}</loc>${dateTag}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

export function getTopicPageHtml(data, category, language) {
  const label = category.label[language];
  const locale = language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US";
  const description = {
    fa: `مجموعه یادداشت‌های علی سدیفی درباره ${label}؛ خلاصه‌ها و برداشت‌های کاربردی برای ساختن شرکت و محصول بهتر.`,
    en: `Ali Sodeyfi's notes on ${label}: concise, practical summaries and takeaways for building better companies and products.`,
    ar: `ملاحظات علي صديفي حول ${label}: ملخصات موجزة وعملية لبناء شركات ومنتجات أفضل.`,
  }[language];
  const direction = getDirection(language);
  const canonicalUrl = getTopicUrl(category.id, language);
  const alternates = ["fa", "en", "ar", "x-default"].map((l) =>
    `    <link rel="alternate" hreflang="${l}" href="${getTopicUrl(category.id, l === "x-default" ? "fa" : l)}" />`).join("\n");
  const items = data.articleCatalog
    .filter((article) => article.category === category.id && !isFutureScheduled(data, article))
    .map((article) => {
      const url = getArticleUrl(data.getArticleSlug(article), language);
      const summary = article.summary?.[language] ?? "";
      return `      <li><a href="${escapeHtml(url)}">${escapeHtml(article.seoTitle?.[language] ?? article.title)}</a><p>${escapeHtml(summary)}</p></li>`;
    }).join("\n");
  return `<!doctype html>
<html lang="${language}" dir="${direction}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(label)} | Ali Sodeyfi" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Ali Sodeyfi" />
    <meta property="og:image" content="${siteUrl}/assets/og-cover.jpg" />
    <meta property="og:locale" content="${locale}" />
${["fa_IR", "en_US", "ar_EG"].filter((l) => l !== locale).map((l) => `    <meta property="og:locale:alternate" content="${l}" />`).join("\n")}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(label)} | Ali Sodeyfi" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonicalUrl}" />
${alternates}
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
    <title>${escapeHtml(label)} | Ali Sodeyfi</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
  </head>
  <body>
    <main class="topic-page-main" id="top" tabindex="-1" style="max-width: 46rem; margin: 8vh auto; padding: 1.5rem;">
      <p><a href="${getHomepagePath(language)}">Ali Sodeyfi</a></p>
      <h1>${escapeHtml(label)}</h1>
      <ul>
${items}
      </ul>
    </main>
  </body>
</html>
`;
}

export function buildFeed(data, language, buildDate) {
  const titles = {
    fa: "علی سدیفی | یادداشت‌هایی درباره ساخت کسب‌وکار",
    en: "Ali Sodeyfi | Notes on building companies",
    ar: "علي صديفي | ملاحظات حول بناء الشركات",
  };
  const items = [...data.articleCatalog].reverse().filter((article) => !isFutureScheduled(data, article)).map((article) => {
    const url = getArticleUrl(data.getArticleSlug(article), language);
    const title = article.seoTitle?.[language] ?? article.title;
    const description = article.summary?.[language] ?? "";
    return `  <item>
    <title>${escapeHtml(title)}</title>
    <link>${escapeHtml(url)}</link>
    <guid isPermaLink="true">${escapeHtml(url)}</guid>
    <description>${escapeHtml(description)}</description>
    <category>${escapeHtml(article.category ?? "")}</category>
  </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeHtml(titles[language])}</title>
  <link>${escapeHtml(getHomepageUrl(language))}</link>
  <atom:link href="${escapeHtml(getFeedUrl(language))}" rel="self" type="application/rss+xml" />
  <language>${language}</language>
  <lastBuildDate>${new Date(`${buildDate}T00:00:00Z`).toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;
}

