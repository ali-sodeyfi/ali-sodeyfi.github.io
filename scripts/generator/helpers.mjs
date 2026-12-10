// Escaping, locale and URL helpers shared by every generator module.
import { siteUrl } from "./config.mjs";

export function getDictionary(data, language) {
  return data.translations[language] ?? data.translations.fa;
}

export function getDirection(language) {
  return language === "en" ? "ltr" : "rtl";
}

export function getOgLocale(language) {
  return { fa: "fa_IR", en: "en_US", ar: "ar_EG" }[language] ?? "fa_IR";
}

// --- Escaping and URL helpers ---
export function escapeHtml(value) {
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

export function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function cleanTrailingWhitespace(value) {
  return value.replace(/[ \t]+$/gm, "");
}

export function getHomepageUrl(language) {
  return language === "fa" ? `${siteUrl}/` : `${siteUrl}/${language}/`;
}

export function getFeedUrl(language) {
  return language === "fa" ? `${siteUrl}/feed.xml` : `${siteUrl}/${language}/feed.xml`;
}

export function getHomepagePath(language) {
  return language === "fa" ? "/" : `/${language}/`;
}

export function isFutureScheduled(data, article) {
  return data.futureScheduledSlugs?.has(data.getArticleSlug(article));
}

export function getArticleUrl(slug, language) {
  return `${siteUrl}/articles/${slug}/${language}/`;
}

export function getTopicUrl(categoryId, language) {
  return `${siteUrl}/topics/${categoryId}/${language}/`;
}

// The marketplace-and-trust hub is a cross-category topic archive: an
// article belongs there when its title, tags or summaries actually talk
// about marketplaces, platforms or trust (not merely because it is about
// product in general). Scheduled articles are filtered by callers.
const marketplaceTrustKeywords = [
  "اعتماد", "بازارگاه", "پلتفرم", "شهرت",
  "trust", "marketplace", "platform", "reputation",
];
export function isMarketplaceTrustArticle(article) {
  const haystack = JSON.stringify([
    article.title, article.tags, article.summary, article.seoTitle,
  ]).toLowerCase();
  return marketplaceTrustKeywords.some((keyword) => haystack.includes(keyword));
}


// PWA install/offline wiring shared by generated pages. The homepage
// registers the same worker from js/09-app.js; article/topic pages use
// this inline snippet so a first visit there is covered too.
export const pwaHeadLinks = `<link rel="manifest" href="/manifest.webmanifest" />
    <link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="Ali Sodeyfi" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />`;

export const serviceWorkerRegistration = `<script>
      if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
          navigator.serviceWorker.register("/service-worker.js").catch(() => {});
        });
      }
    </script>`;

// Measurement/newsletter tooling. GA4 is configured in site-config.js;
// first-party analytics/newsletter stay off until a Worker endpoint is set.
export const siteToolsScripts = `<script defer src="/site-config.js"></script>
    <script defer src="/js/site-tools.js"></script>`;
