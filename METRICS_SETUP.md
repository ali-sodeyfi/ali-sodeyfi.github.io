<div dir="rtl" align="right">

# راه‌اندازی سنجش و خبرنامه alisodeyfi.ir

کد آماده است، اما تا وقتی Worker روی حساب Cloudflare علی deploy و نشانی آن در
`site-config.js` ثبت نشود، هیچ داده آماری ارسال و هیچ ایمیلی ذخیره نمی‌شود.

## چه چیزی ساخته شده است

- `site-config.js`: تنظیم عمومی `apiBase`، `analyticsEndpoint` و
  `ga4MeasurementId`؛ هر سه در حالت فعلی خالی‌اند و هیچ شناسه جعلی وجود ندارد.
- `js/site-tools.js`: روی صفحه اصلی، مقاله‌ها، موضوع‌ها، پروفایل نویسندگان،
  صفحه اعتبار تصاویر، 404 و آفلاین بارگذاری می‌شود. فقط وقتی endpoint تنظیم
  شده باشد بازدید، مسیر صفحه، دامنه ارجاع‌دهنده، زبان و برگشتی بودن را با
  شناسه تصادفی ناشناس محلی می‌فرستد. IP، User-Agent و اثر انگشت جمع نمی‌شود و
  سیگنال Do Not Track / Global Privacy Control محترم شمرده می‌شود.
- اگر `ga4MeasurementId` معتبر در config گذاشته شود، gtag با `anonymize_ip`
  فعال می‌شود؛ در غیر این صورت هیچ درخواست Google Analytics ارسال نمی‌شود.
- Worker موجود سه endpoint تازه دارد:
  - `POST /analytics/event`
  - `POST /newsletter/subscribe`
  - `GET /metrics/report?month=YYYY-MM`
- ذخیره‌سازی در همان KV موجود `ADMIN_AUTH` و با پیشوندهای جدا انجام می‌شود؛
  آمار به‌صورت تجمیع روزانه و هش HMAC شناسه ناشناس است. ایمیل خبرنامه برای
  ارسال آینده در KV ذخیره می‌شود و در گزارش تجمیعی برگردانده نمی‌شود.
- endpointهای عمومی فقط Origin دقیق `https://alisodeyfi.ir` را می‌پذیرند،
  ورودی اعتبارسنجی می‌شود و rate limit دارند. گزارش فقط با نشست مدیر یا
  هدر `X-Report-Token` برابر secret به نام `REPORT_TOKEN` باز می‌شود.
- فرم خبرنامه تا تنظیم `apiBase` غیرفعال و شفاف می‌ماند؛ پس از تنظیم، به
  `/newsletter/subscribe` وصل می‌شود. RSS همچنان فعال است.

## قدم‌هایی که فقط با حساب علی ممکن است

1. ورود به Cloudflare و ساخت/انتخاب KV namespace برای binding `ADMIN_AUTH`.
2. کپی `worker/wrangler.example.toml` به `worker/wrangler.toml` و جایگزینی
   شناسه KV. این فایل محلی و شامل شناسه حساب است؛ commit نشود.
3. ثبت secretها با Wrangler؛ مقدارها هرگز در repo یا چت گذاشته نشوند:

```powershell
wrangler secret put OWNER_PHONE
wrangler secret put SESSION_SECRET
wrangler secret put GITHUB_TOKEN
wrangler secret put KAVENEGAR_API_KEY
wrangler secret put REPORT_TOKEN
```

`REPORT_TOKEN` یک رشته تصادفی بلند و جدا از بقیه secretها باشد.

4. deploy از پوشه `worker`:

```powershell
wrangler deploy
```

5. نشانی HTTPS Worker، مثلاً `https://api.alisodeyfi.ir` یا نشانی
   `workers.dev`، در `site-config.js` به‌عنوان `apiBase` ثبت و commit شود.
   همین یک تغییر، آمار first-party و فرم خبرنامه را فعال می‌کند. اگر endpoint
   آمار جدا لازم است، `analyticsEndpoint` کامل ثبت شود.
6. در صورت انتخاب GA4، ساخت property در حساب Google علی و ثبت Measurement ID
   واقعی در `ga4MeasurementId`. بدون آن، آمار first-party به‌تنهایی کار می‌کند.
7. تأیید مالکیت دامنه در Google Search Console با حساب Google علی، ثبت
   `https://alisodeyfi.ir/sitemap.xml` و خروجی گرفتن از Performance برای
   گزارش ماهانه. این قدم از داخل کد یا بدون حساب علی ممکن نیست.

## گزارش ماهانه

```powershell
$env:METRICS_REPORT_TOKEN = "<REPORT_TOKEN>"
node scripts/metrics-report.mjs --month 2026-12 `
  --api-base https://api.alisodeyfi.ir `
  --search-console search-console.json
```

فایل دستی سرچ کنسول می‌تواند JSON با کلیدهای `clicks`، `impressions`، `ctr`
و `position` یا CSV خروجی Performance باشد. اگر داده‌ای نباشد، گزارش
«داده در دسترس نیست» می‌نویسد و آن را صفر فرض نمی‌کند.

## بررسی پس از فعال‌سازی

- صفحه اصلی و یک مقاله باز شوند و در گزارش همان ماه بازدید دیده شود.
- یک ایمیل آزمایشی عضو شود؛ عضویت تکراری شمارنده را دوباره زیاد نکند.
- درخواست با Origin دیگر رد شود.
- گزارش بدون token یا نشست مدیر باز نشود.
- تا پیش از فعال‌سازی، در Network مرورگر هیچ درخواست آماری یا خبرنامه‌ای
  به مقصد نامشخص دیده نشود.

</div>
