// Article page rendering: essay assembly, feedback block, related links
// and the full trilingual HTML document for one article.
import { relatedArticleGroups } from "../related-articles.mjs";
import { feedbackEmail, siteUrl, stylesheetVersion } from "./config.mjs";
import {
  escapeHtml,
  escapeJsonLd,
  getArticleUrl,
  getDictionary,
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
import { getAuthorPath, getAuthorUrl, getImageCreditsPath, imageCreditsLabels, renderAuthorAvatar } from "./authors.mjs";
import { getBookPath, isBook } from "./books.mjs";

function getEssay(data, article, language) {
  const essay =
    data.articleEssays[article.title]?.[language] ??
    data.defaultArticleEssay[language] ??
    data.defaultArticleEssay.en;
  const paragraphs = [...(essay.paragraphs ?? [])];
  const takeaways = [...(essay.takeaways ?? [])];
  const advice = [...(essay.advice ?? [])];
  const minimumParagraphs = language === "fa" ? 5 : 4;
  const minimumTakeaways = language === "fa" ? 5 : 4;
  const expansion = data.articleEssayExpansion[language] ?? data.articleEssayExpansion.en;

  while (paragraphs.length < minimumParagraphs && expansion.paragraphs.length > 0) {
    const offset = paragraphs.length - (essay.paragraphs?.length ?? 0);
    paragraphs.push(expansion.paragraphs[offset % expansion.paragraphs.length](article));
  }

  while (takeaways.length < minimumTakeaways && expansion.takeaways.length > 0) {
    const offset = takeaways.length - (essay.takeaways?.length ?? 0);
    takeaways.push(expansion.takeaways[offset % expansion.takeaways.length](article));
  }

  return { paragraphs, takeaways, advice };
}

function renderParagraphs(paragraphs) {
  return paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n");
}

function renderAdvice(advice, label) {
  if (!advice.length) {
    return "";
  }

  return `
        <div class="article-advice">
          <p class="article-section-label">${escapeHtml(label)}</p>
          <ol>${advice.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
        </div>`;
}

function renderTakeaways(takeaways, label) {
  return `
        <div class="article-takeaways">
          <p class="article-section-label">${escapeHtml(label)}</p>
          <ul>${takeaways.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>`;
}

function renderArticleFeedback(data, article, language) {
  const dictionary = getDictionary(data, language);
  const slug = data.getArticleSlug(article);
  const feedbackUrl = getArticleUrl(slug, language);
  const feedbackKey = `article-feedback:${slug}:${language}`;
  const choices = [
    ["useful", dictionary.articleFeedbackUseful],
    ["question", dictionary.articleFeedbackQuestion],
    ["disagree", dictionary.articleFeedbackDisagree],
  ];

  return `
        <section class="article-feedback" data-article-feedback data-feedback-key="${escapeHtml(feedbackKey)}" data-feedback-title="${escapeHtml(article.title)}" data-feedback-url="${escapeHtml(feedbackUrl)}" aria-labelledby="article-feedback-title">
          <p class="article-section-label">${escapeHtml(dictionary.articleFeedbackLabel ?? "")}</p>
          <h2 id="article-feedback-title">${escapeHtml(dictionary.articleFeedbackTitle ?? "")}</h2>
          <p class="article-feedback-intro">${escapeHtml(dictionary.articleFeedbackIntro ?? "")}</p>
          <div class="article-feedback-reactions" role="group" aria-label="${escapeHtml(dictionary.articleFeedbackTitle ?? "")}">
            ${choices
              .map(
                ([value, label]) => `
              <button class="article-feedback-choice" type="button" data-feedback-choice="${value}" aria-pressed="false">${escapeHtml(label)}</button>`,
              )
              .join("")}
          </div>
          <form class="article-feedback-form" data-article-feedback-form action="mailto:${feedbackEmail}" method="post">
            <label class="article-feedback-field">
              <span>${escapeHtml(dictionary.articleFeedbackPlaceholder ?? "")}</span>
              <textarea name="message" data-feedback-message rows="4" placeholder="${escapeHtml(dictionary.articleFeedbackPlaceholder ?? "")}"></textarea>
            </label>
            <div class="article-feedback-form-footer">
              <span class="article-feedback-email-hint">${escapeHtml(dictionary.articleFeedbackEmailHint ?? "")}</span>
              <button class="button primary" type="submit">${escapeHtml(dictionary.articleFeedbackSubmit ?? "")}</button>
            </div>
            <p class="article-feedback-status" data-feedback-status aria-live="polite"></p>
          </form>
        </section>`;
}


// "برداشت من" (Ali's own take): rendered ONLY from explicit, approved
// editorial data on the catalog entry:
//   "aliTake": { "status": "approved",
//                "fa": ["..."], "en": ["..."], "ar": ["..."] }
// No aliTake, a non-approved status, or no paragraphs for the language
// means no section at all. Never synthesize a personal view for Ali from
// the essay, summary or takeaways. See ARCHITECTURE.md / CONTENT_AUTOMATION.md.
export function renderAliTake(article, language, label) {
  const take = article.aliTake;
  if (!take || take.status !== "approved") return "";
  const paragraphs = (Array.isArray(take[language]) ? take[language] : [])
    .map((item) => String(item).trim()).filter(Boolean);
  if (!paragraphs.length) return "";
  return `
        <section class="article-ali-take" aria-labelledby="article-ali-take-title">
          <p class="article-section-label" id="article-ali-take-title">${escapeHtml(label)}</p>
          ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n          ")}
        </section>`;
}

function renderTopicLinks(data, article, language) {
  const dictionary = getDictionary(data, language);
  const category = data.articleCategories.find((item) => item.id === article.category);
  const links = [];
  if (category) {
    links.push(`<a href="/topics/${category.id}/${language}/">${escapeHtml(category.label[language] ?? category.label.fa)}</a>`);
  }
  if (isMarketplaceTrustArticle(article)) {
    const hubLabel = { fa: "بازارگاه و اعتماد", en: "Marketplaces & trust", ar: "الأسواق والثقة" }[language];
    links.push(`<a href="/topics/marketplace-trust/${language}/">${escapeHtml(hubLabel)}</a>`);
  }
  if (!links.length) return "";
  return `
        <nav class="article-topic-links" aria-label="${escapeHtml(dictionary.articleTopicLabel ?? "Related topic")}">
          <span>${escapeHtml(dictionary.articleTopicLabel ?? "Related topic")}:</span> ${links.join(" · ")}
        </nav>`;
}

function renderRelatedArticles(data, article, language) {
  const slug = data.getArticleSlug(article);
  const group = relatedArticleGroups.find((items) => items.some((item) => item.slug === slug));
  if (!group) return "";

  const heading = {
    fa: "مقاله‌های مرتبط",
    en: "Related articles",
    ar: "مقالات ذات صلة",
  }[language];
  const items = group.filter((item) => item.slug !== slug).map((item) => {
    const target = data.articleCatalog.find((candidate) => data.getArticleSlug(candidate) === item.slug);
    if (!target || !item.titles[language] || !target.summary[language]) {
      throw new Error(`Invalid related article: ${item.slug} (${language})`);
    }
    return `
            <li>
              <a href="${getArticleUrl(item.slug, language)}">${escapeHtml(item.titles[language])}</a>
              <p>${escapeHtml(target.summary[language])}</p>
            </li>`;
  }).join("");

  return `
        <nav class="article-related" aria-labelledby="article-related-title">
          <h2 id="article-related-title">${escapeHtml(heading)}</h2>
          <ul>${items}
          </ul>
        </nav>`;
}

function getArticleCredit(article) {
  const parts =
    article.source === article.author
      ? [article.source, article.year]
      : [article.source, article.author, article.year];

  return parts.join(" · ");
}

function getPageTitle(article, language, dictionary) {
  if (article.seoTitle?.[language]) {
    return article.seoTitle[language];
  }

  if (language === "fa") {
    return `${article.title} | ترجمه و برداشت آزاد`;
  }

  if (language === "ar") {
    return `${article.title} | ترجمة وملاحظات`;
  }

  return `${article.title} | Notes on building`;
}

function getBrandSubtitle(language) {
  if (language === "fa") {
    return "یادداشت‌هایی درباره ساختن";
  }

  if (language === "ar") {
    return "ملاحظات عن البناء";
  }

  return "Notes on building";
}

function getArticleContentTypeLabel(article, language) {
  if (article.contentType !== "book-summary") {
    return "";
  }
  return { fa: "خلاصهٔ کتاب", en: "Book summary", ar: "ملخص كتاب" }[language] ?? "Book summary";
}

function truncateMetaDescription(value, limit = 165) {
  const text = String(value ?? "").trim();
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  const boundary = Math.max(cut.lastIndexOf(" "), cut.lastIndexOf("،"), cut.lastIndexOf(","));
  return `${(boundary > limit * 0.6 ? cut.slice(0, boundary) : cut).trim()}…`;
}

export function getPageHtml(data, article, language) {
  const dictionary = getDictionary(data, language);
  const essay = getEssay(data, article, language);
  const slug = data.getArticleSlug(article);
  const canonicalUrl = getArticleUrl(slug, language);
  const title = getPageTitle(article, language, dictionary);
  const description = article.seoDescription?.[language] ?? article.summary[language] ?? article.summary.en;
  const metaDescription = truncateMetaDescription(description);
  const direction = getDirection(language);
  const sourceLabel = dictionary.articleReadLabel ?? "Original source";
  const homeLabel =
    language === "fa"
      ? "بازگشت به همه مقاله‌ها"
      : language === "ar"
        ? "العودة إلى كل المقالات"
        : "Back to all articles";
  const translationLabel = dictionary.articleOnSiteLabel ?? "Translation and notes";
  const shareLabel = dictionary.articleShareLabel ?? "Share";
  const shareSuccess = dictionary.articleShareSuccess ?? "Article link copied.";
  const relatedArticles = renderRelatedArticles(data, article, language);
  const publishDate = data.publishDates?.get(slug);
  const category = data.articleCategories.find((item) => item.id === article.category);
  const categoryLabel = category?.label[language] ?? article.category ?? "";
  const tags = article.tags[language] ?? article.tags.en ?? [];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/assets/ali-sodeyfi.jpg`,
      width: 900,
      height: 900,
    },
    ...(publishDate ? { datePublished: publishDate, dateModified: publishDate } : {}),
    author: {
      "@type": "Person",
      name: "Ali Sodeyfi",
      alternateName: "علی سدیفی",
      url: `${siteUrl}/`,
    },
    publisher: {
      "@type": "Person",
      name: "Ali Sodeyfi",
      url: `${siteUrl}/`,
    },
    isBasedOn: article.url,
    mainEntityOfPage: canonicalUrl,
    inLanguage: language,
    ...(categoryLabel ? { articleSection: categoryLabel } : {}),
    ...(tags.length ? { keywords: tags.join(", "), about: tags } : {}),
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ali Sodeyfi", item: getHomepageUrl(language) },
      ...(category
        ? [{ "@type": "ListItem", position: 2, name: categoryLabel, item: getTopicUrl(category.id, language) }]
        : []),
      {
        "@type": "ListItem",
        position: category ? 3 : 2,
        name: title,
        item: canonicalUrl,
      },
    ],
  };
  const articleMetaTags = [
    ...(publishDate
      ? [
          `<meta property="article:published_time" content="${publishDate}" />`,
          `<meta property="article:modified_time" content="${publishDate}" />`,
        ]
      : []),
    `<meta property="article:author" content="Ali Sodeyfi" />`,
    ...(categoryLabel
      ? [`<meta property="article:section" content="${escapeHtml(categoryLabel)}" />`]
      : []),
    ...tags.map((tag) => `<meta property="article:tag" content="${escapeHtml(tag)}" />`),
  ].join("\n    ");
  const alternateLinks = ["fa", "en", "ar", "x-default"]
    .map(
      (alternateLanguage) => {
        const href =
          alternateLanguage === "x-default"
            ? getArticleUrl(slug, "fa")
            : getArticleUrl(slug, alternateLanguage);
        return `<link rel="alternate" hreflang="${alternateLanguage}" href="${href}" />`;
      },
    )
    .join("\n    ");

  return `<!doctype html>
<html lang="${language}" dir="${direction}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="color-scheme" content="light" />
    <meta name="description" content="${escapeHtml(metaDescription)}" />
    <meta name="robots" content="${isFutureScheduled(data, article) ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
    ${alternateLinks}
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(metaDescription)}" />
    <meta property="og:type" content="article" />
    ${articleMetaTags}
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Ali Sodeyfi" />
    <meta property="og:image" content="${siteUrl}/assets/og-cover.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(title)}" />
    <meta property="og:locale" content="${language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US"}" />
${["fa_IR", "en_US", "ar_EG"].filter((l) => l !== (language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US")).map((l) => `    <meta property="og:locale:alternate" content="${l}" />`).join("\n")}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}" />
    <meta name="twitter:image" content="${siteUrl}/assets/og-cover.jpg" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${pwaHeadLinks}
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <link rel="stylesheet" href="/article-page.css?v=${stylesheetVersion}" />
    <script type="application/ld+json">${escapeJsonLd(structuredData)}</script>
    <script type="application/ld+json">${escapeJsonLd(breadcrumbData)}</script>
  </head>
  <body class="article-page">
    <a class="skip-link" href="#top">${{ fa: "رد شدن از ناوبری", en: "Skip to content", ar: "تخطَّ إلى المحتوى" }[language]}</a>
    <header class="article-page-header">
      <a class="article-page-brand" href="${getHomepagePath(language)}" aria-label="Ali Sodeyfi">
        <span class="article-page-brand-mark">AS</span>
        <span>
          <strong>Ali Sodeyfi</strong>
          <small>${escapeHtml(getBrandSubtitle(language))}</small>
        </span>
      </a>
      <nav class="article-page-languages" aria-label="${{ fa: "زبان", en: "Language", ar: "اللغة" }[language]}">
        <a href="${getArticleUrl(slug, "fa")}" lang="fa" hreflang="fa" aria-label="فارسی"${language === "fa" ? ' aria-current="page"' : ""}>FA</a>
        <a href="${getArticleUrl(slug, "en")}" lang="en" hreflang="en" aria-label="English"${language === "en" ? ' aria-current="page"' : ""}>EN</a>
        <a href="${getArticleUrl(slug, "ar")}" lang="ar" hreflang="ar" aria-label="العربية"${language === "ar" ? ' aria-current="page"' : ""}>AR</a>
      </nav>
    </header>

    <main class="article-page-main" id="top" tabindex="-1">
      <article class="article-page-card" aria-labelledby="article-page-title">
        <div class="article-page-topline">
          <span>${escapeHtml(getArticleContentTypeLabel(article, language) ? `${getArticleContentTypeLabel(article, language)} · ${translationLabel}` : translationLabel)}</span>
          <span>${escapeHtml(getArticleCredit(article))}</span>
        </div>

        <header class="article-page-hero" id="daily-article-reader">
          <div class="article-page-heading-row">
            <div>
              <p class="article-kicker">${escapeHtml(dictionary.articleSelectedLabel ?? "Selected translation")}</p>
              <h1 id="article-page-title" class="article-title" dir="ltr">${escapeHtml(article.title)}</h1>
            </div>
            <button class="article-share-button article-page-share" type="button" aria-label="${escapeHtml(shareLabel)}" title="${escapeHtml(shareLabel)}">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <path d="m8.59 13.51 6.83 3.98"></path>
                <path d="m15.41 6.51-6.82 3.98"></path>
              </svg>
            </button>
          </div>
          <p class="article-page-summary">${escapeHtml(description)}</p>
          <div class="article-page-meta">
            <a class="article-author-link" href="${getAuthorPath(article.author, language)}" aria-label="${escapeHtml({ fa: `پروفایل ${article.author}`, en: `${article.author} profile`, ar: `ملف ${article.author}` }[language])}">
              ${renderAuthorAvatar(article.author, language)}
              <span dir="ltr">${escapeHtml(article.author)}</span>
            </a>
            <span>${escapeHtml(article.source)}</span>
            <span>${escapeHtml(article.year)}</span>
          </div>
          <div class="article-page-actions">
            <a class="button primary" href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">${escapeHtml(sourceLabel)}</a>
            <a class="button" href="${getHomepagePath(language)}#articles">${escapeHtml(homeLabel)}</a>${isBook(article) && !isFutureScheduled(data, article) ? `<a class="button" href="${getBookPath(slug, language)}">${escapeHtml({ fa: "صفحه مفصل کتاب", en: "Detailed book page", ar: "صفحة الكتاب المفصلة" }[language])}</a>` : ""}
          </div>
          <p class="article-page-status" aria-live="polite"></p>
        </header>

        <section class="article-body article-page-body" id="article-body">
          <p class="article-section-label">${escapeHtml(translationLabel)}</p>
          <p class="article-translation-note">${escapeHtml(dictionary.articleTranslationNote ?? "")}</p>
          ${renderParagraphs(essay.paragraphs)}
          ${renderAdvice(essay.advice, dictionary.articleAdviceLabel ?? "")}
          ${renderTakeaways(essay.takeaways, dictionary.articleTakeawaysLabel ?? "")}
          ${renderAliTake(article, language, dictionary.aliTakeLabel ?? "برداشت من")}
          ${renderArticleFeedback(data, article, language)}
          <p class="article-note">${escapeHtml(dictionary.articleCopyrightNote ?? "")}</p>
        </section>${relatedArticles}${renderTopicLinks(data, article, language)}
      </article>
    </main>

    <footer class="article-page-footer">
      <a href="${getHomepagePath(language)}#articles">Ali Sodeyfi</a>
      <span>${escapeHtml(dictionary.footerText ?? getBrandSubtitle(language))}</span>
      <a class="image-credits-link" href="${getImageCreditsPath(language)}">${imageCreditsLabels[language].title}</a>
    </footer>

    <script>
      const shareButton = document.querySelector(".article-page-share");
      const status = document.querySelector(".article-page-status");
      const shareUrl = ${JSON.stringify(`${canonicalUrl}#daily-article-reader`)};
      shareButton?.addEventListener("click", async () => {
        try {
          if (navigator.share) {
            await navigator.share({ title: ${JSON.stringify(article.title)}, text: ${JSON.stringify(dictionary.articleShareText ?? article.title)}, url: shareUrl });
          } else {
            await navigator.clipboard.writeText(shareUrl);
          }
          if (status) status.textContent = ${JSON.stringify(shareSuccess)};
        } catch (error) {
          if (error?.name === "AbortError") return;
          try {
            await navigator.clipboard.writeText(shareUrl);
            if (status) status.textContent = ${JSON.stringify(shareSuccess)};
          } catch {
            if (status) status.textContent = shareUrl;
          }
        }
      });

      const feedbackRoot = document.querySelector("[data-article-feedback]");
      const feedbackStatus = feedbackRoot?.querySelector("[data-feedback-status]");
      const feedbackMessage = feedbackRoot?.querySelector("[data-feedback-message]");
      const feedbackKey = feedbackRoot?.dataset.feedbackKey;
      const savedFeedback = (() => {
        try {
          return feedbackKey ? localStorage.getItem(feedbackKey) : "";
        } catch {
          return "";
        }
      })();

      feedbackRoot?.querySelectorAll("[data-feedback-choice]").forEach((button) => {
        const selected = button.dataset.feedbackChoice === savedFeedback;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      feedbackRoot?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-feedback-choice]");
        if (!button) return;
        try {
          localStorage.setItem(feedbackKey, button.dataset.feedbackChoice);
        } catch {}
        feedbackRoot.querySelectorAll("[data-feedback-choice]").forEach((choice) => {
          const selected = choice === button;
          choice.classList.toggle("is-selected", selected);
          choice.setAttribute("aria-pressed", String(selected));
        });
        if (feedbackStatus) feedbackStatus.textContent = ${JSON.stringify(dictionary.articleFeedbackSaved ?? "")};
      });

      feedbackRoot?.querySelector("form")?.addEventListener("submit", (event) => {
        event.preventDefault();
        const message = feedbackMessage?.value.trim() ?? "";
        if (!message) {
          if (feedbackStatus) feedbackStatus.textContent = ${JSON.stringify(dictionary.articleFeedbackEmpty ?? "")};
          feedbackMessage?.focus();
          return;
        }
        const subject = ${JSON.stringify(`${article.title} | ${dictionary.articleFeedbackSubject ?? "Article feedback"}`)};
        const body = message + "\\n\\n" + ${JSON.stringify(canonicalUrl)};
        if (feedbackStatus) feedbackStatus.textContent = ${JSON.stringify(dictionary.articleFeedbackEmailHint ?? "")};
        window.location.href = "mailto:${feedbackEmail}?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });
    </script>
    ${serviceWorkerRegistration}
    ${siteToolsScripts}
  </body>
</html>
`;
}

