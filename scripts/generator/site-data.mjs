// Loads site data by evaluating the js/ runtime modules in a VM sandbox
// with a minimal DOM stub, then exposing the pieces the generator needs.
import vm from "node:vm";
import { siteUrl } from "./config.mjs";

export function getSiteData(source, articleEssays, articleCatalog, scriptPath) {
  const runtimeSource = source.replace(/initializeSite\(\);\s*$/s, "") + `
articleCatalog = globalThis.__injectedCatalog;` + `
globalThis.__articlePageData = {
  articleCategories,
  defaultArticleEssay,
  articleEssayExpansion,
  translations,
  getArticleSlug,
  renderArticleArchiveCards,
};
`;

  const emptyElement = {
    dataset: {},
    textContent: "",
    setAttribute() {},
    getAttribute() {
      return null;
    },
  };
  const documentElement = { lang: "fa", dir: "rtl" };
  const document = {
    documentElement,
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getElementById() {
      return null;
    },
    createElement() {
      return emptyElement;
    },
  };
  const window = {
    location: { search: "", href: `${siteUrl}/` },
    history: {},
    addEventListener() {},
  };

  const context = {
    console,
    Date,
    Intl,
    URL,
    URLSearchParams,
    document,
    window,
    localStorage: {
      getItem() {
        return null;
      },
      setItem() {},
    },
    navigator: {},
    fetch: async () => ({ ok: false }),
    setTimeout,
    requestAnimationFrame() {},
    Element: class Element {},
  };

  context.__injectedCatalog = articleCatalog;
  vm.runInNewContext(runtimeSource, context, { filename: scriptPath });

  return { ...context.__articlePageData, articleEssays, articleCatalog };
}

