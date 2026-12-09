import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker/admin-api.js";
import { readSiteFile } from "./test-helpers.mjs";

// Guard tests from the 2026-12-09 worker/admin audit: CORS must not bless
// unknown origins, malformed bodies are 400/415 (never 500), OTP delivery
// failures clean up and daily sends are capped, logout really invalidates
// the session, content saves preserve publishing notes, and the admin
// panel cannot strand the owner on an expired session or lose edits to
// an implicit form submit.

const OWNER_PHONE = ["09", "12", "0000000"].join("");
const ORIGIN = "https://alisodeyfi.ir";

function createKv() {
  const store = new Map();
  return {
    store,
    async get(key, type) {
      const value = store.get(key) ?? null;
      return type === "json" && value !== null ? JSON.parse(value) : value;
    },
    async put(key, value) {
      store.set(key, value);
    },
    async delete(key) {
      store.delete(key);
    },
  };
}

function createEnv(overrides = {}) {
  return {
    ADMIN_AUTH: createKv(),
    OWNER_PHONE,
    SESSION_SECRET: "test-secret",
    KAVENEGAR_API_KEY: "test-key",
    KAVENEGAR_TEMPLATE: "LoginOtp",
    GITHUB_TOKEN: "test-token",
    GITHUB_OWNER: "ali-sodeyfi",
    GITHUB_REPO: "ali-sodeyfi.github.io",
    ...overrides,
  };
}

function request(path, { method = "POST", body, origin = ORIGIN, contentType = "application/json", token } = {}) {
  const headers = { Origin: origin, "Content-Type": contentType };
  if (token) headers.Authorization = `Bearer ${token}`;
  return new Request(`https://worker.example${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function withFetch(stub, run) {
  const original = globalThis.fetch;
  globalThis.fetch = stub;
  try {
    return await run();
  } finally {
    globalThis.fetch = original;
  }
}

const smsOk = async () =>
  new Response(JSON.stringify({ return: { status: 200 } }), {
    headers: { "Content-Type": "application/json" },
  });

async function login(env) {
  let sentCode;
  await withFetch(async (url) => {
    sentCode = new URL(url).searchParams.get("token");
    return smsOk();
  }, async () => {
    const response = await worker.fetch(
      request("/auth/request-code", { body: { phone: OWNER_PHONE } }),
      env,
    );
    assert.equal(response.status, 200);
  });
  const verify = await worker.fetch(
    request("/auth/verify-code", { body: { phone: OWNER_PHONE, code: sentCode } }),
    env,
  );
  assert.equal(verify.status, 200);
  return (await verify.json()).token;
}

test("worker CORS only blesses configured origins", async () => {
  const env = createEnv();
  const allowed = await worker.fetch(request("/health", { method: "GET" }), env);
  assert.equal(allowed.headers.get("Access-Control-Allow-Origin"), ORIGIN);

  const denied = await worker.fetch(
    request("/health", { method: "GET", origin: "https://evil.example" }),
    env,
  );
  assert.equal(denied.headers.get("Access-Control-Allow-Origin"), null);

  const preflight = await worker.fetch(
    request("/content", { method: "OPTIONS", origin: "https://evil.example" }),
    env,
  );
  assert.equal(preflight.status, 403);
});

test("worker rejects malformed bodies with 400/415, not 500", async () => {
  const env = createEnv();
  for (const body of ["null", "[1,2]", '"text"', "{broken"]) {
    const response = await worker.fetch(request("/auth/verify-code", { body }), env);
    assert.equal(response.status, 400, body);
  }
  const wrongType = await worker.fetch(
    request("/auth/verify-code", {
      body: "{}",
      contentType: "text/plain; application/json",
    }),
    env,
  );
  assert.equal(wrongType.status, 415);
});

test("OTP send failure cleans up and daily sends are capped", async () => {
  const env = createEnv();
  const persianPhone = OWNER_PHONE.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

  await withFetch(
    async () => new Response("{}", { status: 502 }),
    async () => {
      const failed = await worker.fetch(
        request("/auth/request-code", { body: { phone: persianPhone } }),
        env,
      );
      assert.equal(failed.status, 502);
    },
  );
  assert.equal(env.ADMIN_AUTH.store.has(`otp:${OWNER_PHONE}`), false);
  assert.equal(env.ADMIN_AUTH.store.has(`otp-throttle:${OWNER_PHONE}`), false);

  // Retry after the provider failure is not throttled.
  await withFetch(smsOk, async () => {
    const retry = await worker.fetch(
      request("/auth/request-code", { body: { phone: OWNER_PHONE } }),
      env,
    );
    assert.equal(retry.status, 200);
  });

  const dailyKey = [...env.ADMIN_AUTH.store.keys()].find((key) => key.startsWith("otp-daily:"));
  env.ADMIN_AUTH.store.set(dailyKey, "10");
  env.ADMIN_AUTH.store.delete(`otp-throttle:${OWNER_PHONE}`);
  let smsCalls = 0;
  await withFetch(
    async () => {
      smsCalls += 1;
      return smsOk();
    },
    async () => {
      const capped = await worker.fetch(
        request("/auth/request-code", { body: { phone: OWNER_PHONE } }),
        env,
      );
      assert.equal(capped.status, 429);
    },
  );
  assert.equal(smsCalls, 0);
});

test("logout invalidates the session server-side", async () => {
  const env = createEnv();
  const token = await login(env);

  const logout = await worker.fetch(request("/auth/logout", { body: {}, token }), env);
  assert.equal(logout.status, 200);

  const after = await worker.fetch(request("/content", { method: "GET", token }), env);
  assert.equal(after.status, 401);
});

test("content save preserves publishing notes and drops dangerous keys", async () => {
  const env = createEnv();
  const token = await login(env);
  let written;
  await withFetch(
    async (url, options = {}) => {
      if ((options.method ?? "GET") === "GET") {
        return new Response(
          JSON.stringify({
            sha: "abc",
            content: Buffer.from(JSON.stringify({ translations: {} })).toString("base64"),
          }),
          { headers: { "Content-Type": "application/json" } },
        );
      }
      written = JSON.parse(Buffer.from(JSON.parse(options.body).content, "base64").toString());
      return new Response(JSON.stringify({ commit: {}, content: { sha: "def" } }), {
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const response = await worker.fetch(
        request("/content", {
          token,
          body: {
            content: {
              schemaVersion: -3,
              updatedAt: "not-a-date",
              translations: { fa: { heroTitle: "سلام", ["__proto__"]: "x" } },
              publishing: {
                timezone: "Asia/Tehran",
                queue: [
                  {
                    id: "item-1",
                    channel: "linkedin",
                    target: "external",
                    articleSlug: "alpha",
                    publishAt: "2027-01-01T06:00:00+03:30",
                    status: "blocked/needs-login",
                    note: "keep me",
                  },
                ],
                history: [],
              },
            },
          },
        }),
        env,
      );
      assert.equal(response.status, 200);
    },
  );
  assert.equal(written.schemaVersion, 1);
  assert.ok(!Number.isNaN(Date.parse(written.updatedAt)));
  assert.equal(written.translations.fa.heroTitle, "سلام");
  assert.equal(Object.hasOwn(written.translations.fa, "__proto__"), false);
  assert.equal(written.publishing.queue[0].note, "keep me");
  assert.equal(written.publishing.queue[0].status, "blocked/needs-login");
});

test("admin panel guards storage, session expiry, submit, and focus", async () => {
  const [page, script, css] = await Promise.all([
    readSiteFile("admin/index.html"),
    readSiteFile("admin/admin.js"),
    readSiteFile("admin/admin.css"),
  ]);
  assert.ok(page.includes("data-logout"), "logout button missing");
  assert.ok(page.includes("data-editor-title"), "editor focus target missing");
  assert.ok(script.includes("safeSessionStorage"), "storage must be guarded");
  assert.ok(!script.includes("sessionStorage.setItem(\"admin-session-token\", sessionToken)"));
  assert.ok(script.includes("handleUnauthorized"), "401 must return to login");
  assert.ok(script.includes('contentForm?.addEventListener("submit"'), "implicit submit guard");
  assert.ok(script.includes('activeLanguage === "en" ? "ltr" : "rtl"'), "field direction");
  assert.ok(script.includes("AbortController"), "API calls need a timeout");
  assert.ok(css.includes(":focus-visible"), "visible focus ring");
  assert.ok(css.includes("prefers-reduced-motion"), "reduced motion support");
  assert.ok(css.includes("min-height: 2.75rem"), "44px touch targets");
  assert.ok(!css.includes("outline: none"), "focus outline must not be removed");
});
