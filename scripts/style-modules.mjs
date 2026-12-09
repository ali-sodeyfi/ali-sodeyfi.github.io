import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Stylesheet modules, in required cascade order. The generated
// styles.css bundle concatenates them in exactly this order;
// later modules intentionally override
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
  "css/09-print.css",
];

export async function readStyleSource(siteRoot) {
  const parts = await Promise.all(
    styleModulePaths.map((path) => readFile(join(siteRoot, path), "utf8")),
  );
  return parts.join("\n");
}

// The deployable styles.css is a generated bundle: the modules above
// concatenated in cascade order, so the browser makes one stylesheet
// request instead of following an @import chain. Edit css/*.css, never
// styles.css; the generator rewrites the bundle on every run. The only
// rewrite is the Vazirmatn path, which is relative to css/ in the
// source module and to the site root in the bundle.
export async function buildStyleBundle(siteRoot) {
  const source = await readStyleSource(siteRoot);
  const header =
    "/* Generated bundle — do not edit. Sources: css/*.css in cascade\n" +
    "   order (scripts/style-modules.mjs). Regenerate with\n" +
    "   node scripts/generate-article-pages.mjs */\n";
  return header + source.replaceAll("../assets/", "./assets/") + "\n";
}
