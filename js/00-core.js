/* alisodeyfi.ir — homepage runtime, split into ordered classic scripts
   under js/. They share one global scope and must load in filename order;
   scripts/runtime-modules.mjs is the manifest used by the generator and
   tests. Article data is lazy-loaded from data/*.json. */
const email = "Sodeyfi.ali@gmail.com";
const copyEmailButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const languageButtons = document.querySelectorAll("[data-lang]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const dailyArticleContainer = document.querySelector("[data-daily-article]");
const articleListContainer = document.querySelector("[data-article-list]");
const articleFiltersContainer = document.querySelector("[data-article-filters]");
const articleResultsStatus = document.querySelector("[data-article-results]");
const articleSearchInput = document.querySelector("[data-article-search]");
const articleAdvisor = document.querySelector("[data-article-advisor]");
const advisorLog = articleAdvisor?.querySelector("[data-advisor-log]");
const advisorInput = articleAdvisor?.querySelector("[data-advisor-input]");
const advisorError = articleAdvisor?.querySelector("[data-advisor-error]");
const html = document.documentElement;
const liveSiteUrl = "https://alisodeyfi.ir/";
const defaultShareImageUrl = `${liveSiteUrl}assets/ali-sodeyfi.jpg`;
const contentOverrideUrl = `${liveSiteUrl}content-overrides.json`;
let publishingPlan = null;
let selectedArticleIndex = null;
let selectedArticleCategory = "all";
let articleSearchQuery = "";

function getDictionary(language) {
  return translations[language] ?? translations.fa;
}

function getCurrentLanguage() {
  return html.lang || "fa";
}
