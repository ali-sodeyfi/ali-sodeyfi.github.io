import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { readRuntimeSource } from "./runtime-modules.mjs";
import { readStyleSource } from "./style-modules.mjs";

// Shared fixtures for the site test suite. Tests should read generated
// pages and data through these helpers instead of repeating root-URL,
// language and file-reading boilerplate in every file.
export const siteRoot = new URL("../", import.meta.url);
export const siteRootPath = fileURLToPath(siteRoot);
export const languages = ["fa", "en", "ar"];
export const categoryIds = ["ideas", "product", "growth", "funding", "building", "leadership"];
export const homepagePath = (language) =>
  language === "fa" ? "index.html" : `${language}/index.html`;
export const homepagePaths = languages.map(homepagePath);

export const readSiteFile = (path) => readFile(new URL(path, siteRoot), "utf8");
export const readSiteJson = async (path) => JSON.parse(await readSiteFile(path));
export const readHomepage = (language) => readSiteFile(homepagePath(language));

let runtimeSourcePromise;
export const runtimeSource = () =>
  (runtimeSourcePromise ??= readRuntimeSource(siteRootPath));

let styleSourcePromise;
export const styleSource = () =>
  (styleSourcePromise ??= readStyleSource(siteRootPath));

export const countOccurrences = (text, needle) => text.split(needle).length - 1;

export function slugifyArticleTitle(title) {
  return title.toLowerCase().replace(/['’]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Extract the runtime code between two markers, failing loudly when a
// refactor moves a marker instead of silently testing an empty slice.
export function sliceBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert(start >= 0, `missing runtime marker: ${startMarker}`);
  assert(end > start, `missing runtime marker: ${endMarker}`);
  return source.slice(start, end);
}

// Evaluate selected slices of the classic-script runtime in a sandbox so
// tests can exercise real functions (search, reader, scheduling) without
// a browser. `prelude` declares the globals the slice expects.
export async function evaluateRuntime({ prelude = "", slices = [], exports = [], sandbox = {} }) {
  const source = await runtimeSource();
  const code = [
    prelude,
    ...slices.map(([start, end]) => sliceBetween(source, start, end)),
    `({ ${exports.join(", ")} })`,
  ].join("\n");
  return vm.runInNewContext(code, sandbox);
}
