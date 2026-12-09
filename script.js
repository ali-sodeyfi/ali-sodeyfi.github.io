const email = "Sodeyfi.ali@gmail.com";
const copyEmailButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const languageButtons = document.querySelectorAll("[data-lang]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const dailyArticleContainer = document.querySelector("[data-daily-article]");
const articleListContainer = document.querySelector("[data-article-list]");
const articleFiltersContainer = document.querySelector("[data-article-filters]");
const articleResultsStatus = document.querySelector("[data-article-results]");
const articleSearchInput = document.querySelector("[data-article-search]");
const articleAdvisor = document.querySelector("[data-article-advisor]");
const advisorLog = articleAdvisor?.querySelector("[data-advisor-log]");
const advisorInput = articleAdvisor?.querySelector("[data-advisor-input]");
const advisorError = articleAdvisor?.querySelector("[data-advisor-error]");
const html = document.documentElement;
const liveSiteUrl = "https://alisodeyfi.ir/";
const defaultShareImageUrl = `${liveSiteUrl}assets/ali-sodeyfi.jpg`;
const contentOverrideUrl = `${liveSiteUrl}content-overrides.json`;
let publishingPlan = null;
let selectedArticleIndex = null;
let selectedArticleCategory = "all";
let articleSearchQuery = "";

const translations = {
  fa: {
    documentTitle: "علی سدیفی | یادداشت‌هایی درباره ساخت کسب‌وکار",
    metaDescription:
      "یادداشت‌ها و تجربه‌هایی درباره ساخت کسب‌وکار، محصول و تیم؛ از فهم مسئله و شناخت کاربر تا تصمیم‌های سخت رشد.",
    brandRole: "ساخت کسب‌وکار، محصول، تیم",
    navWork: "تجربه‌ها",
    navThesis: "روش کار",
    navArticles: "مقالات",
    navContact: "تماس",
    eyebrow: "یادداشت‌های ساختن",
    heroTitle: "علی سدیفی",
    heroLead:
      "یادداشت‌ها و تجربه‌هایی از ساخت کسب‌وکار، محصول و تیم؛ از فهم مسئله و شناخت کاربر تا تصمیم‌های سخت رشد.",
    heroThesis:
      "اینجا از تجربه‌های ساختن می‌نویسم: چگونه مسئله را دقیق‌تر تعریف کنیم، با شواهد یاد بگیریم و تصمیم بعدی را به کاری کوچک و قابل سنجش تبدیل کنیم.",
    heroPrimary: "دیدن یادداشت‌ها",
    profileCaptionLabel: "اکنون",
    profileCaption:
      "در حال کار روی رشد پلتفرم، طراحی سازوکارهای قابل اعتماد و تبدیل یادگیری بازار به تصمیم‌های عملیاتی.",
    positioningLabel: "زاویه نگاه",
    positioningTitle:
      "ساختن یعنی از ابهام به تصمیم قابل سنجش رسیدن.",
    positioningBody:
      "در هر پروژه، فاصله‌ای میان فرض تیم، رفتار بازار و تصمیم روز وجود دارد. ارزش کار در کوتاه‌کردن همین فاصله است.",
    briefOneLabel: "مسئله",
    briefOne:
      "مسئله را با رفتار و هزینه‌ای که امروز وجود دارد تعریف کن، نه با راه‌حلی که از قبل دوستش داریم.",
    briefTwoLabel: "یادگیری",
    briefTwo:
      "هر هفته با کاربر واقعی حرف بزن، یک فرضیه را امتحان کن و تصمیم بعدی را بر اساس نتیجه تغییر بده.",
    briefThreeLabel: "سیستم",
    briefThree:
      "چه چیزی را به فرایند بسپاریم و کجا قضاوت انسانی مزیت اصلی است؟",
    trackLabel: "تجربه‌ها",
    trackTitle: "زمینه‌هایی که در آن‌ها ساخته‌ام و یاد گرفته‌ام",
    trackIntro:
      "این‌ها فقط عنوان‌های رزومه نیستند؛ موقعیت‌هایی‌اند که در آن‌ها درباره بازار، محصول، سرمایه و اعتماد یاد گرفته‌ام.",
    workOneYear: "بازارگاه و اکوسیستم",
    workOneTitle: "باسلام",
    workOneDescription:
      "باسلام یک پلتفرم خرید و فروش اجتماعی است که فروشنده‌های کوچک و خریداران را در یک بازارگاه انسانی‌تر به هم وصل می‌کند.",
    workOneBody:
      "در باسلام، رشد فقط به افزودن قابلیت‌های جدید وابسته نبود؛ اعتماد فروشنده و خریدار، هماهنگی بین تیم‌ها و سازوکارهای عملیاتی کوچک، هر روز تجربه پلتفرم را شکل می‌داد.",
    workTwoYear: "سرمایه‌گذاری و همراهی",
    workTwoTitle: "۱۰۰ استارتاپ",
    workTwoDescription:
      "100استارتاپ پلتفرمی برای سرمایه‌گذاری و همراهی با تیم‌های نوپا در مرحله‌های اولیه شکل‌گیری کسب‌وکار بود.",
    workTwoBody:
      "در 100استارتاپ، همراهی با تیم‌های مرحله اول نشان داد سرمایه فقط پول نیست؛ سرعت بازخورد، کیفیت رابطه و دسترسی به تصمیم‌های درست هم بخشی از ارزش واقعی حمایت‌اند.",
    workThreeYear: "آموزش و کار مستقل",
    workThreeTitle: "آکادمی تکانش",
    workThreeDescription:
      "آکادمی تکانش روی آموزش و حرفه‌ای‌تر شدن مسیر کار مستقل و فریلنسری تمرکز داشت.",
    workThreeBody:
      "در تکانش، آموزش وقتی ارزش پیدا می‌کرد که به مسیر شغلی، نمونه‌کار و درآمد واقعی وصل شود؛ نه اینکه فقط به محتوای آموزشی بیشتر تبدیل شود.",
    workFourYear: "اعتماد و فرایند",
    workFourTitle: "همیان",
    workFourDescription:
      "همیان تجربه‌ای در طراحی سازوکارهای مالی و قرض‌الحسنه بود؛ جایی که اعتماد و شفافیت بخش اصلی محصول محسوب می‌شد.",
    workFourBody:
      "در همیان، شفافیت ویژگی جانبی نبود؛ شرط شکل‌گیری اعتماد بود. هر مرحله از فرایند باید برای کاربر قابل فهم و قابل پیگیری می‌ماند.",
    workFiveYear: "آموزش و محصول",
    workFiveTitle: "شتاب‌دهنده EduTech",
    workFiveDescription:
      "شتاب‌دهنده EduTech برای کمک به تیم‌هایی شکل گرفت که می‌خواستند ایده‌های آموزشی را به محصول و کسب‌وکار تبدیل کنند.",
    workFiveBody:
      "در EduTech، فاصله بین ایده آموزشی و کسب‌وکار پایدار وقتی کم می‌شد که نیاز یادگیرنده، مدل درآمد و اجرای روزانه هم‌زمان دیده می‌شد.",
    workSixYear: "تجربه حرفه‌ای",
    workSixTitle: "حیاط",
    workSixDescription:
      "حیاط یک محیط یادگیری و تجربه برای رشد کودک است؛ جایی که طبیعت، بازی، ساختن و یادگیری عملی کنار هم قرار می‌گیرند.",
    workSixBody:
      "کودک در باغچه، گلخانه، باغ حیوانات و کارگاه‌های آشپزی و کار با چوب تجربه می‌کند، چیزی می‌سازد و با دیگران یاد می‌گیرد؛ برنامه‌های والدین هم این تجربه را به خانواده گسترش می‌دهند.",
    workWebsiteLabel: "وب‌سایت",
    workInstagramLabel: "اینستاگرام",
    workSixWebsite: "وب‌سایت رسمی",
    workSixInstagram: "اینستاگرام",
    thesisLabel: "روش کار",
    thesisTitle: "سه اصل برای ساختن در شرایط نامطمئن",
    thesisIntro:
      "این‌ها نسخهٔ قطعی نیستند؛ معیارهایی‌اند برای اینکه تیم در ابهام، تصمیم بهتری بگیرد.",
    focusOneTitle: "از مسئله شروع کن",
    focusOneBody:
      "قبل از ساختن راه‌حل، باید معلوم شود درد واقعی کجاست، چه کسی آن را جدی حس می‌کند و چه رفتاری آن را ثابت می‌کند.",
    focusTwoTitle: "فرایند را برای یادگیری بساز",
    focusTwoBody:
      "هر فرایند باید یک تصمیم را روشن‌تر یا یک خطای تکراری را کم کند؛ اگر فقط لایه اضافه می‌کند، زود است.",
    focusThreeTitle: "زبان مشترک را مکتوب کن",
    focusThreeBody:
      "وقتی تیم درباره کاربر، هدف و معیار موفقیت تعریف مشترک دارد، اختلاف نظر سریع‌تر به تصمیم تبدیل می‌شود.",
    articlesLabel: "یادداشت‌ها",
    articlesTitle: "مقاله‌هایی برای تصمیم‌های واقعی",
    articlesIntro:
      "ترجمه و برداشت آزاد از مقاله‌های معتبر درباره کارآفرینی، محصول و ساخت شرکت؛ هر مطلب با خلاصهٔ اجرایی، نکات کاربردی و لینک منبع اصلی.",
    advisorLabel: "راهنمای مطالعه",
    advisorTitle: "مسئله‌ات را بگو، مقالهٔ مرتبط پیدا کن",
    advisorGreeting: "الان برای کدام تصمیم یا چالش دنبال دیدگاه می‌گردی؟",
    advisorInputLabel: "مسئله یا سؤال تو",
    advisorPrivacy: "این سایت متن را ارسال یا ذخیره نمی‌کند؛ تطبیق در مرورگر انجام می‌شود.",
    advisorSubmit: "پیشنهاد مقاله",
    advisorEmpty: "مسئله‌ات را در یک جمله بنویس.",
    advisorMatches: "این مقاله‌ها ممکن است برای مسئله‌ات مفید باشند:",
    advisorNoMatch: "هنوز مقالهٔ مرتبطی پیدا نکردم. موضوع یا تصمیمی را که پیش رویت است دقیق‌تر بگو.",
    advisorTopic: "موضوع",
    advisorRefine: "اگر منظورت چیز دیگری است، جزئیات بیشتری بگو تا پیشنهادها را دقیق‌تر کنم.",
    articleTodayLabel: "انتخاب امروز",
    articleSelectedLabel: "ترجمه منتخب",
    articleArchiveLabel: "آرشیو مقاله‌ها",
    articleBrowseTopicsLabel: "انتخاب موضوع",
    articleAllTopicsLabel: "همه موضوع‌ها",
    articleSearchLabel: "جستجو در مقاله‌ها",
    articleSearchPlaceholder: "عنوان، نویسنده یا موضوع…",
    articleCountLabel: "{count} مقاله",
    articleSourceLabel: "منبع",
    articleDateLabel: "به‌روزرسانی منظم",
    articleReadLabel: "منبع اصلی",
    articleOnSiteLabel: "ترجمه و برداشت آزاد",
    articleArchiveReadOnSiteLabel: "ترجمه داخل سایت",
    articleShareLabel: "اشتراک‌گذاری",
    articleShareSuccess: "لینک مستقیم مقاله کپی شد.",
    articleShareManualLabel: "لینک مستقیم مقاله:",
    articleShareText: "ترجمه فارسی این مقاله را اینجا بخوان:",
    articleTranslationNote:
      "ترجمه و برداشت آزاد از ایده‌های اصلی مقاله، با ارجاع به منبع اصلی.",
    articleAdviceLabel: "توصیه‌های منتخب از مقاله",
    articleTakeawaysLabel: "نکات اجرایی",
    articleCopyrightNote:
      "این متن ترجمه آزاد و بازنویسی‌شده است، نه بازنشر کلمه‌به‌کلمه مقاله اصلی.",
    articleFeedbackLabel: "بازخورد کوتاه",
    articleFeedbackTitle: "این مقاله چه چیزی را برایت روشن کرد؟",
    articleFeedbackIntro:
      "یک واکنش انتخاب کن یا سؤال و تجربه‌ات را بنویس. بازخوردهای خوب، موضوع یادداشت‌های بعدی را شکل می‌دهند.",
    articleFeedbackUseful: "کاربردی بود",
    articleFeedbackQuestion: "سؤال برایم ساخت",
    articleFeedbackDisagree: "با این دیدگاه موافق نیستم",
    articleFeedbackSaved: "ثبت شد در همین مرورگر؛ اگر خواستی تجربه‌ات را هم بنویس.",
    articleFeedbackPlaceholder: "سؤال، تجربه یا نکته‌ای که از این مقاله داری...",
    articleFeedbackSubmit: "ارسال از طریق ایمیل",
    articleFeedbackEmailHint: "با ارسال، برنامه ایمیل دستگاه باز می‌شود.",
    articleFeedbackEmpty: "اول یک سؤال یا تجربه کوتاه بنویس.",
    articleFeedbackSubject: "بازخورد مقاله",
    contentCalendarLabel: "برنامه انتشار",
    contentCalendarTitle: "برنامه محتوایی این هفته",
    contentCalendarIntro:
      "نمایی از خروجی‌های برنامه‌ریزی‌شده سایت و شبکه‌های اجتماعی؛ وضعیت هر مورد بر اساس زمان‌بندی واقعی و دسترسی موجود نمایش داده می‌شود.",
    contactLabel: "تماس",
    contactTitle:
      "برای گفت‌وگو درباره ساخت کسب‌وکار، محصول یا تیم، پیام بده.",
    contactBody:
      "در پیام، مسئله، مرحله فعلی و تصمیمی را که می‌خواهی روشن‌تر کنی بنویس. همین زمینه کوتاه برای شروع گفت‌وگو کافی است.",
    copyEmail: "کپی ایمیل",
    copySuccess: "ایمیل کپی شد.",
    copyFallback: "ایمیل: Sodeyfi.ali@gmail.com",
    footerText: "یادداشت‌ها و تجربه‌هایی درباره ساختن.",
  },
  en: {
    documentTitle: "Ali Sodeyfi | Notes on building companies",
    metaDescription:
      "Notes and field lessons on building businesses, products, and teams: from problem definition and user learning to hard growth decisions.",
    brandRole: "Company building, product, teams",
    navWork: "Work",
    navThesis: "Method",
    navArticles: "Articles",
    navContact: "Contact",
    eyebrow: "Notes on building",
    heroTitle: "Ali Sodeyfi",
    heroLead:
      "Notes from building businesses, products, and teams: from defining the problem and learning from users to making hard growth decisions.",
    heroThesis:
      "This is where I write about the work behind building: defining problems clearly, learning from evidence, and turning the next decision into a small, measurable step.",
    heroPrimary: "Explore the notes",
    profileCaptionLabel: "Now",
    profileCaption:
      "Working on platform growth, trusted operating systems, and turning market learning into practical decisions.",
    positioningLabel: "Point of view",
    positioningTitle:
      "Building means turning ambiguity into a decision you can test.",
    positioningBody:
      "Every project has a gap between the team's assumptions, market behavior, and today's decision. The work is to shorten that gap.",
    briefOneLabel: "Problem",
    briefOne:
      "Define the problem by current behavior and cost, not by the solution we already prefer.",
    briefTwoLabel: "Learning",
    briefTwo:
      "Talk to real users every week, test one hypothesis, and change the next decision based on what you see.",
    briefThreeLabel: "System",
    briefThree:
      "What should become process, and where is human judgment still the advantage?",
    trackLabel: "Experience",
    trackTitle: "Contexts where I built and learned",
    trackIntro:
      "These are more than resume labels: they are contexts that taught me about markets, products, capital, and trust.",
    workOneYear: "Marketplace and ecosystem",
    workOneTitle: "Basalam",
    workOneDescription:
      "Basalam is a social commerce marketplace that connects small sellers and buyers in a more human shopping environment.",
    workOneBody:
      "At Basalam, growth was not only a matter of adding features. Seller and buyer trust, cross-team coordination, and small operating mechanisms shaped the platform experience every day.",
    workTwoYear: "Investment and support",
    workTwoTitle: "100Startups",
    workTwoDescription:
      "100Startups was a platform for investing in and working with early-stage teams as their businesses were taking shape.",
    workTwoBody:
      "At 100Startups, working with early teams made one thing clear: capital is not only money. Feedback speed, relationship quality, and access to better decisions are part of the real support.",
    workThreeYear: "Independent work",
    workThreeTitle: "Tekanesh Academy",
    workThreeDescription:
      "Tekanesh Academy focused on learning systems and the professionalization of independent and freelance work.",
    workThreeBody:
      "At Tekanesh, learning mattered when it connected to a career path, portfolio, and real income; otherwise it was only more educational content.",
    workFourYear: "Trust and process",
    workFourTitle: "Hamyan",
    workFourDescription:
      "Hamyan was an experience in designing financial and Qarz-al-Hasanah mechanisms where trust and transparency were core parts of the product.",
    workFourBody:
      "At Hamyan, transparency was not an add-on. It was a condition for trust, so every step of the process had to remain understandable and traceable for users.",
    workFiveYear: "Learning and product",
    workFiveTitle: "EduTech Accelerator",
    workFiveDescription:
      "EduTech Accelerator helped teams turn education ideas into products and businesses.",
    workFiveBody:
      "At EduTech, the gap between an education idea and a sustainable business narrowed only when learner need, revenue model, and daily execution were considered together.",
    workSixYear: "Professional experience",
    workSixTitle: "Hayat",
    workSixDescription:
      "Hayat is an experiential learning environment for children, bringing nature, play, making, and hands-on learning together.",
    workSixBody:
      "Children learn through gardens, animals, a greenhouse, cooking and woodworking workshops, and shared activities; parent programs extend that experience to families.",
    workWebsiteLabel: "Website",
    workInstagramLabel: "Instagram",
    workSixWebsite: "Official website",
    workSixInstagram: "Instagram",
    thesisLabel: "Method",
    thesisTitle: "Three principles for building under uncertainty",
    thesisIntro:
      "Not a formula; these are criteria for making better decisions when the answer is not obvious.",
    focusOneTitle: "Start with the problem",
    focusOneBody:
      "Before building a solution, clarify where the pain is, who feels it seriously, and which behavior proves it.",
    focusTwoTitle: "Build process for learning",
    focusTwoBody:
      "Every process should clarify a decision or reduce a repeated mistake. If it only adds another layer, it is too early.",
    focusThreeTitle: "Make shared language explicit",
    focusThreeBody:
      "When the team shares definitions for the user, the goal, and the success metric, disagreement turns into decisions faster.",
    articlesLabel: "Notes",
    articlesTitle: "Articles for real decisions",
    articlesIntro:
      "Readable adaptations of credible work on entrepreneurship, products, and company building, with practical takeaways and a clear original source.",
    advisorLabel: "Reading guide",
    advisorTitle: "Describe your challenge, find a relevant article",
    advisorGreeting: "What decision or challenge are you working through?",
    advisorInputLabel: "Your challenge or question",
    advisorPrivacy: "This site does not send or store your text; matching happens in your browser.",
    advisorSubmit: "Find articles",
    advisorEmpty: "Describe your challenge in a sentence.",
    advisorMatches: "These articles may help with your challenge:",
    advisorNoMatch: "I couldn't find a close match yet. Tell me more about the topic or decision you're facing.",
    advisorTopic: "Topic",
    advisorRefine: "If I missed the point, add a little context and I'll refine the suggestions.",
    articleTodayLabel: "Today's pick",
    articleSelectedLabel: "Selected translation",
    articleArchiveLabel: "Article archive",
    articleBrowseTopicsLabel: "Browse topics",
    articleAllTopicsLabel: "All topics",
    articleSearchLabel: "Search articles",
    articleSearchPlaceholder: "Title, author, or topic…",
    articleCountLabel: "{count} articles",
    articleSourceLabel: "Source",
    articleDateLabel: "Regular update",
    articleReadLabel: "Original source",
    articleOnSiteLabel: "Translation and notes",
    articleArchiveReadOnSiteLabel: "Read on site",
    articleShareLabel: "Share",
    articleShareSuccess: "Direct article link copied.",
    articleShareManualLabel: "Direct article link:",
    articleShareText: "Read this on-site article adaptation here:",
    articleTranslationNote:
      "A readable adaptation of the article's core ideas, with the original source clearly credited.",
    articleAdviceLabel: "Selected advice from the article",
    articleTakeawaysLabel: "Operating takeaways",
    articleCopyrightNote:
      "This is a free adaptation, not a word-for-word republication of the original article.",
    articleFeedbackLabel: "Quick feedback",
    articleFeedbackTitle: "What did this article make clearer for you?",
    articleFeedbackIntro:
      "Choose a reaction or share a question or experience. Useful responses can shape future notes.",
    articleFeedbackUseful: "Useful",
    articleFeedbackQuestion: "It raised a question",
    articleFeedbackDisagree: "I disagree",
    articleFeedbackSaved: "Saved in this browser. You can also share your experience below.",
    articleFeedbackPlaceholder: "A question, experience, or practical note...",
    articleFeedbackSubmit: "Send by email",
    articleFeedbackEmailHint: "Sending opens your device's email app.",
    articleFeedbackEmpty: "Write a short question or experience first.",
    articleFeedbackSubject: "Article feedback",
    contentCalendarLabel: "Content calendar",
    contentCalendarTitle: "This week's publishing plan",
    contentCalendarIntro:
      "A view of planned site and social outputs. Status reflects the actual schedule and the access currently available.",
    contactLabel: "Contact",
    contactTitle:
      "For a conversation about building a business, product, or team, send a note.",
    contactBody:
      "Share the problem, the current stage, and the decision you want to make clearer. That short context is enough to start.",
    copyEmail: "Copy email",
    copySuccess: "Email copied.",
    copyFallback: "Email: Sodeyfi.ali@gmail.com",
    footerText: "Notes and field lessons on building.",
  },
  ar: {
    documentTitle: "علي سديفي | ملاحظات عن بناء الشركات",
    metaDescription:
      "ملاحظات وتجارب ميدانية عن بناء الأعمال والمنتجات والفرق: من تعريف المشكلة والتعلم من المستخدم إلى قرارات النمو الصعبة.",
    brandRole: "بناء الشركات، المنتج، الفرق",
    navWork: "التجارب",
    navThesis: "المنهج",
    navArticles: "مقالات",
    navContact: "التواصل",
    eyebrow: "ملاحظات عن البناء",
    heroTitle: "علي سديفي",
    heroLead:
      "ملاحظات من بناء الأعمال والمنتجات والفرق: من تعريف المشكلة والتعلم من المستخدم إلى قرارات النمو الصعبة.",
    heroThesis:
      "هنا أكتب عن العمل الحقيقي خلف البناء: تعريف المشكلة بوضوح، التعلم من الأدلة، وتحويل القرار التالي إلى خطوة صغيرة قابلة للقياس.",
    heroPrimary: "قراءة الملاحظات",
    profileCaptionLabel: "الآن",
    profileCaption:
      "أعمل على نمو المنصات، وتصميم أنظمة تشغيل موثوقة، وتحويل التعلم من السوق إلى قرارات عملية.",
    positioningLabel: "زاوية نظر",
    positioningTitle:
      "البناء يعني تحويل الغموض إلى قرار يمكن اختباره.",
    positioningBody:
      "في كل مشروع توجد فجوة بين افتراضات الفريق وسلوك السوق وقرار اليوم. قيمة العمل هي تقصير هذه الفجوة.",
    briefOneLabel: "المشكلة",
    briefOne:
      "عرّف المشكلة من خلال السلوك والتكلفة الحالية، لا من خلال الحل الذي نفضله مسبقا.",
    briefTwoLabel: "التعلم",
    briefTwo:
      "تحدث كل أسبوع مع مستخدمين حقيقيين، واختبر فرضية واحدة، وغيّر قرارك التالي بناء على ما تراه.",
    briefThreeLabel: "النظام",
    briefThree:
      "ما الذي يجب أن يتحول إلى عملية، وأين يبقى الحكم البشري هو الميزة؟",
    trackLabel: "التجارب",
    trackTitle: "سياقات بنيت فيها وتعلمت منها",
    trackIntro:
      "ليست هذه مجرد عناوين في السيرة؛ بل سياقات تعلمت فيها عن السوق والمنتج ورأس المال والثقة.",
    workOneYear: "السوق والمنظومة",
    workOneTitle: "Basalam",
    workOneDescription:
      "Basalam سوق تجارة اجتماعية يربط البائعين الصغار بالمشترين في تجربة شراء أكثر إنسانية.",
    workOneBody:
      "في Basalam، لم يكن النمو مسألة إضافة ميزات فقط؛ فقد شكلت ثقة البائع والمشتري، وتنسيق الفرق، والآليات التشغيلية الصغيرة تجربة المنصة يوميا.",
    workTwoYear: "استثمار ومرافقة",
    workTwoTitle: "100Startups",
    workTwoDescription:
      "100Startups كانت منصة للاستثمار في الفرق الناشئة ومرافقتها في المراحل الأولى من تشكل العمل.",
    workTwoBody:
      "في 100Startups، أوضح العمل مع الفرق الأولى أن رأس المال ليس مالا فقط؛ فسرعة التغذية الراجعة وجودة العلاقة والوصول إلى قرارات أفضل جزء من قيمة الدعم.",
    workThreeYear: "التعلم والعمل المستقل",
    workThreeTitle: "Tekanesh Academy",
    workThreeDescription:
      "ركزت Tekanesh Academy على أنظمة التعلم وجعل العمل المستقل والحر أكثر مهنية.",
    workThreeBody:
      "في Tekanesh، كانت قيمة التعلم تظهر عندما يتصل بمسار مهني ومحفظة أعمال ودخل حقيقي؛ لا عندما يتحول فقط إلى محتوى تعليمي أكثر.",
    workFourYear: "ثقة وعملية",
    workFourTitle: "Hamyan",
    workFourDescription:
      "كانت Hamyan تجربة في تصميم آليات مالية وقرض حسن حيث تكون الثقة والشفافية جزءا أساسيا من المنتج.",
    workFourBody:
      "في Hamyan، لم تكن الشفافية إضافة جانبية؛ كانت شرطا لبناء الثقة. لذلك كان يجب أن تبقى كل خطوة مفهومة وقابلة للتتبع للمستخدم.",
    workFiveYear: "تعلم ومنتج",
    workFiveTitle: "EduTech Accelerator",
    workFiveDescription:
      "ساعدت EduTech Accelerator فرقا على تحويل أفكار التعليم إلى منتجات وأعمال.",
    workFiveBody:
      "في EduTech، كان تضييق المسافة بين الفكرة التعليمية والعمل المستدام يحدث عندما ننظر معا إلى حاجة المتعلم ونموذج الإيراد والتنفيذ اليومي.",
    workSixYear: "خبرة مهنية",
    workSixTitle: "حياط",
    workSixDescription:
      "حياط مساحة تعليمية وتجريبية لنمو الطفل، تجمع بين الطبيعة واللعب وصنع الأشياء والتعلم العملي.",
    workSixBody:
      "يتعلم الأطفال عبر الحدائق والحيوانات والبيت الزجاجي وورش الطبخ والأعمال الخشبية والأنشطة الجماعية، وتمتد التجربة إلى العائلات عبر برامج الوالدين.",
    workWebsiteLabel: "الموقع",
    workInstagramLabel: "إنستغرام",
    workSixWebsite: "الموقع الرسمي",
    workSixInstagram: "إنستغرام",
    thesisLabel: "المنهج",
    thesisTitle: "ثلاثة مبادئ للبناء في ظروف غير مؤكدة",
    thesisIntro:
      "ليست وصفة نهائية؛ بل معايير تساعد الفريق على اتخاذ قرار أفضل عندما لا تكون الإجابة واضحة.",
    focusOneTitle: "ابدأ من المشكلة",
    focusOneBody:
      "قبل بناء الحل، يجب توضيح موضع الألم، ومن يشعر به بجدية، وأي سلوك يثبت وجوده.",
    focusTwoTitle: "ابن العملية من أجل التعلم",
    focusTwoBody:
      "كل عملية يجب أن توضّح قرارا أو تقلل خطأ متكررا. إن كانت تضيف طبقة فقط، فهي مبكرة.",
    focusThreeTitle: "اكتب اللغة المشتركة",
    focusThreeBody:
      "عندما يتشارك الفريق تعريف المستخدم والهدف ومقياس النجاح، يتحول الخلاف إلى قرار بسرعة أكبر.",
    articlesLabel: "ملاحظات",
    articlesTitle: "مقالات لقرارات حقيقية",
    articlesIntro:
      "ترجمات ومعالجات مقروءة لمصادر موثوقة عن ريادة الأعمال والمنتج وبناء الشركات، مع نقاط عملية ورابط واضح إلى المصدر الأصلي.",
    advisorLabel: "دليل القراءة",
    advisorTitle: "اشرح مشكلتك لتجد مقالا مناسبا",
    advisorGreeting: "ما القرار أو التحدي الذي تعمل عليه الآن؟",
    advisorInputLabel: "مشكلتك أو سؤالك",
    advisorPrivacy: "لا يرسل هذا الموقع نصك ولا يخزنه؛ تتم المطابقة داخل متصفحك.",
    advisorSubmit: "اقتراح مقالات",
    advisorEmpty: "اكتب مشكلتك في جملة واحدة.",
    advisorMatches: "قد تفيدك هذه المقالات في مشكلتك:",
    advisorNoMatch: "لم أجد مقالا قريبا بعد. وضح الموضوع أو القرار الذي تواجهه.",
    advisorTopic: "الموضوع",
    advisorRefine: "إن لم تكن هذه هي المشكلة، أضف بعض التفاصيل لتحسين الاقتراحات.",
    articleTodayLabel: "اختيار اليوم",
    articleSelectedLabel: "ترجمة مختارة",
    articleArchiveLabel: "أرشيف المقالات",
    articleBrowseTopicsLabel: "تصفح المواضيع",
    articleAllTopicsLabel: "كل المواضيع",
    articleSearchLabel: "ابحث في المقالات",
    articleSearchPlaceholder: "العنوان أو المؤلف أو الموضوع…",
    articleCountLabel: "عدد المقالات: {count}",
    articleSourceLabel: "المصدر",
    articleDateLabel: "تحديث منتظم",
    articleReadLabel: "المصدر الأصلي",
    articleOnSiteLabel: "ترجمة وملاحظات حرة",
    articleArchiveReadOnSiteLabel: "قراءة داخل الموقع",
    articleShareLabel: "مشاركة",
    articleShareSuccess: "تم نسخ رابط المقال المباشر.",
    articleShareManualLabel: "رابط المقال المباشر:",
    articleShareText: "اقرأ ترجمة هذا المقال داخل الموقع هنا:",
    articleTranslationNote:
      "إعادة صياغة مقروءة لأفكار المقال الأساسية، مع الإشارة الواضحة إلى المصدر الأصلي.",
    articleAdviceLabel: "نصائح مختارة من المقال",
    articleTakeawaysLabel: "نقاط تشغيلية",
    articleCopyrightNote:
      "هذا النص ترجمة حرة وإعادة صياغة، وليس إعادة نشر حرفية للمقال الأصلي.",
    articleFeedbackLabel: "ملاحظات سريعة",
    articleFeedbackTitle: "ما الذي جعله هذا المقال أوضح لك؟",
    articleFeedbackIntro:
      "اختر تفاعلا أو اكتب سؤالك وتجربتك. قد تساعد الملاحظات المفيدة في تشكيل المقالات القادمة.",
    articleFeedbackUseful: "كان مفيدا",
    articleFeedbackQuestion: "أثار لدي سؤالا",
    articleFeedbackDisagree: "لا أوافق على الفكرة",
    articleFeedbackSaved: "تم الحفظ في هذا المتصفح. يمكنك أيضا كتابة تجربتك أدناه.",
    articleFeedbackPlaceholder: "سؤال أو تجربة أو ملاحظة عملية...",
    articleFeedbackSubmit: "إرسال عبر البريد",
    articleFeedbackEmailHint: "سيؤدي الإرسال إلى فتح تطبيق البريد على جهازك.",
    articleFeedbackEmpty: "اكتب أولا سؤالا أو تجربة قصيرة.",
    articleFeedbackSubject: "ملاحظات على المقال",
    contentCalendarLabel: "تقويم المحتوى",
    contentCalendarTitle: "خطة المحتوى لهذا الأسبوع",
    contentCalendarIntro:
      "نظرة على مخرجات الموقع والشبكات الاجتماعية المخطط لها. تعكس الحالة الجدول الفعلي ومستوى الوصول المتاح حاليا.",
    contactLabel: "التواصل",
    contactTitle:
      "للحديث عن بناء عمل أو منتج أو فريق، أرسل رسالة قصيرة.",
    contactBody:
      "اكتب سياق المشكلة، والمرحلة الحالية، والقرار الذي تريد توضيحه. هذه الخلفية القصيرة تكفي للبدء.",
    copyEmail: "نسخ البريد",
    copySuccess: "تم نسخ البريد.",
    copyFallback: "البريد: Sodeyfi.ali@gmail.com",
    footerText: "ملاحظات وتجارب ميدانية عن البناء.",
  },
};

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
const siteScriptUrl = document.currentScript?.src || liveSiteUrl;
let articleCatalog = [];

async function loadArticleCatalog() {
  try {
    const response = await fetch(new URL("data/article-catalog.json", siteScriptUrl));
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data)) articleCatalog = data;
  } catch {
    // Static archive cards stay visible if the catalog file is unavailable.
  }
}

const articleEssaysUrl = new URL("data/article-essays.json", siteScriptUrl);
let articleEssays = null;
let articleEssaysPromise = null;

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

const contentCalendarBlueprints = {
  fa: [
    {
      offsetDays: 0,
      channel: "سایت",
      status: "پیشنهاد برنامه",
      title: (article) => `مقاله پیشنهادی سایت: ${article.title}`,
      body: (article) =>
        `این مقاله برای انتشار در سایت پیشنهاد شده است؛ نسخه فارسی با ترجمه خواندنی، ارجاع روشن به ${article.source} و چند نکته اجرایی آماده می‌شود.`,
    },
    {
      offsetDays: 1,
      channel: "لینکدین",
      status: "پیش‌نویس اولیه",
      title: (article) => `پست لینکدین: ${article.title}`,
      body: (article, essay, summary) =>
        `محور این پست: ${pickEssayLine(essay, 0, summary)}. کوتاه، مستقیم و مناسب مخاطب حرفه‌ای.`,
    },
    {
      offsetDays: 2,
      channel: "استوری",
      status: "نیازمند طراحی",
      title: () => "استوری سه‌اسلایدی",
      body: (article, essay, summary) =>
        `اسلاید اول: عنوان و نام نویسنده. اسلاید دوم: ${pickEssayLine(essay, 1, summary)}. اسلاید سوم: لینک سایت و منبع اصلی.`,
    },
    {
      offsetDays: 3,
      channel: "یادداشت کوتاه",
      status: "در حال آماده‌سازی",
      title: (article) => `سؤال از ${article.title}`,
      body: (article, essay, summary) =>
        `اگر قرار باشد فقط یک تصمیم کاری از این مقاله عوض شود، کدام تصمیم است؟ ${pickEssayLine(essay, 2, summary)}`,
    },
    {
      offsetDays: 4,
      channel: "جمع‌بندی",
      status: "پیشنهاد جمع‌بندی",
      title: () => "جمع‌بندی هفتگی",
      body: () =>
        "سه نکته از مقاله، یک تصمیم بعدی و یک لینک به منبع اصلی؛ خروجی‌ای که خواندن را به عمل وصل می‌کند.",
    },
  ],
  en: [
    {
      offsetDays: 0,
      channel: "Site",
      status: "Proposed",
      title: (article) => `Proposed site article: ${article.title}`,
      body: (article) =>
        `This article is proposed for the site. The adaptation will include clear credit to ${article.source} and operating takeaways, not just a thin summary.`,
    },
    {
      offsetDays: 1,
      channel: "LinkedIn",
      status: "First draft",
      title: (article) => `LinkedIn note: ${article.title}`,
      body: (article, essay, summary) =>
        `Post angle: ${pickEssayLine(essay, 0, summary)}. Short, direct, and grounded in ${article.author} / ${article.source}.`,
    },
    {
      offsetDays: 2,
      channel: "Story",
      status: "Needs creative",
      title: () => "Three-slide story",
      body: (article, essay, summary) =>
        `Slide 1: title and author. Slide 2: ${pickEssayLine(essay, 1, summary)}. Slide 3: the site link and the original source.`,
    },
    {
      offsetDays: 3,
      channel: "Note",
      status: "In preparation",
      title: (article) => `Question post: ${article.title}`,
      body: (article, essay, summary) =>
        `If you changed only one thing from this article, which decision would move this week? ${pickEssayLine(essay, 2, summary)}`,
    },
    {
      offsetDays: 4,
      channel: "Recap",
      status: "Suggested recap",
      title: () => "Weekly recap",
      body: () =>
        "Three ideas, one next decision, and one original source link. The goal is to turn reading into operating output.",
    },
  ],
  ar: [
    {
      offsetDays: 0,
      channel: "الموقع",
      status: "مقترح للخطة",
      title: (article) => `مقال مقترح للموقع: ${article.title}`,
      body: (article) =>
        `هذه المقالة مقترحة للنشر على الموقع، مع معالجة عربية مقروءة وإشارة واضحة إلى ${article.source} ونقاط تشغيلية قابلة للاستخدام.`,
    },
    {
      offsetDays: 1,
      channel: "لينكدإن",
      status: "مسودة أولى",
      title: (article) => `منشور لينكدإن: ${article.title}`,
      body: (article, essay, summary) =>
        `زاوية المنشور: ${pickEssayLine(essay, 0, summary)}. قصير ومباشر ومرتبط بـ ${article.author} / ${article.source}.`,
    },
    {
      offsetDays: 2,
      channel: "الستوري",
      status: "يحتاج إلى تصميم",
      title: () => "ستوري من ثلاث شرائح",
      body: (article, essay, summary) =>
        `الشريحة الأولى: العنوان واسم الكاتب. الشريحة الثانية: ${pickEssayLine(essay, 1, summary)}. الشريحة الثالثة: رابط الموقع والمصدر الأصلي.`,
    },
    {
      offsetDays: 3,
      channel: "ملاحظة قصيرة",
      status: "قيد الإعداد",
      title: (article) => `سؤال من ${article.title}`,
      body: (article, essay, summary) =>
        `إذا غيّرت قرارا واحدا فقط من هذا المقال، فأي قرار سيتحرك هذا الأسبوع؟ ${pickEssayLine(essay, 2, summary)}`,
    },
    {
      offsetDays: 4,
      channel: "ملخص أسبوعي",
      status: "ملخص مقترح",
      title: () => "ملخص أسبوعي",
      body: () =>
        "ثلاث أفكار، قرار واحد قادم، ورابط إلى المصدر الأصلي. الهدف أن يتحول القراءة إلى أثر تشغيلي.",
    },
  ],
};

const publishingChannelLabels = {
  fa: {
    site: "سایت",
    linkedin: "لینکدین",
    "instagram-story": "استوری",
    "instagram-post": "پست اینستاگرام",
    note: "یادداشت کوتاه",
    recap: "جمع‌بندی",
  },
  en: {
    site: "Site",
    linkedin: "LinkedIn",
    "instagram-story": "Story",
    "instagram-post": "Instagram post",
    note: "Note",
    recap: "Recap",
  },
  ar: {
    site: "الموقع",
    linkedin: "لينكدإن",
    "instagram-story": "الستوري",
    "instagram-post": "منشور إنستغرام",
    note: "ملاحظة قصيرة",
    recap: "ملخص",
  },
};

const publishingStatusLabels = {
  fa: {
    scheduled: "زمان‌بندی‌شده",
    due: "موعد اجرا",
    ready: "آماده نشر",
    published: "منتشر شده",
    draft: "پیش‌نویس",
    queued: "در صف",
    "ready-for-approval": "آماده تایید",
    "blocked/needs-login": "مسدود: نیازمند ورود",
  },
  en: {
    scheduled: "Scheduled",
    due: "Due",
    ready: "Ready to post",
    published: "Published",
    draft: "Draft",
    queued: "Queued",
    "ready-for-approval": "Ready for approval",
    "blocked/needs-login": "Blocked: needs login",
  },
  ar: {
    scheduled: "مجدول",
    due: "حان وقت التنفيذ",
    ready: "جاهز للنشر",
    published: "منشور",
    draft: "مسودة",
    queued: "في الصف",
    "ready-for-approval": "جاهز للموافقة",
    "blocked/needs-login": "محظور: يحتاج إلى تسجيل دخول",
  },
};

function getDailyArticleIndex() {
  const scheduledIndex = getLatestScheduledSiteArticleIndex();

  if (scheduledIndex !== null) {
    return scheduledIndex;
  }

  const tehranOffsetMs = 3.5 * 60 * 60 * 1000;
  const tehranNow = new Date(Date.now() + tehranOffsetMs);
  const dayNumber = Math.floor(
    Date.UTC(
      tehranNow.getUTCFullYear(),
      tehranNow.getUTCMonth(),
      tehranNow.getUTCDate(),
    ) / 86400000,
  );

  return dayNumber % articleCatalog.length;
}

function getLatestScheduledSiteArticleIndex() {
  if (!publishingPlan?.queue?.length) {
    return null;
  }

  const now = Date.now();
  const latestItem = publishingPlan.queue
    .filter((item) => {
      const publishTime = Date.parse(item.publishAt);

      return (
        (item.channel === "site" || item.target === "site") &&
        item.articleSlug &&
        !Number.isNaN(publishTime) &&
        publishTime <= now &&
        !["draft", "queued"].includes(item.status)
      );
    })
    .sort((first, second) => Date.parse(second.publishAt) - Date.parse(first.publishAt))[0];

  if (!latestItem) {
    return null;
  }

  const index = articleCatalog.findIndex(
    (article) => getArticleSlug(article) === latestItem.articleSlug,
  );

  return index >= 0 ? index : null;
}

function getTehranDayStartTimestamp(offsetDays = 0) {
  const tehranOffsetMs = 3.5 * 60 * 60 * 1000;
  const tehranNow = new Date(Date.now() + tehranOffsetMs);

  return (
    Date.UTC(
      tehranNow.getUTCFullYear(),
      tehranNow.getUTCMonth(),
      tehranNow.getUTCDate() + offsetDays,
    ) - tehranOffsetMs
  );
}

function getTehranDate(language) {
  const locale = language === "en" ? "en-US" : language === "ar" ? "ar" : "fa-IR";

  return new Intl.DateTimeFormat(locale, {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

function getContentCalendarDate(language, offsetDays = 0) {
  const locale = language === "en" ? "en-US" : language === "ar" ? "ar" : "fa-IR";
  const date = new Date();

  date.setDate(date.getDate() + offsetDays);

  return new Intl.DateTimeFormat(locale, {
    timeZone: "Asia/Tehran",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
}

function formatPublicationDateTime(value, language) {
  const locale = language === "en" ? "en-US" : language === "ar" ? "ar" : "fa-IR";
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale, {
    timeZone: "Asia/Tehran",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function getArticleSlug(article) {
  return article.title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getArticleContentTypeLabel(article, language) {
  if (article.contentType !== "book-summary") {
    return "";
  }
  return { fa: "خلاصهٔ کتاب", en: "Book summary", ar: "ملخص كتاب" }[language] ?? "Book summary";
}

function getArticleBySlug(slug) {
  return articleCatalog.find((article) => getArticleSlug(article) === slug) ?? null;
}

function getArticleIndexFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get("article");

  if (!requestedSlug) {
    return null;
  }

  const index = articleCatalog.findIndex((article) => getArticleSlug(article) === requestedSlug);

  return index >= 0 ? index : null;
}

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");

  if (requestedLanguage && translations[requestedLanguage]) {
    return requestedLanguage;
  }

  const pathLanguage = window.location.pathname.match(/^\/(en|ar)(?:\/|$)/)?.[1];

  if (pathLanguage && translations[pathLanguage]) {
    return pathLanguage;
  }

  return localStorage.getItem("site-language") ?? "fa";
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function mergeDeep(target, source) {
  if (!isPlainObject(target) || !isPlainObject(source)) {
    return target;
  }

  Object.entries(source).forEach(([key, value]) => {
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

function getArticleShareUrl(article, language) {
  const url = new URL(getArticlePageUrl(article, language));

  url.hash = "daily-article-reader";

  return url.toString();
}

function getArticlePageUrl(article, language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const slug = getArticleSlug(article);
  const url = new URL(`articles/${slug}/${selectedLanguage}/`, liveSiteUrl);

  url.hash = "";

  return url.toString();
}

function getLanguagePageUrl(language, article = null) {
  if (article) {
    return getArticlePageUrl(article, language);
  }

  return new URL(language === "en" || language === "ar" ? `${language}/` : "", liveSiteUrl).toString();
}

function setMetaContent(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function setLinkHref(selector, href) {
  document.querySelector(selector)?.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);

  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
}

function updateSeoMetadata(language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const dictionary = translations[selectedLanguage];
  const article = selectedArticleIndex !== null ? articleCatalog[selectedArticleIndex] : null;
  const canonicalUrl = getLanguagePageUrl(selectedLanguage, article);
  const title = article
    ? `${article.title} | Ali Sodeyfi`
    : dictionary.documentTitle;
  const description = article
    ? article.summary[selectedLanguage] ?? article.summary.en
    : dictionary.metaDescription;

  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:type"]', article ? "article" : "website");
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:image"]', defaultShareImageUrl);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setMetaContent('meta[name="twitter:image"]', defaultShareImageUrl);
  setLinkHref('link[rel="canonical"]', canonicalUrl);
  setLinkHref('link[rel="alternate"][hreflang="fa"]', getLanguagePageUrl("fa", article));
  setLinkHref('link[rel="alternate"][hreflang="en"]', getLanguagePageUrl("en", article));
  setLinkHref('link[rel="alternate"][hreflang="ar"]', getLanguagePageUrl("ar", article));
  setLinkHref('link[rel="alternate"][hreflang="x-default"]', getLanguagePageUrl("fa", article));

  if (article) {
    upsertJsonLd("structured-data-current-article", {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description,
      author: {
        "@type": "Person",
        name: article.author,
      },
      publisher: {
        "@type": "Person",
        name: "Ali Sodeyfi",
        url: liveSiteUrl,
      },
      isBasedOn: article.url,
      mainEntityOfPage: canonicalUrl,
      inLanguage: selectedLanguage,
    });
  } else {
    document.getElementById("structured-data-current-article")?.remove();
  }
}

function updateArticleUrl(article, language, mode = "push") {
  if (!window.history?.[`${mode}State`]) {
    return;
  }

  const url = new URL(window.location.href);

  url.searchParams.delete("v");
  url.searchParams.set("article", getArticleSlug(article));
  url.searchParams.set("lang", translations[language] ? language : "fa");
  url.hash = "daily-article-reader";
  window.history[`${mode}State`](null, "", url);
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

function renderArticleTags(article, language) {
  const tags = article.tags[language] ?? article.tags.en;

  return tags
    .map((tag) => `<span class="article-tag">${escapeHtml(tag)}</span>`)
    .join("");
}

function getArticleCredit(article) {
  const parts =
    article.source === article.author
      ? [article.source, article.year]
      : [article.source, article.author, article.year];

  return parts.join(" · ");
}

function getArticleEssay(article, language) {
  const essay = articleEssays?.[article.title]?.[language] ?? defaultArticleEssay[language] ?? defaultArticleEssay.en;

  return expandArticleEssay(article, language, essay);
}

function expandArticleEssay(article, language, essay) {
  const paragraphs = [...(essay.paragraphs ?? [])];
  const takeaways = [...(essay.takeaways ?? [])];
  const advice = [...(essay.advice ?? [])];
  const minimumParagraphs = language === "fa" ? 5 : 4;
  const minimumTakeaways = language === "fa" ? 5 : 4;
  const expansion = articleEssayExpansion[language] ?? articleEssayExpansion.en;

  while (paragraphs.length < minimumParagraphs && expansion.paragraphs.length > 0) {
    const template = expansion.paragraphs[(paragraphs.length - (essay.paragraphs?.length ?? 0)) % expansion.paragraphs.length];
    paragraphs.push(template(article));
  }

  while (takeaways.length < minimumTakeaways && expansion.takeaways.length > 0) {
    const template = expansion.takeaways[(takeaways.length - (essay.takeaways?.length ?? 0)) % expansion.takeaways.length];
    takeaways.push(template(article));
  }

  return { paragraphs, takeaways, advice };
}

function renderParagraphs(paragraphs) {
  return paragraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderTakeaways(takeaways) {
  return takeaways
    .map((takeaway) => `<li>${escapeHtml(takeaway)}</li>`)
    .join("");
}

function renderArticleAdvice(advice, label) {
  if (!advice?.length) {
    return "";
  }

  return `
    <div class="article-advice">
      <p class="article-section-label">${escapeHtml(label)}</p>
      <ol>${advice.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </div>
  `;
}

function getArticleFeedbackKey(article, language) {
  return `article-feedback:${getArticleSlug(article)}:${language}`;
}

function getSavedArticleFeedback(article, language) {
  try {
    return localStorage.getItem(getArticleFeedbackKey(article, language)) ?? "";
  } catch {
    return "";
  }
}

function renderArticleFeedback(article, language) {
  const dictionary = translations[language] ?? translations.fa;
  const selectedChoice = getSavedArticleFeedback(article, language);
  const feedbackUrl = getArticlePageUrl(article, language);
  const feedbackButtons = [
    ["useful", dictionary.articleFeedbackUseful],
    ["question", dictionary.articleFeedbackQuestion],
    ["disagree", dictionary.articleFeedbackDisagree],
  ];

  return `
    <section
      class="article-feedback"
      data-article-feedback
      data-feedback-key="${escapeHtml(getArticleFeedbackKey(article, language))}"
      data-feedback-title="${escapeHtml(article.title)}"
      data-feedback-url="${escapeHtml(feedbackUrl)}"
      aria-labelledby="article-feedback-title"
    >
      <p class="article-section-label">${escapeHtml(dictionary.articleFeedbackLabel)}</p>
      <h3 id="article-feedback-title">${escapeHtml(dictionary.articleFeedbackTitle)}</h3>
      <p class="article-feedback-intro">${escapeHtml(dictionary.articleFeedbackIntro)}</p>
      <div class="article-feedback-reactions" role="group" aria-label="${escapeHtml(dictionary.articleFeedbackTitle)}">
        ${feedbackButtons
          .map(
            ([value, label]) => `
              <button
                class="article-feedback-choice${selectedChoice === value ? " is-selected" : ""}"
                type="button"
                data-feedback-choice="${value}"
                aria-pressed="${String(selectedChoice === value)}"
              >${escapeHtml(label)}</button>
            `,
          )
          .join("")}
      </div>
      <form class="article-feedback-form" data-article-feedback-form action="mailto:${email}" method="post">
        <label class="article-feedback-field">
          <span>${escapeHtml(dictionary.articleFeedbackPlaceholder)}</span>
          <textarea name="message" data-feedback-message rows="4" placeholder="${escapeHtml(dictionary.articleFeedbackPlaceholder)}"></textarea>
        </label>
        <div class="article-feedback-form-footer">
          <span class="article-feedback-email-hint">${escapeHtml(dictionary.articleFeedbackEmailHint)}</span>
          <button class="button primary" type="submit">${escapeHtml(dictionary.articleFeedbackSubmit)}</button>
        </div>
        <p class="article-feedback-status" data-feedback-status aria-live="polite"></p>
      </form>
    </section>
  `;
}

function pickEssayLine(essay, index, fallback) {
  const value = essay.advice?.[index] ?? essay.takeaways?.[index] ?? essay.paragraphs?.[index] ?? fallback;

  return String(value).replace(/[.。.!！؟?،؛:]+$/u, "").trim();
}

function getLocalizedPublishingValue(value, language) {
  if (typeof value === "string") {
    return value;
  }

  if (!isPlainObject(value)) {
    return "";
  }

  return value[language] ?? value.fa ?? value.en ?? value.ar ?? "";
}

function getPublishingLabel(labels, key, language) {
  return labels[language]?.[key] ?? labels.fa?.[key] ?? key;
}

function getPublicationDisplayStatus(item) {
  if (item.status === "scheduled" && Date.parse(item.publishAt) <= Date.now()) {
    return "due";
  }

  return item.status || "scheduled";
}

function buildPublicationTitle(item, article, language) {
  const customTitle = getLocalizedPublishingValue(item.title, language);

  if (customTitle) {
    return customTitle;
  }

  if (language === "en") {
    if (item.channel === "site") return `Daily article: ${article.title}`;
    if (item.channel === "linkedin") return `LinkedIn post: ${article.title}`;
    if (item.channel === "instagram-story") return `Story: ${article.title}`;
    if (item.channel === "recap") return "Weekly recap";
    return `${getPublishingLabel(publishingChannelLabels, item.channel, language)}: ${article.title}`;
  }

  if (language === "ar") {
    if (item.channel === "site") return `مقال اليوم: ${article.title}`;
    if (item.channel === "linkedin") return `منشور لينكدإن: ${article.title}`;
    if (item.channel === "instagram-story") return `ستوري: ${article.title}`;
    if (item.channel === "recap") return "ملخص أسبوعي";
    return `${getPublishingLabel(publishingChannelLabels, item.channel, language)}: ${article.title}`;
  }

  if (item.channel === "site") return `مقاله روز: ${article.title}`;
  if (item.channel === "linkedin") return `پست لینکدین: ${article.title}`;
  if (item.channel === "instagram-story") return `استوری: ${article.title}`;
  if (item.channel === "recap") return "جمع‌بندی هفتگی";
  return `${getPublishingLabel(publishingChannelLabels, item.channel, language)}: ${article.title}`;
}

function buildPublicationBody(item, article, essay, language) {
  const customBody = getLocalizedPublishingValue(item.body, language);
  const summary = article.summary[language] ?? article.summary.en;

  if (customBody) {
    return customBody;
  }

  if (language === "en") {
    if (item.channel === "site") {
      return `The on-site adaptation is published with source credit to ${article.source} and practical takeaways.`;
    }
    if (item.channel === "linkedin") {
      return `Post angle: ${pickEssayLine(essay, 0, summary)}. Short, direct, and grounded in ${article.author} / ${article.source}.`;
    }
    if (item.channel === "instagram-story") {
      return `Three slides: title and author, one useful idea, then the site link and original source.`;
    }
    return `A compact output based on ${article.title}, designed to turn reading into one operating decision.`;
  }

  if (language === "ar") {
    if (item.channel === "site") {
      return `تنشر إعادة الصياغة داخل الموقع مع إشارة واضحة إلى ${article.source} ونقاط عملية.`;
    }
    if (item.channel === "linkedin") {
      return `زاوية المنشور: ${pickEssayLine(essay, 0, summary)}. قصير ومباشر ومرتبط بـ ${article.author} / ${article.source}.`;
    }
    if (item.channel === "instagram-story") {
      return `ثلاث شرائح: العنوان والكاتب، فكرة عملية واحدة، ثم رابط الموقع والمصدر الأصلي.`;
    }
    return `مخرج مختصر مبني على ${article.title} لتحويل القراءة إلى قرار تشغيلي واحد.`;
  }

  if (item.channel === "site") {
    return `ترجمه و برداشت آزاد داخل سایت منتشر می‌شود؛ با ارجاع روشن به ${article.source} و نکات اجرایی.`;
  }
  if (item.channel === "linkedin") {
    return `محور این پست: ${pickEssayLine(essay, 0, summary)}. کوتاه، مستقیم و قابل انتشار برای مخاطب حرفه‌ای.`;
  }
  if (item.channel === "instagram-story") {
    return "سه اسلاید: عنوان و نام نویسنده، یک ایده کاربردی، سپس لینک سایت و منبع اصلی.";
  }
  return `یک خروجی کوتاه بر اساس ${article.title} برای تبدیل مطالعه به یک تصمیم عملی.`;
}

function getCalendarItemsFromPublishing(language, fallbackArticle) {
  if (!publishingPlan?.queue?.length) {
    return [];
  }

  const tehranTodayStart = getTehranDayStartTimestamp();

  return [...publishingPlan.queue]
    .filter((item) => Date.parse(item.publishAt) >= tehranTodayStart)
    .sort((first, second) => Date.parse(first.publishAt) - Date.parse(second.publishAt))
    .slice(0, 8)
    .map((item) => {
      const article = getArticleBySlug(item.articleSlug) ?? fallbackArticle;
      const essay = getArticleEssay(article, language);

      return {
        article,
        dateLabel: formatPublicationDateTime(item.publishAt, language),
        channel: getPublishingLabel(publishingChannelLabels, item.channel, language),
        status: getPublishingLabel(
          publishingStatusLabels,
          getPublicationDisplayStatus(item),
          language,
        ),
        title: buildPublicationTitle(item, article, language),
        body: buildPublicationBody(item, article, essay, language),
      };
    });
}

function getCalendarItemsFromBlueprint(language, article, essay) {
  const dictionary = translations[language] ?? translations.fa;
  const blueprint = contentCalendarBlueprints[language] ?? contentCalendarBlueprints.fa;
  const summary = article.summary[language] ?? article.summary.en;

  return blueprint.map((item) => ({
    article,
    dateLabel: getContentCalendarDate(language, item.offsetDays),
    channel: item.channel,
    status: item.status,
    title: item.title(article, essay, summary, dictionary),
    body: item.body(article, essay, summary, dictionary),
  }));
}

function renderContentCalendar(language, article, essay) {
  if (!contentCalendarContainer || !article) {
    return;
  }

  const dictionary = translations[language] ?? translations.fa;
  const calendarItems = getCalendarItemsFromPublishing(language, article);
  const items = calendarItems.length > 0
    ? calendarItems
    : getCalendarItemsFromBlueprint(language, article, essay);

  contentCalendarContainer.innerHTML = items
    .map((item) => {
      return `
        <article class="content-calendar-item">
          <div class="content-calendar-meta">
            <span class="content-calendar-date">${escapeHtml(item.dateLabel)}</span>
            <div class="content-calendar-badges">
              <span class="content-calendar-channel">${escapeHtml(item.channel)}</span>
              <span class="content-calendar-status">${escapeHtml(item.status)}</span>
            </div>
          </div>
          <div class="content-calendar-copy">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
            <div class="content-calendar-footer">
              <span class="content-calendar-source">${escapeHtml(dictionary.articleSourceLabel)} · ${escapeHtml(getArticleCredit(item.article))}</span>
              <a class="article-card-action article-card-action-secondary content-calendar-link" href="${escapeHtml(item.article.url)}" target="_blank" rel="noreferrer">${escapeHtml(dictionary.articleReadLabel)}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function getArticleCategory(article) {
  const category = articleCategories.find((item) => item.id === article.category);
  if (!category) {
    throw new Error(`Missing article category: ${article.title}`);
  }
  return category;
}

function renderArticleArchiveCards(language) {
  const dictionary = translations[language] ?? translations.fa;
  return articleCatalog.map((article) => {
    const category = getArticleCategory(article);
    const summary = article.summary[language] ?? article.summary.en;
    const pageUrl = getArticlePageUrl(article, language);
    const searchText = [article.title, article.author, article.source,
      ...Object.values(article.tags ?? {}).flat(),
      ...Object.values(article.summary ?? {})].join(" ").toLowerCase();
    return `
          <article class="article-card" data-article-topic="${category.id}" data-search-text="${escapeHtml(searchText)}">
            <div>
              <span class="article-category-label">${escapeHtml(category.label[language])}</span>${getArticleContentTypeLabel(article, language) ? ` <span class="article-content-type-label">${escapeHtml(getArticleContentTypeLabel(article, language))}</span>` : ""}
              <h3 dir="ltr"><a href="${escapeHtml(pageUrl)}">${escapeHtml(article.title)}</a></h3>
              <p>${escapeHtml(summary)}</p>
            </div>
            <div class="article-card-footer">
              <span class="article-source">${escapeHtml(getArticleCredit(article))}</span>
              <div class="article-card-links">
                <a class="article-card-action article-card-action-primary" href="${escapeHtml(pageUrl)}">${escapeHtml(dictionary.articleArchiveReadOnSiteLabel)}</a>
                <a class="article-card-action article-card-action-secondary" href="${escapeHtml(article.url)}" target="_blank" rel="noreferrer">${escapeHtml(dictionary.articleReadLabel)}</a>
              </div>
            </div>
          </article>`;
  }).join("");
}

function renderArticleFilters(language) {
  const dictionary = translations[language] ?? translations.fa;
  const categories = [
    { id: "all", label: { [language]: dictionary.articleAllTopicsLabel } },
    ...articleCategories,
  ];
  return categories.map((category) => {
    const count = articleCatalog.filter((article) => category.id === "all" || article.category === category.id).length;
    return `<button class="article-topic-filter" type="button" data-article-category="${category.id}" aria-controls="article-archive-list" aria-pressed="${category.id === selectedArticleCategory}">
      <span>${escapeHtml(category.label[language])}</span>
      <span class="article-topic-count">${count.toLocaleString(language)}</span>
    </button>`;
  }).join("");
}

function filterArticleArchive(categoryId, language) {
  if (categoryId !== "all" && !articleCategories.some((category) => category.id === categoryId)) {
    return;
  }
  selectedArticleCategory = categoryId;
  window.history.replaceState({ ...window.history.state, articleCategory: categoryId }, "");
  let count = 0;
  const query = articleSearchQuery.trim().toLowerCase();
  articleListContainer?.querySelectorAll("[data-article-topic]").forEach((card) => {
    const matchesCategory = categoryId === "all" || card.dataset.articleTopic === categoryId;
    const matchesQuery = !query || (card.dataset.searchText ?? "").includes(query);
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) count += 1;
  });
  articleFiltersContainer?.querySelectorAll("[data-article-category]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.articleCategory === categoryId));
  });
  if (articleResultsStatus) {
    const dictionary = translations[language] ?? translations.fa;
    const label = articleCategories.find((category) => category.id === categoryId)?.label[language]
      ?? dictionary.articleAllTopicsLabel;
    const countLabel = dictionary.articleCountLabel.replace("{count}", count.toLocaleString(language));
    articleResultsStatus.innerHTML = `<span class="sr-only">${escapeHtml(label)}: </span>${escapeHtml(countLabel)}`;
  }
}

function renderArticles(language) {
  if (!dailyArticleContainer || !articleListContainer || !articleCatalog.length) {
    return;
  }

  const dictionary = translations[language] ?? translations.fa;
  const dailyIndex = getDailyArticleIndex();
  const featuredIndex = selectedArticleIndex ?? dailyIndex;
  const dailyArticle = articleCatalog[featuredIndex];
  const dailySummary = dailyArticle.summary[language] ?? dailyArticle.summary.en;
  if (!articleEssays) {
    loadArticleEssays().then((data) => {
      if (data) renderArticles(html.lang || language);
    });
  }
  const dailyEssay = getArticleEssay(dailyArticle, language);
  const shareUrl = getArticleShareUrl(dailyArticle, language);
  const articleKicker =
    featuredIndex === dailyIndex ? dictionary.articleTodayLabel : dictionary.articleSelectedLabel;

  dailyArticleContainer.innerHTML = `
    <div class="daily-article-main">
      <p class="article-kicker">${escapeHtml(articleKicker)}${getArticleContentTypeLabel(dailyArticle, language) ? ` · ${escapeHtml(getArticleContentTypeLabel(dailyArticle, language))}` : ""}</p>
      <div class="article-title-row" id="daily-article-reader">
        <h3 class="article-title" dir="ltr">${escapeHtml(dailyArticle.title)}</h3>
        <button class="article-share-button" type="button" aria-label="${escapeHtml(dictionary.articleShareLabel)}" title="${escapeHtml(dictionary.articleShareLabel)}" data-article-share="${featuredIndex}" data-share-url="${escapeHtml(shareUrl)}">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <path d="m8.59 13.51 6.83 3.98"></path>
            <path d="m15.41 6.51-6.82 3.98"></path>
          </svg>
        </button>
      </div>
      <div class="article-meta-line">
        <p>
          <span>${escapeHtml(getArticleCredit(dailyArticle))}</span>
          <span>${escapeHtml(getTehranDate(language))}</span>
        </p>
        <div class="article-actions">
          <a class="button primary" href="${escapeHtml(dailyArticle.url)}" target="_blank" rel="noreferrer">${escapeHtml(dictionary.articleReadLabel)}</a>
        </div>
      </div>
      <p class="share-status" data-article-share-status aria-live="polite"></p>
      <p class="article-summary">${escapeHtml(dailySummary)}</p>
      <div class="article-tags">${renderArticleTags(dailyArticle, language)}</div>
      <div class="article-body" id="daily-article-body">
        <p class="article-section-label">${escapeHtml(dictionary.articleOnSiteLabel)}</p>
        <p class="article-translation-note">${escapeHtml(dictionary.articleTranslationNote)}</p>
        ${renderParagraphs(dailyEssay.paragraphs)}
        ${renderArticleAdvice(dailyEssay.advice, dictionary.articleAdviceLabel)}
        <div class="article-takeaways">
          <p class="article-section-label">${escapeHtml(dictionary.articleTakeawaysLabel)}</p>
          <ul>${renderTakeaways(dailyEssay.takeaways)}</ul>
        </div>
        ${renderArticleFeedback(dailyArticle, language)}
        <p class="article-note">${escapeHtml(dictionary.articleCopyrightNote)}</p>
      </div>
    </div>
  `;

  articleListContainer.innerHTML = renderArticleArchiveCards(language);
  if (articleFiltersContainer) {
    articleFiltersContainer.innerHTML = renderArticleFilters(language);
    articleFiltersContainer.setAttribute("aria-label", dictionary.articleBrowseTopicsLabel);
    articleFiltersContainer.hidden = false;
  }
  if (articleSearchInput) {
    articleSearchInput.setAttribute("aria-label", dictionary.articleSearchLabel);
    articleSearchInput.placeholder = dictionary.articleSearchPlaceholder;
  }
  filterArticleArchive(selectedArticleCategory, language);
}

function scrollToArticleStart(behavior = "smooth") {
  const target = document.querySelector("#daily-article-reader");
  const header = document.querySelector(".site-header");

  if (!target) {
    return;
  }

  const headerOffset =
    header && getComputedStyle(header).position === "sticky"
      ? header.getBoundingClientRect().height + 18
      : 18;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior,
  });
}

function settleArticleStartScroll() {
  scrollToArticleStart("auto");
  requestAnimationFrame(() => scrollToArticleStart("auto"));
  [160, 500, 1000].forEach((delay) => {
    setTimeout(() => scrollToArticleStart("auto"), delay);
  });
  window.addEventListener("load", () => scrollToArticleStart("auto"), { once: true });
}

function showArticle(index, options = {}) {
  if (!Number.isInteger(index) || !articleCatalog[index]) {
    return;
  }

  const language = html.lang || getInitialLanguage();

  selectedArticleIndex = index;
  renderArticles(language);
  updateSeoMetadata(language);

  if (options.updateUrl) {
    updateArticleUrl(articleCatalog[index], language);
  }

  if (options.scroll) {
    scrollToArticleStart();
  }
}

const advisorCategoryCues = {
  ideas: ["ایده", "اعتبارسنجی", "فرضیه", "آزمایش بازار", "idea", "validate", "validation", "hypothesis", "فكرة", "التحقق", "فرضية"],
  product: ["محصول", "کاربر", "مصاحبه", "نیاز مشتری", "product", "user", "interview", "usage", "المنتج", "المستخدم", "مقابلة"],
  growth: ["رشد", "فروش", "مشتری", "جذب مشتری", "بازاریابی", "درآمد", "نگهداشت", "growth", "sales", "customer", "customer acquisition", "retention", "marketing", "النمو", "المبيعات", "العملاء", "اكتساب العملاء"],
  funding: ["سرمایه", "سرمایه گذار", "سهام", "ارزش گذاری", "funding", "investor", "equity", "fundraising", "التمويل", "المستثمر", "الأسهم"],
  building: ["ساخت شرکت", "راه اندازی", "شروع کسب", "بنیانگذار", "فرایند", "company building", "founder", "launch", "process", "بناء الشركة", "تأسيس", "عملية"],
  leadership: ["تیم", "مدیریت", "تمرکز", "استخدام", "اولویت", "اختلاف", "team", "leadership", "focus", "hiring", "priority", "disagreement", "الفريق", "القيادة", "التركيز", "التوظيف"],
};

const advisorIntentBoosts = [
  {
    concepts: [
      ["مشتری", "customer", "customers", "العملاء"],
      ["پیدا", "جذب", "اولین", "first", "find", "get", "acquire", "اجد", "العثور", "اوائل", "الاوائل", "اكتساب"],
    ],
    title: "How to Get Your First Customers",
    bonus: 8,
  },
];

const advisorStopWords = new Set([
  "برای", "چطور", "چگونه", "دارم", "داریم", "کردن", "کنم", "کنیم", "نیست", "است", "این", "اون", "باید", "اما", "درباره", "میشه", "میشود", "مشکل", "مسئله", "سوال", "استارتاپ", "شرکت",
  "the", "and", "for", "with", "how", "what", "why", "our", "your", "that", "this", "from", "have", "about", "problem", "challenge", "startup", "company", "business",
  "كيف", "ماذا", "لماذا", "على", "إلى", "عند", "هذه", "هذا", "لدينا", "مشكلة", "سؤال", "شركة",
]);

function normalizeAdvisorText(value) {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[\u200c\u200d]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function getAdvisorTokens(value) {
  return [...new Set(normalizeAdvisorText(value).split(/\s+/).filter(
    (token) => token.length >= 3 && !advisorStopWords.has(token),
  ))];
}

function advisorTokenMatches(left, right) {
  if (left === right) return true;
  const shorter = left.length < right.length ? left : right;
  const longer = left.length < right.length ? right : left;
  return shorter.length >= 4 && longer.length - shorter.length <= 4 && longer.startsWith(shorter);
}

function countAdvisorMatches(queryTokens, value) {
  const contentTokens = getAdvisorTokens(value);
  return queryTokens.filter((queryToken) => contentTokens.some(
    (contentToken) => advisorTokenMatches(queryToken, contentToken),
  )).length;
}

function rankAdvisorArticles(query, limit = 3) {
  const queryTokens = getAdvisorTokens(query);
  if (!queryTokens.length) return [];

  const categoryScores = Object.fromEntries(Object.entries(advisorCategoryCues).map(([id, cues]) => {
    const matches = cues.filter((cue) => {
      const cueTokens = getAdvisorTokens(cue);
      return cueTokens.length && cueTokens.every((token) => queryTokens.some(
        (queryToken) => advisorTokenMatches(token, queryToken),
      ));
    }).length;
    return [id, Math.min(matches * 3, 9)];
  }));

  return articleCatalog.map((article, index) => {
    const tags = Object.values(article.tags).flat();
    const summaries = Object.values(article.summary).join(" ");
    const tagMatches = tags.filter((tag) => countAdvisorMatches(queryTokens, tag) > 0).length;
    const intentBonus = advisorIntentBoosts.reduce((bonus, intent) => {
      if (intent.title !== article.title) return bonus;
      const matches = intent.concepts.every((alternatives) => alternatives.some((term) =>
        getAdvisorTokens(term).some((token) => queryTokens.some((queryToken) =>
          advisorTokenMatches(token, queryToken),
        )),
      ));
      return bonus + (matches ? intent.bonus : 0);
    }, 0);
    const score = (categoryScores[article.category] ?? 0)
      + Math.min(tagMatches, 3) * 4
      + Math.min(countAdvisorMatches(queryTokens, article.title), 3) * 2
      + Math.min(countAdvisorMatches(queryTokens, summaries), 4)
      + intentBonus;
    return { article, index, score };
  })
    .filter((result) => result.score >= 3)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit);
}

function appendAdvisorMessage(message, className) {
  const node = document.createElement("div");
  node.className = `article-advisor-message ${className}`;
  node.textContent = message;
  advisorLog.append(node);
  return node;
}

function renderAdvisorReply(results, language) {
  const dictionary = translations[language] ?? translations.fa;
  if (!results.length) {
    appendAdvisorMessage(dictionary.advisorNoMatch, "article-advisor-message-guide");
    return;
  }

  const reply = document.createElement("div");
  reply.className = "article-advisor-message article-advisor-message-guide";
  const intro = document.createElement("p");
  intro.textContent = dictionary.advisorMatches;
  reply.append(intro);
  const list = document.createElement("ol");
  list.className = "article-advisor-results";

  for (const { article } of results) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = getArticlePageUrl(article, language);
    link.textContent = article.title;
    const topic = document.createElement("span");
    topic.className = "article-advisor-topic";
    topic.textContent = `${dictionary.advisorTopic}: ${getArticleCategory(article).label[language]}`;
    const summary = document.createElement("p");
    summary.textContent = article.summary[language] ?? article.summary.en;
    item.append(link, topic, summary);
    list.append(item);
  }

  const refine = document.createElement("p");
  refine.className = "article-advisor-refine";
  refine.textContent = dictionary.advisorRefine;
  reply.append(list, refine);
  advisorLog.append(reply);
}

function resetAdvisorConversation(language) {
  if (!advisorLog) return;
  advisorLog.replaceChildren();
  appendAdvisorMessage(translations[language].advisorGreeting, "article-advisor-message-guide");
  if (advisorInput) advisorInput.value = "";
  if (advisorError) advisorError.textContent = "";
}

function applyLanguage(language) {
  const selectedLanguage = translations[language] ? language : "fa";
  const dictionary = translations[selectedLanguage];
  const previousLanguage = html.lang;

  html.lang = selectedLanguage;
  html.dir = selectedLanguage === "en" ? "ltr" : "rtl";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (key && dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  if (previousLanguage !== selectedLanguage) {
    resetAdvisorConversation(selectedLanguage);
  }

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.lang === selectedLanguage),
    );
  });

  if (copyStatus) {
    copyStatus.textContent = "";
  }

  renderArticles(selectedLanguage);

  if (selectedArticleIndex !== null) {
    updateArticleUrl(articleCatalog[selectedArticleIndex], selectedLanguage, "replace");
  } else {
    const pageUrl = new URL(getLanguagePageUrl(selectedLanguage));
    pageUrl.hash = window.location.hash;
    if (pageUrl.origin === window.location.origin) {
      window.history.replaceState(window.history.state, "", pageUrl);
    }
  }

  updateSeoMetadata(selectedLanguage);

  localStorage.setItem("site-language", selectedLanguage);
}

async function shareArticle(index) {
  const article = articleCatalog[index];

  if (!article) {
    return;
  }

  const language = html.lang || "fa";
  const dictionary = translations[language] ?? translations.fa;
  const shareUrl = getArticleShareUrl(article, language);
  const shareStatus = dailyArticleContainer?.querySelector("[data-article-share-status]");
  const shareData = {
    title: article.title,
    text: `${dictionary.articleShareText} ${article.title}`,
    url: shareUrl,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareUrl);
    }

    if (shareStatus) {
      shareStatus.textContent = dictionary.articleShareSuccess;
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      if (shareStatus) {
        shareStatus.textContent = dictionary.articleShareSuccess;
      }
    } catch {
      if (shareStatus) {
        shareStatus.textContent = `${dictionary.articleShareManualLabel} ${shareUrl}`;
      }
    }
  }
}

function saveArticleFeedbackChoice(root, choice) {
  const language = html.lang || "fa";
  const dictionary = translations[language] ?? translations.fa;

  try {
    localStorage.setItem(root.dataset.feedbackKey, choice);
  } catch {
    // Feedback still works when local storage is unavailable.
  }

  root.querySelectorAll("[data-feedback-choice]").forEach((button) => {
    const isSelected = button.dataset.feedbackChoice === choice;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  const status = root.querySelector("[data-feedback-status]");
  if (status) {
    status.textContent = dictionary.articleFeedbackSaved;
  }
}

function submitArticleFeedback(form) {
  const root = form.closest("[data-article-feedback]");
  const messageField = form.querySelector("[data-feedback-message]");
  const status = root?.querySelector("[data-feedback-status]");
  const language = html.lang || "fa";
  const dictionary = translations[language] ?? translations.fa;
  const message = messageField?.value.trim() ?? "";

  if (!root || !message) {
    if (status) {
      status.textContent = dictionary.articleFeedbackEmpty;
    }
    messageField?.focus();
    return;
  }

  const subject = `${root.dataset.feedbackTitle} | ${dictionary.articleFeedbackSubject}`;
  const body = `${message}\n\n${root.dataset.feedbackUrl}`;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  if (status) {
    status.textContent = dictionary.articleFeedbackEmailHint;
  }

  window.location.href = mailto;
}

copyEmailButton?.addEventListener("click", async () => {
  const dictionary = translations[html.lang] ?? translations.fa;

  try {
    await navigator.clipboard.writeText(email);
    if (copyStatus) {
      copyStatus.textContent = dictionary.copySuccess;
    }
  } catch {
    if (copyStatus) {
      copyStatus.textContent = dictionary.copyFallback;
    }
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

function submitAdvisorQuery(event) {
  event.preventDefault();
  if (!advisorLog || !advisorInput) return;

  const language = html.lang || "fa";
  const query = advisorInput.value.trim();
  if (!query) {
    if (advisorError) advisorError.textContent = translations[language].advisorEmpty;
    advisorInput.focus();
    return;
  }

  if (advisorError) advisorError.textContent = "";
  const userMessage = appendAdvisorMessage(query, "article-advisor-message-user");
  renderAdvisorReply(rankAdvisorArticles(query), language);
  while (advisorLog.children.length > 7) {
    advisorLog.children[1].remove();
  }
  advisorLog.scrollTop += userMessage.getBoundingClientRect().top
    - advisorLog.getBoundingClientRect().top - 8;
  advisorInput.value = "";
}

articleAdvisor?.addEventListener("submit", submitAdvisorQuery);
articleAdvisor?.querySelector("[data-advisor-submit]")?.addEventListener("click", submitAdvisorQuery);

dailyArticleContainer?.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const shareButton = target?.closest("[data-article-share]");

  if (shareButton) {
    shareArticle(Number(shareButton.dataset.articleShare));
    return;
  }

  const feedbackChoice = target?.closest("[data-feedback-choice]");

  if (feedbackChoice) {
    const feedbackRoot = feedbackChoice.closest("[data-article-feedback]");
    if (feedbackRoot) {
      saveArticleFeedbackChoice(feedbackRoot, feedbackChoice.dataset.feedbackChoice);
    }
  }
});

dailyArticleContainer?.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement
    ? event.target.closest("[data-article-feedback-form]")
    : null;

  if (!form) {
    return;
  }

  event.preventDefault();
  submitArticleFeedback(form);
});

articleFiltersContainer?.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-article-category]")
    : null;
  if (button) {
    filterArticleArchive(button.dataset.articleCategory, html.lang || "fa");
  }
});

articleSearchInput?.addEventListener("input", () => {
  articleSearchQuery = articleSearchInput.value;
  filterArticleArchive(selectedArticleCategory, html.lang || "fa");
});

articleListContainer?.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const selectButton = target?.closest("[data-article-select]");

  if (!selectButton) {
    return;
  }

  const index = Number(selectButton.dataset.articleSelect);

  if (!Number.isInteger(index) || !articleCatalog[index]) {
    return;
  }

  showArticle(index, { scroll: true, updateUrl: true });
});

async function initializeSite() {
  await Promise.all([loadContentOverrides(), loadArticleCatalog()]);

  const savedCategory = window.history.state?.articleCategory;
  if (articleCategories.some((category) => category.id === savedCategory)) {
    selectedArticleCategory = savedCategory;
  }

  const articleIndexFromUrl = getArticleIndexFromUrl();

  if (articleIndexFromUrl !== null) {
    selectedArticleIndex = articleIndexFromUrl;
  }

  applyLanguage(getInitialLanguage());

  if (
    articleIndexFromUrl !== null &&
    ["#daily-article-reader", "#daily-article-body"].includes(window.location.hash)
  ) {
    settleArticleStartScroll();
  }
}

initializeSite();
