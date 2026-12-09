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

