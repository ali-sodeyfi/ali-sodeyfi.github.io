import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { homepagePath, languages, readHomepage, siteRoot } from "./test-helpers.mjs";

// Guard the 2026-12-09 media audit: every homepage <img> resolves to a
// real local file (the en/ar portrait srcset used to 404), carries alt
// text localized to the page language plus intrinsic width/height that
// match the file, hero image stays eager/high-priority while logos stay
// lazy, and total image weight stays within budget.

const portraitAlt = {
  fa: "تصویر علی سدیفی",
  en: "Ali Sodeyfi portrait",
  ar: "صورة علي صديفي",
};

function pngSize(buffer) {
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function jpegSize(buffer) {
  let offset = 2;
  while (offset < buffer.length) {
    assert.equal(buffer[offset], 0xff, "jpeg marker");
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  throw new Error("jpeg SOF not found");
}

async function intrinsicSize(path) {
  const buffer = await readFile(new URL(path, siteRoot));
  if (path.endsWith(".png")) return pngSize(buffer);
  if (/\.jpe?g$/.test(path)) return jpegSize(buffer);
  if (path.endsWith(".svg")) {
    const viewBox = buffer.toString("utf8").match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
    assert.ok(viewBox, `${path} has a viewBox`);
    return { width: Number(viewBox[3]), height: Number(viewBox[4]) };
  }
  throw new Error(`unsupported image type: ${path}`);
}

// Resolve a page-relative URL to a repo-relative path, dropping any
// cache-busting query string.
function resolveFromPage(page, url) {
  const clean = url.split("?")[0];
  assert.ok(!/^https?:\/\//.test(clean), `${page}: external image ${url}`);
  const base = clean.startsWith("/") ? "" : page.includes("/") ? page.slice(0, page.lastIndexOf("/") + 1) : "";
  const parts = (base + clean).split("/");
  const resolved = [];
  for (const part of parts) {
    if (part === "." || part === "") continue;
    if (part === "..") resolved.pop();
    else resolved.push(part);
  }
  return resolved.join("/");
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

test("homepage images resolve locally with localized alt and true dimensions", async () => {
  for (const language of languages) {
    const page = homepagePath(language);
    const html = await readHomepage(language);
    const imgs = [...html.matchAll(/<img[^>]*>/g)].map((match) => match[0]);
    assert.ok(imgs.length >= 8, `${page} has portrait + logos`);

    for (const img of imgs) {
      const src = attribute(img, "src");
      assert.ok(src, `${page}: img without src: ${img}`);
      const alt = attribute(img, "alt");
      assert.notEqual(alt, undefined, `${page}: img without alt: ${img}`);
      assert.equal(attribute(img, "decoding"), "async", `${page}: ${img}`);

      const width = Number(attribute(img, "width"));
      const height = Number(attribute(img, "height"));
      assert.ok(width > 0 && height > 0, `${page}: img without dimensions: ${img}`);
      const intrinsic = await intrinsicSize(resolveFromPage(page, src));
      const declaredRatio = width / height;
      const intrinsicRatio = intrinsic.width / intrinsic.height;
      assert.ok(
        Math.abs(declaredRatio - intrinsicRatio) / intrinsicRatio < 0.01,
        `${page}: ${src} declared ${width}x${height}, intrinsic ${intrinsic.width}x${intrinsic.height}`,
      );

      const srcset = attribute(img, "srcset");
      if (srcset) {
        for (const candidate of srcset.split(",")) {
          const [url, descriptor] = candidate.trim().split(/\s+/);
          const size = await intrinsicSize(resolveFromPage(page, url));
          assert.equal(descriptor, `${size.width}w`, `${page}: srcset ${candidate}`);
        }
      }

      if (img.includes("portrait-photo")) {
        assert.equal(alt, portraitAlt[language], `${page} portrait alt`);
        assert.equal(attribute(img, "fetchpriority"), "high", `${page} hero priority`);
        assert.notEqual(attribute(img, "loading"), "lazy", `${page} hero must not be lazy`);
      }
      if (src.includes("assets/logos/")) {
        // Decorative: the company name is the adjacent heading.
        assert.equal(alt, "", `${page}: logo alt stays decorative: ${img}`);
        assert.equal(attribute(img, "loading"), "lazy", `${page}: logo lazy: ${img}`);
      }
    }
  }
});

test("og-cover dimensions match the declared og:image size", async () => {
  assert.deepEqual(await intrinsicSize("assets/og-cover.jpg"), { width: 1200, height: 630 });
  for (const language of languages) {
    const html = await readHomepage(language);
    assert.match(html, /<meta property="og:image:width" content="1200" \/>/);
    assert.match(html, /<meta property="og:image:height" content="630" \/>/);
  }
});

test("image weight stays within budget and maskable icon is padded artwork", async () => {
  const budgets = {
    "assets/ali-sodeyfi-460.jpg": 35_000, // audit: ~28.1 KB
    "assets/ali-sodeyfi.jpg": 100_000, // audit after q85 recompress: ~92.8 KB
    "assets/og-cover.jpg": 35_000, // audit after q85 recompress: ~28.9 KB
  };
  for (const [path, budget] of Object.entries(budgets)) {
    const { size } = await stat(new URL(path, siteRoot));
    assert.ok(size < budget, `${path} is ${size} bytes`);
  }

  let total = 0;
  for (const dir of ["assets/", "assets/icons/", "assets/logos/"]) {
    for (const name of await readdir(new URL(dir, siteRoot))) {
      if (!/\.(png|jpe?g|svg|webp|gif|avif)$/i.test(name)) continue;
      total += (await stat(new URL(dir + name, siteRoot))).size;
    }
  }
  assert.ok(total < 300_000, `all site images total ${total} bytes`);

  // Maskable artwork must sit in the safe zone, so it cannot be a
  // byte-identical copy of the full-bleed "any" icon.
  const anyIcon = await readFile(new URL("assets/icons/icon-512.png", siteRoot));
  const maskable = await readFile(new URL("assets/icons/icon-maskable-512.png", siteRoot));
  assert.notDeepEqual(maskable, anyIcon);
  assert.deepEqual(pngSize(maskable), { width: 512, height: 512 });
});
