#!/usr/bin/env node
// Monthly KPI report: first-party Worker aggregates + manually exported
// Search Console totals. Missing data is reported as unavailable, never 0.
//
// Usage:
//   METRICS_REPORT_TOKEN=... node scripts/metrics-report.mjs \
//     --month 2026-12 --api-base https://api.alisodeyfi.ir \
//     --search-console search-console.json
// Search Console JSON: {"clicks":0,"impressions":0,"ctr":0.0,"position":0}
// or CSV with a header row containing Clicks,Impressions,CTR,Position.
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function parseSearchConsole(text) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("{")) {
    const data = JSON.parse(trimmed);
    return normalizeSearchConsole(data);
  }
  const [headerLine, ...rows] = trimmed.split(/\r?\n/).filter(Boolean);
  const headers = headerLine.split(",").map((item) => item.trim().toLowerCase());
  const totals = { clicks: 0, impressions: 0, weightedPosition: 0 };
  for (const row of rows) {
    const cells = row.split(",");
    const value = (name) => Number(String(cells[headers.indexOf(name)] ?? "")
      .replace(/[%"]/g, "")) || 0;
    const impressions = value("impressions");
    totals.clicks += value("clicks");
    totals.impressions += impressions;
    totals.weightedPosition += value("position") * impressions;
  }
  return normalizeSearchConsole({
    clicks: totals.clicks,
    impressions: totals.impressions,
    ctr: totals.impressions ? totals.clicks / totals.impressions : null,
    position: totals.impressions ? totals.weightedPosition / totals.impressions : null,
  });
}

function normalizeSearchConsole(data) {
  const numberOrNull = (value) => {
    const number = Number(value);
    return value === null || value === undefined || value === "" || !Number.isFinite(number)
      ? null
      : number;
  };
  return {
    clicks: numberOrNull(data.clicks),
    impressions: numberOrNull(data.impressions),
    ctr: numberOrNull(data.ctr),
    position: numberOrNull(data.position),
  };
}

const unavailable = "داده در دسترس نیست";
const format = (value, digits = 0) => value === null || value === undefined
  ? unavailable
  : Number(value).toLocaleString("fa-IR", { maximumFractionDigits: digits });

export function buildMetricsReport({ month, metrics = null, searchConsole = null }) {
  const ctr = searchConsole?.ctr === null || searchConsole?.ctr === undefined
    ? unavailable
    : `${format(searchConsole.ctr * (searchConsole.ctr <= 1 ? 100 : 1), 2)}٪`;
  return `<div dir="rtl" align="right">

# گزارش شاخص‌های alisodeyfi.ir — ${month}

| شاخص | مقدار |
|---|---:|
| خواننده برگشتی | ${format(metrics?.returningVisitors)} |
| بازدید برگشتی | ${format(metrics?.returningViews)} |
| بازدید کل | ${format(metrics?.views)} |
| بازدیدکننده یکتا | ${format(metrics?.uniqueVisitors)} |
| مشترک خبرنامه (کل) | ${format(metrics?.newsletterSubscribers)} |
| مشترک تازه این ماه | ${format(metrics?.newsletterNewThisMonth)} |
| کلیک گوگل | ${format(searchConsole?.clicks)} |
| نمایش گوگل | ${format(searchConsole?.impressions)} |
| نرخ کلیک گوگل | ${ctr} |
| میانگین رتبه گوگل | ${format(searchConsole?.position, 1)} |

</div>
`;
}

function argument(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : "";
}

async function main() {
  const month = argument("--month") || new Date().toISOString().slice(0, 7);
  const apiBase = argument("--api-base").replace(/\/+$/, "");
  const searchConsolePath = argument("--search-console");
  let metrics = null;
  if (apiBase) {
    const token = process.env.METRICS_REPORT_TOKEN ?? "";
    if (!token) throw new Error("METRICS_REPORT_TOKEN is required with --api-base");
    const response = await fetch(`${apiBase}/metrics/report?month=${month}`, {
      headers: { "X-Report-Token": token },
    });
    if (!response.ok) throw new Error(`metrics endpoint returned ${response.status}`);
    metrics = await response.json();
  }
  const searchConsole = searchConsolePath
    ? parseSearchConsole(await readFile(searchConsolePath, "utf8"))
    : null;
  process.stdout.write(buildMetricsReport({ month, metrics, searchConsole }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
