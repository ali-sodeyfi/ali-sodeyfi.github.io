import assert from "node:assert/strict";
import { test } from "node:test";
import { countOccurrences, evaluateRuntime, runtimeSource } from "./test-helpers.mjs";

// Guards from the JS/console-error audit: storage and history access can
// throw in private mode or sandboxed embeds and must never take the
// runtime down; listeners are registered once on static containers
// (event delegation), never inside render functions.

test("storage and history helpers swallow platform errors", async () => {
  const runtime = await evaluateRuntime({
    slices: [["function readStoredValue", "/* ------------------------------------------------------------------\n   2. Article data"]],
    exports: ["readStoredValue", "writeStoredValue", "replaceHistoryState"],
    sandbox: {
      localStorage: {
        getItem() { throw new Error("blocked"); },
        setItem() { throw new Error("blocked"); },
      },
      window: { history: { replaceState() { throw new Error("sandboxed"); } } },
    },
  });
  assert.equal(runtime.readStoredValue("site-language"), null);
  runtime.writeStoredValue("site-language", "en");
  runtime.replaceHistoryState(null, "https://alisodeyfi.ir/en/");
});

test("initial language survives blocked storage and invalid values", async () => {
  const load = (stored) => evaluateRuntime({
    prelude: `
      const translations = { fa: {}, en: {}, ar: {} };
      const readStoredValue = () => ${JSON.stringify(stored)};
    `,
    slices: [["function getInitialLanguage", "/* ------------------------------------------------------------------\n   4. Publishing plan"]],
    exports: ["getInitialLanguage"],
    sandbox: {
      window: { location: { search: "", pathname: "/" } },
      URLSearchParams,
    },
  });
  assert.equal((await load(null)).getInitialLanguage(), "fa");
  assert.equal((await load("xx")).getInitialLanguage(), "fa");
  assert.equal((await load("en")).getInitialLanguage(), "en");
});

test("daily article index is never NaN on an empty catalog", async () => {
  const runtime = await evaluateRuntime({
    prelude: `
      let articleCatalog = [];
      const getLatestScheduledSiteArticleIndex = () => null;
    `,
    slices: [["function getDailyArticleIndex", "function getLatestScheduledSiteArticleIndex"]],
    exports: ["getDailyArticleIndex"],
  });
  assert.equal(runtime.getDailyArticleIndex(), 0);
});

test("essay expansion tolerates malformed essay data", async () => {
  const runtime = await evaluateRuntime({
    prelude: `
      const articleEssayExpansion = {
        en: {
          paragraphs: [() => "p1", () => "p2"],
          takeaways: [() => "t1", () => "t2"],
        },
      };
    `,
    slices: [["function expandArticleEssay", "function renderParagraphs"]],
    exports: ["expandArticleEssay"],
  });
  const expanded = runtime.expandArticleEssay(
    { title: "T", source: "S" }, "en",
    { paragraphs: "not-an-array", takeaways: null, advice: 42 },
  );
  assert.deepEqual([...expanded.paragraphs], ["p1", "p2", "p1", "p2"]);
  assert.deepEqual([...expanded.takeaways], ["t1", "t2", "t1", "t2"]);
  assert.deepEqual([...expanded.advice], []);
});

test("runtime has no console output, intervals or unguarded platform access", async () => {
  const source = await runtimeSource();
  assert.equal(countOccurrences(source, "console."), 0);
  assert.equal(countOccurrences(source, "setInterval"), 0);
  // Direct localStorage/history access lives only in the guarded helpers.
  assert.equal(countOccurrences(source, "localStorage."), 2);
  assert.equal(countOccurrences(source, "history.replaceState"), 1);
  // Startup failure must not surface as an unhandled rejection.
  assert.match(source, /initializeSite\(\)\.catch\(/);
  // Load listeners must not be stranded when load already fired.
  assert.equal(countOccurrences(source, 'document.readyState'), 2);
  // Essay loading attaches at most one re-render continuation.
  assert.match(source, /articleEssaysRenderPending/);
});

test("render functions register no event listeners", async () => {
  const source = await runtimeSource();
  const renderSlice = source.slice(
    source.indexOf("function renderArticles"),
    source.indexOf("function scrollToArticleStart"),
  );
  assert.ok(renderSlice.length > 0);
  assert.equal(countOccurrences(renderSlice, "addEventListener"), 0);
});
