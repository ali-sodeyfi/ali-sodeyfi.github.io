/* ------------------------------------------------------------------
   4. Publishing plan (content overrides) loading and normalization
   ------------------------------------------------------------------ */
function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function mergeDeep(target, source) {
  if (!isPlainObject(target) || !isPlainObject(source)) {
    return target;
  }

  Object.entries(source).forEach(([key, value]) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      return;
    }

    if (isPlainObject(value) && isPlainObject(target[key])) {
      mergeDeep(target[key], value);
      return;
    }

    target[key] = value;
  });

  return target;
}

function normalizePublishingPlan(value) {
  if (!isPlainObject(value)) {
    return null;
  }

  const queue = Array.isArray(value.queue)
    ? value.queue
        .filter(
          (item) =>
            isPlainObject(item) &&
            item.publishAt &&
            !Number.isNaN(Date.parse(item.publishAt)),
        )
        .map((item) => ({
          ...item,
          id: String(item.id ?? `${item.channel ?? "item"}-${item.publishAt}`),
          channel: String(item.channel ?? "site"),
          target: String(item.target ?? "site"),
          status: String(item.status ?? "scheduled"),
          articleSlug: item.articleSlug ? String(item.articleSlug) : "",
          publishAt: String(item.publishAt),
          title: isPlainObject(item.title)
            ? {
                fa: String(item.title.fa ?? ""),
                en: String(item.title.en ?? ""),
                ar: String(item.title.ar ?? ""),
              }
            : item.title,
          body: isPlainObject(item.body)
            ? {
                fa: String(item.body.fa ?? ""),
                en: String(item.body.en ?? ""),
                ar: String(item.body.ar ?? ""),
              }
            : item.body,
        }))
    : [];

  return {
    timezone: typeof value.timezone === "string" ? value.timezone : "Asia/Tehran",
    queue,
  };
}

async function loadContentOverrides() {
  try {
    const response = await fetch(`${contentOverrideUrl}?v=${Date.now()}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return;
    }

    const overrides = await response.json();

    if (isPlainObject(overrides?.translations)) {
      mergeDeep(translations, overrides.translations);
    }

    publishingPlan = normalizePublishingPlan(overrides?.publishing);
  } catch {
    // The public site keeps its bundled copy if the editable content file is unavailable.
  }
}
