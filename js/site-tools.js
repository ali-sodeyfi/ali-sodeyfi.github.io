/* Privacy-first site tools: first-party page-view beacon, optional GA4,
   and the newsletter form. With an empty site-config.js this file sends
   nothing, stores nothing, and leaves the newsletter form disabled. */
(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};
  var apiBase = validHttpsOrigin(config.apiBase);
  var analyticsEndpoint = validHttpsUrl(config.analyticsEndpoint) ||
    (apiBase ? apiBase + "/analytics/event" : "");
  var ga4MeasurementId = /^G-[A-Z0-9]{4,32}$/.test(String(config.ga4MeasurementId || ""))
    ? String(config.ga4MeasurementId)
    : "";

  function validHttpsOrigin(value) {
    try {
      var url = new URL(String(value || ""));
      return url.protocol === "https:" && url.pathname === "/" && !url.search && !url.hash
        ? url.origin
        : "";
    } catch (error) {
      return "";
    }
  }

  function validHttpsUrl(value) {
    try {
      var url = new URL(String(value || ""));
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function privacySignalEnabled() {
    return navigator.doNotTrack === "1" ||
      window.doNotTrack === "1" ||
      navigator.globalPrivacyControl === true;
  }

  function anonymousVisitor() {
    var key = "alisodeyfi-anonymous-visitor";
    try {
      var existing = window.localStorage.getItem(key);
      if (/^[A-Za-z0-9_-]{16,80}$/.test(existing || "")) {
        return { id: existing, returning: true };
      }
      var bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      var id = Array.prototype.map.call(bytes, function (byte) {
        return byte.toString(16).padStart(2, "0");
      }).join("");
      window.localStorage.setItem(key, id);
      return { id: id, returning: false };
    } catch (error) {
      return null;
    }
  }

  function referrerHost() {
    try {
      if (!document.referrer) return "";
      var host = new URL(document.referrer).hostname.toLowerCase();
      return host === window.location.hostname.toLowerCase() ? "" : host.slice(0, 120);
    } catch (error) {
      return "";
    }
  }

  function sendPageView() {
    if (!analyticsEndpoint || privacySignalEnabled()) return;
    var visitor = anonymousVisitor();
    if (!visitor) return;
    var payload = JSON.stringify({
      event: "pageview",
      path: window.location.pathname.slice(0, 240),
      referrerHost: referrerHost(),
      returning: visitor.returning,
      visitorId: visitor.id,
      language: (document.documentElement.lang || "fa").slice(0, 8),
    });
    // text/plain keeps sendBeacon a CORS-simple request; the Worker parses
    // the JSON body itself. No IP address or fingerprint is collected here.
    var sent = false;
    try {
      sent = navigator.sendBeacon(
        analyticsEndpoint,
        new Blob([payload], { type: "text/plain;charset=UTF-8" }),
      );
    } catch (error) {
      sent = false;
    }
    if (!sent && window.fetch) {
      window.fetch(analyticsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: payload,
        keepalive: true,
        credentials: "omit",
      }).catch(function () {});
    }
  }

  function loadGa4() {
    if (!ga4MeasurementId || privacySignalEnabled()) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga4MeasurementId, { anonymize_ip: true });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(ga4MeasurementId);
    document.head.appendChild(script);
  }

  var messages = {
    fa: {
      ready: "عضویت در خبرنامه فعال است؛ ایمیل شما فقط برای خبرنامه ذخیره می‌شود.",
      sending: "در حال ثبت…",
      success: "عضویت شما ثبت شد.",
      error: "ثبت انجام نشد؛ کمی بعد دوباره تلاش کنید یا از RSS استفاده کنید.",
    },
    en: {
      ready: "Newsletter signup is active; your email is stored only for the newsletter.",
      sending: "Subscribing…",
      success: "Your subscription is confirmed.",
      error: "Subscription failed; please retry later or use RSS.",
    },
    ar: {
      ready: "الاشتراك في النشرة فعال؛ يحفظ بريدك للنشرة فقط.",
      sending: "جار الاشتراك…",
      success: "تم تأكيد اشتراكك.",
      error: "تعذر الاشتراك؛ حاول لاحقا أو استخدم RSS.",
    },
  };

  function setupNewsletter() {
    var form = document.querySelector("[data-newsletter-form]");
    if (!form || !apiBase) return;
    var input = form.querySelector('input[name="email"]');
    var button = form.querySelector('button[type="submit"]');
    var honeypot = form.querySelector('input[name="website"]');
    var status = document.getElementById("newsletter-inactive");
    if (!input || !button) return;
    var language = messages[document.documentElement.lang] ? document.documentElement.lang : "fa";
    input.disabled = false;
    button.disabled = false;
    if (status) {
      status.removeAttribute("data-i18n");
      status.setAttribute("role", "status");
      status.textContent = messages[language].ready;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      button.disabled = true;
      if (status) status.textContent = messages[language].sending;
      window.fetch(apiBase + "/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify({
          email: input.value.trim(),
          language: language,
          website: honeypot ? honeypot.value : "",
        }),
      }).then(function (response) {
        if (!response.ok) throw new Error("subscribe failed");
        input.value = "";
        if (status) status.textContent = messages[language].success;
      }).catch(function () {
        if (status) status.textContent = messages[language].error;
      }).finally(function () {
        button.disabled = false;
      });
    });
  }

  sendPageView();
  loadGa4();
  setupNewsletter();
})();
