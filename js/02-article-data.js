/* ------------------------------------------------------------------
   2. Article data: categories, lazy catalog/essays, fallback essay
   ------------------------------------------------------------------ */
const articleCategories = [
  { id: "ideas", label: { fa: "ایده و اعتبارسنجی", en: "Ideas & validation", ar: "الأفكار والتحقق" } },
  { id: "product", label: { fa: "محصول و شناخت کاربر", en: "Product & users", ar: "المنتج وفهم المستخدم" } },
  { id: "growth", label: { fa: "رشد و مشتری", en: "Growth & customers", ar: "النمو والعملاء" } },
  { id: "funding", label: { fa: "سرمایه و سهام", en: "Funding & equity", ar: "التمويل والأسهم" } },
  { id: "building", label: { fa: "ساخت شرکت", en: "Company building", ar: "بناء الشركة" } },
  { id: "leadership", label: { fa: "رهبری و تمرکز", en: "Leadership & focus", ar: "القيادة والتركيز" } },
];

// Catalog metadata lives in data/article-catalog.json and is fetched at
// startup; the static archive cards in the HTML remain as the no-JS fallback.
const currentScriptUrl = document.currentScript?.src || liveSiteUrl;
const siteScriptUrl = currentScriptUrl.includes("/js/")
  ? new URL("../", currentScriptUrl)
  : currentScriptUrl;
let articleCatalog = [];
let authorPhotosByName = {};

async function loadArticleCatalog() {
  try {
    const [response, photosResponse] = await Promise.all([
      fetch(new URL("data/article-catalog.json", siteScriptUrl)),
      fetch(new URL("data/author-photos.json", siteScriptUrl)).catch(() => null),
    ]);
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data)) articleCatalog = data;
    if (photosResponse?.ok) {
      const photos = await photosResponse.json();
      if (photos && typeof photos === "object") authorPhotosByName = photos;
    }
  } catch {
    // Static archive cards stay visible if the catalog file is unavailable.
  }
}

const articleEssaysUrl = new URL("data/article-essays.json", siteScriptUrl);
let articleEssays = null;
let articleEssaysPromise = null;
let articleEssaysRenderPending = false;

function loadArticleEssays() {
  if (articleEssays) return Promise.resolve(articleEssays);
  if (!articleEssaysPromise) {
    articleEssaysPromise = fetch(articleEssaysUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`article essays: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        articleEssays = data;
        return data;
      })
      .catch(() => {
        articleEssaysPromise = null;
        return null;
      });
  }
  return articleEssaysPromise;
}

const defaultArticleEssay = {
  fa: {
    paragraphs: [
      "این مقاله از آن دسته متن‌هایی است که برای بنیان‌گذارها ارزش عملی دارد، چون یک مفهوم را از حالت شعار خارج می‌کند و به تصمیم‌های روزمره وصل می‌کند. نکته اصلی این است که ساخت شرکت، مجموعه‌ای از انتخاب‌های کوچک و پیوسته است: انتخاب مسئله، انتخاب کاربر، انتخاب ریتم اجرا و انتخاب معیار.",
      "برای خواندن مؤثر، نباید فقط با متن موافق یا مخالف شد. بهتر است آن را به چند سؤال اجرایی تبدیل کرد: امروز کدام فرضیه باید تست شود؟ کدام رفتار کاربر شاهد واقعی است؟ کدام کار تیمی فقط حس پیشرفت می‌دهد اما نتیجه نمی‌سازد؟",
      "ارزش چنین مقاله‌هایی وقتی بیشتر می‌شود که بعد از خواندن، یک تغییر کوچک در سیستم کاری ایجاد شود. یک مصاحبه بهتر، یک metric دقیق‌تر، یک تصمیم سخت‌تر یا حذف یک کار کم‌اثر می‌تواند خروجی واقعی مطالعه باشد.",
    ],
    takeaways: [
      "بعد از خواندن، یک تصمیم اجرایی مشخص از متن استخراج کن.",
      "مقاله را با وضعیت فعلی شرکت مقایسه کن، نه با فضای ایده‌آل.",
      "یک رفتار قابل مشاهده برای سنجش ایده اصلی پیدا کن.",
    ],
  },
  en: {
    paragraphs: [
      "This article is useful for founders because it turns an abstract idea into operating choices. Company building is a chain of small repeated decisions: choosing the problem, choosing the user, choosing the rhythm of execution, and choosing the metric.",
      "The most useful way to read it is not simply to agree or disagree. Turn it into operating questions: which hypothesis should be tested today? Which user behavior is real evidence? Which team activity feels like progress but does not create an outcome?",
      "The value of reading appears when it changes the system of work. A better interview, a clearer metric, a harder decision, or the removal of low-impact work can become the real output of the article.",
    ],
    takeaways: [
      "Extract one concrete operating decision after reading.",
      "Compare the article with the current company reality, not an ideal version.",
      "Find one observable behavior that would validate the core idea.",
    ],
  },
  ar: {
    paragraphs: [
      "هذا المقال مفيد للمؤسسين لأنه يحول الفكرة المجردة إلى اختيارات تشغيلية. بناء الشركة سلسلة من قرارات صغيرة متكررة: اختيار المشكلة، اختيار المستخدم، اختيار إيقاع التنفيذ، واختيار المقياس.",
      "أفضل طريقة لقراءته ليست الموافقة أو الرفض فقط. حوّله إلى أسئلة تشغيلية: أي فرضية يجب اختبارها اليوم؟ أي سلوك مستخدم يمثل دليلا حقيقيا؟ أي نشاط داخل الفريق يعطي شعورا بالتقدم لكنه لا يصنع نتيجة؟",
      "تظهر قيمة القراءة عندما تغير نظام العمل. مقابلة أفضل، مقياس أوضح، قرار أصعب، أو حذف عمل منخفض الأثر قد يكون الناتج الحقيقي من المقال.",
    ],
    takeaways: [
      "استخرج قرارا تشغيليا واحدا بعد القراءة.",
      "قارن المقال بواقع الشركة الحالي، لا بصورة مثالية.",
      "ابحث عن سلوك قابل للملاحظة يختبر الفكرة الأساسية.",
    ],
  },
};

const articleEssayExpansion = {
  fa: {
    paragraphs: [
      (article) =>
        `برای خواندن ${article.title} بهتر است آن را فقط به‌عنوان یک توصیه عمومی نبینی. ارزش متن وقتی بیشتر می‌شود که با یک مسئله واقعی مقایسه شود: یک تصمیم محصولی، یک گفت‌وگوی سخت با مشتری، یک جلسه مدیریتی یا یک نقطه ابهام در مسیر رشد. در این حالت مقاله از الهام کوتاه به ابزار فکر تبدیل می‌شود.`,
      (article) =>
        `نکته دیگر این است که متن‌های خوب کارآفرینی معمولا نسخه آماده نمی‌دهند؛ زاویه دید می‌دهند. اگر خواننده بعد از خواندن بتواند یک سؤال دقیق‌تر بپرسد، یک فرضیه را تمیزتر بنویسد یا یک رفتار تیمی را اصلاح کند، مقاله کار خودش را کرده است. منبع اصلی ${article.source} برای خواندن دقیق‌تر و دیدن متن کامل نویسنده همچنان بهترین مرجع است.`,
    ],
    takeaways: [
      () => "بعد از خواندن، یک سؤال اجرایی مشخص برای تیم یا پروژه خودت بنویس.",
      () => "یک نشانه واقعی از رفتار کاربر یا بازار پیدا کن که ایده اصلی مقاله را تایید یا رد کند.",
    ],
  },
  en: {
    paragraphs: [
      (article) =>
        `The useful way to read ${article.title} is to connect it to a live decision rather than consume it as general advice. A product choice, a customer conversation, a hiring question, or an operating tension can turn the essay from inspiration into a thinking tool.`,
      (article) =>
        `Good startup essays rarely provide a complete recipe. They offer a sharper lens. If the reader leaves with a better question, a cleaner hypothesis, or a small change in operating rhythm, the essay has done useful work. The original source at ${article.source} remains the best place to read the author's full version.`,
    ],
    takeaways: [
      () => "Write one concrete operating question after reading.",
      () => "Look for a real user or market signal that supports or challenges the essay's idea.",
    ],
  },
  ar: {
    paragraphs: [
      (article) =>
        `الطريقة المفيدة لقراءة ${article.title} هي ربطه بقرار حقيقي، لا استهلاكه كنصيحة عامة. اختيار في المنتج، أو حديث مع عميل، أو سؤال توظيف، أو توتر تشغيلي يمكن أن يحول المقال من إلهام سريع إلى أداة تفكير.`,
      (article) =>
        `المقالات الجيدة عن الشركات الناشئة نادرا ما تقدم وصفة كاملة؛ إنها تمنح زاوية أوضح. إذا خرج القارئ بسؤال أفضل، أو فرضية أنظف، أو تعديل صغير في إيقاع العمل، فقد أدى المقال دوره. يبقى المصدر الأصلي في ${article.source} هو المكان الأفضل لقراءة نسخة الكاتب الكاملة.`,
    ],
    takeaways: [
      () => "اكتب سؤالا تشغيليا واحدا بعد القراءة.",
      () => "ابحث عن إشارة حقيقية من المستخدم أو السوق تؤيد فكرة المقال أو تختبرها.",
    ],
  },
};
