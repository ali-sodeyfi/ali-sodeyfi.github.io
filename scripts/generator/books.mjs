// Books section: a dedicated, detailed home for book summaries, separate
// from the article library. A catalog entry is a book when it carries
// bookTitle / contentType "book-summary". Only published (due) books are
// listed and get a /books/<slug>/<language>/ page; future-scheduled books
// join automatically when their daily slot arrives. Rich per-book detail
// (about, part-by-part breakdown, key ideas, who should read it, Ali's
// take) lives in data/book-details.json keyed by slug and is filled in
// book by book; books without detail yet render the structured model
// from catalog data with the pending sections clearly marked. The old
// /articles/<slug>/ summary URL keeps working and links here.
import { siteUrl, stylesheetVersion } from "./config.mjs";
import { getAuthorPath, renderAuthorAvatar } from "./authors.mjs";
import {
  escapeHtml,
  escapeJsonLd,
  getArticleUrl,
  getDirection,
  getFeedUrl,
  getHomepagePath,
  getHomepageUrl,
  getOgLocale,
  isFutureScheduled,
  pwaHeadLinks,
  serviceWorkerRegistration,
  siteToolsScripts,
} from "./helpers.mjs";

export function isBook(article) {
  return Boolean(article.bookTitle) || article.contentType === "book-summary";
}

export function getBooksIndexPath(language) {
  return `/books/${language}/`;
}

export function getBooksIndexUrl(language) {
  return `${siteUrl}${getBooksIndexPath(language)}`;
}

export function getBookPath(slug, language) {
  return `/books/${slug}/${language}/`;
}

export function getBookUrl(slug, language) {
  return `${siteUrl}${getBookPath(slug, language)}`;
}

// Published books, featured (book-details.featured) first, then by title.
export function collectBooks(data) {
  return data.articleCatalog
    .filter((article) => isBook(article) && !isFutureScheduled(data, article))
    .map((article) => {
      const slug = data.getArticleSlug(article);
      return { article, slug, detail: data.bookDetails?.[slug] ?? null };
    })
    .sort((a, b) =>
      Number(Boolean(b.detail?.featured)) - Number(Boolean(a.detail?.featured))
      || a.article.title.localeCompare(b.article.title));
}

const labels = {
  fa: {
    books: "کتاب‌ها",
    intro: "بخش کتاب‌ها از مقاله‌ها جداست: هر کتاب صفحه مفصل خودش را دارد؛ درباره کتاب، ساختار بخش‌به‌بخش، ایده‌های کلیدی و برداشت علی.",
    featured: "کتاب در اولویت",
    about: "درباره کتاب",
    parts: "ساختار کتاب، بخش‌به‌بخش",
    keyIdeas: "ایده‌های کلیدی",
    whoShouldRead: "این کتاب برای چه کسی است؟",
    aliTake: "برداشت من",
    aliTakePending: "برداشت علی از این کتاب هنوز منتشر نشده است؛ وقتی نوشته شود، همین‌جا جدا و روشن می‌آید.",
    detailPending: "صفحه مفصل این کتاب در نوبت تکمیل است؛ فعلاً خلاصه کوتاه آن در دسترس است.",
    summaryLink: "خلاصه کوتاه در کتابخانه",
    sourceLink: "منبع و صفحه ناشر",
    related: "کتاب‌های دیگر این بخش",
    backToBooks: "بازگشت به همه کتاب‌ها",
    count: (n) => `${n.toLocaleString("fa-IR")} کتاب منتشرشده`,
  },
  en: {
    books: "Books",
    intro: "Books are separate from articles here: each book has a detailed page — about it, its structure, key ideas, who should read it, and Ali's take.",
    featured: "Priority book",
    about: "About the book",
    parts: "Structure, part by part",
    keyIdeas: "Key ideas",
    whoShouldRead: "Who should read it?",
    aliTake: "My take",
    aliTakePending: "Ali's take on this book is not published yet; when written, it will appear here, clearly marked.",
    detailPending: "The detailed page for this book is still being completed; for now the short summary is available.",
    summaryLink: "Short summary in the library",
    sourceLink: "Source / publisher page",
    related: "More books in this section",
    backToBooks: "Back to all books",
    count: (n) => `${n} published book${n === 1 ? "" : "s"}`,
  },
  ar: {
    books: "الكتب",
    intro: "قسم الكتب منفصل عن المقالات: لكل كتاب صفحته المفصلة — موضوعه وبنيته وأفكاره الأساسية ولمن يناسب وملاحظة علي.",
    featured: "كتاب في الأولوية",
    about: "عن الكتاب",
    parts: "بنية الكتاب، جزءاً جزءاً",
    keyIdeas: "الأفكار الأساسية",
    whoShouldRead: "لمن هذا الكتاب؟",
    aliTake: "ملاحظتي",
    aliTakePending: "ملاحظة علي على هذا الكتاب لم تُنشر بعد؛ وحين تُكتب ستظهر هنا بوضوح.",
    detailPending: "الصفحة المفصلة لهذا الكتاب ما تزال قيد الاستكمال؛ والملخص القصير متاح الآن.",
    summaryLink: "الملخص القصير في المكتبة",
    sourceLink: "المصدر / صفحة الناشر",
    related: "كتب أخرى في هذا القسم",
    backToBooks: "العودة إلى كل الكتب",
    count: (n) => `${n.toLocaleString("ar-EG")} كتاب منشور`,
  },
};

function shell({ language, title, description, canonicalUrl, alternatesFor, structuredData, bodyHtml }) {
  const alternates = ["fa", "en", "ar", "x-default"]
    .map((l) => `    <link rel="alternate" hreflang="${l}" href="${alternatesFor(l === "x-default" ? "fa" : l)}" />`)
    .join("\n");
  const locale = getOgLocale(language);
  return `<!doctype html>
<html lang="${language}" dir="${getDirection(language)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="color-scheme" content="light" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
${alternates}
    <meta property="og:title" content="${escapeHtml(title)}" />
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
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${siteUrl}/assets/og-cover.jpg" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${pwaHeadLinks}
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <link rel="stylesheet" href="/article-page.css?v=${stylesheetVersion}" />
    <script type="application/ld+json">${escapeJsonLd(structuredData)}</script>
  </head>
  <body class="article-page book-page">
    <a class="skip-link" href="#top">${{ fa: "رد شدن از ناوبری", en: "Skip to content", ar: "تخطَّ إلى المحتوى" }[language]}</a>
    <header class="article-page-header">
      <a class="article-page-brand" href="${getHomepagePath(language)}" aria-label="Ali Sodeyfi">
        <span class="article-page-brand-mark">AS</span>
        <span>
          <strong>Ali Sodeyfi</strong>
          <small>${{ fa: "یادداشت‌هایی درباره ساختن", en: "Notes on building", ar: "ملاحظات عن البناء" }[language]}</small>
        </span>
      </a>
      <nav class="article-page-languages" aria-label="${{ fa: "زبان", en: "Language", ar: "اللغة" }[language]}">
        <a href="${alternatesFor("fa").replace(siteUrl, "")}" lang="fa" hreflang="fa" aria-label="فارسی"${language === "fa" ? ' aria-current="page"' : ""}>FA</a>
        <a href="${alternatesFor("en").replace(siteUrl, "")}" lang="en" hreflang="en" aria-label="English"${language === "en" ? ' aria-current="page"' : ""}>EN</a>
        <a href="${alternatesFor("ar").replace(siteUrl, "")}" lang="ar" hreflang="ar" aria-label="العربية"${language === "ar" ? ' aria-current="page"' : ""}>AR</a>
      </nav>
    </header>
    <main class="article-page-main" id="top" tabindex="-1">
${bodyHtml}
    </main>
    <footer class="article-page-footer">
      <a href="${getHomepagePath(language)}#articles">Ali Sodeyfi</a>
      <span>${{ fa: "یادداشت‌هایی درباره ساختن", en: "Notes on building", ar: "ملاحظات عن البناء" }[language]}</span>
    </footer>
    ${serviceWorkerRegistration}
    ${siteToolsScripts}
  </body>
</html>
`;
}

function bookTitle(book, language) {
  return book.article.seoTitle?.[language] ?? book.article.bookTitle ?? book.article.title;
}

export function getBooksIndexHtml(data, language) {
  const label = labels[language];
  const books = collectBooks(data);
  const title = `${label.books} | ${{ fa: "علی سدیفی", en: "Ali Sodeyfi", ar: "علي صديفي" }[language]}`;
  const items = books.map((book) => {
    const featured = book.detail?.featured
      ? `<span class="book-featured-badge">${escapeHtml(label.featured)}</span>` : "";
    return `          <li class="book-card${book.detail?.featured ? " book-card-featured" : ""}">
            ${featured}
            <h2><a href="${getBookPath(book.slug, language)}">${escapeHtml(bookTitle(book, language))}</a></h2>
            <p>${escapeHtml(book.article.summary?.[language] ?? "")}</p>
            <p class="book-card-byline"><a class="article-card-author" href="${getAuthorPath(book.article.author, language)}">${renderAuthorAvatar(book.article.author, language)}<span dir="ltr">${escapeHtml(book.article.author)}</span></a> <small>${escapeHtml(book.article.year)}</small></p>
          </li>`;
  }).join("\n");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: title,
        description: label.intro,
        url: getBooksIndexUrl(language),
        inLanguage: language,
        isPartOf: { "@type": "WebSite", name: "Ali Sodeyfi", url: `${siteUrl}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: books.length,
          itemListElement: books.map((book, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: getBookUrl(book.slug, language),
            name: bookTitle(book, language),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ali Sodeyfi", item: getHomepageUrl(language) },
          { "@type": "ListItem", position: 2, name: label.books, item: getBooksIndexUrl(language) },
        ],
      },
    ],
  };
  const bodyHtml = `      <article class="article-page-card author-profile books-index">
        <h1>${escapeHtml(label.books)}</h1>
        <p class="author-profile-bio">${escapeHtml(label.intro)}</p>
        <div class="author-profile-stats"><span class="author-profile-count">${escapeHtml(label.count(books.length))}</span></div>
        <ul class="book-list">
${items}
        </ul>
      </article>`;
  return shell({
    language,
    title,
    description: label.intro,
    canonicalUrl: getBooksIndexUrl(language),
    alternatesFor: (l) => getBooksIndexUrl(l),
    structuredData,
    bodyHtml,
  });
}

export function getBookPageHtml(data, book, language) {
  const label = labels[language];
  const { article, slug, detail } = book;
  const title = bookTitle(book, language);
  const pageTitle = `${title} | ${{ fa: "علی سدیفی", en: "Ali Sodeyfi", ar: "علي صديفي" }[language]}`;
  const fullDescription = `${{ fa: "صفحه مفصل کتاب: ", en: "Detailed book page: ", ar: "صفحة الكتاب المفصلة: " }[language]}${article.summary?.[language] ?? title}`;
  const description = fullDescription.length > 170 ? `${fullDescription.slice(0, 167).trimEnd()}…` : fullDescription;
  const about = detail?.about?.[language] ?? [description];
  const parts = detail?.parts ?? [];
  const keyIdeas = detail?.keyIdeas?.[language] ?? [];
  const who = detail?.whoShouldRead?.[language] ?? "";
  const aliTake = detail?.aliTake?.status === "approved" ? detail.aliTake?.[language] : null;
  const related = collectBooks(data).filter((other) => other.slug !== slug).slice(0, 4);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Book",
        name: article.bookTitle ?? article.title,
        author: { "@type": "Person", name: article.author },
        datePublished: String(article.year),
        inLanguage: language,
        url: getBookUrl(slug, language),
        description,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ali Sodeyfi", item: getHomepageUrl(language) },
          { "@type": "ListItem", position: 2, name: label.books, item: getBooksIndexUrl(language) },
          { "@type": "ListItem", position: 3, name: title, item: getBookUrl(slug, language) },
        ],
      },
    ],
  };
  const partsHtml = parts.length ? `
        <section class="book-section" aria-labelledby="book-parts-title">
          <h2 id="book-parts-title">${escapeHtml(label.parts)}</h2>
          <ol class="book-parts">
${parts.map((part) => `            <li><h3>${escapeHtml(part.title[language] ?? part.title.en)}</h3><p>${escapeHtml(part.text[language] ?? part.text.en)}</p></li>`).join("\n")}
          </ol>
        </section>` : "";
  const keyIdeasHtml = keyIdeas.length ? `
        <section class="book-section" aria-labelledby="book-ideas-title">
          <h2 id="book-ideas-title">${escapeHtml(label.keyIdeas)}</h2>
          <ul class="book-key-ideas">
${keyIdeas.map((idea) => `            <li>${escapeHtml(idea)}</li>`).join("\n")}
          </ul>
        </section>` : "";
  const bodyHtml = `      <article class="article-page-card author-profile book-detail">
        <p class="book-breadcrumb"><a href="${getBooksIndexPath(language)}">${escapeHtml(label.books)}</a></p>
        <h1>${escapeHtml(title)}</h1>
        ${detail?.subtitle?.[language] ? `<p class="book-subtitle">${escapeHtml(detail.subtitle[language])}</p>` : ""}
        <p class="book-card-byline"><a class="article-card-author" href="${getAuthorPath(article.author, language)}">${renderAuthorAvatar(article.author, language)}<span dir="ltr">${escapeHtml(article.author)}</span></a> <small>${escapeHtml(article.year)} · ${escapeHtml(article.source)}</small></p>
        ${detail ? "" : `<p class="book-pending-note">${escapeHtml(label.detailPending)}</p>`}
        <section class="book-section" aria-labelledby="book-about-title">
          <h2 id="book-about-title">${escapeHtml(label.about)}</h2>
${about.map((paragraph) => `          <p>${escapeHtml(paragraph)}</p>`).join("\n")}
        </section>${partsHtml}${keyIdeasHtml}
        ${who ? `<section class="book-section" aria-labelledby="book-who-title">
          <h2 id="book-who-title">${escapeHtml(label.whoShouldRead)}</h2>
          <p>${escapeHtml(who)}</p>
        </section>` : ""}
        <section class="book-section book-ali-take" aria-labelledby="book-take-title">
          <h2 id="book-take-title">${escapeHtml(label.aliTake)}</h2>
          ${aliTake ? aliTake.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n") : `<p class="book-pending-note">${escapeHtml(label.aliTakePending)}</p>`}
        </section>
        <p class="book-links">
          <a href="${escapeHtml(getArticleUrl(slug, language))}">${escapeHtml(label.summaryLink)}</a>
          ${article.url ? ` · <a href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">${escapeHtml(label.sourceLink)}</a>` : ""}
        </p>
        ${related.length ? `<section class="book-section" aria-labelledby="book-related-title">
          <h2 id="book-related-title">${escapeHtml(label.related)}</h2>
          <ul class="book-related">
${related.map((other) => `            <li><a href="${getBookPath(other.slug, language)}">${escapeHtml(bookTitle(other, language))}</a> <small dir="ltr">${escapeHtml(other.article.author)}</small></li>`).join("\n")}
          </ul>
        </section>` : ""}
        <p class="author-profile-back"><a href="${getBooksIndexPath(language)}">${escapeHtml(label.backToBooks)}</a></p>
      </article>`;
  return shell({
    language,
    title: pageTitle,
    description,
    canonicalUrl: getBookUrl(slug, language),
    alternatesFor: (l) => getBookUrl(slug, l),
    structuredData,
    bodyHtml,
  });
}
