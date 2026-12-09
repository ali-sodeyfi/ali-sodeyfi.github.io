import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { readSiteFile, siteRootPath } from "./test-helpers.mjs";

// Guard test from the 2026-12-09 security audit. It locks in: no secrets
// or owner phone in tracked files, hardened response headers, a worker
// that never leaks internal errors or OTP codes and caps request size,
// prototype-pollution guards on content merging, and a .gitignore that
// keeps local secret files out of the repo.

const SECRET_PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /sk-[A-Za-z0-9]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b09\d{9}\b/,
];

test("tracked non-article files contain no secrets or owner phone", () => {
  const files = execFileSync("git", ["ls-files"], {
    cwd: siteRootPath,
    encoding: "utf8",
  })
    .split("\n")
    .filter(Boolean)
    .filter((path) => !path.startsWith("articles/"))
    .filter((path) => !path.startsWith("data/"))
    .filter((path) => path !== "content-overrides.json")
    .filter((path) => /\.(js|mjs|json|md|toml|txt|html|css|sh|svg)$/.test(path) || !path.includes("."));

  for (const path of files) {
    const text = readFileSync(new URL(path, `file://${siteRootPath}/`), "utf8");
    for (const pattern of SECRET_PATTERNS) {
      assert(!pattern.test(text), `${path} matches secret pattern ${pattern}`);
    }
  }
});

test("_headers carries the hardened response header set", async () => {
  const headers = await readSiteFile("_headers");
  for (const required of [
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "X-Frame-Options: SAMEORIGIN",
    "Strict-Transport-Security: max-age=31536000",
    "Cross-Origin-Opener-Policy: same-origin",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
  ]) {
    assert(headers.includes(required), `_headers missing ${required}`);
  }
});

test("worker never leaks internals, OTP codes, or unbounded bodies", async () => {
  const worker = await readSiteFile("worker/admin-api.js");
  assert(!worker.includes("OTP_DEBUG"), "worker must not have a debug OTP path");
  assert(!worker.includes("debugCode"), "worker must not return OTP codes");
  assert(!worker.includes("Missing ${key}"), "worker must not name missing secrets");
  assert(!worker.includes("payload.message"), "worker must not relay GitHub errors");
  assert(!worker.includes("payload.return?.message"), "worker must not relay SMS errors");
  assert(worker.includes("MAX_REQUEST_BYTES"), "worker must cap request body size");
  assert(worker.includes('"Cache-Control": "no-store"'), "API responses must not be cached");
  assert(worker.includes("sanitizeTranslationMap"), "content saves must sanitize translations");
  assert(worker.includes('"__proto__"'), "content saves must drop dangerous keys");
});

test("admin setup doc does not instruct a debug OTP mode", async () => {
  const doc = await readSiteFile("ADMIN_SETUP.md");
  assert(!doc.includes("OTP_DEBUG=true"), "doc must not describe enabling debug OTP");
});

test("client content merge drops prototype-pollution keys", async () => {
  const publishing = await readSiteFile("js/04-publishing.js");
  assert(publishing.includes('key === "__proto__"'));
  assert(publishing.includes('key === "constructor"'));
  assert(publishing.includes('key === "prototype"'));
});

test("admin panel is noindex and its API base is empty or https", async () => {
  const [page, config] = await Promise.all([
    readSiteFile("admin/index.html"),
    readSiteFile("admin/admin-config.js"),
  ]);
  assert(page.includes('content="noindex, nofollow"'));
  const apiBase = config.match(/apiBase:\s*"([^"]*)"/)?.[1] ?? null;
  assert(apiBase !== null, "admin-config.js must declare apiBase");
  assert(apiBase === "" || apiBase.startsWith("https://"), `apiBase must be https: ${apiBase}`);
});

test("robots and gitignore keep admin, worker, and secrets out", async () => {
  const [robots, gitignore] = await Promise.all([
    readSiteFile("robots.txt"),
    readSiteFile(".gitignore"),
  ]);
  for (const path of ["/admin/", "/worker/", "/scripts/"]) {
    assert(robots.includes(`Disallow: ${path}`), `robots.txt must disallow ${path}`);
  }
  for (const entry of [".env", "*.pem", "*.key", "worker/wrangler.toml", ".dev.vars"]) {
    assert(gitignore.includes(entry), `.gitignore must include ${entry}`);
  }
});

test("security.txt is present and not expired", async () => {
  const securityTxt = await readSiteFile(".well-known/security.txt");
  const expires = securityTxt.match(/^Expires:\s*(\S+)$/m)?.[1];
  assert(expires, "security.txt must declare Expires");
  assert(Date.parse(expires) > Date.now(), `security.txt expired at ${expires}`);
});
