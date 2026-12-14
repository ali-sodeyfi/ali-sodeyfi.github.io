// Localized homepage rendering: static article cards plus meta/i18n injection.
import {
  cleanTrailingWhitespace,
  escapeHtml,
  getDictionary,
  getDirection,
  getFeedUrl,
  getHomepageUrl,
  getOgLocale,
} from "./helpers.mjs";

function renderStaticArticleLinks(data, language) {
  // Static cards are the no-JS fallback; the runtime re-renders them with
  // the full cross-language data-search-text once the catalog loads.
  // Keeping that attribute out of the static HTML roughly halves the
  // homepage gzip size, and search falls back to the card's visible text
  // if the catalog fetch fails (see filterArticleArchive).
  let cards = data.renderArticleArchiveCards(language)
    .replace(/ data-search-text="[^"]*"/g, "");
  for (const slug of data.futureScheduledSlugs ?? []) {
    cards = cards.replace(
      new RegExp(`\\s*<article class="article-card"[^>]*>(?:(?!</article>)[\\s\\S])*?/articles/${slug}/(?:(?!</article>)[\\s\\S])*?</article>`, "g"),
      "",
    );
  }

  return `<!-- STATIC_ARTICLE_LINKS_START -->${cards}\n        <!-- STATIC_ARTICLE_LINKS_END -->`;
}

function renderStaticTopicLinks(data, language) {
  const dictionary = getDictionary(data, language);
  const hubLabel = { fa: "بازارگاه و اعتماد", en: "Marketplaces & trust", ar: "الأسواق والثقة" }[language];
  const links = [
    ...(data.articleCategories ?? []).map((category) =>
      `            <a class="article-topic-filter" href="/topics/${category.id}/${language}/">${escapeHtml(category.label[language] ?? category.label.fa)}</a>`),
    `            <a class="article-topic-filter" href="/topics/marketplace-trust/${language}/">${escapeHtml(hubLabel)}</a>`,
  ].join("\n");
  return `<!-- STATIC_TOPIC_LINKS_START -->
          <nav class="article-topic-filters article-topic-links" aria-label="${escapeHtml(dictionary.articleBrowseTopicsLabel ?? "Topics")}">
${links}
          </nav>
          <!-- STATIC_TOPIC_LINKS_END -->`;
}

export function injectStaticArticleLinks(source, data, language) {
  const marker = /<!-- STATIC_ARTICLE_LINKS_START -->[\s\S]*?<!-- STATIC_ARTICLE_LINKS_END -->/;
  const topicMarker = /<!-- STATIC_TOPIC_LINKS_START -->[\s\S]*?<!-- STATIC_TOPIC_LINKS_END -->/;
  return source
    .replace(marker, renderStaticArticleLinks(data, language))
    .replace(topicMarker, renderStaticTopicLinks(data, language));
}

function replaceMetaContent(html, selector, value) {
  const escaped = escapeHtml(value);
  const pattern = new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(pattern, `$1${escaped}$2`);
}

export function renderLocalizedHomepage(source, data, language) {
  const dictionary = getDictionary(data, language);
  const canonicalUrl = getHomepageUrl(language);
  const locale = getOgLocale(language);
  const direction = getDirection(language);
  let html = injectStaticArticleLinks(source, data, language)
    .replace('<html lang="fa" dir="rtl">', `<html lang="${language}" dir="${direction}">`)
    .replace(/(href|src)="\.\//g, '$1="../')
    // srcset candidates are relative URLs too; without this the en/ar
    // portrait resolved to /en/assets/... and 404ed.
    .replace(/srcset="([^"]*)"/g, (_match, value) =>
      `srcset="${value.replace(/(^|,\s*)\.\//g, "$1../")}"`);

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
  // Selected-note cards link to the Persian topic archive in the fa
  // template; point them (and the RSS button) at this language instead.
  html = html
    .replace(/href="\/topics\/([a-z-]+)\/fa\/"/g, `href="/topics/$1/${language}/"`)
    .replace(/href="\/books\/fa\/"/g, `href="/books/${language}/"`)
    .replace(/(<a[^>]*data-rss-link[^>]*href=")[^"]*(")/, `$1/${language}/feed.xml$2`)
    .replace(/(<a[^>]*href=")[^"]*("[^>]*data-rss-link)/, `$1/${language}/feed.xml$2`);
  if (dictionary.newsletterPlaceholder) {
    html = html.replace(/(<input[^>]*id="newsletter-email"[^>]*placeholder=")[^"]*(")/,
      `$1${escapeHtml(dictionary.newsletterPlaceholder)}$2`);
  }
  const skipLabels = { fa: "رد شدن از ناوبری", en: "Skip to content", ar: "تخطَّ إلى المحتوى" };
  const ariaLabels = {
    fa: { nav: "ناوبری اصلی", language: "زبان", portrait: "تصویر و نمای کلی علی سدیفی", portraitAlt: "تصویر علی سدیفی", signals: "نشانه‌های برند شخصی" },
    en: { nav: "Main navigation", language: "Language", portrait: "Ali Sodeyfi portrait and snapshot", portraitAlt: "Ali Sodeyfi portrait", signals: "Personal brand signals" },
    ar: { nav: "التنقل الرئيسي", language: "اللغة", portrait: "صورة علي صديفي ونبذة عنه", portraitAlt: "صورة علي صديفي", signals: "مؤشرات العلامة الشخصية" },
  }[language];
  html = html
    .replace(/(<nav class="main-nav" aria-label=")[^"]*(")/, `$1${ariaLabels.nav}$2`)
    .replace(/(<div class="language-switcher" role="group" aria-label=")[^"]*(")/, `$1${ariaLabels.language}$2`)
    .replace(/(<aside class="portrait-panel" aria-label=")[^"]*(")/, `$1${ariaLabels.portrait}$2`)
    .replace(/(<img class="portrait-photo"[^>]* alt=")[^"]*(")/, `$1${ariaLabels.portraitAlt}$2`)
    .replace(/(<div class="brief-list" aria-label=")[^"]*(")/, `$1${ariaLabels.signals}$2`);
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

