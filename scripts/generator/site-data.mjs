// Loads site data by evaluating the js/ runtime modules in a VM sandbox
// with a minimal DOM stub, then exposing the pieces the generator needs.
import vm from "node:vm";
import { siteUrl } from "./config.mjs";
import { authorPhotos } from "./author-photos.mjs";

// Evaluates the runtime modules (minus the browser bootstrap) in a VM
// sandbox with a minimal DOM stub. `trailer` runs inside the sandbox to
// expose globals; `extraContext` injects values it can read.
export function runRuntimeSource(source, scriptPath, trailer, extraContext = {}) {
  const runtimeSource = source.replace(/initializeSite\(\);\s*$/s, "") + trailer;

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

  Object.assign(context, extraContext);
  vm.runInNewContext(runtimeSource, context, { filename: scriptPath });
  return context;
}

export function getSiteData(source, articleEssays, articleCatalog, scriptPath) {
  const trailer = `
articleCatalog = globalThis.__injectedCatalog;
authorPhotosByName = globalThis.__injectedAuthorPhotos;
globalThis.__articlePageData = {
  articleCategories,
  defaultArticleEssay,
  articleEssayExpansion,
  translations,
  getArticleSlug,
  renderArticleArchiveCards,
};
`;
  const context = runRuntimeSource(source, scriptPath, trailer, {
    __injectedCatalog: articleCatalog,
    __injectedAuthorPhotos: Object.fromEntries(Object.entries(authorPhotos).map(([name, photo]) => [name, photo.file])),
  });
  return { ...context.__articlePageData, articleEssays, articleCatalog };
}

