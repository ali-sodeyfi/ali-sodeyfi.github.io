const config = window.ADMIN_CONFIG ?? {};
const configuredApiBase = String(config.apiBase ?? "").replace(/\/+$/, "");
// The session token must never be sent to a plaintext or unexpected API.
const apiBase =
  configuredApiBase.startsWith("https://") ||
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(configuredApiBase)
    ? configuredApiBase
    : "";

const setupPanel = document.querySelector("[data-setup-panel]");
const authPanel = document.querySelector("[data-auth-panel]");
const authForm = document.querySelector("[data-auth-form]");
const phoneInput = document.querySelector("[data-phone-input]");
const codeInput = document.querySelector("[data-code-input]");
const requestCodeButton = document.querySelector("[data-request-code]");
const authStatus = document.querySelector("[data-auth-status]");
const editorShell = document.querySelector("[data-editor-shell]");
const contentForm = document.querySelector("[data-content-form]");
const editorStatus = document.querySelector("[data-editor-status]");
const rawJson = document.querySelector("[data-raw-json]");
const saveButton = document.querySelector("[data-save-content]");
const reloadButton = document.querySelector("[data-reload-content]");
const applyRawButton = document.querySelector("[data-apply-raw]");
const logoutButton = document.querySelector("[data-logout]");
const editorTitle = document.querySelector("[data-editor-title]");
const verifyButton = document.querySelector("[data-verify-code]");
const languageButtons = document.querySelectorAll("[data-editor-lang]");

const languages = ["fa", "en", "ar"];
const editableGroups = [
  {
    title: "شناسه و معرفی",
    fields: [
      ["documentTitle", "عنوان مرورگر"],
      ["metaDescription", "توضیح SEO"],
      ["brandRole", "نقش کنار لوگو"],
      ["heroTitle", "عنوان اصلی"],
      ["heroLead", "متن کوتاه معرفی"],
      ["heroThesis", "تز اصلی صفحه"],
      ["heroPrimary", "متن دکمه اصلی"],
      ["profileCaptionLabel", "برچسب تمرکز فعلی"],
      ["profileCaption", "متن تمرکز فعلی"],
    ],
  },
  {
    title: "سؤال‌ها و معرفی",
    fields: [
      ["positioningLabel", "برچسب بخش سؤال‌ها"],
      ["positioningTitle", "عنوان بخش سؤال‌ها"],
      ["positioningBody", "متن بخش سؤال‌ها"],
      ["briefOneLabel", "برچسب brief اول"],
      ["briefOne", "متن brief اول"],
      ["briefTwoLabel", "برچسب brief دوم"],
      ["briefTwo", "متن brief دوم"],
      ["briefThreeLabel", "برچسب brief سوم"],
      ["briefThree", "متن brief سوم"],
    ],
  },
  {
    title: "تجربه‌ها",
    fields: [
      ["trackLabel", "برچسب تجربه‌ها"],
      ["trackTitle", "عنوان تجربه‌ها"],
      ["trackIntro", "مقدمه تجربه‌ها"],
      ["workOneYear", "زمان آیتم اول"],
      ["workOneTitle", "عنوان آیتم اول"],
      ["workOneDescription", "توضیح مجموعه اول"],
      ["workOneBody", "متن آیتم اول"],
      ["workTwoYear", "زمان آیتم دوم"],
      ["workTwoTitle", "عنوان آیتم دوم"],
      ["workTwoDescription", "توضیح مجموعه دوم"],
      ["workTwoBody", "متن آیتم دوم"],
      ["workThreeYear", "زمان آیتم سوم"],
      ["workThreeTitle", "عنوان آیتم سوم"],
      ["workThreeDescription", "توضیح مجموعه سوم"],
      ["workThreeBody", "متن آیتم سوم"],
      ["workFourYear", "زمان آیتم چهارم"],
      ["workFourTitle", "عنوان آیتم چهارم"],
      ["workFourDescription", "توضیح مجموعه چهارم"],
      ["workFourBody", "متن آیتم چهارم"],
      ["workFiveYear", "زمان آیتم پنجم"],
      ["workFiveTitle", "عنوان آیتم پنجم"],
      ["workFiveDescription", "توضیح مجموعه پنجم"],
      ["workFiveBody", "متن آیتم پنجم"],
    ],
  },
  {
    title: "روش کار و تماس",
    fields: [
      ["thesisLabel", "برچسب روش کار"],
      ["thesisTitle", "عنوان روش کار"],
      ["thesisIntro", "مقدمه روش کار"],
      ["focusOneTitle", "عنوان روش اول"],
      ["focusOneBody", "متن روش اول"],
      ["focusTwoTitle", "عنوان روش دوم"],
      ["focusTwoBody", "متن روش دوم"],
      ["focusThreeTitle", "عنوان روش سوم"],
      ["focusThreeBody", "متن روش سوم"],
      ["contactLabel", "برچسب تماس"],
      ["contactTitle", "عنوان تماس"],
      ["contactBody", "متن تماس"],
      ["footerText", "متن footer"],
    ],
  },
];

const longFieldPattern = /(Body|Lead|Thesis|Intro|Caption|Description|brief|footerText|metaDescription)/i;
let activeLanguage = "fa";

// sessionStorage can throw in private/sandboxed contexts; the panel must
// still boot (the token simply will not survive a reload there).
const safeSessionStorage = {
  get(key) {
    try {
      return sessionStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  },
  set(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Keep the in-memory token only.
    }
  },
  remove(key) {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Nothing persisted to remove.
    }
  },
};
let sessionToken = safeSessionStorage.get("admin-session-token");
let content = createEmptyContent();

function createEmptyContent() {
  return {
    schemaVersion: 1,
    updatedAt: null,
    translations: {
      fa: {},
      en: {},
      ar: {},
    },
    publishing: {
      timezone: "Asia/Tehran",
      queue: [],
      history: [],
    },
  };
}

function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\s-]/g, "");
}

function setStatus(node, message, isError = false) {
  if (!node) {
    return;
  }

  node.textContent = message;
  node.classList.toggle("error", isError);
}

function ensureContentShape(value) {
  const next = createEmptyContent();

  if (value && typeof value === "object") {
    next.schemaVersion = Number(value.schemaVersion) || 1;
    next.updatedAt = value.updatedAt ?? null;
    languages.forEach((language) => {
      const source = value.translations?.[language];
      next.translations[language] = {};
      if (source && typeof source === "object" && !Array.isArray(source)) {
        Object.entries(source).forEach(([key, entry]) => {
          if (
            typeof entry === "string" &&
            !["__proto__", "constructor", "prototype"].includes(key)
          ) {
            next.translations[language][key] = entry;
          }
        });
      }
    });
    if (value.publishing && typeof value.publishing === "object" && !Array.isArray(value.publishing)) {
      next.publishing = {
        timezone: typeof value.publishing.timezone === "string" ? value.publishing.timezone : "Asia/Tehran",
        queue: Array.isArray(value.publishing.queue)
          ? value.publishing.queue.filter(
              (item) => item && typeof item === "object" && !Array.isArray(item),
            )
          : [],
        history: Array.isArray(value.publishing.history)
          ? value.publishing.history.filter(
              (item) => item && typeof item === "object" && !Array.isArray(item),
            )
          : [],
      };
    }
  }

  return next;
}

function getLanguageContent(language = activeLanguage) {
  content.translations[language] ??= {};
  return content.translations[language];
}

function renderLanguageTabs() {
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.editorLang === activeLanguage));
  });
}

function renderForm() {
  const languageContent = getLanguageContent();

  contentForm.innerHTML = editableGroups
    .map((group) => {
      const fields = group.fields
        .map(([key, label]) => {
          const value = languageContent[key] ?? "";
          const fieldId = `field-${activeLanguage}-${key}`;
          const isLong = longFieldPattern.test(key);

          const direction = activeLanguage === "en" ? "ltr" : "rtl";
          if (isLong) {
            return `
              <label for="${fieldId}">
                ${escapeHtml(label)}
                <textarea id="${fieldId}" name="${escapeHtml(key)}" lang="${activeLanguage}" dir="${direction}" autocomplete="off" data-field-key="${escapeHtml(key)}">${escapeHtml(value)}</textarea>
              </label>
            `;
          }

          return `
            <label for="${fieldId}">
              ${escapeHtml(label)}
              <input id="${fieldId}" name="${escapeHtml(key)}" lang="${activeLanguage}" dir="${direction}" autocomplete="off" data-field-key="${escapeHtml(key)}" value="${escapeHtml(value)}" />
            </label>
          `;
        })
        .join("");

      return `
        <section class="field-group">
          <h3>${escapeHtml(group.title)}</h3>
          ${fields}
        </section>
      `;
    })
    .join("");

  renderLanguageTabs();
  syncRawJson();
}

function syncRawJson() {
  if (rawJson) {
    rawJson.value = JSON.stringify(content, null, 2);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

async function requestApi(path, options = {}) {
  if (!apiBase) {
    throw new Error("API تنظیم نشده است.");
  }

  const headers = new Headers(options.headers ?? {});
  headers.set("Content-Type", "application/json");

  if (sessionToken) {
    headers.set("Authorization", `Bearer ${sessionToken}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(`${apiBase}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("پاسخ سرور طول کشید. دوباره تلاش کن.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.error ?? "درخواست انجام نشد.");
    error.status = response.status;
    throw error;
  }

  return payload;
}

async function loadLocalContent() {
  const response = await fetch(`../content-overrides.json?v=${Date.now()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("فایل محتوای محلی پیدا نشد.");
  }

  return response.json();
}

function showAuthPanel(message) {
  sessionToken = "";
  safeSessionStorage.remove("admin-session-token");
  editorShell.hidden = true;
  authPanel.hidden = false;
  if (message) {
    setStatus(authStatus, message, true);
  }
  phoneInput?.focus();
}

function handleUnauthorized(error) {
  if (error?.status !== 401) {
    return false;
  }
  showAuthPanel("نشست ورود منقضی شده است. دوباره وارد شو.");
  return true;
}

async function logout() {
  const token = sessionToken;
  showAuthPanel("");
  setStatus(authStatus, "خارج شدی.");
  if (apiBase && token) {
    try {
      await fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: "{}",
      });
    } catch {
      // Local sign-out already happened; the server session expires anyway.
    }
  }
}

async function loadContent({ focusEditor = false } = {}) {
  setStatus(editorStatus, "در حال بارگذاری محتوا...");

  try {
    const payload = apiBase && sessionToken
      ? await requestApi("/content")
      : { content: await loadLocalContent() };

    content = ensureContentShape(payload.content ?? payload);
    renderForm();
    editorShell.hidden = false;
    if (focusEditor) {
      editorTitle?.focus();
    }
    setStatus(
      editorStatus,
      apiBase ? "محتوا آماده و قابل ذخیره است." : "حالت محلی: برای ذخیره واقعی، backend را تنظیم کن.",
      !apiBase,
    );
  } catch (error) {
    if (handleUnauthorized(error)) {
      return;
    }
    // Keep reload/logout reachable instead of stranding the user on a
    // hidden editor with the error message inside it.
    editorShell.hidden = false;
    setStatus(editorStatus, error.message, true);
  }
}

async function requestLoginCode() {
  const phone = normalizeDigits(phoneInput.value.trim());

  if (!phone) {
    setStatus(authStatus, "شماره موبایل را وارد کن.", true);
    phoneInput.setAttribute("aria-invalid", "true");
    phoneInput.focus();
    return;
  }
  phoneInput.removeAttribute("aria-invalid");

  requestCodeButton.disabled = true;
  setStatus(authStatus, "در حال ارسال کد...");

  try {
    await requestApi("/auth/request-code", {
      method: "POST",
      body: JSON.stringify({ phone }),
    });
    setStatus(authStatus, "اگر شماره مجاز باشد، کد ورود ارسال شد.");
  } catch (error) {
    setStatus(authStatus, error.message, true);
  } finally {
    requestCodeButton.disabled = false;
  }
}

async function verifyLogin(event) {
  event.preventDefault();

  const phone = normalizeDigits(phoneInput.value.trim());
  const code = normalizeDigits(codeInput.value.trim());

  if (!phone || !code) {
    setStatus(authStatus, "شماره و کد پیامکی را وارد کن.", true);
    const missing = !phone ? phoneInput : codeInput;
    missing.setAttribute("aria-invalid", "true");
    missing.focus();
    return;
  }
  phoneInput.removeAttribute("aria-invalid");
  codeInput.removeAttribute("aria-invalid");

  setStatus(authStatus, "در حال بررسی کد...");
  if (verifyButton) {
    verifyButton.disabled = true;
  }

  try {
    const payload = await requestApi("/auth/verify-code", {
      method: "POST",
      body: JSON.stringify({ phone, code }),
    });
    sessionToken = payload.token;
    safeSessionStorage.set("admin-session-token", sessionToken);
    authPanel.hidden = true;
    await loadContent({ focusEditor: true });
    setStatus(authStatus, "");
  } catch (error) {
    setStatus(authStatus, error.message, true);
  } finally {
    if (verifyButton) {
      verifyButton.disabled = false;
    }
  }
}

async function saveContent() {
  if (!apiBase) {
    setStatus(editorStatus, "برای ذخیره واقعی باید backend deploy و apiBase تنظیم شود.", true);
    return;
  }

  content.updatedAt = new Date().toISOString();
  syncRawJson();
  saveButton.disabled = true;
  if (reloadButton) {
    reloadButton.disabled = true;
  }
  setStatus(editorStatus, "در حال ذخیره روی GitHub...");

  try {
    const payload = await requestApi("/content", {
      method: "POST",
      body: JSON.stringify({ content }),
    });

    setStatus(
      editorStatus,
      payload.commitUrl ? `ذخیره شد. Commit: ${payload.commitUrl}` : "ذخیره شد.",
    );
  } catch (error) {
    if (!handleUnauthorized(error)) {
      setStatus(editorStatus, error.message, true);
    }
  } finally {
    saveButton.disabled = false;
    if (reloadButton) {
      reloadButton.disabled = false;
    }
  }
}

function applyRawJson() {
  try {
    content = ensureContentShape(JSON.parse(rawJson.value));
    renderForm();
    setStatus(editorStatus, "JSON روی فرم اعمال شد.");
  } catch {
    setStatus(editorStatus, "JSON معتبر نیست.", true);
  }
}

contentForm?.addEventListener("input", (event) => {
  const target = event.target instanceof HTMLElement ? event.target : null;
  const key = target?.dataset.fieldKey;

  if (!key) {
    return;
  }

  getLanguageContent()[key] = target.value;
  syncRawJson();
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.editorLang;
    if (!languages.includes(language)) {
      return;
    }
    activeLanguage = language;
    renderForm();
  });
});

// Enter inside a single-line field must not submit/reload and lose edits.
contentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
});

requestCodeButton?.addEventListener("click", requestLoginCode);
authForm?.addEventListener("submit", verifyLogin);
saveButton?.addEventListener("click", saveContent);
reloadButton?.addEventListener("click", loadContent);
applyRawButton?.addEventListener("click", applyRawJson);
logoutButton?.addEventListener("click", logout);

async function bootDashboard() {
  if (!apiBase) {
    setupPanel.hidden = false;
    authPanel.hidden = true;
    saveButton.disabled = true;
    if (logoutButton) {
      logoutButton.hidden = true;
    }
    await loadContent();
    return;
  }

  setupPanel.hidden = true;

  if (sessionToken) {
    authPanel.hidden = true;
    await loadContent();
  }
}

bootDashboard();
