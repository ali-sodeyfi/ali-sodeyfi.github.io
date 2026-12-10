const DEFAULT_ALLOWED_ORIGIN = "https://alisodeyfi.ir,https://ali-sodeyfi.github.io";
const DEFAULT_CONTENT_PATH = "content-overrides.json";
const DEFAULT_BRANCH = "main";
const SESSION_TTL_SECONDS = 60 * 60 * 12;
const OTP_TTL_SECONDS = 5 * 60;
const OTP_THROTTLE_SECONDS = 60;
const OTP_DAILY_LIMIT = 10;
const MAX_CONTENT_BYTES = 500000;
const MAX_REQUEST_BYTES = 600000;
const SITE_ORIGIN = "https://alisodeyfi.ir";
const ANALYTICS_RATE_LIMIT = 120;
const NEWSLETTER_RATE_LIMIT = 5;
const MAX_TRACKED_VISITORS_PER_DAY = 10000;

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env);

    if (request.method === "OPTIONS") {
      const origin = request.headers.get("Origin") ?? "";
      if (origin && !corsHeaders["Access-Control-Allow-Origin"]) {
        return json({ ok: false, error: "Origin مجاز نیست." }, 403, corsHeaders);
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    try {
      const url = new URL(request.url);
      const route = `${request.method} ${url.pathname.replace(/\/+$/, "") || "/"}`;

      if (route === "GET /health") {
        return json({ ok: true }, 200, corsHeaders);
      }

      if (route === "POST /auth/request-code") {
        return await requestLoginCode(request, env, corsHeaders);
      }

      if (route === "POST /auth/verify-code") {
        return await verifyLoginCode(request, env, corsHeaders);
      }

      if (route === "POST /auth/logout") {
        const { tokenHash } = await requireSession(request, env);
        await env.ADMIN_AUTH.delete(`session:${tokenHash}`);
        return json({ ok: true }, 200, corsHeaders);
      }

      if (route === "GET /content") {
        await requireSession(request, env);
        return await getContent(env, corsHeaders);
      }

      if (route === "POST /content") {
        await requireSession(request, env);
        return await saveContent(request, env, corsHeaders);
      }

      if (route === "POST /analytics/event") {
        return await recordAnalyticsEvent(request, env, corsHeaders);
      }

      if (route === "POST /newsletter/subscribe") {
        return await subscribeNewsletter(request, env, corsHeaders);
      }

      if (route === "GET /metrics/report") {
        return await metricsReport(request, env, corsHeaders, url);
      }

      if (route === "POST /publishing/run") {
        await requireSession(request, env);
        const result = await runScheduledPublishing(env);
        return json({ ok: true, ...result }, 200, corsHeaders);
      }

      throw new HttpError(404, "Not found");
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      // Never leak internal details (missing secret names, upstream
      // provider messages) to unauthenticated callers.
      const message =
        status >= 500
          ? "خطای داخلی رخ داد. کمی بعد دوباره تلاش کن."
          : error instanceof Error
            ? error.message
            : "درخواست انجام نشد.";
      return json({ ok: false, error: message }, status, corsHeaders);
    }
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(runScheduledPublishing(env, new Date(event.scheduledTime)));
  },
};


// --- First-party analytics, newsletter, and aggregate metrics ---
// Storage reuses the existing ADMIN_AUTH KV namespace with separate key
// prefixes. Analytics stores only daily aggregates and HMAC hashes of the
// browser's random anonymous ID: no IP address, user agent, or fingerprint.

function requireSiteOrigin(request) {
  if ((request.headers.get("Origin") ?? "") !== SITE_ORIGIN) {
    throw new HttpError(403, "Origin مجاز نیست.");
  }
}

async function readSmallJson(request, { allowTextPlain = false } = {}) {
  const contentType = (request.headers.get("Content-Type") ?? "")
    .split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json" && !(allowTextPlain && contentType === "text/plain")) {
    throw new HttpError(415, "Content-Type معتبر نیست.");
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > 4096) {
    throw new HttpError(413, "حجم درخواست بیش از حد بزرگ است.");
  }
  let parsed;
  try { parsed = JSON.parse(text); } catch { throw new HttpError(400, "بدنه درخواست JSON معتبر نیست."); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new HttpError(400, "بدنه درخواست JSON معتبر نیست.");
  }
  return parsed;
}

async function enforceRateLimit(env, key, limit, ttlSeconds) {
  const count = Number((await env.ADMIN_AUTH.get(key)) ?? 0) || 0;
  if (count >= limit) throw new HttpError(429, "تعداد درخواست‌ها زیاد شد. کمی بعد دوباره تلاش کن.");
  await env.ADMIN_AUTH.put(key, String(count + 1), { expirationTtl: ttlSeconds });
}

async function recordAnalyticsEvent(request, env, corsHeaders) {
  assertConfigured(env, ["ADMIN_AUTH", "SESSION_SECRET"]);
  requireSiteOrigin(request);
  const body = await readSmallJson(request, { allowTextPlain: true });
  const path = String(body.path ?? "");
  const visitorId = String(body.visitorId ?? "");
  const referrerHost = String(body.referrerHost ?? "").toLowerCase();
  const language = String(body.language ?? "");
  if (
    body.event !== "pageview" ||
    !/^\/[A-Za-z0-9/_%.-]{0,239}$/.test(path) ||
    path.includes("..") ||
    !/^[A-Za-z0-9_-]{16,80}$/.test(visitorId) ||
    typeof body.returning !== "boolean" ||
    (referrerHost && !/^[a-z0-9.-]{1,120}$/.test(referrerHost)) ||
    !["fa", "en", "ar"].includes(language)
  ) {
    throw new HttpError(400, "رویداد آمار معتبر نیست.");
  }
  const visitorHash = await hmacHex(env.SESSION_SECRET, `visitor:${visitorId}`);
  const minute = new Date().toISOString().slice(0, 16);
  await enforceRateLimit(env, `rate:analytics:${visitorHash}:${minute}`, ANALYTICS_RATE_LIMIT, 120);
  const day = new Date().toISOString().slice(0, 10);
  const key = `analytics:day:${day}`;
  const aggregate = (await env.ADMIN_AUTH.get(key, "json")) ?? {
    views: 0, returningViews: 0, visitors: [], pages: {}, referrers: {}, languages: {},
  };
  aggregate.views = (Number(aggregate.views) || 0) + 1;
  if (body.returning) aggregate.returningViews = (Number(aggregate.returningViews) || 0) + 1;
  if (!Array.isArray(aggregate.visitors)) aggregate.visitors = [];
  if (!aggregate.visitors.includes(visitorHash) &&
      aggregate.visitors.length < MAX_TRACKED_VISITORS_PER_DAY) {
    aggregate.visitors.push(visitorHash);
  }
  for (const [field, value] of [["pages", path], ["referrers", referrerHost || "(direct)"], ["languages", language]]) {
    if (!aggregate[field] || typeof aggregate[field] !== "object") aggregate[field] = {};
    aggregate[field][value] = (Number(aggregate[field][value]) || 0) + 1;
  }
  await env.ADMIN_AUTH.put(key, JSON.stringify(aggregate), {
    expirationTtl: 400 * 24 * 60 * 60,
  });
  return json({ ok: true }, 202, corsHeaders);
}

async function subscribeNewsletter(request, env, corsHeaders) {
  assertConfigured(env, ["ADMIN_AUTH", "SESSION_SECRET"]);
  requireSiteOrigin(request);
  const body = await readSmallJson(request);
  if (String(body.website ?? "")) return json({ ok: true }, 200, corsHeaders); // honeypot
  const email = String(body.email ?? "").trim().toLowerCase();
  const language = ["fa", "en", "ar"].includes(body.language) ? body.language : "fa";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    throw new HttpError(400, "نشانی ایمیل معتبر نیست.");
  }
  const emailHash = await hmacHex(env.SESSION_SECRET, `newsletter:${email}`);
  const day = new Date().toISOString().slice(0, 10);
  await enforceRateLimit(
    env, `rate:newsletter:${emailHash}:${day}`, NEWSLETTER_RATE_LIMIT, 24 * 60 * 60,
  );
  const key = `newsletter:${emailHash}`;
  const existing = await env.ADMIN_AUTH.get(key);
  if (!existing) {
    await env.ADMIN_AUTH.put(key, JSON.stringify({
      email, language, subscribedAt: new Date().toISOString(), status: "subscribed",
    }));
    const month = day.slice(0, 7);
    for (const counterKey of ["newsletter:count", `newsletter:month:${month}`]) {
      const count = Number((await env.ADMIN_AUTH.get(counterKey)) ?? 0) || 0;
      await env.ADMIN_AUTH.put(counterKey, String(count + 1));
    }
  }
  return json({ ok: true, alreadySubscribed: Boolean(existing) }, 200, corsHeaders);
}

async function requireMetricsAccess(request, env) {
  const reportToken = request.headers.get("X-Report-Token") ?? "";
  if (env.REPORT_TOKEN && reportToken && timingSafeEqual(reportToken, String(env.REPORT_TOKEN))) {
    return;
  }
  await requireSession(request, env);
}

async function metricsReport(request, env, corsHeaders, url) {
  assertConfigured(env, ["ADMIN_AUTH", "SESSION_SECRET"]);
  await requireMetricsAccess(request, env);
  const month = url.searchParams.get("month") ?? new Date().toISOString().slice(0, 7);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new HttpError(400, "ماه معتبر نیست.");
  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  let views = 0;
  let returningViews = 0;
  const visitorDays = new Map();
  const pages = {};
  const referrers = {};
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${month}-${String(day).padStart(2, "0")}`;
    const aggregate = await env.ADMIN_AUTH.get(`analytics:day:${date}`, "json");
    if (!aggregate) continue;
    views += Number(aggregate.views) || 0;
    returningViews += Number(aggregate.returningViews) || 0;
    for (const visitor of aggregate.visitors ?? []) {
      visitorDays.set(visitor, (visitorDays.get(visitor) ?? 0) + 1);
    }
    for (const [target, source] of [[pages, aggregate.pages], [referrers, aggregate.referrers]]) {
      for (const [name, count] of Object.entries(source ?? {})) {
        target[name] = (target[name] ?? 0) + (Number(count) || 0);
      }
    }
  }
  const top = (values) => Object.entries(values)
    .sort((a, b) => b[1] - a[1]).slice(0, 20)
    .map(([name, count]) => ({ name, views: count }));
  return json({
    ok: true,
    month,
    views,
    returningViews,
    uniqueVisitors: visitorDays.size,
    returningVisitors: [...visitorDays.values()].filter((days) => days > 1).length,
    newsletterSubscribers: Number((await env.ADMIN_AUTH.get("newsletter:count")) ?? 0) || 0,
    newsletterNewThisMonth:
      Number((await env.ADMIN_AUTH.get(`newsletter:month:${month}`)) ?? 0) || 0,
    topPages: top(pages),
    topReferrers: top(referrers),
  }, 200, corsHeaders);
}

async function requestLoginCode(request, env, corsHeaders) {
  assertConfigured(env, [
    "ADMIN_AUTH",
    "OWNER_PHONE",
    "SESSION_SECRET",
    "KAVENEGAR_API_KEY",
    "KAVENEGAR_TEMPLATE",
  ]);

  const { phone } = await readJson(request);
  const normalizedPhone = normalizeIranPhone(phone);
  const ownerPhone = normalizeIranPhone(env.OWNER_PHONE);

  if (normalizedPhone !== ownerPhone) {
    return json({ ok: true }, 200, corsHeaders);
  }

  const throttleKey = `otp-throttle:${ownerPhone}`;
  const throttled = await env.ADMIN_AUTH.get(throttleKey);

  if (throttled) {
    throw new HttpError(429, "کد قبلی تازه ارسال شده است. کمی صبر کن.");
  }

  const dailyKey = `otp-daily:${ownerPhone}:${new Date().toISOString().slice(0, 10)}`;
  const dailyCount = Number((await env.ADMIN_AUTH.get(dailyKey)) ?? 0) || 0;
  if (dailyCount >= OTP_DAILY_LIMIT) {
    throw new HttpError(429, "سقف روزانه ارسال کد پر شده است. فردا دوباره تلاش کن.");
  }

  const code = createNumericCode();
  const hash = await hmacHex(env.SESSION_SECRET, `${ownerPhone}:${code}`);
  const expiresAt = Date.now() + OTP_TTL_SECONDS * 1000;

  await env.ADMIN_AUTH.put(
    `otp:${ownerPhone}`,
    JSON.stringify({ hash, attempts: 0, expiresAt }),
    { expirationTtl: OTP_TTL_SECONDS },
  );
  await env.ADMIN_AUTH.put(throttleKey, "1", { expirationTtl: OTP_THROTTLE_SECONDS });
  await env.ADMIN_AUTH.put(dailyKey, String(dailyCount + 1), {
    expirationTtl: 24 * 60 * 60,
  });

  try {
    await sendKavenegarOtp(ownerPhone, code, env);
  } catch (error) {
    // A provider failure must not leave a live code behind or throttle
    // the owner's retry for a code that was never delivered.
    await env.ADMIN_AUTH.delete(`otp:${ownerPhone}`);
    await env.ADMIN_AUTH.delete(throttleKey);
    throw error;
  }

  return json({ ok: true }, 200, corsHeaders);
}

async function verifyLoginCode(request, env, corsHeaders) {
  assertConfigured(env, ["ADMIN_AUTH", "OWNER_PHONE", "SESSION_SECRET"]);

  const { phone, code } = await readJson(request);
  const normalizedPhone = normalizeIranPhone(phone);
  const ownerPhone = normalizeIranPhone(env.OWNER_PHONE);
  const normalizedCode = normalizeDigits(code).trim();

  if (normalizedPhone !== ownerPhone || !/^\d{6}$/.test(normalizedCode)) {
    // Same response as a wrong code so the owner number cannot be probed.
    throw new HttpError(401, "کد ورود اشتباه است.");
  }

  const otpKey = `otp:${ownerPhone}`;
  const storedOtp = await env.ADMIN_AUTH.get(otpKey, "json");

  if (
    !storedOtp ||
    typeof storedOtp.hash !== "string" ||
    !Number.isFinite(storedOtp.expiresAt) ||
    Date.now() > storedOtp.expiresAt
  ) {
    throw new HttpError(401, "کد منقضی شده است.");
  }
  storedOtp.attempts = Number(storedOtp.attempts) || 0;

  if (storedOtp.attempts >= 5) {
    await env.ADMIN_AUTH.delete(otpKey);
    throw new HttpError(429, "تعداد تلاش‌ها زیاد شد. دوباره کد بگیر.");
  }

  const expectedHash = await hmacHex(env.SESSION_SECRET, `${ownerPhone}:${normalizedCode}`);

  if (!timingSafeEqual(expectedHash, storedOtp.hash)) {
    storedOtp.attempts += 1;
    const remainingTtl = Math.max(1, Math.ceil((storedOtp.expiresAt - Date.now()) / 1000));
    await env.ADMIN_AUTH.put(otpKey, JSON.stringify(storedOtp), { expirationTtl: remainingTtl });
    throw new HttpError(401, "کد ورود اشتباه است.");
  }

  await env.ADMIN_AUTH.delete(otpKey);

  const token = createSessionToken();
  const tokenHash = await hmacHex(env.SESSION_SECRET, token);

  await env.ADMIN_AUTH.put(
    `session:${tokenHash}`,
    JSON.stringify({ phone: ownerPhone, createdAt: new Date().toISOString() }),
    { expirationTtl: SESSION_TTL_SECONDS },
  );

  return json({ ok: true, token, expiresIn: SESSION_TTL_SECONDS }, 200, corsHeaders);
}

async function requireSession(request, env) {
  assertConfigured(env, ["ADMIN_AUTH", "SESSION_SECRET"]);

  const authorization = request.headers.get("Authorization") ?? "";

  if (!authorization.startsWith("Bearer ")) {
    throw new HttpError(401, "ورود لازم است.");
  }

  const token = authorization.slice("Bearer ".length).trim();

  if (!/^[A-Za-z0-9_-]{32,128}$/.test(token)) {
    throw new HttpError(401, "ورود لازم است.");
  }
  const tokenHash = await hmacHex(env.SESSION_SECRET, token);
  const session = await env.ADMIN_AUTH.get(`session:${tokenHash}`);

  if (!session) {
    throw new HttpError(401, "نشست ورود منقضی شده است.");
  }

  try {
    return { ...JSON.parse(session), tokenHash };
  } catch {
    throw new HttpError(401, "نشست ورود منقضی شده است.");
  }
}

async function getContent(env, corsHeaders) {
  assertConfigured(env, ["GITHUB_TOKEN", "GITHUB_OWNER", "GITHUB_REPO"]);

  const githubContent = await readGitHubContent(env);

  return json(
    {
      ok: true,
      content: githubContent.content,
      sha: githubContent.sha,
    },
    200,
    corsHeaders,
  );
}

async function saveContent(request, env, corsHeaders) {
  assertConfigured(env, ["GITHUB_TOKEN", "GITHUB_OWNER", "GITHUB_REPO"]);

  const { content } = await readJson(request);
  const validatedContent = validateContent(content);
  const current = await readGitHubContent(env);
  const result = await writeGitHubContent(
    env,
    validatedContent,
    current.sha,
    `Update site content from admin dashboard - ${new Date().toISOString()}`,
  );

  return json(
    {
      ok: true,
      commitUrl: result.commit?.html_url ?? null,
      sha: result.content?.sha ?? null,
    },
    200,
    corsHeaders,
  );
}

function githubContentPath(env) {
  const owner = String(env.GITHUB_OWNER ?? "");
  const repo = String(env.GITHUB_REPO ?? "");
  const path = String(env.CONTENT_PATH || DEFAULT_CONTENT_PATH);
  const segments = path.split("/");
  if (
    !/^[A-Za-z0-9_.-]+$/.test(owner) ||
    !/^[A-Za-z0-9_.-]+$/.test(repo) ||
    segments.some((segment) => !segment || segment === "." || segment === ".." || segment.includes("\\"))
  ) {
    throw new HttpError(500, "پیکربندی سرور کامل نیست.");
  }
  return `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${segments
    .map(encodeURIComponent)
    .join("/")}`;
}

async function readGitHubContent(env) {
  const branch = env.GITHUB_BRANCH || DEFAULT_BRANCH;
  const result = await githubRequest(
    env,
    `${githubContentPath(env)}?ref=${encodeURIComponent(branch)}`,
  );
  const text = fromBase64(String(result.content ?? "").replace(/\n/g, ""));

  return {
    sha: result.sha,
    content: JSON.parse(text),
  };
}

async function writeGitHubContent(env, content, sha, message) {
  const branch = env.GITHUB_BRANCH || DEFAULT_BRANCH;
  const body = {
    message,
    content: toBase64(JSON.stringify(content, null, 2) + "\n"),
    sha,
    branch,
  };

  return githubRequest(env, githubContentPath(env), {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

async function runScheduledPublishing(env, now = new Date()) {
  assertConfigured(env, ["GITHUB_TOKEN", "GITHUB_OWNER", "GITHUB_REPO"]);

  const current = await readGitHubContent(env);
  const content = validateContent(current.content);
  const result = publishDueItems(content, now);

  if (!result.changed) {
    return {
      published: 0,
      ready: 0,
      changed: false,
    };
  }

  content.updatedAt = now.toISOString();
  const writeResult = await writeGitHubContent(
    env,
    content,
    current.sha,
    `Run scheduled publishing - ${now.toISOString()}`,
  );

  return {
    ...result,
    changed: true,
    commitUrl: writeResult.commit?.html_url ?? null,
  };
}

function publishDueItems(content, now = new Date()) {
  const queue = Array.isArray(content.publishing?.queue) ? content.publishing.queue : [];
  let changed = false;
  let published = 0;
  let ready = 0;

  queue.forEach((item) => {
    if (!isDuePublishingItem(item, now)) {
      return;
    }

    const nextStatus = getNextPublishingStatus(item);

    item.status = nextStatus;

    if (nextStatus === "published") {
      item.publishedAt ??= item.publishAt;
      published += 1;
    }

    if (nextStatus === "ready") {
      item.readyAt ??= item.publishAt;
      ready += 1;
    }

    changed = true;
  });

  return { published, ready, changed };
}

function isDuePublishingItem(item, now) {
  if (!item || item.status !== "scheduled" || !item.publishAt) {
    return false;
  }

  const publishTime = Date.parse(item.publishAt);

  return !Number.isNaN(publishTime) && publishTime <= now.getTime();
}

function getNextPublishingStatus(item) {
  const externalChannels = new Set(["linkedin", "instagram-post", "instagram-story"]);

  if (item.target === "external" || externalChannels.has(item.channel)) {
    return "ready";
  }

  return "published";
}

async function githubRequest(env, path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "ali-sodeyfi-site-admin",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers ?? {}),
    },
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new HttpError(502, "خطای داخلی رخ داد. کمی بعد دوباره تلاش کن.");
  }

  return payload;
}

async function sendKavenegarOtp(phone, code, env) {
  const url = new URL(`https://api.kavenegar.com/v1/${env.KAVENEGAR_API_KEY}/verify/lookup.json`);
  url.searchParams.set("receptor", phone);
  url.searchParams.set("token", code);
  url.searchParams.set("template", env.KAVENEGAR_TEMPLATE);

  const response = await fetch(url.toString(), { method: "GET" });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.return?.status !== 200) {
    throw new HttpError(502, "ارسال پیامک ناموفق بود.");
  }
}

function validateContent(content) {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    throw new HttpError(400, "ساختار محتوا معتبر نیست.");
  }

  const schemaVersion = Math.trunc(Number(content.schemaVersion));
  const normalized = {
    schemaVersion:
      Number.isFinite(schemaVersion) && schemaVersion > 0 ? Math.min(schemaVersion, 1000) : 1,
    updatedAt:
      typeof content.updatedAt === "string" && !Number.isNaN(Date.parse(content.updatedAt))
        ? content.updatedAt
        : new Date().toISOString(),
    translations: {
      fa: sanitizeTranslationMap(content.translations?.fa),
      en: sanitizeTranslationMap(content.translations?.en),
      ar: sanitizeTranslationMap(content.translations?.ar),
    },
  };

  if (content.publishing) {
    normalized.publishing = normalizePublishing(content.publishing);
  }

  const encodedLength = new TextEncoder().encode(JSON.stringify(normalized)).length;

  if (encodedLength > MAX_CONTENT_BYTES) {
    throw new HttpError(413, "فایل محتوا بیش از حد بزرگ است.");
  }

  return normalized;
}

const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function sanitizeTranslationMap(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  const sanitized = {};
  Object.entries(value).forEach(([key, entry]) => {
    if (
      DANGEROUS_KEYS.has(key) ||
      !/^[A-Za-z0-9_.-]{1,80}$/.test(key) ||
      typeof entry !== "string" ||
      entry.length > 10000
    ) {
      return;
    }
    sanitized[key] = entry;
  });
  return sanitized;
}

function normalizePublishing(publishing) {
  if (!publishing || typeof publishing !== "object" || Array.isArray(publishing)) {
    return null;
  }

  const queue = Array.isArray(publishing.queue)
    ? publishing.queue
        .filter((item) => item && typeof item === "object" && !Array.isArray(item))
        .map((item) => normalizePublishingItem(item))
        .filter(Boolean)
    : [];

  const history = Array.isArray(publishing.history)
    ? publishing.history
        .filter((item) => item && typeof item === "object" && !Array.isArray(item))
        .map((item) => normalizePublishingItem(item))
        .filter(Boolean)
    : [];

  return {
    timezone:
      typeof publishing.timezone === "string" && /^[A-Za-z0-9_+/-]{1,64}$/.test(publishing.timezone)
        ? publishing.timezone
        : "Asia/Tehran",
    queue,
    history,
  };
}

function normalizePublishingItem(item) {
  const publishAt = String(item.publishAt ?? "").trim();

  if (!publishAt || Number.isNaN(Date.parse(publishAt))) {
    return null;
  }

  const channel = String(item.channel ?? "site");
  const target = String(item.target ?? "site");
  const status = String(item.status ?? "scheduled");
  const normalized = {
    id: String(item.id ?? `${channel}-${publishAt}`).slice(0, 240),
    channel: /^[a-z0-9-]{1,40}$/.test(channel) ? channel : "site",
    target: /^[a-z0-9-]{1,40}$/.test(target) ? target : "site",
    articleSlug: String(item.articleSlug ?? "").slice(0, 240),
    publishAt,
    status: /^[a-z0-9/-]{1,40}$/.test(status) ? status : "scheduled",
  };

  if (typeof item.note === "string" && item.note) {
    normalized.note = item.note.slice(0, 1000);
  }

  if (item.publishedAt && !Number.isNaN(Date.parse(String(item.publishedAt)))) {
    normalized.publishedAt = String(item.publishedAt);
  }

  if (item.readyAt && !Number.isNaN(Date.parse(String(item.readyAt)))) {
    normalized.readyAt = String(item.readyAt);
  }

  if (item.title && typeof item.title === "object" && !Array.isArray(item.title)) {
    normalized.title = {
      fa: String(item.title.fa ?? "").slice(0, 500),
      en: String(item.title.en ?? "").slice(0, 500),
      ar: String(item.title.ar ?? "").slice(0, 500),
    };
  }

  if (item.body && typeof item.body === "object" && !Array.isArray(item.body)) {
    normalized.body = {
      fa: String(item.body.fa ?? "").slice(0, 10000),
      en: String(item.body.en ?? "").slice(0, 10000),
      ar: String(item.body.ar ?? "").slice(0, 10000),
    };
  }

  return normalized;
}

async function readJson(request) {
  const contentType = request.headers.get("Content-Type") ?? "";

  if (contentType.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new HttpError(415, "Content-Type باید application/json باشد.");
  }

  const declaredLength = Number(request.headers.get("Content-Length") ?? 0);
  if (declaredLength > MAX_REQUEST_BYTES) {
    throw new HttpError(413, "حجم درخواست بیش از حد بزرگ است.");
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_REQUEST_BYTES) {
    throw new HttpError(413, "حجم درخواست بیش از حد بزرگ است.");
  }

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new HttpError(400, "بدنه درخواست JSON معتبر نیست.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new HttpError(400, "بدنه درخواست JSON معتبر نیست.");
  }
  return parsed;
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") ?? "";
  const allowedOrigins = String(env.ALLOWED_ORIGIN || DEFAULT_ALLOWED_ORIGIN)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const headers = {
    "Access-Control-Allow-Headers": "Authorization, Content-Type, X-Report-Token",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...headers,
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function assertConfigured(env, keys) {
  keys.forEach((key) => {
    if (!env[key]) {
      throw new HttpError(500, "پیکربندی سرور کامل نیست.");
    }
  });
}

function normalizeDigits(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

function normalizeIranPhone(value) {
  const raw = normalizeDigits(value).trim().replace(/[^\d+]/g, "");

  if (raw.startsWith("+98")) {
    return `0${raw.slice(3)}`;
  }

  if (raw.startsWith("0098")) {
    return `0${raw.slice(4)}`;
  }

  if (raw.startsWith("98") && raw.length === 12) {
    return `0${raw.slice(2)}`;
  }

  if (raw.startsWith("9") && raw.length === 10) {
    return `0${raw}`;
  }

  return raw;
}

function createNumericCode() {
  const value = new Uint32Array(1);
  crypto.getRandomValues(value);
  return String(100000 + (value[0] % 900000));
}

function createSessionToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return base64Url(bytes);
}

async function hmacHex(secret, value) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function base64Url(bytes) {
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function toBase64(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";

  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }

  return btoa(binary);
}

function fromBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return new TextDecoder().decode(bytes);
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function timingSafeEqual(first, second) {
  const a = String(first ?? "");
  const b = String(second ?? "");
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (a.charCodeAt(index) || 0) ^ (b.charCodeAt(index) || 0);
  }
  return difference === 0;
}
