// Author profiles: one trilingual page per catalog author/source name.
// Real portraits come only from author-photos.mjs (clear licence, local
// copy, documented credit); everyone else keeps an initials avatar — no
// fabricated faces. Profiles with no published article yet are
// generated (so article bylines always resolve) but stay noindex and out
// of the sitemap until their first article is due.
import { siteUrl, stylesheetVersion } from "./config.mjs";
import { authorPhotos } from "./author-photos.mjs";
import {
  escapeHtml,
  escapeJsonLd,
  getArticleUrl,
  getDirection,
  getFeedUrl,
  getHomepagePath,
  getHomepageUrl,
  getOgLocale,
  isFutureScheduled,
  pwaHeadLinks,
  serviceWorkerRegistration,
  siteToolsScripts,
} from "./helpers.mjs";

const organizations = new Set([
  "First Round Review",
  "Y Combinator",
  "Y Combinator Startup Library",
  "a16z",
  "Andreessen Horowitz",
  "Harvard Business Review",
  "McKinsey & Company",
  "Bain & Company",
  "Boston Consulting Group",
]);

// Short, verifiable bios for frequent / currently published authors.
// Everyone else gets the factual template in getAuthorBio(), which only
// describes what this site collects from them — no invented credentials.
const bios = {
  "Paul Graham": {
    fa: "پل گراهام برنامه‌نویس، نویسنده و هم‌بنیان‌گذار Y Combinator است؛ یادداشت‌هایش درباره استارتاپ و ساخت شرکت از منابع اصلی این مجموعه‌اند.",
    en: "Paul Graham is a programmer, writer and co-founder of Y Combinator; his essays on startups and company building are a core source for this collection.",
    ar: "بول غراهام مبرمج وكاتب وشريك مؤسس في Y Combinator؛ ومقالاته عن الشركات الناشئة وبناء الشركات مصدر أساسي في هذه المجموعة.",
  },
  "Steve Blank": {
    fa: "استیو بلنک کارآفرین و مدرس کارآفرینی است که با چارچوب توسعه مشتری و جنبش استارتاپ ناب شناخته می‌شود.",
    en: "Steve Blank is an entrepreneur and entrepreneurship educator known for the customer development framework and the lean startup movement.",
    ar: "ستيف بلانك رائد أعمال ومدرّس لريادة الأعمال، معروف بإطار تطوير العملاء وحركة الشركة الناشئة الرشيقة.",
  },
  "Sam Altman": {
    fa: "سم آلتمن کارآفرین و سرمایه‌گذار است و سابقه مدیریت Y Combinator و OpenAI را دارد؛ نوشته‌هایش درباره ساخت استارتاپ در این مجموعه آمده است.",
    en: "Sam Altman is an entrepreneur and investor who has led Y Combinator and OpenAI; his writing on building startups is collected here.",
    ar: "سام ألتمان رائد أعمال ومستثمر قاد Y Combinator وOpenAI؛ وكتاباته عن بناء الشركات الناشئة مجموعة هنا.",
  },
  "Andrew Chen": {
    fa: "اندرو چن سرمایه‌گذار و نویسنده حوزه رشد محصول است و درباره رشد، بازارگاه و اثر شبکه‌ای می‌نویسد.",
    en: "Andrew Chen is an investor and writer on product growth, marketplaces and network effects.",
    ar: "أندرو تشين مستثمر وكاتب في نمو المنتجات والأسواق وتأثيرات الشبكة.",
  },
  "Ben Horowitz": {
    fa: "بن هوروویتز کارآفرین و هم‌بنیان‌گذار Andreessen Horowitz است و درباره مدیریت و دشواری‌های اداره شرکت می‌نویسد.",
    en: "Ben Horowitz is an entrepreneur and co-founder of Andreessen Horowitz who writes about management and the hard parts of running a company.",
    ar: "بن هورويتز رائد أعمال وشريك مؤسس في Andreessen Horowitz يكتب عن الإدارة وصعوبات قيادة الشركات.",
  },
  "First Round Review": {
    fa: "First Round Review نشریه شرکت سرمایه‌گذاری First Round است و تجربه عملی بنیان‌گذاران و مدیران محصول را منتشر می‌کند.",
    en: "First Round Review is the publication of venture firm First Round, sharing practical experience from founders and product leaders.",
    ar: "First Round Review هي منشور شركة الاستثمار First Round وتنقل خبرات عملية من المؤسسين وقادة المنتجات.",
  },
  "Y Combinator": {
    fa: "Y Combinator شتاب‌دهنده و سرمایه‌گذار استارتاپی است؛ راهنماها و کتابخانه آموزشی آن از منابع این مجموعه‌اند.",
    en: "Y Combinator is a startup accelerator and investor; its guides and Startup Library are sources for this collection.",
    ar: "Y Combinator مسرّعة ومستثمرة في الشركات الناشئة؛ وأدلتها ومكتبتها التعليمية من مصادر هذه المجموعة.",
  },
  "Gustaf Alstromer": {
    fa: "گوستاف آلسترومر از مدیران Y Combinator است و درباره رشد و سنجش تناسب محصول و بازار می‌نویسد.",
    en: "Gustaf Alstromer is a Y Combinator partner who writes about growth and measuring product-market fit.",
    ar: "غوستاف ألسترومر شريك في Y Combinator يكتب عن النمو وقياس ملاءمة المنتج للسوق.",
  },
  "Michael Seibel": {
    fa: "مایکل سیبل کارآفرین و از مدیران Y Combinator است و درباره ساخت محصول و شروع استارتاپ آموزش می‌دهد.",
    en: "Michael Seibel is an entrepreneur and Y Combinator partner who teaches product building and starting startups.",
    ar: "مايكل سايبل رائد أعمال وشريك في Y Combinator يعلّم بناء المنتجات وبدء الشركات الناشئة.",
  },
  "Kevin Kelly": {
    fa: "کوین کلی نویسنده و هم‌بنیان‌گذار مجله Wired است و درباره فناوری و آینده می‌نویسد.",
    en: "Kevin Kelly is a writer and co-founder of Wired magazine who writes about technology and the future.",
    ar: "كيفن كيلي كاتب وشريك مؤسس في مجلة Wired يكتب عن التقنية والمستقبل.",
  },
  "Marc Andreessen": {
    fa: "مارک اندریسن کارآفرین و هم‌بنیان‌گذار Andreessen Horowitz است و درباره فناوری و ساخت شرکت می‌نویسد.",
    en: "Marc Andreessen is an entrepreneur and co-founder of Andreessen Horowitz who writes about technology and company building.",
    ar: "مارك أندريسن رائد أعمال وشريك مؤسس في Andreessen Horowitz يكتب عن التقنية وبناء الشركات.",
  },
  "Reid Hoffman and Chris Yeh": {
    fa: "رید هافمن هم‌بنیان‌گذار LinkedIn و کریس یه نویسنده و کارآفرین است؛ کتاب مشترک آن‌ها درباره مقیاس‌پذیری سریع شرکت‌هاست.",
    en: "Reid Hoffman co-founded LinkedIn and Chris Yeh is a writer and entrepreneur; their joint book is about scaling companies fast.",
    ar: "ريد هوفمان شريك مؤسس في LinkedIn وكريس يه كاتب ورائد أعمال؛ وكتابهما المشترك عن توسيع الشركات بسرعة.",
  },
  "Chip Heath and Dan Heath": {
    fa: "چیپ و دن هیث نویسندگان کتاب‌هایی درباره تصمیم‌گیری، تغییر و ماندگاری ایده‌ها هستند.",
    en: "Chip and Dan Heath write books about decision-making, change and making ideas stick.",
    ar: "تشيب ودان هيث يكتبان كتباً عن اتخاذ القرار والتغيير وجعل الأفكار راسخة.",
  },
  "Cal Newport": {
    fa: "کال نیوپورت نویسنده و استاد علوم کامپیوتر است و درباره تمرکز، کار عمیق و بهره‌وری می‌نویسد.",
    en: "Cal Newport is a writer and computer science professor who writes about focus, deep work and productivity.",
    ar: "كال نيوبورت كاتب وأستاذ علوم حاسوب يكتب عن التركيز والعمل العميق والإنتاجية.",
  },
  "Seth Godin": {
    fa: "ست گادین نویسنده و بازاریاب است و درباره بازاریابی، رهبری و ساخت مخاطب می‌نویسد.",
    en: "Seth Godin is a writer and marketer who writes about marketing, leadership and building an audience.",
    ar: "سيث غودين كاتب ومسوّق يكتب عن التسويق والقيادة وبناء الجمهور.",
  },
  "Nassim Nicholas Taleb": {
    fa: "نسیم نیکلاس طالب نویسنده و پژوهشگر ریسک و عدم قطعیت است.",
    en: "Nassim Nicholas Taleb is a writer and researcher of risk and uncertainty.",
    ar: "نسيم نيكولاس طالب كاتب وباحث في المخاطر وعدم اليقين.",
  },
  "Malcolm Gladwell": {
    fa: "مالکوم گلدول نویسنده و روزنامه‌نگار است و درباره رفتار انسانی و پدیده‌های اجتماعی می‌نویسد.",
    en: "Malcolm Gladwell is a writer and journalist who writes about human behaviour and social phenomena.",
    ar: "مالكوم غلادويل كاتب وصحفي يكتب عن السلوك البشري والظواهر الاجتماعية.",
  },
  "Walter Isaacson": {
    fa: "والتر آیزاکسون نویسنده و زندگی‌نامه‌نویس چهره‌های علم و فناوری است.",
    en: "Walter Isaacson is a writer and biographer of figures in science and technology.",
    ar: "والتر إيزاكسون كاتب وكاتب سير لشخصيات في العلم والتقنية.",
  },
  "Michael Lewis": {
    fa: "مایکل لوئیس نویسنده و روزنامه‌نگار است و درباره بازارها، ورزش و نهادها روایت می‌نویسد.",
    en: "Michael Lewis is a writer and journalist who narrates markets, sport and institutions.",
    ar: "مايكل لويس كاتب وصحفي يروي قصص الأسواق والرياضة والمؤسسات.",
  },
  "Simon Sinek": {
    fa: "سایمون سینک نویسنده حوزه رهبری و فرهنگ سازمانی است.",
    en: "Simon Sinek writes about leadership and organisational culture.",
    ar: "سايمون سينك يكتب عن القيادة وثقافة المنظمات.",
  },
  "Adam Grant": {
    fa: "آدام گرانت روان‌شناس سازمانی و نویسنده حوزه کار و انگیزه است.",
    en: "Adam Grant is an organisational psychologist and writer on work and motivation.",
    ar: "آدم غرانت عالم نفس تنظيمي وكاتب عن العمل والدافعية.",
  },
  "Yuval Noah Harari": {
    fa: "یووال نوح هراری تاریخ‌دان و نویسنده کتاب‌هایی درباره تاریخ و آینده انسان است.",
    en: "Yuval Noah Harari is a historian and author of books on human history and its future.",
    ar: "يوفال نوح هراري مؤرخ ومؤلف كتب عن تاريخ الإنسان ومستقبله.",
  },
  "Eric Ries": {
    fa: "اریک ریس کارآفرین و نویسنده «استارتاپ ناب» است.",
    en: "Eric Ries is an entrepreneur and the author of The Lean Startup.",
    ar: "إريك ريس رائد أعمال ومؤلف كتاب الشركة الناشئة الرشيقة.",
  },
  "Peter F. Drucker": {
    fa: "پیتر دراکر از بنیان‌گذاران مدیریت نوین و نویسنده آثار کلاسیک مدیریت است.",
    en: "Peter F. Drucker was a founder of modern management and author of classic management works.",
    ar: "بيتر دراكر من مؤسسي الإدارة الحديثة ومؤلف أعمال كلاسيكية فيها.",
  },
  "Lenny Rachitsky": {
    fa: "لنی راچیتسکی نویسنده حوزه محصول و رشد است و خبرنامه و پادکست شناخته‌شده‌ای در این زمینه دارد.",
    en: "Lenny Rachitsky writes about product and growth and runs a well-known newsletter and podcast in the field.",
    ar: "ليني راتشيتسكي يكتب عن المنتج والنمو ويدير نشرة وبودكاست معروفين في المجال.",
  },
};

export function getAuthorSlug(name) {
  return String(name)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "author";
}

export function getAuthorUrl(name, language) {
  return `${siteUrl}/authors/${getAuthorSlug(name)}/${language}/`;
}

export function getAuthorPath(name, language) {
  return `/authors/${getAuthorSlug(name)}/${language}/`;
}

export function getAuthorInitials(name) {
  const words = String(name)
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter((word) => word && !/^(and|the|of)$/i.test(word));
  if (!words.length) return "A";
  const first = words[0][0];
  const last = words.length > 1 ? words.at(-1)[0] : "";
  return `${first}${last}`.toUpperCase();
}

export function getAuthorPhoto(name) {
  return authorPhotos[name] ?? null;
}

export function renderAuthorAvatar(name, language, large = false) {
  const photo = getAuthorPhoto(name);
  const cls = large ? "author-avatar author-avatar-large" : "author-avatar";
  if (!photo) {
    return `<span class="${cls}" aria-hidden="true">${escapeHtml(getAuthorInitials(name))}</span>`;
  }
  const alt = { fa: `عکس ${name}`, en: `Photo of ${name}`, ar: `صورة ${name}` }[language];
  return `<img class="${cls} author-photo" src="/assets/authors/${escapeHtml(photo.file)}" alt="${escapeHtml(alt)}" width="${large ? 320 : 88}" height="${large ? 320 : 88}" loading="${large ? "eager" : "lazy"}" decoding="async" />`;
}

export function collectAuthors(data) {
  const bySlug = new Map();
  for (const article of data.articleCatalog) {
    const slug = getAuthorSlug(article.author);
    if (!bySlug.has(slug)) {
      bySlug.set(slug, { name: article.author, slug, articles: [], published: [] });
    }
    const author = bySlug.get(slug);
    author.articles.push(article);
    if (!isFutureScheduled(data, article)) author.published.push(article);
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function getAuthorBio(data, author, language) {
  const known = bios[author.name]?.[language];
  if (known) return known;
  const labels = [...new Set(author.articles.map((article) =>
    data.articleCategories.find((category) => category.id === article.category)?.label[language]
    ?? article.category))].slice(0, 3);
  const topics = labels.join(language === "en" ? ", " : "، ");
  if (language === "fa") {
    return `آثار ${author.name} در این مجموعه با تمرکز بر ${topics} گردآوری شده است؛ در این صفحه خلاصه‌ها و برداشت‌های منتشرشده از نوشته‌های او در سایت علی سدیفی را می‌بینید.`;
  }
  if (language === "ar") {
    return `جُمعت أعمال ${author.name} في هذه المجموعة مع التركيز على ${topics}؛ وفي هذه الصفحة تجد الملخصات والملاحظات المنشورة من كتاباته في موقع علي صديفي.`;
  }
  return `Works by ${author.name} are collected here with a focus on ${topics}; this page lists the summaries and notes from their writing published on Ali Sodeyfi's site.`;
}

export function getImageCreditsPath(language) {
  return `/image-credits/${language}/`;
}

export function getImageCreditsUrl(language) {
  return `${siteUrl}${getImageCreditsPath(language)}`;
}

export const imageCreditsLabels = {
  fa: { title: "اعتبار تصاویر", intro: "منبع و مجوز عکس‌های نویسندگان سایت در این صفحه آمده است." },
  en: { title: "Image credits", intro: "Sources and licences for author portraits used on this site." },
  ar: { title: "اعتمادات الصور", intro: "مصادر وتراخيص صور الكتّاب المستخدمة في هذا الموقع." },
};

export function getImageCreditsPageHtml(language) {
  const label = imageCreditsLabels[language];
  const canonicalUrl = getImageCreditsUrl(language);
  const title = `${label.title} | ${{ fa: "علی سدیفی", en: "Ali Sodeyfi", ar: "علي صديفي" }[language]}`;
  const alternates = ["fa", "en", "ar", "x-default"]
    .map((l) => `    <link rel="alternate" hreflang="${l}" href="${getImageCreditsUrl(l === "x-default" ? "fa" : l)}" />`)
    .join("\n");
  const items = Object.entries(authorPhotos)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, photo]) => `          <li><strong dir="ltr">${escapeHtml(name)}</strong> — <a href="${escapeHtml(photo.source)}" target="_blank" rel="noreferrer">${escapeHtml(photo.credit)}</a> · ${escapeHtml(photo.licence)}</li>`)
    .join("\n");
  return `<!doctype html>
<html lang="${language}" dir="${getDirection(language)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="color-scheme" content="light" />
    <meta name="description" content="${escapeHtml(label.intro)}" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${canonicalUrl}" />
${alternates}
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${pwaHeadLinks}
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <link rel="stylesheet" href="/article-page.css?v=${stylesheetVersion}" />
    <script type="application/ld+json">${escapeJsonLd({ "@context": "https://schema.org", "@type": "WebPage", name: title, description: label.intro, url: canonicalUrl, inLanguage: language, isPartOf: { "@type": "WebSite", name: "Ali Sodeyfi", url: `${siteUrl}/` } })}</script>
  </head>
  <body class="article-page author-page">
    <header class="article-page-header">
      <a class="article-page-brand" href="${getHomepagePath(language)}" aria-label="Ali Sodeyfi">
        <span class="article-page-brand-mark">AS</span>
        <span><strong>Ali Sodeyfi</strong></span>
      </a>
      <nav class="article-page-languages" aria-label="${{ fa: "زبان", en: "Language", ar: "اللغة" }[language]}">
        <a href="${getImageCreditsPath("fa")}" lang="fa" hreflang="fa">FA</a>
        <a href="${getImageCreditsPath("en")}" lang="en" hreflang="en">EN</a>
        <a href="${getImageCreditsPath("ar")}" lang="ar" hreflang="ar">AR</a>
      </nav>
    </header>
    <main class="article-page-main">
      <article class="article-page-card author-profile">
        <h1>${escapeHtml(label.title)}</h1>
        <p>${escapeHtml(label.intro)}</p>
        <ul class="image-credits-list">
${items}
        </ul>
      </article>
    </main>
    <footer class="article-page-footer">
      <a href="${getHomepagePath(language)}#articles">Ali Sodeyfi</a>
    </footer>
    ${serviceWorkerRegistration}
    ${siteToolsScripts}
  </body>
</html>
`;
}

const labels = {
  fa: {
    articles: "مقاله‌های این نویسنده در سایت",
    topics: "موضوع‌ها",
    empty: "هنوز مقاله منتشرشده‌ای از این نویسنده در سایت نیست.",
    count: (n) => `${n.toLocaleString("fa-IR")} مقاله منتشرشده`,
    home: "بازگشت به همه مقاله‌ها",
    profileOf: (name) => `پروفایل ${name}`,
  },
  en: {
    articles: "Articles by this author on the site",
    topics: "Topics",
    empty: "No published articles by this author on the site yet.",
    count: (n) => `${n} published article${n === 1 ? "" : "s"}`,
    home: "Back to all articles",
    profileOf: (name) => `${name} profile`,
  },
  ar: {
    articles: "مقالات هذا الكاتب في الموقع",
    topics: "الموضوعات",
    empty: "لا توجد بعد مقالات منشورة لهذا الكاتب في الموقع.",
    count: (n) => `${n.toLocaleString("ar-EG")} مقال منشور`,
    home: "العودة إلى كل المقالات",
    profileOf: (name) => `ملف ${name}`,
  },
};

function truncate(value, limit = 165) {
  const text = String(value).trim();
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  const boundary = Math.max(cut.lastIndexOf(" "), cut.lastIndexOf("،"), cut.lastIndexOf(","));
  return `${(boundary > limit * 0.6 ? cut.slice(0, boundary) : cut).trim()}…`;
}

export function getAuthorPageHtml(data, author, language) {
  const label = labels[language];
  const bio = getAuthorBio(data, author, language);
  const canonicalUrl = getAuthorUrl(author.name, language);
  const title = `${author.name} | ${{ fa: "علی سدیفی", en: "Ali Sodeyfi", ar: "علي صديفي" }[language]}`;
  const description = truncate(
    language === "en"
      ? `${author.name} on Ali Sodeyfi's site: ${bio}`
      : language === "ar"
        ? `${author.name} في موقع علي صديفي: ${bio}`
        : `${author.name} در سایت علی سدیفی: ${bio}`,
  );
  const indexable = author.published.length > 0;
  const photo = getAuthorPhoto(author.name);
  const photoUrl = photo ? `${siteUrl}/assets/authors/${photo.file}` : `${siteUrl}/assets/og-cover.jpg`;
  const topicLabels = [...new Set(author.published.map((article) =>
    data.articleCategories.find((category) => category.id === article.category)?.label[language]
    ?? article.category))];
  const entityType = organizations.has(author.name) ? "Organization" : "Person";
  const alternates = ["fa", "en", "ar", "x-default"]
    .map((l) => `    <link rel="alternate" hreflang="${l}" href="${getAuthorUrl(author.name, l === "x-default" ? "fa" : l)}" />`)
    .join("\n");
  const items = author.published.map((article) => {
    const url = getArticleUrl(data.getArticleSlug(article), language);
    return `          <li>
            <a href="${escapeHtml(url)}">${escapeHtml(article.seoTitle?.[language] ?? article.title)}</a>
            <p>${escapeHtml(article.summary?.[language] ?? "")}</p>
            <small>${escapeHtml(article.source)} · ${escapeHtml(article.year)}</small>
          </li>`;
  }).join("\n");
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: language,
      mainEntity: {
        "@type": entityType,
        name: author.name,
        description: bio,
        url: canonicalUrl,
        ...(photo ? { image: photoUrl } : {}),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": entityType,
      name: author.name,
      description: bio,
      url: canonicalUrl,
      ...(photo ? { image: photoUrl } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Ali Sodeyfi",
      url: `${siteUrl}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ali Sodeyfi", item: getHomepageUrl(language) },
        { "@type": "ListItem", position: 2, name: author.name, item: canonicalUrl },
      ],
    },
  ];
  const locale = getOgLocale(language);
  return `<!doctype html>
<html lang="${language}" dir="${getDirection(language)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0e7068" />
    <meta name="color-scheme" content="light" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="${indexable ? "index, follow, max-image-preview:large" : "noindex, nofollow"}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="Ali Sodeyfi" href="${getFeedUrl(language)}" />
${alternates}
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="profile" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Ali Sodeyfi" />
    <meta property="og:image" content="${photoUrl}" />
    <meta property="og:image:width" content="${photo ? 480 : 1200}" />
    <meta property="og:image:height" content="${photo ? 480 : 630}" />
    <meta property="og:image:alt" content="${escapeHtml(author.name)}" />
    <meta property="og:locale" content="${locale}" />
${["fa_IR", "en_US", "ar_EG"].filter((l) => l !== locale).map((l) => `    <meta property="og:locale:alternate" content="${l}" />`).join("\n")}
    <meta name="twitter:card" content="${photo ? "summary" : "summary_large_image"}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${photoUrl}" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${pwaHeadLinks}
    <link rel="stylesheet" href="/styles.css?v=${stylesheetVersion}" />
    <link rel="stylesheet" href="/article-page.css?v=${stylesheetVersion}" />
${structuredData.map((entry) => `    <script type="application/ld+json">${escapeJsonLd(entry)}</script>`).join("\n")}
  </head>
  <body class="article-page author-page">
    <a class="skip-link" href="#top">${{ fa: "رد شدن از ناوبری", en: "Skip to content", ar: "تخطَّ إلى المحتوى" }[language]}</a>
    <header class="article-page-header">
      <a class="article-page-brand" href="${getHomepagePath(language)}" aria-label="Ali Sodeyfi">
        <span class="article-page-brand-mark">AS</span>
        <span>
          <strong>Ali Sodeyfi</strong>
          <small>${{ fa: "یادداشت‌هایی درباره ساختن", en: "Notes on building", ar: "ملاحظات عن البناء" }[language]}</small>
        </span>
      </a>
      <nav class="article-page-languages" aria-label="${{ fa: "زبان", en: "Language", ar: "اللغة" }[language]}">
        <a href="${getAuthorPath(author.name, "fa")}" lang="fa" hreflang="fa" aria-label="فارسی"${language === "fa" ? ' aria-current="page"' : ""}>FA</a>
        <a href="${getAuthorPath(author.name, "en")}" lang="en" hreflang="en" aria-label="English"${language === "en" ? ' aria-current="page"' : ""}>EN</a>
        <a href="${getAuthorPath(author.name, "ar")}" lang="ar" hreflang="ar" aria-label="العربية"${language === "ar" ? ' aria-current="page"' : ""}>AR</a>
      </nav>
    </header>
    <main class="article-page-main" id="top" tabindex="-1">
      <article class="article-page-card author-profile" aria-labelledby="author-profile-name">
        <div class="author-profile-head${photo ? " has-photo" : ""}">
          ${renderAuthorAvatar(author.name, language, true)}
          <div class="author-profile-intro">
            <h1 id="author-profile-name" dir="ltr">${escapeHtml(author.name)}</h1>
            <p class="author-profile-bio">${escapeHtml(bio)}</p>
            <div class="author-profile-stats">
              <span class="author-profile-count">${escapeHtml(label.count(author.published.length))}</span>
              ${topicLabels.length ? `<span class="author-profile-topics" aria-label="${escapeHtml(label.topics)}">${topicLabels.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}</span>` : ""}
            </div>
          </div>
        </div>
        <section class="author-profile-articles" aria-labelledby="author-articles-title">
          <h2 id="author-articles-title">${escapeHtml(label.articles)}</h2>
          ${author.published.length ? `<ul>\n${items}\n          </ul>` : `<p>${escapeHtml(label.empty)}</p>`}
        </section>
        <p class="author-profile-back"><a href="${getHomepagePath(language)}#articles">${escapeHtml(label.home)}</a></p>
      </article>
    </main>
    <footer class="article-page-footer">
      <a href="${getHomepagePath(language)}#articles">Ali Sodeyfi</a>
      <span>${{ fa: "یادداشت‌هایی درباره ساختن", en: "Notes on building", ar: "ملاحظات عن البناء" }[language]}</span>
      <a class="image-credits-link" href="${getImageCreditsPath(language)}">${imageCreditsLabels[language].title}</a>
    </footer>
    ${serviceWorkerRegistration}
    ${siteToolsScripts}
  </body>
</html>
`;
}
