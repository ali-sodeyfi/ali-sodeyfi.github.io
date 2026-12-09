import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Stylesheet modules, in required cascade order. styles.css @imports
// them in exactly this order; later modules intentionally override
// earlier ones, so never reorder this list without checking the cascade.
export const styleModulePaths = [
  "css/00-foundation.css",
  "css/01-sections.css",
  "css/02-articles.css",
  "css/03-responsive.css",
  "css/04-visual-refresh.css",
  "css/05-text-rhythm.css",
  "css/06-premium-ui.css",
  "css/07-executive-ui.css",
  "css/08-reading-a11y.css",
];

export async function readStyleSource(siteRoot) {
  const parts = await Promise.all(
    styleModulePaths.map((path) => readFile(join(siteRoot, path), "utf8")),
  );
  return parts.join("\n");
}
