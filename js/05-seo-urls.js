/* ------------------------------------------------------------------
   5. URLs and SEO metadata
   ------------------------------------------------------------------ */
function getArticleShareUrl(article, language) {
  const url = new URL(getArticlePageUrl(article, language));

  url.hash = "daily-article-reader";

  return url.toString();
}

function getArticlePageUrl(article, language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const slug = getArticleSlug(article);
  const url = new URL(`articles/${slug}/${selectedLanguage}/`, liveSiteUrl);

  url.hash = "";

  return url.toString();
}

function getLanguagePageUrl(language, article = null) {
  if (article) {
    return getArticlePageUrl(article, language);
  }

  return new URL(language === "en" || language === "ar" ? `${language}/` : "", liveSiteUrl).toString();
}

function setMetaContent(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function setLinkHref(selector, href) {
  document.querySelector(selector)?.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);

  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
}

function updateSeoMetadata(language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const dictionary = translations[selectedLanguage];
  const article = selectedArticleIndex !== null ? articleCatalog[selectedArticleIndex] : null;
  const canonicalUrl = getLanguagePageUrl(selectedLanguage, article);
  const title = article
    ? `${article.title} | Ali Sodeyfi`
    : dictionary.documentTitle;
  const description = article
    ? article.summary?.[selectedLanguage] ?? article.summary?.en ?? ""
    : dictionary.metaDescription;

  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:type"]', article ? "article" : "website");
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:image"]', defaultShareImageUrl);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setMetaContent('meta[name="twitter:image"]', defaultShareImageUrl);
  setLinkHref('link[rel="canonical"]', canonicalUrl);
  setLinkHref('link[rel="alternate"][hreflang="fa"]', getLanguagePageUrl("fa", article));
  setLinkHref('link[rel="alternate"][hreflang="en"]', getLanguagePageUrl("en", article));
  setLinkHref('link[rel="alternate"][hreflang="ar"]', getLanguagePageUrl("ar", article));
  setLinkHref('link[rel="alternate"][hreflang="x-default"]', getLanguagePageUrl("fa", article));

  if (article) {
    upsertJsonLd("structured-data-current-article", {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description,
      author: {
        "@type": "Person",
        name: article.author,
      },
      publisher: {
        "@type": "Person",
        name: "Ali Sodeyfi",
        url: liveSiteUrl,
      },
      isBasedOn: article.url,
      mainEntityOfPage: canonicalUrl,
      inLanguage: selectedLanguage,
    });
  } else {
    document.getElementById("structured-data-current-article")?.remove();
  }
}

function updateArticleUrl(article, language, mode = "push") {
  if (!window.history?.[`${mode}State`]) {
    return;
  }

  const url = new URL(window.location.href);

  url.searchParams.delete("v");
  url.searchParams.set("article", getArticleSlug(article));
  url.searchParams.set("lang", translations[language] ? language : "fa");
  url.hash = "daily-article-reader";
  try {
    window.history[`${mode}State`](null, "", url);
  } catch {
    // URL sync is best-effort.
  }
}
