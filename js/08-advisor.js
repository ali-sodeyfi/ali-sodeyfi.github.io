/* ------------------------------------------------------------------
   8. Article advisor (keyword ranking over the catalog)
   ------------------------------------------------------------------ */
const advisorCategoryCues = {
  ideas: ["ایده", "اعتبارسنجی", "فرضیه", "آزمایش بازار", "idea", "validate", "validation", "hypothesis", "فكرة", "التحقق", "فرضية"],
  product: ["محصول", "کاربر", "مصاحبه", "نیاز مشتری", "product", "user", "interview", "usage", "المنتج", "المستخدم", "مقابلة"],
  growth: ["رشد", "فروش", "مشتری", "جذب مشتری", "بازاریابی", "درآمد", "نگهداشت", "growth", "sales", "customer", "customer acquisition", "retention", "marketing", "النمو", "المبيعات", "العملاء", "اكتساب العملاء"],
  funding: ["سرمایه", "سرمایه گذار", "سهام", "ارزش گذاری", "funding", "investor", "equity", "fundraising", "التمويل", "المستثمر", "الأسهم"],
  building: ["ساخت شرکت", "راه اندازی", "شروع کسب", "بنیانگذار", "فرایند", "company building", "founder", "launch", "process", "بناء الشركة", "تأسيس", "عملية"],
  leadership: ["تیم", "مدیریت", "تمرکز", "استخدام", "اولویت", "اختلاف", "team", "leadership", "focus", "hiring", "priority", "disagreement", "الفريق", "القيادة", "التركيز", "التوظيف"],
};

const advisorIntentBoosts = [
  {
    concepts: [
      ["مشتری", "customer", "customers", "العملاء"],
      ["پیدا", "جذب", "اولین", "first", "find", "get", "acquire", "اجد", "العثور", "اوائل", "الاوائل", "اكتساب"],
    ],
    title: "How to Get Your First Customers",
    bonus: 8,
  },
];

const advisorStopWords = new Set([
  "برای", "چطور", "چگونه", "دارم", "داریم", "کردن", "کنم", "کنیم", "نیست", "است", "این", "اون", "باید", "اما", "درباره", "میشه", "میشود", "مشکل", "مسئله", "سوال", "استارتاپ", "شرکت",
  "the", "and", "for", "with", "how", "what", "why", "our", "your", "that", "this", "from", "have", "about", "problem", "challenge", "startup", "company", "business",
  "كيف", "ماذا", "لماذا", "على", "إلى", "عند", "هذه", "هذا", "لدينا", "مشكلة", "سؤال", "شركة",
]);

function normalizeAdvisorText(value) {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[\u200c\u200d]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function getAdvisorTokens(value) {
  return [...new Set(normalizeAdvisorText(value).split(/\s+/).filter(
    (token) => token.length >= 3 && !advisorStopWords.has(token),
  ))];
}

function advisorTokenMatches(left, right) {
  if (left === right) return true;
  const shorter = left.length < right.length ? left : right;
  const longer = left.length < right.length ? right : left;
  return shorter.length >= 4 && longer.length - shorter.length <= 4 && longer.startsWith(shorter);
}

function countAdvisorMatches(queryTokens, value) {
  const contentTokens = getAdvisorTokens(value);
  return queryTokens.filter((queryToken) => contentTokens.some(
    (contentToken) => advisorTokenMatches(queryToken, contentToken),
  )).length;
}

function rankAdvisorArticles(query, limit = 3) {
  const queryTokens = getAdvisorTokens(query);
  if (!queryTokens.length) return [];

  const categoryScores = Object.fromEntries(Object.entries(advisorCategoryCues).map(([id, cues]) => {
    const matches = cues.filter((cue) => {
      const cueTokens = getAdvisorTokens(cue);
      return cueTokens.length && cueTokens.every((token) => queryTokens.some(
        (queryToken) => advisorTokenMatches(token, queryToken),
      ));
    }).length;
    return [id, Math.min(matches * 3, 9)];
  }));

  return articleCatalog.map((article, index) => {
    const tags = Object.values(article.tags ?? {}).flat();
    const summaries = Object.values(article.summary ?? {}).join(" ");
    const tagMatches = tags.filter((tag) => countAdvisorMatches(queryTokens, tag) > 0).length;
    const intentBonus = advisorIntentBoosts.reduce((bonus, intent) => {
      if (intent.title !== article.title) return bonus;
      const matches = intent.concepts.every((alternatives) => alternatives.some((term) =>
        getAdvisorTokens(term).some((token) => queryTokens.some((queryToken) =>
          advisorTokenMatches(token, queryToken),
        )),
      ));
      return bonus + (matches ? intent.bonus : 0);
    }, 0);
    const score = (categoryScores[article.category] ?? 0)
      + Math.min(tagMatches, 3) * 4
      + Math.min(countAdvisorMatches(queryTokens, article.title), 3) * 2
      + Math.min(countAdvisorMatches(queryTokens, summaries), 4)
      + intentBonus;
    return { article, index, score };
  })
    .filter((result) => result.score >= 3)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit);
}

function appendAdvisorMessage(message, className) {
  const node = document.createElement("div");
  node.className = `article-advisor-message ${className}`;
  node.textContent = message;
  advisorLog.append(node);
  return node;
}

function renderAdvisorReply(results, language) {
  const dictionary = getDictionary(language);
  if (!results.length) {
    appendAdvisorMessage(dictionary.advisorNoMatch, "article-advisor-message-guide");
    return;
  }

  const reply = document.createElement("div");
  reply.className = "article-advisor-message article-advisor-message-guide";
  const intro = document.createElement("p");
  intro.textContent = dictionary.advisorMatches;
  reply.append(intro);
  const list = document.createElement("ol");
  list.className = "article-advisor-results";

  for (const { article } of results) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = getArticlePageUrl(article, language);
    link.textContent = article.title;
    const topic = document.createElement("span");
    topic.className = "article-advisor-topic";
    topic.textContent = `${dictionary.advisorTopic}: ${getArticleCategory(article).label[language]}`;
    const summary = document.createElement("p");
    summary.textContent = article.summary?.[language] ?? article.summary?.en ?? "";
    item.append(link, topic, summary);
    list.append(item);
  }

  const refine = document.createElement("p");
  refine.className = "article-advisor-refine";
  refine.textContent = dictionary.advisorRefine;
  reply.append(list, refine);
  advisorLog.append(reply);
}

function resetAdvisorConversation(language) {
  if (!advisorLog) return;
  advisorLog.replaceChildren();
  appendAdvisorMessage(translations[language].advisorGreeting, "article-advisor-message-guide");
  if (advisorInput) advisorInput.value = "";
  if (advisorError) advisorError.textContent = "";
}
