import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Homepage runtime modules, in required load order. They are classic
// scripts sharing one global scope; index.html loads them with `defer`
// in exactly this order, and tooling concatenates them the same way.
export const runtimeModulePaths = [
  "js/00-core.js",
  "js/01-translations.js",
  "js/02-article-data.js",
  "js/03-scheduling.js",
  "js/04-publishing.js",
  "js/05-seo-urls.js",
  "js/06-reader.js",
  "js/07-archive.js",
  "js/08-advisor.js",
  "js/09-app.js",
];

export async function readRuntimeSource(siteRoot) {
  const parts = await Promise.all(
    runtimeModulePaths.map((path) => readFile(join(siteRoot, path), "utf8")),
  );
  return parts.join("\n");
}
