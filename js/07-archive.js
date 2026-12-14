/* ------------------------------------------------------------------
   7. Archive: cards, filters, search and selection
   ------------------------------------------------------------------ */
function getArticleCategory(article) {
  const category = articleCategories.find((item) => item.id === article.category);
  if (!category) {
    throw new Error(`Missing article category: ${article.title}`);
  }
  return category;
}

function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u064b-\u0652\u0640\u200c]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ى/g, "ی")
    .replace(/ة/g, "ه")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .toLowerCase();
}


function getAuthorSlug(name) {
  return String(name).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/['’]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "author";
}

function getAuthorInitials(name) {
  const words = String(name).replace(/&/g, " ").split(/\s+/)
    .filter((word) => word && !/^(and|the|of)$/i.test(word));
  if (!words.length) return "A";
  return `${words[0][0]}${words.length > 1 ? words.at(-1)[0] : ""}`.toUpperCase();
}

function renderArticleAuthorLink(article, language) {
  const photo = typeof authorPhotosByName !== "undefined" ? authorPhotosByName[article.author] : null;
  const avatar = photo
    ? `<img class="author-avatar author-photo" src="/assets/authors/${escapeHtml(photo)}" alt="" width="88" height="88" loading="lazy" decoding="async" />`
    : `<span class="author-avatar" aria-hidden="true">${escapeHtml(getAuthorInitials(article.author))}</span>`;
  return `<a class="article-card-author" href="/authors/${getAuthorSlug(article.author)}/${language}/">${avatar}<span dir="ltr">${escapeHtml(article.author)}</span></a>`;
}

function renderArticleArchiveCards(language) {
  const dictionary = getDictionary(language);
  return articleCatalog.map((article) => {
    const category = getArticleCategory(article);
    const summary = article.summary[language] ?? article.summary.en;
    const pageUrl = getArticlePageUrl(article, language);
    const searchText = normalizeSearchText([article.title, article.author, article.source,
      ...Object.values(article.tags ?? {}).flat(),
      ...Object.values(article.summary ?? {})].join(" "));
    return `
          <article class="article-card" data-article-topic="${category.id}" data-search-text="${escapeHtml(searchText)}">
            <div>
              <span class="article-category-label">${escapeHtml(category.label[language])}</span>${getArticleContentTypeLabel(article, language) ? ` <span class="article-content-type-label">${escapeHtml(getArticleContentTypeLabel(article, language))}</span>` : ""}
              <h3 dir="ltr"><a href="${escapeHtml(pageUrl)}">${escapeHtml(article.title)}</a></h3>
              <p>${escapeHtml(summary)}</p>
            </div>
            <div class="article-card-footer">
              <span class="article-card-byline">${renderArticleAuthorLink(article, language)}<span class="article-source">${escapeHtml(article.source)} · ${escapeHtml(article.year)}</span></span>
              <div class="article-card-links">
                <a class="article-card-action article-card-action-primary" href="${escapeHtml(pageUrl)}">${escapeHtml(dictionary.articleArchiveReadOnSiteLabel)}</a>
                <a class="article-card-action article-card-action-secondary" href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">${escapeHtml(dictionary.articleReadLabel)}</a>
              </div>
            </div>
          </article>`;
  }).join("");
}

function renderArticleFilters(language) {
  const dictionary = getDictionary(language);
  const categories = [
    { id: "all", label: { [language]: dictionary.articleAllTopicsLabel } },
    ...articleCategories,
  ];
  return categories.map((category) => {
    const count = articleCatalog.filter((article) => category.id === "all" || article.category === category.id).length;
    return `<button class="article-topic-filter" type="button" data-article-category="${category.id}" aria-controls="article-archive-list" aria-pressed="${category.id === selectedArticleCategory}">
      <span>${escapeHtml(category.label[language])}</span>
      <span class="article-topic-count">${count.toLocaleString(numberLocale(language))}</span>
    </button>`;
  }).join("");
}

function filterArticleArchive(categoryId, language) {
  if (categoryId !== "all" && !articleCategories.some((category) => category.id === categoryId)) {
    return;
  }
  selectedArticleCategory = categoryId;
  replaceHistoryState({ ...window.history.state, articleCategory: categoryId });
  let count = 0;
  const queryTokens = normalizeSearchText(articleSearchQuery).trim().split(/\s+/).filter(Boolean);
  articleListContainer?.querySelectorAll("[data-article-topic]").forEach((card) => {
    const matchesCategory = categoryId === "all" || card.dataset.articleTopic === categoryId;
    const searchText = normalizeSearchText(card.dataset.searchText ?? card.textContent ?? "");
    const matchesQuery = queryTokens.every((token) => searchText.includes(token));
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) count += 1;
  });
  articleFiltersContainer?.querySelectorAll("[data-article-category]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.articleCategory === categoryId));
  });
  if (articleResultsStatus) {
    const dictionary = getDictionary(language);
    const label = articleCategories.find((category) => category.id === categoryId)?.label[language]
      ?? dictionary.articleAllTopicsLabel;
    const countLabel = dictionary.articleCountLabel.replace("{count}", count.toLocaleString(numberLocale(language)));
    const noResults = count === 0 ? ` ${dictionary.articleNoResultsLabel}` : "";
    articleResultsStatus.innerHTML = `<span class="sr-only">${escapeHtml(label)}: </span>${escapeHtml(countLabel + noResults)}`;
  }
}

function renderArticles(language) {
  if (!dailyArticleContainer || !articleListContainer || !articleCatalog.length) {
    return;
  }

  const dictionary = getDictionary(language);
  const dailyIndex = getDailyArticleIndex();
  const featuredIndex = selectedArticleIndex ?? dailyIndex;
  const dailyArticle = articleCatalog[featuredIndex];
  const dailySummary = dailyArticle.summary[language] ?? dailyArticle.summary.en;
  if (!articleEssays && !articleEssaysRenderPending) {
    articleEssaysRenderPending = true;
    loadArticleEssays().then((data) => {
      articleEssaysRenderPending = false;
      if (data) renderArticles(html.lang || language);
    });
  }
  const dailyEssay = getArticleEssay(dailyArticle, language);
  const shareUrl = getArticleShareUrl(dailyArticle, language);
  const articleKicker =
    featuredIndex === dailyIndex ? dictionary.articleTodayLabel : dictionary.articleSelectedLabel;

  dailyArticleContainer.innerHTML = `
    <div class="daily-article-main">
      <p class="article-kicker">${escapeHtml(articleKicker)}${getArticleContentTypeLabel(dailyArticle, language) ? ` · ${escapeHtml(getArticleContentTypeLabel(dailyArticle, language))}` : ""}</p>
      <div class="article-title-row" id="daily-article-reader">
        <h3 class="article-title" dir="ltr">${escapeHtml(dailyArticle.title)}</h3>
        <button class="article-share-button" type="button" aria-label="${escapeHtml(dictionary.articleShareLabel)}" title="${escapeHtml(dictionary.articleShareLabel)}" data-article-share="${featuredIndex}" data-share-url="${escapeHtml(shareUrl)}">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <path d="m8.59 13.51 6.83 3.98"></path>
            <path d="m15.41 6.51-6.82 3.98"></path>
          </svg>
        </button>
      </div>
      <div class="article-meta-line">
        <p>
          ${renderArticleAuthorLink(dailyArticle, language)}
          <span>${escapeHtml(getTehranDate(language))}</span>
        </p>
        <div class="article-actions">
          <a class="button primary" href="${escapeHtml(dailyArticle.url)}" target="_blank" rel="noreferrer">${escapeHtml(dictionary.articleReadLabel)}</a>
        </div>
      </div>
      <p class="share-status" data-article-share-status aria-live="polite"></p>
      <p class="article-summary">${escapeHtml(dailySummary)}</p>
      <div class="article-tags">${renderArticleTags(dailyArticle, language)}</div>
      <div class="article-body" id="daily-article-body">
        <p class="article-section-label">${escapeHtml(dictionary.articleOnSiteLabel)}</p>
        <p class="article-translation-note">${escapeHtml(dictionary.articleTranslationNote)}</p>
        ${renderParagraphs(dailyEssay.paragraphs)}
        ${renderArticleAdvice(dailyEssay.advice, dictionary.articleAdviceLabel)}
        <div class="article-takeaways">
          <p class="article-section-label">${escapeHtml(dictionary.articleTakeawaysLabel)}</p>
          <ul>${renderTakeaways(dailyEssay.takeaways)}</ul>
        </div>
        ${renderAliTake(dailyArticle, language)}
        ${renderArticleFeedback(dailyArticle, language)}
        <p class="article-note">${escapeHtml(dictionary.articleCopyrightNote)}</p>
      </div>
    </div>
  `;

  articleListContainer.innerHTML = renderArticleArchiveCards(language);
  if (articleFiltersContainer) {
    articleFiltersContainer.innerHTML = renderArticleFilters(language);
    articleFiltersContainer.setAttribute("aria-label", dictionary.articleBrowseTopicsLabel);
    articleFiltersContainer.hidden = false;
  }
  if (articleSearchInput) {
    articleSearchInput.setAttribute("aria-label", dictionary.articleSearchLabel);
    articleSearchInput.placeholder = dictionary.articleSearchPlaceholder;
  }
  filterArticleArchive(selectedArticleCategory, language);
}

function scrollToArticleStart(behavior = "smooth") {
  const target = document.querySelector("#daily-article-reader");
  const header = document.querySelector(".site-header");

  if (!target) {
    return;
  }

  const headerOffset =
    header && getComputedStyle(header).position === "sticky"
      ? header.getBoundingClientRect().height + 18
      : 18;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior,
  });
}

function settleArticleStartScroll() {
  scrollToArticleStart("auto");
  requestAnimationFrame(() => scrollToArticleStart("auto"));
  [160, 500, 1000].forEach((delay) => {
    setTimeout(() => scrollToArticleStart("auto"), delay);
  });
  if (document.readyState !== "complete") {
    window.addEventListener("load", () => scrollToArticleStart("auto"), { once: true });
  }
}

function showArticle(index, options = {}) {
  if (!Number.isInteger(index) || !articleCatalog[index]) {
    return;
  }

  const language = html.lang || getInitialLanguage();

  selectedArticleIndex = index;
  renderArticles(language);
  updateSeoMetadata(language);

  if (options.updateUrl) {
    updateArticleUrl(articleCatalog[index], language);
  }

  if (options.scroll) {
    scrollToArticleStart();
  }
}
