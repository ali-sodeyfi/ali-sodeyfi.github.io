<div dir="rtl" align="right">

# سرور MCP سایت alisodeyfi.ir

سرور MCP فقط‌خواندنی سایت روی کلادفلر Worker جداگانه‌ای به نام
`ali-sodeyfi-mcp` اجرا می‌شود تا ایجنت‌ها بتوانند مقاله‌ها، خلاصه
کتاب‌ها و پروفایل نویسنده‌های منتشرشده را به فارسی، انگلیسی و عربی
جست‌وجو و بخوانند و به صفحه سایت ارجاع بدهند.

- نشانی: `https://ali-sodeyfi-mcp.ali-sodeyfi.workers.dev/mcp`
- انتقال: Streamable HTTP، بدون نشست (stateless)، بدون احراز هویت برای
  خواندن عمومی. هیچ ابزار نوشتن، انتشار یا حذفی وجود ندارد.
- محدودیت نرخ: ۶۰ درخواست در دقیقه برای هر IP.

## ابزارها

- `search_content` — جست‌وجو در مقاله‌ها، کتاب‌ها و نویسنده‌ها؛ حروف
  فارسی/عربی و نیم‌فاصله نرمال می‌شوند.
- `get_article` — متن کامل یک مقاله با اسلاگ.
- `get_book` — خلاصه کامل کتاب و جزئیات صفحه کتاب، اگر موجود باشد.
- `get_author` — پروفایل نویسنده و آثار منتشرشده‌اش.
- `list_topics` — موضوع‌ها با شمارش منتشرشده‌ها.
- `latest_published` — تازه‌ترین منتشرشده‌ها.

همه پاسخ‌ها لینک صفحه سایت را دارند تا ایجنت همان را ارجاع بدهد.

## داده از کجا می‌آید

`scripts/generator/mcp-data.mjs` هنگام هر اجرای
`node scripts/generate-article-pages.mjs` فایل `data/mcp-content.json`
را از همان کاتالوگ سایت می‌سازد؛ فقط مقاله‌های منتشرشده و سررسیدشده
داخلش هستند و مقاله‌های آینده هرگز وارد نمی‌شوند. Worker همان فایل را
از دامنه سایت می‌خواند (کش پنج‌دقیقه‌ای) و هنگام پاسخ هم هر مورد
آینده‌تاریخ را دوباره حذف می‌کند. پس انتشار روزانه خودکار، MCP را هم
تازه می‌کند و قدم اضافه‌ای لازم نیست.

## اتصال یک ایجنت

در کلاینت MCP که Streamable HTTP پشتیبانی می‌کند، فقط نشانی را بده:

```json
{
  "mcpServers": {
    "alisodeyfi": {
      "url": "https://ali-sodeyfi-mcp.ali-sodeyfi.workers.dev/mcp"
    }
  }
}
```

## انتشار دوباره Worker

کد در `worker/mcp.js` است و هیچ secret یا KV لازم ندارد. با Wrangler:

```powershell
wrangler deploy worker/mcp.js --name ali-sodeyfi-mcp --compatibility-date 2026-08-13
```

یا از `worker/wrangler.mcp.example.toml` کپی بگیر. متغیر اختیاری
`MCP_DATA_URL` نشانی فایل داده را عوض می‌کند؛ پیش‌فرض
`https://alisodeyfi.ir/data/mcp-content.json` است.

## کشف توسط ایجنت‌ها و دایرکتوری‌ها

- `https://alisodeyfi.ir/llms.txt` نقشه کوتاه سایت برای مدل‌های
  زبانی است و `https://alisodeyfi.ir/llms-full.txt` نمایه کامل
  منتشرشده‌ها و نویسنده‌ها را دارد. هر دو هنگام تولید صفحات از همان
  داده فقط‌منتشرشده MCP ساخته می‌شوند؛ شمارش‌ها و تازه‌ترین‌ها خودکار
  تازه می‌شوند و مقاله آینده واردشان نمی‌شود.
- مشخصات ثبت در رجیستری رسمی MCP در `server.json` ریشه ریپو است؛ نام
  سرور `ir.alisodeyfi/alisodeyfi-mcp` و انتقالش همان endpoint
  ریموت بالاست.
- اثبات مالکیت دامنه برای رجیستری در
  `.well-known/mcp-registry-auth` منتشر می‌شود و فقط کلید عمومی است.
  کلید خصوصی در ریپو نگه داشته نمی‌شود؛ برای انتشار نسخه بعدی یک
  جفت‌کلید تازه بساز، فایل عمومی را جایگزین و سایت را منتشر کن، بعد
  با `mcp-publisher login http --domain alisodeyfi.ir` و کلید خصوصی
  موقت وارد شو و `mcp-publisher publish` را اجرا کن. نسخه
  `server.json` باید برای هر انتشار یکتا باشد.

تست نگهبان: `node --test scripts/mcp.test.mjs scripts/llms.test.mjs`.

</div>
