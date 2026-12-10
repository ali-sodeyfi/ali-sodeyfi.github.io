import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker/admin-api.js";
import { buildMetricsReport, parseSearchConsole } from "./metrics-report.mjs";
import { readSiteFile } from "./test-helpers.mjs";

const ORIGIN = "https://alisodeyfi.ir";

function createKv() {
  const store = new Map();
  return {
    store,
    async get(key, type) {
      const value = store.get(key) ?? null;
      return type === "json" && value !== null ? JSON.parse(value) : value;
    },
    async put(key, value) { store.set(key, value); },
    async delete(key) { store.delete(key); },
  };
}

function createEnv() {
  return {
    ADMIN_AUTH: createKv(),
    SESSION_SECRET: "metrics-test-session-secret",
    REPORT_TOKEN: "metrics-test-report-token",
  };
}

function request(path, { method = "POST", body, origin = ORIGIN, headers = {} } = {}) {
  return new Request(`https://worker.example${path}`, {
    method,
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test("site config has the real GA4 id and deployed first-party worker", async () => {
  const [config, tools, homepage, article] = await Promise.all([
    readSiteFile("site-config.js"),
    readSiteFile("js/site-tools.js"),
    readSiteFile("index.html"),
    readSiteFile("articles/startup-playbook/fa/index.html"),
  ]);
  assert.match(config, /apiBase:\s*"https:\/\/ali-sodeyfi-site-admin\.ali-sodeyfi\.workers\.dev"/);
  assert.match(config, /analyticsEndpoint:\s*""/);
  assert.match(config, /ga4MeasurementId:\s*"G-N3RPCS3SR4"/);
  assert.match(tools, /if \(!analyticsEndpoint \|\| privacySignalEnabled\(\)\) return;/);
  assert.match(tools, /doNotTrack/);
  assert.match(tools, /globalPrivacyControl/);
  assert.ok(!/userAgent|hardwareConcurrency|canvas|webgl/i.test(tools), "no fingerprinting");
  for (const page of [homepage, article]) {
    assert.ok(page.includes('/site-config.js'));
    assert.ok(page.includes('/js/site-tools.js'));
  }
  assert.match(homepage, /data-newsletter-form/);
  assert.match(homepage, /id="newsletter-email"[^>]*disabled/);
});

test("worker records aggregate analytics and protects the report", async () => {
  const env = createEnv();
  const event = {
    event: "pageview",
    path: "/articles/startup-playbook/fa/",
    referrerHost: "www.google.com",
    returning: true,
    visitorId: "0123456789abcdef0123456789abcdef",
    language: "fa",
  };
  const denied = await worker.fetch(
    request("/analytics/event", { body: event, origin: "https://evil.example" }), env,
  );
  assert.equal(denied.status, 403);

  const accepted = await worker.fetch(request("/analytics/event", { body: event }), env);
  assert.equal(accepted.status, 202);
  const stored = [...env.ADMIN_AUTH.store.entries()]
    .find(([key]) => key.startsWith("analytics:day:"))[1];
  assert.ok(!stored.includes(event.visitorId), "raw visitor id is not stored");
  assert.ok(!/userAgent|ipAddress/i.test(stored));

  const month = new Date().toISOString().slice(0, 7);
  const unauthorized = await worker.fetch(
    request(`/metrics/report?month=${month}`, { method: "GET" }), env,
  );
  assert.equal(unauthorized.status, 401);
  const report = await worker.fetch(request(`/metrics/report?month=${month}`, {
    method: "GET",
    headers: { "X-Report-Token": env.REPORT_TOKEN },
  }), env);
  assert.equal(report.status, 200);
  const data = await report.json();
  assert.equal(data.views, 1);
  assert.equal(data.returningViews, 1);
  assert.equal(data.uniqueVisitors, 1);
});

test("newsletter subscribe validates, deduplicates, and counts once", async () => {
  const env = createEnv();
  const invalid = await worker.fetch(
    request("/newsletter/subscribe", { body: { email: "not-an-email" } }), env,
  );
  assert.equal(invalid.status, 400);
  const body = { email: "Reader@Example.com", language: "fa", website: "" };
  assert.equal((await worker.fetch(request("/newsletter/subscribe", { body }), env)).status, 200);
  const duplicate = await worker.fetch(request("/newsletter/subscribe", { body }), env);
  assert.equal((await duplicate.json()).alreadySubscribed, true);
  assert.equal(env.ADMIN_AUTH.store.get("newsletter:count"), "1");
  const honeypot = await worker.fetch(request("/newsletter/subscribe", {
    body: { email: "bot@example.com", website: "filled" },
  }), env);
  assert.equal(honeypot.status, 200);
  assert.equal(env.ADMIN_AUTH.store.get("newsletter:count"), "1");
});

test("monthly report merges Search Console data and marks gaps unavailable", () => {
  const searchConsole = parseSearchConsole(
    "Query,Clicks,Impressions,CTR,Position\na,3,100,3%,10\nb,1,100,1%,20\n",
  );
  assert.equal(searchConsole.clicks, 4);
  assert.equal(searchConsole.impressions, 200);
  assert.equal(searchConsole.position, 15);
  const report = buildMetricsReport({
    month: "2026-12",
    metrics: { returningVisitors: 2, views: 10, newsletterSubscribers: 1 },
    searchConsole,
  });
  assert.match(report, /خواننده برگشتی/);
  assert.match(report, /کلیک گوگل/);
  assert.match(buildMetricsReport({ month: "2026-12" }), /داده در دسترس نیست/);
});
