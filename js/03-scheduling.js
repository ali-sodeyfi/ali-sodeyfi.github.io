/* ------------------------------------------------------------------
   3. Scheduling, dates and article lookup
   ------------------------------------------------------------------ */
function getDailyArticleIndex() {
  if (!articleCatalog.length) {
    return 0;
  }

  const scheduledIndex = getLatestScheduledSiteArticleIndex();

  if (scheduledIndex !== null) {
    return scheduledIndex;
  }

  const tehranOffsetMs = 3.5 * 60 * 60 * 1000;
  const tehranNow = new Date(Date.now() + tehranOffsetMs);
  const dayNumber = Math.floor(
    Date.UTC(
      tehranNow.getUTCFullYear(),
      tehranNow.getUTCMonth(),
      tehranNow.getUTCDate(),
    ) / 86400000,
  );

  return dayNumber % articleCatalog.length;
}

function getLatestScheduledSiteArticleIndex() {
  if (!publishingPlan?.queue?.length) {
    return null;
  }

  const now = Date.now();
  const latestItem = publishingPlan.queue
    .filter((item) => {
      const publishTime = Date.parse(item.publishAt);

      return (
        (item.channel === "site" || item.target === "site") &&
        item.articleSlug &&
        !Number.isNaN(publishTime) &&
        publishTime <= now &&
        !["draft", "queued"].includes(item.status)
      );
    })
    .sort((first, second) => Date.parse(second.publishAt) - Date.parse(first.publishAt))[0];

  if (!latestItem) {
    return null;
  }

  const index = articleCatalog.findIndex(
    (article) => getArticleSlug(article) === latestItem.articleSlug,
  );

  return index >= 0 ? index : null;
}

function numberLocale(language) {
  return language === "en" ? "en-US" : language === "ar" ? "ar-EG" : "fa-IR";
}

function getTehranDate(language) {
  const locale = numberLocale(language);

  return new Intl.DateTimeFormat(locale, {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

function getArticleSlug(article) {
  return article.title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getArticleContentTypeLabel(article, language) {
  if (article.contentType !== "book-summary") {
    return "";
  }
  return { fa: "خلاصهٔ کتاب", en: "Book summary", ar: "ملخص كتاب" }[language] ?? "Book summary";
}

function getArticleBySlug(slug) {
  return articleCatalog.find((article) => getArticleSlug(article) === slug) ?? null;
}

function getArticleIndexFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get("article");

  if (!requestedSlug) {
    return null;
  }

  const index = articleCatalog.findIndex((article) => getArticleSlug(article) === requestedSlug);

  return index >= 0 ? index : null;
}

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");

  if (requestedLanguage && translations[requestedLanguage]) {
    return requestedLanguage;
  }

  const pathLanguage = window.location.pathname.match(/^\/(en|ar)(?:\/|$)/)?.[1];

  if (pathLanguage && translations[pathLanguage]) {
    return pathLanguage;
  }

  const storedLanguage = readStoredValue("site-language");

  return storedLanguage && translations[storedLanguage] ? storedLanguage : "fa";
}
