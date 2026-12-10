// Index outputs: sitemap.xml, per-topic listing pages and RSS feeds.
import { siteUrl, stylesheetVersion } from "./config.mjs";
import { collectAuthors, getAuthorPath, getAuthorUrl, renderAuthorAvatar } from "./authors.mjs";
import {
  escapeHtml,
  escapeJsonLd,
  getArticleUrl,
  getDirection,
  getFeedUrl,
  getHomepagePath,
  getHomepageUrl,
  getTopicUrl,
  isFutureScheduled,
  pwaHeadLinks,
  serviceWorkerRegistration,
} from "./helpers.mjs";

export function buildSitemap(data, dates) {
  // Each entry carries its trilingual alternates so the sitemap repeats
  // the hreflang set the pages declare in HTML (x-default = Persian).
  const entries = [];
  const addEntry = (urlForLanguage) => {
    const alternates = {
      fa: urlForLanguage("fa"),
      en: urlForLanguage("en"),
      ar: urlForLanguage("ar"),
    };
    for (const language of ["fa", "en", "ar"]) {
      entries.push({ url: alternates[language], alternates });
    }
  };

  addEntry((language) => getHomepageUrl(language));
  data.articleCategories.forEach((category) => {
    addEntry((language) => getTopicUrl(category.id, language));
  });
  data.articleCatalog.forEach((article) => {
    if (isFutureScheduled(data, article)) return;
    const slug = data.getArticleSlug(article);
    addEntry((language) => getArticleUrl(slug, language));
  });
  collectAuthors(data).forEach((author) => {
    if (!author.published.length) return;
    addEntry((language) => getAuthorUrl(author.name, language));
  });

  const body = entries
    .map(({ url, alternates }) => {
      const file = `${new URL(url).pathname.slice(1)}index.html`;
      const lastmod = dates.get(file);
      const dateTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      const alternateTags = ["fa", "en", "ar", "x-default"]
        .map((language) => {
          const href = alternates[language === "x-default" ? "fa" : language];
          return `\n    <xhtml:link rel="alternate" hreflang="${language}" href="${escapeHtml(href)}" />`;
        })
        .join("");
      return `  <url>\n    <loc>${escapeHtml(url)}</loc>${dateTag}${alternateTags}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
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
  const topicArticles = data.articleCatalog
    .filter((article) => article.category === category.id && !isFutureScheduled(data, article));
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${label} | Ali Sodeyfi`,
        description,
        url: canonicalUrl,
        inLanguage: language,
        isPartOf: { "@type": "WebSite", name: "Ali Sodeyfi", url: `${siteUrl}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: topicArticles.length,
          itemListElement: topicArticles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: getArticleUrl(data.getArticleSlug(article), language),
            name: article.seoTitle?.[language] ?? article.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ali Sodeyfi", item: getHomepageUrl(language) },
          { "@type": "ListItem", position: 2, name: label, item: canonicalUrl },
        ],
      },
    ],
  };
  const items = topicArticles
    .map((article) => {
      const url = getArticleUrl(data.getArticleSlug(article), language);
      const summary = article.summary?.[language] ?? "";
      return `      <li><a href="${escapeHtml(url)}">${escapeHtml(article.seoTitle?.[language] ?? article.title)}</a><p>${escapeHtml(summary)}</p><p class="topic-article-byline"><a class="article-card-author" href="${getAuthorPath(article.author, language)}">${renderAuthorAvatar(article.author, language)}<span dir="ltr">${escapeHtml(article.author)}</span></a></p></li>`;
    }).join("\n");
  const topicsLabel = { fa: "موضوع‌های دیگر", en: "Other topics", ar: "مواضيع أخرى" }[language];
  const languageLabel = { fa: "زبان", en: "Language", ar: "اللغة" }[language];
  const otherTopics = data.articleCategories
    .filter((item) => item.id !== category.id)
    .map((item) => `<a href="/topics/${item.id}/${language}/">${escapeHtml(item.label[language] ?? item.label.fa)}</a>`)
    .join(" · ");
  const languageNames = { fa: "فارسی", en: "English", ar: "العربية" };
  const languageLinks = ["fa", "en", "ar"]
    .filter((item) => item !== language)
    .map((item) => `<a href="/topics/${category.id}/${item}/" hreflang="${item}" lang="${item}">${languageNames[item]}</a>`)
    .join(" · ");
  return `<!doctype html>
<html lang="${language}" dir="${direction}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="color-scheme" content="light" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(label)} | Ali Sodeyfi" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Ali Sodeyfi" />
    <meta property="og:image" content="${siteUrl}/assets/og-cover.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Ali Sodeyfi" />
    <meta property="og:locale" content="${locale}" />
${["fa_IR", "en_US", "ar_EG"].filter((l) => l !== locale).map((l) => `    <meta property="og:locale:alternate" content="${l}" />`).join("\n")}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(label)} | Ali Sodeyfi" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${siteUrl}/assets/og-cover.jpg" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonicalUrl}" />
${alternates}
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
    <title>${escapeHtml(label)} | Ali Sodeyfi</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${pwaHeadLinks}
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <script type="application/ld+json">${escapeJsonLd(structuredData)}</script>
  </head>
  <body>
    <main class="topic-page-main" id="top" tabindex="-1" style="max-width: 46rem; margin: 8vh auto; padding: 1.5rem;">
      <p><a href="${getHomepagePath(language)}">Ali Sodeyfi</a></p>
      <h1>${escapeHtml(label)}</h1>
      <ul>
${items}
      </ul>
      <nav aria-label="${escapeHtml(topicsLabel)}">
        <p>${escapeHtml(topicsLabel)}: ${otherTopics}</p>
      </nav>
      <nav aria-label="${escapeHtml(languageLabel)}">
        <p>${languageLinks}</p>
      </nav>
    </main>
    ${serviceWorkerRegistration}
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
  const descriptions = {
    fa: "یادداشت‌ها و تجربه‌هایی درباره ساخت کسب‌وکار، محصول و تیم؛ از فهم مسئله و شناخت کاربر تا تصمیم‌های سخت رشد.",
    en: "Notes and field lessons on building businesses, products, and teams: from problem definition and user learning to hard growth decisions.",
    ar: "ملاحظات وتجارب ميدانية عن بناء الأعمال والمنتجات والفرق: من تعريف المشكلة والتعلم من المستخدم إلى قرارات النمو الصعبة.",
  };
  const items = [...data.articleCatalog].reverse().filter((article) => !isFutureScheduled(data, article)).map((article) => {
    const slug = data.getArticleSlug(article);
    const url = getArticleUrl(slug, language);
    const title = article.seoTitle?.[language] ?? article.title;
    const description = article.summary?.[language] ?? "";
    const category = data.articleCategories.find((item) => item.id === article.category);
    const categoryLabel = category?.label[language] ?? article.category ?? "";
    const publishDate = data.publishDates?.get(slug);
    const pubDate = publishDate
      ? `\n    <pubDate>${new Date(`${publishDate}T00:00:00Z`).toUTCString()}</pubDate>`
      : "";
    return `  <item>
    <title>${escapeHtml(title)}</title>
    <link>${escapeHtml(url)}</link>
    <guid isPermaLink="true">${escapeHtml(url)}</guid>${pubDate}
    <dc:creator>Ali Sodeyfi</dc:creator>
    <description>${escapeHtml(description)}</description>
    <category>${escapeHtml(categoryLabel)}</category>
  </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
  <title>${escapeHtml(titles[language])}</title>
  <link>${escapeHtml(getHomepageUrl(language))}</link>
  <description>${escapeHtml(descriptions[language])}</description>
  <atom:link href="${escapeHtml(getFeedUrl(language))}" rel="self" type="application/rss+xml" />
  <language>${language}</language>
  <lastBuildDate>${new Date(`${buildDate}T00:00:00Z`).toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;
}

