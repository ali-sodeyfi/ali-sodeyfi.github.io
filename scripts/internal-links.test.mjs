import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".git") continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(path));
    else if (entry.name.endsWith(".html")) files.push(path);
  }
  return files;
}

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

test("all internal links and assets resolve to files in the repo", async () => {
  const missing = [];
  for (const file of await htmlFiles(root)) {
    const html = await readFile(file, "utf8");
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const href = match[1];
      if (/^(https?:|mailto:|#|data:)/.test(href)) continue;
      const path = href.split("#")[0].split("?")[0];
      if (!path) continue;
      const target = path.startsWith("/") ? join(root, path) : resolve(dirname(file), path);
      if (!await exists(target) && !await exists(join(target, "index.html"))) {
        missing.push(`${href} in ${file.slice(root.length)}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
