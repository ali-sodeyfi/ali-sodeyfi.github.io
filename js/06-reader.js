/* ------------------------------------------------------------------
   6. Article reader rendering and feedback
   ------------------------------------------------------------------ */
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

function renderArticleTags(article, language) {
  const tags = article.tags?.[language] ?? article.tags?.en ?? [];

  return tags
    .map((tag) => `<span class="article-tag">${escapeHtml(tag)}</span>`)
    .join("");
}

function getArticleCredit(article) {
  const parts =
    article.source === article.author
      ? [article.source, article.year]
      : [article.source, article.author, article.year];

  return parts.join(" · ");
}

function getArticleEssay(article, language) {
  const essay = articleEssays?.[article.title]?.[language] ?? defaultArticleEssay[language] ?? defaultArticleEssay.en;

  return expandArticleEssay(article, language, essay);
}

function expandArticleEssay(article, language, essay) {
  const paragraphs = Array.isArray(essay?.paragraphs) ? [...essay.paragraphs] : [];
  const takeaways = Array.isArray(essay?.takeaways) ? [...essay.takeaways] : [];
  const advice = Array.isArray(essay?.advice) ? [...essay.advice] : [];
  const minimumParagraphs = language === "fa" ? 5 : 4;
  const minimumTakeaways = language === "fa" ? 5 : 4;
  const expansion = articleEssayExpansion[language] ?? articleEssayExpansion.en;
  const initialParagraphCount = paragraphs.length;
  const initialTakeawayCount = takeaways.length;

  while (paragraphs.length < minimumParagraphs && expansion.paragraphs.length > 0) {
    const template = expansion.paragraphs[(paragraphs.length - initialParagraphCount) % expansion.paragraphs.length];
    paragraphs.push(template(article));
  }

  while (takeaways.length < minimumTakeaways && expansion.takeaways.length > 0) {
    const template = expansion.takeaways[(takeaways.length - initialTakeawayCount) % expansion.takeaways.length];
    takeaways.push(template(article));
  }

  return { paragraphs, takeaways, advice };
}

function renderParagraphs(paragraphs) {
  return paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderTakeaways(takeaways) {
  return takeaways
    .map((takeaway) => `<li>${escapeHtml(takeaway)}</li>`)
    .join("");
}

function renderArticleAdvice(advice, label) {
  if (!advice?.length) {
    return "";
  }

  return `
    <div class="article-advice">
      <p class="article-section-label">${escapeHtml(label)}</p>
      <ol>${advice.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </div>
  `;
}

// "برداشت من": only explicit approved editorial data (article.aliTake
// with status "approved"); absent data renders nothing. Never synthesize
// a personal view for Ali. Mirrors scripts/generator/article-page.mjs.
function renderAliTake(article, language) {
  const take = article.aliTake;
  if (!take || take.status !== "approved") return "";
  const paragraphs = (Array.isArray(take[language]) ? take[language] : [])
    .map((item) => String(item).trim()).filter(Boolean);
  if (!paragraphs.length) return "";
  const dictionary = getDictionary(language);
  return `
    <section class="article-ali-take" aria-label="${escapeHtml(dictionary.aliTakeLabel)}">
      <p class="article-section-label">${escapeHtml(dictionary.aliTakeLabel)}</p>
      ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </section>
  `;
}

function getArticleFeedbackKey(article, language) {
  return `article-feedback:${getArticleSlug(article)}:${language}`;
}

function getSavedArticleFeedback(article, language) {
  return readStoredValue(getArticleFeedbackKey(article, language)) ?? "";
}

function renderArticleFeedback(article, language) {
  const dictionary = getDictionary(language);
  const selectedChoice = getSavedArticleFeedback(article, language);
  const feedbackUrl = getArticlePageUrl(article, language);
  const feedbackButtons = [
    ["useful", dictionary.articleFeedbackUseful],
    ["question", dictionary.articleFeedbackQuestion],
    ["disagree", dictionary.articleFeedbackDisagree],
  ];

  return `
    <section
      class="article-feedback"
      data-article-feedback
      data-feedback-key="${escapeHtml(getArticleFeedbackKey(article, language))}"
      data-feedback-title="${escapeHtml(article.title)}"
      data-feedback-url="${escapeHtml(feedbackUrl)}"
      aria-labelledby="article-feedback-title"
    >
      <p class="article-section-label">${escapeHtml(dictionary.articleFeedbackLabel)}</p>
      <h3 id="article-feedback-title">${escapeHtml(dictionary.articleFeedbackTitle)}</h3>
      <p class="article-feedback-intro">${escapeHtml(dictionary.articleFeedbackIntro)}</p>
      <div class="article-feedback-reactions" role="group" aria-label="${escapeHtml(dictionary.articleFeedbackTitle)}">
        ${feedbackButtons
          .map(
            ([value, label]) => `
              <button
                class="article-feedback-choice${selectedChoice === value ? " is-selected" : ""}"
                type="button"
                data-feedback-choice="${value}"
                aria-pressed="${String(selectedChoice === value)}"
              >${escapeHtml(label)}</button>
            `,
          )
          .join("")}
      </div>
      <form class="article-feedback-form" data-article-feedback-form action="mailto:${email}" method="post">
        <label class="article-feedback-field">
          <span>${escapeHtml(dictionary.articleFeedbackPlaceholder)}</span>
          <textarea name="message" data-feedback-message rows="4" maxlength="2000" autocomplete="off" aria-describedby="article-feedback-status" placeholder="${escapeHtml(dictionary.articleFeedbackPlaceholder)}"></textarea>
        </label>
        <div class="article-feedback-form-footer">
          <span class="article-feedback-email-hint">${escapeHtml(dictionary.articleFeedbackEmailHint)}</span>
          <button class="button primary" type="submit">${escapeHtml(dictionary.articleFeedbackSubmit)}</button>
        </div>
        <p class="article-feedback-status" id="article-feedback-status" data-feedback-status aria-live="polite"></p>
      </form>
    </section>
  `;
}
