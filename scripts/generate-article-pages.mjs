#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { relatedArticleGroups } from "./related-articles.mjs";
import { getSitemapDates, validateSitemapDate } from "./sitemap-dates.mjs";
import { readRuntimeSource } from "./runtime-modules.mjs";

const siteRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const siteUrl = "https://alisodeyfi.ir";
const scriptPath = join(siteRoot, "js");
const essaysPath = join(siteRoot, "data", "article-essays.json");
const catalogPath = join(siteRoot, "data", "article-catalog.json");
const articleRoot = join(siteRoot, "articles");
const sitemapPath = join(siteRoot, "sitemap.xml");
const homepagePath = join(siteRoot, "index.html");
const stylesheetVersion = "20260924-title-wrap";
const feedbackEmail = "Sodeyfi.ali@gmail.com";

function getDictionary(data, language) {
  return data.translations[language] ?? data.translations.fa;
}

function getDirection(language) {
  return language === "en" ? "ltr" : "rtl";
}

function getOgLocale(language) {
  return { fa: "fa_IR", en: "en_US", ar: "ar_EG" }[language] ?? "fa_IR";
}

// --- Escaping and URL helpers ---
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function cleanTrailingWhitespace(value) {
  return value.replace(/[ \t]+$/gm, "");
}

function getHomepageUrl(language) {
  return language === "fa" ? `${siteUrl}/` : `${siteUrl}/${language}/`;
}

function getFeedUrl(language) {
  return language === "fa" ? `${siteUrl}/feed.xml` : `${siteUrl}/${language}/feed.xml`;
}

function getHomepagePath(language) {
  return language === "fa" ? "/" : `/${language}/`;
}

function isFutureScheduled(data, article) {
  return data.futureScheduledSlugs?.has(data.getArticleSlug(article));
}

// --- Localized homepage rendering ---
function renderStaticArticleLinks(data, language) {
  let cards = data.renderArticleArchiveCards(language);
  for (const slug of data.futureScheduledSlugs ?? []) {
    cards = cards.replace(
      new RegExp(`\\s*<article class="article-card"[^>]*>(?:(?!</article>)[\\s\\S])*?/articles/${slug}/(?:(?!</article>)[\\s\\S])*?</article>`, "g"),
      "",
    );
  }

  return `<!-- STATIC_ARTICLE_LINKS_START -->${cards}\n        <!-- STATIC_ARTICLE_LINKS_END -->`;
}

function injectStaticArticleLinks(source, data, language) {
  const marker = /<!-- STATIC_ARTICLE_LINKS_START -->[\s\S]*?<!-- STATIC_ARTICLE_LINKS_END -->/;
  return source.replace(marker, renderStaticArticleLinks(data, language));
}

function replaceMetaContent(html, selector, value) {
  const escaped = escapeHtml(value);
  const pattern = new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(pattern, `$1${escaped}$2`);
}

function renderLocalizedHomepage(source, data, language) {
  const dictionary = getDictionary(data, language);
  const canonicalUrl = getHomepageUrl(language);
  const locale = getOgLocale(language);
  const direction = getDirection(language);
  let html = injectStaticArticleLinks(source, data, language)
    .replace('<html lang="fa" dir="rtl">', `<html lang="${language}" dir="${direction}">`)
    .replace(/(href|src)="\.\//g, '$1="../');

  html = replaceMetaContent(html, 'name="description"', dictionary.metaDescription);
  html = replaceMetaContent(html, 'property="og:title"', dictionary.documentTitle);
  html = replaceMetaContent(html, 'property="og:description"', dictionary.metaDescription);
  html = replaceMetaContent(html, 'property="og:url"', canonicalUrl);
  html = replaceMetaContent(html, 'property="og:locale"', locale);
  const alternateLocales = ["fa_IR", "en_US", "ar_EG"].filter((item) => item !== locale);
  let alternateIndex = 0;
  html = html.replace(/<meta property="og:locale:alternate" content="[^"]*" \/>/g,
    () => `<meta property="og:locale:alternate" content="${alternateLocales[alternateIndex++]}" />`);
  html = replaceMetaContent(html, 'name="twitter:title"', dictionary.documentTitle);
  html = replaceMetaContent(html, 'name="twitter:description"', dictionary.metaDescription);
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(dictionary.documentTitle)}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="fa" href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="fa" href="${getHomepageUrl("fa")}" />`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="en" href="${getHomepageUrl("en")}" />`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="ar" href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="ar" href="${getHomepageUrl("ar")}" />`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="x-default" href="${getHomepageUrl("fa")}" />`,
  );

  html = html.replace(
    /<link rel="alternate" type="application\/rss\+xml"[^>]*\/>/i,
    `<link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />`,
  );
  if (dictionary.articleSearchLabel) {
    html = html.replace(/(<input[^>]*data-article-search[^>]*aria-label=")[^"]*(")/,
      `$1${escapeHtml(dictionary.articleSearchLabel)}$2`);
  }
  if (dictionary.articleSearchPlaceholder) {
    html = html.replace(/(<input[^>]*data-article-search[^>]*placeholder=")[^"]*(")/,
      `$1${escapeHtml(dictionary.articleSearchPlaceholder)}$2`);
  }
  const skipLabels = { fa: "رد شدن از ناوبری", en: "Skip to content", ar: "تخطَّ إلى المحتوى" };
  html = html.replace(
    /(<a class="skip-link" href="#top">)[^<]*(<\/a>)/,
    `$1${skipLabels[language] ?? skipLabels.fa}$2`,
  );

  html = html.replace(
    /(<[^>]*data-lang="(?:fa|en|ar)"[^>]*aria-pressed=")[^"]*("[^>]*>)/g,
    (match, prefix, suffix) => `${prefix}${match.includes(`data-lang="${language}"`) ? "true" : "false"}${suffix}`,
  );
  html = html.replace(
    /(<[a-z][^>]*data-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/[^>]+>)/gi,
    (match, opening, key, _content, closing) =>
      `${opening}${escapeHtml(dictionary[key] ?? "")}${closing}`,
  );

  return cleanTrailingWhitespace(html);
}

// --- Loading site data by evaluating the js/ runtime modules in a VM sandbox ---
function getSiteData(source, articleEssays, articleCatalog) {
  const runtimeSource = source.replace(/initializeSite\(\);\s*$/s, "") + `
articleCatalog = globalThis.__injectedCatalog;` + `
globalThis.__articlePageData = {
  articleCategories,
  defaultArticleEssay,
  articleEssayExpansion,
  translations,
  getArticleSlug,
  renderArticleArchiveCards,
};
`;

  const emptyElement = {
    dataset: {},
    textContent: "",
    setAttribute() {},
    getAttribute() {
      return null;
    },
  };
  const documentElement = { lang: "fa", dir: "rtl" };
  const document = {
    documentElement,
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getElementById() {
      return null;
    },
    createElement() {
      return emptyElement;
    },
  };
  const window = {
    location: { search: "", href: `${siteUrl}/` },
    history: {},
    addEventListener() {},
  };

  const context = {
    console,
    Date,
    Intl,
    URL,
    URLSearchParams,
    document,
    window,
    localStorage: {
      getItem() {
        return null;
      },
      setItem() {},
    },
    navigator: {},
    fetch: async () => ({ ok: false }),
    setTimeout,
    requestAnimationFrame() {},
    Element: class Element {},
  };

  context.__injectedCatalog = articleCatalog;
  vm.runInNewContext(runtimeSource, context, { filename: scriptPath });

  return { ...context.__articlePageData, articleEssays, articleCatalog };
}

// --- Article page rendering ---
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
          <h3 id="article-feedback-title">${escapeHtml(dictionary.articleFeedbackTitle ?? "")}</h3>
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

function getArticleUrl(slug, language) {
  return `${siteUrl}/articles/${slug}/${language}/`;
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

function getPageHtml(data, article, language) {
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: `${siteUrl}/assets/ali-sodeyfi.jpg`,
    ...(publishDate ? { datePublished: publishDate, dateModified: publishDate } : {}),
    author: {
      "@type": "Person",
      name: "Ali Sodeyfi",
      alternateName: "علی سدیفی",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Ali Sodeyfi",
      url: siteUrl,
    },
    isBasedOn: article.url,
    mainEntityOfPage: canonicalUrl,
    inLanguage: language,
    about: article.tags[language] ?? article.tags.en,
  };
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
    <meta name="description" content="${escapeHtml(metaDescription)}" />
    <meta name="robots" content="${isFutureScheduled(data, article) ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
    ${alternateLinks}
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(metaDescription)}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Ali Sodeyfi" />
    <meta property="og:image" content="${siteUrl}/assets/og-cover.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Ali Sodeyfi" />
    <meta property="og:locale" content="${language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US"}" />
${["fa_IR", "en_US", "ar_EG"].filter((l) => l !== (language === "fa" ? "fa_IR" : language === "ar" ? "ar_EG" : "en_US")).map((l) => `    <meta property="og:locale:alternate" content="${l}" />`).join("\n")}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}" />
    <meta name="twitter:image" content="${siteUrl}/assets/og-cover.jpg" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <link rel="stylesheet" href="/article-page.css?v=${relatedArticles ? "20260926-related" : stylesheetVersion}" />
    <script type="application/ld+json">${escapeJsonLd(structuredData)}</script>
  </head>
  <body class="article-page">
    <header class="article-page-header">
      <a class="article-page-brand" href="${getHomepagePath(language)}" aria-label="Ali Sodeyfi">
        <span class="article-page-brand-mark">AS</span>
        <span>
          <strong>Ali Sodeyfi</strong>
          <small>${escapeHtml(getBrandSubtitle(language))}</small>
        </span>
      </a>
      <nav class="article-page-languages" aria-label="Language">
        <a href="${getArticleUrl(slug, "fa")}"${language === "fa" ? ' aria-current="page"' : ""}>FA</a>
        <a href="${getArticleUrl(slug, "en")}"${language === "en" ? ' aria-current="page"' : ""}>EN</a>
        <a href="${getArticleUrl(slug, "ar")}"${language === "ar" ? ' aria-current="page"' : ""}>AR</a>
      </nav>
    </header>

    <main class="article-page-main">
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
            <span>${escapeHtml(article.author)}</span>
            <span>${escapeHtml(article.source)}</span>
            <span>${escapeHtml(article.year)}</span>
          </div>
          <div class="article-page-actions">
            <a class="button primary" href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">${escapeHtml(sourceLabel)}</a>
            <a class="button" href="${getHomepagePath(language)}#articles">${escapeHtml(homeLabel)}</a>
          </div>
          <p class="article-page-status" aria-live="polite"></p>
        </header>

        <section class="article-body article-page-body" id="article-body">
          <p class="article-section-label">${escapeHtml(translationLabel)}</p>
          <p class="article-translation-note">${escapeHtml(dictionary.articleTranslationNote ?? "")}</p>
          ${renderParagraphs(essay.paragraphs)}
          ${renderAdvice(essay.advice, dictionary.articleAdviceLabel ?? "")}
          ${renderTakeaways(essay.takeaways, dictionary.articleTakeawaysLabel ?? "")}
          ${renderArticleFeedback(data, article, language)}
          <p class="article-note">${escapeHtml(dictionary.articleCopyrightNote ?? "")}</p>
        </section>${relatedArticles}
      </article>
    </main>

    <footer class="article-page-footer">
      <a href="${getHomepagePath(language)}#articles">Ali Sodeyfi</a>
      <span>${escapeHtml(dictionary.footerText ?? getBrandSubtitle(language))}</span>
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
  </body>
</html>
`;
}

// --- Sitemap, topic pages and RSS feeds ---
function buildSitemap(data, dates) {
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

function getTopicUrl(categoryId, language) {
  return `${siteUrl}/topics/${categoryId}/${language}/`;
}

function getTopicPageHtml(data, category, language) {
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
    <main style="max-width: 46rem; margin: 8vh auto; padding: 1.5rem;">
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

function buildFeed(data, language, buildDate) {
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

// --- Entry point ---
async function main() {
  const source = await readRuntimeSource(siteRoot);
  const homepageSource = await readFile(homepagePath, "utf8");
  const articleEssays = JSON.parse(await readFile(essaysPath, "utf8"));
  const articleCatalog = JSON.parse(await readFile(catalogPath, "utf8"));
  const data = getSiteData(source, articleEssays, articleCatalog);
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

  for (const category of data.articleCategories) {
    for (const language of ["fa", "en", "ar"]) {
      const directory = join(siteRoot, "topics", category.id, language);
      await mkdir(directory, { recursive: true });
      await writeFile(join(directory, "index.html"), getTopicPageHtml(data, category, language), "utf8");
    }
  }

  await writeFile(sitemapPath, buildSitemap(data, getSitemapDates(siteRoot, buildDate)), "utf8");
  for (const language of ["fa", "en", "ar"]) {
    const feedPath = language === "fa" ? join(siteRoot, "feed.xml") : join(siteRoot, language, "feed.xml");
    await writeFile(feedPath, buildFeed(data, language, buildDate), "utf8");
  }
  console.log(`Generated ${data.articleCatalog.length * 3} article pages and sitemap.xml.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack ?? error.message : error);
  process.exit(1);
});
