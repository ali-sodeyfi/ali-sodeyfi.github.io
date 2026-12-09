/* ------------------------------------------------------------------
   9. Language application, feedback/advisor submission, events, init
   ------------------------------------------------------------------ */
function applyLanguage(language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const dictionary = translations[selectedLanguage];
  const previousLanguage = html.lang;

  html.lang = selectedLanguage;
  html.dir = selectedLanguage === "en" ? "ltr" : "rtl";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (key && dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  if (previousLanguage !== selectedLanguage) {
    resetAdvisorConversation(selectedLanguage);
  }

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.lang === selectedLanguage),
    );
  });

  if (copyStatus) {
    copyStatus.textContent = "";
  }

  renderArticles(selectedLanguage);

  if (selectedArticleIndex !== null && articleCatalog[selectedArticleIndex]) {
    updateArticleUrl(articleCatalog[selectedArticleIndex], selectedLanguage, "replace");
  } else {
    const pageUrl = new URL(getLanguagePageUrl(selectedLanguage));
    pageUrl.hash = window.location.hash;
    if (pageUrl.origin === window.location.origin) {
      replaceHistoryState(window.history.state, pageUrl);
    }
  }

  updateSeoMetadata(selectedLanguage);

  writeStoredValue("site-language", selectedLanguage);
}

async function shareArticle(index) {
  const article = articleCatalog[index];

  if (!article) {
    return;
  }

  const language = getCurrentLanguage();
  const dictionary = getDictionary(language);
  const shareUrl = getArticleShareUrl(article, language);
  const shareStatus = dailyArticleContainer?.querySelector("[data-article-share-status]");
  const shareData = {
    title: article.title,
    text: `${dictionary.articleShareText} ${article.title}`,
    url: shareUrl,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareUrl);
    }

    if (shareStatus) {
      shareStatus.textContent = dictionary.articleShareSuccess;
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      if (shareStatus) {
        shareStatus.textContent = dictionary.articleShareSuccess;
      }
    } catch {
      if (shareStatus) {
        shareStatus.textContent = `${dictionary.articleShareManualLabel} ${shareUrl}`;
      }
    }
  }
}

function saveArticleFeedbackChoice(root, choice) {
  const language = getCurrentLanguage();
  const dictionary = getDictionary(language);

  writeStoredValue(root.dataset.feedbackKey, choice);

  root.querySelectorAll("[data-feedback-choice]").forEach((button) => {
    const isSelected = button.dataset.feedbackChoice === choice;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  const status = root.querySelector("[data-feedback-status]");
  if (status) {
    status.textContent = dictionary.articleFeedbackSaved;
  }
}

function submitArticleFeedback(form) {
  const root = form.closest("[data-article-feedback]");
  const messageField = form.querySelector("[data-feedback-message]");
  const status = root?.querySelector("[data-feedback-status]");
  const language = getCurrentLanguage();
  const dictionary = getDictionary(language);
  const message = messageField?.value.trim() ?? "";

  if (!root || !message) {
    if (status) {
      status.textContent = dictionary.articleFeedbackEmpty;
    }
    messageField?.setAttribute("aria-invalid", "true");
    messageField?.focus();
    return;
  }

  messageField?.removeAttribute("aria-invalid");
  const subject = `${root.dataset.feedbackTitle} | ${dictionary.articleFeedbackSubject}`;
  const body = `${message}\n\n${root.dataset.feedbackUrl}`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  if (status) {
    status.textContent = dictionary.articleFeedbackEmailHint;
  }

  window.location.href = mailto;
}

copyEmailButton?.addEventListener("click", async () => {
  const dictionary = translations[html.lang] ?? translations.fa;

  try {
    await navigator.clipboard.writeText(email);
    if (copyStatus) {
      copyStatus.textContent = dictionary.copySuccess;
    }
  } catch {
    if (copyStatus) {
      copyStatus.textContent = dictionary.copyFallback;
    }
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

function submitAdvisorQuery(event) {
  event.preventDefault();
  if (!advisorLog || !advisorInput) return;

  const language = getCurrentLanguage();
  const query = advisorInput.value.trim();
  if (!query) {
    if (advisorError) advisorError.textContent = getDictionary(language).advisorEmpty;
    advisorInput.setAttribute("aria-invalid", "true");
    advisorInput.focus();
    return;
  }

  if (advisorError) advisorError.textContent = "";
  advisorInput.removeAttribute("aria-invalid");
  const userMessage = appendAdvisorMessage(query, "article-advisor-message-user");
  renderAdvisorReply(rankAdvisorArticles(query), language);
  while (advisorLog.children.length > 7) {
    advisorLog.children[1].remove();
  }
  advisorLog.scrollTop += userMessage.getBoundingClientRect().top
    - advisorLog.getBoundingClientRect().top - 8;
  advisorInput.value = "";
}

articleAdvisor?.addEventListener("submit", submitAdvisorQuery);
advisorInput?.addEventListener("input", () => {
  advisorInput.removeAttribute("aria-invalid");
  if (advisorError) advisorError.textContent = "";
});

dailyArticleContainer?.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const shareButton = target?.closest("[data-article-share]");

  if (shareButton) {
    shareArticle(Number(shareButton.dataset.articleShare));
    return;
  }

  const feedbackChoice = target?.closest("[data-feedback-choice]");

  if (feedbackChoice) {
    const feedbackRoot = feedbackChoice.closest("[data-article-feedback]");
    if (feedbackRoot) {
      saveArticleFeedbackChoice(feedbackRoot, feedbackChoice.dataset.feedbackChoice);
    }
  }
});

dailyArticleContainer?.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement
    ? event.target.closest("[data-article-feedback-form]")
    : null;

  if (!form) {
    return;
  }

  event.preventDefault();
  submitArticleFeedback(form);
});

articleFiltersContainer?.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-article-category]")
    : null;
  if (button) {
    filterArticleArchive(button.dataset.articleCategory, getCurrentLanguage());
  }
});

articleSearchInput?.addEventListener("input", () => {
  articleSearchQuery = articleSearchInput.value;
  filterArticleArchive(selectedArticleCategory, getCurrentLanguage());
});

articleListContainer?.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const selectButton = target?.closest("[data-article-select]");

  if (!selectButton) {
    return;
  }

  const index = Number(selectButton.dataset.articleSelect);

  if (!Number.isInteger(index) || !articleCatalog[index]) {
    return;
  }

  showArticle(index, { scroll: true, updateUrl: true });
});

async function initializeSite() {
  await Promise.all([loadContentOverrides(), loadArticleCatalog()]);

  const savedCategory = window.history.state?.articleCategory;
  if (articleCategories.some((category) => category.id === savedCategory)) {
    selectedArticleCategory = savedCategory;
  }

  const articleIndexFromUrl = getArticleIndexFromUrl();

  if (articleIndexFromUrl !== null) {
    selectedArticleIndex = articleIndexFromUrl;
  }

  applyLanguage(getInitialLanguage());

  if (
    articleIndexFromUrl !== null &&
    ["#daily-article-reader", "#daily-article-body"].includes(window.location.hash)
  ) {
    settleArticleStartScroll();
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const register = () => {
    navigator.serviceWorker.register("/service-worker.js").catch(() => {});
  };
  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}

registerServiceWorker();
// Static content stays usable if startup data loading fails unexpectedly.
initializeSite().catch(() => {});
