// Index outputs: sitemap.xml, per-topic listing pages and RSS feeds.
import { siteUrl, stylesheetVersion } from "./config.mjs";
import { collectAuthors, getAuthorPath, getAuthorUrl, renderAuthorAvatar } from "./authors.mjs";
import { collectBooks, getBookUrl, getBooksIndexUrl } from "./books.mjs";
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
  isMarketplaceTrustArticle,
  pwaHeadLinks,
  serviceWorkerRegistration,
  siteToolsScripts,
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
  addEntry((language) => getTopicUrl("marketplace-trust", language));
  data.articleCatalog.forEach((article) => {
    if (isFutureScheduled(data, article)) return;
    const slug = data.getArticleSlug(article);
    addEntry((language) => getArticleUrl(slug, language));
  });
  addEntry((language) => getBooksIndexUrl(language));
  collectBooks(data).forEach((book) => {
    addEntry((language) => getBookUrl(book.slug, language));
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


// Topic hubs: the five reference topics (startup building, marketplaces &
// trust, growth, team, investing) map onto the existing categories, plus
// one cross-category marketplace-trust archive. Labels/intros here are
// the hub copy; category labels stay as they are in filters and cards.
export const topicHubs = {
  building: {
    label: { fa: "ساخت استارتاپ", en: "Building startups", ar: "بناء الشركات الناشئة" },
    intro: {
      fa: "صفحه مرجع ساخت استارتاپ: از انتخاب مسئله و اعتبارسنجی ایده تا ساخت شرکت، ریتم اجرا و تصمیم‌هایی که مسیر رشد را تعیین می‌کنند.",
      en: "The reference page for building startups: from choosing the problem and validating the idea to building the company, execution rhythm, and decisions that shape growth.",
      ar: "الصفحة المرجعية لبناء الشركات الناشئة: من اختيار المشكلة والتحقق من الفكرة إلى بناء الشركة وإيقاع التنفيذ والقرارات التي تشكل النمو.",
    },
  },
  "marketplace-trust": {
    label: { fa: "بازارگاه و اعتماد", en: "Marketplaces & trust", ar: "الأسواق والثقة" },
    intro: {
      fa: "صفحه مرجع بازارگاه و اعتماد: سازوکارهایی که خریدار و فروشنده را به معامله بعدی برمی‌گردانند و اعتماد را به محصول اصلی پلتفرم تبدیل می‌کنند.",
      en: "The reference page for marketplaces and trust: the mechanisms that bring buyers and sellers back for the next transaction and make trust the platform's core product.",
      ar: "الصفحة المرجعية للأسواق والثقة: الآليات التي تعيد المشترين والبائعين إلى المعاملة التالية وتجعل الثقة المنتج الأساسي للمنصة.",
    },
  },
  growth: {
    label: { fa: "رشد", en: "Growth", ar: "النمو" },
    intro: {
      fa: "صفحه مرجع رشد: جذب و نگه‌داشتن مشتری، معیارهای واقعی رشد و تصمیم‌هایی که رشد پایدار را از هیجان کوتاه‌مدت جدا می‌کنند.",
      en: "The reference page for growth: acquiring and keeping customers, real growth metrics, and the decisions that separate sustainable growth from short-term excitement.",
      ar: "الصفحة المرجعية للنمو: اكتساب العملاء والاحتفاظ بهم ومقاييس النمو الحقيقية والقرارات التي تفصل النمو المستدام عن الحماس قصير المدى.",
    },
  },
  leadership: {
    label: { fa: "تیم و رهبری", en: "Team & leadership", ar: "الفريق والقيادة" },
    intro: {
      fa: "صفحه مرجع تیم و رهبری: انتخاب هم‌تیمی، ساختن تیم خوب، تمرکز و تصمیم‌های رهبری که کیفیت اجرای شرکت را تعیین می‌کنند.",
      en: "The reference page for team and leadership: choosing teammates, building a good team, focus, and the leadership decisions that determine execution quality.",
      ar: "الصفحة المرجعية للفريق والقيادة: اختيار أعضاء الفريق وبناء فريق جيد والتركيز وقرارات القيادة التي تحدد جودة التنفيذ.",
    },
  },
  funding: {
    label: { fa: "سرمایه‌گذاری", en: "Investing & funding", ar: "الاستثمار والتمويل" },
    intro: {
      fa: "صفحه مرجع سرمایه‌گذاری: جذب سرمایه، سهام و ارزش‌گذاری، و اینکه چرا سرمایه فقط پول نیست و کیفیت رابطه و تصمیم هم بخشی از آن است.",
      en: "The reference page for investing and funding: raising capital, equity and valuation, and why capital is not only money but also relationship and decision quality.",
      ar: "الصفحة المرجعية للاستثمار والتمويل: جمع رأس المال والأسهم والتقييم، ولماذا لا يكون رأس المال مالا فقط بل علاقة وجودة قرار أيضا.",
    },
  },
  ideas: {
    label: { fa: "ایده و اعتبارسنجی", en: "Ideas & validation", ar: "الأفكار والتحقق" },
    intro: {
      fa: "یادداشت‌هایی درباره پیدا کردن ایده خوب، اعتبارسنجی مسئله و تشخیص فرصت واقعی از هیجان اولیه.",
      en: "Notes on finding good ideas, validating the problem, and telling a real opportunity from early excitement.",
      ar: "ملاحظات عن إيجاد أفكار جيدة والتحقق من المشكلة وتمييز الفرصة الحقيقية عن الحماس الأولي.",
    },
  },
  product: {
    label: { fa: "محصول و شناخت کاربر", en: "Product & users", ar: "المنتج وفهم المستخدم" },
    intro: {
      fa: "یادداشت‌هایی درباره ساخت محصول، شناخت کاربر و رسیدن به تناسب محصول با بازار بر اساس شواهد واقعی.",
      en: "Notes on building products, understanding users, and reaching product-market fit based on real evidence.",
      ar: "ملاحظات عن بناء المنتجات وفهم المستخدم والوصول إلى ملاءمة المنتج للسوق بناء على أدلة حقيقية.",
    },
  },
};

export function getTopicArticles(data, categoryId) {
  return data.articleCatalog.filter((article) =>
    !isFutureScheduled(data, article)
    && (categoryId === "marketplace-trust"
      ? isMarketplaceTrustArticle(article)
      : article.category === categoryId));
}

export function getTopicPageHtml(data, category, language) {
  const hub = topicHubs[category.id];
  const label = hub?.label[language] ?? category.label[language];
  const intro = hub?.intro[language] ?? "";
  const locale = language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US";
  const description = intro || {
    fa: `مجموعه یادداشت‌های علی سدیفی درباره ${label}؛ خلاصه‌ها و برداشت‌های کاربردی برای ساختن شرکت و محصول بهتر.`,
    en: `Ali Sodeyfi's notes on ${label}: concise, practical summaries and takeaways for building better companies and products.`,
    ar: `ملاحظات علي صديفي حول ${label}: ملخصات موجزة وعملية لبناء شركات ومنتجات أفضل.`,
  }[language];
  const direction = getDirection(language);
  const canonicalUrl = getTopicUrl(category.id, language);
  const alternates = ["fa", "en", "ar", "x-default"].map((l) =>
    `    <link rel="alternate" hreflang="${l}" href="${getTopicUrl(category.id, l === "x-default" ? "fa" : l)}" />`).join("\n");
  const topicArticles = getTopicArticles(data, category.id);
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
  const otherTopicIds = [...data.articleCategories.map((item) => item.id), "marketplace-trust"]
    .filter((id) => id !== category.id);
  const otherTopics = otherTopicIds
    .map((id) => `<a href="/topics/${id}/${language}/">${escapeHtml(topicHubs[id]?.label[language] ?? id)}</a>`)
    .join(" · ");
  const startHereLabel = { fa: "شروع از اینجا", en: "Start here", ar: "ابدأ من هنا" }[language];
  const featured = topicArticles.slice(0, 3).map((article) =>
    `        <li><a href="${escapeHtml(getArticleUrl(data.getArticleSlug(article), language))}">${escapeHtml(article.seoTitle?.[language] ?? article.title)}</a></li>`).join("\n");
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
      ${intro ? `<p class="topic-intro">${escapeHtml(intro)}</p>` : ""}
      ${featured ? `<section class="topic-start-here" aria-label="${escapeHtml(startHereLabel)}">
        <h2>${escapeHtml(startHereLabel)}</h2>
        <ul>
${featured}
        </ul>
      </section>` : ""}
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
    ${siteToolsScripts}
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

