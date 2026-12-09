import test from "node:test";
import assert from "node:assert/strict";
import { countOccurrences, styleSource } from "./test-helpers.mjs";

// Guard the 2026-12-09 CSS audit: the dead .article-date selector (no
// page, runtime module or generator emits that class) and the duplicated
// prefers-reduced-motion block stay removed, every var() reference
// resolves to a defined custom property, no rule is empty, physical
// margin/padding sides stay out of the RTL-first stylesheet, and the
// 100vw full-bleed pseudo-elements remain paired with overflow-x: clip
// so they cannot force a horizontal scrollbar.

test("dead selectors and duplicated reduced-motion block stay removed", async () => {
  const css = await styleSource();
  assert.ok(!css.includes(".article-date"), "dead .article-date selector must stay out");
  assert.equal(
    countOccurrences(css, "transition-duration: 0.01ms !important"),
    1,
    "universal reduced-motion duration rule must exist exactly once",
  );
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test("every var() reference resolves and no rule is empty", async () => {
  const css = (await styleSource()).replace(/\/\*[\s\S]*?\*\//g, "");
  const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  const referenced = new Set([...css.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]));
  for (const name of referenced) {
    assert.ok(defined.has(name), `var(${name}) has no definition`);
  }
  assert.ok(!/[^{}]+\{\s*\}/.test(css), "empty CSS rule found");
});

test("logical properties only, and 100vw stays paired with overflow-x clip", async () => {
  const css = await styleSource();
  assert.ok(
    !/(?:margin|padding|border)-(?:left|right)\s*:/.test(css),
    "physical margin/padding/border sides break RTL mirroring; use logical properties",
  );
  if (css.includes("100vw")) {
    assert.match(css, /overflow-x:\s*clip/, "100vw full-bleed needs overflow-x: clip");
  }
});
