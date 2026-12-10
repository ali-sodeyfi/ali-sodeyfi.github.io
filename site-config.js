// Public site tooling configuration. Leave values empty until the real
// Worker is deployed; empty values mean no analytics request is sent and
// the newsletter form stays disabled. Never put secrets in this file.
window.SITE_CONFIG = {
  // Deployed Worker origin, for example "https://api.alisodeyfi.ir".
  // Setting this enables the newsletter form and, unless analyticsEndpoint
  // is set separately, first-party analytics at `${apiBase}/analytics/event`.
  apiBase: "https://ali-sodeyfi-site-admin.ali-sodeyfi.workers.dev",
  // Optional explicit first-party analytics endpoint. Overrides apiBase.
  analyticsEndpoint: "",
  // Optional GA4 Measurement ID from Ali's Google account.
  ga4MeasurementId: "G-N3RPCS3SR4",
};
