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

const articleCatalog = [
  {
    "title": "Persuade xor Discover",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2009",
    "url": "https://paulgraham.com/discover.html",
    "tags": {
      "fa": [
        "یادداشت تصمیم",
        "گزارش آزمایش",
        "یادگیری تیم"
      ],
      "en": [
        "decision memos",
        "experiment reports",
        "team learning"
      ],
      "ar": [
        "مذكرات القرار",
        "تقارير التجارب",
        "تعلم الفريق"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره نوشتن برای کشف، همراه با مثال مستقل برای تبدیل گزارش آزمایش محصول به یک تصمیم قابل پیگیری.",
      "en": "A brief adaptation on writing to discover, with an independent example of turning a product experiment report into a decision the team can follow up.",
      "ar": "معالجة موجزة للكتابة بهدف الاكتشاف، مع مثال مستقل لتحويل تقرير تجربة منتج إلى قرار يمكن للفريق متابعته."
    },
    "seoTitle": {
      "fa": "نوشتن برای کشف؛ گزارش آزمایش را به تصمیم تبدیل کنیم",
      "en": "Persuade xor Discover | Turn Experiment Reports into Decisions",
      "ar": "الكتابة للاكتشاف؛ تحويل تقرير التجربة إلى قرار"
    }
  },
  {
    "title": "A Project of One's Own",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2021",
    "url": "https://paulgraham.com/own.html",
    "tags": {
      "fa": [
        "پروژه شخصی",
        "نمونه اولیه",
        "اعتبارسنجی تقاضا"
      ],
      "en": [
        "personal projects",
        "prototypes",
        "demand validation"
      ],
      "ar": [
        "مشاريع شخصية",
        "نماذج أولية",
        "اختبار الطلب"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره حس مالکیت بر کار، همراه با تمرین مستقل برای بررسی اینکه یک ابزار شخصی چه زمانی ارزش تبدیل‌شدن به محصول را دارد.",
      "en": "A brief adaptation on ownership of work, with an independent exercise for deciding when a personal tool deserves to become a product.",
      "ar": "معالجة موجزة للشعور بملكية العمل، مع تمرين مستقل لتحديد متى تستحق أداة شخصية أن تتحول إلى منتج."
    },
    "seoTitle": {
      "fa": "پروژه‌ای از آن خود؛ از ابزار شخصی تا تصمیم محصول",
      "en": "A Project of One’s Own | From Personal Tool to Product Decision",
      "ar": "مشروع خاص بك؛ من أداة شخصية إلى قرار منتج"
    }
  },
  {
    "title": "Keep Your Identity Small",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2009",
    "url": "https://paulgraham.com/identity.html",
    "tags": {
      "fa": [
        "تصمیم‌گیری تیمی",
        "فرضیه محصول",
        "بازنگری تصمیم"
      ],
      "en": [
        "team decisions",
        "product hypotheses",
        "decision review"
      ],
      "ar": [
        "قرارات الفريق",
        "فرضيات المنتج",
        "مراجعة القرار"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره اثر هویت بر گفت‌وگو، همراه با تمرینی مستقل برای تبدیل اختلاف بر سر مسیر محصول به یک تصمیم قابل‌آزمون.",
      "en": "A brief adaptation on identity and discussion, followed by an independent exercise for turning a product disagreement into a testable decision.",
      "ar": "معالجة موجزة لأثر الهوية في النقاش، يتبعها تمرين مستقل لتحويل خلاف حول مسار المنتج إلى قرار قابل للاختبار."
    }
  },
  {
    "title": "Great Hackers",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2004",
    "url": "https://paulgraham.com/gh.html",
    "tags": {
      "fa": [
        "استخدام فنی",
        "همکاری تیمی",
        "ارزیابی مهارت"
      ],
      "en": [
        "technical hiring",
        "team collaboration",
        "skill assessment"
      ],
      "ar": [
        "التوظيف التقني",
        "تعاون الفريق",
        "تقييم المهارات"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از شناخت توانایی برنامه‌نویسان، همراه با تمرین مستقل برای طراحی یک جلسه همکاری فنی و تصمیم استخدام مبتنی بر شواهد.",
      "en": "A brief adaptation on recognizing programming ability, followed by an independent exercise for a technical collaboration session and an evidence-based hiring decision.",
      "ar": "معالجة موجزة للتعرف على قدرة المبرمجين، يتبعها تمرين مستقل لتصميم جلسة تعاون تقني وقرار توظيف يستند إلى الأدلة."
    }
  },
  {
    "title": "Design and Research",
    "category": "product",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2003",
    "url": "https://paulgraham.com/desres.html",
    "tags": {
      "fa": [
        "طراحی محصول",
        "درخواست مشتری",
        "آزمون کاربردپذیری"
      ],
      "en": [
        "product design",
        "customer requests",
        "usability testing"
      ],
      "ar": [
        "تصميم المنتج",
        "طلبات العملاء",
        "اختبار الاستخدام"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره طراحی برای نیاز کاربر، همراه با تمرین مستقل برای بررسی درخواست گزارش در نرم‌افزار مدیریت موجودی.",
      "en": "A brief adaptation on designing for user needs, with an independent exercise for assessing a reporting request in inventory software.",
      "ar": "معالجة موجزة للتصميم وفق حاجة المستخدم، مع تمرين مستقل لفحص طلب تقرير في برنامج لإدارة المخزون."
    }
  },
  {
    "title": "You Weren't Meant to Have a Boss",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/boss.html",
    "tags": {
      "fa": [
        "اختیار عمل",
        "آزمایش محصول",
        "مسئولیت تیم"
      ],
      "en": [
        "initiative",
        "product experiments",
        "team ownership"
      ],
      "ar": [
        "المبادرة",
        "تجارب المنتج",
        "مسؤولية الفريق"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره اختیار عمل در محیط کار، همراه با تمرین مستقل برای واگذاری یک آزمایش محصول با مرز تصمیم، مسئول و معیار روشن.",
      "en": "A brief adaptation on initiative at work, followed by an independent exercise in delegating a product experiment with clear boundaries, ownership, and evidence.",
      "ar": "معالجة موجزة للمبادرة في العمل، يتبعها تمرين مستقل لتفويض تجربة منتج بحدود واضحة ومسؤول ومعيار قابل للفحص."
    }
  },
  {
    "title": "Why There Aren't More Googles",
    "category": "ideas",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/googles.html",
    "tags": {
      "fa": [
        "ارزیابی ایده",
        "شواهد محصول",
        "آزمون فرضیه"
      ],
      "en": [
        "idea evaluation",
        "product evidence",
        "hypothesis testing"
      ],
      "ar": [
        "تقييم الأفكار",
        "أدلة المنتج",
        "اختبار الفرضيات"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره دشواری ارزیابی ایده‌های ناآشنا، همراه با تمرین مستقل برای تبدیل مخالفت به آزمون محصول در یک کارگاه تعمیرات.",
      "en": "A brief adaptation on evaluating unfamiliar ideas, with an independent repair-workshop exercise for turning objections into product tests.",
      "ar": "معالجة موجزة لصعوبة تقييم الأفكار غير المألوفة، مع تمرين مستقل في ورشة إصلاح لتحويل الاعتراضات إلى اختبارات للمنتج."
    }
  },
  {
    "title": "The High-Res Society",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/highres.html",
    "tags": {
      "fa": [
        "اختیار تصمیم",
        "زمان انتظار",
        "هماهنگی تیم"
      ],
      "en": [
        "decision authority",
        "waiting time",
        "team coordination"
      ],
      "ar": [
        "صلاحية القرار",
        "وقت الانتظار",
        "تنسيق الفريق"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره سرعت تیم‌های کوچک، همراه با تمرین مستقل برای تعیین اختیار تصمیم، اندازه‌گیری زمان انتظار و بهبود راه‌اندازی حساب مشتری.",
      "en": "A brief adaptation about small-team speed, with an independent exercise on decision authority, waiting time, and customer account setup.",
      "ar": "معالجة موجزة لسرعة الفرق الصغيرة، مع تمرين مستقل لتحديد صلاحية القرار وقياس الانتظار وتحسين إعداد حساب العميل."
    }
  },
  {
    "title": "The Power of the Marginal",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2006",
    "url": "https://paulgraham.com/marginal.html",
    "tags": {
      "fa": [
        "تیم کوچک",
        "آزمایش محصول",
        "اعتماد مشتری"
      ],
      "en": [
        "small teams",
        "product experiments",
        "customer trust"
      ],
      "ar": [
        "فرق صغيرة",
        "تجارب المنتج",
        "ثقة العملاء"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره فرصت تیم‌های بیرون از جریان اصلی، همراه با تمرین مستقل برای آزمودن ابزار سفارش چاپ و تشخیص مانع اعتماد از نقص محصول.",
      "en": "A brief adaptation about opportunities for outsiders, with an independent exercise for testing a print-order tool and separating trust barriers from product defects.",
      "ar": "معالجة موجزة لفرص الفرق خارج التيار السائد، مع تمرين مستقل لاختبار أداة لطلبات الطباعة والتمييز بين عوائق الثقة وعيوب المنتج."
    }
  },
  {
    "title": "A Student's Guide to Startups",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2006",
    "url": "https://paulgraham.com/mit.html",
    "tags": {
      "fa": [
        "پروژه دانشجویی",
        "آزمایش کاربرد",
        "همکاری تیمی"
      ],
      "en": [
        "student projects",
        "usage experiments",
        "team collaboration"
      ],
      "ar": [
        "مشاريع طلابية",
        "تجارب الاستخدام",
        "التعاون داخل الفريق"
      ]
    },
    "summary": {
      "fa": "برداشت کوتاه از مقاله‌ای درباره شروع کارآفرینی در دوران دانشجویی، همراه با راهنمای مستقل برای آزمایش یک ابزار امانت تجهیزات و تصمیم درباره ادامه آن.",
      "en": "A brief adaptation about student entrepreneurship, followed by an independent guide to testing an equipment-loan tool and deciding whether to continue.",
      "ar": "معالجة موجزة لمقالة عن ريادة الأعمال أثناء الدراسة، يتبعها دليل مستقل لاختبار أداة لإعارة المعدات واتخاذ قرار بشأن استمرارها."
    }
  },
  {
    "title": "The Submarine",
    "category": "growth",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2005",
    "url": "https://paulgraham.com/submarine.html",
    "tags": {
      "fa": [
        "روابط عمومی",
        "سنجش جذب",
        "آزمایش کمپین"
      ],
      "en": [
        "public relations",
        "acquisition measurement",
        "campaign experiments"
      ],
      "ar": [
        "العلاقات العامة",
        "قياس الاستقطاب",
        "تجارب الحملات"
      ]
    },
    "summary": {
      "fa": "برداشت کوتاه از نقش روابط عمومی در خبر، همراه با راهنمای مستقل برای طراحی یک آزمایش رسانه‌ای و پیگیری مسیر مخاطب تا استفاده از محصول.",
      "en": "A brief adaptation on public relations and news, followed by an independent guide to testing a media campaign and tracking the path to product use.",
      "ar": "معالجة موجزة لدور العلاقات العامة في الأخبار، يتبعها دليل مستقل لاختبار حملة إعلامية وتتبع المسار إلى استخدام المنتج."
    }
  },
  {
    "title": "How to Write Usefully",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2020",
    "url": "https://paulgraham.com/useful.html",
    "tags": {
      "fa": [
        "یادداشت تصمیم",
        "هماهنگی تیم",
        "ثبت فرضیه"
      ],
      "en": [
        "decision memos",
        "team coordination",
        "assumption tracking"
      ],
      "ar": [
        "مذكرات القرار",
        "تنسيق الفريق",
        "تسجيل الافتراضات"
      ]
    },
    "summary": {
      "fa": "برداشت کوتاه از نوشتن مفید، همراه با تمرین مستقل برای تبدیل اختلاف فروش و محصول به یادداشت تصمیم، مسئول اجرا و زمان بازبینی.",
      "en": "A brief adaptation on useful writing, with an independent exercise for turning a sales–product disagreement into a decision memo with an owner and review date.",
      "ar": "معالجة موجزة عن الكتابة المفيدة، مع تمرين مستقل لتحويل خلاف المبيعات والمنتج إلى مذكرة قرار لها مسؤول وموعد مراجعة."
    }
  },
  {
    "title": "What I've Learned from Users",
    "category": "product",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2022",
    "url": "https://paulgraham.com/users.html",
    "tags": {
      "fa": [
        "تشخیص مسئله",
        "ریزش کاربر",
        "آزمون محصول"
      ],
      "en": [
        "problem diagnosis",
        "user abandonment",
        "product experiments"
      ],
      "ar": [
        "تشخيص المشكلة",
        "تسرب المستخدمين",
        "تجارب المنتج"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از یادگیری از کاربران، همراه با تمرین مستقل برای تشخیص علت رهاکردن محصول و طراحی یک آزمون قابل بررسی.",
      "en": "A brief adaptation on learning from users, followed by an independent exercise in diagnosing abandonment and designing a reviewable experiment.",
      "ar": "معالجة موجزة عن التعلم من المستخدمين، يتبعها تمرين مستقل لتشخيص ترك المنتج وتصميم تجربة قابلة للمراجعة."
    }
  },
  {
    "title": "Hiring is Obsolete",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2005",
    "url": "https://paulgraham.com/hiring.html",
    "tags": {
      "fa": [
        "شواهد توان تیم",
        "تحویل محصول",
        "تیم تازه‌کار"
      ],
      "en": [
        "team capability",
        "product delivery",
        "new teams"
      ],
      "ar": [
        "قدرة الفريق",
        "تسليم المنتج",
        "فرق جديدة"
      ]
    },
    "summary": {
      "fa": "برداشت کوتاه از مقاله، همراه با تمرین مستقل برای ثبت شواهد توان یک تیم تازه‌کار در تحویل و نگهداری محصول.",
      "en": "A brief adaptation with an independent exercise for documenting how a new team delivers and maintains a product.",
      "ar": "معالجة موجزة مع تمرين مستقل لتوثيق قدرة فريق جديد على تسليم منتج وصيانته."
    }
  },
  {
    "title": "Frighteningly Ambitious Startup Ideas",
    "category": "ideas",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2012",
    "url": "https://paulgraham.com/ambitious.html",
    "tags": {
      "fa": [
        "انتخاب مسئله",
        "آزمون تقاضا",
        "دامنه محصول"
      ],
      "en": [
        "problem selection",
        "demand testing",
        "product scope"
      ],
      "ar": [
        "اختيار المشكلة",
        "اختبار الطلب",
        "نطاق المنتج"
      ]
    },
    "summary": {
      "fa": "برداشت کوتاه از ایده مقاله، همراه با تمرین مستقل برای ارزیابی یک پایلوت خدماتی، هزینه اجرای آن و تصمیم ادامه یا توقف.",
      "en": "A brief adaptation with an independent exercise for evaluating a service pilot, its delivery costs, and a decision to continue or stop.",
      "ar": "معالجة موجزة مع تمرين مستقل لتقييم تجربة خدمية وتكلفة تنفيذها واتخاذ قرار الاستمرار أو التوقف."
    }
  },
  {
    "title": "The Python Paradox",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2004",
    "url": "https://paulgraham.com/pypar.html",
    "tags": {
      "fa": [
        "استخدام فنی",
        "شواهد مهارت",
        "طراحی مصاحبه"
      ],
      "en": [
        "technical hiring",
        "skill evidence",
        "interview design"
      ],
      "ar": [
        "التوظيف التقني",
        "أدلة المهارة",
        "تصميم المقابلات"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از یک ایده تاریخی درباره انتخاب ابزار، همراه با تمرین مستقل برای طراحی مصاحبه فنی و ثبت شواهد مهارت.",
      "en": "A brief adaptation of a historical idea about tool choice, with an independent exercise for designing technical interviews and recording evidence of skill.",
      "ar": "معالجة موجزة لفكرة تاريخية عن اختيار الأدوات، مع تمرين مستقل لتصميم المقابلات التقنية وتسجيل أدلة المهارة."
    }
  },
  {
    "title": "Why Startup Hubs Work",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2011",
    "url": "https://paulgraham.com/hubs.html",
    "tags": {
      "fa": [
        "شبکه حرفه‌ای",
        "حل مسئله",
        "ارزیابی همکاری"
      ],
      "en": [
        "professional networks",
        "problem solving",
        "evaluating collaboration"
      ],
      "ar": [
        "الشبكات المهنية",
        "حل المشكلات",
        "تقييم التعاون"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره نقش جامعه کارآفرینی، همراه با تمرین مستقل برای ارزیابی یک جلسه حل مسئله و پیگیری نتیجه آن.",
      "en": "A brief adaptation on startup communities, with an independent exercise for evaluating a problem-solving session and following through.",
      "ar": "معالجة موجزة لدور مجتمع الشركات الناشئة، مع تمرين مستقل لتقييم جلسة حل مشكلة ومتابعة نتيجتها."
    }
  },
  {
    "title": "Disconnecting Distraction",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/distraction.html",
    "tags": {
      "fa": [
        "تمرکز تیم",
        "پوشش پشتیبانی",
        "آزمایش فرایند"
      ],
      "en": [
        "team focus",
        "support coverage",
        "process experiments"
      ],
      "ar": [
        "تركيز الفريق",
        "تغطية الدعم",
        "تجارب العمل"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از مقاله درباره حواس‌پرتی، با حفظ یادداشت اصلاحی نویسنده و تمرین مستقل برای آزمایش زمان تمرکز در یک تیم کوچک.",
      "en": "A brief adaptation on distraction, preserving the author’s correction, with an independent exercise for testing focus time in a small team.",
      "ar": "معالجة موجزة لمقالة عن التشتت، مع توضيح تصحيح الكاتب وتمرين مستقل لاختبار وقت التركيز في فريق صغير."
    }
  },
  {
    "title": "Mean People Fail",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2014",
    "url": "https://paulgraham.com/mean.html",
    "tags": {
      "fa": [
        "مدیریت اختلاف",
        "بازخورد",
        "تصمیم انتشار"
      ],
      "en": [
        "disagreement",
        "feedback",
        "release decisions"
      ],
      "ar": [
        "إدارة الخلاف",
        "الملاحظات",
        "قرار الإطلاق"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره هزینه بدرفتاری در شرکت، همراه با تمرین مستقل برای رسیدگی به اختلاف و تصمیم انتشار محصول.",
      "en": "A brief adaptation on the cost of meanness in a company, with an independent exercise for handling disagreement and release decisions.",
      "ar": "معالجة موجزة لتكلفة سوء المعاملة في الشركة، مع تمرين مستقل لإدارة الخلاف واتخاذ قرار إطلاق المنتج."
    }
  },
  {
    "title": "Why Smart People Have Bad Ideas",
    "category": "ideas",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2005",
    "url": "https://paulgraham.com/bronze.html",
    "tags": {
      "fa": [
        "انتخاب مسئله",
        "مقایسه فرصت‌ها",
        "شواهد خرید"
      ],
      "en": [
        "problem selection",
        "opportunity comparison",
        "buying evidence"
      ],
      "ar": [
        "اختيار المشكلة",
        "مقارنة الفرص",
        "أدلة الشراء"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره فاصله توان ساختن و انتخاب مسئله، همراه با تمرین مستقل برای مقایسه سه فرصت پیش از تعهد تیم.",
      "en": "A brief adaptation on building ability and problem selection, followed by an independent exercise for comparing three opportunities before committing a team.",
      "ar": "معالجة موجزة للفارق بين القدرة على البناء واختيار المشكلة، يتبعها تمرين مستقل لمقارنة ثلاث فرص قبل التزام الفريق."
    }
  },
  {
    "title": "Six Principles for Making New Things",
    "category": "product",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/newthings.html",
    "tags": {
      "fa": [
        "نسخه اولیه",
        "دامنه محصول",
        "یادگیری از استفاده"
      ],
      "en": [
        "first release",
        "product scope",
        "learning from use"
      ],
      "ar": [
        "الإصدار الأول",
        "نطاق المنتج",
        "التعلم من الاستخدام"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از شش اصل ساختن چیزهای تازه، همراه با تمرین مستقل برای طراحی و ارزیابی یک نسخه اولیه محدود.",
      "en": "A brief adaptation of six principles for making new things, with an independent exercise for evaluating a limited first release.",
      "ar": "معالجة موجزة لستة مبادئ لصنع أشياء جديدة، مع تمرين مستقل لتقييم إصدار أول محدود."
    }
  },
  {
    "title": "Novelty and Heresy",
    "category": "ideas",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2019",
    "url": "https://paulgraham.com/nov.html",
    "tags": {
      "fa": [
        "فرض محصول",
        "آزمایش محدود",
        "شواهد مشتری"
      ],
      "en": [
        "product assumptions",
        "bounded experiments",
        "customer evidence"
      ],
      "ar": [
        "افتراضات المنتج",
        "تجارب محدودة",
        "أدلة العملاء"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از نوآوری و مخالفت با باورهای جاافتاده، همراه با تمرین مستقل برای سنجیدن یک فرض محصول پیش از سرمایه‌گذاری روی آن.",
      "en": "A brief adaptation on novelty and established beliefs, with an independent exercise for testing a product assumption before investing in it.",
      "ar": "معالجة موجزة للجديد والمعتقدات الراسخة، مع تمرين مستقل لاختبار افتراض عن المنتج قبل الاستثمار فيه."
    }
  },
  {
    "title": "What We Look for in Founders",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2010",
    "url": "https://paulgraham.com/founders.html",
    "tags": {
      "fa": [
        "هم‌بنیان‌گذار",
        "همکاری آزمایشی",
        "تصمیم مشترک"
      ],
      "en": [
        "cofounders",
        "trial collaboration",
        "shared decisions"
      ],
      "ar": [
        "الشركاء المؤسسون",
        "تعاون تجريبي",
        "قرارات مشتركة"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره ویژگی‌های بنیان‌گذاران، همراه با تمرین مستقل برای سنجیدن همکاری، پیگیری و تصمیم‌گیری مشترک پیش از شروع شرکت.",
      "en": "A brief adaptation on founder qualities, with an independent exercise for evaluating collaboration, follow-through, and shared decisions before starting a company.",
      "ar": "معالجة موجزة لصفات المؤسسين، مع تمرين مستقل لتقييم التعاون والمتابعة واتخاذ القرارات المشتركة قبل تأسيس الشركة."
    }
  },
  {
    "title": "How to Lose Time and Money",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2010",
    "url": "https://paulgraham.com/selfindulgence.html",
    "tags": {
      "fa": [
        "اولویت تیم",
        "خروجی قابل بررسی",
        "بازبینی کار"
      ],
      "en": [
        "team priorities",
        "reviewable outcomes",
        "work reviews"
      ],
      "ar": [
        "أولويات الفريق",
        "نتائج قابلة للمراجعة",
        "مراجعة العمل"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره کارهایی که ظاهر مفید دارند، همراه با تمرین مستقل برای بررسی خروجی جلسه‌ها، گزارش‌ها و درخواست‌های داخلی تیم.",
      "en": "A brief adaptation about apparently useful work, followed by an independent exercise for reviewing team meetings, reports, and internal requests.",
      "ar": "معالجة موجزة للعمل الذي يبدو مفيدا، مع تمرين مستقل لمراجعة نتائج اجتماعات الفريق وتقاريره وطلباته الداخلية."
    }
  },
  {
    "title": "Why to Start a Startup in a Bad Economy",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/badeconomy.html",
    "tags": {
      "fa": [
        "آزمایش تقاضا",
        "بودجه مشتری",
        "تصمیم پایلوت"
      ],
      "en": [
        "demand tests",
        "customer budgets",
        "pilot decisions"
      ],
      "ar": [
        "اختبار الطلب",
        "ميزانية العميل",
        "قرارات التجربة"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از مقاله‌ای درباره شروع شرکت در رکود، همراه با تمرین مستقل برای تفکیک نیاز مشتری از توان خرید و تعیین شرایط ادامه یک پایلوت.",
      "en": "A brief adaptation of an essay on starting during a downturn, followed by an independent exercise on separating customer need from buying capacity and setting pilot decision criteria.",
      "ar": "معالجة موجزة لمقال عن تأسيس شركة أثناء الركود، تتبعها تجربة مستقلة لفصل حاجة العميل عن قدرته على الشراء وتحديد شروط استمرار مشروع تجريبي."
    }
  },
  {
    "title": "The Airbnbs",
    "category": "product",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2020",
    "url": "https://paulgraham.com/airbnbs.html",
    "tags": {
      "fa": [
        "مشاهده مشتری",
        "آزمایش محصول",
        "ثبت شواهد"
      ],
      "en": [
        "customer observation",
        "product experiments",
        "evidence logs"
      ],
      "ar": [
        "ملاحظة العملاء",
        "تجارب المنتج",
        "تسجيل الأدلة"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه از تجربه بنیان‌گذاران Airbnb، همراه با راهنمای مستقل برای مشاهده کار مشتری، جداکردن واقعیت از تفسیر و سنجش یک تغییر محدود در محصول.",
      "en": "A brief adaptation of the Airbnb founders’ experience, followed by an independent guide to observing customer work, separating facts from interpretations, and evaluating a bounded product change.",
      "ar": "معالجة موجزة لتجربة مؤسسي Airbnb، تتبعها خطوات مستقلة لملاحظة عمل العميل وفصل الوقائع عن التفسير وتقييم تغيير محدود في المنتج."
    }
  },
  {
    "title": "The Other Half of \"Artists Ship\"",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2008",
    "url": "https://paulgraham.com/artistsship.html",
    "tags": {
      "fa": [
        "فرایند انتشار",
        "اختیار تصمیم",
        "بازبینی کنترل‌ها"
      ],
      "en": [
        "release process",
        "decision ownership",
        "reviewing controls"
      ],
      "ar": [
        "عملية الإطلاق",
        "صلاحية القرار",
        "مراجعة الضوابط"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره هزینه کنترل‌های سازمانی، همراه با راهنمای عملی مستقل برای ثبت صف انتشار، تعیین مسئول تصمیم و آزمایش یک مسیر محدود برای تغییرات برگشت‌پذیر.",
      "en": "A brief adaptation on the cost of organizational checks, followed by an independent guide to mapping a release queue, assigning decision ownership, and testing a bounded path for reversible changes.",
      "ar": "معالجة موجزة لتكلفة الضوابط التنظيمية، تتبعها خطوات مستقلة لرسم طابور الإطلاق وتحديد صاحب القرار وتجربة مسار محدود للتغييرات القابلة للتراجع."
    }
  },
  {
    "title": "Why to Not Not Start a Startup",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2007",
    "url": "https://paulgraham.com/notnot.html",
    "tags": {
      "fa": [
        "آمادگی بنیان‌گذار",
        "آزمایش محدود",
        "تصمیم شروع"
      ],
      "en": [
        "founder readiness",
        "bounded experiments",
        "starting decisions"
      ],
      "ar": [
        "استعداد المؤسس",
        "تجارب محدودة",
        "قرار البدء"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره تفکیک تردیدهای شروع، همراه با تمرین مستقل برای ساخت برگه شواهد، تعیین مرز آزمایش و تصمیم روشن درباره قدم بعدی.",
      "en": "A brief adaptation on separating doubts about starting, with an independent exercise for building an evidence sheet, bounding an experiment, and deciding the next step.",
      "ar": "معالجة موجزة حول تفكيك التردد قبل البدء، مع تمرين مستقل لإعداد ورقة أدلة وتحديد حدود التجربة واتخاذ قرار بشأن الخطوة التالية."
    }
  },
  {
    "title": "The Anatomy of Determination",
    "category": "leadership",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2009",
    "url": "https://paulgraham.com/determination.html",
    "tags": {
      "fa": [
        "انضباط اجرایی",
        "تعهدهای تیم",
        "بازبینی تصمیم"
      ],
      "en": [
        "execution discipline",
        "team commitments",
        "decision review"
      ],
      "ar": [
        "انضباط التنفيذ",
        "التزامات الفريق",
        "مراجعة القرار"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره عزم و انضباط، همراه با تمرین مستقل برای ثبت تعهدهای تیم، آشکارکردن وابستگی‌ها و تصمیم درباره کارهای عقب‌افتاده.",
      "en": "A brief adaptation on determination and discipline, with an independent exercise for recording team commitments, exposing dependencies, and deciding what to do with overdue work.",
      "ar": "معالجة موجزة حول العزم والانضباط، مع تمرين مستقل لتسجيل التزامات الفريق وكشف الاعتماد بين المهام واتخاذ قرار بشأن العمل المتأخر."
    }
  },
  {
    "title": "How to Present to Investors",
    "category": "funding",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2006",
    "url": "https://paulgraham.com/investors.html",
    "tags": {
      "fa": [
        "ارائه به سرمایه‌گذار",
        "وضوح پیام",
        "آزمون فهم"
      ],
      "en": [
        "investor presentation",
        "message clarity",
        "comprehension testing"
      ],
      "ar": [
        "عرض للمستثمرين",
        "وضوح الرسالة",
        "اختبار الفهم"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره روشن‌بودن ارائه، همراه با تمرین مستقل برای آزمودن برداشت مخاطب، ردیابی ادعاها و تبدیل ابهام‌های جلسه به کار مشخص.",
      "en": "A brief adaptation on presentation clarity, with an independent exercise for testing audience understanding, tracing claims, and turning meeting ambiguities into assigned work.",
      "ar": "معالجة موجزة حول وضوح العرض، مع تمرين مستقل لاختبار فهم الجمهور وتتبع الادعاءات وتحويل غموض الاجتماع إلى مهام محددة."
    }
  },
  {
    "title": "The Trouble with the Segway",
    "category": "product",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2009",
    "url": "https://paulgraham.com/segway.html",
    "tags": {
      "fa": [
        "پذیرش محصول",
        "محیط استفاده",
        "آزمون میدانی"
      ],
      "en": [
        "product adoption",
        "usage context",
        "field testing"
      ],
      "ar": [
        "تبني المنتج",
        "سياق الاستخدام",
        "اختبار ميداني"
      ]
    },
    "summary": {
      "fa": "برداشتی کوتاه درباره پذیرش اجتماعی محصول، همراه با تمرین مستقل برای آزمایش گزارش صوتی تعمیرکاران: مشاهده موقعیت استفاده، سنجش کیفیت گزارش و تعیین شرط ادامه آزمایش.",
      "en": "A short adaptation on social acceptance, followed by an independent field exercise for technician voice reports: observe usage context, check report quality, and set a continuation rule.",
      "ar": "معالجة موجزة حول القبول الاجتماعي، يتبعها تمرين مستقل لاختبار التقارير الصوتية للفنيين: مراقبة سياق الاستخدام وفحص جودة التقرير وتحديد شرط استمرار التجربة."
    }
  },
  {
    "title": "Holding a Program in One's Head",
    "category": "building",
    "author": "Paul Graham",
    "source": "Paul Graham",
    "year": "2007",
    "url": "https://paulgraham.com/head.html",
    "tags": {
      "fa": [
        "فهم محصول",
        "دوباره‌کاری",
        "مالکیت تصمیم"
      ],
      "en": [
        "product understanding",
        "rework",
        "decision ownership"
      ],
      "ar": [
        "فهم المنتج",
        "إعادة العمل",
        "مسؤولية القرار"
      ]
    },
    "summary": {
      "fa": "فهم مشترک پیش از تغییر محصول: اقتباسی کوتاه و تمرین مستقل برای تیم نرم‌افزار نوبت‌دهی؛ ثبت قواعد، سنجش اختلاف برداشت و تصمیم درباره دوباره‌کاری.",
      "en": "Understanding before changing a product: a short adaptation and an independent booking-software exercise covering rules, interpretation gaps, and rework decisions.",
      "ar": "الفهم قبل تعديل المنتج: معالجة موجزة وتمرين مستقل لفريق برنامج حجز المواعيد، لتسجيل القواعد وقياس اختلاف الفهم واتخاذ قرار بشأن إعادة العمل."
    }
  },
  {
    "title": "How To Pick A Startup Idea",
    "category": "ideas",
    "author": "Jon Xu",
    "source": "Y Combinator Startup Library",
    "year": "2026",
    "url": "https://www.ycombinator.com/library/Ri-how-to-pick-a-startup-idea",
    "tags": {
      "fa": [
        "انتخاب ایده",
        "مرجوعی سفارش",
        "تصمیم آزمایش"
      ],
      "en": [
        "idea selection",
        "order returns",
        "trial decisions"
      ],
      "ar": [
        "اختيار الفكرة",
        "مرتجعات الطلبات",
        "قرارات التجربة"
      ]
    },
    "summary": {
      "fa": "انتخاب ایده را به یک تصمیم قابل بررسی تبدیل کنید: اقتباسی کوتاه و تمرین مستقل درباره مرجوعی سفارش، با ثبت علت توقف، تعیین مسئول و تصمیم ادامه یا تغییر آزمایش.",
      "en": "Make an idea choice reviewable: a short adaptation and an independent order-returns exercise with stalled-case records, ownership, and a decision to continue or change the trial.",
      "ar": "حول اختيار الفكرة إلى قرار قابل للمراجعة: معالجة موجزة وتمرين مستقل حول مرتجعات الطلبات، يسجل أسباب التعطل والمسؤوليات وقرار استمرار التجربة أو تعديلها."
    }
  },
  {
    title: "Key Startup Metrics",
    category: "growth",
    author: "Tom Blomfield",
    source: "Y Combinator Startup Library",
    year: "2024",
    url: "https://www.ycombinator.com/library/KR-key-startup-metrics",
    tags: {
      fa: ["معیارهای استارتاپ", "ماندگاری", "باند مالی"],
      en: ["startup metrics", "retention", "runway"],
      ar: ["مقاييس الشركات الناشئة", "الاحتفاظ", "المدى المالي"],
    },
    summary: {
      fa: "برداشت آزاد از راهنمای تام بلامفیلد درباره انتخاب چند معیار روشن برای دیدن سلامت واقعی استارتاپ؛ درآمد، سوخت نقدی، runway و ماندگاری را به تصمیم‌های هفتگی وصل کنید.",
      en: "A free adaptation of Tom Blomfield's guide to choosing a small set of metrics that reveal startup health, then connecting revenue, burn, runway, and retention to weekly decisions.",
      ar: "معالجة حرة لدليل توم بلومفيلد حول اختيار مجموعة صغيرة من المقاييس التي تكشف صحة الشركة الناشئة وربط الإيراد والحرق والمدى المالي والاحتفاظ بقرارات أسبوعية.",
    },
  },
  {
    title: "A Word to the Resourceful",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2012",
    url: "https://paulgraham.com/word.html",
    tags: {
      fa: ["بررسی بازخورد", "تصمیم محصول", "پیگیری مشتری"],
      en: ["feedback review", "product decisions", "customer follow-up"],
      ar: ["مراجعة الملاحظات", "قرارات المنتج", "متابعة العملاء"],
    },
    summary: {
      fa: "از شنیدن نقد تا تصمیم قابل بررسی: اقتباسی کوتاه و تمرین مستقل برای یک نرم‌افزار خرید سازمانی؛ تفکیک گفته مشتری از برداشت تیم، تعیین آزمون و بستن حلقه پیگیری.",
      en: "From hearing feedback to a reviewable decision: a short adaptation and an independent procurement-software exercise separating customer statements, team interpretations, tests, and follow-up.",
      ar: "من سماع الملاحظات إلى قرار قابل للمراجعة: معالجة موجزة وتمرين مستقل لبرنامج مشتريات، يفصل كلام العميل عن تفسير الفريق والاختبار والمتابعة.",
    },
  },
  {
    title: "Early Work",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2020",
    url: "https://paulgraham.com/early.html",
    tags: {
      fa: ["نمونه اولیه", "ارزیابی محصول", "تحویل سفارش"],
      en: ["prototypes", "product evaluation", "order handoffs"],
      ar: ["النماذج الأولية", "تقييم المنتج", "تسليم الطلبات"],
    },
    summary: {
      fa: "نسخه اول را چگونه ارزیابی کنیم؟ اقتباسی کوتاه و تمرین مستقل تابلوی سفارش چاپخانه: تفکیک ظاهر از خطای تحویل، ثبت کمک پنهان و تعیین شرط ادامه آزمایش.",
      en: "How should a first version be evaluated? A short adaptation and an independent print-shop order-board exercise: separate appearance from handoff errors, log hidden assistance, and define the next trial decision.",
      ar: "كيف نقيم النسخة الأولى؟ معالجة موجزة وتمرين مستقل للوحة طلبات مطبعة: فصل المظهر عن أخطاء التسليم، وتسجيل المساعدة الخفية، وتحديد قرار التجربة التالية.",
    },
  },
  {
    title: "No Business Plan Survives First Contact With A Customer",
    category: "building",
    author: "Steve Blank",
    source: "Steve Blank",
    year: "2010",
    url: "https://steveblank.com/2010/11/01/no-business-plan-survives-first-contact-with-a-customer-%E2%80%93-the-5-2-billion-dollar-mistake/",
    tags: {
      fa: ["اعتبار فرض‌ها", "بازبینی بازار", "تصمیم اجرایی"],
      en: ["assumption freshness", "market review", "operating decisions"],
      ar: ["صلاحية الافتراضات", "مراجعة السوق", "قرارات التنفيذ"],
    },
    summary: {
      fa: "آیا شواهد برنامه هنوز معتبرند؟ اقتباسی کوتاه و تمرینی مستقل برای خدمت رزرو اتاق جلسه: تاریخ‌گذاری شواهد، تفکیک دلایل انصراف و تعیین شرط بازبینی پیش از توسعه.",
      en: "Is the evidence behind your plan still current? A short adaptation and an independent meeting-room booking exercise: date evidence, distinguish cancellation reasons, and set a review trigger before expanding.",
      ar: "هل ما زالت أدلة الخطة صالحة؟ معالجة موجزة وتمرين مستقل لخدمة حجز غرف الاجتماعات: تأريخ الأدلة، وفصل أسباب الإلغاء، وتحديد موعد مراجعة قبل التوسع.",
    },
  },
  {
    title: "How to Work Hard",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2021",
    url: "https://paulgraham.com/hwh.html",
    tags: {
      fa: ["کیفیت کار", "ظرفیت تیم", "بازکاری"],
      en: ["work quality", "team capacity", "rework"],
      ar: ["جودة العمل", "قدرة الفريق", "إعادة العمل"],
    },
    summary: {
      fa: "اقتباسی کوتاه درباره تلاش و کیفیت، همراه با تمرین مستقل برای تیم محصول: یک خطای ورود اطلاعات را تا رفع واقعی دنبال کنید و زمان بازکاری را کنار خروجی بسنجید.",
      en: "A short adaptation about effort and quality, with an independent product-team exercise: follow one data-import failure through to a verified fix and track rework alongside output.",
      ar: "معالجة موجزة عن الجهد والجودة، مع تمرين مستقل لفريق منتج: تابع خطأ استيراد بيانات حتى التحقق من إصلاحه، وسجل إعادة العمل بجانب المخرجات.",
    },
  },
  {
    title: "How to Convince Investors",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2013",
    url: "https://paulgraham.com/convince.html",
    tags: {
      fa: ["آمادگی جذب سرمایه", "شواهد محصول", "کیفیت داده"],
      en: ["fundraising readiness", "product evidence", "data quality"],
      ar: ["الاستعداد للتمويل", "أدلة المنتج", "جودة البيانات"],
    },
    summary: {
      fa: "چگونه برای گفت‌وگوی جذب سرمایه آماده شویم؟ اقتباسی کوتاه همراه با تمرین مستقل ساخت پرونده شواهد: تعریف استفاده واقعی، ثبت کمک تیم و بررسی دوباره یک ادعا پیش از ارائه.",
      en: "Prepare for a fundraising conversation with a short adaptation and an independent evidence-file exercise: define real usage, log staff assistance, and recheck one claim before presenting it.",
      ar: "استعد لحوار التمويل بمعالجة موجزة وتمرين مستقل لبناء ملف أدلة: حدد الاستخدام الفعلي، وسجل مساعدة الفريق، وراجع ادعاء واحدا قبل عرضه.",
    },
  },
  {
    title: "Black Swan Farming",
    category: "ideas",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2012",
    url: "https://paulgraham.com/swan.html",
    tags: {
      fa: ["ایده نامتعارف", "شواهد مشتری", "آزمایش محصول"],
      en: ["unconventional ideas", "customer evidence", "product experiments"],
      ar: ["أفكار غير مألوفة", "أدلة العملاء", "تجارب المنتج"],
    },
    summary: {
      fa: "ایده نامتعارف را چگونه بررسی کنیم؟ اقتباس کوتاه همراه با تمرینی مستقل برای آزمودن یک خدمت هماهنگی تعمیرات: فرض روشن، تعهد واقعی مشتری و سقف مشخص برای آزمایش.",
      en: "How should a team investigate an unconventional idea? A short adaptation with an independent repair-coordination exercise: a clear hypothesis, real customer commitment, and a bounded trial.",
      ar: "كيف يفحص الفريق فكرة غير مألوفة؟ معالجة موجزة مع تمرين مستقل لخدمة تنسيق الإصلاحات: فرضية واضحة، والتزام فعلي من العميل، وتجربة محدودة.",
    },
  },
  {
    title: "Good and Bad Procrastination",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2005",
    url: "https://paulgraham.com/procrastination.html",
    tags: {
      fa: ["اولویت‌گذاری", "تصمیم‌های معوق", "اجرای تیمی"],
      en: ["prioritization", "pending decisions", "team execution"],
      ar: ["ترتيب الأولويات", "القرارات المؤجلة", "تنفيذ الفريق"],
    },
    summary: {
      fa: "تمرینی برای پیدا کردن تصمیمی که زیر کارهای روزمره پنهان شده است: یک پرونده مشتری را بررسی کنید، مسئول تصمیم را مشخص کنید و نتیجه را با تغییر واقعی بسنجید.",
      en: "An exercise in finding a decision buried under routine tasks: inspect one customer case, assign a decision owner, and check for an actual change rather than another completed checklist.",
      ar: "تمرين لاكتشاف قرار تخفيه المهام اليومية: افحص حالة عميل واحدة، وحدد مسؤول القرار، وقس النتيجة بتغير فعلي لا بقائمة مهام مكتملة أخرى.",
    },
  },
  {
    title: "How to Be an Expert in a Changing World",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2014",
    url: "https://paulgraham.com/ecw.html",
    tags: {
      fa: ["بازبینی فرض‌ها", "یادگیری تیمی", "تصمیم محصول"],
      en: ["assumption reviews", "team learning", "product decisions"],
      ar: ["مراجعة الافتراضات", "تعلم الفريق", "قرارات المنتج"],
    },
    summary: {
      fa: "تمرینی برای بازبینی یک تصمیم قدیمی: مرز شواهد قبلی را مشخص کنید، یک گروه مشتری را دوباره بسنجید و شرط ادامه یا توقف آزمون را از قبل بنویسید.",
      en: "An exercise in revisiting an old decision: scope the earlier evidence, test one customer segment again, and define when to continue or stop before running the trial.",
      ar: "تمرين لمراجعة قرار قديم: حدد نطاق الأدلة السابقة، واختبر شريحة واحدة مجددا، واكتب شروط الاستمرار أو التوقف قبل بدء التجربة.",
    },
  },
  {
    title: "How to Disagree",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2008",
    url: "https://paulgraham.com/disagree.html",
    tags: {
      fa: ["اختلاف‌نظر تیمی", "تصمیم محصول", "آزمایش"],
      en: ["team disagreement", "product decisions", "experiments"],
      ar: ["اختلاف الفريق", "قرارات المنتج", "التجارب"],
    },
    summary: {
      fa: "چطور اختلاف فروش و محصول را به یک تصمیم قابل بازبینی تبدیل کنیم؟ اقتباس آزاد همراه با تمرینی مستقل برای ثبت فرض، طراحی آزمون محدود و تعیین مسئول تصمیم.",
      en: "Turn a sales–product disagreement into a reviewable decision: a free adaptation with an independent exercise in recording assumptions, designing a bounded test, and assigning a decision owner.",
      ar: "كيف نحول خلاف المبيعات والمنتج إلى قرار قابل للمراجعة؟ معالجة حرة مع تمرين مستقل لتسجيل الافتراضات وتصميم اختبار محدود وتحديد مسؤول القرار.",
    },
  },
  {
    title: "Do Things that Don't Scale",
    category: "growth",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2013",
    url: "https://paulgraham.com/ds.html",
    tags: {
      fa: ["رشد اولیه", "کاربر", "اجرا"],
      en: ["early growth", "users", "execution"],
      ar: ["النمو المبكر", "المستخدمون", "التنفيذ"],
    },
    summary: {
      fa: "یکی از روشن‌ترین یادآوری‌ها برای بنیان‌گذارها: در شروع، کارهایی که مقیاس‌پذیر نیستند اغلب همان چیزهایی‌اند که یادگیری، اعتماد و رشد واقعی را می‌سازند.",
      en: "A classic reminder for founders: in the earliest stage, the unscalable work is often what creates learning, trust, and real growth.",
      ar: "تذكير كلاسيكي للمؤسسين: في المرحلة الأولى، الأعمال غير القابلة للتوسع غالبا هي ما يصنع التعلم والثقة والنمو الحقيقي.",
    },
  },
  {
    title: "Startup = Growth",
    category: "growth",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2012",
    url: "https://paulgraham.com/growth.html",
    tags: {
      fa: ["رشد", "تعریف استارتاپ"],
      en: ["growth", "startup definition"],
      ar: ["النمو", "تعريف الشركة الناشئة"],
    },
    summary: {
      fa: "استارتاپ را نه با کوچک بودن یا تکنولوژی، بلکه با ظرفیت رشد سریع تعریف می‌کند؛ چارچوبی ساده برای فهمیدن اینکه چه چیزی واقعا venture-scale است.",
      en: "Defines a startup by its capacity for rapid growth, not by size or technology; a clean frame for thinking about venture-scale ambition.",
      ar: "يعرّف الشركة الناشئة بقدرتها على النمو السريع، لا بحجمها أو تقنيتها؛ إطار واضح لفهم الطموح القابل للاستثمار الجريء.",
    },
  },
  {
    title: "Founder Mode",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2019",
    url: "https://paulgraham.com/foundermode.html",
    tags: {
      fa: ["رهبری", "مقیاس", "سازمان"],
      en: ["leadership", "scaling", "organization"],
      ar: ["القيادة", "التوسع", "المنظمة"],
    },
    summary: {
      fa: "درباره خطای رایجِ تبدیل بنیان‌گذار به مدیر حرفه‌ای هنگام رشد شرکت؛ یادآوری می‌کند که نزدیک ماندن به جزئیات همیشه micromanagement نیست.",
      en: "A sharp argument against forcing founders into professional-manager habits as a company scales; staying close to detail is not always micromanagement.",
      ar: "طرح حاد ضد دفع المؤسسين إلى عادات المدير المحترف عند توسع الشركة؛ البقاء قريبا من التفاصيل ليس دائما إدارة تفصيلية سيئة.",
    },
  },
  {
    title: "Relentlessly Resourceful",
    seoTitle: {
      en: "Relentlessly Resourceful | Paul Graham on Startup Founders",
    },
    seoDescription: {
      en: "An independent adaptation of Paul Graham's 2009 essay on startup founders: why persistence needs flexibility, with practical ways to respond to obstacles.",
    },
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2009",
    url: "https://paulgraham.com/relres.html",
    tags: {
      fa: ["بنیان‌گذار", "منابع محدود", "حل مسئله"],
      en: ["founders", "resourcefulness", "problem solving"],
      ar: ["المؤسسون", "الحيلة العملية", "حل المشكلات"],
    },
    summary: {
      fa: "یک تعریف کوتاه و ماندگار از کیفیت اصلی بنیان‌گذار خوب: کسی که منفعل نمی‌ماند، با مانع تازه روبه‌رو می‌شود و مدام راه تازه پیدا می‌کند.",
      en: "A compact definition of a strong founder: someone who refuses passivity, meets new obstacles directly, and keeps finding a way forward.",
      ar: "تعريف موجز لصفة المؤسس القوي: شخص لا يبقى سلبيا، يواجه العوائق الجديدة مباشرة، ويواصل إيجاد الطريق.",
    },
  },
  {
    title: "How to Get Startup Ideas",
    category: "ideas",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2012",
    url: "https://paulgraham.com/startupideas.html",
    tags: {
      fa: ["ایده", "مسئله", "بازار"],
      en: ["ideas", "problems", "market"],
      ar: ["الأفكار", "المشكلات", "السوق"],
    },
    summary: {
      fa: "به‌جای فشار آوردن برای ایده‌پردازی، پیشنهاد می‌کند در آینده زندگی کنی و کمبودها را ببینی؛ مخصوصا مسائلی که خودت عمیقا لمس می‌کنی.",
      en: "Instead of forcing ideas, it argues for living in the future and noticing what is missing, especially problems you personally feel deeply.",
      ar: "بدلا من افتعال الأفكار، يدعو إلى العيش في المستقبل وملاحظة ما ينقص، خصوصا المشكلات التي تختبرها بنفسك بعمق.",
    },
  },
  {
    title: "Schlep Blindness",
    category: "ideas",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2012",
    url: "https://paulgraham.com/schlep.html",
    tags: {
      fa: ["انتخاب مسئله", "کار سخت", "مزیت پنهان"],
      en: ["problem selection", "hard work", "hidden advantage"],
      ar: ["اختيار المشكلة", "العمل الصعب", "ميزة خفية"],
    },
    summary: {
      fa: "درباره ایده‌هایی که جلوی چشم‌اند اما چون پر از کار خسته‌کننده، مذاکره، قانون یا عملیات‌اند نادیده گرفته می‌شوند؛ همان جایی که گاهی فرصت واقعی پنهان است.",
      en: "A reminder that many valuable startup ideas are ignored because they require tedious, messy work; that avoidance can hide the real opportunity.",
      ar: "تذكير بأن أفكارا ناشئة كثيرة وقيمة تُهمل لأنها تتطلب عملا مملا ومعقدا؛ وقد تكون الفرصة الحقيقية مخفية في هذا التجنب.",
    },
  },
  {
    title: "How to Build an MVP",
    category: "product",
    author: "Michael Seibel",
    source: "Y Combinator",
    year: "2023",
    url: "https://www.ycombinator.com/library/Io-how-to-build-an-mvp",
    tags: {
      fa: ["MVP", "ساخت محصول", "یادگیری"],
      en: ["MVP", "product building", "learning"],
      ar: ["النموذج الأولي", "بناء المنتج", "التعلم"],
    },
    summary: {
      fa: "یک راهنمای عملی برای اینکه MVP را به کوچک‌ترین نسخه قابل یادگیری تبدیل کنی؛ نه محصول ناقص، نه پروژه بزرگ، بلکه آزمایشی که کاربر واقعی را به واکنش وادار کند.",
      en: "A practical guide to treating an MVP as the smallest useful learning vehicle, not a half-finished product or an overbuilt first release.",
      ar: "دليل عملي للتعامل مع النموذج الأولي كأصغر وسيلة مفيدة للتعلم، لا كمنتج ناقص ولا كإطلاق أول مبالغ فيه.",
    },
  },
  {
    title: "Maker's Schedule, Manager's Schedule",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2009",
    url: "https://paulgraham.com/makersschedule.html",
    tags: {
      fa: ["تمرکز", "مدیریت زمان"],
      en: ["focus", "time management"],
      ar: ["التركيز", "إدارة الوقت"],
    },
    summary: {
      fa: "برای بنیان‌گذارهایی که بین ساختن و مدیریت گیر می‌کنند، تفاوت ریتم maker و manager را توضیح می‌دهد و نشان می‌دهد چرا جلسه‌ها می‌توانند هزینه پنهان داشته باشند.",
      en: "For founders pulled between building and managing, it explains the maker/manager rhythm and why meetings can carry hidden costs.",
      ar: "للمؤسسين العالقين بين البناء والإدارة، يشرح إيقاع الصانع والمدير ولماذا قد تحمل الاجتماعات كلفة خفية.",
    },
  },
  {
    title: "The Refragmentation",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2016",
    url: "https://paulgraham.com/refragmentation.html",
    tags: { fa: ["تمرکز", "ساخت شرکت", "بازار"], en: ["focus", "company building", "markets"], ar: ["التركيز", "بناء الشركة", "الأسواق"] },
    summary: {
      fa: "چرا تیم‌های کوچک و متمرکز دوباره مزیت پیدا می‌کنند و چگونه بنیان‌گذار می‌تواند دامنه کار را برای یادگیری سریع محدود کند.",
      en: "Why small, focused teams are regaining an edge, and how founders can narrow scope to learn faster.",
      ar: "لماذا تستعيد الفرق الصغيرة المركزة ميزتها، وكيف يضيق المؤسسون النطاق للتعلم أسرع.",
    },
  },
  {
    title: "1,000 True Fans",
    category: "growth",
    author: "Kevin Kelly",
    source: "The Technium",
    year: "2008",
    url: "https://kk.org/thetechnium/1000-true-fans/",
    tags: {
      fa: ["جامعه", "درآمد", "خلق ارزش"],
      en: ["community", "revenue", "value creation"],
      ar: ["المجتمع", "الإيراد", "خلق القيمة"],
    },
    summary: {
      fa: "برای کسب‌وکارهای جامعه‌محور و creator-led، یادآوری می‌کند که گاهی عمق رابطه با مشتری از اندازه خام بازار مهم‌تر است.",
      en: "For community-led and creator-led businesses, it shows why depth of customer relationship can matter more than raw audience size.",
      ar: "للأعمال المبنية حول المجتمع أو صناع المحتوى، يوضح لماذا قد يكون عمق علاقة العميل أهم من حجم الجمهور الخام.",
    },
  },
  {
    title: "The Only Thing that Matters",
    seoTitle: {
      en: "The Only Thing that Matters | Marc Andreessen on Product-Market Fit",
    },
    seoDescription: {
      en: "A concise adaptation of Marc Andreessen's essay on product-market fit: why market pull matters more than product polish, and which user signals to watch.",
    },
    category: "product",
    author: "Marc Andreessen",
    source: "PMarchive",
    year: "2007",
    url: "https://pmarchive.com/guide_to_startups_part4.html",
    tags: {
      fa: ["PMF", "بازار", "محصول"],
      en: ["PMF", "market", "product"],
      ar: ["ملاءمة المنتج للسوق", "السوق", "المنتج"],
    },
    summary: {
      fa: "متن کلاسیک product-market fit: اگر بازار واقعی و کشش جدی وجود نداشته باشد، تیم و محصول خوب هم کافی نیستند.",
      en: "The classic product-market fit essay: without a real market and strong pull, even a good team and product may not be enough.",
      ar: "النص الكلاسيكي عن ملاءمة المنتج للسوق: من دون سوق حقيقي وجذب قوي، قد لا يكفي الفريق الجيد ولا المنتج الجيد.",
    },
  },
  {
    title: "Good Product Manager/Bad Product Manager",
    category: "product",
    author: "Ben Horowitz",
    source: "a16z",
    year: "2012",
    url: "https://a16z.com/good-product-manager-bad-product-manager/",
    tags: {
      fa: ["محصول", "مالکیت", "استاندارد"],
      en: ["product", "ownership", "standards"],
      ar: ["المنتج", "الملكية", "المعايير"],
    },
    summary: {
      fa: "یک متن آموزشی تیز درباره مالکیت محصول: مدیر محصول خوب مسئله، بازار، تیم و نتیجه را یکجا می‌بیند و مسئولیت را پخش نمی‌کند.",
      en: "A sharp training document on product ownership: good PMs understand the problem, market, team, and outcome without diffusing responsibility.",
      ar: "وثيقة تدريبية حادة عن ملكية المنتج: مدير المنتج الجيد يفهم المشكلة والسوق والفريق والنتيجة ولا يوزع المسؤولية.",
    },
  },
  {
    title: "How Superhuman Built an Engine to Find Product Market Fit",
    category: "product",
    author: "Rahul Vohra",
    source: "First Round Review",
    year: "2019",
    url: "https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/",
    tags: {
      fa: ["PMF", "تحقیق کاربر", "اندازه‌گیری"],
      en: ["PMF", "user research", "measurement"],
      ar: ["ملاءمة المنتج للسوق", "بحث المستخدم", "القياس"],
    },
    summary: {
      fa: "روایت عملی از تبدیل product-market fit به یک سیستم قابل اندازه‌گیری؛ برای تیم‌هایی که می‌خواهند سیگنال بازار را دقیق‌تر بخوانند.",
      en: "A practical story of turning product-market fit into a measurable system for teams that want to read market pull more precisely.",
      ar: "قصة عملية عن تحويل ملاءمة المنتج للسوق إلى نظام قابل للقياس للفرق التي تريد قراءة جذب السوق بدقة أكبر.",
    },
  },
  {
    title: "The Minimum Viable Testing Process for Evaluating Startup Ideas",
    category: "ideas",
    author: "First Round Review",
    source: "First Round Review",
    year: "2016",
    url: "https://review.firstround.com/the-minimum-viable-testing-process-for-evaluating-startup-ideas/",
    tags: {
      fa: ["اعتبارسنجی", "MVP", "آزمایش"],
      en: ["validation", "MVP", "testing"],
      ar: ["التحقق", "الاختبار", "النموذج الأولي"],
    },
    summary: {
      fa: "برای ایده‌های اولیه، چارچوبی عملی می‌دهد تا قبل از ساخت سنگین، فرضیه‌ها با آزمون‌های کوچک و واقعی سنجیده شوند.",
      en: "A practical frame for testing early ideas with small real-world experiments before committing to heavy product buildout.",
      ar: "إطار عملي لاختبار الأفكار الأولى بتجارب صغيرة واقعية قبل الالتزام ببناء منتج كبير.",
    },
  },
  {
    title: "Ramen Profitable",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2009",
    url: "https://paulgraham.com/ramenprofitable.html",
    tags: {
      fa: ["بقا", "درآمد اولیه", "فاندریزینگ"],
      en: ["survival", "early revenue", "fundraising"],
      ar: ["البقاء", "الإيراد المبكر", "جمع التمويل"],
    },
    summary: {
      fa: "یک متن کاربردی درباره اینکه درآمد کوچک اما واقعی چگونه به تیم زمان، تمرکز و قدرت تصمیم‌گیری بیشتری می‌دهد.",
      en: "A practical essay on how small but real revenue can buy a startup time, focus, and better decision-making power.",
      ar: "مقال عملي عن كيف يمكن للإيراد الصغير لكنه الحقيقي أن يمنح الشركة الناشئة وقتا وتركيزا وقوة قرار أفضل.",
    },
  },
  {
    title: "How to Talk to Users",
    category: "product",
    author: "Gustaf Alstromer",
    source: "Y Combinator",
    year: "2022",
    url: "https://www.ycombinator.com/library/Iq-how-to-talk-to-users",
    tags: {
      fa: ["مصاحبه کاربر", "کشف مسئله"],
      en: ["user interviews", "discovery"],
      ar: ["مقابلات المستخدمين", "الاكتشاف"],
    },
    summary: {
      fa: "برای بنیان‌گذارها یک یادآوری عملی است: اگر سوال خوب نپرسی، کاربر هم حقیقت مفید را به تو نمی‌گوید.",
      en: "A practical reminder for founders: without better questions, users rarely give you the truth you need.",
      ar: "تذكير عملي للمؤسسين: من دون أسئلة أفضل، نادرا ما يعطيك المستخدمون الحقيقة التي تحتاجها.",
    },
  },
  {
    title: "Default Alive or Default Dead?",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2015",
    url: "https://paulgraham.com/aord.html",
    tags: {
      fa: ["بقا", "Runway", "فاندریزینگ"],
      en: ["survival", "runway", "fundraising"],
      ar: ["البقاء", "المدى المالي", "جمع التمويل"],
    },
    summary: {
      fa: "یک چارچوب عملی برای اینکه تیم بداند با همین مسیر و منابع فعلی زنده می‌ماند یا برای ادامه حتما به سرمایه تازه وابسته است.",
      en: "A practical frame for knowing whether a startup can survive on its current path or is dependent on raising more money.",
      ar: "إطار عملي لمعرفة هل تستطيع الشركة الناشئة البقاء بمسارها ومواردها الحالية أم أنها تعتمد على تمويل جديد.",
    },
  },
  {
    title: "The 30 Best Pieces of Advice for Entrepreneurs in 2023",
    category: "leadership",
    author: "First Round Review",
    source: "First Round Review",
    year: "2024",
    url: "https://review.firstround.com/the-30-best-pieces-of-advice-for-entrepreneurs-in-2023/",
    tags: {
      fa: ["اپراتوری", "رهبری", "تاکتیک"],
      en: ["operating", "leadership", "tactics"],
      ar: ["التشغيل", "القيادة", "التكتيكات"],
    },
    summary: {
      fa: "یک مجموعه فشرده از توصیه‌های عملی برای ساخت شرکت؛ بیشتر برای بنیان‌گذارهایی مفید است که از ایده عبور کرده‌اند و با اجرا درگیرند.",
      en: "A dense collection of company-building advice, especially useful once a founder has moved past the idea and into operating.",
      ar: "مجموعة مكثفة من نصائح بناء الشركات، مفيدة خصوصا عندما يتجاوز المؤسس مرحلة الفكرة ويدخل مرحلة التشغيل.",
    },
  },
  {
    title: "Product-User Fit Comes Before Product-Market Fit",
    category: "product",
    author: "Andrew Chen",
    source: "a16z",
    year: "2019",
    url: "https://a16z.com/product-user-fit-comes-before-product-market-fit/",
    tags: {
      fa: ["کاربر", "PMF", "رشد"],
      en: ["users", "PMF", "growth"],
      ar: ["المستخدمون", "ملاءمة المنتج للسوق", "النمو"],
    },
    summary: {
      fa: "قبل از حرف زدن درباره بازار بزرگ، روی گروهی از کاربران که واقعا محصول را می‌خواهند زوم می‌کند؛ دید خوبی برای تمرکز اولیه می‌دهد.",
      en: "Before talking about the big market, it zooms in on the users who truly want the product, which is useful for early focus.",
      ar: "قبل الحديث عن السوق الكبير، يركز على المستخدمين الذين يريدون المنتج فعلا، وهذا مفيد للتركيز في البداية.",
    },
  },
  {
    title: "Nail the Customer Development Manifesto to the Wall",
    category: "product",
    author: "Steve Blank",
    source: "Steve Blank",
    year: "2012",
    url: "https://steveblank.com/2012/03/29/nail-the-customer-development-manifesto/",
    tags: {
      fa: ["کشف مشتری", "اعتبارسنجی", "مدل کسب‌وکار"],
      en: ["customer development", "validation", "business model"],
      ar: ["تطوير العملاء", "التحقق", "نموذج العمل"],
    },
    summary: {
      fa: "یک متن کلاسیک درباره اینکه استارتاپ نباید از داخل اتاق مدیریت ساخته شود؛ حقیقت مدل کسب‌وکار بیرون از ساختمان و نزد مشتری پیدا می‌شود.",
      en: "A classic reminder that startups are not built from inside the conference room; the truth about the business model lives outside the building.",
      ar: "تذكير كلاسيكي بأن الشركة الناشئة لا تبنى من داخل غرفة الاجتماعات؛ حقيقة نموذج العمل توجد خارج المبنى، عند العملاء.",
    },
  },
  {
    title: "The 18 Mistakes That Kill Startups",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2006",
    url: "https://paulgraham.com/startupmistakes.html",
    tags: {
      fa: ["شکست استارتاپ", "کاربر", "اجرا"],
      en: ["startup failure", "users", "execution"],
      ar: ["فشل الشركات الناشئة", "المستخدمون", "التنفيذ"],
    },
    summary: {
      fa: "یک چک‌لیست سخت‌گیرانه برای خطاهایی که تیم را از ساختن چیزی که کاربران واقعاً می‌خواهند دور می‌کند: از ایده مشتق و کاربر مبهم تا لانچ دیرهنگام، استخدام بد و مدیریت نادرست پول.",
      en: "A rigorous checklist of mistakes that pull a team away from making something users truly want: vague users, derivative ideas, slow launch, bad hiring, and poor money discipline.",
      ar: "قائمة فحص صارمة للأخطاء التي تبعد الفريق عن صنع شيء يريده المستخدمون فعلا: مستخدم غامض، فكرة مشتقة، إطلاق بطيء، توظيف سيئ، وانضباط مالي ضعيف.",
    },
  },
  {
    title: "10 Questions to Discuss with a Potential Co-founder",
    category: "leadership",
    author: "Y Combinator",
    source: "Y Combinator",
    year: "2023",
    url: "https://www.ycombinator.com/blog/10-questions-to-discuss-with-a-potential-co-founder?trk=public_post_comment-text",
    tags: {
      fa: ["هم‌بنیان‌گذار", "هم‌راستایی", "تیم"],
      en: ["co-founder", "alignment", "team"],
      ar: ["شريك مؤسس", "التوافق", "الفريق"],
    },
    summary: {
      fa: "پرسش‌نامه‌ای عملی برای روشن کردن هدف، نقش، equity، محل کار، ریتم همکاری و نحوه حل اختلاف پیش از تعهد جدی به یک هم‌بنیان‌گذار.",
      en: "A practical questionnaire for clarifying goals, roles, equity, work location, collaboration rhythm, and conflict handling before committing to a co-founder.",
      ar: "استبيان عملي لتوضيح الأهداف والأدوار والأسهم ومكان العمل وإيقاع التعاون وطريقة حل الخلاف قبل الالتزام بشريك مؤسس.",
    },
  },
  {
    title: "The Lighthouse Playbook",
    category: "growth",
    author: "David Booth",
    source: "Andreessen Horowitz",
    year: "2026",
    url: "https://a16z.com/the-lighthouse-playbook/",
    tags: {
      fa: ["رشد", "اعتماد", "شبکه"],
      en: ["growth", "trust", "network"],
      ar: ["النمو", "الثقة", "الشبكة"],
    },
    summary: {
      fa: "برای رشد اولیه، سیگنال را با تبلیغ بیشتر نمی‌سازی؛ با جابه‌جا کردن اعتبار و ساختن حلقه‌های اعتماد می‌سازی.",
      en: "Early growth is not about buying more noise; it is about moving trust through credible people and networked rooms.",
      ar: "النمو المبكر لا يعني شراء ضجيج أكثر؛ بل نقل الثقة عبر أشخاص موثوقين وغرف مترابطة.",
    },
  },
  {
    title: "The Hardest Lessons for Startups to Learn",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2006",
    url: "https://paulgraham.com/startuplessons.html",
    tags: {
      fa: ["لانچ", "کاربر", "ریتم ساخت"],
      en: ["launch", "users", "building rhythm"],
      ar: ["الإطلاق", "المستخدمون", "إيقاع البناء"],
    },
    summary: {
      fa: "چک‌لیستی از درس‌های خلاف شهود برای تیم‌های نوپا: زود لانچ کردن، سریع بهتر شدن، جدی گرفتن کاربر، ترسیدن از خطرهای درست و ساختن تعهدی که با انعطاف همراه است.",
      en: "A compact set of counterintuitive startup lessons: launch early, improve quickly, make users happy, fear the right risks, and pair commitment with flexibility.",
      ar: "مجموعة مركزة من دروس الشركات الناشئة غير البديهية: أطلق مبكرا، حسّن بسرعة، أسعد المستخدمين، خف من المخاطر الصحيحة، واجمع الالتزام بالمرونة.",
    },
  },
  {
    title: "Before the Startup",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2014",
    url: "https://paulgraham.com/before.html",
    tags: {
      fa: ["آمادگی بنیان‌گذار", "کاربر", "ایده"],
      en: ["founder preparation", "users", "ideas"],
      ar: ["استعداد المؤسس", "المستخدمون", "الأفكار"],
    },
    summary: {
      fa: "راهنمایی برای قبل از شروع شرکت: به جای بازی کردن نقش استارتاپ، باید مسئله، کاربر، هم‌بنیان‌گذار و توان تحمل مسیر را جدی‌تر ساخت.",
      en: "A guide for the period before starting up: do not rehearse startup theater; build user understanding, cofounder trust, and the capacity for a long hard path.",
      ar: "دليل لما قبل بدء الشركة: لا تمارس مسرح الشركات الناشئة؛ ابن فهم المستخدم وثقة الشركاء والقدرة على طريق طويل وصعب.",
    },
  },
  {
    title: "What Startups Are Really Like",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2009",
    url: "https://paulgraham.com/really.html",
    tags: {
      fa: ["واقعیت استارتاپ", "تاب‌آوری", "هم‌بنیان‌گذار"],
      en: ["startup reality", "resilience", "cofounders"],
      ar: ["واقع الشركات الناشئة", "المرونة", "الشركاء المؤسسون"],
    },
    summary: {
      fa: "روایتی فشرده از چیزهایی که بنیان‌گذارها بعد از شروع می‌فهمند: شدت رابطه هم‌بنیان‌گذارها، نوسان احساسی، طولانی بودن مسیر، سختی جذب کاربر و ارزش جامعه.",
      en: "A compact map of what founders discover after starting: cofounder intensity, emotional swings, long timelines, user acquisition difficulty, and the value of community.",
      ar: "خريطة مكثفة لما يكتشفه المؤسسون بعد البداية: شدة علاقة الشركاء، التقلب العاطفي، طول الطريق، صعوبة جذب المستخدمين، وقيمة المجتمع.",
    },
  },
  {
    title: "How to Start a Startup",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2005",
    url: "https://paulgraham.com/start.html",
    tags: {
      fa: ["شروع استارتاپ", "مشتری", "تیم"],
      en: ["starting up", "customers", "team"],
      ar: ["بدء الشركة الناشئة", "العملاء", "الفريق"],
    },
    summary: {
      fa: "یک نقشه عملی برای شروع شرکت: آدم‌های درست، ساختن چیزی که مشتری واقعاً بخواهد، و کم نگه داشتن هزینه تا وقتی شواهد بازار روشن‌تر شود.",
      en: "A practical map for starting up: get the right people, build something customers truly want, and keep spending low while market evidence gets clearer.",
      ar: "خريطة عملية لبداية الشركة: الأشخاص المناسبون، وبناء شيء يريده العملاء فعلا، وخفض الإنفاق حتى يصبح دليل السوق أوضح.",
    },
  },
  {
    title: "How to Get Your First Customers",
    category: "growth",
    author: "Gustaf Alstromer",
    source: "Y Combinator",
    year: "2022",
    url: "https://www.ycombinator.com/library/Ip-how-to-get-your-first-customers",
    tags: {
      fa: ["فروش اولیه", "مشتری اول", "یادگیری بازار"],
      en: ["early sales", "first customers", "market learning"],
      ar: ["المبيعات الأولى", "العملاء الأوائل", "تعلم السوق"],
    },
    summary: {
      fa: "یک راهنمای تاکتیکی برای اینکه بنیان‌گذار منتظر جذب خودکار نماند و خودش با مشتری‌های اولیه حرف بزند، بفروشد و از مقاومت واقعی بازار یاد بگیرد.",
      en: "A tactical guide for founders to stop waiting for automatic acquisition and personally learn from early customers, early sales, and real market resistance.",
      ar: "دليل تكتيكي للمؤسسين كي لا ينتظروا الاكتساب التلقائي، بل يتعلموا مباشرة من العملاء الأوائل والمبيعات الأولى ومقاومة السوق الحقيقية.",
    },
  },
  {
    title: "How Universities Should Prepare Founders",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2026",
    url: "https://paulgraham.com/prepare.html",
    tags: {
      fa: ["آموزش بنیان‌گذار", "ساختن", "پروژه شخصی"],
      en: ["founder education", "building", "personal projects"],
      ar: ["تعليم المؤسسين", "البناء", "المشاريع الشخصية"],
    },
    summary: {
      fa: "به‌جای تبدیل دانشگاه به کارخانه کلاس کارآفرینی، روی دو چیز ساده تأکید می‌کند: یادگیری عمیق برای ساختن و زمان آزاد برای پروژه‌های واقعی.",
      en: "Instead of turning universities into entrepreneurship-class factories, it argues for deep builder education and enough free time for real projects.",
      ar: "بدلا من تحويل الجامعة إلى مصنع لدروس ريادة الأعمال، يركز على تعليم عميق للبناء ووقت حر كاف لمشاريع حقيقية.",
    },
  },
  {
    title: "How to Raise Money",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2013",
    url: "https://paulgraham.com/fr.html",
    tags: {
      fa: ["جذب سرمایه", "مذاکره", "تمرکز بنیان‌گذار"],
      en: ["fundraising", "negotiation", "founder focus"],
      ar: ["جمع التمويل", "التفاوض", "تركيز المؤسس"],
    },
    summary: {
      fa: "راهنمایی عملی برای جذب سرمایه به‌عنوان یک فرایند فشرده و محدود: وقتی شواهد کافی داری شروع کن، مذاکره‌ها را موازی پیش ببر و هدف اصلی شرکت یعنی ساختن چیزی که کاربران می‌خواهند را فراموش نکن.",
      en: "A practical guide to treating fundraising as a focused, time-bounded process: start when the evidence is credible, run conversations in parallel, and return quickly to building what users want.",
      ar: "دليل عملي للتعامل مع جمع التمويل كعملية مركزة ومحدودة: ابدأ عندما يكون الدليل مقنعا، وأدر المحادثات بالتوازي، ثم عد سريعا إلى بناء ما يريده المستخدمون.",
    },
  },
  {
    title: "How to Hire Your First Engineer",
    category: "leadership",
    author: "Harj Taggar",
    source: "Y Combinator",
    year: "2018",
    url: "https://www.ycombinator.com/blog/how-to-hire-your-first-engineer",
    tags: {
      fa: ["استخدام اولیه", "تیم فنی", "نقش بنیان‌گذار"],
      en: ["early hiring", "engineering team", "founder role"],
      ar: ["التوظيف المبكر", "الفريق الهندسي", "دور المؤسس"],
    },
    summary: {
      fa: "راهنمایی عملی برای سخت‌ترین استخدام‌های آغاز شرکت: معیارها را پیشاپیش روشن کن، شبکه شخصی را واقعاً بکاو، پیام جذب را مثل فروش دقیق بساز و فرایند را خود بنیان‌گذار جلو ببرد.",
      en: "A practical guide to the hardest early hires: define the bar, work the personal network deeply, sharpen the recruiting pitch, and keep the founder directly involved.",
      ar: "دليل عملي لأصعب التعيينات المبكرة: حدد المعايير، واستنفد الشبكة الشخصية، وصقل رسالة الاستقطاب، وأبق المؤسس مشاركا مباشرة.",
    },
  },
  {
    title: "Organic Startup Ideas",
    category: "ideas",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2010",
    url: "https://paulgraham.com/organic.html",
    tags: {
      fa: ["ایده استارتاپ", "مسئله واقعی", "ساخت محصول"],
      en: ["startup ideas", "real problems", "product building"],
      ar: ["أفكار الشركات الناشئة", "المشكلات الحقيقية", "بناء المنتج"],
    },
    summary: {
      fa: "راهنمایی برای پیدا کردن ایده از دل تجربه روزمره: چیزی را بساز که خودت کمبودش را حس می‌کنی، حتی اگر نسخه اول بیش از حد کوچک یا شبیه اسباب‌بازی به نظر برسد.",
      en: "A guide to finding ideas inside lived experience: build what you personally miss, even when the first version looks too small or toy-like to become a company.",
      ar: "دليل لاكتشاف الأفكار داخل التجربة اليومية: ابن ما تفتقده بنفسك، حتى لو بدت النسخة الأولى صغيرة جدا أو شبيهة بلعبة كي تصبح شركة.",
    },
  },
  {
    title: "How to Do Great Work",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2023",
    url: "https://paulgraham.com/greatwork.html",
    tags: {
      fa: ["انتخاب مسئله", "کار عمیق", "یادگیری"],
      en: ["problem selection", "deep work", "learning"],
      ar: ["اختيار المشكلة", "العمل العميق", "التعلم"],
    },
    summary: {
      fa: "راهنمایی برای پیدا کردن محل تلاقی توانایی و علاقه، انتخاب پروژه‌های بلندپروازانه و ساختن ریتمی که کنجکاوی، کار جدی و بازخورد را به خروجی ماندگار تبدیل کند.",
      en: "A guide to finding the intersection of aptitude and interest, choosing ambitious projects, and building a rhythm that turns curiosity, serious effort, and feedback into durable work.",
      ar: "دليل للعثور على تقاطع القدرة والاهتمام، واختيار مشاريع طموحة، وبناء إيقاع يحول الفضول والعمل الجاد والتغذية الراجعة إلى عمل مستدام.",
    },
  },
  {
    title: "The Bus Ticket Theory of Genius",
    seoTitle: {
      fa: "نظریه بلیت اتوبوس و نبوغ | برداشتی از پل گراهام",
      en: "The Bus Ticket Theory of Genius | Paul Graham's Idea",
      ar: "نظرية تذكرة الحافلة والعبقرية | قراءة في مقال بول غراهام",
    },
    seoDescription: {
      fa: "برداشتی از مقاله پل گراهام درباره کنجکاوی عمیق و بی‌چشمداشت: چرا علاقه به مسئله‌ای مهم می‌تواند مسیر کشف را باز کند و چرا نتیجه آن تضمین‌شده نیست.",
      en: "An adaptation of Paul Graham's essay on disinterested, obsessive curiosity about consequential problems, and the uncertainty involved in following it.",
      ar: "قراءة في مقال بول غراهام عن الفضول العميق بلا منفعة مباشرة تجاه مسائل ذات أهمية، وعن عدم اليقين في اتباع هذا الاهتمام.",
    },
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2019",
    url: "https://paulgraham.com/genius.html",
    tags: { fa: ["کنجکاوی", "خلاقیت", "کشف"], en: ["curiosity", "creativity", "discovery"], ar: ["الفضول", "الإبداع", "الاكتشاف"] },
    summary: {
      fa: "پل گراهام در نظریه بلیت اتوبوس می‌گوید کنجکاوی عمیق و بی‌چشمداشت درباره موضوعی مهم، در کنار توانایی و تلاش، می‌تواند به کشف‌های ارزشمند راه ببرد؛ هرچند نتیجه از پیش معلوم نیست.",
      en: "Paul Graham's bus ticket theory explores how deep, disinterested curiosity about something that matters can drive discovery alongside ability and effort, without guaranteeing success.",
      ar: "تستكشف نظرية تذكرة الحافلة لبول غراهام كيف يمكن لفضول عميق بلا منفعة مباشرة تجاه موضوع مهم أن يقود إلى اكتشافات، إلى جانب القدرة والجهد، من دون ضمان النتيجة."
    }
  },
  {
    title: "Your Startup Is Probably Dead On Arrival",
    category: "building",
    author: "Steve Blank",
    source: "Steve Blank",
    year: "2026",
    url: "https://steveblank.com/2026/03/17/your-startup-is-probably-dead-on-arrival/",
    tags: {
      fa: ["بازنگری استراتژیک", "هوش مصنوعی", "مدل کسب‌وکار"],
      en: ["strategic review", "AI", "business model"],
      ar: ["المراجعة الاستراتيجية", "الذكاء الاصطناعي", "نموذج العمل"],
    },
    summary: {
      fa: "یادآوری تند اما کاربردی برای شرکت‌هایی که چند سال با فرض‌های قدیمی جلو رفته‌اند: بازار، فناوری، قیمت‌گذاری و تیم را دوباره بررسی کن، چون پافشاری روی برنامه‌ای کهنه می‌تواند از خود تغییر پرهزینه‌تر باشد.",
      en: "A sharp but useful reminder for companies running on old assumptions: revisit the market, technology, pricing, and team before defending a plan that may already be obsolete.",
      ar: "تذكير حاد لكنه عملي للشركات التي تعمل بافتراضات قديمة: أعد فحص السوق والتقنية والتسعير والفريق قبل الدفاع عن خطة ربما أصبحت متقادمة.",
    },
  },
  {
    title: "Don't Talk to Corp Dev",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2015",
    url: "https://paulgraham.com/corpdev.html",
    tags: {
      fa: ["تمرکز بنیان‌گذار", "تملک", "مذاکره"],
      en: ["founder focus", "acquisitions", "negotiation"],
      ar: ["تركيز المؤسس", "الاستحواذ", "التفاوض"],
    },
    summary: {
      fa: "اگر قصد فروش شرکت را ندارید، گفت‌وگوی اکتشافی با خریدار احتمالی بی‌هزینه نیست؛ راهنمایی برای حفظ تمرکز و جدا کردن علاقه اولیه از یک فرایند جدی تملک.",
      en: "Exploratory acquisition talks are not free when you are not planning to sell: a guide to protecting focus and separating initial interest from a serious sale process.",
      ar: "محادثات الاستحواذ الاستكشافية ليست بلا تكلفة عندما لا تنوي البيع؛ دليل لحماية التركيز والتمييز بين الاهتمام الأولي ومسار بيع جدي.",
    },
  },
  {
    title: "The Equity Equation",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2007",
    url: "https://paulgraham.com/equity.html",
    tags: {
      fa: ["سهام", "جذب سرمایه", "استخدام"],
      en: ["equity", "fundraising", "hiring"],
      ar: ["الملكية", "جمع التمويل", "التوظيف"],
    },
    summary: {
      fa: "معادله سهام: واگذاری بخشی از مالکیت وقتی منطقی است که ارزش سهم باقی‌مانده افزایش یابد؛ چارچوبی برای سنجش سرمایه‌گذار و همکار کلیدی، فراتر از درصدها.",
      en: "A framework for equity decisions: dilution makes economic sense when the added value makes your remaining stake worth more, whether you are raising capital or hiring a key colleague.",
      ar: "إطار لقرارات الملكية: يصبح التنازل عن حصة منطقيا عندما تجعل القيمة المضافة حصتك المتبقية أكثر قيمة، سواء عند جمع التمويل أو توظيف زميل أساسي.",
    },
  },
  {
    title: "Startups in 13 Sentences",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2009",
    url: "https://paulgraham.com/13sentences.html",
    tags: {
      fa: ["اجرای استارتاپ", "یادگیری از کاربر", "بقا"],
      en: ["startup execution", "user learning", "survival"],
      ar: ["تنفيذ الشركة الناشئة", "التعلم من المستخدم", "البقاء"],
    },
    summary: {
      fa: "استارتاپ در سیزده جمله: از انتخاب هم‌بنیان‌گذار و عرضه زودهنگام تا شناخت کاربر، سنجش پیشرفت و حفظ نقدینگی؛ چند اصل برای تبدیل توصیه‌های کلی به تصمیم هفتگی.",
      en: "From choosing cofounders and launching early to understanding users, measuring progress, and surviving: a compact operating framework for weekly startup decisions.",
      ar: "من اختيار شركاء التأسيس والإطلاق المبكر إلى فهم المستخدم وقياس التقدم والبقاء: إطار مختصر لقرارات الشركة الناشئة الأسبوعية.",
    },
  },
  {
    title: "The Top Idea in Your Mind",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2010",
    url: "https://paulgraham.com/top.html",
    tags: {
      fa: ["تمرکز", "بنیان‌گذار", "تصمیم‌گیری"],
      en: ["focus", "founders", "decision making"],
      ar: ["التركيز", "المؤسسون", "اتخاذ القرار"],
    },
    summary: {
      fa: "موضوعی که ذهن بنیان‌گذار بی‌اختیار به آن برمی‌گردد، ظرفیت حل مسئله تیم را مصرف می‌کند؛ پس باید آگاهانه مراقب باشیم پول، اختلاف یا حاشیه جای مسئله اصلی شرکت را نگیرد.",
      en: "The problem that occupies a founder's unprompted attention shapes the company's progress; protect that attention from fundraising, disputes, and other costly distractions.",
      ar: "المشكلة التي يعود إليها ذهن المؤسس تلقائيا تؤثر في تقدم الشركة؛ لذلك احم الانتباه من جمع التمويل والنزاعات والمشتتات المكلفة.",
    },
  },
  {
    title: "A Fundraising Survival Guide",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2008",
    url: "https://paulgraham.com/fundraising.html",
    tags: {
      fa: ["جذب سرمایه", "بقا", "نقدینگی"],
      en: ["fundraising", "survival", "runway"],
      ar: ["جمع التمويل", "البقاء", "السيولة"],
    },
    summary: {
      fa: "جذب سرمایه فقط مسئله ارائه و مذاکره نیست؛ فرایندی است که اگر مرز نداشته باشد می‌تواند تمرکز، روحیه و بقای شرکت را فرسوده کند.",
      en: "Fundraising is not only a pitching problem; without boundaries, it can consume a startup's focus, morale, and ability to survive.",
      ar: "جمع التمويل ليس مشكلة عرض وتفاوض فقط؛ فمن دون حدود قد يستهلك تركيز الشركة الناشئة ومعنوياتها وقدرتها على البقاء.",
    },
  },
  {
    title: "Advice for First Time Founders",
    category: "building",
    author: "Y Combinator",
    source: "Y Combinator",
    year: "2018",
    url: "https://www.ycombinator.com/blog/advice-for-first-time-founders",
    tags: {
      fa: ["بنیان‌گذار", "یادگیری", "استخدام"],
      en: ["founders", "learning", "hiring"],
      ar: ["المؤسسون", "التعلم", "التوظيف"],
    },
    summary: {
      fa: "چند درس عملی از تجربه بنیان‌گذارهای تازه‌کار: به‌جای تکیه بر قیاس‌های آماده، از مشتری یاد بگیرید، هزینه تصمیم‌ها را بسنجید و هر هفته یک چیز را بهتر کنید.",
      en: "Practical lessons from first-time founders: learn from customers instead of borrowed analogies, price decisions by their real cost, and improve one thing every week.",
      ar: "دروس عملية من مؤسسين لأول مرة: تعلم من العملاء بدلا من القياسات الجاهزة، واحسب التكلفة الحقيقية للقرارات، وحسن شيئا واحدا كل أسبوع.",
    },
  },
  {
    title: "How to Make Wealth",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2004",
    url: "https://paulgraham.com/wealth.html",
    tags: {
      fa: ["ارزش‌آفرینی", "اهرم", "بنیان‌گذار"],
      en: ["value creation", "leverage", "founders"],
      ar: ["خلق القيمة", "الرافعة", "المؤسسون"],
    },
    summary: {
      fa: "ثروت در کسب‌وکار از پول شروع نمی‌شود؛ از ساختن چیزی شروع می‌شود که مردم واقعاً می‌خواهند، با تیمی کوچک و اهرمی که اثر تصمیم‌های خوب را چند برابر کند.",
      en: "Business wealth starts with creating something people genuinely want, then combining a small team with leverage that multiplies good decisions.",
      ar: "تبدأ الثروة في الأعمال بخلق شيء يريده الناس فعلا، ثم جمع فريق صغير مع رافعة تضاعف أثر القرارات الجيدة.",
    },
  },
  {
    title: "The Fatal Pinch",
    category: "funding",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2014",
    url: "https://www.paulgraham.com/pinch.html",
    tags: {
      fa: ["بقای استارتاپ", "نقدینگی", "درآمد"],
      en: ["startup survival", "runway", "revenue"],
      ar: ["بقاء الشركات الناشئة", "السيولة", "الإيرادات"],
    },
    summary: {
      fa: "وقتی هزینه‌ها سریع‌تر از درآمد رشد می‌کنند، امید بستن به دور بعدی سرمایه‌گذاری می‌تواند زمان اصلاح مسیر را از شرکت بگیرد؛ راه خروج را با پول قطعی و تصمیم‌های مشخص بسنجید.",
      en: "When spending outruns revenue, hoping for another funding round can consume the time needed to change course; plan survival around committed cash and concrete choices.",
      ar: "حين تتجاوز المصروفات نمو الإيرادات، قد يضيع انتظار جولة تمويل جديدة الوقت اللازم لتصحيح المسار؛ خطط للبقاء انطلاقا من النقد المؤكد وقرارات واضحة.",
    },
  },
  {
    title: "How Not to Die",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2007",
    url: "https://paulgraham.com/die.html",
    tags: {
      fa: ["بقای استارتاپ", "پاسخ‌گویی", "آزمایش محصول"],
      en: ["startup survival", "accountability", "product experiments"],
      ar: ["بقاء الشركات الناشئة", "المساءلة", "تجارب المنتج"],
    },
    summary: {
      fa: "یک چارچوب اجرایی برای هفته‌های سخت: گزارش چهارخانه‌ای، مشاهده کار واقعی مشتری و معیار روشن برای ادامه، تغییر مسیر یا توقف؛ بدون تبدیل پایداری به فرسودگی.",
      en: "An operating framework for difficult weeks: a four-field update, observation of real customer tasks, and explicit continue, change, or stop decisions without treating exhaustion as commitment.",
      ar: "إطار عملي للأسابيع الصعبة: تقرير بأربع خانات وملاحظة مهام العملاء وقرار واضح بالاستمرار أو التغيير أو التوقف، من دون الخلط بين الالتزام والإرهاق.",
    },
  },
  {
    title: "Be Good",
    category: "product",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2008",
    url: "https://paulgraham.com/good.html",
    tags: {
      fa: ["ارزش برای کاربر", "تصمیم محصول", "اعتماد"],
      en: ["user value", "product decisions", "trust"],
      ar: ["قيمة المستخدم", "قرارات المنتج", "الثقة"],
    },
    summary: {
      fa: "از نیت خوب تا نتیجه قابل مشاهده: تمرینی برای تعریف منفعت کاربر، آزمودن یک وعده محدود و تعیین مرز هزینه و اعتماد در تصمیم‌های محصول.",
      en: "From good intentions to observable outcomes: a practical exercise in defining user benefit, testing a narrow promise, and setting cost and trust boundaries for product decisions.",
      ar: "من النية الحسنة إلى نتيجة قابلة للملاحظة: تمرين لتحديد منفعة المستخدم واختبار وعد محدود ووضع حدود التكلفة والثقة في قرارات المنتج.",
    },
  },
  {
    title: "Write Simply",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2021",
    url: "https://paulgraham.com/simply.html",
    tags: {
      fa: ["ارتباطات تیمی", "تحویل کار", "تعهد به مشتری"],
      en: ["team communication", "handoffs", "customer commitments"],
      ar: ["اتصالات الفريق", "تسليم العمل", "التزامات العملاء"],
    },
    summary: {
      fa: "ساده بنویسید: تمرینی برای تبدیل پیام مبهم به درخواست مشخص، تعیین مسئول و موعد، و بررسی برداشتی که مشتری از وعده شما دارد.",
      en: "A practical communication exercise: turn a vague update into an explicit request, assign ownership and a review date, and check how customers understand your commitments.",
      ar: "تمرين عملي للاتصال: حول التحديث الغامض إلى طلب محدد، وعين المسؤول وموعد المراجعة، وافحص كيف يفهم العميل التزاماتك.",
    },
  },
  {
    title: "The Lesson to Unlearn",
    category: "leadership",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2019",
    url: "https://paulgraham.com/lesson.html",
    tags: {
      fa: ["سنجش پیشرفت", "تصمیم‌گیری", "بنیان‌گذار"],
      en: ["measuring progress", "decision making", "founders"],
      ar: ["قياس التقدم", "اتخاذ القرار", "المؤسسون"],
    },
    summary: {
      fa: "از جلب تأیید تا سنجش نتیجه: تمرینی برای پیدا کردن شاخص‌های قابل‌بازی، تعریف دقیق داده و تبدیل گزارش هفتگی به تصمیم عملی.",
      en: "From seeking approval to checking results: an operating exercise in spotting gameable metrics, defining data, and turning a weekly report into a decision.",
      ar: "من طلب الاستحسان إلى فحص النتائج: تمرين لاكتشاف المؤشرات القابلة للتلاعب وتعريف البيانات وتحويل التقرير الأسبوعي إلى قرار عملي.",
    },
  },
  {
    title: "Making Startups Powerful",
    category: "building",
    author: "Paul Graham",
    source: "Paul Graham",
    year: "2026",
    url: "https://www.paulgraham.com/powerful.html",
    tags: {
      fa: ["مزیت ساختاری", "رشد پایدار", "تصمیم محصول"],
      en: ["structural advantage", "durable growth", "product decisions"],
      ar: ["الميزة الهيكلية", "النمو المستدام", "قرارات المنتج"],
    },
    summary: {
      fa: "به‌جای پرسیدن «چطور بیشتر بفروشیم؟» بپرسید چه تغییری شرکت را برای مشتری و در بلندمدت قدرتمندتر می‌کند؛ از رابطه با مشتری تا داده، شبکه و ابزارهای قابل توسعه.",
      en: "Instead of asking only how to sell more, ask what would make the company more powerful for customers over time—from ownership of the relationship to data, networks, and extensibility.",
      ar: "بدلا من سؤال كيف نبيع أكثر فقط، اسأل ما الذي يجعل الشركة أقوى للعميل مع الوقت: من امتلاك العلاقة إلى البيانات والشبكات وقابلية التوسع.",
    },
  },
  {
    title: "Killing Your Startup By Listening to Customers",
    category: "growth",
    author: "Steve Blank",
    source: "Steve Blank",
    year: "2012",
    url: "https://steveblank.com/2012/02/27/killing-your-startup-by-listening-to-customers/",
    tags: {
      fa: ["شناخت مشتری", "مدل درآمد", "قیمت‌گذاری"],
      en: ["customer understanding", "revenue model", "pricing"],
      ar: ["فهم العملاء", "نموذج الإيرادات", "التسعير"],
    },
    summary: {
      fa: "شنیدن درخواست مشتری کافی نیست؛ باید بفهمیم کدام بخش مشتری، با چه مدل درآمدی و با چه قیمت‌گذاری‌ای می‌تواند یک کسب‌وکار تکرارپذیر بسازد.",
      en: "Customer conversations are only useful when they sharpen the segment, revenue model, and pricing assumptions behind a repeatable business.",
      ar: "لا تكفي محادثات العملاء وحدها؛ يجب أن توضح الشريحة ونموذج الإيرادات وافتراضات التسعير التي تبني عملا قابلا للتكرار.",
    },
  },
  {
    title: "Blitzscaling — Book Summary",
    contentType: "book-summary",
    bookTitle: "Blitzscaling: The Lightning-Fast Path to Building Massively Valuable Companies",
    category: "growth",
    author: "Reid Hoffman and Chris Yeh",
    source: "Currency",
    year: "2018",
    url: "https://www.blitzscaling.com/",
    tags: {
      fa: ["خلاصه کتاب", "رشد سریع", "مقیاس‌پذیری"],
      en: ["book summary", "rapid growth", "scaling"],
      ar: ["ملخص كتاب", "نمو سريع", "قابلية التوسع"],
    },
    summary: {
      fa: "خلاصه‌ای اصیل از کتاب بلیتس‌اسکیلینگ: چه وقت سرعت بر کارآمدی مقدم است، چهار عامل رشد، پنج مرحله مقیاس و حدود این رویکرد.",
      en: "An original summary of Blitzscaling: when speed beats efficiency, the four growth factors, five stages of scale, and the limits of the approach.",
      ar: "ملخص أصيل لكتاب بليتزسكيلينغ: متى تتقدم السرعة على الكفاءة، وعوامل النمو الأربعة، ومراحل التوسع الخمس وحدود هذا النهج.",
    },
    seoTitle: {
      fa: "خلاصه کتاب بلیتس‌اسکیلینگ؛ وقتی سرعت استراتژی است",
      en: "Blitzscaling Book Summary | When Speed Is the Strategy",
      ar: "ملخص كتاب بليتزسكيلينغ؛ عندما تكون السرعة هي الاستراتيجية",
    },
  },
  {
    "author": "Sam Altman",
    "category": "building",
    "seoTitle": {
      "ar": "ملخص Startup Playbook لسام ألتمان: الفكرة والفريق والمنتج والتنفيذ",
      "en": "Startup Playbook by Sam Altman: Idea, Team, Product, Execution",
      "fa": "خلاصه Startup Playbook سم آلتمن؛ ایده، تیم، محصول و اجرا"
    },
    "source": "Y Combinator / playbook.samaltman.com",
    "summary": {
      "ar": "ملخص أصيل لدليل سام ألتمان حول ربط الفكرة والفريق والمنتج والتنفيذ عند بدء شركة ناشئة.",
      "en": "An original summary of Sam Altman's guide to linking idea, team, product, and execution when starting a startup.",
      "fa": "خلاصه‌ای اصیل از راهنمای سم آلتمن درباره پیوند ایده، تیم، محصول و اجرا در آغاز یک استارتاپ."
    },
    "tags": {
      "ar": [
        "الشركات الناشئة",
        "بناء المنتج",
        "التنفيذ"
      ],
      "en": [
        "startup",
        "building",
        "execution"
      ],
      "fa": [
        "استارتاپ",
        "ساختن محصول",
        "اجرا"
      ]
    },
    "title": "Startup Playbook",
    "url": "https://playbook.samaltman.com/",
    "year": "2015"
  },
  {
    "author": "Colin Bryar and Bill Carr",
    "bookTitle": "Working Backwards: Insights, Stories, and Secrets from Inside Amazon",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Working Backwards: آليات المنتج والثقافة في أمازون",
      "en": "Working Backwards Book Summary: Amazon Product and Culture Mechanisms",
      "fa": "خلاصه کتاب Working Backwards؛ سازوکارهای محصول و فرهنگ آمازون"
    },
    "source": "St. Martin's Press / Pan Macmillan",
    "summary": {
      "ar": "تركيب مبني على تقديم الناشر والمؤلفين لكتاب Working Backwards حول آليات أمازون الثقافية والمنتجية، وليس نتيجة قراءة كاملة للكتاب.",
      "en": "A synthesis based on publisher and author introductions to Working Backwards on Amazon's cultural and product mechanisms; it is not based on a full reading of the book.",
      "fa": "سنتزی بر اساس معرفی ناشر و نویسندگان از کتاب Working Backwards درباره سازوکارهای فرهنگی و محصولی آمازون؛ این متن حاصل خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "المنتج",
        "ثقافة المنظمة"
      ],
      "en": [
        "book summary",
        "product",
        "organizational culture"
      ],
      "fa": [
        "خلاصه کتاب",
        "محصول",
        "فرهنگ سازمانی"
      ]
    },
    "title": "Working Backwards",
    "url": "https://www.panmacmillan.com/authors/colin-bryar/working-backwards/9781529033861",
    "year": "2021"
  },
  {
    "author": "Brian Balfour",
    "category": "growth",
    "seoTitle": {
      "ar": "حلقات النمو من منظور برايان بالفور",
      "en": "Growth Loops Through Brian Balfour",
      "fa": "حلقه‌های رشد از نگاه برایان بالفور"
    },
    "source": "Brian Balfour — The Universal Growth Loop",
    "summary": {
      "ar": "قراءة موجزة في فكرة برايان بالفور عن حلقة يجذب فيها نمو المنتج موارد أقوى، وتتيح تلك الموارد حل مشكلات جديدة وتحقيق نمو لاحق، مع تنبيه إلى إمكان انعكاس الحلقة نفسها.",
      "en": "A short reading of Brian Balfour on the loop in which product growth attracts stronger resources, and those resources make new problems solvable and further growth possible, with a warning about the same loop reversing.",
      "fa": "خوانشی کوتاه از یادداشت برایان بالفور درباره حلقه‌ای که در آن رشد محصول، منابع بهتر جذب می‌کند و آن منابع امکان حل مسئله‌های تازه و رشد بعدی را می‌سازند؛ با هشدار درباره برگشت همین حلقه هنگام تخصیص نادرست منابع."
    },
    "tags": {
      "ar": [
        "حلقات النمو",
        "نمو المنتج",
        "تخصيص الموارد"
      ],
      "en": [
        "growth loops",
        "product growth",
        "resource allocation"
      ],
      "fa": [
        "حلقه رشد",
        "رشد محصول",
        "تخصیص منابع"
      ]
    },
    "title": "Growth Loops",
    "url": "https://brianbalfour.com/quick-takes/universal-growth-loop",
    "year": "2020"
  },
  {
    "author": "Kim Scott",
    "bookTitle": "Radical Candor: Be a Kick-Ass Boss Without Losing Your Humanity",
    "category": "leadership",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Radical Candor لكيم سكوت",
      "en": "Radical Candor by Kim Scott: A Short Summary",
      "fa": "خلاصه کتاب Radical Candor از کیم اسکات"
    },
    "source": "Radical Candor official book site; St. Martin's Press",
    "summary": {
      "ar": "توليف موجز يستند إلى تعريف المؤلفة والناشر بكتاب Radical Candor لكيم سكوت (2017)، وليس قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة، حول الجمع بين الاهتمام الشخصي والتحدي المباشر في تغذية القائد الراجعة.",
      "en": "A short synthesis based on the author and publisher introductions to Kim Scott Radical Candor (2017), not a full reading of the book and with no direct quotations, on joining personal care with direct challenge in leadership feedback.",
      "fa": "سنتزی کوتاه بر پایه معرفی رسمی نویسنده و ناشر از کتاب Radical Candor کیم اسکات (۲۰۱۷)، نه حاصل خوانش کامل کتاب و بدون نقل‌قول مستقیم؛ درباره پیوند توجه شخصی و چالش مستقیم در بازخورد رهبری."
    },
    "tags": {
      "ar": [
        "القيادة",
        "التغذية الراجعة",
        "ثقافة الفريق"
      ],
      "en": [
        "leadership",
        "feedback",
        "team culture"
      ],
      "fa": [
        "رهبری",
        "بازخورد",
        "فرهنگ تیمی"
      ]
    },
    "title": "Radical Candor",
    "url": "https://www.radicalcandor.com/the-book",
    "year": "2017"
  },
  {
    "author": "Paul Graham",
    "category": "ideas",
    "seoTitle": {
      "ar": "كيف تفكر بنفسك؟ ملخص مقال بول غراهام",
      "en": "How to Think for Yourself: A Summary of Paul Graham's Essay",
      "fa": "چطور برای خودمان فکر کنیم؟ خلاصه جستار پل گراهام"
    },
    "source": "paulgraham.com",
    "summary": {
      "ar": "ملخص أصيل لمقال بول غراهام (نوفمبر ٢٠٢٠) عن سبب حاجة العمل القيّم إلى رؤية مختلفة عن الرأي السائد، وكيفية حماية العقل من ضغط الامتثال.",
      "en": "An original summary of Paul Graham's November 2020 essay on why valuable work requires seeing differently from received opinion, and how to protect the mind from conformity.",
      "fa": "خلاصه‌ای اصیل از جستار پل گراهام (نوامبر ۲۰۲۰) درباره اینکه چرا کارهای ارزشمند به دیدنی متفاوت از باور رایج نیاز دارند و چطور می‌توان ذهن را از فشار همرنگی محافظت کرد."
    },
    "tags": {
      "ar": [
        "التفكير المستقل",
        "الأفكار",
        "الامتثال"
      ],
      "en": [
        "independent thinking",
        "ideas",
        "conformity"
      ],
      "fa": [
        "تفکر مستقل",
        "ایده",
        "همرنگی"
      ]
    },
    "title": "How to Think for Yourself",
    "url": "https://www.paulgraham.com/think.html",
    "year": "2020"
  },
  {
    "author": "Brad Feld and Jason Mendelson",
    "bookTitle": "Venture Deals",
    "category": "funding",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Venture Deals: قراءة ورقة الشروط دون أوهام",
      "en": "Venture Deals Book Summary: Reading a Term Sheet Without Illusions",
      "fa": "خلاصه کتاب Venture Deals: خواندن ترم‌شیت بدون توهم"
    },
    "source": "Wiley (fourth edition); authors' site venturedeals.com",
    "summary": {
      "ar": "ملخص كتاب «Venture Deals» لبراد فيلد وجيسون مندلسون (الطبعة الرابعة، ٢٠١٩؛ نُشر أولًا عام ٢٠١١)، وهو تركيب من تعريف الناشر والمؤلفين لا قراءة كاملة، وبدون اقتباسات مباشرة.",
      "en": "A summary of Venture Deals by Brad Feld and Jason Mendelson (fourth edition, 2019; first published 2011), synthesized from publisher and author descriptions rather than a full reading, with no direct quotations.",
      "fa": "خلاصه کتاب «Venture Deals» اثر برد فلد و جیسون مندلسون (ویرایش چهارم، ۲۰۱۹؛ چاپ نخست ۲۰۱۱)؛ سنتزی بر اساس معرفی ناشر و نویسندگان، نه خوانش کامل کتاب و بدون نقل‌قول مستقیم."
    },
    "tags": {
      "ar": [
        "جمع التمويل",
        "ورقة الشروط",
        "رأس المال المغامر"
      ],
      "en": [
        "fundraising",
        "term sheet",
        "venture capital"
      ],
      "fa": [
        "جذب سرمایه",
        "ترم‌شیت",
        "سرمایه‌گذاری خطرپذیر"
      ]
    },
    "title": "Venture Deals: Reading a Term Sheet Without Illusions",
    "url": "https://venturedeals.com",
    "year": "2019"
  },
  {
    "author": "Rob Fitzpatrick",
    "bookTitle": "The Mom Test",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب The Mom Test: أسئلة لا يستطيع العملاء تزييفها بأدب",
      "en": "The Mom Test Book Summary: Questions Customers Cannot Politely Fake",
      "fa": "خلاصه کتاب The Mom Test: پرسش‌هایی که مشتری نمی‌تواند مؤدبانه جعل کند"
    },
    "source": "momtestbook.com (official book site)",
    "summary": {
      "ar": "ملخص كتاب «The Mom Test» لروب فيتزباتريك (نُشر أولًا عام ٢٠١٣، وتسجل بعض الفهارس طبعة ٢٠١٤)، وهو تركيب من التعريف الرسمي بالكتاب والمؤلف لا قراءة كاملة، وبدون اقتباسات مباشرة.",
      "en": "A summary of The Mom Test by Rob Fitzpatrick (first published 2013; some catalogs list a 2014 edition), synthesized from the official book and author descriptions rather than a full reading, with no direct quotations.",
      "fa": "خلاصه کتاب «The Mom Test» اثر راب فیتزپاتریک (نخستین انتشار ۲۰۱۳؛ برخی فهرست‌ها نسخه ۲۰۱۴ را ثبت کرده‌اند)؛ سنتزی بر اساس معرفی رسمی کتاب و نویسنده، نه خوانش کامل و بدون نقل‌قول مستقیم."
    },
    "tags": {
      "ar": [
        "مقابلات العملاء",
        "التحقق من الفكرة",
        "المنتج"
      ],
      "en": [
        "customer interviews",
        "idea validation",
        "product"
      ],
      "fa": [
        "گفت‌وگو با مشتری",
        "اعتبارسنجی ایده",
        "محصول"
      ]
    },
    "title": "The Mom Test: Questions Customers Cannot Politely Fake",
    "url": "https://www.momtestbook.com/",
    "year": "2013"
  },
];

const articleEssays = {
  "Persuade xor Discover": {
    "fa": {
      "paragraphs": [
        "ایده محوری مقاله این است که نوشتن برای کشف یک پاسخ، با نوشتن برای جلب موافقت خواننده هدف یکسانی ندارد؛ تلاش زودهنگام برای پذیرفتنی‌کردن نتیجه می‌تواند مسیر فکر را عوض کند. ادامه این نوشته کاربردی مستقل برای کار تیمی است: گزارش یک آزمایش محصول را چگونه بنویسیم؟ فرض کنید تیمی در نرم‌افزار مدیریت سفارش، امکان ورود گروهی کالا را آزمایش کرده است. پس از دو هفته، مدیر محصول باید درباره گسترش آن تصمیم بگیرد. تیم برای ساخت قابلیت زحمت کشیده و چند مشتری هم راضی بوده‌اند، اما این دو واقعیت هنوز نمی‌گویند نسخه فعلی برای عرضه گسترده آماده است. گزارش باید اطلاعات لازم برای همین تصمیم محدود را فراهم کند.",
        "پیش از نوشتن متن، پرسش تصمیم را در بالای صفحه بیاورید: آیا ورود گروهی کالا را برای همه مشتریان فعال کنیم، فقط برای یک گروه مشخص نگه داریم یا ابتدا آن را اصلاح کنیم؟ سپس دامنه آزمایش را ثبت کنید. در این مثال فرضی، از دوازده مشتری دعوت‌شده، هشت نفر شروع کردند و پنج نفر بدون دخالت تیم کار را تمام کردند. دو نفر فقط پس از اصلاح فایل به دست پشتیبانی موفق شدند و یک نفر نیمه‌کاره کنار کشید. چهار مشتری دیگر اصلاً شروع نکردند. عبارت «هفت مشتری موفق شدند» بخشی از ماجرا را می‌گوید، اما کمک دستی و عدم شروع را پنهان می‌کند. تعدادها را با تعریف دقیق هر مرحله بنویسید؛ این اعداد صرفاً برای روشن‌شدن مثال‌اند، نه معیار موفقیت عمومی.",
        "حالا گزارش را به سه بخش مشاهدات، تفسیرها و پرسش‌های باز تقسیم کنید. مشاهده می‌تواند این باشد که دو فایل نیاز به اصلاح داشته‌اند؛ تفسیر ممکن است ضعف راهنمای قالب باشد؛ پرسش باز این است که آیا مشتری با یک نمونه روشن‌تر می‌تواند فایل را خودش آماده کند. برای هر تفسیر، توضیح رقیب محتملی هم ثبت کنید. شاید ساختار داده مشتری با محصول سازگار نیست و راهنما مسئله را حل نمی‌کند. از همکار پشتیبانی بخواهید یک مورد شکست و یک مورد موفقیت بدون کمک را با حذف اطلاعات حساس مرور کند. هدف این مرور، یافتن اختلاف میان روایت گزارش و کار واقعی است، نه تهیه چند نقل‌قول تأییدکننده.",
        "هزینه و کیفیت نتیجه را کنار تعداد تکمیل‌ها بیاورید. برای اصلاح دو فایل چه مقدار زمان صرف شد؟ آیا داده پس از ورود درست بود یا مشتری بعداً موجودی را دستی تصحیح کرد؟ ممکن است قابلیت در ظاهر استفاده شود اما هزینه تازه‌ای به عملیات تحمیل کند. در همین مثال، یک جدول کوچک می‌تواند نوع فایل، تکمیل مستقل، زمان کمک و خطای باقی‌مانده را نشان دهد. داده کم را با درصدهای دقیق‌تر از ظرفیتش تزئین نکنید؛ تعداد موارد و محدودیت انتخاب مشتریان را آشکار بنویسید. مشتریانی که داوطلب آزمایش بوده‌اند ممکن است با بقیه مشتریان فرق داشته باشند. گزارش باید نشان دهد کدام نتیجه قابل اتکاست و کدام هنوز نیاز به بررسی دارد.",
        "بر اساس این شواهد، یک اقدام محدود پیشنهاد کنید و مسئول آن را مشخص سازید. مثلاً راهنمای قالب را اصلاح کنید و در نوبت بعد بررسی کنید مشتریان مشابه بدون اصلاح پنهان فایل چه می‌کنند. پیش از شروع، تیم تعیین کند چه میزان زمان پشتیبانی و چه نوع خطایی برای این کاربرد پذیرفتنی است. این حدود باید از ظرفیت واقعی و پیامد خطا بیایند. اگر مشکل از ساختار متفاوت داده است، شاید محدودکردن قابلیت به قالب‌های پشتیبانی‌شده تصمیم بهتری باشد. در یادداشت، شرایطی را که باعث گسترش، اصلاح یا توقف خواهند شد ثبت کنید تا جلسه بعد فقط به دفاع از تصمیم قبلی تبدیل نشود.",
        "نسخه نهایی گزارش را کوتاه اما قابل پیگیری نگه دارید: تصمیم موردنیاز، شواهد، محدودیت، اقدام و زمان مرور. برای خواننده مدیریتی می‌توانید خلاصه‌ای در ابتدای همان سند بنویسید؛ تعداد مشتریان، تعریف موفقیت و هزینه کمک باید در همه نسخه‌ها یکسان بماند. در جلسه مرور بعد، مسئول آزمایش نتیجه را با پیش‌بینی قبلی مقایسه کند و تغییر تصمیم را همراه با دلیل ثبت کند. این روش به تیم اجازه می‌دهد زحمت ساخت را محترم بشمارد و هم‌زمان درباره ادامه کار دقیق باشد. خروجی مطلوب یک گزارش خوش‌ظاهر نیست؛ یک اقدام مشخص است که نتیجه‌اش در نوبت بعد قابل بررسی خواهد بود."
      ],
      "takeaways": [
        "گزارش را با تصمیم مشخص و گزینه‌های قابل اجرا آغاز کنید.",
        "دعوت‌شده، شروع‌کننده و تکمیل‌کننده مستقل را جدا بشمارید.",
        "مشاهده، تفسیر و پرسش باز را در سه بخش ثبت کنید.",
        "برای هر تفسیر مهم، یک توضیح رقیب و راه بررسی آن بنویسید.",
        "زمان کمک پشتیبانی و خطای پس از تکمیل را جزو نتیجه حساب کنید.",
        "برای نمونه کوچک، تعداد موارد و محدودیت انتخاب مشتریان را نشان دهید.",
        "مسئول اقدام بعد، شرط تغییر تصمیم و زمان مرور را مشخص کنید."
      ],
      "advice": [
        "تمرین مستقل: آخرین گزارش آزمایش را باز کنید و کنار هر ادعا، مشاهده پشتیبان و اطلاعات ناموجود را بنویسید.",
        "پیش از جلسه، یک مورد شکست و یک موفقیت بدون کمک را با همکار پشتیبانی مرور کنید؛ داده حساس مشتری را از یادداشت حذف کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay distinguishes writing to discover an answer from writing to gain agreement: anticipating acceptance can reshape the thinking itself. The following is an independent application to product experiment reports. Imagine a team testing bulk item import in an order management tool. After two weeks, the product lead must choose whether to expand availability, retain a limited trial, or revise the feature. Start the report with that decision. In this fictional example, twelve customers were invited, eight started, and five completed without help. Two more completed after support repaired their files; one abandoned the process, and four never started. These counts illustrate reporting choices, not a universal success benchmark.",
        "Separate observations, interpretations, and unanswered questions. Two repaired files are an observation; inadequate instructions are one interpretation. A competing explanation is that the customers’ data does not fit the supported structure. Review one failed attempt and one independent completion with a support colleague, removing sensitive customer details. Record assistance time and errors discovered after import as well as completion counts. A successful import that creates inventory corrections elsewhere may add operational work. Keep the small sample visible and state how participants were selected; volunteers may differ from the wider customer base. Extra decimal places cannot resolve those limitations.",
        "Propose a bounded next action with an owner. The team might revise the sample file and observe comparable customers using it without hidden repairs. Agree in advance on acceptable support effort and error consequences for this workflow, using actual capacity rather than an arbitrary benchmark. If incompatible data is the problem, limiting supported formats may be more appropriate. Document the evidence that would trigger expansion, revision, or stopping, and set a review date. A short management summary can sit above the detailed report, with identical counts and success definitions. At review, compare the prediction with what happened and record why the decision changed. The report should leave a traceable action and an honest account of what remains unknown."
      ],
      "takeaways": [
        "Name the decision and its feasible options before drafting the report.",
        "Count invitations, starts, independent completions, and assisted completions separately.",
        "Separate observations from explanations and open questions.",
        "Include support time and downstream corrections in the outcome.",
        "Assign the next action, review date, and conditions for changing course."
      ],
      "advice": [
        "Independent exercise: annotate each claim in the latest experiment report with its supporting observation and missing information."
      ]
    },
    "ar": {
      "paragraphs": [
        "يميز المقال بين الكتابة لاكتشاف إجابة والكتابة لكسب موافقة القارئ؛ فتوقع القبول قد يغير مسار التفكير نفسه. ما يلي تطبيق مستقل على تقارير تجارب المنتج. تخيلوا فريقا يختبر إدخال الأصناف دفعة واحدة في نظام لإدارة الطلبات. بعد أسبوعين، عليه الاختيار بين توسيع الاستخدام أو إبقاء التجربة محدودة أو تعديل الخاصية. ابدأوا التقرير بهذا القرار. في هذا المثال الافتراضي، دعي اثنا عشر عميلا، وبدأ ثمانية، وأكمل خمسة دون مساعدة. أكمل اثنان آخران بعد إصلاح ملفيهما بواسطة الدعم، وتوقف واحد أثناء العملية، ولم يبدأ أربعة أصلا. توضح هذه الأعداد طريقة إعداد التقرير، ولا تمثل معيارا عاما للنجاح.",
        "افصلوا بين المشاهدات والتفسيرات والأسئلة المفتوحة. الحاجة إلى إصلاح ملفين مشاهدة؛ وضعف التعليمات تفسير محتمل. هناك تفسير آخر: ربما لا تتوافق بنية بيانات العميل مع الصيغة المدعومة. راجعوا محاولة فاشلة وأخرى اكتملت دون مساعدة مع زميل من الدعم، بعد إزالة معلومات العميل الحساسة. سجلوا وقت المساعدة والأخطاء التي ظهرت بعد الإدخال إلى جانب عدد مرات الإكمال. فقد ينجح الإدخال ظاهريا ثم يتطلب تصحيح المخزون يدويا في مكان آخر. أظهروا صغر العينة وطريقة اختيار المشاركين؛ المتطوعون للتجربة قد يختلفون عن بقية العملاء. زيادة دقة النسب لا تعالج هذه الحدود ولا تثبت صلاحية النتيجة للجميع.",
        "اقترحوا خطوة محدودة بمسؤول واضح. يمكن للفريق تعديل ملف المثال، ثم مراقبة عملاء ذوي ظروف مشابهة وهم يستخدمونه دون إصلاح خفي من الدعم. اتفقوا مسبقا على جهد الدعم المقبول وعواقب الأخطاء لهذا الاستخدام، استنادا إلى القدرة الفعلية. إذا كانت المشكلة اختلاف بنية البيانات، فقد يكون حصر الخاصية في صيغ مدعومة أنسب من تعديل التعليمات وحدها. سجلوا الأدلة التي ستؤدي إلى التوسع أو التعديل أو التوقف، وحددوا موعد المراجعة. يمكن وضع ملخص للإدارة في بداية الوثيقة، مع الحفاظ على الأعداد وتعريف النجاح في جميع النسخ. عند المراجعة، قارنوا المتوقع بما حدث، وسجلوا سبب تغيير القرار. النتيجة المطلوبة خطوة قابلة للمتابعة ووصف واضح لما لا يزال مجهولا."
      ],
      "takeaways": [
        "حددوا القرار وخياراته القابلة للتنفيذ قبل كتابة التقرير.",
        "افصلوا أعداد المدعوين ومن بدأوا ومن أكملوا باستقلال أو بمساعدة.",
        "ميزوا بين المشاهدات والتفسيرات والأسئلة المفتوحة.",
        "احسبوا وقت الدعم والتصحيحات اللاحقة ضمن النتيجة.",
        "حددوا مسؤول الخطوة التالية وموعد المراجعة وشروط تغيير القرار."
      ],
      "advice": [
        "تمرين مستقل: أضيفوا إلى كل ادعاء في أحدث تقرير تجربة المشاهدة التي تدعمه والمعلومات التي لا تزال ناقصة."
      ]
    }
  },
  "A Project of One's Own": {
    "fa": {
      "paragraphs": [
        "ایده محوری مقاله این است که احساس مالکیت بر یک پروژه و اختیار در پیش‌بردن آن می‌تواند انگیزه عمیقی برای کار ایجاد کند؛ چنین کاری الزاماً انفرادی نیست. ادامه این نوشته یک تمرین مستقل برای بنیان‌گذاران است، نه بازگویی کامل مقاله: چگونه درباره تبدیل یک ابزار شخصی به محصول تصمیم بگیریم؟ فرض کنید یکی از اعضای یک شرکت کوچک، ابزاری ساخته که داده‌های هفتگی چند فایل را به گزارش وضعیت سفارش‌ها تبدیل می‌کند. ابزار برای خودش مفید است و چند همکار هم به آن علاقه نشان داده‌اند. پیش از ساخت صفحه فروش یا اضافه‌کردن ده قابلیت، باید معلوم شود چه چیزی واقعاً ارزش توسعه دارد و چه چیزی فقط در محیط فعلی خوب کار می‌کند.",
        "ابتدا یک نوبت واقعی تهیه گزارش را ثبت کنید. ورودی از کجا می‌آید، چه کسی آن را اصلاح می‌کند و گیرنده گزارش با آن چه تصمیمی می‌گیرد؟ ممکن است سرعت جمع‌کردن داده بهتر شده باشد، اما بخش دشوار کار هنوز تطبیق نام فروشندگان یا توضیح سفارش‌های استثنایی باشد. زمان این کارهای دستی را هم بنویسید. سپس با چند نفر که گزارش مشابه تهیه می‌کنند، درباره آخرین تجربه‌شان صحبت کنید؛ از آن‌ها نمونه بی‌نام یا شرح مراحل بخواهید. تعریف مسئله باید به کاری برسد که تکرار می‌شود و هزینه دارد. علاقه به ظاهر خروجی یا تعریف همکاران، به‌تنهایی نشان نمی‌دهد شخص دیگری حاضر است روش فعلی‌اش را کنار بگذارد.",
        "برای مرحله بعد، یک نمونه محدود تعریف کنید: مثلاً دریافت یک قالب مشخص فایل و ساخت گزارشی که یک تصمیم معین را آسان کند. این دامنه انتخاب شماست و باید با شواهد مرحله قبل سازگار باشد. زمان کار را در برنامه واقعی تیم جا دهید و هزینه فرصتش را روشن کنید؛ قرار نیست پروژه صرفاً با کار پنهان بعد از ساعت اداری پیش برود. معیار پایان نیز تحویل مجموعه‌ای از قابلیت‌ها نباشد: گیرنده باید بتواند یک گزارش معتبر را در جریان کار خود استفاده کند. اگر سازنده برای هر اجرا فایل‌ها را دستی ترمیم می‌کند، آن کمک را در نتیجه ثبت کنید. نمونه‌ای که با کمک کار می‌کند هنوز می‌تواند آموزنده باشد، به شرط آنکه هزینه‌اش دیده شود.",
        "وقتی نفر دوم به پروژه می‌پیوندد، همکاری را با یک توافق کوتاه قابل اجرا کنید. در همین مثال، یک نفر می‌تواند مسئول آماده‌سازی داده و دیگری مسئول نمایش گزارش باشد. قالب ورودی، رفتار هنگام خطا و کسی که پاسخ پرسش کاربر را می‌دهد باید معلوم باشند؛ انتخاب جزئیات هر بخش را تا جای ممکن به مسئول همان بخش بسپارید. یک فایل نمونه مشترک کمک می‌کند دو بخش را پیش از کامل‌شدن کنار هم امتحان کنید. اگر درخواست تازه‌ای وارد شد، آن را مستقیماً به فهرست کار همه اضافه نکنید؛ ابتدا معلوم کنید کدام مسئله را حل می‌کند و چه چیزی را از دامنه فعلی خارج خواهد کرد. هدف این توافق، کم‌کردن انتظار و بازکاری است.",
        "اکنون دو تصمیم جدا دارید: آیا ادامه این پروژه برای یادگیری یا استفاده داخلی ارزش دارد، و آیا باید برای مشتری بیرونی محصول بسازید؟ برای تصمیم دوم، یک استفاده آزمایشی با دامنه و مسئول مشخص پیشنهاد کنید. ببینید آیا مخاطب حاضر است زمان بگذارد، داده مناسب فراهم کند و گزارش را در یک تصمیم واقعی به کار ببرد. اگر قیمت پیشنهادی مطرح می‌کنید، پاسخ به قیمت را جدا از تعریف درباره نمونه ثبت کنید؛ پذیرش آزمایش رایگان معادل خرید نیست. یک تجربه مثبت هم اندازه بازار را معلوم نمی‌کند. در یادداشت نتیجه بنویسید چه چیزی دیده‌اید و چه چیزی هنوز فرض است، از جمله تفاوت میان شرایط مشتری آزمایشی و سایر مشتریان احتمالی.",
        "در پایان دوره، سه مسیر را روی میز بگذارید: نگه‌داشتن ابزار برای استفاده داخلی، اجرای آزمایش محدود بعدی یا شروع توسعه محصول با تعهد پشتیبانی روشن. هزینه نگهداری، تغییر قالب داده و پاسخ به خطا را کنار منفعت مشاهده‌شده مقایسه کنید. اگر تصمیم به توقف گرفتید، فایل نمونه، آموخته‌ها و دلیل توقف را نگه دارید تا تجربه قابل استفاده بماند. اگر ادامه دادید، مسئول نسخه بعد، محدوده استفاده و زمان بازبینی را مشخص کنید. ارزش این تمرین در این است که علاقه سازنده و نیاز مشتری هر دو دیده شوند؛ هیچ‌کدام به‌تنهایی جواب تصمیم تجاری نیست. خروجی مطلوب، یک تعهد کوچک و قابل بررسی است که تیم بتواند واقعاً آن را انجام دهد."
      ],
      "takeaways": [
        "یک نوبت واقعی انجام کار را با ورودی، اصلاح دستی و تصمیم نهایی ثبت کنید.",
        "در گفت‌وگو با مخاطب، تجربه اخیر و هزینه روش فعلی را بررسی کنید.",
        "نمونه را به یک قالب ورودی و یک کاربرد مشخص محدود کنید.",
        "زمان پروژه و کمک دستی سازنده را در هزینه واقعی حساب کنید.",
        "برای همکاری، قالب تبادل داده و مسئول خطا و پشتیبانی را روشن کنید.",
        "استفاده آزمایشی، پذیرش قیمت و خرید را سه شاهد متفاوت بدانید.",
        "ادامه داخلی، آزمایش بعدی و تبدیل به محصول را جداگانه ارزیابی کنید."
      ],
      "advice": [
        "تمرین مستقل: یک برگه با این خانه‌ها بسازید: کار تکراری، استفاده‌کننده، شاهد موجود، دامنه نمونه، هزینه نگهداری و تصمیم بعدی.",
        "پیش از پذیرش درخواست تازه، مشخص کنید چه کاری از برنامه فعلی حذف یا عقب انداخته می‌شود."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay connects deep engagement with feeling that a project is your own and having autonomy over it; collaboration can preserve that feeling. What follows is an independent founder exercise, not a full retelling. Imagine a colleague builds a tool that turns weekly spreadsheets into an order-status report. It helps its creator and attracts interest from coworkers. Before turning it into a product, investigate which part of the benefit survives outside that particular workflow.",
        "Observe one actual reporting cycle. Record where the data comes from, who repairs it, and which decision the report enables. Include time spent reconciling names and explaining exceptions. Ask prospective users about their most recent reporting experience and request an anonymized example or a description of the steps. Define a narrow prototype around one input format and one decision. Schedule the work within the team’s real capacity, including its opportunity cost. If the creator manually prepares every input, record that assistance rather than treating the output as an unattended result.",
        "When another person joins, agree on the boundary between their contributions: input format, error behavior, and responsibility for user questions. A shared sample file lets the team test the connection before both parts are complete. Evaluate new requests against the problem being tested and name the work they would displace. For an external trial, ask for a concrete commitment: someone responsible, suitable data, and a real occasion to use the report. Record reactions to a proposed price separately from compliments about the prototype. A free trial is not a purchase, and one successful trial does not establish market size.",
        "At review, distinguish three choices: maintain an internal tool, run another bounded trial, or build a product with an explicit support commitment. Compare observed benefit with maintenance, changing data formats, and error-handling work. Keep examples and learning even if the experiment stops. If it continues, name the next owner, scope, and review date. The creator’s interest and evidence of customer demand both deserve attention; neither alone settles the commercial decision. The outcome should be a small commitment the team can actually deliver."
      ],
      "takeaways": [
        "Observe a complete work cycle, including manual repair and the resulting decision.",
        "Limit the prototype to one input format and one concrete use.",
        "Count creator assistance and maintenance in the cost of the trial.",
        "Agree on data interfaces and responsibility for errors before splitting work.",
        "Distinguish trial participation, price acceptance, and actual purchase.",
        "Decide separately whether to keep an internal tool or develop an external product."
      ],
      "advice": [
        "Independent exercise: document the recurring task, user, evidence, prototype scope, maintenance cost, and next decision on one page."
      ]
    },
    "ar": {
      "paragraphs": [
        "تربط فكرة المقال بين الانخراط العميق في العمل والشعور بأن المشروع يخصك مع امتلاك حرية في تنفيذه؛ ويمكن أن يستمر هذا الشعور مع التعاون. ما يلي تمرين مستقل للمؤسسين، وليس إعادة سرد كاملة للمقال. تخيلوا أن زميلا صنع أداة تحول ملفات أسبوعية إلى تقرير عن حالة الطلبات. أفادته الأداة وأثارت اهتمام زملائه. قبل تحويلها إلى منتج، يجب معرفة أي جزء من فائدتها يمكن أن ينتقل إلى بيئة أخرى، وأي جزء يعتمد على معرفته الشخصية بطريقة العمل الحالية.",
        "راقبوا دورة فعلية لإعداد التقرير: مصدر البيانات، ومن يصححها، والقرار الذي يساعد التقرير على اتخاذه. احسبوا وقت مطابقة الأسماء وشرح الحالات الاستثنائية. اسألوا مستخدمين محتملين عن آخر تجربة لهم، واطلبوا مثالا منزوع الهوية أو وصفا للخطوات. حددوا النموذج الأولي بصيغة إدخال واحدة واستخدام معين، وخصصوا له وقتا ضمن قدرة الفريق الفعلية مع توضيح العمل الذي سيتأخر بسببه. إذا كان صاحب الأداة يصلح الملفات يدويا في كل مرة، فسجلوا هذه المساعدة ضمن النتيجة؛ نجاح المخرج لا يثبت أن العملية تعمل دون تدخل.",
        "عندما ينضم شخص آخر، اتفقوا على الحدود بين مساهمتيهما: صيغة البيانات، والتصرف عند الخطأ، والمسؤول عن أسئلة المستخدم. يتيح ملف نموذجي مشترك اختبار اتصال الجزأين قبل اكتمالهما. افحصوا كل طلب جديد على أساس المشكلة الجاري اختبارها والعمل الذي سيزيحه من الخطة. وللتجربة الخارجية، اطلبوا التزاما محددا: شخصا مسؤولا وبيانات مناسبة وموعدا لاستخدام التقرير في قرار حقيقي. سجلوا الرد على السعر المقترح بصورة منفصلة عن الإعجاب بالنموذج. قبول تجربة مجانية ليس شراء، وتجربة ناجحة واحدة لا تحدد حجم السوق.",
        "عند المراجعة، افصلوا بين ثلاثة مسارات: الاحتفاظ بأداة داخلية، أو إجراء تجربة محدودة أخرى، أو تطوير منتج مع التزام واضح بالدعم. قارنوا الفائدة المرصودة بتكلفة الصيانة وتغير صيغ البيانات ومعالجة الأخطاء. احتفظوا بالأمثلة والتعلم حتى إذا توقف المشروع. وإذا استمر، فحددوا مسؤول النسخة التالية ونطاق استخدامها وموعد مراجعتها. اهتمام صاحب المشروع ودليل حاجة العميل يستحقان النظر معا؛ لا يكفي أي منهما وحده لحسم القرار التجاري. النتيجة المطلوبة التزام صغير يستطيع الفريق تنفيذه ومراجعة أثره."
      ],
      "takeaways": [
        "راقبوا دورة عمل كاملة تشمل التصحيح اليدوي والقرار الناتج.",
        "احصروا النموذج الأولي في صيغة إدخال واحدة واستخدام محدد.",
        "احسبوا مساعدة صاحب الأداة والصيانة ضمن تكلفة التجربة.",
        "حددوا صيغة تبادل البيانات ومسؤولية الأخطاء قبل تقسيم العمل.",
        "ميزوا بين المشاركة في التجربة وقبول السعر والشراء الفعلي.",
        "افصلوا قرار الاحتفاظ بأداة داخلية عن قرار تطوير منتج خارجي."
      ],
      "advice": [
        "تمرين مستقل: وثقوا المهمة المتكررة والمستخدم والدليل ونطاق النموذج وتكلفة الصيانة والقرار التالي في صفحة واحدة."
      ]
    }
  },
  "Keep Your Identity Small": {
    "fa": {
      "paragraphs": [
        "ایده محوری مقاله این است که وقتی یک نظر بخشی از هویت ما می‌شود، بررسی بی‌طرفانه آن دشوارتر می‌شود. ادامه این نوشته تمرینی مستقل برای تصمیم‌گیری در یک شرکت کوچک است، نه بازگویی کامل مقاله. فرض کنید تیمی نرم‌افزار مدیریت سفارش می‌سازد و درباره راه‌اندازی مشتری اختلاف دارد. یک نفر بر ثبت‌نام کاملاً خودکار تأکید می‌کند و دیگری خواهان جلسه آموزشی است. جلسه‌های متوالی تمام می‌شوند، اما تصمیمی گرفته نمی‌شود؛ چون هنوز معلوم نیست دقیقاً کدام مشکل باید حل شود. نقطه شروع تمرین، تعریف یک تصمیم محدود است: در دو هفته آینده، برای مشتریان تازه یک مسیر راه‌اندازی مشخص را امتحان کنیم و مسئول اجرا و زمان مرور نتیجه را از ابتدا بدانیم.",
        "ابتدا اختلاف را روی یک برگه به سه پرسش تبدیل کنید. مشتری در کدام مرحله متوقف می‌شود؟ تیم چه نشانه‌ای از این توقف دارد؟ هر پیشنهاد قرار است کدام مانع را برطرف کند؟ ممکن است یک مشتری در ورود فهرست کالا گیر کند و مشتری دیگری اختیار اتصال حساب شرکت را نداشته باشد. جلسه آموزشی برای این دو مسئله اثر یکسانی ندارد. چند مورد اخیر را با اجازه مشتری مرور کنید و رخداد واقعی، حدس تیم و اطلاعات ناموجود را جدا بنویسید. اگر تنها شاهد شما تعداد ثبت‌نام است، هنوز درباره تکمیل راه‌اندازی اطلاعات کافی ندارید. از همان ابتدا رویداد پایان را روشن کنید؛ مثلاً ثبت و پیگیری نخستین سفارش واقعی توسط مشتری.",
        "اکنون هر پیشنهاد باید یک پیش‌بینی قابل بررسی داشته باشد. حامی آموزش می‌تواند پیش‌بینی کند که یک جلسه کوتاه، خطاهای ورود کالا را کم می‌کند؛ حامی مسیر خودکار می‌تواند پیش‌بینی کند که راهنمای داخل محصول همان نتیجه را با زمان پشتیبانی کمتر به دست می‌دهد. این پیش‌بینی‌ها را پیش از اجرا ثبت کنید و کنار هرکدام بنویسید چه مشاهده‌ای باعث بازنگری خواهد شد. دو گزینه را تا حد ممکن برای مشتریانی با مسئله و شرایط مشابه بررسی کنید. اگر تعداد مشتریان کم است یا گروه‌ها تفاوت مهمی دارند، نتیجه را شاهد مقدماتی بدانید. چند تجربه موفق، به‌تنهایی اثبات نمی‌کند که مسیر انتخابی برای همه مشتریان بهتر است.",
        "برای اجرای آزمایش، هزینه‌های پنهان را هم ثبت کنید. ممکن است مشتری ظاهراً بدون کمک راه‌اندازی شود، اما همکار پشتیبانی پیش‌تر فایل او را اصلاح کرده باشد. ممکن است جلسه آموزشی نتیجه خوبی بدهد، ولی زمان آماده‌سازی آن در گزارش نیامده باشد. در یک جدول ساده، زمان تیم، تعداد رفت‌وبرگشت، تکمیل نخستین سفارش و مشکل باقی‌مانده را نگه دارید. معیار تصمیم را نیز از قبل تعیین کنید: تیم حاضر است چه میزان زمان برای رفع این مانع صرف کند و چه کیفیتی باید حفظ شود؟ عدد مناسب به ظرفیت و مدل کسب‌وکار شما بستگی دارد؛ یک آستانه عمومی را بدون بررسی وارد تصمیم نکنید.",
        "در جلسه مرور، مسئول اجرا ابتدا مشاهدات را ارائه کند و سپس هر نفر توضیح دهد کدام پیش‌بینی‌اش تأیید یا تضعیف شده است. از شرکت‌کنندگان بخواهید پیش از بحث جمعی، برداشت خود را کوتاه بنویسند تا صدای نخست جلسه مسیر همه پاسخ‌ها را تعیین نکند. اگر داده کافی ندارید، به‌جای تکرار همان بحث، دقیقاً یک پرسش باز و راه جمع‌آوری شاهد بعدی را انتخاب کنید. نتیجه ممکن است ترکیبی باشد: راهنمای داخل محصول برای ورود ساده کالا و جلسه محدود برای مشتریان با نیاز پیچیده. چنین نتیجه‌ای باید با هزینه نگهداری هر دو مسیر سنجیده شود؛ افزودن گزینه‌های بیشتر هم برای تیم تعهد عملی ایجاد می‌کند.",
        "در پایان، یک یادداشت تصمیم ثبت کنید: چه مسیری برای کدام مشتری انتخاب شد، چه شواهدی داشتید، چه محدودیتی باقی ماند و چه زمانی دوباره آن را بررسی می‌کنید. مسئول اجرای تصمیم باید روشن باشد؛ توافق همه افراد روی تمام جزئیات شرط شروع کار نیست. در مرور بعدی، هزینه واقعی پشتیبانی و رفتار مشتری را با پیش‌بینی‌ها مقایسه کنید. اگر نتیجه تغییر کرد، نسخه تازه تصمیم را کنار نسخه قبلی نگه دارید تا تیم بداند چه چیزی آموخته است. خروجی این تمرین صرفاً یک جلسه آرام‌تر نیست؛ یک روش راه‌اندازی قابل اجرا، یک مسئول مشخص و سابقه‌ای است که تصمیم بعدی را از نقطه بهتری آغاز می‌کند."
      ],
      "takeaways": [
        "اختلاف کلی را به یک تصمیم محدود با مسئول و موعد مرور تبدیل کنید.",
        "برای هر مانع مشتری، رخداد مشاهده‌شده را از حدس و اطلاعات ناموجود جدا کنید.",
        "پیش‌بینی هر گزینه و شرط بازنگری آن را پیش از اجرا بنویسید.",
        "زمان آماده‌سازی و کمک پنهان تیم را در هزینه آزمایش حساب کنید.",
        "در نمونه کوچک یا گروه‌های متفاوت، نتیجه را مقدماتی گزارش کنید.",
        "پیش از بحث جمعی، برداشت مستقل افراد از نتیجه را ثبت کنید.",
        "یادداشت تصمیم را با دامنه کاربرد، محدودیت و زمان بررسی بعدی نگه دارید."
      ],
      "advice": [
        "تمرین پیشنهادی: برای اختلاف بعدی تیم یک برگه با پنج خانه آماده کنید: تصمیم، شاهد موجود، پیش‌بینی، مسئول اجرا و تاریخ مرور.",
        "در گزارش راه‌اندازی، کنار نتیجه مشتری بنویسید چه کمکی دریافت کرده است؛ نتیجه بدون این زمینه قابل مقایسه نیست."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay argues that examining an opinion becomes harder when it is part of our identity. The following is an independent company exercise, rather than a full retelling. Imagine an order-management startup debating customer onboarding. One colleague wants a fully automated signup flow; another wants a training session. Define a bounded decision: which onboarding approach will the team try with new customers over the next two weeks, who will run it, and when will the result be reviewed?",
        "Start with recent customer experiences. Record the observed obstacle, the team’s explanation, and the missing information separately. Difficulty importing a product list and lacking permission to connect a company account are different problems. Define completion as a meaningful event, such as processing the first real order. Each proposed approach should include a prediction and an observation that would prompt revision. Compare customers with similar needs where possible; small samples or important differences between groups make the result preliminary.",
        "Count the work that is easy to hide. An apparently independent customer may have received a cleaned spreadsheet from support. A successful training session may have required extensive preparation. Record staff time, back-and-forth messages, first-order completion, and unresolved obstacles. Agree beforehand how much effort the company can afford and which service quality must be preserved. Choose those limits from the team’s actual capacity rather than borrowing a universal benchmark.",
        "Before discussing results together, ask each participant to write a short interpretation. Then review which predictions were supported and which remain uncertain. A mixed approach may be appropriate, but maintaining two paths also costs time. Close with a decision record naming the customer group, selected approach, evidence, limitations, owner, and review date. Compare subsequent support work and customer behavior with the original predictions. Keep earlier versions of the decision so the next review can show what the team actually learned."
      ],
      "takeaways": [
        "Define the decision, responsible person, and review date before running an experiment.",
        "Separate customer observations from explanations and missing evidence.",
        "Write predictions and revision conditions before seeing results.",
        "Include preparation and hidden assistance in operating costs.",
        "Record uncertainty and the customer segment to which the decision applies."
      ],
      "advice": [
        "Use a five-field worksheet: decision, existing evidence, prediction, owner, and review date."
      ]
    },
    "ar": {
      "paragraphs": [
        "ترى المقالة أن فحص الرأي بموضوعية يصبح أصعب عندما يدخل في تعريفنا لأنفسنا. ما يلي تمرين مستقل لاتخاذ قرار داخل شركة صغيرة، وليس إعادة سرد كاملة للمقالة. تخيلوا فريقا يبني برنامجا لإدارة الطلبات ويختلف حول تهيئة العملاء: هل يعتمد على التسجيل الآلي أم على جلسة تدريب؟ حددوا قرارا ضيقا: أي مسار سيجربه الفريق مع العملاء الجدد خلال أسبوعين، ومن سينفذه، ومتى ستراجع النتيجة؟",
        "ابدؤوا بحالات حديثة من تجربة العملاء، وافصلوا بين العائق الملحوظ وتفسير الفريق والمعلومات الناقصة. صعوبة استيراد قائمة المنتجات تختلف عن غياب صلاحية ربط حساب الشركة. حددوا حدثا يدل على اكتمال التهيئة، مثل معالجة أول طلب حقيقي. على كل اقتراح أن يتضمن توقعا وملاحظة تستدعي مراجعته. قارنوا، قدر الإمكان، عملاء لهم احتياجات وظروف متشابهة. إذا كانت العينة صغيرة أو اختلفت المجموعات في عوامل مهمة، فاعرضوا النتيجة بوصفها دليلا أوليا.",
        "احسبوا العمل الذي قد يختفي من التقرير. ربما بدا العميل مستقلا لأن موظف الدعم أصلح ملفه مسبقا، وربما احتاجت جلسة التدريب الناجحة إلى إعداد طويل. سجلوا وقت الفريق، وعدد الرسائل المتبادلة، وإتمام الطلب الأول، والعائق المتبقي. اتفقوا قبل التجربة على مقدار الجهد الذي تستطيع الشركة تحمله ومستوى الخدمة الذي يجب الحفاظ عليه. استمدوا هذه الحدود من القدرة الفعلية للفريق؛ لا تنقلوا رقما عاما إلى قراركم دون فحص.",
        "قبل النقاش الجماعي، اطلبوا من كل مشارك كتابة تفسير قصير للنتائج. راجعوا بعد ذلك التوقعات التي دعمتها المشاهدات والأسئلة التي بقيت مفتوحة. قد يناسب العملاء مساران مختلفان، لكن صيانتهما معا تضيف تكلفة تشغيلية. اختموا بسجل قرار يوضح فئة العملاء والمسار المختار والأدلة والحدود والمسؤول وموعد المراجعة. قارنوا العمل الفعلي للدعم وسلوك العملاء بالتوقعات في الموعد التالي، واحتفظوا بالنسخ السابقة حتى يظهر ما تعلمه الفريق بوضوح."
      ],
      "takeaways": [
        "حددوا القرار والمسؤول وموعد المراجعة قبل بدء التجربة.",
        "افصلوا مشاهدات العملاء عن التفسيرات والمعلومات الناقصة.",
        "اكتبوا التوقع وشرط مراجعته قبل الاطلاع على النتائج.",
        "أدرجوا وقت الإعداد والمساعدة الخفية ضمن تكلفة التشغيل.",
        "سجلوا حدود النتيجة وفئة العملاء التي ينطبق عليها القرار."
      ],
      "advice": [
        "استخدموا ورقة بخمس خانات: القرار، والدليل المتاح، والتوقع، والمسؤول، وموعد المراجعة."
      ]
    }
  },
  "Great Hackers": {
    "fa": {
      "paragraphs": [
        "یکی از ایده‌های مقاله این است که توانایی برنامه‌نویس را به‌سختی می‌توان از گفت‌وگوی نخست یا رزومه شناخت؛ همکاری روی یک مسئله، اطلاعات بیشتری می‌دهد. ادامه این نوشته تمرینی مستقل برای به‌کارگیری همین پرسش در یک تیم کوچک است، نه بازگویی کامل مقاله یا نسخه‌ای قطعی برای استخدام. فرض کنید محصولی برای نوبت‌دهی ساخته‌اید و می‌خواهید نخستین همکار فنی را جذب کنید. در مصاحبه‌ها، افراد درباره معماری خوب حرف می‌زنند، اما هنوز نمی‌دانید هنگام مواجهه با یک خطای مبهم چگونه مسئله را بررسی می‌کنند. تصمیم شما باید بر مشاهده کاری نزدیک به نیاز نقش تکیه کند، با دامنه و زمانی که از ابتدا برای دو طرف روشن باشد.",
        "پیش از دعوت داوطلب، یک موقعیت کوچک و ساختگی آماده کنید: در برنامه نمونه، گاهی دو درخواست هم‌زمان برای یک نوبت پذیرفته می‌شود. داده واقعی مشتری را وارد تمرین نکنید و از داوطلب هم نخواهید بخشی از محصول تجاری شما را رایگان بسازد. یک جلسه کوتاه با زمان توافق‌شده تعریف کنید؛ اگر تکلیف مفصل‌تر است، شرایط جبران زمان را پیشاپیش مشخص کنید. هدف جلسه می‌تواند پیدا کردن مسیر بازتولید خطا و پیشنهاد یک اصلاح محدود باشد. انتظار ساخت سامانه کامل، سنجش همان نقشی را که قصد استخدامش را دارید دشوار می‌کند و وقت دو طرف را صرف حدس‌زدن خواسته مصاحبه‌کننده می‌کند.",
        "پیش از جلسه، برگه ارزیابی بنویسید. در این مثال چهار مشاهده کافی است: فرد چگونه ابهام را روشن می‌کند، با چه آزمایشی فرضیه‌اش را می‌سنجد، چگونه اثر جانبی اصلاح را بررسی می‌کند و چطور نتیجه را به همکار بعدی تحویل می‌دهد. برای هر مورد یک شاهد قابل ثبت بخواهید؛ مثلاً تستی که خطا را نشان می‌دهد یا توضیحی درباره شرایطی که هنوز پوشش داده نشده است. معیار را در میانه جلسه عوض نکنید. اگر آشنایی با ابزار خاص برای نقش ضروری نیست، زمان آشنایی یا راهنمای کوتاه در اختیار همه بگذارید. کندی اولیه در محیط ناآشنا باید از کیفیت استدلال درباره مسئله جدا ثبت شود.",
        "در طول همکاری، کمک مصاحبه‌کننده را هم بخشی از داده بدانید. اگر مسیر خطا را خودتان نشان دادید، در یادداشت بنویسید؛ بعداً نتیجه را کشف مستقل داوطلب حساب نکنید. وقتی فرد فرضیه‌ای مطرح می‌کند، از او بخواهید بگوید چه مشاهده‌ای آن را رد خواهد کرد. اگر راه‌حل اول شکست خورد، ببینید چگونه اطلاعات تازه را وارد تصمیم بعدی می‌کند. تعداد خط‌های کد یا سرعت تایپ پاسخ این پرسش‌ها را نمی‌دهد. در پایان، چند دقیقه برای تحویل کار بگذارید: چه چیزی تغییر کرد، چه چیزی بررسی شد و کدام خطر باقی ماند؟ این تحویل کوچک می‌تواند شکاف‌هایی را آشکار کند که در نمایش موفق برنامه دیده نمی‌شوند.",
        "پس از جلسه، هر ارزیاب پیش از گفت‌وگوی جمعی یادداشت خود را ثبت کند. جمله «خیلی قوی بود» را به شاهد تبدیل کنید: کدام تصمیم مناسب بود و چرا؟ جمله «با تیم جور نبود» هم باید به رفتار مشخص مرتبط با نقش تبدیل شود؛ تفاوت در لحن یا سبک صحبت به‌تنهایی شاهد ضعف همکاری نیست. نتیجه یک جلسه را محدود به همان موقعیت بدانید. ممکن است درباره رفع خطا اطلاعات خوبی داشته باشید و درباره طراحی بلندمدت هیچ شاهدی جمع نکرده باشید. اگر آن توانایی برای نقش ضروری است، پرسش بعدی را برای همان خلأ طراحی کنید، نه اینکه کل فرایند را بی‌هدف طولانی‌تر کنید.",
        "خروجی نهایی تمرین یک تصمیم با دلیل و محدودیت است: ادامه فرایند، توقف یا جمع‌آوری یک شاهد تکمیلی. برای فردی که به تیم می‌پیوندد، دو انتظار روشن برای ماه نخست ثبت کنید؛ مثلاً تحویل یک اصلاح قابل بازبینی و توضیح مسیر بررسی یک خطا به همکار دیگر. سپس مقایسه کنید کدام مشاهده مصاحبه در کار واقعی تکرار شد و کدام پیش‌بینی شما درست نبود. این مرور درباره کیفیت ابزار انتخاب شماست، نه ساختن برچسب دائمی برای فرد. با چند استخدام، می‌توانید پرسش‌هایی را که اطلاعات مفید نداده‌اند حذف کنید و زمان بیشتری به شواهدی بدهید که به نیاز واقعی نقش مربوط بوده‌اند."
      ],
      "takeaways": [
        "برای جلسه همکاری، یک مسئله ساختگی نزدیک به نیاز نقش و زمان مشخص تعیین کنید.",
        "معیار ارزیابی را پیش از جلسه بنویسید و آن را برای همه ثابت نگه دارید.",
        "کیفیت استدلال را از آشنایی قبلی با ابزار و سرعت تایپ جدا بسنجید.",
        "راهنمایی‌های مصاحبه‌کننده را ثبت کنید تا نتیجه بیش از شواهد تفسیر نشود.",
        "از داوطلب تحویلی شامل تغییر، روش بررسی و خطر باقی‌مانده بخواهید.",
        "پیش از جمع‌بندی گروهی، مشاهده‌های هر ارزیاب را مستقل ثبت کنید.",
        "پیش‌بینی‌های مصاحبه را با کار ماه نخست مقایسه و فرایند انتخاب را اصلاح کنید."
      ],
      "advice": [
        "برگه تمرین پیشنهادی: هدف نقش، مسئله نمونه، زمان توافق‌شده، چهار معیار مشاهده و حدود کمک مجاز را در یک صفحه بنویسید.",
        "برای هر نتیجه استخدام، سه ستون نگه دارید: شاهد مشاهده‌شده، پرسش بی‌پاسخ و تصمیم بعدی. نبود شاهد را معادل نبود توانایی نگیرید."
      ]
    },
    "en": {
      "paragraphs": [
        "One idea in this essay is that an initial conversation or résumé reveals programming ability poorly; working together on a problem offers better evidence. What follows is an independent hiring exercise, rather than a full retelling or a guaranteed selection method. Imagine a small appointment-booking company hiring its first engineer. Candidates can discuss architecture fluently, but the team still needs to understand how they investigate an ambiguous failure. Define what the role needs before designing the session.",
        "Prepare a small fictional program that sometimes accepts two simultaneous requests for one appointment. Agree on a short session and a bounded objective: reproduce the failure and propose a limited correction. Keep customer data and unpaid commercial deliverables out of the exercise; agree compensation in advance for more substantial work. Write four observation criteria beforehand: clarifying uncertainty, testing a hypothesis, checking side effects, and handing the work to a colleague. Provide consistent setup guidance when familiarity with a particular tool is not essential to the role.",
        "During the session, record the interviewer’s assistance as carefully as the candidate’s actions. A diagnosis supplied by the interviewer is not an independent discovery. Ask which observation would disprove a proposed explanation, and watch what happens when the first attempt fails. Close with a handoff describing the change, its verification, and remaining uncertainty. Each evaluator should record observations before the group discussion. Replace broad impressions with specific behavior relevant to the role, and distinguish an untested ability from a demonstrated weakness.",
        "Make the next decision explicit: proceed, stop, or gather one missing piece of evidence. A debugging exercise may tell you little about long-term design; add a focused follow-up only when that skill matters to the role. For a new hire, record two concrete first-month expectations and later compare actual work with interview predictions. Use the comparison to improve the selection process, removing questions that produced little useful information. Treat the interview as a limited sample of work, not a permanent label attached to a person."
      ],
      "takeaways": [
        "Agree on the scope, duration, and conditions of a fictional collaboration exercise.",
        "Define observable criteria before interviewing and separate reasoning from tool familiarity.",
        "Record interviewer help and request a handoff covering verification and unresolved risks.",
        "Write individual observations before discussing the candidate as a group.",
        "Compare interview predictions with first-month work to improve future decisions."
      ],
      "advice": [
        "Independent worksheet: role objective, sample problem, agreed duration, observation criteria, and permitted assistance.",
        "For the decision record, use three columns: observed evidence, unanswered question, and next action."
      ]
    },
    "ar": {
      "paragraphs": [
        "من أفكار المقال أن المحادثة الأولى أو السيرة الذاتية لا تكشفان قدرة المبرمج بسهولة؛ فالعمل المشترك على مشكلة يقدم أدلة أفضل. ما يلي تمرين مستقل للتوظيف، وليس إعادة سرد كاملة للمقال أو طريقة مضمونة للاختيار. تخيلوا شركة صغيرة لحجز المواعيد تريد توظيف أول مهندس. يستطيع المرشحون الحديث عن بنية الأنظمة، لكن الفريق يحتاج إلى معرفة كيفية فحصهم لخلل غامض. ابدؤوا بتحديد العمل الذي يحتاجه الدور، ثم صمموا الجلسة حوله.",
        "أعدوا برنامجا افتراضيا صغيرا يقبل أحيانا طلبين متزامنين للموعد نفسه. اتفقوا على مدة قصيرة وهدف محدود: إعادة إنتاج الخلل واقتراح تعديل ضيق. لا تستخدموا بيانات العملاء أو تطلبوا إنتاج جزء تجاري مجاني؛ واتفقوا مسبقا على التعويض إذا تطلب التمرين عملا أطول. اكتبوا أربعة معايير للملاحظة: توضيح الغموض، واختبار الفرضية، وفحص الآثار الجانبية، وتسليم العمل لزميل. قدموا إرشادات متساوية لإعداد البيئة حين لا تكون الخبرة بأداة محددة شرطا أساسيا للدور.",
        "سجلوا مساعدة المحاور إلى جانب خطوات المرشح؛ فالتشخيص الذي قدمتموه ليس اكتشافا مستقلا منه. اسألوا عن الملاحظة التي قد تنفي تفسيره، وراقبوا كيف يتغير قراره عندما تفشل المحاولة الأولى. اختموا بتسليم موجز يشرح التعديل، وطريقة التحقق، وما بقي غير محسوم. يكتب كل مقيم ملاحظاته قبل النقاش الجماعي. استبدلوا الانطباعات العامة بسلوك محدد مرتبط بالدور، وميزوا بين قدرة لم تختبروها وضعف ظهرت عليه أدلة.",
        "حددوا القرار التالي بوضوح: الاستمرار، أو التوقف، أو جمع دليل تكميلي واحد. قد تكشف جلسة إصلاح الخلل القليل عن التصميم طويل الأمد؛ أضيفوا متابعة محددة فقط إذا كانت تلك المهارة ضرورية. عند انضمام الشخص، سجلوا توقعين عمليين للشهر الأول، ثم قارنوا العمل الفعلي بتوقعات المقابلة. استخدموا المقارنة لتحسين عملية الاختيار وحذف الأسئلة قليلة الفائدة. الجلسة عينة محدودة من العمل، وليست حكما دائما على الشخص."
      ],
      "takeaways": [
        "اتفقوا مسبقا على نطاق تمرين التعاون ومدته وشروطه.",
        "حددوا معايير قابلة للملاحظة وافصلوا الاستدلال عن الألفة بالأداة.",
        "وثقوا مساعدة المحاور واطلبوا تسليما يوضح التحقق والمخاطر المتبقية.",
        "سجلوا ملاحظات المقيمين بشكل مستقل قبل النقاش الجماعي.",
        "قارنوا توقعات المقابلة بعمل الشهر الأول لتحسين قرارات الاختيار."
      ],
      "advice": [
        "ورقة تمرين مستقلة: هدف الدور، والمشكلة الافتراضية، والمدة المتفق عليها، ومعايير الملاحظة، وحدود المساعدة.",
        "استخدموا ثلاثة أعمدة للقرار: الدليل الملحوظ، والسؤال غير المحسوم، والخطوة التالية."
      ]
    }
  },
  "Design and Research": {
    "fa": {
      "paragraphs": [
        "تمایز محوری مقاله این است که طراحی با مفیدبودن برای کاربر سنجیده می‌شود، نه صرفاً تازگی ایده؛ و نیاز کاربر همیشه با راه‌حلی که درخواست می‌کند یکی نیست. ادامه این نوشته یک تمرین مستقل تحریریه است، نه شرح مثال‌های منبع. فرض کنید تیمی نرم‌افزار مدیریت موجودی می‌سازد و یکی از مشتریان می‌گوید «یک گزارش روزانه با دوازده ستون می‌خواهم». بنیان‌گذار باید تصمیم بگیرد این درخواست وارد برنامه ساخت شود یا نه. برای رسیدن به تصمیم، ابتدا باید روشن شود گزارش قرار است کدام اقدام کاری را ممکن کند و اکنون چه مانعی در مسیر آن وجود دارد.",
        "در این سناریو، مشتری هر عصر باید کالاهایی را که فردا نیاز به سفارش دارند مشخص کند. او نام گزارش را می‌گوید، چون امروز همین کار را با یک فایل انجام می‌دهد. از او بخواهید با داده ساختگی، آخرین نوبت انجام کار را بازسازی کند: اطلاعات را از کجا آورد، کدام ستون را واقعاً خواند و بعد چه تصمیمی گرفت؟ روی کاغذ، هر داده را به تصمیمی که پشتیبانی می‌کند وصل کنید. ستونی که هیچ تصمیم یا الزام مشخصی پشت آن نیست فعلاً یک پرسش باز است. حذف فوری آن هم زودهنگام است؛ ممکن است کاربردی داشته باشد که در اجرای روزانه دیده نشده است.",
        "حالا دو مسیر محدود برای بررسی دارید: گزارش درخواستی و فهرستی کوتاه از کالاهای نیازمند بررسی. پیش از ساخت، یک مجموعه نمونه مشترک آماده کنید؛ مثلاً چند قلم با موجودی کافی، چند قلم کم‌موجود و یک قلم با اطلاعات ناقص. از کاربر بخواهید در هر نسخه انتخاب کند برای کدام کالا باید اقدام کند و دلیلش را توضیح دهد. فقط سرعت را نسنجید. انتخاب اشتباه، نادیده‌گرفتن داده ناقص و میزان توضیح شفاهی تیم هم مهم‌اند. نمونه‌های این تمرین قرار نیست سفارش واقعی ثبت کنند؛ هدف، دیدن کیفیت تصمیم با دو شیوه نمایش است.",
        "نتیجه را به سطح همان مشاهده محدود نگه دارید. اگر مسئول خرید باتجربه با فهرست کوتاه بهتر کار کرد، هنوز نمی‌دانید همکار تازه‌واردش یا مدیر شعبه چه می‌کند. نقش، دفعات استفاده و وظیفه هر شرکت‌کننده را ثبت کنید. اگر دو نفر نتیجه متفاوتی دارند، پیش از افزودن تنظیمات متعدد بپرسید آیا واقعاً کار یکسانی انجام می‌دهند. ممکن است یکی سفارش روز بعد را آماده کند و دیگری برای بررسی ماهانه به جزئیات نیاز داشته باشد. در این حالت، تلاش برای جا دادن هر دو کار در یک صفحه می‌تواند تصمیم روزانه را دشوارتر کند.",
        "هنگام مرور نتیجه، هزینه عملیاتی هر گزینه را هم آشکار کنید. دوازده ستون ممکن است به داده‌هایی وابسته باشد که هیچ‌کس مسئول به‌روزرسانی آن‌ها نیست؛ فهرست کوتاه هم شاید به قاعده‌ای وابسته باشد که موجودی ناقص را درست تشخیص نمی‌دهد. برای هر گزینه بنویسید چه داده‌ای لازم است، چه کسی آن را نگه می‌دارد و کاربر در صورت نبودن داده چه می‌بیند. اگر نسخه ساده‌تر فقط به این دلیل خوب به نظر رسیده که تیم پیشاپیش داده‌ها را تمیز کرده، این کمک را در گزارش نتیجه ثبت کنید. کار پنهان تیم بخشی از هزینه راه‌حل است.",
        "تصمیم پایان این دور باید قابل بازبینی باشد. می‌توانید ساخت گزارش را بپذیرید، یک فهرست محدود را امتحان کنید یا به‌دلیل ابهام در داده فعلاً ساخت را عقب بیندازید. کنار تصمیم، شواهد و پرسش حل‌نشده را بنویسید و یک موعد بررسی بگذارید. در تماس بعدی از مشتری فقط درباره رضایت از ظاهر نپرسید؛ یک نوبت تصمیم خرید را دوباره مرور کنید و ببینید اطلاعات لازم در زمان مناسب در دسترس بوده یا نه. حاصل این تمرین یک پاسخ عملی به درخواست مشخص است: چه چیزی ساخته می‌شود، برای کدام کار، با چه معیار پذیرشی و با مسئولیت نگهداری چه کسی."
      ],
      "takeaways": [
        "درخواست گزارش را به تصمیم کاری مشخص، زمان انجام و مسئول آن وصل کنید.",
        "برای هر ستون، کاربرد یا الزام واقعی را ثبت کنید؛ موارد نامعلوم را باز نگه دارید.",
        "دو نسخه را با داده نمونه مشترک و بدون ثبت سفارش واقعی مقایسه کنید.",
        "خطای انتخاب و نیاز به راهنمایی را کنار زمان انجام کار بسنجید.",
        "نتایج کاربران با نقش‌های متفاوت را یکسان تفسیر نکنید.",
        "مالک داده و رفتار محصول هنگام ناقص‌بودن اطلاعات را مشخص کنید."
      ],
      "advice": [
        "تمرین مستقل: جدولی با ستون‌های داده، تصمیم مرتبط، مالک داده و رفتار هنگام نبود داده بسازید.",
        "تمرین مستقل: پیش از جلسه مرور، برای هر گزینه یک نمونه تصمیم درست، یک خطا و یک ابهام ثبت کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay treats design as usefulness for an intended user rather than novelty alone, and distinguishes a need from a requested solution. What follows is an independent editorial exercise, not an example from the source. Imagine an inventory software customer requesting a daily twelve-column report. Before scheduling development, identify the decision the report is meant to support: choosing which products require replenishment tomorrow. Ask the customer to reconstruct a recent workflow using fictional data, showing where each input came from and what action followed.",
        "Map each requested column to a decision or an explicit requirement. Leave unexplained columns as questions rather than deleting them immediately. Compare two limited options: the requested report and a shorter review list. Use the same sample products, including adequate stock, low stock, and a missing value. Ask the participant to choose an action and explain it. Record wrong selections, overlooked missing information, and verbal assistance alongside completion time. Neither prototype should place real orders during this exercise.",
        "Keep observations tied to participant roles. An experienced buyer and a new branch manager may be doing different jobs, even when they ask for the same screen. Record their responsibilities and frequency of use before combining findings. Also expose each option’s operating costs: required data, its maintenance owner, and what appears when information is unavailable. If the team cleaned every record before the session, document that assistance. A successful demonstration can conceal work that customers would otherwise have to perform.",
        "Close the review with a documented choice: build the report, trial a limited list, or defer construction while resolving a data question. State the evidence, remaining uncertainty, owner, and review date. During the follow-up, reconstruct another purchasing decision rather than asking only whether the screen looks better. Check whether necessary information arrived at the right moment. The output is a specific implementation decision with an acceptance criterion and a named owner for the data it depends on."
      ],
      "takeaways": [
        "Connect the report request to a named operational decision.",
        "Compare alternatives using the same fictional records, including missing data.",
        "Record selection errors and assistance as well as elapsed time.",
        "Separate findings by role and document data maintenance costs.",
        "End with a decision, unresolved question, owner, and review date."
      ],
      "advice": [
        "Independent exercise: map each field to its decision, maintenance owner, and behavior when unavailable."
      ]
    },
    "ar": {
      "paragraphs": [
        "تربط المقالة جودة التصميم بفائدته للمستخدم المقصود، لا بالجدة وحدها، وتميز بين الحاجة والحل المطلوب. ما يلي تمرين تحريري مستقل وليس مثالا من المصدر. تخيلوا عميلا لبرنامج مخزون يطلب تقريرا يوميا من اثني عشر عمودا. قبل إدراجه في خطة التطوير، حددوا القرار الذي سيدعمه: اختيار السلع التي تحتاج إلى إعادة الطلب غدا. اطلبوا من العميل إعادة بناء سير عمل حديث ببيانات افتراضية، موضحا مصدر كل معلومة والخطوة التي اتخذها بعدها.",
        "اربطوا كل عمود بقرار أو متطلب واضح، واتركوا الأعمدة غير المفهومة كأسئلة مفتوحة بدلا من حذفها مباشرة. قارنوا خيارين محدودين: التقرير المطلوب وقائمة أقصر للسلع التي تحتاج إلى مراجعة. استخدموا السلع النموذجية نفسها، ومنها مخزون كاف ومخزون منخفض وقيمة مفقودة. اطلبوا من المشارك اختيار الإجراء وشرح سببه. سجلوا الاختيارات الخاطئة وتجاهل المعلومات الناقصة والحاجة إلى الشرح، إلى جانب الوقت المستغرق. يجب ألا ينفذ أي نموذج طلبات شراء فعلية في هذا التمرين.",
        "اربطوا الملاحظات بأدوار المشاركين. قد يؤدي مسؤول مشتريات خبير ومدير فرع جديد مهمتين مختلفتين رغم طلبهما الشاشة نفسها. سجلوا المسؤولية وتكرار الاستخدام قبل جمع النتائج. افحصوا أيضا تكلفة تشغيل كل خيار: البيانات اللازمة، ومن يحدثها، وما يظهر عند غيابها. إذا نظف الفريق جميع السجلات قبل الجلسة، فسجلوا هذه المساعدة. قد يبدو العرض ناجحا بينما يخفي عملا سيضطر العميل إلى القيام به لاحقا.",
        "اختموا المراجعة بقرار موثق: بناء التقرير، أو تجربة قائمة محدودة، أو تأجيل البناء لحسم سؤال عن البيانات. اكتبوا الأدلة والغموض المتبقي والمسؤول وموعد المراجعة. في المتابعة، أعيدوا فحص قرار شراء آخر بدلا من السؤال عن جمال الشاشة فقط. تحققوا من وصول المعلومات اللازمة في الوقت المناسب. مخرج التمرين قرار تنفيذ محدد، ومعيار قبول واضح، ومسؤول عن صيانة البيانات التي يعتمد عليها الحل."
      ],
      "takeaways": [
        "اربطوا طلب التقرير بقرار تشغيلي محدد ومسؤول عنه.",
        "قارنوا البدائل بسجلات افتراضية مشتركة تتضمن بيانات ناقصة.",
        "قيسوا أخطاء الاختيار والمساعدة إلى جانب زمن الإنجاز.",
        "افصلوا النتائج بحسب الدور ووثقوا تكلفة تحديث البيانات.",
        "سجلوا القرار والسؤال المفتوح والمسؤول وموعد المراجعة."
      ],
      "advice": [
        "تمرين مستقل: اربطوا كل حقل بالقرار الذي يدعمه ومسؤول تحديثه وسلوك المنتج عند غيابه."
      ]
    }
  },
  "You Weren't Meant to Have a Boss": {
    "fa": {
      "paragraphs": [
        "ایده محوری این مقاله تاریخی این است که ساختار سلسله‌مراتبی می‌تواند اختیار عمل سازندگان را محدود کند؛ کوچک‌بودن شرکت هم به‌تنهایی آزادی عمل را تضمین نمی‌کند. از اینجا به بعد، سناریو و روش پیشنهادی یک تمرین مستقل تحریریه است، نه نقل یا دستورالعمل منبع. فرض کنید یک تیم نرم‌افزار سفارش‌گیری متوجه شده فروشگاه‌ها هنگام ورود فهرست کالا متوقف می‌شوند. طراح محصول می‌خواهد نمونه فایل ورودی را ساده‌تر کند، اما هر تغییر کوچک منتظر نظر بنیان‌گذار می‌ماند. مسئله‌ای که در این تمرین بررسی می‌کنیم این است: چگونه می‌توان اختیار اجرای یک آزمایش محدود را واگذار کرد و همچنان نتیجه را قابل بررسی نگه داشت؟",
        "نقطه شروع، مشخص‌کردن خود تصمیم است. «بهبود تجربه ورود کالا» دامنه‌ای بسیار باز دارد؛ «آزمایش یک نمونه فایل ساده‌تر برای چند فروشگاه داوطلب» قابل واگذاری است. روی یک برگه بنویسید چه چیزی قابل تغییر است، چه چیزی باید ثابت بماند و چه زمانی تیم باید دوباره هماهنگ شود. در این مثال، متن راهنما و نمونه فایل در اختیار مسئول آزمایش است، اما تغییر داده واقعی مشتری یا قرارداد ورود اطلاعات در دامنه او نیست. این مرزبندی قرار نیست برای هر حرکت مجوز تازه بسازد؛ باید کمک کند فرد پیش از اقدام بداند کدام تصمیم واقعاً با خودش است.",
        "مسئول آزمایش باید به شواهد همان مسئله دسترسی داشته باشد. اگر فقط بنیان‌گذار تماس مشتری را می‌شنود و بقیه یک خلاصه مبهم دریافت می‌کنند، اختیار واگذارشده بر اطلاعات ناقص تکیه دارد. برای این دور، مسئول محصول با رضایت فروشگاه یک نوبت ورود اطلاعات را مشاهده می‌کند و محل توقف، پرسش‌های کاربر و کمک لازم را ثبت می‌کند. اطلاعاتی که برای آزمایش لازم نیست جمع‌آوری نمی‌شود. سپس یک فرضیه مشخص می‌نویسد: آیا نمونه ساده‌تر، نیاز به توضیح شفاهی را کاهش می‌دهد؟ معیار موفقیت باید به همین پرسش پاسخ دهد، نه به تعداد صفحه‌هایی که تیم طراحی کرده است.",
        "پیش از اجرا، شیوه مقایسه را روشن کنید. یک گروه کوچک و داوطلب برای یادگیری اولیه کافی است، اما نتیجه آن را به همه فروشگاه‌ها تعمیم ندهید. روش قبلی را در دسترس نگه دارید و مشخص کنید در صورت خطای فایل یا سردرگمی بیشتر، چه کسی آزمایش را متوقف می‌کند. تعداد کسانی که کار را شروع کرده‌اند، تعداد تکمیل‌ها و دفعات کمک انسانی را جدا ثبت کنید. اگر یکی از اعضای تیم فایل هر مشتری را دستی اصلاح کرده، تکمیل کار را موفقیت مستقل محصول ننامید. هدف این ثبت‌ها حساب‌کشی از شخص نیست؛ باید نشان دهد نمونه جدید کدام بخش کار را آسان کرده و چه زحمتی هنوز پنهان مانده است.",
        "نقش بنیان‌گذار در طول دور باید از ابتدا معلوم باشد. اگر قرار است فقط هنگام عبور از مرز تعیین‌شده وارد تصمیم شود، بازنویسی سلیقه‌ای همه جزئیات در میانه آزمایش، مسئولیت را مبهم می‌کند. در مقابل، مسئول آزمایش هم نباید تغییر دامنه را پشت عبارت «اختیار دارم» پنهان کند. یک زمان مرور کوتاه تعیین کنید و برای موارد خارج از دامنه، مسیر ارجاع مشخص بگذارید. هنگام مرور، ابتدا مشاهده‌ها را ببینید و بعد درباره راه‌حل بحث کنید. اختلاف نظر درباره رنگ یا متن، بدون شاهدی از اثر آن بر انجام کار، نباید جای پرسش اصلی را بگیرد.",
        "پایان دور باید یک تصمیم ثبت‌شده داشته باشد: ادامه با نمونه جدید، اصلاح یک بخش یا بازگشت به روش قبلی. کنار تصمیم بنویسید چه شواهدی داشتید، کدام ابهام باقی مانده و مسئول اقدام بعدی کیست. حتی اگر نمونه جدید بهتر نبود، بررسی کنید آیا فرد توانست در دامنه توافق‌شده تصمیم بگیرد یا همچنان همه چیز به تأیید بنیان‌گذار وابسته ماند. این دو نتیجه متفاوت‌اند: یکی درباره کیفیت راه‌حل است و دیگری درباره کیفیت واگذاری. برای دور بعد، فقط همان مرزی را اصلاح کنید که واقعاً مسئله ساخته است؛ یک آزمایش ناموفق نباید خودکار به لغو همه اختیارهای تیم تبدیل شود."
      ],
      "takeaways": [
        "به‌جای واگذاری یک هدف مبهم، یک تصمیم محدود و قابل اجرا تعریف کنید.",
        "دامنه تغییر، موارد ثابت و شرط ارجاع را پیش از شروع بنویسید.",
        "مسئول تصمیم را به مشاهده مستقیم مسئله کاربر وصل کنید.",
        "تکمیل کار، کل شروع‌ها و میزان کمک انسانی را جدا بسنجید.",
        "مسیر بازگشت و مسئول توقف آزمایش را از قبل مشخص کنید.",
        "کیفیت راه‌حل را جدا از کیفیت واگذاری اختیار بررسی کنید."
      ],
      "advice": [
        "تمرین مستقل: برگه‌ای با شش خانه بسازید: تصمیم، مسئول، دامنه، شاهد مورد انتظار، شرط توقف و تاریخ مرور.",
        "تمرین مستقل: در جلسه مرور، یک مورد انتظار برای تأیید را بررسی کنید و روشن کنید آیا واقعاً خارج از دامنه توافق بوده است."
      ]
    },
    "en": {
      "paragraphs": [
        "The historical essay argues that hierarchy can constrain builders’ initiative, while a small company does not automatically guarantee autonomy. The following scenario and method are an independent editorial exercise, not instructions from the source. Imagine a team building ordering software for shops. Users stall while importing a product list, and a designer wants to try a simpler example file. Instead of delegating the broad goal of improving onboarding, delegate one bounded decision: testing that file with a few willing shops. Write what the experiment owner may change, what must remain fixed, and when coordination is required. Example text can change; altering live customer records is outside this experiment.",
        "The owner needs access to evidence, not just a founder’s summary. With a shop’s agreement, observe an import attempt and record stopping points, questions, and assistance, without collecting unnecessary information. Ask whether the simpler example reduces verbal explanation. Before testing, define the comparison, keep the previous method available, and name the person who can stop the trial if errors or confusion increase. Count starts, completions, and human interventions separately. If a teammate manually repairs every file, completion is not evidence of independent product use. A small cooperative trial can inform the next experiment without representing every shop.",
        "Agree on the founder’s role during the trial and set a short review meeting. Constantly overriding details within the agreed scope makes ownership ambiguous; expanding the scope without coordination does the same. Review observations before preferences, then record one decision: continue, revise a specific part, or return to the previous method. Name the evidence, unresolved questions, and next owner. Evaluate the proposed solution separately from the delegation process. A disappointing file design does not itself show that delegation failed; a useful design does not prove autonomy if every step still required permission. Change only the boundary that the trial showed to be inadequate."
      ],
      "takeaways": [
        "Delegate a bounded decision with an owner and explicit exclusions.",
        "Give the owner direct access to user evidence.",
        "Measure assistance alongside starts and completions.",
        "Agree on a stop condition and a way back before testing.",
        "Review solution quality separately from the delegation process."
      ],
      "advice": [
        "Independent exercise: document the decision, owner, scope, expected evidence, stop condition, and review date on one page."
      ]
    },
    "ar": {
      "paragraphs": [
        "ترى المقالة التاريخية أن التسلسل الإداري قد يقيد مبادرة من يبنون المنتجات، وأن صغر الشركة لا يضمن حرية العمل. السيناريو والطريقة التالية تمرين تحريري مستقل وليسا تعليمات من المصدر. تخيلوا فريقا يطور برنامج طلبات للمتاجر، ويلاحظ تعثر المستخدمين عند استيراد قائمة المنتجات. يريد المصمم تجربة ملف إرشادي أبسط. بدلا من تفويض هدف واسع مثل تحسين البداية، فوضوا قرارا محددا: اختبار الملف مع بضعة متاجر متطوعة. اكتبوا ما يستطيع مسؤول التجربة تغييره، وما يجب تثبيته، ومتى يحتاج إلى التنسيق. يمكن تغيير الشرح والمثال، بينما تعديل سجلات العملاء الفعلية خارج نطاق هذه التجربة.",
        "يحتاج المسؤول إلى دليل مباشر، لا إلى ملخص غامض من المؤسس. بموافقة المتجر، راقبوا محاولة استيراد وسجلوا مواضع التوقف والأسئلة والمساعدة اللازمة، دون جمع معلومات غير ضرورية. اسألوا هل يقلل المثال الأبسط الحاجة إلى الشرح الشفهي. حددوا طريقة المقارنة مسبقا، وأبقوا المسار السابق متاحا، وعينوا من يوقف التجربة إذا زادت الأخطاء أو الحيرة. احسبوا محاولات البدء والإكمال والتدخل البشري بصورة منفصلة. إذا أصلح أحد أفراد الفريق كل ملف يدويا، فلا تسموا الإكمال استخداما مستقلا للمنتج. التجربة الصغيرة المتعاونة تساعد في اختيار الخطوة التالية ولا تمثل جميع المتاجر.",
        "اتفقوا على دور المؤسس خلال التجربة وحددوا موعد مراجعة قصيرا. تغيير كل تفصيل ضمن النطاق المتفق عليه يربك المسؤولية، وكذلك توسيع النطاق دون تنسيق. راجعوا المشاهدات قبل التفضيلات، ثم سجلوا قرارا واحدا: الاستمرار أو تعديل جزء معين أو العودة للطريقة السابقة. اكتبوا الأدلة والأسئلة الباقية ومسؤول الخطوة التالية. افصلوا جودة الحل عن جودة التفويض؛ ضعف تصميم الملف لا يثبت وحده فشل التفويض، ونجاحه لا يثبت الاستقلال إذا احتاجت كل خطوة إلى إذن. عدلوا في الجولة التالية الحد الذي كشفت التجربة قصوره، بدلا من إلغاء صلاحيات الفريق كلها."
      ],
      "takeaways": [
        "فوضوا قرارا محددا مع مسؤول واستثناءات واضحة.",
        "أتيحوا للمسؤول مشاهدة مشكلة المستخدم مباشرة.",
        "احسبوا المساعدة البشرية إلى جانب البدء والإكمال.",
        "حددوا شرط التوقف وطريق العودة قبل الاختبار.",
        "راجعوا جودة الحل بصورة منفصلة عن عملية التفويض."
      ],
      "advice": [
        "تمرين مستقل: وثقوا القرار والمسؤول والنطاق والدليل المتوقع وشرط التوقف وموعد المراجعة في صفحة واحدة."
      ]
    }
  },
  "Why There Aren't More Googles": {
    "fa": {
      "paragraphs": [
        "ایده محوری این مقاله تاریخی این است که تکیه بر تأیید جمعی می‌تواند باعث نادیده‌گرفتن شرکت‌های نوآور شود. ادامه این نوشته تمرین مستقل تحریریه است؛ سناریو و روش آزمون آن از منبع نقل نشده‌اند. فرض کنید تیمی برای کارگاه‌های تعمیر لوازم خانگی، ابزار ثبت قطعه با پیام صوتی می‌سازد. در جلسه معرفی، یک نفر می‌گوید تعمیرکارها وقت ثبت اطلاعات ندارند و دیگری معتقد است دقت تشخیص نام قطعات کافی نیست. این دو مخالفت ظاهراً شبیه‌اند، اما تصمیم‌های متفاوتی می‌طلبند: اولی درباره رفتار کاربر است و دومی درباره عملکرد ابزار. پاسخ کلی «ایده ما آینده دارد» هیچ‌کدام را روشن نمی‌کند.",
        "ابتدا هر مخالفت را به ادعایی تبدیل کنید که بتوان نشانه تأیید یا رد آن را دید. «کسی استفاده نمی‌کند» را به این پرسش محدود کنید: آیا تعمیرکار پس از پایان تعمیر، بدون یادآوری همکار، قطعه مصرف‌شده را ثبت می‌کند؟ «فناوری آماده نیست» را جدا بنویسید: آیا ابزار نام و تعداد قطعه را در صدای واقعی کارگاه درست تشخیص می‌دهد؟ برای هر پرسش، مشخص کنید چه مشاهده‌ای تصمیم تیم را تغییر خواهد داد. جمله‌ای که هیچ نتیجه‌ای نتواند آن را تغییر دهد، فعلاً مبنای خوبی برای آزمایش نیست. هدف جلسه توافق همه حاضران نیست؛ خروجی باید دو پرسش قابل بررسی باشد.",
        "برای یک دور کوتاه، با رضایت مسئول کارگاه چند نوبت کاری را مشاهده کنید و روش فعلی ثبت قطعات را نگه دارید. اگر کسی هنوز دفتر را تکمیل می‌کند، ثبت صوتی نباید بی‌سروصدا جای آن را بگیرد و موجودی واقعی را خراب کند. نمونه اولیه می‌تواند فقط پیش‌نویس بسازد و تأیید نهایی با مسئول ثبت بماند. زمان ضبط، زمان اصلاح و موارد جاافتاده را جدا یادداشت کنید. این جزئیات نشان می‌دهد آیا ابزار واقعاً کاری را کوتاه کرده یا فقط زحمت را از تعمیرکار به مسئول انبار منتقل کرده است. تعداد نوبت‌ها و شرکت‌کنندگان را متناسب با ظرفیت کارگاه از پیش تعیین کنید.",
        "قبل از مشاهده نتیجه، در یک برگه بنویسید «ادعا، شاهد لازم، مسئول جمع‌آوری و تصمیم بعدی». برای نمونه، اگر پیام‌ها مرتب ضبط می‌شوند ولی اصلاح نام قطعه زمان زیادی می‌گیرد، مسیر بعدی بهبود واژگان و نمایش پیش‌نویس است. اگر تشخیص دقیق است اما ضبط فقط با یادآوری انجام می‌شود، باید زمان و جایگاه ثبت در جریان کار را بررسی کرد. این نتیجه‌ها را با هم مخلوط نکنید و یک امتیاز کلی رضایت نسازید. همچنین تعداد فرصت‌های ثبت را در مخرج نگه دارید؛ پنج پیام درست از پنج فرصت با پنج پیام درست از پنجاه فرصت معنای یکسانی ندارد.",
        "در مرور پایان دور، مخالفت اولیه را کنار مشاهده واقعی قرار دهید. نظر فرد باتجربه می‌تواند محل یک خطر را نشان دهد، ولی جای مشاهده را پر نمی‌کند؛ چند استفاده موفق هم مشکل همه کارگاه‌ها را حل‌شده نشان نمی‌دهد. مشخص کنید شرکت‌کنندگان چقدر با تیم آشنا بوده‌اند، ابزار چقدر کمک انسانی گرفته و محیط آزمایش چه تفاوتی با کار روزمره داشته است. اگر مسئول تیم هنگام هر ضبط کنار کاربر ایستاده، نتیجه را استفاده مستقل ننامید. این ثبت محدودیت‌ها به تیم کمک می‌کند دقیقاً بداند در دور بعد چه چیزی باید بدون همراهی امتحان شود.",
        "تصمیم پایان آزمایش را به یک اقدام محدود تبدیل کنید: اصلاح تشخیص نام چند قطعه پرتکرار، جابه‌جایی زمان ثبت، اجرای دور مستقل یا توقف این مسیر. برای اقدام منتخب، یک مسئول و تاریخ مرور بگذارید و ادعاهای حل‌نشده را نگه دارید. اگر نتیجه برخلاف انتظار بود، متن ادعا را بعد از مشاهده عوض نکنید تا آزمایش موفق جلوه کند؛ نسخه تازه فرضیه باید دور تازه‌ای داشته باشد. ارزش این شیوه در قانع‌کردن همه منتقدان نیست. تیم باید بتواند نشان دهد کدام ابهام کمتر شده، کدام هزینه هنوز باقی است و چرا قدم بعدی به همین اندازه محدود انتخاب شده است."
      ],
      "takeaways": [
        "مخالفت رفتاری و مخالفت فنی را به دو پرسش مستقل تبدیل کنید.",
        "پیش از آزمون بنویسید چه مشاهده‌ای تصمیم شما را تغییر می‌دهد.",
        "روش فعلی ثبت موجودی را در دوره آزمایشی حفظ کنید و خروجی ابزار را پیش‌نویس نگه دارید.",
        "زمان ضبط، اصلاح و کار منتقل‌شده به مسئول انبار را جدا بسنجید.",
        "تعداد ثبت‌های درست را همراه با کل فرصت‌های ثبت گزارش کنید.",
        "کمک انسانی و یادآوری را ثبت کنید تا استفاده همراهی‌شده با استفاده مستقل اشتباه نشود.",
        "پایان هر دور، یک اقدام، یک مسئول و تاریخ مرور مشخص کنید."
      ],
      "advice": [
        "تمرین مستقل: جدولی با ستون‌های «مخالفت، فرضیه قابل مشاهده، شاهد، تصمیم بعدی» بسازید؛ برای هر ردیف فقط یک ادعا نگه دارید.",
        "تمرین مستقل: پیش از شروع، نحوه تأیید پیش‌نویس و بازگشت به دفتر قبلی را با مسئول کارگاه روشن کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The historical essay argues that reliance on consensus can cause innovative companies to be overlooked. What follows is an independent editorial exercise, not a procedure from the source. Imagine a team building voice-based parts logging for appliance repair workshops. One reviewer says mechanics will not record their work; another doubts recognition accuracy. These are different objections. Separate the question of whether a mechanic records a used part without reminders from the question of whether the tool correctly identifies its name and quantity in workshop noise.",
        "Before a short trial, write the observation that would change each decision. With the workshop manager’s agreement, preserve the existing inventory record and let the prototype produce drafts for a person to approve. Track recording time, correction time, and missed entries. Count all opportunities to log a part, not just successful recordings. Five correct entries out of five opportunities mean something different from five out of fifty. Include effort transferred to the inventory clerk; faster recording can still leave the whole workflow slower.",
        "Use a worksheet with one claim, required evidence, an owner, and a next decision per row. Frequent recordings with expensive corrections suggest investigating vocabulary or draft review. Accurate recognition with constant reminders suggests investigating when logging fits into the job. Record human assistance and participants’ familiarity with the team. Do not describe accompanied use as independent adoption, and do not generalize a small cooperative workshop trial to every customer. Compare observations with the original claims before rewriting any hypothesis.",
        "End the trial with one bounded action: improve recognition for common parts, move the recording step, run an unassisted trial, or stop this approach. Assign an owner and review date. Keep unresolved claims visible instead of folding everything into a satisfaction score. A changed hypothesis needs a new test; changing the wording afterward does not rescue the old one. The useful output is a clear account of which uncertainty decreased, which workload remains, and what the next trial will establish."
      ],
      "takeaways": [
        "Separate adoption objections from technical performance objections.",
        "Define decision-changing evidence before collecting results.",
        "Keep the existing inventory record and approve prototype drafts.",
        "Measure all logging opportunities, correction effort, and human assistance.",
        "Choose one next action with an owner and review date."
      ],
      "advice": [
        "Independent exercise: use one row per claim and keep the original wording beside the observed result."
      ]
    },
    "ar": {
      "paragraphs": [
        "ترى المقالة التاريخية أن الاعتماد على الإجماع قد يؤدي إلى إغفال شركات مبتكرة. ما يلي تمرين تحريري مستقل؛ السيناريو وخطواته ليسا من المصدر. تخيلوا فريقا يبني أداة لتسجيل قطع الغيار بالصوت في ورش إصلاح الأجهزة. يقول أحد المراجعين إن الفنيين لن يسجلوا القطع، ويشك آخر في دقة التعرف على أسمائها. افصلوا السؤال السلوكي عن التقني: هل يسجل الفني القطعة دون تذكير؟ وهل تستخرج الأداة الاسم والكمية بصورة صحيحة وسط ضجيج الورشة؟ لكل سؤال دليل مختلف وقرار مختلف.",
        "حددوا قبل التجربة الملاحظة التي ستغير قراركم. باتفاق مع مسؤول الورشة، احتفظوا بسجل المخزون الحالي واجعلوا النموذج الأولي ينتج مسودات يراجعها شخص قبل اعتمادها. سجلوا وقت التسجيل والتصحيح والحالات المنسية. احسبوا جميع فرص تسجيل القطع؛ خمس عمليات صحيحة من خمس فرص تختلف عن خمس من خمسين. أضيفوا وقت العمل الذي انتقل إلى مسؤول المخزون، فقد تختصر الأداة وقت الفني وتزيد العبء الكلي. حددوا عدد المشاركين وفترات العمل مسبقا بحسب قدرة الورشة.",
        "استخدموا ورقة فيها ادعاء واحد والدليل المطلوب والمسؤول والقرار التالي في كل صف. إذا تكررت التسجيلات لكن تصحيح أسماء القطع استغرق وقتا طويلا، فابحثوا في المفردات ومراجعة المسودة. إذا كانت الدقة جيدة والتسجيل يحتاج إلى تذكير مستمر، فراجعوا توقيت الخطوة داخل العمل. وثقوا المساعدة البشرية ومعرفة المشاركين بالفريق. الاستخدام بمرافقة الفريق ليس استخداما مستقلا، ونجاح تجربة صغيرة في ورشة متعاونة لا يثبت نجاحها في كل الورش. قارنوا النتائج بصياغة الادعاء الأصلية.",
        "اختموا الجولة بإجراء محدود: تحسين التعرف على قطع متكررة، أو تغيير توقيت التسجيل، أو تجربة دون مساعدة، أو إيقاف هذا المسار. عينوا مسؤولا وموعد مراجعة، واحتفظوا بالأسئلة غير المحسومة. لا تجمعوا النتائج المختلفة في درجة رضا واحدة، ولا تعيدوا صياغة الفرضية بعد مشاهدة النتيجة لتبدو ناجحة؛ الفرضية الجديدة تحتاج إلى اختبار جديد. ينبغي أن يوضح القرار أي غموض انخفض، وأي عبء بقي، وما الذي ستكشفه الجولة التالية تحديدا."
      ],
      "takeaways": [
        "افصلوا اعتراض تبني الاستخدام عن اعتراض الأداء التقني.",
        "حددوا الدليل الذي سيغير القرار قبل بدء التجربة.",
        "حافظوا على سجل المخزون الحالي واعتمدوا مسودات الأداة بعد مراجعتها.",
        "احسبوا جميع فرص التسجيل ووقت التصحيح والمساعدة البشرية.",
        "اختاروا إجراء تاليا واحدا مع مسؤول وموعد مراجعة."
      ],
      "advice": [
        "تمرين مستقل: ضعوا ادعاء واحدا في كل صف واحتفظوا بصياغته الأصلية إلى جانب النتيجة المرصودة."
      ]
    }
  },
  "The High-Res Society": {
    "fa": {
      "paragraphs": [
        "ایده محوری این مقاله تاریخی این است که در محیط فناوریِ پرشتاب، سرعت گروه‌های کوچک می‌تواند از مزیت اندازه مهم‌تر شود. ادامه نوشته یک تمرین مستقل تحریریه است؛ سناریو، معیارها و دستور کار آن از منبع نقل نشده‌اند. فرض کنید شرکتی شش‌نفره نرم‌افزار مدیریت سفارش می‌سازد و فعال‌شدن حساب مشتریان جدید چند روز طول می‌کشد. همه مشغول‌اند، ولی هر تغییر متن راهنما باید از پشتیبانی به محصول و سپس به بنیان‌گذار برسد. پیش از استخدام یا تغییر ساختار، لازم است معلوم شود زمان در اجرای کار صرف می‌شود یا در انتظار تصمیم. کوچکی تعداد کارکنان به‌تنهایی پاسخ این پرسش را نمی‌دهد.",
        "پنج حساب اخیر را انتخاب کنید و مسیر هرکدام را از تحویل اطلاعات تا ثبت نخستین سفارش دنبال کنید. برای هر مرحله، زمان شروع، پایان، انتظار و دلیل توقف را بنویسید. نمونه را هم از حساب‌های موفق و هم از حساب‌های متوقف‌شده بردارید؛ بررسی فقط مشتریان فعال، مانع‌های مهم را پنهان می‌کند. ممکن است ورود اطلاعات ده دقیقه زمان ببرد اما تأیید متن پیام دو روز معطل بماند. این اعداد در سناریوی ما فرضی‌اند و باید با ثبت واقعی جایگزین شوند. خروجی بررسی یک نقشه ساده از توقف‌هاست که نشان می‌دهد کدام تأخیر داخل شرکت است و کدام به پاسخ مشتری وابسته است.",
        "برای یک هفته، یک نفر از پشتیبانی و یک نفر از محصول را مسئول بهبود همین مسیر کنید. در برگه مأموریت، نتیجه مورد انتظار و حدود اختیارشان را روشن بنویسید: اصلاح متن راهنمای موجود و جابه‌جایی ترتیب توضیحات مجاز است؛ تغییر قیمت، سطح دسترسی یا تعهد قراردادی نیازمند تصمیم جداگانه است. برای هر تصمیم خارج از محدوده، یک پاسخ‌گو و موعد پاسخ تعیین کنید. اگر تیم فقط مسئول نتیجه باشد اما برای کوچک‌ترین اصلاح اجازه بخواهد، همان صف قبلی با عنوان تازه ادامه پیدا می‌کند. اختیار باید به نوع تغییر متصل باشد و برای همکاران دیگر هم قابل مشاهده بماند.",
        "معیار اصلی را فاصله دریافت اطلاعات کامل تا ثبت اولین سفارش صحیح قرار دهید. کنار آن، تعداد حساب‌های شروع‌شده، حساب‌های تمام‌نشده، خطاهای ثبت و دقیقه‌های پشتیبانی هر حساب را نگه دارید. سریع‌ترشدن چند مشتری آسان نباید مشکل مشتریان دشوار را از گزارش حذف کند. بازه انتظار پاسخ مشتری را نیز جدا ثبت کنید تا مسئولیت تیم با عاملی بیرون از اختیارش مخلوط نشود. در نمونه کوچک به یک میانگین دل نبندید؛ مسیر هر حساب را مرور کنید. هدف این دور، پیدا کردن یک گلوگاه قابل اصلاح است، نه اثبات قطعی اینکه روش جدید برای همه مشتریان بهتر است.",
        "استقلال این دو نفر، نیاز به هماهنگی را از بین نمی‌برد. یک یادداشت مشترک کافی است که نسخه فعال راهنما، تغییر انجام‌شده، مسئول تغییر و روش برگشت را نشان دهد. پیش از شروع، فروش بداند کدام وعده‌ها تغییر نکرده و پشتیبانی بداند در صورت خطا از کدام نسخه استفاده کند. اگر تغییر در راه‌اندازی حساب، کار اضافی به تیم دیگری تحمیل می‌کند، زمان آن کار هم در ارزیابی ثبت شود. انتقال صف انتظار به همکار دیگر به معنای بهبود مسیر نیست. اگر پاسخ‌گو در دسترس نبود، تغییر خارج از محدوده متوقف می‌شود؛ نبود پاسخ نباید مجوز خودکار تلقی شود.",
        "در پایان هفته، برای هر حساب نتیجه را با خط شروع مقایسه و تفاوت شرایط را ثبت کنید. شاید ترتیب توضیحات بهتر شده باشد، اما مشتریان این هفته تجربه بیشتری داشته‌اند؛ این احتمال را در تفسیر حفظ کنید. اگر یک توقف مشخص کوتاه شده و خطا یا فشار پشتیبانی بالا نرفته، همان حدود اختیار را برای یک دور دیگر نگه دارید. اگر تعداد اصلاحات اشتباه بیشتر شده، نسخه قبلی را برگردانید و علت را بررسی کنید. تصمیم نهایی باید یک تغییر روشن، مسئول مشخص و موعد مرور داشته باشد. ساختار تیم زمانی ارزش دارد که کار مشتری با هزینه قابل مشاهده پیش برود؛ تعداد جلسه‌های کمتر به‌تنهایی نتیجه محصول نیست."
      ],
      "takeaways": [
        "پنج حساب اخیر، شامل حساب‌های متوقف‌شده، را مرحله‌به‌مرحله بررسی کنید.",
        "زمان اجرای کار، انتظار داخلی و انتظار پاسخ مشتری را جدا ثبت کنید.",
        "برای یک مسیر مشخص، مسئول نتیجه و حدود اختیار تصمیم را مکتوب کنید.",
        "برای تصمیم‌های خارج از اختیار، پاسخ‌گو و موعد پاسخ تعیین کنید.",
        "سرعت فعال‌سازی را کنار خطا، حساب‌های ناتمام و زمان پشتیبانی بسنجید.",
        "هزینه‌ای را که تغییر به تیم‌های دیگر منتقل می‌کند در گزارش نگه دارید.",
        "پس از یک هفته، ادامه یا بازگشت را با شاهد و موعد مرور بعدی ثبت کنید."
      ],
      "advice": [
        "تمرین مستقل: برای هر توقف یک ردیف با «تصمیم لازم، صاحب تصمیم، زمان درخواست، زمان پاسخ» بسازید؛ عنوان کلی «منتظر هماهنگی» امکان اصلاح نمی‌دهد.",
        "تمرین مستقل: پیش از تغییر راهنما، نسخه قبلی و مسئول بازگرداندن آن را مشخص کنید؛ آزمایش باید راه پایان روشن داشته باشد."
      ]
    },
    "en": {
      "paragraphs": [
        "The historical essay argues that, in rapidly changing technology, small-group speed can outweigh advantages of size. The following is an independent editorial exercise; its scenario and procedure are not taken from the source. Imagine six people building order-management software. Customer account setup takes days because every help-text revision travels from support to product to a founder. Before hiring, investigate where the time goes: task execution, internal decisions, or customer responses.",
        "Trace five recent accounts, including incomplete ones, from receiving the required information to the first correct order. Record work and waiting separately at each stage, with a specific reason for each pause. Give one support colleague and one product colleague a one-week assignment to improve this path. State their authority in writing: revising existing guidance and changing explanation order are allowed; pricing, access permissions, and contractual commitments require a separate decision. Name a responder and response deadline for exceptions. Responsibility without permission to make the relevant change leaves the original queue intact.",
        "Measure elapsed time from complete input to the first correct order, alongside the number of started and unfinished accounts, errors, and support minutes per account. Separate customer-response delays from internal waiting. Review individual cases instead of relying on an average from a small sample. Keep a shared change note with the active version, owner, and rollback procedure. Include any extra work imposed on sales or support in the assessment. Moving a delay to another colleague is not a workflow improvement. If an exception has no available decision owner, hold it; silence is not authorization.",
        "At the weekly review, compare cases with the baseline and document differences in customer experience or task difficulty. A faster week alone cannot establish causation. Retain the decision boundary for another trial if a particular delay shrank without increasing errors or support load. Restore the earlier version if errors increased and investigate before repeating. Record one next change, an owner, and a review date. Two practical worksheets help: a decision log with request and response timestamps, and a version record naming the person who can restore the previous guidance."
      ],
      "takeaways": [
        "Trace both completed and incomplete accounts, separating work from waiting.",
        "Write the permitted changes and assign an owner for exceptions.",
        "Track activation time alongside errors, unfinished accounts, and support effort.",
        "Count additional work imposed on other teams and preserve a rollback path.",
        "Review individual evidence and customer differences before extending the trial."
      ]
    },
    "ar": {
      "paragraphs": [
        "تطرح هذه المقالة التاريخية أن سرعة المجموعات الصغيرة قد تتفوق على مزايا الحجم عندما تتغير التكنولوجيا بسرعة. ما يلي تمرين تحريري مستقل؛ السيناريو والخطوات ليسا منقولين من المصدر. تخيلوا شركة من ستة أشخاص تبني برنامجا لإدارة الطلبات، ويستغرق إعداد حساب العميل عدة أيام لأن كل تعديل في نص المساعدة ينتقل من الدعم إلى المنتج ثم إلى المؤسس. قبل التوظيف، حددوا أين يذهب الوقت: تنفيذ المهمة أم انتظار قرار داخلي أم انتظار رد العميل.",
        "تتبعوا خمسة حسابات حديثة، بينها حسابات لم تكمل الإعداد، من استلام المعلومات المطلوبة إلى تسجيل أول طلب صحيح. افصلوا العمل عن الانتظار في كل مرحلة وسجلوا سبب التوقف بدقة. كلفوا شخصا من الدعم وآخر من المنتج بتحسين المسار لمدة أسبوع. اكتبوا حدود الصلاحية: تعديل الإرشادات الحالية وترتيب الشرح مسموح، أما السعر وصلاحيات الوصول والالتزامات التعاقدية فتحتاج إلى قرار منفصل. حددوا مسؤولا وموعد رد لكل استثناء. تحميل الفريق مسؤولية النتيجة دون السماح بالتعديل المطلوب يبقي الانتظار السابق قائما.",
        "قيسوا الزمن بين اكتمال المعلومات وتسجيل أول طلب صحيح، مع عدد الحسابات التي بدأت والتي لم تنته، وأخطاء التسجيل ودقائق الدعم لكل حساب. افصلوا انتظار العميل عن الانتظار الداخلي، وراجعوا كل حالة بدلا من الاعتماد على متوسط عينة صغيرة. احتفظوا بسجل مشترك يوضح النسخة الحالية والتغيير والمسؤول وطريقة العودة. احسبوا أيضا أي عمل إضافي ينقل إلى المبيعات أو الدعم؛ نقل التأخير إلى زميل آخر لا يحسن المسار. إذا تعذر الوصول إلى صاحب قرار الاستثناء، يظل التغيير معلقا؛ غياب الرد ليس موافقة.",
        "في نهاية الأسبوع، قارنوا الحالات بخط البداية وسجلوا اختلاف خبرة العملاء وصعوبة المهام. أسبوع أسرع لا يثبت وحده سبب التحسن. أبقوا حدود الصلاحية لدورة أخرى إذا تقلص توقف محدد دون زيادة الأخطاء أو عبء الدعم. أعيدوا النسخة السابقة إذا زادت الأخطاء، ثم افحصوا السبب. وثقوا تغييرا تاليا واحدا ومسؤولا وموعد مراجعة. يفيد هنا سجل للقرار يضم وقت الطلب والرد، وسجل للنسخة يحدد من يستطيع استعادة الإرشادات السابقة. هذان نموذجان عمليان لهذا التمرين المستقل."
      ],
      "takeaways": [
        "تتبعوا الحسابات المكتملة وغير المكتملة وافصلوا العمل عن الانتظار.",
        "اكتبوا التغييرات المسموحة وحددوا صاحب قرار لكل استثناء.",
        "قيسوا زمن التفعيل مع الأخطاء والحسابات غير المكتملة وجهد الدعم.",
        "احسبوا العمل المنقول إلى الفرق الأخرى وحافظوا على طريقة للعودة.",
        "راجعوا أدلة كل حالة واختلاف العملاء قبل توسيع التجربة."
      ]
    }
  },
  "The Power of the Marginal": {
    "fa": {
      "paragraphs": [
        "ایده محوری مقاله این است که بیرون‌بودن از حلقه شرکت‌های شناخته‌شده می‌تواند فضایی برای تجربه‌کردن فراهم کند؛ نداشتن جایگاه رسمی به‌تنهایی کیفیت کار را تعیین نمی‌کند. ادامه این نوشته یک تمرین مستقل تحریریه است و مثال‌ها و روش آن از منبع نقل نشده‌اند. فرض کنید تیمی دونفره برای چاپخانه‌های کوچک ابزار ثبت سفارش ساخته است. در گفت‌وگوهای اولیه، یک مدیر درباره سابقه شرکت می‌پرسد و مدیر دیگری می‌گوید اپراتورش نمی‌تواند مشخصات سفارش را اصلاح کند. هر دو پاسخ مهم‌اند، اما برای تصمیم درباره هفته بعد باید معلوم شود هرکدام دقیقاً به کدام مانع اشاره دارند.",
        "پیش از پاسخ‌دادن به اعتراض‌ها، یک مسیر کامل سفارش را با مسئول چاپخانه روی کاغذ ترسیم کنید: دریافت مشخصات، تأیید نسخه، ثبت تغییر و تحویل به اپراتور. برای هر مرحله بنویسید چه کسی تصمیم می‌گیرد و چه اطلاعاتی باید همراه سفارش بماند. ممکن است خریدار ابزار مدیر باشد، ولی فردی که هر روز با آن کار می‌کند مسئول پذیرش باشد. یک گفت‌وگوی رضایت‌بخش با مدیر، نیاز اپراتور را روشن نمی‌کند. خروجی این بررسی یک فهرست قابلیت بلند نیست؛ یک سفارش نمونه و چند نقطه مشخص است که در آن‌ها امکان گم‌شدن اطلاعات یا دوباره‌کاری وجود دارد.",
        "آزمایش نخست را روی نسخه‌ای ساختگی از یک سفارش اجرا کنید: برای نمونه، مشتری تعداد کارت‌ها را تغییر داده و اپراتور باید نسخه تأییدشده را تشخیص دهد. پیش از جلسه، پاسخ درست و معیار پایان را بنویسید؛ آیا کاربر بدون پرسیدن از سازنده می‌تواند تعداد نهایی و مسئول تأیید را پیدا کند؟ زمان شروع و پایان، تعداد سؤال‌ها و خطاهای باقی‌مانده را ثبت کنید. همان کار را با روش فعلی چاپخانه نیز انجام دهید تا معلوم شود ابزار تازه چه تغییری ایجاد کرده است. یک مشاهده برای حکم کلی کافی نیست، اما می‌تواند نشان دهد در نسخه بعد باید کدام مسیر را اصلاح کرد.",
        "سؤال درباره سابقه شرکت را به یک نیاز مشخص تبدیل کنید. از مشتری بپرسید برای پذیرفتن یک آزمایش محدود چه شاهدی لازم دارد: نمونه خروجی، امکان گرفتن فایل داده‌ها، زمان پاسخ‌گویی یا معرفی مشتری قبلی؟ فقط مواردی را وعده دهید که واقعاً دارید. اگر معرفی مشتری قبلی ممکن نیست، آن را صریح بگویید و ببینید آیا آزمایش با داده ساختگی همچنان ارزش دارد. اگر مشتری به تضمینی نیاز دارد که تیم قادر به ارائه آن نیست، نتیجه را «مانع پذیرش» ثبت کنید. این نتیجه را با «مسیر اصلاح سفارش کار نمی‌کند» یکی نکنید؛ اولی درباره شرایط ورود به همکاری است و دومی درباره رفتار محصول.",
        "برای هفته آزمایش سقف تعهد تعیین کنید: چند جلسه مشاهده، چند ساعت رفع اشکال و چه زمانی برای پاسخ به مشتری در دسترس است. یک نفر مسئول ثبت شواهد باشد و دیگری تغییر نسخه را انجام دهد؛ پیش از جلسه بعد، هر دو یادداشت‌ها را مرور کنند. درخواست تازه‌ای مثل اتصال به حسابداری را همراه هزینه زمانی و کاری که عقب می‌اندازد ثبت کنید. اگر برای فهمیدن مشکل ثبت سفارش به آن اتصال نیاز ندارید، در همین دور تعهد اجرای آن ندهید. این محدودیت باید با مشتری توافق شود تا آزمایش کوچک ناخواسته به استقرار کامل و پشتیبانی نامحدود تبدیل نشود.",
        "در پایان هفته، تصمیم را در یک برگه بنویسید: چه چیزی مشاهده شد، کدام توضیح هنوز فرضیه است و گام بعد چه شاهد تازه‌ای می‌آورد؟ اگر کاربر نسخه درست را پیدا نکرد، مسیر نمایش تغییرات را اصلاح کنید و همان سناریو را دوباره بسنجید. اگر کار با محصول انجام شد ولی شرایط همکاری پذیرفته نشد، درباره مانع پذیرش تصمیم بگیرید؛ افزودن قابلیت شاید هیچ کمکی نکند. اگر تنها شاهد، اظهار علاقه در جلسه است، هنوز استفاده مستقل را نشان نداده‌اید. ادامه، بازطراحی یا توقف آزمایش باید به همین شواهد و ظرفیت تیم متصل باشد و برای هر تصمیم، مسئول و موعد بازبینی مشخص شود."
      ],
      "takeaways": [
        "خریدار، کاربر روزانه و مسئول تأیید سفارش را جدا مشخص کنید.",
        "یک سفارش نمونه را از دریافت تا تحویل ترسیم و محل گم‌شدن اطلاعات را ثبت کنید.",
        "سناریوی تغییر تعداد را با داده ساختگی و پاسخ درستِ ازپیش‌تعیین‌شده آزمایش کنید.",
        "زمان، سؤال‌های کاربر و خطاهای باقی‌مانده را در ابزار تازه و روش فعلی مقایسه کنید.",
        "مانع پذیرش همکاری را جدا از نقص قابل مشاهده در محصول ثبت کنید.",
        "برای جلسات، رفع اشکال و پاسخ‌گویی سقف زمانی توافق کنید.",
        "هر تصمیم ادامه یا توقف را به شاهد مشخص، مسئول و موعد بازبینی وصل کنید."
      ],
      "advice": [
        "تمرین مستقل: برگه بازخورد را به چهار ستون «گفته مشتری»، «مشاهده»، «فرضیه» و «آزمایش بعدی» تقسیم کنید؛ یک اعتراض کلی را بدون پرسش تکمیلی به درخواست قابلیت تبدیل نکنید.",
        "تمرین مستقل: قبل از ارائه، تعداد سفارش را دو بار تغییر دهید و از همکار بخواهید نسخه نهایی و تأییدکننده آن را پیدا کند؛ مسیر اصلاح باید به اندازه مسیر ثبت اولیه روشن باشد."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay argues that being outside established circles can leave room to experiment; institutional standing alone does not determine the quality of work. What follows is an independent editorial exercise, not a procedure or example from the source. Imagine a two-person team testing an order-entry tool for small print shops. One manager asks about the company’s track record; another says an operator cannot correct an order. The next decision depends on understanding each objection precisely.",
        "Map one order from receiving specifications through approval, revision, and handoff to an operator. Identify the buyer, daily user, and person who authorizes changes. Then create a synthetic order in which the customer changes the quantity. Write the correct final state before testing. Can the operator identify the approved quantity and approver without asking a builder? Record completion time, questions, and unresolved errors. Run the same task using the shop’s existing method. A single observation does not establish broad superiority, but it can identify a particular workflow to revise.",
        "Ask what evidence the manager needs to accept a limited trial: a sample output, a data export, a response window, or a customer reference. Offer only what actually exists. If there is no previous customer, say so and determine whether a trial with synthetic data remains worthwhile. Record an unmet cooperation requirement separately from a failed product task. Agree a weekly limit for observation sessions, fixes, and support. Assign one person to evidence collection and another to the revision, with a joint review before the next session. Log the cost of an accounting integration request and what it would displace before making a commitment.",
        "Close the week with a decision sheet: observed result, remaining hypothesis, next evidence needed, owner, and review date. If the operator chose the wrong revision, change that flow and repeat the scenario. If the task succeeded but the cooperation conditions were unacceptable, decide whether that acceptance barrier can be addressed; another feature may not help. Interest expressed in a meeting is still different evidence from independent task completion. An additional exercise is to revise the quantity twice before a demonstration and ask a colleague to locate the final approval. Another is to separate customer statement, observation, hypothesis, and next experiment into four feedback columns."
      ],
      "takeaways": [
        "Identify the buyer, daily operator, and approver before designing the trial.",
        "Compare the same synthetic revision task in the new tool and existing workflow.",
        "Record cooperation requirements separately from observed product failures.",
        "Agree a cap on trial sessions, fixes, and support before accepting extra work.",
        "Give the next decision an evidence requirement, an owner, and a review date."
      ]
    },
    "ar": {
      "paragraphs": [
        "تطرح المقالة أن العمل خارج الدوائر المعروفة قد يتيح مساحة للتجربة؛ فالمكانة المؤسسية وحدها لا تحدد جودة العمل. ما يلي تمرين تحريري مستقل، وليست أمثلته وخطواته منقولة من المصدر. تخيلوا فريقا من شخصين يختبر أداة لتسجيل الطلبات في مطابع صغيرة. يسأل مدير عن سجل الشركة، بينما يقول مدير آخر إن الموظف لا يستطيع تصحيح الطلب. يحتاج قرار الأسبوع المقبل إلى فهم كل اعتراض بدقة.",
        "ارسموا مسار طلب واحد، من استلام المواصفات إلى الموافقة والتعديل وتسليمه إلى موظف التشغيل. حددوا المشتري والمستخدم اليومي وصاحب صلاحية اعتماد التغييرات. أنشئوا بعد ذلك طلبا ببيانات افتراضية يغير فيه العميل الكمية، واكتبوا النتيجة الصحيحة قبل الاختبار. هل يستطيع الموظف العثور على الكمية المعتمدة واسم المسؤول عن اعتمادها دون سؤال أحد المطورين؟ سجلوا زمن الإنجاز والأسئلة والأخطاء المتبقية، ثم نفذوا المهمة نفسها بالطريقة الحالية للمطبعة. لا تكفي ملاحظة واحدة لإثبات تفوق عام، لكنها قد تحدد مسارا يحتاج إلى تعديل واضح.",
        "اسألوا المدير عن الدليل اللازم لقبول تجربة محدودة: نموذج للمخرجات، أو تصدير للبيانات، أو وقت استجابة معلوم، أو مرجع من عميل سابق. لا تعدوا إلا بما يتوفر فعلا. إن لم يوجد عميل سابق، اذكروا ذلك وحددوا ما إذا كانت تجربة ببيانات افتراضية تظل مفيدة. سجلوا شروط التعاون غير المتحققة منفصلة عن فشل مهمة داخل المنتج. اتفقوا على حد أسبوعي لجلسات الملاحظة والإصلاح والدعم. يتولى شخص جمع الشواهد ويتولى الآخر التعديل، ثم يراجعان النتائج معا قبل الجلسة التالية. عند طلب ربط الأداة بالمحاسبة، سجلوا الوقت المطلوب والعمل الذي سيؤجل قبل تقديم أي التزام.",
        "اختتموا الأسبوع بورقة قرار تحدد النتيجة المشاهدة والفرضية المتبقية والدليل المطلوب لاحقا والمسؤول وموعد المراجعة. إذا اختار الموظف نسخة خاطئة، عدلوا مسار عرض التغييرات وأعيدوا السيناريو. وإذا نجحت المهمة ولم تقبل شروط التعاون، فقرروا إمكان معالجة عائق القبول؛ فقد لا تفيد ميزة إضافية. التعبير عن الاهتمام في اجتماع يظل دليلا مختلفا عن إنجاز المهمة باستقلال. تمرين إضافي: غيروا الكمية مرتين قبل العرض واطلبوا من زميل العثور على الاعتماد النهائي. وتمرين آخر: قسموا ورقة الملاحظات إلى قول العميل، والمشاهدة، والفرضية، والتجربة التالية."
      ],
      "takeaways": [
        "حددوا المشتري والمستخدم اليومي وصاحب صلاحية الاعتماد قبل التجربة.",
        "قارنوا مهمة التعديل نفسها ببيانات افتراضية في الأداة الجديدة والطريقة الحالية.",
        "افصلوا شروط قبول التعاون عن إخفاقات المنتج التي تمت ملاحظتها.",
        "اتفقوا على سقف للجلسات والإصلاح والدعم قبل قبول أعمال إضافية.",
        "حددوا لكل قرار دليلا مطلوبا ومسؤولا وموعدا للمراجعة."
      ]
    }
  },
  "A Student's Guide to Startups": {
    "fa": {
      "paragraphs": [
        "ایده محوری این مقاله تاریخی، تفاوت پروژه‌ای برای کلاس با محصولی برای کاربر است. فرصتی که محیط دانشگاه برای شناخت همکاران فراهم می‌کند، در کنار عادت به ساختن برای نیاز واقعی معنا پیدا می‌کند. ادامه این نوشته یک راهنمای مستقل تحریریه است؛ مثال و مراحل آن از منبع نقل نشده‌اند. فرض کنید دو دانشجو ابزاری برای امانت‌دادن تجهیزات یک کارگاه ساخته‌اند. نمایش برنامه در کلاس خوب پیش رفته، اما هنوز معلوم نیست مسئول کارگاه در روز شلوغ هم بتواند از آن استفاده کند. مسئله این تمرین، انتخاب یک آزمایش کوچک برای فهمیدن همین فاصله است، نه تصمیم فوری درباره تأسیس شرکت یا ترک تحصیل.",
        "نقطه شروع را یک رخداد قابل مشاهده قرار دهید: مسئول کارگاه هنگام تحویل ابزار باید بداند چه کسی آن را گرفته و چه زمانی برمی‌گرداند. با اجازه او یک نوبت کاری را مشاهده کنید و مسیر فعلی را روی کاغذ بکشید. زمان انتظار، سؤال‌های تکراری و مواردی را که ثبت نمی‌شوند جدا بنویسید. ممکن است مشکل اصلی، یافتن وضعیت ابزار باشد؛ ممکن است ثبت تحویل از ابتدا ناقص انجام شود. پیش از افزودن قابلیت، مشخص کنید قرار است کدام یک را بررسی کنید. برای نمونه نخست از نام و اطلاعات تماس واقعی استفاده نکنید؛ شناسه‌های ساختگی برای آزمودن مسیر ثبت و جست‌وجو کافی‌اند.",
        "آزمایش را به یک قفسه و یک نوبت کاری محدود کنید. مسئول کارگاه باید بتواند یک تحویل و یک بازگشت را بدون راهنمایی سازندگان ثبت کند و وضعیت نهایی را دوباره پیدا کند. پیش از آغاز، روش بازگشت به دفتر فعلی را مشخص کنید تا اختلال ابزار آزمایشی کارگاه را متوقف نکند. ثبت کنید کدام مرحله مستقل انجام شد، کجا توضیح لازم بود و کجا اطلاعات دوباره وارد شد. صرف اینکه برنامه خطا نداد، نشانه آسان‌بودن کار نیست؛ اگر سازنده مدام کنار کاربر بایستد، نتیجه درباره کاربرد مستقل محصول مبهم می‌ماند. داده آزمایش را نیز با دفتر عملیاتی مخلوط نکنید.",
        "همین آزمایش می‌تواند کیفیت همکاری دو سازنده را آشکار کند، به شرط آنکه نقش‌ها روشن باشند. یک نفر مشاهده و ثبت بازخورد را بر عهده بگیرد و دیگری مسئول رفع اشکال نسخه آزمایشی باشد. برای تغییرات وسط جلسه یک قاعده بگذارید: خطایی که آزمایش را متوقف می‌کند بررسی شود، اما درخواست تازه در فهرست جدا بماند. پس از جلسه نقش‌ها را عوض کنید تا هر دو کار پشتیبانی و مشاهده را تجربه کنند. در مرور همکاری درباره رفتار مشخص حرف بزنید: آیا اشکال به‌موقع گزارش شد، آیا وعده خارج از ظرفیت داده شد، و آیا یادداشت‌ها برای نفر دیگر قابل استفاده بود؟ این شواهد از برداشت کلی درباره خوش‌فکری همکار کاربردی‌ترند.",
        "زمان در دسترس را پیش از قول‌دادن به کارگاه حساب کنید. در هفته امتحان ممکن است هیچ‌کدام توان پاسخ فوری نداشته باشند؛ آن محدودیت باید در برنامه آزمایش دیده شود. یک بازه پاسخ‌گویی مشخص، یک مسئول تماس و یک روش توقف استفاده تعیین کنید. برای هر درخواست تازه بنویسید اجرای آن کدام کار فعلی را عقب می‌اندازد. اگر کارگاه فقط با حضور روزانه یکی از سازندگان می‌تواند کار کند، این هزینه زمانی بخشی از نتیجه آزمایش است. برای تصمیم بعدی، زمان مشاهده، رفع اشکال و پاسخ‌گویی را کنار هم بگذارید؛ ساعت برنامه‌نویسی به‌تنهایی تصویر کاملی از تعهد پروژه نمی‌دهد.",
        "در پایان، گزارش کوتاهی بنویسید که واقعیت و تفسیر را جدا کند. واقعیت می‌تواند این باشد که مسئول کارگاه تحویل را مستقل ثبت کرد اما برای اصلاح اشتباه کمک خواست؛ تفسیر، این فرضیه است که مسیر اصلاح به توضیح روشن‌تری نیاز دارد. دور بعد فقط همان مسیر را تغییر دهید و دوباره امتحان کنید. اگر دسترسی به کاربر یا ظرفیت پشتیبانی فراهم نیست، توقف موقت با موعد بازبینی تصمیم قابل دفاعی است. اگر استفاده مستقل ممکن شد، گام بعد می‌تواند آزمایش در نوبتی دیگر باشد؛ هنوز شاهدی برای تعمیم به همه کارگاه‌ها ندارید. خروجی این تمرین یک تصمیم مستند درباره مرحله بعد است، نه صرفاً نسخه‌ای با قابلیت‌های بیشتر."
      ],
      "takeaways": [
        "یک رخداد عملیاتی مشخص انتخاب کنید و مسیر فعلی انجام آن را با اجازه کاربر مشاهده کنید.",
        "آزمایش نخست را به یک قفسه، یک نوبت و داده ساختگی محدود کنید.",
        "ثبت مستقل، نیاز به کمک و ورود دوباره اطلاعات را جدا گزارش کنید.",
        "پیش از شروع، راه بازگشت به روش فعلی کارگاه را مشخص کنید.",
        "نقش مشاهده و رفع اشکال را تقسیم و سپس جابه‌جا کنید؛ همکاری را با رفتار قابل مشاهده بسنجید.",
        "زمان پشتیبانی و محدودیت هفته امتحان را پیش از وعده‌دادن ثبت کنید.",
        "در مرور، واقعیت را از فرضیه جدا کنید و دور بعد فقط یک مسیر را تغییر دهید."
      ],
      "advice": [
        "تمرین مستقل: برگه‌ای با سه ستون «کار انجام‌شده»، «کمک لازم» و «تغییر پیشنهادی» آماده کنید؛ هنگام مشاهده فقط دو ستون اول را پر کنید.",
        "تمرین مستقل: قبل از جلسه، یک ثبت اشتباه با داده ساختگی ایجاد کنید و ببینید کاربر چگونه آن را اصلاح می‌کند؛ پایان خوش مسیر عادی کافی نیست."
      ]
    },
    "en": {
      "paragraphs": [
        "This historical essay distinguishes a class project from a product for users, and connects the opportunity to meet collaborators at university with building for actual needs. The following is an independent editorial exercise; its scenario and procedure are not taken from the source. Imagine two students testing an equipment-loan tool in a workshop after a successful classroom demonstration.",
        "Start with one observable event: handing out a tool and recording its return. With permission, observe a shift and map the current process, separating waiting, repeated questions, and missing records. Pick one problem to investigate. Limit the trial to one shelf and one shift, using synthetic identifiers rather than personal information. Ask the workshop operator to record a loan, register its return, and retrieve the final status without coaching. Agree how to revert to the existing log if the trial fails. Record independent completion, requests for help, and duplicate entry separately. A session with no software crash still tells little about usability if a builder guides every step.",
        "Use the trial to examine collaboration as well. One builder observes and records feedback; the other handles blocking defects. Keep new feature requests in a separate list, then exchange roles after the session. Discuss specific behavior: reporting a problem promptly, avoiding promises beyond capacity, and leaving notes the other person can use. Before promising another session, account for exams and support availability. Name a contact, a response window, and a way to stop the trial. Record observation, fixes, and support time together; coding hours alone understate the commitment. For each new request, identify the current task it would displace.",
        "Close with a decision that separates evidence from interpretation. An operator completing the loan but needing help to correct a mistake is an observation; an unclear correction flow is a hypothesis. Change that flow alone for the next trial. If access or support capacity is unavailable, pause with a review date. If independent use works, try another shift before drawing conclusions about other workshops. An independent exercise is to create a synthetic entry error and observe recovery. Another is to keep a worksheet with task completed, assistance needed, and proposed change; fill the last column only after observation ends."
      ],
      "takeaways": [
        "Bound the trial to one shelf and shift, with synthetic data and a fallback procedure.",
        "Measure independent completion separately from coaching and duplicate entry.",
        "Rotate observation and defect-handling roles, then review specific collaboration behavior.",
        "Include support availability and exam commitments before agreeing to another session.",
        "Separate observations from hypotheses and change one workflow in the next trial."
      ],
      "advice": [
        "Independent exercise: test recovery from a synthetic entry error, not just successful entry.",
        "Independent exercise: record completed tasks and assistance first; propose changes after the session."
      ]
    },
    "ar": {
      "paragraphs": [
        "تميز هذه المقالة التاريخية بين مشروع للصف ومنتج للمستخدم، وتربط فرصة التعرف إلى شركاء في الجامعة بالبناء لحاجة فعلية. ما يلي تمرين تحريري مستقل؛ السيناريو والإجراءات ليست منقولة من المصدر. تخيلوا طالبين يختبران أداة لإعارة معدات ورشة بعد نجاح عرضها في الصف.",
        "ابدؤوا بحدث يمكن ملاحظته: تسليم أداة وتسجيل عودتها. راقبوا نوبة عمل بإذن المسؤول وارسموا الطريقة الحالية، مع فصل الانتظار والأسئلة المتكررة والسجلات الناقصة. اختاروا مشكلة واحدة للفحص. احصروا التجربة في رف واحد ونوبة واحدة واستخدموا معرفات اصطناعية بدلا من المعلومات الشخصية. اطلبوا من المسؤول تسجيل الإعارة والعودة والعثور على الحالة النهائية دون إرشاد من المطورين. اتفقوا مسبقا على العودة إلى السجل الحالي إذا تعطلت التجربة. سجلوا الإنجاز المستقل والحاجة إلى المساعدة وإدخال البيانات مرتين كلًّا على حدة. غياب العطل البرمجي لا يثبت سهولة الاستخدام إذا كان أحد المطورين يشرح كل خطوة.",
        "استفيدوا من التجربة لفحص التعاون أيضا. يتولى أحد الطالبين الملاحظة وتسجيل الملاحظات، ويتولى الآخر العيوب التي توقف الاختبار. ضعوا طلبات الميزات الجديدة في قائمة منفصلة، ثم تبادلوا الأدوار بعد الجلسة. ناقشوا سلوكا محددا: الإبلاغ عن المشكلة في وقتها، وتجنب الوعود التي تتجاوز القدرة، وكتابة ملاحظات يفهمها الزميل. قبل الوعد بجلسة أخرى، احسبوا الالتزامات الدراسية وفترة الامتحانات. حددوا جهة اتصال ووقت استجابة وطريقة لإيقاف التجربة. اجمعوا وقت الملاحظة والإصلاح والدعم؛ ساعات البرمجة وحدها لا تصف الالتزام الكامل. ولكل طلب جديد حددوا المهمة الحالية التي سيؤخرها.",
        "اختموا بقرار يفصل الدليل عن التفسير. إنجاز المسؤول تسجيل الإعارة مع طلب المساعدة لتصحيح خطأ ملاحظة؛ أما غموض مسار التصحيح ففرضية. عدلوا هذا المسار وحده في التجربة التالية. إذا تعذر الوصول إلى المستخدم أو توفير الدعم، أوقفوا التجربة مؤقتا مع موعد للمراجعة. وإذا نجح الاستخدام المستقل، جربوا نوبة أخرى قبل التعميم على بقية الورش. تمرين مستقل مفيد هو إنشاء خطأ ببيانات اصطناعية ومراقبة تصحيحه. ويمكن أيضا إعداد ورقة بثلاثة أعمدة: المهمة المنجزة والمساعدة المطلوبة والتغيير المقترح، على أن يملأ العمود الأخير بعد انتهاء الملاحظة."
      ],
      "takeaways": [
        "احصروا الاختبار في رف ونوبة مع بيانات اصطناعية وطريقة للعودة إلى السجل الحالي.",
        "افصلوا الإنجاز المستقل عن الإرشاد وتكرار إدخال البيانات.",
        "تبادلوا أدوار الملاحظة ومعالجة العيوب ثم راجعوا سلوكا تعاونيا محددا.",
        "احسبوا الدعم والامتحانات قبل الالتزام بجلسة جديدة.",
        "افصلوا الملاحظات عن الفرضيات وعدلوا مسارا واحدا في التجربة التالية."
      ],
      "advice": [
        "تمرين مستقل: اختبروا تصحيح إدخال خاطئ ببيانات اصطناعية، إلى جانب المسار الناجح.",
        "تمرين مستقل: سجلوا المهام والمساعدة أثناء الجلسة، واقترحوا التغييرات بعد انتهائها."
      ]
    }
  },
  "The Submarine": {
    "fa": {
      "paragraphs": [
        "در این مقاله قدیمی، پوشش خبری گاهی نتیجه کار روابط عمومی است؛ تکرار یک روایت نیز الزاماً تأیید مستقل آن نیست. این برداشت کوتاه، مقدمه یک راهنمای اجرایی مستقل است: تیم استارتاپ چگونه نتیجه حضور رسانه‌ای را بررسی کند؟ مثال، روش و معیارهای ادامه نوشته پیشنهاد تحریریه‌اند و از منبع نقل نشده‌اند. سناریوی فرضی ما یک نرم‌افزار برنامه‌ریزی نوبت برای تعمیرگاه‌هاست که تیمش می‌خواهد یک کمپین کوچک را پیش از افزایش هزینه امتحان کند. هدف تمرین، تصمیم‌گیری درباره همین کانال جذب است؛ نه داوری کلی درباره رسانه‌ها یا ارزش همه فعالیت‌های روابط عمومی.",
        "پیش از تماس با رسانه، یک مخاطب و یک رفتار بعدی را انتخاب کنید. در این سناریو مخاطب، مدیر تعمیرگاهی است که هنوز نوبت‌ها را در دفتر ثبت می‌کند؛ رفتار بعدی می‌تواند درخواست یک نمایش کوتاه از محصول با داده ساختگی باشد. درخواست نمایش، ثبت‌نام و استفاده واقعی را در گزارش با هم جمع نکنید. یک مسئول برای پاسخ به درخواست‌ها تعیین کنید و ظرفیت روزانه او را بنویسید. اگر تیم فقط توان برگزاری چند نمایش را دارد، فرم نباید وعده پاسخ فوری به همه بدهد. معیار ادامه آزمایش را نیز از ابتدا به همین ظرفیت و نیاز واقعی کسب‌وکار وصل کنید، نه به عددی که پس از دیدن نتیجه جذاب به نظر می‌رسد.",
        "برای این آزمایش یک صفحه ورود ساده بسازید که دقیقاً همان کار وعده‌داده‌شده را نشان دهد. مدیر تعمیرگاه باید بفهمد نمایش محصول چقدر طول می‌کشد، چه چیزی در آن می‌بیند و چه اطلاعاتی لازم است بفرستد. فرم کوتاه باشد و اطلاعات مشتریان تعمیرگاه را درخواست نکند. لینک مخصوص کمپین را با تلفن همراه باز کنید و ارسال فرم، پیام تأیید و رسیدن درخواست به مسئول پاسخ‌گو را تا انتها امتحان کنید. اگر مسیر خراب باشد، نبود درخواست هیچ چیزی درباره علاقه مخاطب ثابت نمی‌کند. پیش از شروع نیز مشخص کنید در صورت پرشدن ظرفیت، بازدیدکننده چطور زمان بعدی را انتخاب خواهد کرد.",
        "ثبت رویدادها را به چند مرحله قابل تفسیر محدود کنید: ورود به صفحه، درخواست نمایش، حضور در جلسه و انجام نخستین کار واقعی در محصول. برای نرم‌افزار فرضی ما، مرحله آخر می‌تواند ثبت نخستین نوبت توسط خود مدیر باشد؛ تیم نباید این کار را به جای او انجام دهد و بعد آن را استفاده مستقل حساب کند. لینک اختصاصی فقط بخشی از مسیر را نشان می‌دهد، چون ممکن است فرد بعداً مستقیم برگردد یا لینک را برای همکارش بفرستد. یک سؤال اختیاری درباره نحوه آشنایی اضافه کنید و پاسخ آن را جدا از اطلاعات لینک نگه دارید. وقتی این دو شاهد متفاوت‌اند، اختلاف را ثبت کنید و با حدس حذف نکنید.",
        "بازبینی را به چند روز پس از انتشار محدود نکنید؛ مهلتی بگذارید که درخواست‌های دریافت‌شده فرصت رسیدن به جلسه و استفاده را داشته باشند. در گزارش، تعداد هر مرحله را کنار زمان صرف‌شده تیم بیاورید. مثلاً زیادشدن درخواست‌ها همراه با غیبت در جلسه، بررسی پیام صفحه و فرایند هماهنگی را لازم می‌کند؛ هنوز دلیل کافی برای افزایش بودجه نیست. اگر جلسات برگزار می‌شوند اما مدیران نمی‌توانند نوبت اول را ثبت کنند، مشکل ممکن است در شروع استفاده باشد. این‌ها فرضیه‌اند و باید با مشاهده جلسه و گفت‌وگو بررسی شوند. نتیجه این آزمایش کوچک را به همه تعمیرگاه‌ها یا همه رسانه‌ها تعمیم ندهید.",
        "در پایان یک تصمیم محدود بگیرید: تکرار با همان شرایط، اصلاح یک مرحله، توقف موقت یا آزمایش کانالی دیگر. برای دور بعد فقط یک تغییر اصلی انتخاب کنید تا مقایسه قابل فهم بماند. اگر وعده صفحه روشن نبود، ابتدا همان را اصلاح کنید و هم‌زمان مخاطب، قیمت و محصول را عوض نکنید. هزینه پاسخ‌گویی و زمان بنیان‌گذار را در کنار هزینه بیرونی نگه دارید؛ کانالی که درخواست زیاد می‌آورد ممکن است ظرفیت فعلی را مصرف کند بدون آنکه استفاده پایداری بسازد. خروجی جلسه مرور باید یک اقدام، یک مسئول و یک تاریخ بازبینی باشد. تعداد خبرها را می‌توان ثبت کرد، اما تصمیم ادامه این تمرین به مسیر واقعی استفاده وابسته است."
      ],
      "takeaways": [
        "پیش از شروع کمپین، مخاطب مشخص و رفتار بعدی مورد انتظار را بنویسید.",
        "ظرفیت پاسخ‌گویی و مسئول هر درخواست را پیش از جذب مخاطب تعیین کنید.",
        "مسیر صفحه ورود تا دریافت درخواست را روی موبایل کامل آزمایش کنید.",
        "درخواست، حضور در نمایش و نخستین استفاده مستقل را جدا بشمارید.",
        "اطلاعات لینک و پاسخ خود مخاطب درباره نحوه آشنایی را دو شاهد جدا نگه دارید.",
        "زمان تیم و محدودیت نمونه را کنار خروجی هر مرحله گزارش کنید.",
        "برای دور بعد یک تغییر اصلی، یک مسئول و یک موعد بازبینی تعیین کنید."
      ],
      "advice": [
        "تمرین مستقل: یک جدول چهارستونی برای ورود، درخواست، حضور و استفاده بسازید؛ تعریف دقیق هر مرحله را بالای همان ستون بنویسید.",
        "تمرین مستقل: یک درخواست آزمایشی با موبایل بفرستید و زمان رسیدن آن به مسئول پاسخ‌گو را ثبت کنید؛ سپس داده آزمایشی را از گزارش واقعی کنار بگذارید."
      ]
    },
    "en": {
      "paragraphs": [
        "This historical essay describes public relations behind some news coverage; repeated stories need not constitute independent confirmation. That brief adaptation introduces an independent editorial guide below. Its invented scenario, methods, and metrics are not taken from the source: a scheduling startup wants to test a small media campaign aimed at repair-shop managers.",
        "Define one audience and one next action before starting. Here, the audience still manages appointments in a paper diary, and the action is requesting a short demonstration using synthetic data. Assign an owner to incoming requests and state how many sessions the team can support. Build a landing page explaining the session, its duration, and the information needed. Test the complete mobile journey, including the confirmation and delivery to the response owner. A broken form makes an absence of requests uninterpretable. Set the rule for continuing the experiment before results arrive, using the team’s actual capacity and business needs.",
        "Track landing visits, demonstration requests, attendance, and the first appointment entered independently by a manager. Do not count work performed by your team as independent customer use. A campaign link is incomplete evidence: people may return directly or forward it. Keep an optional self-reported discovery answer separate from the link data, preserving disagreements instead of resolving them by guesswork. Allow enough follow-up time for requests to become sessions and use. Report counts at each stage alongside staff time; a small sample does not justify a general conclusion about all repair shops or media channels.",
        "Use the review to choose a bounded next step. Many requests with poor attendance might call for examining the landing-page promise or scheduling process. Attended sessions without independent use might require an onboarding investigation. These are hypotheses to check, not diagnoses established by the funnel alone. Repeat, revise one stage, pause, or try another channel; give the decision an owner and a review date. Changing the audience, price, and page together makes comparison harder. Include founder time and response workload in the cost assessment before increasing campaign volume."
      ],
      "takeaways": [
        "Define the audience, next action, response owner, and capacity before launch.",
        "Test the entire mobile request journey and distinguish requests from actual use.",
        "Keep campaign-link evidence separate from self-reported discovery.",
        "Review stage counts and staff time after an adequate follow-up period.",
        "Choose one main change for the next round, with an owner and review date."
      ],
      "advice": [
        "Independent exercise: define visits, requests, attendance, and independent use in a four-column worksheet.",
        "Independent exercise: send a mobile test request, verify its arrival, then exclude test data from the campaign report."
      ]
    },
    "ar": {
      "paragraphs": [
        "تتناول هذه المقالة القديمة دور العلاقات العامة وراء بعض التغطيات الإخبارية؛ وتكرار الرواية لا يعني بالضرورة تأكيدا مستقلا. تلي هذه المعالجة الموجزة إرشادات تحريرية مستقلة. السيناريو والأساليب والمقاييس التالية مقترحة هنا وليست منقولة من المصدر: شركة ناشئة لجدولة مواعيد ورش الإصلاح تريد اختبار حملة إعلامية صغيرة قبل توسيعها.",
        "حددوا جمهورا واحدا وخطوة تالية واضحة قبل البدء. في هذا المثال، الجمهور مدير ورشة ما زال يستخدم دفترا للمواعيد، والخطوة هي طلب عرض قصير ببيانات اصطناعية. عينوا مسؤولا عن الطلبات وحددوا عدد الجلسات التي يستطيع الفريق تقديمها. ينبغي أن تشرح صفحة الوصول مدة العرض ومحتواه والمعلومات المطلوبة، دون طلب بيانات زبائن الورشة. اختبروا المسار كاملا من الهاتف، بما في ذلك التأكيد ووصول الطلب إلى المسؤول. إذا كان النموذج معطلا، فلن يثبت غياب الطلبات غياب الاهتمام. ضعوا معيار استمرار التجربة مسبقا وفق احتياجات العمل وقدرة الفريق، وحددوا ما يحدث عند امتلاء المواعيد.",
        "افصلوا بين زيارة الصفحة وطلب العرض وحضور الجلسة وتسجيل المدير أول موعد بنفسه. لا تعتبروا العمل الذي ينجزه فريقكم نيابة عنه استخداما مستقلا. رابط الحملة دليل جزئي، فقد يعود الزائر مباشرة أو يرسله إلى زميل. أضيفوا سؤالا اختياريا عن طريقة التعرف إلى المنتج، واحتفظوا بإجابته منفصلة عن بيانات الرابط؛ سجلوا الاختلاف بينهما بدلا من حسمه بالتخمين. امنحوا الطلبات وقتا كافيا للتحول إلى جلسات واستخدام فعلي. اعرضوا أعداد كل مرحلة مع وقت الفريق، واذكروا حدود العينة الصغيرة قبل استنتاج أي شيء عن جميع الورش أو القنوات الإعلامية.",
        "اجعلوا المراجعة تنتهي بقرار محدود: تكرار التجربة، تعديل مرحلة، التوقف مؤقتا أو تجربة قناة أخرى. كثرة الطلبات مع ضعف الحضور قد تستدعي فحص وعد الصفحة أو تنسيق المواعيد؛ أما الحضور دون استخدام مستقل فقد يستدعي فحص البداية داخل المنتج. هذه فرضيات تحتاج إلى مشاهدة ومحادثة، وليست تشخيصا مؤكدا من الأرقام وحدها. اختاروا تغييرا رئيسيا واحدا للجولة التالية، وحددوا مسؤولا وموعد مراجعة. لا تغيروا الجمهور والسعر والصفحة معا. أضيفوا وقت المؤسس وعبء الرد إلى تكلفة الحملة قبل توسيعها، لأن استقبال طلبات أكثر قد يتجاوز قدرة الفريق على خدمتها."
      ],
      "takeaways": [
        "حددوا الجمهور والخطوة التالية ومسؤول الرد والطاقة الاستيعابية قبل الإطلاق.",
        "اختبروا مسار الطلب كاملا على الهاتف وافصلوا الطلب عن الاستخدام الفعلي.",
        "احتفظوا ببيانات الرابط وإجابة الجمهور عن مصدر التعرف كدليلين منفصلين.",
        "راجعوا أعداد المراحل ووقت الفريق بعد مهلة متابعة مناسبة.",
        "اختاروا تغييرا رئيسيا واحدا للجولة التالية مع مسؤول وموعد مراجعة."
      ],
      "advice": [
        "تمرين مستقل: أنشئوا جدولا بأربعة أعمدة للزيارات والطلبات والحضور والاستخدام المستقل، مع تعريف دقيق لكل مرحلة.",
        "تمرين مستقل: أرسلوا طلبا تجريبيا من الهاتف وتحققوا من وصوله، ثم استبعدوا بيانات الاختبار من تقرير الحملة."
      ]
    }
  },
  "How to Write Usefully": {
    "fa": {
      "paragraphs": [
        "نوشتن مفید باید ادعایی درست، مهم و تازه برای مخاطب را با دقت بیان کند؛ جمله‌ای مبهم ممکن است غلط نباشد، اما چیزی هم به خواننده ندهد. این برداشت کوتاه از مقاله، نقطه شروع تمرین مستقل زیر است: چطور یک تیم نوپا می‌تواند اختلاف درباره تعهد به مشتری را به تصمیمی قابل اجرا تبدیل کند؟ سناریو، اعداد و روش کار ادامه متن ساخته تحریریه‌اند و روایت منبع نیستند. فرض کنید فروش، اتصال اختصاصی به یک سامانه انبار را برای بستن قرارداد درخواست کرده و تیم محصول نگران عقب‌افتادن برنامه فعلی است. جلسه‌های قبلی با توافق کلی برای «مشتری‌محور بودن» تمام شده‌اند، اما هنوز هیچ‌کس نمی‌داند چه چیزی را باید تا چه زمانی تحویل دهد.",
        "یادداشت را با انتخابی که واقعاً پیش رو دارید شروع کنید: آیا یک نفر از تیم فنی برای یک بررسی محدود آزاد شود یا درخواست تا دوره بعد منتظر بماند؟ تصویب بررسی با تعهد به ساخت اتصال فرق دارد. در این مثال فرضی، سه روز بررسی فقط قرار است دسترسی به محیط آزمایشی، قالب داده و امکان انتقال نمونه سفارش را روشن کند. کنار تصمیم بنویسید کدام کار جاری در این سه روز متوقف می‌شود و چه کسی اختیار تأیید این جابه‌جایی را دارد. اگر هزینه فرصت را ننویسید، هر واحد تصور می‌کند درخواست جدید بدون قربانی‌کردن برنامه قبلی انجام می‌شود و اختلاف در مرحله تحویل دوباره برمی‌گردد.",
        "ضمیمه شواهد را از متن پیشنهاد جدا نگه دارید. یک جدول کوچک می‌تواند شامل درخواست ثبت‌شده مشتری، تاریخ گفت‌وگو، شخص پاسخ‌گو و پرسش‌های بی‌پاسخ باشد. اگر فروش می‌گوید قرارداد به اتصال وابسته است، روشن کنید این شرط را چه کسی در شرکت مشتری گفته و آیا اختیار تصمیم خرید دارد. وجود یک پیام مشتاقانه معادل توافق خرید نیست. تیم فنی نیز باید بین «قبلاً مشابهش را ساخته‌ایم» و «مستندات همین سامانه را بررسی کرده‌ایم» تفاوت بگذارد. نبود دسترسی به محیط آزمایشی را به‌عنوان وابستگی باز ثبت کنید؛ زمان تخمینی ساخت تا حل این وابستگی، تعهد تحویل محسوب نمی‌شود.",
        "گزینه‌ها را با یک قالب مشترک مقایسه کنید: اقدام، ظرفیت مصرفی، کار عقب‌افتاده و نتیجه‌ای که اجازه مرحله بعد را می‌دهد. مثلاً گزینه اول بررسی سه‌روزه است، گزینه دوم انتقال دستی نمونه داده با موافقت مشتری و گزینه سوم موکول‌کردن درخواست به دوره بعد. انتقال دستی فقط وقتی گزینه واقعی است که مسئول عملیات مشتری آن را بپذیرد و نگهداری داده روشن باشد. هیچ گزینه‌ای را با نام جذاب و دیگری را با توصیف مبهم ننویسید. از هر واحد بخواهید یک دلیل علیه پیشنهاد خودش اضافه کند. این کار در این تمرین کمک می‌کند ملاحظه‌هایی که معمولاً بعد از تصمیم مطرح می‌شوند، پیش از تخصیص ظرفیت دیده شوند.",
        "پیش از شروع بررسی، مسئول خروجی و شرط توقف را تعیین کنید. در سناریوی ما، مسئول فنی باید تا پایان روز سوم یک نمونه انتقال بدون داده واقعی مشتری، فهرست محدودیت‌ها و برآورد مرحله بعد ارائه دهد. اگر دسترسی لازم تا پایان روز اول فراهم نشد، بررسی متوقف می‌شود و تصمیم دوباره به صاحب اختیار برمی‌گردد؛ تقویم نباید بی‌صدا کش بیاید. فروش در این فاصله اجازه ندارد تاریخ تحویل اتصال را از تاریخ پایان بررسی استنتاج کند. متن قابل ارسال به مشتری را هم کنار یادداشت بگذارید تا وعده بیرونی با تصمیم داخلی هماهنگ بماند. یک نفر باید مسئول ابلاغ این مرز و ثبت پاسخ مشتری باشد.",
        "در پایان بررسی، یادداشت اولیه را بازنویسی و پاک نکنید؛ نتیجه را با تاریخ به آن اضافه کنید تا تفاوت فرض و مشاهده باقی بماند. مشخص کنید چه چیزی آزمایش شد، چه چیزی هنوز نامعلوم است و آیا ادامه کار به تأیید تازه نیاز دارد. اگر اتصال شدنی بود اما زمان پشتیبانی آن از ظرفیت تیم بیشتر شد، تصمیم ممکن است همچنان تعویق باشد. اگر بررسی متوقف شد، فقط مقدار زمان مصرف‌شده و مانع را ثبت کنید؛ توقف به معنی ناممکن‌بودن فنی نیست. در مرور هفتگی، تصمیم‌های باز را از روی همین یادداشت‌ها دنبال کنید. معیار موفقیت این تمرین، داشتن سند بیشتر نیست؛ این است که فروش، محصول و فنی بتوانند تعهد بعدی و صاحب آن را یکسان توضیح دهند."
      ],
      "takeaways": [
        "درخواست مشتری را به یک تصمیم مشخص درباره تخصیص ظرفیت تبدیل کنید.",
        "تصویب بررسی را از تعهد به ساخت و تاریخ تحویل جدا ثبت کنید.",
        "شواهد شرط خرید و اختیار فرد پاسخ‌گو در شرکت مشتری را بررسی کنید.",
        "برای هر گزینه، کار عقب‌افتاده و شرط ورود به مرحله بعد را بنویسید.",
        "مسئول خروجی، وابستگی باز و شرط توقف بررسی را پیش از شروع تعیین کنید.",
        "متن وعده به مشتری را با محدوده تصمیم داخلی هماهنگ کنید.",
        "نتیجه بررسی را با تاریخ به یادداشت اولیه بیفزایید و فرض‌های قبلی را حفظ کنید."
      ],
      "advice": [
        "تمرین مستقل: یک درخواست باز مشتری را انتخاب کنید و نام تصمیم‌گیر، مسئول بررسی و مسئول ابلاغ به مشتری را در سه سطر بنویسید.",
        "تمرین مستقل: از فروش و فنی بخواهید جداگانه تعهد فعلی را در یک جمله بنویسند؛ تفاوت دو جمله را پیش از شروع کار حل کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "Useful writing makes accurate, consequential claims that offer readers something new, expressed precisely. A vague sentence can avoid error without helping anyone. That brief adaptation introduces an independent editorial exercise below: a startup decision memo about a customer integration. The scenario and method are invented here, not reported from the source.",
        "Imagine sales wants a warehouse integration to close a deal while product worries about an existing delivery. Define the immediate decision as allocating one engineer to a three-day investigation, not approving the entire integration. Name the work that would pause and the person authorized to accept that delay. Attach a small evidence register: who at the customer requested the integration, whether that person controls the purchase, and which dependencies remain unresolved. Enthusiasm in an email is not a purchase commitment. Previous experience with a similar system is not evidence that this system has been inspected. Access to a test environment remains an open dependency until it actually arrives.",
        "Compare investigation, a customer-approved manual sample transfer, and postponement using the same fields: effort, displaced work, owner, and evidence needed for the next step. Ask each department to record one reason against its preferred option. For the investigation, require a transfer using synthetic data, a limitations list, and an estimate for the following stage. If access has not arrived by the end of day one, stop and return the allocation decision to its owner. Sales must not turn the investigation deadline into a customer delivery promise. Include the proposed customer message in the memo and assign someone to send it after internal agreement.",
        "Append the outcome with a date instead of erasing the original assumptions. A technically successful sample can still lead to postponement if support exceeds available capacity; a stopped investigation does not establish technical impossibility. Record actual effort, unresolved questions, and whether continuation needs another decision. Review open memos weekly. The exercise succeeds when sales, product, and engineering can independently describe the same next commitment and its owner, rather than when the team produces more documents."
      ],
      "takeaways": [
        "Separate approval to investigate from approval to build.",
        "Record the displaced work and who can authorize the tradeoff.",
        "Verify who stated the purchase condition and what remains untested.",
        "Set an owner, an access dependency, and a stopping condition before allocating time.",
        "Align the customer message with the internal commitment and append dated outcomes."
      ],
      "advice": [
        "Independent exercise: ask sales and engineering to write the current commitment separately; resolve differences before work starts."
      ]
    },
    "ar": {
      "paragraphs": [
        "الكتابة المفيدة تقدم ادعاء صحيحا ومهما وجديدا على القارئ بصياغة دقيقة؛ فقد تتجنب العبارة المبهمة الخطأ من دون أن تساعده. هذه معالجة قصيرة للفكرة، يليها تمرين تحريري مستقل عن مذكرة قرار في شركة ناشئة. السيناريو والأرقام وطريقة العمل التالية افتراضية وليست أحداثا واردة في المصدر.",
        "تخيلوا أن المبيعات تطلب ربط المنتج بنظام مخازن لإتمام صفقة، بينما يخشى فريق المنتج تأخير التزام قائم. حددوا القرار الحالي: تخصيص مهندس لاستكشاف محدود مدته ثلاثة أيام، وليس الموافقة على بناء الربط كله. اكتبوا المهمة التي ستتوقف ومن يملك صلاحية قبول تأخيرها. أرفقوا سجلا صغيرا للأدلة: من طلب الربط لدى العميل، وهل يملك قرار الشراء، وما الاعتماديات التي لم تحسم؟ رسالة حماسية ليست التزاما بالشراء، والخبرة بنظام مشابه لا تعني فحص هذا النظام. يظل الوصول إلى بيئة الاختبار اعتمادا مفتوحا حتى يتاح فعليا.",
        "قارنوا الاستكشاف، ونقل عينة يدويا بموافقة العميل، والتأجيل باستخدام الحقول نفسها: الجهد، والعمل المؤجل، والمسؤول، والدليل المطلوب للمرحلة التالية. اطلبوا من كل فريق ذكر سبب واحد يعارض خياره المفضل. حددوا مخرجات الاستكشاف: نقل تجريبي ببيانات اصطناعية، وقائمة قيود، وتقدير للمرحلة التالية. إذا لم تتوفر صلاحية الوصول بنهاية اليوم الأول، يتوقف الاستكشاف ويعود قرار تخصيص الوقت إلى صاحبه. لا يجوز تحويل موعد انتهاء الاستكشاف إلى وعد بتسليم الربط. أدرجوا نص الرسالة المقترحة للعميل في المذكرة وحددوا مسؤول إبلاغه بعد الاتفاق الداخلي.",
        "أضيفوا النتيجة بتاريخها بدلا من محو الافتراضات الأولى. نجاح العينة تقنيا قد ينتهي بالتأجيل إذا تجاوز دعمها قدرة الفريق، وتوقف الاستكشاف لا يثبت استحالة التنفيذ. سجلوا الوقت المستهلك والأسئلة المفتوحة وما إذا كانت المتابعة تحتاج إلى قرار جديد. راجعوا المذكرات المفتوحة أسبوعيا. ينجح هذا التمرين عندما تستطيع المبيعات والمنتج والهندسة وصف الالتزام التالي وصاحبه بصورة متطابقة، لا عندما يزداد عدد المستندات."
      ],
      "takeaways": [
        "افصلوا الموافقة على الاستكشاف عن الموافقة على البناء.",
        "سجلوا العمل الذي سيتأخر وصاحب صلاحية قبول المفاضلة.",
        "تحققوا ممن وضع شرط الشراء وما الذي لم يختبر بعد.",
        "حددوا المسؤول واعتمادية الوصول وشرط التوقف قبل تخصيص الوقت.",
        "طابقوا رسالة العميل مع الالتزام الداخلي وأضيفوا نتائج مؤرخة."
      ],
      "advice": [
        "تمرين مستقل: اطلبوا من المبيعات والهندسة كتابة الالتزام الحالي كل على حدة؛ عالجوا الاختلاف قبل بدء العمل."
      ]
    }
  },
  "What I've Learned from Users": {
    "fa": {
      "paragraphs": [
        "پرسش محوری این مقاله سال ۲۰۲۲ این است: از کاربران چه آموخته‌اید؟ برداشت کوتاه آن برای سازنده محصول این است که تشخیص اولیه بنیان‌گذار همیشه با مسئله واقعی یکی نیست و شناخت کاربر باید به تصمیم کمک کند. ادامه این نوشته یک تمرین مستقل تحریریه است، نه شرح تجربه‌های منبع: فرض کنید تیمی ابزار ثبت هزینه برای شرکت‌های کوچک ساخته و می‌بیند بسیاری از حساب‌ها پس از اولین ورود غیرفعال می‌شوند. مدیر فروش این اتفاق را به نامناسب‌بودن مشتریان ورودی نسبت می‌دهد و تیم محصول خواهان طراحی دوباره صفحه شروع است. پیش از انتخاب هرکدام، باید معلوم شود در فاصله ورود تا ثبت اولین هزینه واقعاً چه رخ می‌دهد.",
        "اول مسیر را به چند رویداد قابل مشاهده تقسیم کنید: ساخت حساب، ورود به فرم، تلاش برای ثبت و ذخیره موفق. تعریف هر رویداد را کنار گزارش بنویسید؛ بازشدن فرم به معنی تلاش برای ثبت نیست. فرض کنید در نمونه‌ای ساختگی، از بیست حساب تازه دوازده حساب فرم را باز می‌کنند و فقط سه حساب هزینه‌ای ذخیره می‌کنند. این اعداد صرفاً محل بررسی را نشان می‌دهند و علت شکست را ثابت نمی‌کنند. ممکن است فرم خطا داشته باشد، کاربر سند لازم را همراه نداشته باشد یا اصلاً برای انجام این کار نیامده باشد. پیش از تصمیم درباره تبلیغات یا طراحی، از صحت ثبت رویدادها با یک حساب آزمایشی مطمئن شوید و حساب‌های آزمایشی تیم را از گزارش کنار بگذارید.",
        "برای گفت‌وگو فقط سراغ سه کاربر موفق نروید. از میان کسانی که فرم را باز کرده‌اند اما چیزی ذخیره نکرده‌اند نیز چند نفر را دعوت کنید؛ اگر پاسخ ندادند، نبود پاسخ را تأیید فرضیه خود حساب نکنید. از فرد بخواهید آخرین تلاش واقعی‌اش را بازسازی کند: چه کاری می‌خواست انجام دهد، کجا متوقف شد و بعد به چه روشی کار را ادامه داد؟ با رضایت او مسیر را در محیطی بدون اطلاعات مالی واقعی ببینید. به جای پرسیدن «آیا فرم ساده‌تر کمک می‌کند؟»، بپرسید کدام اطلاعات را هنگام انجام کار در اختیار نداشت. عبارت دقیق کاربر، رفتار مشاهده‌شده و تفسیر خودتان را در سه ستون جدا نگه دارید تا برداشت تیم جای شواهد ننشیند.",
        "حالا یک توضیح مشخص و قابل رد بنویسید. در این سناریوی فرضی ممکن است الزام بارگذاری رسید، کاربر را پیش از ثبت مبلغ متوقف کند؛ اما این فقط فرضیه است. پیشنهاد آزمایشی می‌تواند ذخیره پیش‌نویس بدون رسید باشد، با برچسب روشن که این رکورد هنوز آماده تأیید نیست. پیش از اجرا با مسئول فرایند مشتری بررسی کنید که چنین پیش‌نویسی اشتباهاً وارد گزارش نهایی نشود. دامنه را به گروه کوچکی از مشتریان موافق محدود کنید و مسیر بازگشت را مشخص نگه دارید. در همین دوره، هم‌زمان متن فرم، قیمت و پیام تبلیغ را عوض نکنید؛ تغییر چند عامل تشخیص علت نتیجه را دشوار می‌کند. اگر محدودیت فرایند اجازه پیش‌نویس نمی‌دهد، آزمون را در نمونه تعاملی انجام دهید.",
        "معیار نتیجه را پیش از دیدن داده تازه تعیین کنید. فقط افزایش تعداد پیش‌نویس‌ها کافی نیست؛ باید ببینید چه تعداد بعداً کامل می‌شوند و آیا کار اضافی برای مسئول تأیید ایجاد شده است. برای هر حساب، زمان ثبت اولیه، زمان تکمیل و نیاز به پیگیری را با حداقل داده لازم ثبت کنید. دوره مشاهده را با ریتم واقعی مشتری هماهنگ کنید: اگر هزینه‌ها آخر هفته جمع می‌شوند، نتیجه یک روز معیار مناسبی نیست. تعداد کم کاربران و تفاوت نوع هزینه‌ها را در گزارش بنویسید و از درصدهای دقیق با نمونه کوچک نتیجه قطعی نگیرید. هدف این مرحله انتخاب تصمیم بعدی است؛ هنوز نمی‌توان بهبود یک گروه محدود را به همه مشتریان نسبت داد.",
        "در جلسه مرور، چهار خروجی ممکن را از قبل روی میز بگذارید: ادامه آزمون، اصلاح همان فرضیه، بررسی علت دیگر یا کنارگذاشتن تغییر. اگر پیش‌نویس زیاد شده اما تکمیل پایین مانده، شاید فقط محل توقف را جابه‌جا کرده‌اید. اگر مسیر برای کاربران حاضر بهتر شده ولی بیشتر مشتریان ورودی اصلاً نیاز به ثبت هزینه ندارند، مسئله جذب همچنان باز است. یک یادداشت کوتاه بنویسید که شامل مشاهده، توضیح فعلی، شواهد مخالف و تصمیم بعدی باشد؛ مسئول اجرا و تاریخ مرور را هم اضافه کنید. این یادداشت به همکار تازه کمک می‌کند بفهمد چرا تصمیم گرفته‌اید و مانع آن می‌شود که چند هفته بعد، فرضیه‌ای موقت به واقعیتی اثبات‌شده در حافظه تیم تبدیل شود."
      ],
      "takeaways": [
        "مسیر شروع استفاده را به رویدادهای مشخص تقسیم کنید و ثبت درست آن‌ها را با حساب آزمایشی بررسی کنید.",
        "از کاربران متوقف‌شده نیز دعوت به گفت‌وگو کنید؛ سکوت آن‌ها را شاهد موافق فرضیه ندانید.",
        "گفته کاربر، رفتار مشاهده‌شده و تفسیر تیم را جدا ثبت کنید.",
        "یک فرضیه قابل رد و یک تغییر محدود انتخاب کنید؛ امکان بازگشت و مرز آزمایش را روشن بنویسید.",
        "معیار تکمیل کار و هزینه پیگیری را کنار معیار شروع کار بسنجید.",
        "بازه مشاهده را با ریتم مشتری هماهنگ کنید و محدودیت نمونه را در نتیجه بیاورید.",
        "تصمیم بعدی، مسئول آن و شواهد مخالف را در یک یادداشت قابل بازبینی نگه دارید."
      ],
      "advice": [
        "تمرین مستقل: برای یک نقطه ریزش، سه توضیح رقیب بنویسید و کنار هرکدام مشاهده‌ای را مشخص کنید که آن را ضعیف می‌کند.",
        "تمرین مستقل: پیش از تغییر محصول، یک جمله بنویسید: اگر این فرضیه درست باشد، انتظار داریم کدام رفتار تغییر کند و کدام هزینه بیشتر نشود؟"
      ]
    },
    "en": {
      "paragraphs": [
        "The 2022 essay asks what founders have learned from users. A brief takeaway is that a founder’s first diagnosis may miss the real problem; understanding users should inform decisions. The following expense-software scenario and investigation method are an independent editorial exercise, not an account of events in the source.",
        "Imagine a small team whose new accounts go quiet after their first visit. Sales blames the incoming audience; product wants a new onboarding screen. Map account creation, form opening, attempted submission, and successful saving before choosing either explanation. Verify the events with a test account and exclude internal traffic. In an invented sample, twelve of twenty accounts open the form and three save an expense. That identifies a place to investigate, not a cause. Invite both successful users and people who stopped. Ask them to reconstruct their last attempt, what information they lacked, and how they finished the task elsewhere. With consent, observe a version containing no real financial information. Keep their words, observed behavior, and your interpretation in separate columns; unanswered invitations provide no evidence for your hypothesis.",
        "One possible explanation is that a mandatory receipt blocks users who have the amount but not the document. Test saving an explicitly incomplete draft only after checking with the customer’s process owner that it cannot enter a final report accidentally. Limit the trial to a small consenting group and define a rollback. If the workflow cannot support drafts, test a prototype instead. Hold pricing, acquisition messages, and unrelated form changes steady. Choose success measures before results arrive: drafts subsequently completed, time to completion, and extra follow-up required by approvers. More drafts alone may simply move the obstruction. Match observation to the customer’s reporting rhythm, and record sample size and differences in expense types.",
        "At review, choose whether to extend the trial, revise the hypothesis, examine another explanation, or remove the change. Better completion among existing users does not resolve an audience mismatch if other signups never needed expense tracking. Write a short decision record containing observations, your current explanation, contrary evidence, an owner, and a review date. Keep conclusions limited to what the sample demonstrates. This lets the next teammate see how the decision was reached and prevents a temporary explanation from becoming an unquestioned fact."
      ],
      "takeaways": [
        "Validate event definitions before interpreting a drop-off.",
        "Include users who stopped; separate statements, behavior, and interpretation.",
        "Test one explanation with a limited change and a clear rollback.",
        "Measure completed work and follow-up burden, not just starts.",
        "Record contrary evidence, sample limits, the next decision, and its owner."
      ],
      "advice": [
        "Independent exercise: write three competing explanations for one abandonment point and an observation that would weaken each."
      ]
    },
    "ar": {
      "paragraphs": [
        "تسأل مقالة عام ٢٠٢٢ عما تعلمه المؤسسون من المستخدمين. والخلاصة الموجزة أن تشخيص المؤسس الأول قد لا يطابق المشكلة الفعلية، وأن فهم المستخدم ينبغي أن يساعد على اتخاذ القرار. السيناريو التالي عن برنامج تسجيل المصروفات وطريقة فحصه تمرين تحريري مستقل، وليس سردا لتجارب المصدر.",
        "لنتخيل فريقا تتوقف حساباته الجديدة عن النشاط بعد الزيارة الأولى. يرى مسؤول المبيعات أن الجمهور غير مناسب، ويقترح فريق المنتج إعادة تصميم شاشة البداية. قبل الاختيار، حددوا أحداث إنشاء الحساب وفتح النموذج ومحاولة الإرسال والحفظ الناجح، وتحققوا من تسجيلها بحساب تجريبي مع استبعاد استخدام الفريق الداخلي. في عينة افتراضية، يفتح اثنا عشر حسابا من أصل عشرين النموذج، وتحفظ ثلاثة حسابات مصروفا. تحدد هذه الأرقام موضع البحث ولا تثبت سببه. ادعوا مستخدمين أكملوا المهمة وآخرين توقفوا، واسألوهم عن آخر محاولة فعلية، والمعلومات التي كانت تنقصهم، والطريقة التي أكملوا بها العمل لاحقا. بموافقتهم، شاهدوا المسار دون بيانات مالية حقيقية. افصلوا كلام المستخدم والسلوك المرصود وتفسير الفريق؛ وعدم الرد على الدعوة ليس دليلا يؤيد فرضيتكم.",
        "قد تكون إحدى الفرضيات أن إلزام رفع الإيصال يمنع مستخدما يملك المبلغ ولا يملك الوثيقة بعد. جربوا حفظ مسودة موضحة بأنها غير مكتملة، بعد التأكد مع مسؤول إجراءات العميل من أنها لا تدخل التقرير النهائي بالخطأ. حددوا مجموعة صغيرة موافقة وطريقة للتراجع؛ وإذا لم تسمح الإجراءات بذلك، اختبروا نموذجا تفاعليا بدلا من التشغيل الفعلي. لا تغيروا السعر ورسالة الاستقطاب وأجزاء أخرى من النموذج في التجربة نفسها. حددوا مسبقا عدد المسودات التي تكتمل لاحقا، وزمن الإكمال، وعبء المتابعة على مسؤول الاعتماد. ارتفاع عدد المسودات وحده قد يعني انتقال موضع التعطل. اجعلوا فترة المراقبة مناسبة لدورة عمل العميل، وسجلوا حجم العينة واختلاف أنواع المصروفات.",
        "في المراجعة، اختاروا تمديد التجربة أو تعديل الفرضية أو فحص تفسير آخر أو إزالة التغيير. تحسن الإكمال لدى المستخدمين الحاليين لا يحسم مشكلة الاستقطاب إذا كانت حسابات أخرى لا تحتاج أصلا إلى تسجيل المصروفات. اكتبوا مذكرة قصيرة تضم الملاحظات والتفسير الحالي والأدلة المخالفة والقرار التالي ومسؤوله وموعد مراجعته. قيدوا الاستنتاج بما تظهره العينة. تتيح هذه المذكرة للزميل الجديد فهم أساس القرار، وتمنع تحول تفسير مؤقت إلى حقيقة لا يناقشها الفريق."
      ],
      "takeaways": [
        "تحققوا من تعريف الأحداث وتسجيلها قبل تفسير نقطة التسرب.",
        "أشركوا من توقفوا، وافصلوا أقوالهم عن السلوك المرصود وتفسير الفريق.",
        "اختبروا تفسيرا واحدا بتغيير محدود وطريقة واضحة للتراجع.",
        "قيسوا اكتمال العمل وعبء المتابعة، لا عدد البدايات وحده.",
        "وثقوا الأدلة المخالفة وحدود العينة والقرار التالي ومسؤوله."
      ],
      "advice": [
        "تمرين مستقل: اكتبوا ثلاثة تفسيرات متنافسة لنقطة توقف واحدة، وملاحظة تضعف كل تفسير."
      ]
    }
  },
  "Hiring is Obsolete": {
    "fa": {
      "paragraphs": [
        "مقاله سال ۲۰۰۵ استدلال می‌کند که محصول واقعی می‌تواند توان سازندگان جوان را بهتر از سابقه شغلی آشکار کند؛ خرید یک استارتاپ هم گاهی راه جذب همان تیم است. ادامه، تمرین مستقل تحریریه درباره ثبت شواهد توان تیم است؛ سناریو و روش پیشنهادی از متن اصلی نقل نشده‌اند.",
        "فرض کنید دو هم‌بنیان‌گذار کم‌سابقه ابزاری برای مدیریت رزرو یک کارگاه آموزشی ساخته‌اند. نمایش ثبت یک رزرو در جلسه معرفی آسان است، اما اداره یک روز شلوغ پرسش‌های دیگری دارد: اگر دو نفر هم‌زمان آخرین ظرفیت را بخواهند چه می‌شود؟ اگر مسئول کارگاه ثبت اشتباهی انجام دهد چگونه آن را اصلاح می‌کند؟ برای نشان‌دادن توان تیم، یک مسیر کامل از درخواست تا تأیید و اصلاح انتخاب کنید. دامنه را به یک نوع کلاس و یک مسئول محدود کنید تا بتوانید رفتار محصول را دقیق ببینید. در این تمرین، خروجی مورد انتظار یک مسیر قابل بررسی است؛ افزودن تقویم زیبا یا ده قابلیت تازه هنوز اولویت ندارد.",
        "پیش از اجرا، یک برگه پذیرش بنویسید و مسئول کارگاه آن را مرور کند. برای مثال، درخواست تکراری نباید دو صندلی بگیرد، پرشدن ظرفیت باید به کاربر اعلام شود و لغو رزرو باید وضعیت صندلی را روشن کند. برای هر مورد، ورودی و نتیجه مورد انتظار را ثبت کنید و ابتدا با داده ساختگی امتحان کنید. سپس با توافق کارگاه، دامنه محدودی را در محیط واقعی اجرا کنید و روش جایگزین هنگام خرابی را آماده نگه دارید. تعداد کم رزروها را پنهان نکنید؛ گذراندن چند نمونه فقط همان رفتارهای آزموده‌شده را نشان می‌دهد و هنوز درباره تحمل بار بالا چیزی ثابت نمی‌کند.",
        "در طول اجرا، هر اختلال را به یک یادداشت کوتاه تبدیل کنید: چه اتفاقی افتاد، چه کسی متوجه شد، اثر آن چه بود و تیم چه تغییری داد. اگر کاربر دوباره تماس گرفت، مشخص کنید علت ابهام متن بود یا خطای ثبت وضعیت. فقط تصویر نسخه نهایی را نگه ندارید؛ تفاوت قبل و بعد، همراه با توضیح تصمیم، نشان می‌دهد تیم چگونه با مسئله مواجه شده است. در گزارش قابل اشتراک، نام و اطلاعات تماس مشتری را حذف کنید و برای نمایش هر نمونه واقعی اجازه بگیرید. شواهد مفید باید تصمیم فنی و نتیجه آن را قابل فهم کند، نه اینکه اطلاعات مشتری را به ابزار تبلیغ تبدیل کند.",
        "توان تیم با جمع‌کردن نمونه‌های موفق کامل نمی‌شود؛ وابستگی‌های پنهان را هم بررسی کنید. یک بار از هم‌بنیان‌گذاری که آن بخش را ننوشته بخواهید با راهنمای موجود نسخه آزمایشی را راه‌اندازی کند و یک رزرو خطادار را اصلاح کند. هرجا مجبور شد از سازنده اصلی توضیح شفاهی بگیرد، یک شکاف در تحویل کار پیدا شده است. راهنما را همان‌جا اصلاح کنید و مسئول پاسخ‌گویی به خرابی را روشن بنویسید. این تمرین پیشنهادی را در محیط آزمایشی انجام دهید. هدف آن دیدن کیفیت انتقال دانش است، نه ایجاد اختلال برای مشتری یا تبدیل سرعت فردی به معیار ارزش همکار.",
        "در پایان دوره‌ای که از قبل تعیین کرده‌اید، یک پرونده کوتاه بسازید: مسئله، دامنه، معیار پذیرش، نمونه خطای اصلاح‌شده، محدودیت باقی‌مانده و تصمیم بعدی. اگر ظرفیت گاهی اشتباه محاسبه می‌شود، قدم بعدی رفع همان خطاست؛ اگر مسیر پایدار است ولی کارگاه از آن استفاده نمی‌کند، دلیل کنارگذاشتن آن را بررسی کنید. ادعای «تیم می‌تواند محصول را اداره کند» باید به این شواهد محدود و قابل بازبینی متکی باشد. این پرونده برای گفت‌وگو با همکار یا مشتری بعدی زمینه می‌دهد، اما تضمین قرارداد، سرمایه‌گذاری یا خرید شرکت نیست. مسئول و موعد بررسی بعدی را مشخص کنید تا پرونده با تغییر محصول به‌روز بماند."
      ],
      "takeaways": [
        "یک مسیر کامل شامل درخواست، تأیید و اصلاح را انتخاب کنید و دامنه آن را محدود بنویسید.",
        "معیار پذیرش را با مسئول استفاده از محصول مرور کنید و موارد شکست را هم در آن بیاورید.",
        "پیش از اجرای محدود واقعی، حالت‌های تکرار درخواست، تکمیل ظرفیت و لغو را با داده ساختگی بررسی کنید.",
        "برای هر اختلال، اثر، تغییر انجام‌شده و نتیجه قابل مشاهده را ثبت کنید.",
        "تحویل کار را با راه‌اندازی نسخه آزمایشی توسط همکار دیگر بسنجید و شکاف‌های راهنما را اصلاح کنید.",
        "در پرونده توان تیم، محدودیت‌ها و تصمیم بعدی را کنار نمونه‌های موفق نشان دهید."
      ],
      "advice": [
        "تمرین مستقل: برای هر ادعای توانمندی، یک شاهد، یک محدودیت و تاریخ آخرین بررسی ثبت کنید.",
        "تمرین مستقل: یک نمونه خطا را بدون اطلاعات هویتی مشتری بنویسید؛ همکار دیگری باید بتواند تصمیم و نتیجه را از روی آن توضیح دهد."
      ]
    },
    "en": {
      "paragraphs": [
        "The 2005 essay argues that a working product can reveal young builders’ abilities better than employment history, and that acquiring a startup can also recruit its team. The following scenario and evidence process are an independent editorial exercise, not a process quoted from the essay.",
        "Imagine two first-time founders building a booking tool for a workshop. A successful demonstration does not show what happens when two people request the last seat or an administrator corrects a mistake. Choose one complete path from request through confirmation and correction, restricted to one class type and one operator. Write acceptance criteria with that operator: a repeated request must not consume another seat, a full class must be identified, and cancellation must leave a clear capacity state. Check these cases using synthetic data before a limited live trial agreed with the workshop. Prepare a fallback procedure and state how few bookings were tested; those results say nothing yet about heavy traffic.",
        "During the trial, record each failure, its effect, the change made, and the observed result. If someone calls again, distinguish confusing wording from an incorrect booking state. Preserve a short explanation of the decision alongside the before-and-after behavior. Remove customer names and contact details from anything shared, and obtain permission for real examples. Then ask the cofounder who did not build a component to start the test version and correct a faulty booking using the written instructions. Each need for an oral explanation identifies a handover gap. Fix the instructions and assign responsibility for responding to failures; do this exercise in a test environment.",
        "At an agreed review date, assemble a small evidence file: problem, scope, acceptance criteria, one resolved failure, remaining limits, and the next decision. Incorrect capacity calls for a reliability fix; a stable workflow that nobody uses calls for an investigation into abandonment. The file supports a specific claim about what the team has demonstrated, with its limits attached. It can inform the next collaborator or customer conversation without promising a contract, investment, or acquisition. Give the file an owner and a review date so it remains useful as the product changes."
      ],
      "takeaways": [
        "Define one complete workflow, including correction, and agree on acceptance criteria.",
        "Test repeated requests, full capacity, and cancellations before a limited live trial.",
        "Record failures, decisions, and outcomes without exposing customer identities.",
        "Check handover by having another teammate follow the test-environment instructions.",
        "Attach limits, an owner, and a next decision to the evidence file."
      ],
      "advice": [
        "Independent exercise: connect each capability claim to one observation, one limitation, and a review date."
      ]
    },
    "ar": {
      "paragraphs": [
        "تطرح مقالة عام ٢٠٠٥ أن المنتج العامل قد يكشف قدرة المطورين الشباب أكثر من سجلهم الوظيفي، وأن شراء شركة ناشئة قد يكون أيضا وسيلة لضم فريقها. السيناريو وطريقة التوثيق التالية تمرين تحريري مستقل، وليسا إجراء منقولا من المقالة.",
        "لنتخيل مؤسسين جديدين يبنيان أداة لحجز مقاعد ورشة تعليمية. نجاح عرض حجز واحد لا يوضح ما يحدث عندما يطلب شخصان المقعد الأخير أو يصحح المسؤول خطأ في التسجيل. اختارا مسارا كاملا من الطلب إلى التأكيد والتصحيح، لنوع واحد من الدروس ومسؤول واحد. اكتبا معه شروط القبول: تكرار الطلب لا يحجز مقعدا إضافيا، واكتمال العدد يظهر للمستخدم، والإلغاء يترك حالة السعة واضحة. اختبرا هذه الحالات ببيانات مصطنعة قبل تجربة فعلية محدودة ومتفق عليها، مع إجراء بديل عند التعطل. اذكرا عدد الحجوزات التي اختبرتماها؛ نجاح عدد قليل لا يثبت قدرة النظام على تحمل ضغط كبير.",
        "أثناء التجربة، سجلا كل خلل وأثره والتعديل الذي أجريتماه والنتيجة الملحوظة. إذا اتصل المستخدم مجددا، حددا هل السبب عبارة غامضة أم حالة حجز خاطئة. احتفظا بتفسير القرار مع وصف السلوك قبل التعديل وبعده، واحذفا أسماء العملاء وبيانات الاتصال من أي مادة مشتركة، واستأذنا قبل عرض مثال حقيقي. بعد ذلك، ليحاول الشريك الذي لم يطور الجزء تشغيل النسخة التجريبية وتصحيح حجز خاطئ بالاعتماد على الدليل المكتوب. كل حاجة إلى شرح شفهي تكشف فجوة في تسليم العمل. أصلحا الدليل وحددا مسؤول الاستجابة للأعطال، ونفذا هذا التمرين في بيئة اختبار.",
        "في موعد مراجعة متفق عليه، جهزا ملفا صغيرا يتضمن المشكلة والنطاق وشروط القبول وخللا جرى إصلاحه والحدود الباقية والقرار التالي. الخطأ في حساب المقاعد يستدعي إصلاح الموثوقية؛ أما المسار المستقر الذي لا يستخدمه أحد فيستدعي فهم سبب تركه. يدعم الملف ادعاء محددا بشأن ما أثبته الفريق، مع بيان حدوده. ويمكن استخدامه في نقاش مع متعاون أو عميل جديد، لكنه لا يضمن عقدا أو تمويلا أو شراء الشركة. حددا مسؤولا وموعدا لتحديثه حتى يظل مواكبا لتغير المنتج."
      ],
      "takeaways": [
        "حددا مسارا كاملا يشمل التصحيح واتفقا على شروط قبوله.",
        "اختبرا تكرار الطلب واكتمال العدد والإلغاء قبل التجربة الفعلية المحدودة.",
        "وثقا الأعطال والقرارات والنتائج دون كشف هوية العملاء.",
        "اختبرا تسليم العمل بتشغيل زميل آخر لبيئة الاختبار وفق الدليل.",
        "أرفقا حدود الأدلة ومسؤول المراجعة والقرار التالي بالملف."
      ],
      "advice": [
        "تمرين مستقل: اربطا كل ادعاء عن قدرة الفريق بملاحظة وحد واضح وتاريخ مراجعة."
      ]
    }
  },
  "Frighteningly Ambitious Startup Ideas": {
    "fa": {
      "paragraphs": [
        "مقاله سال ۲۰۱۲ می‌گوید بزرگی یک فرصت ممکن است بنیان‌گذار را بترساند؛ شروع محدود می‌تواند راه ورود باشد، بدون اینکه آینده دقیقاً قابل پیش‌بینی باشد. ادامه، تمرین مستقل تحریریه است: سناریو، معیارها و مراحل پیشنهادی از متن اصلی نقل نشده‌اند.",
        "فرض کنید تیمی سه‌نفره می‌خواهد خطاهای هماهنگی میان فروش و انبار را کاهش دهد. مشتری بالقوه از گم‌شدن درخواست‌ها شکایت دارد، اما هنوز معلوم نیست این مشکل به‌اندازه کافی تکرار می‌شود که کسی برای رفع آن هزینه کند. پیش از ساخت محصول، از مسئول عملیات بخواهید سه مورد اخیر را با ترتیب رخدادها توضیح دهد: درخواست از کجا آمد، چه کسی باید آن را تحویل می‌گرفت و چه چیزی دوباره انجام شد. فقط شرح فرایند و داده‌های لازم را ثبت کنید. خروجی جلسه باید یک مسئله مشخص باشد، مثلاً سفارش آماده است اما فروش از زمان تحویل خبر ندارد؛ عبارت کلی «هماهنگی ضعیف است» هنوز برای طراحی آزمون کافی نیست.",
        "برای همین مسئله، یک پایلوت دو هفته‌ای با یک انبار و یک مسئول فروش پیشنهاد کنید. این بازه نسخه پیشنهادی تمرین است و بسته به تعداد سفارش‌ها باید تغییر کند. خدمت اولیه می‌تواند یک گزارش مشترک از وضعیت سفارش‌های همان روز باشد که تیم آن را با ابزار موجود آماده می‌کند. پیشاپیش بنویسید چه سفارش‌هایی پوشش داده می‌شوند، چه ساعتی گزارش آماده است و چه کسی خطای آن را اصلاح می‌کند. لازم نیست در این مرحله همه سامانه‌ها را به هم متصل کنید، اما مسئولیت تحویل و مرز خدمت باید روشن باشد. اگر مشتری انتظار پشتیبانی شبانه‌روزی دارد، همان ابتدا مشخص کنید تیم واقعاً چه پوششی می‌تواند ارائه کند.",
        "قبل از شروع، وضع موجود را اندازه بگیرید. در چند روز کاری مشابه، زمان صرف‌شده برای پیگیری سفارش و تعداد موارد بی‌پاسخ را ثبت کنید. در پایلوت هم همان تعریف و همان روش ثبت را نگه دارید؛ اگر حجم کار عوض شد، آن را کنار نتیجه بنویسید. از مشتری بپرسید برای ادامه چه تعهدی می‌پذیرد: زمان یک مسئول، دسترسی مشخص یا یک قرارداد محدود با قیمت روشن. تعریف و تمجید از ایده جای این تعهد را نمی‌گیرد. کاهش زمان پیگیری هم به‌تنهایی اثبات خرید نیست؛ ممکن است کسی از گزارش استفاده کند ولی بودجه یا اختیار ادامه همکاری را نداشته باشد.",
        "هزینه پشت صحنه را جدا ثبت کنید. اگر گزارش روزانه نیم ساعت از وقت مشتری کم کند ولی سه ساعت کار پنهان تیم بخواهد، هنوز یک خدمت قابل تکرار ساخته نشده است. این نتیجه لزوماً به معنی توقف فوری نیست؛ شاید بررسی دستیِ یک بخش فقط برای یادگیری لازم بوده باشد. کارها را به سه دسته تقسیم کنید: یادگیری موقت، فعالیت تکراری قابل ساده‌سازی و استثنایی که همیشه به نیروی انسانی نیاز دارد. سپس برآورد کنید با چند مشتری مشابه چه میزان زمان لازم می‌شود. تا وقتی معلوم نیست کدام هزینه حذف می‌شود، قیمت آینده را بر پایه خودکارسازی فرضی تعیین نکنید.",
        "در پایان، تصمیم را با شواهد همان پایلوت بنویسید: ادامه با همین دامنه، اصلاح یک بخش یا توقف. برای نمونه، اگر مسئول فروش گزارش را مرتب می‌بیند اما همچنان برای هر سفارش تماس می‌گیرد، بپرسید چه اطلاعاتی برای تصمیم کم است؛ افزودن مشتری تازه پیش از حل این ابهام می‌تواند فقط حجم پیگیری را بیشتر کند. اگر ادامه می‌دهید، یک مسئول و یک موعد برای بررسی بعدی تعیین کنید و فقط یک تغییر مهم در خدمت بدهید تا اثر آن قابل مشاهده بماند. نتیجه یک انبار را به کل بازار تعمیم ندهید. این تمرین باید تصمیم بعدی را روشن کند، نه اینکه موفقیت نهایی شرکت را تضمین‌شده نشان دهد."
      ],
      "takeaways": [
        "سه رخداد واقعی و اخیر را بررسی کنید تا مسئله از یک شکایت کلی به یک کار مشخص تبدیل شود.",
        "برای پایلوت، مشتری، سفارش‌های تحت پوشش، زمان تحویل و مسئول اصلاح خطا را بنویسید.",
        "روش اندازه‌گیری را پیش از اجرا مشخص کنید و تغییر حجم کار را کنار نتیجه ثبت کنید.",
        "برای ادامه همکاری، تعهد مشخص بخواهید و اختیار تصمیم‌گیرنده را روشن کنید.",
        "زمان اجرای دستی را ثبت کنید و هزینه موقت یادگیری را از هزینه تکرارشونده جدا نگه دارید.",
        "پایان پایلوت را به تصمیم ادامه، اصلاح یا توقف با مسئول و موعد روشن تبدیل کنید."
      ],
      "advice": [
        "تمرین مستقل: یک برگه با ستون‌های مسئله، دامنه خدمت، وضع موجود، نتیجه، تعهد مشتری و هزینه اجرا بسازید.",
        "تمرین مستقل: پیش از شروع، با مشتری توافق کنید چه نتیجه‌ای ادامه پایلوت را توجیه می‌کند و در چه تاریخی آن را بررسی می‌کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The 2012 essay suggests that large opportunities can intimidate founders and that a limited starting point can open a path without a precise forecast of the future. The scenario, measurements, and pilot process below are an independent editorial exercise.",
        "Imagine a three-person team investigating coordination failures between sales and a warehouse. Ask an operations manager to reconstruct three recent incidents: where the request arrived, who needed to receive it, and what work was repeated. Turn the complaint into a specific task, such as telling sales when an order is ready. Offer a two-week pilot covering one warehouse and one sales contact, adjusting the duration to the order volume. A shared daily status report prepared with existing tools may be enough for this exercise. Agree on covered orders, delivery time, support availability, and responsibility for corrections before starting.",
        "Record the existing time spent chasing orders and the number of unanswered requests during comparable working days. Use the same definitions during the pilot and note changes in workload. Ask what commitment the customer can make to continue: an assigned owner, defined access, or a limited paid agreement. Praise and time savings alone do not establish a buying decision; the person using the report may lack budget authority. Track the team’s delivery effort separately. Divide it into temporary learning, recurring work that could be simplified, and exceptions that will continue to require a person. Do not base future pricing on automation that has not been demonstrated.",
        "At the review, choose whether to continue within the current scope, change one part, or stop. If sales reads the report but still calls about every order, investigate the missing information before adding another customer. Give the next decision an owner and a date, and change one important element at a time so its effect remains observable. Results from one warehouse do not establish demand across a market. The purpose of this exercise is to make the next operating decision concrete, including the possibility that the service is too expensive to deliver."
      ],
      "takeaways": [
        "Reconstruct recent incidents and define the exact task the pilot will cover.",
        "Agree on scope, delivery, corrections, and review criteria before starting.",
        "Measure customer outcomes and team delivery effort separately.",
        "Seek a concrete continuation commitment and identify who can authorize it.",
        "End with a documented continue, change, or stop decision and a review owner."
      ],
      "advice": [
        "Independent exercise: record the problem, scope, baseline, result, customer commitment, and delivery cost on one sheet."
      ]
    },
    "ar": {
      "paragraphs": [
        "تقترح مقالة عام ٢٠١٢ أن الفرص الكبيرة قد تخيف المؤسسين، وأن بداية محدودة تفتح مسارا دون معرفة دقيقة بالمستقبل. السيناريو والمقاييس وخطوات التجربة التالية تمرين تحريري مستقل، وليست تعليمات من المصدر.",
        "تخيلوا فريقا من ثلاثة أشخاص يدرس أخطاء التنسيق بين المبيعات والمستودع. اطلبوا من مسؤول العمليات وصف ثلاث وقائع حديثة: أين وصل الطلب، ومن كان يجب أن يستلمه، وما العمل الذي تكرر؟ حولوا الشكوى إلى مهمة محددة، مثل إبلاغ المبيعات بموعد جاهزية الطلب. اقترحوا تجربة لمدة أسبوعين مع مستودع واحد ومسؤول مبيعات واحد، وعدلوا المدة حسب حجم الطلبات. يمكن أن تكون الخدمة تقريرا يوميا مشتركا يعده الفريق بالأدوات المتاحة. حددوا الطلبات المشمولة وموعد التسليم وساعات الدعم ومسؤول تصحيح الخطأ قبل البدء، حتى تكون حدود الخدمة مفهومة للطرفين.",
        "سجلوا الوقت المستخدم في متابعة الطلبات وعدد الاستفسارات التي لم تتلق جوابا خلال أيام عمل متقاربة في ظروفها. استخدموا التعريفات نفسها أثناء التجربة، وسجلوا أي تغير في حجم العمل. اسألوا العميل عن التزام ملموس للاستمرار: مسؤول مخصص، أو صلاحية وصول محددة، أو اتفاق مدفوع محدود. الإعجاب بالفكرة وتوفير الوقت لا يكفيان لإثبات قرار شراء؛ فقد لا يملك مستخدم التقرير سلطة الإنفاق. سجلوا جهد الفريق بشكل منفصل، وقسموه إلى تعلم مؤقت، وعمل متكرر قابل للتبسيط، وحالات استثنائية ستظل تحتاج إلى شخص. لا تحددوا سعرا مستقبليا على أساس أتمتة لم تثبت بعد.",
        "في موعد المراجعة، اختاروا الاستمرار بالنطاق نفسه أو تعديل جزء واحد أو التوقف. إذا قرأ مسؤول المبيعات التقرير لكنه ظل يتصل بشأن كل طلب، ابحثوا عن المعلومات الناقصة قبل إضافة عميل آخر. حددوا مسؤولا وموعدا للقرار التالي، وغيروا عنصرا مهما واحدا في كل مرة حتى يمكن ملاحظة أثره. تجربة مستودع واحد لا تثبت وجود طلب في السوق كله. وظيفة هذا التمرين هي توضيح القرار التشغيلي المقبل، بما في ذلك احتمال أن تكون تكلفة تقديم الخدمة أعلى مما يبرر استمرارها."
      ],
      "takeaways": [
        "راجعوا وقائع حديثة وحددوا المهمة الدقيقة التي ستغطيها التجربة.",
        "اتفقوا مسبقا على النطاق والتسليم وتصحيح الأخطاء ومعايير المراجعة.",
        "قيسوا نتيجة العميل وجهد التنفيذ لدى الفريق بشكل منفصل.",
        "اطلبوا التزاما ملموسا للاستمرار وحددوا صاحب صلاحية الموافقة.",
        "اختموا بقرار موثق للاستمرار أو التعديل أو التوقف، مع مسؤول وموعد للمراجعة."
      ],
      "advice": [
        "تمرين مستقل: سجلوا المشكلة والنطاق والوضع السابق والنتيجة والتزام العميل وتكلفة التنفيذ في ورقة واحدة."
      ]
    }
  },
  "The Python Paradox": {
    "fa": {
      "paragraphs": [
        "مقاله در سال ۲۰۰۴ استدلال می‌کند که یادگیری داوطلبانه یک زبان کم‌تقاضا می‌تواند نشانه علاقه به برنامه‌نویسی باشد و انتخاب ابزار بر ترکیب متقاضیان استخدام اثر بگذارد. این ادعا را نباید به رتبه‌بندی امروز زبان‌ها تبدیل کرد. ادامه، تمرین مستقل تحریریه برای استخدام در یک تیم کوچک است؛ سناریو، امتیازدهی و مراحل مصاحبه از متن اصلی نقل نشده‌اند و باید متناسب با نقش آزمایش شوند.",
        "فرض کنید یک شرکت نرم‌افزاری شش‌نفره برای نگهداری سامانه سفارش‌گیری به مهندس تازه نیاز دارد. مدیر فنی در آگهی نام هشت ابزار را نوشته، اما هنوز روشن نکرده فرد استخدام‌شده باید کدام مشکل را حل کند. پیش از انتشار آگهی، سه خروجی ماه اول را مشخص کنید: بازتولید یک خطای سفارش، افزودن بررسی ورودی و توضیح روش بازگشت یک تغییر. حالا برای هر خروجی بنویسید چه مهارتی از روز اول ضروری است و چه چیزی را می‌توان با همراهی تیم یاد گرفت. این تفکیک کمک می‌کند رزومه‌ها را با نیاز واقعی مقایسه کنید و فهرست ابزارها جای تعریف مسئولیت را نگیرد.",
        "برای مصاحبه، نمونه‌ای ساختگی از ثبت سفارش تکراری آماده کنید: شرح کوتاه مسئله، چند گزارش خطا و قطعه‌ای کوچک از کد. از همه متقاضیان همان پرسش پایه را بپرسید: برای پیدا کردن علت، چه اطلاعات دیگری لازم دارید؟ سپس فرصت بدهید فرضیه بسازند، یک بررسی پیشنهاد کنند و محدودیت پاسخ خود را توضیح دهند. هدف این تمرین پیشنهادی، مشاهده مسیر تصمیم است. سرعت تایپ یا حفظ بودن دستور یک کتابخانه به‌تنهایی جواب مسئله استخدام نیست. پیشاپیش اعلام کنید چه منابع یا ابزارهای کمکی مجازند و در طول جلسه شرایط یکسانی فراهم کنید؛ اگر استفاده از ابزار کمکی آزاد است، از فرد بخواهید خروجی آن را بررسی و توجیه کند.",
        "پیش از دیدن پاسخ‌ها، یک برگه ارزیابی کوتاه بسازید. برای این نقش می‌توان چهار محور گذاشت: روشن کردن ابهام، آزمودن فرضیه، تشخیص اثر تغییر و توضیح تصمیم برای همکار. کنار هر محور شاهد قابل مشاهده بنویسید؛ مثلاً فرد قبل از اصلاح کد بررسی کرد آیا دو درخواست شناسه یکسان دارند. ابتدا دو مصاحبه‌گر برداشت خود را جدا ثبت کنند و بعد درباره اختلاف‌ها حرف بزنند. امتیاز بدون شاهد فقط ظاهر دقیق به سلیقه می‌دهد. اگر کسی پاسخ متفاوتی ارائه کرد، آن را با شرایط مسئله بسنجید و از او بخواهید نشان دهد در چه وضعیتی راه‌حلش جواب نمی‌دهد.",
        "نباید داشتن پروژه عمومی یا فعالیت شبانه را شرط اثبات مهارت قرار داد. متقاضی ممکن است سابقه مرتبطی داشته باشد که به‌دلیل محرمانگی قابل نمایش نیست، یا بیرون از ساعت کار مسئولیت دیگری داشته باشد. امکان شرح بی‌نام یک تجربه شغلی، تمرین کوتاه در جلسه یا ارائه نمونه غیرمحرمانه را فراهم کنید. برای کار طولانی‌تر، پیش از شروع درباره زمان و جبران خدمت توافق کنید و مسئله واقعی مشتری را به تکلیف رایگان تبدیل نکنید. در همان جلسه، شرایط شرکت را هم روشن توضیح دهید: حجم نگهداری، کیفیت مستندات، دسترسی به راهنما و مسئولیت پاسخ به خرابی. تصمیم استخدام به ارزیابی دوطرفه نیاز دارد.",
        "پس از چند مصاحبه، کیفیت خود فرایند را مرور کنید: آیا سؤال‌ها تفاوت مرتبطی در پاسخ‌ها نشان دادند؟ آیا مصاحبه‌گران بر سر شواهد اختلاف داشتند یا تعریف نقش مبهم بود؟ پس از ورود فرد جدید، خروجی‌های ماه اول را همراه با میزان حمایت واقعی تیم بررسی کنید؛ تأخیر ناشی از نبود دسترسی را به ضعف فرد نسبت ندهید. چند استخدام برای اثبات اعتبار آماری روش کافی نیست، اما می‌تواند نقص روشن در سؤال یا آموزش اولیه را آشکار کند. یک نفر را مسئول اصلاح برگه و تعیین موعد بازبینی کنید تا مصاحبه بعدی از تجربه قبلی استفاده کند، بدون اینکه با هر سلیقه تازه کل معیارها عوض شوند."
      ],
      "takeaways": [
        "پیش از نوشتن آگهی، سه خروجی ماه اول و مهارت ضروری هرکدام را مشخص کنید.",
        "مهارت لازم در روز اول را از دانشی که تیم می‌تواند آموزش دهد جدا کنید.",
        "برای همه متقاضیان یک مسئله پایه و قواعد روشن استفاده از ابزار فراهم کنید.",
        "کنار هر امتیاز، رفتار یا پاسخ قابل مشاهده ثبت کنید و ارزیابی اولیه را مستقل انجام دهید.",
        "برای نمایش مهارت، گزینه‌ای بدون نیاز به پروژه عمومی یا افشای اطلاعات کارفرمای قبلی بدهید.",
        "با مرور مصاحبه و شروع کار، هم سؤال‌ها و هم کیفیت حمایت تیم را اصلاح کنید."
      ],
      "advice": [
        "تمرین مستقل: برگه استخدام را با ستون‌های خروجی نقش، مهارت ضروری، سؤال، شاهد مشاهده‌شده و ابهام باقی‌مانده بسازید.",
        "تمرین مستقل: پیش از مصاحبه بعدی، دو عضو تیم نمونه ساختگی را اجرا کنند و سؤال‌هایی را که پاسخ روشن ندارند اصلاح کنند."
      ]
    },
    "en": {
      "paragraphs": [
        "The 2004 essay argues that voluntarily learning a language with little hiring demand can signal interest in programming, and that tool choices affect who applies. This is a historical argument, not a current ranking of languages. The following hiring scenario and assessment process are an independent editorial exercise, not instructions from the source.",
        "Imagine a six-person software company hiring an engineer to maintain its ordering system. Before listing tools in a job advertisement, define three first-month outcomes: reproduce an order defect, add an input check, and explain how to reverse a change. Separate skills needed on arrival from knowledge the team can teach. Build a synthetic duplicate-order case with a short description, logs, and a small code sample. Give candidates the same starting question: what further information would you need? Let them propose a hypothesis, a check, and the limits of their answer. State the permitted reference materials and assistance tools beforehand. If assistance is allowed, ask candidates to verify and explain its output.",
        "Create a rubric before seeing answers. For this exercise, assess clarification, hypothesis testing, awareness of change impact, and explanation to a colleague. Attach an observed behavior to every rating, such as checking whether two requests share an identifier before editing code. Have interviewers record their initial assessments separately, then discuss differences using those observations. Offer ways to demonstrate skill without public projects or confidential material: an anonymized work example, a short interview exercise, or a shareable sample. Agree on time and compensation before assigning longer work. Explain the actual maintenance load, documentation, mentoring, and incident responsibilities so the candidate can assess the role too.",
        "Review whether the interviews produced relevant evidence or merely exposed an unclear role definition. After hiring, compare the first-month outcomes with the support the team actually supplied. Missing access and unavailable guidance are different from a skill gap. A few hires cannot validate a selection method statistically, but they can reveal a confusing question or a broken onboarding step. Assign an owner and review date for revisions. Keep a record of why a criterion changed so each interview benefits from the previous one without drifting with personal preferences."
      ],
      "takeaways": [
        "Define first-month outcomes and distinguish essential skills from teachable knowledge.",
        "Use a shared synthetic task and disclose which tools and resources are permitted.",
        "Record observations beside ratings before interviewers compare assessments.",
        "Offer alternatives to public portfolios and review onboarding support alongside performance."
      ],
      "advice": [
        "Independent exercise: use columns for role outcome, essential skill, question, observed evidence, and remaining uncertainty."
      ]
    },
    "ar": {
      "paragraphs": [
        "تطرح مقالة عام ٢٠٠٤ أن تعلم لغة قليلة الطلب الوظيفي طوعا قد يدل على الاهتمام بالبرمجة، وأن اختيار الأدوات يؤثر في المتقدمين للعمل. هذه حجة تاريخية وليست ترتيبا للغات اليوم. السيناريو وطريقة التقييم التالية تمرين تحريري مستقل، وليسا تعليمات من المصدر.",
        "تخيلوا شركة برمجيات من ستة أشخاص توظف مهندسا لصيانة نظام الطلبات. قبل كتابة قائمة الأدوات في الإعلان، حددوا ثلاث نتائج للشهر الأول: إعادة إنتاج خلل في الطلب، وإضافة فحص للمدخلات، وشرح التراجع عن تعديل. افصلوا المهارات المطلوبة منذ البداية عن المعرفة التي يستطيع الفريق تعليمها. جهزوا حالة اصطناعية لطلب مكرر، مع وصف موجز وسجلات خطأ ومقطع صغير من الشيفرة. اطرحوا على الجميع السؤال الأول نفسه: ما المعلومات الإضافية اللازمة؟ امنحوا المتقدم فرصة لاقتراح فرضية وفحص وحدود للإجابة. وضحوا مسبقا المراجع وأدوات المساعدة المسموحة؛ وإذا سمحتم بالمساعدة فاطلبوا التحقق من مخرجاتها وتفسيرها.",
        "ضعوا ورقة التقييم قبل رؤية الإجابات. لهذا التمرين يمكن تقييم توضيح الغموض واختبار الفرضية وفهم أثر التعديل وشرح القرار لزميل. سجلوا بجانب كل تقدير سلوكا مشاهدا، مثل التحقق من تطابق معرف طلبين قبل تغيير الشيفرة. ليكتب المقابلون تقييماتهم الأولية بصورة مستقلة ثم يناقشوا الفروق بالرجوع إلى الأدلة. أتيحوا عرض المهارة دون اشتراط مشروع علني أو كشف معلومات سرية: مثال مهني مجهول التفاصيل، أو تمرين قصير في الجلسة، أو نموذج قابل للمشاركة. اتفقوا على الوقت والتعويض قبل تكليف المتقدم بعمل أطول. واشرحوا حجم الصيانة وجودة التوثيق والإرشاد ومسؤولية الأعطال حتى يستطيع تقييم الوظيفة بدوره.",
        "راجعوا هل أنتجت المقابلات أدلة مرتبطة بالعمل أم كشفت غموضا في تعريف الدور. بعد التوظيف، قارنوا نتائج الشهر الأول بالدعم الذي قدمه الفريق فعلا. غياب صلاحية الوصول أو المرشد يختلف عن نقص المهارة. لا تكفي بضعة تعيينات لإثبات صلاحية الطريقة إحصائيا، لكنها قد تكشف سؤالا مربكا أو خللا في التهيئة. عينوا مسؤولا وموعدا للمراجعة، وسجلوا سبب تعديل كل معيار. بهذه الطريقة تستفيد المقابلة التالية من السابقة دون أن تتبدل المقاييس مع كل تفضيل شخصي."
      ],
      "takeaways": [
        "حددوا نتائج الشهر الأول وافصلوا المهارات الضرورية عن المعرفة القابلة للتعليم.",
        "استخدموا مهمة اصطناعية مشتركة ووضحوا الموارد والأدوات المسموحة.",
        "سجلوا السلوك المشاهد بجانب التقدير قبل مقارنة تقييمات المقابلين.",
        "قدموا بدائل للمشاريع العلنية وراجعوا دعم التهيئة إلى جانب الأداء."
      ],
      "advice": [
        "تمرين مستقل: أنشئوا أعمدة لنتيجة الدور والمهارة الضرورية والسؤال والدليل المشاهد والغموض المتبقي."
      ]
    }
  },
  "Why Startup Hubs Work": {
    "fa": {
      "paragraphs": [
        "ایده محوری مقاله این است که اجتماع کارآفرینان می‌تواند شروع کردن را طبیعی‌تر کند و احتمال آشنایی‌های کمک‌کننده را بالا ببرد؛ تراکم آدم‌ها و تمایل به همکاری اهمیت دارد. این استدلال تضمین موفقیت نیست. ادامه، تمرین مستقل تحریریه برای ارزیابی یک ارتباط حرفه‌ای است؛ سناریو، فرم جلسه و معیارهای پیشنهادی از متن اصلی نقل نشده‌اند.",
        "فرض کنید تیمی پنج‌نفره نرم‌افزار نوبت‌دهی برای آموزشگاه‌ها ساخته است. ده آموزشگاه نسخه آزمایشی را شروع کرده‌اند، اما فقط سه مورد در هفته دوم دوباره از آن استفاده می‌کنند. تیم هنوز نمی‌داند مشکل از انتقال اطلاعات قبلی است، آموزش مسئول پذیرش یا کم‌ارزش بودن قابلیت اصلی. پیش از ثبت‌نام در رویداد بعدی، همین ابهام را در یک برگه بنویسید: چه رفتاری دیده‌اید، کدام توضیح‌ها ممکن است و چه تصمیمی باید بگیرید. خواسته جلسه را به یک خروجی محدود کنید؛ مثلاً طراحی روشی برای مشاهده اولین استفاده مشتری. درخواست کلیِ مشورت درباره رشد، پاسخ‌های کلی تولید می‌کند و تشخیص ارزش جلسه را دشوار می‌سازد.",
        "حالا برای همین مسئله، فرد مناسبی پیدا کنید: کسی که راه‌اندازی نرم‌افزار در یک کسب‌وکار کوچک را تجربه کرده، مسئول پذیرش آموزشگاه یا سازنده محصولی با روند ورود مشابه. نام شرکت و تعداد دنبال‌کننده به‌تنهایی معیار انتخاب نباشد. در پیام دعوت، مسئله را در چند جمله توضیح دهید، زمان محدودی بخواهید و روشن کنید دنبال معرفی سرمایه‌گذار یا فروش خدمت نیستید. برای این آزمایش یک جلسه سی‌دقیقه‌ای کافی است؛ این زمان پیشنهاد تمرین است و می‌تواند تغییر کند. اگر طرف مقابل تجربه مرتبط ندارد، از او فقط یک معرفی مشخص بخواهید و ادامه گفت‌وگو را به تعارف طولانی تبدیل نکنید.",
        "جلسه را با یک نمونه ساختگی از مسیر کار آغاز کنید. از مهمان بخواهید جاهایی را که نیاز به تصمیم یا ورود اطلاعات دارند مشخص کند؛ سپس پرسش او را از توصیه‌اش جدا ثبت کنید. اگر می‌گوید آموزش ویدئویی بسازید، بپرسید کدام مشاهده نشان می‌دهد کمبود آموزش مانع استفاده است. پیشنهاد معقول هنوز شاهد نیست. در پایان فقط یک اقدام قابل اجرا انتخاب کنید، مثل مشاهده ورود نخستین برنامه هفتگی توسط دو مشتری داوطلب. مسئول، موعد و نشانه پایان اقدام را بنویسید. اگر نتیجه جلسه صرفاً فهرستی از امکانات تازه بود، هنوز تصمیم عملی روشنی ندارید و باید دامنه آزمایش را کوچک‌تر کنید.",
        "در نمونه پیشنهادی این تمرین، یکی از اعضای تیم تا سه‌شنبه دو جلسه مشاهده برگزار می‌کند و ثبت می‌کند کاربر در کدام مرحله متوقف شد، چه کمکی خواست و آیا توانست برنامه را ذخیره کند. دو مشاهده برای نتیجه‌گیری درباره کل بازار کافی نیست؛ هدف، یافتن مانعی است که بتوان آن را در آزمایش بعدی بررسی کرد. اطلاعات واقعی مشتری را بدون اجازه برای مشاور نفرستید؛ یک شرح بی‌نام از مسیر و خطاها معمولاً برای ادامه گفت‌وگو کافی است. پس از اجرا، نتیجه را در چند خط برای فرد کمک‌کننده بفرستید و مشخص کنید کدام توصیه اجرا شد، کدام اجرا نشد و چرا. این پیگیری به هر دو طرف امکان می‌دهد برداشت اولیه را اصلاح کنند.",
        "پس از دو هفته، هزینه رفت‌وآمد، زمان جلسه و زمان اجرای اقدام را کنار خروجی بگذارید. آیا یک ابهام مهم روشن شد؟ آیا تصمیم محصول تغییر کرد یا یک آزمایش بی‌فایده کنار رفت؟ تعداد کارت ویزیت یا اعضای گروه پاسخ این پرسش‌ها نیست. اگر جلسه کمک کرد، نوبت بعد را حول مسئله تازه‌ای تنظیم کنید؛ اگر کمکی نکرد، میان انتخاب فرد نامناسب، درخواست مبهم و اجرا نکردن اقدام تفاوت بگذارید. پیش از خرید عضویت بلندمدت یا اجاره فضای کار، چند تعامل محدود را با همین روش بررسی کنید. تصمیم نهایی می‌تواند ادامه، تغییر شکل ارتباط یا توقف هزینه باشد؛ دلیل و موعد بازبینی آن را مکتوب نگه دارید."
      ],
      "takeaways": [
        "پیش از درخواست جلسه، رفتار مشاهده‌شده، ابهام و تصمیم مورد نیاز را در یک برگه بنویسید.",
        "هم‌صحبت را با تجربه مرتبط با مسئله انتخاب کنید و یک خروجی محدود بخواهید.",
        "توصیه را از شاهد جدا کنید؛ برای هر پیشنهاد، فرض پشت آن را بپرسید.",
        "جلسه را با یک اقدام، مسئول، موعد و نشانه پایان مشخص ببندید.",
        "از دو مشاهده مشتری نتیجه عمومی نگیرید؛ از آن‌ها برای طراحی آزمایش بعدی استفاده کنید.",
        "نتیجه اجرا را به فرد کمک‌کننده برگردانید و هزینه ارتباط را با تصمیم حاصل مقایسه کنید."
      ],
      "advice": [
        "تمرین مستقل: برگه جلسه را با ستون‌های مشاهده، ابهام، پیشنهاد، شاهد لازم، مسئول و موعد بسازید.",
        "تمرین مستقل: پیش از تعهد مالی بلندمدت، دو هفته تعامل محدود را ارزیابی و تصمیم ادامه یا توقف را ثبت کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay argues that a startup community can make starting feel normal and increase helpful encounters; the concentration of people and their willingness to cooperate matter. This is not a guarantee of success. The following scenario and evaluation process are an independent editorial exercise, not a procedure from the source.",
        "Imagine a five-person team building scheduling software for training centers. Ten centers start a trial, but only three return in week two. Before attending another event, write down the observed behavior, competing explanations, and the decision you need to make. Data migration, receptionist training, and weak product value are different hypotheses. Seek someone with experience introducing similar software, or a receptionist who understands the workflow. Ask for a bounded conversation about observing first use. During a proposed thirty-minute session, demonstrate a synthetic example and separate questions, recommendations, and evidence. If someone suggests a training video, ask what observation would support the training hypothesis. End with one action, an owner, a deadline, and a completion check rather than a feature wishlist.",
        "For this exercise, an owner observes two consenting customers entering their first weekly schedule by Tuesday. Record where they stop, what help they request, and whether they save the schedule. Two observations cannot establish a market-wide conclusion; they can expose a candidate obstacle for the next test. Send the adviser an anonymized account of what happened and explain which recommendation you followed. After two weeks, compare travel, meeting, and execution time with the uncertainty resolved or decision changed. If the interaction did not help, distinguish a poor match from an unclear request or an action never carried out. Evaluate a few bounded interactions before committing to a long membership or workspace lease. Record whether to continue, change the arrangement, or stop spending."
      ],
      "takeaways": [
        "Define an observed behavior, an uncertainty, and the decision before requesting a meeting.",
        "Choose relevant experience and ask what evidence supports each recommendation.",
        "Leave with one action, an owner, a deadline, and a completion check.",
        "Report the result back; evaluate decisions improved against time and money spent."
      ],
      "advice": [
        "Independent exercise: use a meeting sheet with observation, uncertainty, proposal, evidence needed, owner, and deadline."
      ]
    },
    "ar": {
      "paragraphs": [
        "ترى المقالة أن مجتمع رواد الأعمال قد يجعل البدء أمرا مألوفا ويزيد فرص اللقاءات المفيدة؛ لكثافة الأشخاص واستعدادهم للتعاون دور مهم. هذا ليس ضمانا للنجاح. السيناريو وطريقة التقييم التالية تمرين تحريري مستقل، وليسا إجراءات منقولة من المصدر.",
        "تخيلوا فريقا من خمسة أشخاص يطور برنامج مواعيد لمراكز التدريب. تبدأ عشرة مراكز تجربة البرنامج، لكن ثلاثة فقط تعود في الأسبوع الثاني. قبل حضور فعالية أخرى، اكتبوا السلوك المرصود والتفسيرات المحتملة والقرار المطلوب. نقل البيانات وتدريب موظف الاستقبال وضعف قيمة المنتج فرضيات مختلفة. ابحثوا عن شخص لديه خبرة بإدخال برنامج مشابه أو موظف يعرف سير العمل، واطلبوا جلسة محدودة لتصميم ملاحظة الاستخدام الأول. اعرضوا مثالا ببيانات اصطناعية، وسجلوا الأسئلة والتوصيات والأدلة بشكل منفصل. إذا اقترح الضيف فيديو تدريبيا، اسألوه عن الملاحظة التي تدعم فرضية نقص التدريب. اختموا الجلسة بإجراء واحد ومسؤول وموعد ومعيار إتمام، بدلا من قائمة مزايا جديدة.",
        "في هذا التمرين، يراقب أحد أعضاء الفريق عميلين متطوعين أثناء إدخال أول جدول أسبوعي حتى يوم الثلاثاء. يسجل موضع التوقف والمساعدة المطلوبة وما إذا اكتمل الحفظ. لا تكفي ملاحظتان للحكم على السوق كله؛ قد تكشفان عائقا يستحق اختبارا لاحقا. أرسلوا للمستشار وصفا من دون هوية العملاء، ووضحوا التوصية التي نفذتموها والنتيجة. بعد أسبوعين، قارنوا وقت التنقل والاجتماع والتنفيذ بالغموض الذي اتضح أو القرار الذي تغير. إذا لم تفد الجلسة، ميزوا بين اختيار شخص غير مناسب وطلب غير واضح وإجراء لم ينفذ. اختبروا تفاعلات محدودة قبل الالتزام بعضوية طويلة أو إيجار مساحة عمل. سجلوا قرار الاستمرار أو تغيير الترتيب أو وقف الإنفاق مع موعد للمراجعة."
      ],
      "takeaways": [
        "حددوا السلوك المرصود والغموض والقرار المطلوب قبل طلب الجلسة.",
        "اختاروا خبرة مرتبطة بالمشكلة واسألوا عن الدليل وراء كل توصية.",
        "اختتموا بإجراء واحد ومسؤول وموعد ومعيار إتمام.",
        "أعيدوا النتيجة إلى الشخص المساعد وقارنوا القرار المحسن بالوقت والمال المبذولين."
      ],
      "advice": [
        "تمرين مستقل: أعدوا ورقة للجلسة تتضمن الملاحظة والغموض والاقتراح والدليل المطلوب والمسؤول والموعد."
      ]
    }
  },
  "Disconnecting Distraction": {
    "fa": {
      "paragraphs": [
        "حواس‌پرتی می‌تواند در ظاهر کار پنهان شود و به تعویق انداختن کار اصلی را آسان کند. مقاله جداسازی رایانه کار از اینترنت را شرح می‌دهد، اما نویسنده در یادداشت اصلاحی می‌گوید این راهکار دوام نیاورد. بنابراین آن را نسخه اثبات‌شده تلقی نکنید. ادامه متن تمرین مستقل تحریریه برای یک تیم کوچک است؛ سناریو، زمان‌بندی و معیارهای ارزیابی زیر از مقاله اصلی نقل نشده‌اند.",
        "فرض کنید چهار نفر روی نرم‌افزار مدیریت موجودی کار می‌کنند و باید تا پایان هفته امکان ورود فایل مشتری را تکمیل کنند. هر بار که گفت‌وگوی پشتیبانی پیام می‌دهد، چند نفر کار را رها می‌کنند؛ با این حال هنوز نمی‌دانید وقفه‌ها علت اصلی تأخیرند یا تعریف مبهم قابلیت. دو روز فقط وضعیت موجود را مشاهده کنید. هر نفر برای یک نوبت کاری بنویسد چه خروجی‌ای قصد داشته، چه چیزی مانع شده و چه کاری نیمه‌تمام مانده است. ثبت علت کلی کافی است؛ نیازی به ضبط صفحه، محتوای پیام خصوصی یا رتبه‌بندی کارکنان نیست. در پایان این مرحله، مانع‌های مربوط به دسترسی، تصمیم محصول و پاسخ مشتری را جدا بشمارید تا برای همه مسائل یک راه‌حل یکسان نسازید.",
        "برای آزمایش بعدی، یک خروجی کوچک و قابل بررسی انتخاب کنید: مثلاً ورود یک فایل نمونه با ستون‌های مورد توافق و نمایش خطای قابل فهم برای ردیف ناقص. پیش از شروع، فایل ساختگی، دسترسی لازم و فرد پاسخ‌گوی ابهام محصول آماده باشند. یک نوبت شصت‌دقیقه‌ای تعیین کنید و فقط دو عضو تیم را مسئول اجرای این کار بگذارید؛ این مدت پیشنهاد همین تمرین است و می‌تواند کوتاه‌تر شود. اگر تعریف خروجی هنوز محل اختلاف است، ابتدا همان اختلاف را حل کنید. بستن پیام‌رسان به خودی خود مسئله‌ای را که تصمیم نگرفته‌اید روشن نمی‌کند. پایان نوبت باید یک نمونه قابل نمایش یا یک مانع مشخص داشته باشد، نه صرفاً گزارش مدت حضور پشت میز.",
        "در همان نوبت، یک نفر پوشش پشتیبانی را بر عهده بگیرد و نفر دیگری جانشین او باشد. پیش از شروع توافق کنید چه رخدادی اجازه قطع کار را دارد؛ مثلاً اختلالی که مانع ثبت سفارش مشتری فعال شده است. سؤال درباره رنگ دکمه یا درخواست قابلیت تازه می‌تواند در فهرست بررسی بعدی بماند. برای رخداد فوری، یک مسیر تماس مشخص و امکان رسیدن به مسئول فنی لازم است. مسئول پوشش باید بداند چه کاری را خودش می‌تواند انجام دهد و کجا باید کمک بخواهد. این توافق را با تعهد واقعی پاسخ‌گویی به مشتری هماهنگ کنید؛ آزمایش تمرکز نباید باعث شود کسی بی‌خبر منتظر بماند یا یک نفر هر روز تمام هزینه وقفه‌ها را تحمل کند.",
        "پس از نوبت کاری، خروجی را با همان فایل نمونه بررسی کنید و علت کارهای باقی‌مانده را بنویسید. آیا خطای فایل شناسایی می‌شود؟ آیا برای تصمیم درباره قالب داده منتظر مانده‌اید؟ آیا درخواست فوری مشتری رسید و در زمان مورد توافق رسیدگی شد؟ اگر کار انجام نشد، نتیجه را خودکار به کمبود انضباط نسبت ندهید. ممکن است واحد کار بزرگ بوده یا وابستگی پنهانی آشکار شده باشد. برای نوبت بعد فقط یک عامل را تغییر دهید، مثل کوچک‌تر کردن دامنه یا آماده کردن پاسخ محصول. تغییر هم‌زمان مدت نوبت، نفرات و ابزارها تشخیص علت نتیجه را دشوار می‌کند. هدف این ثبت، انتخاب اقدام بعدی است، نه تولید گزارش مفصل درباره فعالیت افراد.",
        "پس از یک هفته، نمونه‌های خروجی، دوباره‌کاری‌ها و درخواست‌های پشتیبانیِ خارج از موعد را کنار هم مرور کنید. اگر تحویل بهتر شده اما پوشش مشتری آسیب دیده، فرایند هنوز قابل قبول نیست؛ شاید به نوبت کوتاه‌تر یا تقسیم متفاوت مسئولیت نیاز داشته باشید. اگر مسئله اصلی منتظر ماندن برای تصمیم بوده، آزمایش بعدی را روی دسترسی به تصمیم‌گیرنده بگذارید. ادامه روش را مشروط به شواهد همین تیم کنید و یک تاریخ بازبینی دیگر تعیین کنید. توافقی که روی کاغذ خوب است ولی اعضا عملاً نمی‌توانند اجرا کنند باید اصلاح شود. تصمیم نهایی می‌تواند حفظ، تغییر یا کنار گذاشتن آزمایش باشد؛ هر سه نتیجه وقتی دلیل روشن و اقدام بعدی دارند، برای تیم مفیدند."
      ],
      "takeaways": [
        "دو روز مانع‌های کار را با علت کلی ثبت کنید؛ داده شخصی و نظارت بر صفحه لازم نیست.",
        "برای هر نوبت تمرکز، خروجی قابل نمایش و شرط پذیرش مشخص کنید.",
        "فایل نمونه، دسترسی و پاسخ ابهام محصول را پیش از شروع آماده کنید.",
        "پوشش پشتیبانی، جانشین و تعریف رخداد فوری را به فرد مشخص بسپارید.",
        "در هر تکرار فقط یک عامل فرایند را تغییر دهید تا نتیجه قابل بررسی بماند.",
        "تحویل و دوباره‌کاری را در کنار کیفیت پاسخ‌گویی به مشتری ارزیابی کنید.",
        "پس از یک هفته درباره حفظ، تغییر یا توقف آزمایش تصمیم مستند بگیرید."
      ]
    },
    "en": {
      "paragraphs": [
        "Distraction can resemble work and make postponement easier. The essay describes separating an offline work computer from internet use, but its author later added that the method did not last. Treat that correction as part of the argument. The scenario, schedule, and evaluation below are an independent editorial exercise, not instructions from the source.",
        "Imagine a four-person inventory software team trying to finish customer file imports this week. Several people stop whenever support receives a message, but unclear requirements may also explain the delay. Observe two days first: record the intended deliverable, the broad cause of an interruption, and the unresolved task. Do not capture private messages or rank employees. Then choose a small acceptance check, such as importing an agreed sample file and reporting a missing field clearly. Prepare synthetic data, access, and a product decision contact before a sixty-minute trial with two team members. That duration is a proposed experiment, not a research-backed optimum. Finish with either a demonstrable result or a specific blocker.",
        "Assign one teammate to support and another as backup. Define the interruption threshold beforehand: a live customer unable to record an order might require immediate engineering help; a request to change a button color can await review. Give the support owner a clear escalation route and enough authority to handle routine requests. Match coverage to actual customer response commitments and rotate the burden across trials. After the session, check the sample import and any urgent requests. If delivery failed, distinguish missing decisions, unexpected dependencies, and excessive scope from interruptions. Change one factor for the next session so the comparison remains interpretable.",
        "At the end of a week, review accepted outputs, rework, and support requests that missed their response commitment together. Faster implementation with worse customer coverage is an incomplete result. Shorten the session or alter coverage if needed; if decision delays dominate, make decision access the next experiment. Record whether to keep, modify, or stop the trial and set another review date. A process that people cannot actually follow needs revision. These checks guide a team decision; they are not individual productivity scores or proof that the same arrangement will work elsewhere."
      ],
      "takeaways": [
        "Observe broad causes of blocked work before changing the schedule.",
        "Define a small acceptance check and prepare dependencies before a focus session.",
        "Assign support coverage, backup, and a clear escalation threshold.",
        "Change one process factor at a time; review delivery and customer response together.",
        "Decide after a week whether to keep, modify, or stop the experiment."
      ]
    },
    "ar": {
      "paragraphs": [
        "قد يبدو التشتت شبيها بالعمل ويسهّل تأجيل المهمة الأساسية. تصف المقالة فصل حاسوب العمل عن استخدام الإنترنت، لكن الكاتب أضاف لاحقا أن الطريقة لم تستمر. لذلك ينبغي قراءة التصحيح مع الفكرة الأصلية. ما يلي تمرين تحريري مستقل لفريق صغير؛ السيناريو والتوقيت ومعايير التقييم ليست تعليمات من المصدر.",
        "تخيلوا فريقا من أربعة أشخاص يطور برنامجا لإدارة المخزون ويريد إنهاء استيراد ملفات العملاء هذا الأسبوع. يتوقف عدة أعضاء كلما وصلت رسالة للدعم، لكن غموض المتطلبات قد يكون سببا آخر للتأخير. راقبوا يومين أولا: سجلوا النتيجة المطلوبة والسبب العام للتوقف والمهمة التي بقيت معلقة، دون نسخ الرسائل الخاصة أو ترتيب الموظفين حسب نشاطهم. اختاروا بعدها اختبار قبول صغيرا، مثل استيراد ملف متفق عليه وإظهار رسالة واضحة عند غياب حقل مطلوب. جهزوا بيانات اصطناعية وصلاحيات العمل والشخص القادر على حسم أسئلة المنتج قبل جلسة تجريبية من ستين دقيقة لعضوين. هذه المدة اقتراح للتجربة وليست معيارا مثبتا. يجب أن تنتهي الجلسة بنتيجة قابلة للعرض أو عائق محدد.",
        "كلفوا عضوا بتغطية الدعم وآخر بالبديل، وحددوا مسبقا ما يسمح بمقاطعة الجلسة. تعذر تسجيل طلب لدى عميل فعلي قد يستدعي مساعدة فنية فورية، أما اقتراح تغيير لون زر فيمكن تسجيله للمراجعة التالية. يحتاج مسؤول الدعم إلى مسار تصعيد واضح وصلاحية معالجة الطلبات المعتادة. اربطوا التغطية بالتزامات الرد الفعلية، ووزعوا عبء المقاطعات بين الأعضاء عبر التجارب. بعد الجلسة افحصوا استيراد الملف والطلبات العاجلة. إذا لم يكتمل العمل، ميزوا بين قرار ناقص واعتماد غير متوقع ونطاق أكبر من اللازم. عدلوا عاملا واحدا في الجلسة التالية حتى يمكن فهم سبب تغير النتيجة.",
        "بعد أسبوع، راجعوا المخرجات المقبولة وإعادة العمل وطلبات الدعم التي تجاوزت موعد الرد معا. تسريع التنفيذ مع تراجع خدمة العميل نتيجة غير مكتملة. قد تحتاجون إلى جلسة أقصر أو توزيع مختلف للتغطية؛ وإذا كان انتظار القرار هو العائق الأكبر فاجعلوا الوصول إلى صاحب القرار موضوع التجربة التالية. وثقوا قرار الاستمرار أو التعديل أو الإيقاف وحددوا موعد مراجعة جديدا. الإجراء الذي لا يستطيع الأعضاء تطبيقه يحتاج إلى تعديل. هذه المؤشرات تساعد الفريق على الاختيار، ولا تمثل درجات لإنتاجية الأفراد أو دليلا على أن الترتيب نفسه سينجح في كل شركة."
      ],
      "takeaways": [
        "سجلوا الأسباب العامة لتعطل العمل قبل تغيير الجدول.",
        "حددوا اختبار قبول صغيرا وجهزوا الاعتمادات قبل جلسة التركيز.",
        "عينوا مسؤول دعم وبديله وحدا واضحا للتصعيد الفوري.",
        "غيروا عاملا واحدا في كل مرة وقيموا التسليم واستجابة العملاء معا.",
        "قرروا بعد أسبوع الاستمرار في التجربة أو تعديلها أو إيقافها."
      ]
    }
  },
  "Mean People Fail": {
    "fa": {
      "paragraphs": [
        "مقاله استدلال می‌کند که بدرفتاری می‌تواند توان ساختن شرکت را تضعیف کند: نزاع توجه را مصرف می‌کند و همکاری با افراد توانمند دشوار می‌شود. این برداشت از تجربه نویسنده است، نه قانونی قطعی درباره موفقیت. ادامه متن یک تمرین مستقل تحریریه است؛ سناریو، فرم ثبت اختلاف و روش ارزیابی زیر از مقاله اصلی نقل نشده‌اند. هدف تمرین این است که تیم بتواند هم درباره کیفیت کار صریح باشد و هم تصمیم را بدون تحقیر افراد پیش ببرد.",
        "فرض کنید یک شرکت شش‌نفره نرم‌افزار مدیریت سفارش می‌سازد و قرار است فردا نسخه تازه را برای سه مشتری آزمایشی فعال کند. در بررسی نهایی، مسئول پشتیبانی متوجه می‌شود که یک سفارش در شرایط خاص دو بار ثبت می‌شود. مدیر محصول موعد تحویل را به مشتری قول داده و توسعه‌دهنده هنوز خطا را بازتولید نکرده است. پیش از جلسه، هر نفر یک یادداشت کوتاه آماده کند: چه چیزی دیده، چه چیزی هنوز معلوم نیست و کدام تصمیم باید گرفته شود؟ عبارت «تیم فنی همیشه دیر می‌کند» قابل بررسی نیست؛ زمان مشاهده، مراحل انجام کار و نتیجه واقعی قابل بررسی‌اند. اطلاعات مشتری را در نمونه آزمایش با داده ساختگی جایگزین کنید تا تمرکز جلسه روی مسئله بماند.",
        "جلسه را با یک سؤال محدود شروع کنید: آیا نسخه فردا برای همان سه مشتری فعال شود؟ یک نفر مسئول تصمیم و یک نفر مسئول ثبت شواهد باشد. مسئول پشتیبانی پنج دقیقه فرصت داشته باشد بدون قطع شدن، مسیر رخداد را نشان دهد؛ سپس توسعه‌دهنده برداشت خود را از مشکل بازگو کند تا اختلاف بر سر تعریف مسئله روشن شود. مدیر محصول هم تعهدی را که به مشتری داده، دقیق بیان کند. اگر بحث به نیت‌خوانی یا برچسب‌زدن رسید، اداره‌کننده جلسه آن جمله را به مشاهده و درخواست مشخص برگرداند. مثلاً به‌جای بحث درباره بی‌مسئولیتی، روشن شود چه کسی تا چه ساعتی نتیجه بازتولید خطا را ثبت می‌کند. ناتوانی در بازتولید، به‌تنهایی ثابت نمی‌کند گزارش اشتباه بوده است.",
        "برای تصمیم، سه گزینه قابل اجرا بنویسید: تعویق کوتاه انتشار، محدود کردن قابلیت مسئله‌دار یا ادامه با کنترل مشخص. برای هر گزینه، مسئول اجرا، هزینه مشتری و شرط بازگشت را ثبت کنید. در این سناریوی فرضی، اگر ثبت دوباره سفارش قابل تشخیص نباشد یا راه بازگشت آزمایش نشده باشد، تیم می‌تواند انتشار را متوقف کند و زمان بررسی بعدی را اعلام کند. این معیار باید قبل از رأی‌گیری درباره افراد روشن شود. موافقت همه شرط پایان جلسه نیست؛ مسئول تصمیم باید دلیل انتخاب و ابهام باقی‌مانده را بنویسد. فرد مخالف هم بتواند شاهد خود را در همان یادداشت نگه دارد تا اگر اتفاق تازه‌ای افتاد، تیم مجبور نباشد بحث را از حافظه بازسازی کند.",
        "بعد از جلسه، دو پیگیری جدا لازم است. پیگیری محصول مشخص می‌کند خطا رفع شده، کنترل‌ها کار می‌کنند و مشتری چه زمانی خبر می‌گیرد. پیگیری رفتار بررسی می‌کند آیا کسی با قطع مکرر صحبت، تمسخر یا تهدید، ارائه اطلاعات را دشوار کرده است. اگر مدیر چنین رفتاری داشته، باید همان رفتار مشخص را بپذیرد و راه اصلاحش را اعلام کند؛ دعوت کلی به «حرف‌زدن آزادانه» به‌تنهایی کافی نیست. بازخورد خصوصی می‌تواند با شرح موقعیت، اثر مشاهده‌شده و انتظار دفعه بعد شروع شود. برای تکرار رفتار، مسئول رسیدگی و مسیر گزارش روشن بگذارید؛ فردی که موضوع را گزارش می‌کند نباید مجبور باشد فقط به شخص مورد شکایت مراجعه کند.",
        "یک هفته بعد، اثر این روش را با چند شاهد محدود مرور کنید: فاصله گزارش تا تصمیم، تعداد مسئله‌های دوباره بازشده به‌دلیل ابهام در مسئولیت و اقدام‌های اصلاحی انجام‌شده. کاهش تعداد گزارش‌ها را خودکار نشانه بهتر شدن تیم ندانید؛ شاید ثبت مشکل سخت‌تر شده باشد. با اعضا جداگانه بررسی کنید آیا توانسته‌اند یک نگرانی واقعی را مطرح کنند و پاسخ مشخص بگیرند. این سنجه‌ها ابزار بازبینی همین آزمایش‌اند، نه امتیاز شخصیت کارکنان. خروجی مرور باید فقط یک اصلاح قابل انجام برای هفته بعد داشته باشد؛ مثلاً تعیین جانشین مسئول تصمیم یا افزودن گام بازتولید خطا به فرم گزارش. ارزش تمرین در تصمیم روشن‌تر و پیگیری قابل مشاهده است."
      ],
      "takeaways": [
        "اختلاف را با رخداد، شاهد و تصمیم مورد نیاز ثبت کنید؛ حدس درباره نیت افراد را جدا بگذارید.",
        "پیش از جلسه، مسئول تصمیم و مسئول ثبت شواهد را مشخص کنید.",
        "به گزارش‌دهنده فرصت نمایش کامل مسئله بدهید و برداشت طرف مقابل را بررسی کنید.",
        "گزینه‌های انتشار را با هزینه مشتری، مسئول اجرا و شرط بازگشت مقایسه کنید.",
        "دلیل تصمیم و شاهد مخالف را در یک یادداشت قابل مراجعه نگه دارید.",
        "رفع خطای محصول و اصلاح رفتار آسیب‌زا را با مسئول و موعد جدا پیگیری کنید.",
        "کم شدن گزارش‌ها را بدون بررسی امکان بیان نگرانی، نشانه بهبود فرض نکنید."
      ],
      "advice": [
        "تمرین مستقل: برای جلسه بعد یک برگه با ستون‌های رخداد، شاهد، ابهام، گزینه، مسئول و موعد بازبینی بسازید.",
        "تمرین مستقل: یک هفته پس از تصمیم، فقط یک تغییر در فرایند انتخاب کنید و مسئول انجام آن را بنویسید."
      ]
    },
    "en": {
      "paragraphs": [
        "The essay argues that meanness can undermine company building by consuming attention in conflict and making capable collaborators harder to attract. This is an argument from experience, not a universal law of success. The scenario and decision process below are an independent editorial exercise, not examples or instructions from the source.",
        "Imagine a six-person company preparing to release order-management software to three pilot customers tomorrow. Support has seen an order recorded twice, engineering cannot yet reproduce it, and the product lead has promised a delivery date. Before meeting, each person records what they observed, what remains unknown, and the decision needed. Use synthetic customer data to demonstrate the problem. Assign a decision owner and a note taker. Let support show the sequence without interruption, then ask engineering to restate its understanding. The product lead should specify the actual customer commitment. If someone labels a colleague irresponsible, bring the discussion back to an observable event and a concrete request. Failure to reproduce the defect does not by itself invalidate the report.",
        "Compare a short delay, disabling the affected feature, and proceeding with an explicit control. For each option, record the customer consequence, implementation owner, and rollback condition. In this hypothetical trial, an undetectable duplicate order or an untested rollback could justify pausing release until the next review. The decision owner documents the choice, remaining uncertainty, and dissenting evidence. Track product remediation separately from behavior: interruptions, ridicule, or threats require a specific response and a reporting route beyond the person involved. A manager who behaved badly should acknowledge the concrete conduct and explain the correction. A general invitation to speak openly does not complete that work.",
        "After one week, review report-to-decision time, issues reopened because ownership was unclear, and corrective actions completed. Treat these as checks on this experiment, not employee personality scores. Fewer reports may reflect a harder reporting process rather than fewer problems. Ask team members separately whether they could raise a real concern and obtain a clear response. Finish with one process change for the following week, such as assigning a backup decision owner or adding reproduction steps to the report template. Give that change an owner and review date."
      ],
      "takeaways": [
        "Record observations, uncertainty, and the required decision before meeting.",
        "Compare release options using customer consequences, ownership, and rollback conditions.",
        "Preserve dissenting evidence alongside the decision rationale.",
        "Track product fixes and behavior corrections separately; check whether concerns can still be raised."
      ],
      "advice": [
        "Independent exercise: make a decision sheet with evidence, options, owner, and review date.",
        "Independent exercise: choose one process correction after a week and assign responsibility."
      ]
    },
    "ar": {
      "paragraphs": [
        "تطرح المقالة أن سوء المعاملة قد يضعف بناء الشركة، لأن النزاع يستهلك الانتباه ويصعّب التعاون مع أصحاب الكفاءة. هذا استدلال من الخبرة، وليس قانونا عاما للنجاح. السيناريو وطريقة اتخاذ القرار أدناه تمرين تحريري مستقل؛ لا يمثلان أمثلة أو تعليمات من النص الأصلي.",
        "تخيلوا شركة من ستة أشخاص تستعد لإطلاق برنامج لإدارة الطلبات غدا لدى ثلاثة عملاء تجريبيين. لاحظ مسؤول الدعم تسجيل طلب مرتين، ولم يتمكن المطور بعد من إعادة إنتاج الخطأ، بينما وعد مسؤول المنتج العميل بموعد تسليم. قبل الاجتماع، يكتب كل شخص ما شاهده وما يجهله والقرار المطلوب. استخدموا بيانات اصطناعية لعرض المشكلة، وحددوا صاحب القرار ومسؤول تدوين الأدلة. امنحوا الدعم وقتا لعرض التسلسل دون مقاطعة، ثم اطلبوا من المطور إعادة شرح فهمه للمشكلة. يوضح مسؤول المنتج الالتزام الفعلي تجاه العميل. عند ظهور اتهام شخصي، أعيدوا النقاش إلى واقعة يمكن فحصها وطلب محدد. عدم إعادة إنتاج الخطأ لا يثبت وحده أن البلاغ غير صحيح.",
        "قارنوا بين تأجيل قصير، وتعطيل الميزة المتأثرة، والإطلاق مع إجراء رقابي واضح. لكل خيار، سجلوا أثره على العميل ومسؤول تنفيذه وشرط التراجع. في هذه التجربة الافتراضية، قد يبرر تعذر كشف الطلب المكرر أو غياب اختبار التراجع إيقاف الإطلاق حتى المراجعة التالية. يكتب صاحب القرار اختياره وسببه وما بقي مجهولا، مع الاحتفاظ بدليل الشخص المعترض. تابعوا إصلاح المنتج ومعالجة السلوك في مسارين منفصلين. المقاطعة المتكررة أو السخرية أو التهديد تحتاج إلى استجابة محددة، ومسار للإبلاغ لا يقتصر على الشخص المعني بالشكوى. إذا صدر السلوك عن المدير، فعليه الاعتراف بالفعل المحدد وبيان كيفية تصحيحه؛ الدعوة العامة إلى الصراحة لا تنجز ذلك وحدها.",
        "بعد أسبوع، راجعوا الوقت من البلاغ إلى القرار، والمشكلات التي أعيد فتحها بسبب غموض المسؤولية، والإجراءات التصحيحية المنجزة. هذه مؤشرات لمراجعة التجربة وليست درجات لشخصيات الموظفين. انخفاض البلاغات قد يعني صعوبة الإبلاغ، لذا اسألوا الأعضاء بصورة منفصلة إن استطاعوا طرح قلق حقيقي والحصول على جواب واضح. اختاروا تعديلا واحدا للأسبوع التالي، مثل تعيين بديل لصاحب القرار أو إضافة خطوات إعادة إنتاج الخطأ إلى نموذج البلاغ. حددوا مسؤول التعديل وموعد مراجعته حتى تنتهي المناقشة بإجراء يمكن متابعته."
      ],
      "takeaways": [
        "سجلوا الملاحظات وما بقي مجهولا والقرار المطلوب قبل الاجتماع.",
        "قارنوا خيارات الإطلاق بأثرها على العميل ومسؤول التنفيذ وشرط التراجع.",
        "احتفظوا بالدليل المعارض إلى جانب مبررات القرار.",
        "افصلوا إصلاح المنتج عن تصحيح السلوك، وتحققوا من إمكانية التعبير عن المخاوف."
      ],
      "advice": [
        "تمرين مستقل: أنشئوا ورقة قرار تضم الأدلة والخيارات والمسؤول وموعد المراجعة.",
        "تمرين مستقل: بعد أسبوع اختاروا تصحيحا واحدا للعملية وحددوا المسؤول عنه."
      ]
    }
  },
  "Why Smart People Have Bad Ideas": {
    "fa": {
      "paragraphs": [
        "توان فنی به‌تنهایی انتخاب مسئله مناسب را تضمین نمی‌کند. مقاله هشدار می‌دهد که علاقه به اولین ایده و زمانی که صرف آن شده، می‌تواند قضاوت را منحرف کند؛ دیدن مسئله از نگاه مشتری مهارتی آموختنی است. در ادامه، یک تمرین مستقل برای تصمیم‌گیری تیم می‌آید. سناریو، جدول مقایسه و قواعد آزمایش زیر پیشنهاد تحریریه‌اند و مثال‌های مقاله اصلی نیستند.",
        "فرض کنید یک تیم دو نفره می‌خواهد برای توزیع‌کنندگان کوچک نرم‌افزار بسازد. در گفت‌وگوهای اولیه سه مشکل شنیده است: اصلاح سفارش‌های اشتباه، برنامه‌ریزی مسیر تحویل و پیگیری ظرف‌های برگشتی. هنوز هیچ‌کدام «ایده برنده» نیستند. برای هر مورد یک برگه جدا بسازید و فقط یک رخداد واقعی را شرح دهید: آخرین بار چه اتفاقی افتاد، چه کسی درگیر شد و کار چگونه به پایان رسید؟ اگر مشتری فقط می‌گوید «این قابلیت خوب است»، هنوز رخدادی ندارید. درخواست کنید یک نمونه بی‌نام از سفارش، برنامه یا رسید را نشان دهد. با رضایت او فرایند را بازسازی کنید و اطلاعات شخصی غیرضروری را نگه ندارید. هدف این مرحله، قابل مقایسه کردن مسئله‌هاست؛ سه عنوان جذاب به‌تنهایی مبنای تصمیم نیستند.",
        "حالا برای هر مسئله چهار چیز را جدا ثبت کنید: دفعات وقوع در یک هفته معمول، زمان کارکنان، پیامد خطا و فردی که اختیار پرداخت دارد. جمع این موارد را بی‌دلیل به یک امتیاز دقیق تبدیل نکنید؛ اطلاعات نامطمئن با عددگذاری معتبر نمی‌شود. مثلاً اشتباه سفارش شاید هر روز رخ دهد اما با یک تماس کوتاه رفع شود؛ گم‌شدن ظرف کمتر رخ می‌دهد ولی ممکن است اختلاف حساب ایجاد کند. این‌ها فعلاً فرض‌های سناریو هستند و باید با نمونه واقعی سنجیده شوند. کنار هر ادعا بنویسید «مشاهده شد»، «مشتری گفت» یا «حدس تیم». اگر هزینه پیامد روشن نیست، بازه و علت عدم قطعیت را ثبت کنید. جدولی که جای خالی را نشان می‌دهد برای تصمیم از جدولی پر از تخمین‌های پنهان مفیدتر است.",
        "در گام بعد، فاصله میان استفاده‌کننده و خریدار را بررسی کنید. مسئول انبار ممکن است از ابزاری استقبال کند که برای مدیر مالی اولویت ندارد؛ مدیر فروش هم شاید بودجه داشته باشد اما اجازه تغییر روال انبار را نداشته باشد. یک جلسه کوتاه با نقش‌های لازم ترتیب دهید و درباره اجرای آزمایش مشخص حرف بزنید: چه داده‌ای لازم است، چه کسی آن را آماده می‌کند، کدام کارمند وقت می‌گذارد و نتیجه را چه کسی می‌پذیرد؟ پاسخ مثبت شفاهی را با تعهد اجرایی یکسان ندانید. اگر دسترسی به نمونه داده یا معرفی مسئول مرتب عقب می‌افتد، علت را بپرسید؛ شاید مانع اعتماد یا اختیار باشد، نه بی‌اهمیت بودن مشکل. این تفاوت تعیین می‌کند قدم بعدی مصاحبه دیگری است یا آماده‌سازی یک پیشنهاد محدود.",
        "برای فرصتی که شواهد روشن‌تری دارد، یک آزمایش کوچک با سقف زمان و مسئول مشخص تعریف کنید. در مثال ظرف‌های برگشتی، می‌توان با توافق مشتری یک مسیر توزیع و یک هفته را انتخاب کرد و رسیدهای برگشت را در پایان هر روز تطبیق داد. پیش از شروع، روش فعلی، تعداد موارد نامشخص و زمانی را که کارکنان صرف تطبیق می‌کنند ثبت کنید. در آزمایش هم همین موارد و زمان کمک تیم سازنده را بنویسید. اگر تعداد اختلاف‌ها کم شد ولی بنیان‌گذار هر شب چند ساعت کار اضافه کرد، هنوز هزینه خدمت روشن نشده است. خروجی آزمایش باید امکان بررسی داشته باشد: کدام اختلاف حل شد، با چه مدرکی و با چه مقدار کار؟ توافق بر یک خدمت محدود و هزینه روشن، اگر مشتری آماده آن باشد، شاهد دقیق‌تری از تحسین یک نمایش محصول فراهم می‌کند؛ بااین‌حال یک خریدار نماینده کل بازار نیست.",
        "در جلسه پایان هفته، هر سه برگه فرصت را دوباره کنار هم بگذارید. زمان برنامه‌نویسی صرف‌شده را به‌عنوان سابقه نگه دارید، اما سؤال تصمیم را درباره دور بعد بپرسید: کدام ابهام با چه هزینه‌ای رفع می‌شود و چه کسی نتیجه را استفاده می‌کند؟ سه تصمیم ممکن را از پیش بنویسید: گسترش همان آزمایش، تغییر نقش یا فرایند هدف، یا توقف هزینه بیشتر. برای هر تصمیم یک شاهد قابل بررسی لازم است؛ مثلاً همراهی مسئول عملیات و کاهش موارد نامشخص بدون افزایش نامتناسب کار دستی. اگر داده کافی ندارید، فقط یک اقدام برای رفع مهم‌ترین ابهام تعیین کنید، نه یک ماه توسعه قابلیت. پایان این تمرین انتخاب همیشگی کسب‌وکار نیست؛ تصمیمی محدود درباره محل صرف زمان هفته آینده است که با شواهد تازه قابل بازبینی می‌ماند."
      ],
      "takeaways": [
        "سه مسئله را با رخدادهای واقعی مقایسه کنید؛ عنوان قابلیت جای شرح اتفاق را نمی‌گیرد.",
        "برای هر ادعا مشخص کنید مشاهده مستقیم است، گفته مشتری است یا حدس تیم.",
        "تکرار، زمان، پیامد خطا و اختیار پرداخت را جدا ثبت کنید و عدم قطعیت را پنهان نکنید.",
        "استفاده‌کننده، خریدار و مسئول تغییر فرایند را پیش از پیشنهاد آزمایش مشخص کنید.",
        "تعهد اجرایی مثل آماده‌کردن داده و تعیین مسئول را از استقبال شفاهی جدا بسنجید.",
        "در آزمایش، کار دستی بنیان‌گذار را کنار نتیجه مشتری اندازه بگیرید.",
        "برای هزینه هفته بعد، شاهد ادامه، تغییر یا توقف و موعد بازبینی تعیین کنید."
      ],
      "advice": [
        "تمرین مستقل: جدولی با سه ردیف فرصت و ستون‌های رخداد، شاهد، نقش خریدار، مانع اجرا و اقدام بعدی بسازید.",
        "تمرین مستقل: پیش از آزمایش، سقف ساعت تیم و مسئول جمع‌آوری نتیجه را ثبت کنید؛ بعد از آن تفاوت پیش‌بینی و مشاهده را مرور کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "Technical ability does not guarantee good problem selection. The essay warns that attachment to a first idea and time already invested can distort judgment; learning the customer’s perspective matters. The following scenario and evaluation method are an independent editorial exercise, not examples from the source.",
        "Imagine two founders considering software for small distributors. Interviews suggest three possible problems: incorrect orders, delivery planning, and tracking returnable containers. Create one sheet per problem, anchored in a recent incident. Record who was involved, what happened, and how the work ended. Ask to inspect an anonymized order or receipt with permission. Then separate frequency, staff time, consequences of errors, and purchasing authority. Label each claim as observed, reported, or assumed. Avoid collapsing uncertain inputs into a precise opportunity score. Daily order corrections might take little time while an occasional missing container creates a costly dispute; those are hypotheses to check, not established facts.",
        "Identify the user, buyer, and person authorized to change the workflow. A warehouse employee may welcome a tool that the budget owner does not prioritize. Propose a specific trial and establish who will prepare sample data, assign staff time, and accept the result. Repeated delays are a reason to investigate access, trust, and authority. For a container-tracking trial, agree on one delivery route and one week. Compare unresolved returns and reconciliation time with the existing process, counting founder assistance as well. Fewer discrepancies achieved through hours of hidden manual work do not yet establish a sustainable service.",
        "Review all three opportunity sheets at the end of the week. Choose between extending the trial, changing the target role or workflow, and stopping further spending. Define evidence for each decision in advance: for example, an operations owner willing to participate and fewer unresolved returns without disproportionate manual work. A clearly scoped paid trial, where appropriate, supplies evidence about one buyer rather than proof of an entire market. If evidence remains incomplete, assign one action to resolve the largest uncertainty. This exercise produces a revisable decision about next week’s effort, with a named owner and review date."
      ],
      "takeaways": [
        "Compare recent incidents across three opportunities and label the evidence behind each claim.",
        "Distinguish the user, budget owner, and person who can authorize workflow changes.",
        "Count founder assistance alongside customer outcomes during a limited trial.",
        "Agree on continuation, adjustment, and stopping evidence before reviewing results."
      ],
      "advice": [
        "Independent exercise: use columns for incident, evidence, buyer, implementation barrier, and next action.",
        "Independent exercise: set a team-hour limit and a result owner, then compare predictions with observations."
      ]
    },
    "ar": {
      "paragraphs": [
        "القدرة التقنية لا تضمن اختيار مشكلة مناسبة. يحذر المقال من أن التعلق بالفكرة الأولى والوقت المبذول فيها قد يشوه الحكم؛ وفهم منظور العميل مهارة يمكن تعلمها. السيناريو وطريقة التقييم التالية تمرين تحريري مستقل، وليسا من أمثلة المصدر.",
        "لنفترض أن مؤسسين يدرسان بناء برنامج لموزعين صغار. ظهرت ثلاث مشكلات في المقابلات: أخطاء الطلبات، وتخطيط التسليم، وتتبع العبوات المرتجعة. خصصوا ورقة لكل مشكلة، وانطلقوا من واقعة حديثة: من شارك، وماذا حدث، وكيف انتهى العمل؟ اطلبوا بإذن العميل الاطلاع على طلب أو إيصال بعد إزالة البيانات الشخصية غير الضرورية. سجلوا التكرار ووقت الموظفين وأثر الخطأ وصاحب صلاحية الشراء كلّا على حدة. ميزوا بين الملاحظة المباشرة وقول العميل وافتراض الفريق. لا تحولوا معلومات غير مؤكدة إلى درجة رقمية دقيقة؛ فقد يكون الخطأ المتكرر سهل التصحيح، بينما يسبب فقدان عبوة أحيانا خلافا مكلفا. هذه احتمالات تحتاج إلى دليل.",
        "حددوا المستخدم وصاحب الميزانية والمسؤول المخول بتغيير سير العمل. قد يرحب موظف المستودع بأداة لا يعدها المشتري أولوية. ناقشوا تجربة محددة: من يجهز البيانات، ومن يخصص وقت الموظفين، ومن يقبل النتيجة؟ إذا تأخر الالتزام، تحققوا من عوائق الثقة والصلاحيات والوصول. في مثال العبوات، اتفقوا على مسار توزيع واحد وأسبوع واحد، وقارنوا الحالات غير المحسومة ووقت المطابقة بالطريقة الحالية. احسبوا أيضا ساعات مساعدة المؤسسين. انخفاض الخلافات مع زيادة كبيرة في العمل اليدوي لا يثبت بعد إمكان تقديم الخدمة بكلفة مناسبة.",
        "راجعوا أوراق الفرص الثلاث في نهاية الأسبوع. حددوا مسبقا الأدلة اللازمة لتوسيع التجربة أو تغيير الدور المستهدف أو وقف الإنفاق الإضافي. قد تشمل الأدلة مشاركة مسؤول العمليات وانخفاض المرتجعات غير المحسومة دون زيادة غير متناسبة في الجهد اليدوي. الاتفاق على تجربة مدفوعة محدودة، عندما يناسب العميل، يقدم دليلا عن مشتر واحد ولا يثبت حجم السوق. إذا بقيت المعلومات ناقصة، كلفوا شخصا بخطوة واحدة لحسم أهم مجهول، مع موعد واضح. نتيجة التمرين قرار قابل للمراجعة بشأن وقت الأسبوع المقبل، وليست التزاما دائما بفرصة واحدة."
      ],
      "takeaways": [
        "قارنوا وقائع حديثة لثلاث فرص، وحددوا نوع الدليل وراء كل ادعاء.",
        "ميزوا بين المستخدم وصاحب الميزانية والمسؤول عن تغيير سير العمل.",
        "احسبوا مساعدة المؤسسين إلى جانب نتائج العميل في التجربة المحدودة.",
        "حددوا أدلة الاستمرار والتعديل والتوقف قبل مراجعة النتائج."
      ],
      "advice": [
        "تمرين مستقل: أنشئوا أعمدة للواقعة والدليل والمشتري وعائق التنفيذ والخطوة التالية.",
        "تمرين مستقل: حددوا سقف ساعات الفريق ومسؤول النتيجة، ثم قارنوا التوقعات بالملاحظات."
      ]
    }
  },
  "Six Principles for Making New Things": {
    "fa": {
      "paragraphs": [
        "منبع، شش انتخاب را کنار هم می‌گذارد: راه‌حل ساده، مسئله نادیده‌مانده اما واقعی، ارائه بی‌تکلف، نسخه اول ابتدایی و اصلاح سریع. ظاهر کم‌زرق‌وبرق ممکن است ارزش کار را پنهان کند. ادامه، تمرین مستقل تحریریه برای یک تیم محصول است؛ مثال و معیارهای زیر از مقاله اصلی نقل نشده‌اند.",
        "فرض کنید تیمی برای شرکت‌های خدماتی کوچک ابزار پیگیری تعمیر تجهیزات می‌سازد. مشتری می‌گوید «سامانه مدیریت کامل» لازم دارد، اما تیم هنوز نمی‌داند کدام تصمیم روزانه در کار او گیر می‌کند. یک هفته از کار مسئول هماهنگی را بررسی کنید: چه زمانی مجبور می‌شود تلفن بزند، کدام پاسخ دیر می‌رسد و این تأخیر چه کاری را متوقف می‌کند؟ خروجی این بررسی باید یک موقعیت مشخص باشد؛ مثلاً مشتری نمی‌داند قطعه رسیده و باید دستگاه را تحویل بدهد. این مثال فرضی است؛ تا شواهد واقعی جمع نشده، آن را مسئله قطعی بازار ندانید. نام قابلیت‌ها را فعلاً کنار بگذارید و رخداد، مسئول و پیامد را ثبت کنید.",
        "اکنون برای اولین آزمایش، یک قرارداد کوتاه با کاربر بنویسید: «وقتی قطعه رسید، مسئول هماهنگی بتواند وضعیت پرونده را ثبت کند و مشتری زمان مراجعه را تأیید کند.» همین جمله مرز نسخه اول را تعیین می‌کند. گزارش مالی، مدیریت انبار و امتیازدهی تعمیرکار می‌توانند در فهرست بررسی بعدی بمانند. در عوض، ثبت وضعیت اشتباه یا ارسال پیام به فرد نادرست مستقیماً وعده همین نسخه را خراب می‌کند؛ این‌ها را به بهانه ابتدایی‌بودن محصول نادیده نگیرید. برای هر مرحله بنویسید اگر سیستم کار نکرد، چه کسی کار را دستی تکمیل می‌کند و چگونه جلوی دوباره‌کاری گرفته می‌شود. کوچک‌کردن دامنه باید تعداد تعهدها را کم کند و انجام تعهد باقی‌مانده را روشن‌تر سازد.",
        "آزمایش را با یک مرکز و چند پرونده مجاز شروع کنید. قبل از آغاز، از سوابق همان مرکز یک خط مبنا بردارید: چند تماس برای هماهنگی هر تحویل لازم است و چند مشتری بدون آماده‌بودن دستگاه مراجعه می‌کنند؟ سپس همین دو مشاهده را در آزمایش ثبت کنید. پرونده‌های بسیار متفاوت را مستقیم با هم مقایسه نکنید؛ تفاوت در نوع تعمیر یا دسترسی مشتری می‌تواند نتیجه را عوض کند. زمان پشتیبانی تیم سازنده را هم بنویسید. اگر تماس‌ها فقط از دوش مرکز به دوش بنیان‌گذار منتقل شده باشند، کار حذف نشده است؛ فعلاً درباره محل انجام آن یاد گرفته‌اید. با این حجم کم داده، هدف تشخیص اشکال‌های روشن و ساختن سؤال بعدی است، نه اعلام موفقیت کل بازار.",
        "در پایان هر روز، هر اتفاق را با سه جزء ثبت کنید: کاربر چه می‌خواست انجام دهد، واقعاً چه شد و برای رفع مانع چه دخالتی لازم بود. مثلاً «دکمه بهتر می‌خواهد» توضیح دقیقی نیست؛ «وضعیت را ثبت کرد اما نفهمید پیام ارسال شده یا نه و دوباره تماس گرفت» مسئله قابل بررسی است. برای دور بعد فقط یک مانع پرتکرار را انتخاب کنید و توضیح دهید تغییر پیشنهادی چگونه آن را کم می‌کند. درخواست‌های کم‌تکرار را حذف نکنید؛ آن‌ها را همراه زمینه نگه دارید تا بعدها الگوی مشترک پیدا شود. سرعت اصلاح را با تعداد انتشارها نسنجید؛ ببینید آیا پس از تغییر، همان کار با ابهام و کمک کمتری انجام می‌شود یا مسئله صرفاً به مرحله بعد منتقل شده است.",
        "بعد از یک بازه از پیش تعیین‌شده، مثلاً دو هفته، درباره ادامه تصمیم بگیرید. اگر مسئول هماهنگی بدون یادآوری تیم از ابزار استفاده می‌کند و تماس‌های تکراری کمتر شده‌اند، یک مرکز مشابه را به آزمایش دعوت کنید. اگر استفاده فقط با پیگیری بنیان‌گذار رخ می‌دهد، ابتدا علت را بررسی کنید: شاید روال فعلی کافی است، شاید آموزش نامفهوم است یا مسئول اشتباهی را انتخاب کرده‌اید. برای ادامه، تغییر مسیر و توقف، شاهد لازم را روی یک برگه بنویسید. حتی نتیجه مثبت هم هنوز توان فروش و پشتیبانی در مقیاس بزرگ را اثبات نمی‌کند. تصمیم این دور محدود است: آیا شواهد کافی برای هزینه دور بعد داریم؟ این پرسش، نسخه اولیه را به ابزار تصمیم‌گیری تبدیل می‌کند."
      ],
      "takeaways": [
        "یک رخداد واقعی، مسئول آن و هزینه تأخیر را پیش از نام‌گذاری قابلیت‌ها ثبت کنید.",
        "وعده نسخه اول را در یک جمله بنویسید و هر قابلیت را با همان وعده بسنجید.",
        "برای خطای وضعیت و پیام‌رسانی، مسئول جبران و روش جلوگیری از دوباره‌کاری تعیین کنید.",
        "پیش از آزمایش، تعداد تماس‌های هماهنگی و مراجعه‌های بی‌نتیجه را به‌عنوان خط مبنا ثبت کنید.",
        "زمان کمک بنیان‌گذار را حساب کنید تا انتقال کار با حذف کار اشتباه نشود.",
        "در هر دور یک مانع پرتکرار را اصلاح و رفتار بعد از تغییر را مشاهده کنید.",
        "موعد تصمیم و شواهد لازم برای ادامه، تغییر مسیر یا توقف را از پیش بنویسید."
      ],
      "advice": [
        "تمرین تحریری: یک برگه با ستون‌های وعده، کار خارج از دامنه، خطای مهم و مسئول جبران آماده کنید.",
        "تمرین تحریری: برای هر پرونده آزمایشی، تماس‌های هماهنگی، زمان کمک تیم و نتیجه تحویل را ثبت کنید؛ داده‌های شخصی غیرضروری را جمع نکنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The source combines six choices: simplicity, overlooked but real problems, informal delivery, a rough first version, and rapid improvement. An unimpressive appearance can conceal useful work. What follows is an independent editorial exercise; the service-business scenario and evaluation method are not examples from the original essay.",
        "Imagine building repair-tracking software for small service companies. Before accepting a request for a complete management suite, observe a coordinator’s week. Record the event that triggers a call, the person waiting for an answer, and the work delayed. Suppose customers cannot tell when a replacement part has arrived. Write a narrow release promise: the coordinator records arrival and the customer confirms a visit. Leave inventory reporting and technician ratings for later investigation. Incorrect status updates and messages to the wrong person still undermine this limited promise. Assign someone to finish the task manually when the system fails and define how duplicate work will be prevented.",
        "Run a small trial at one service center with permission. First establish a baseline for coordination calls per handover and visits made before a repair is ready. Record the same observations during the trial, along with the founders’ support time. If calls move from the coordinator to a founder, the workload has moved; it has not disappeared. Compare similar repair cases and record differences that might explain outcomes. These few observations can reveal obvious failures, but they cannot establish demand across the market. After each day, describe what the user attempted, what happened, and what intervention was necessary. Choose one recurring obstacle for the next revision.",
        "Set a decision date, such as the end of a two-week trial. Voluntary use by the coordinator and fewer repeated calls may justify testing at another similar center. Use that depends on constant founder reminders calls for investigation: the existing workflow may be adequate, instructions may be unclear, or the wrong role may be using the tool. Write the evidence needed to continue, change the approach, or stop before reviewing results. Even a positive trial does not establish scalable sales or support. The decision is narrower: whether the next learning round merits its cost."
      ],
      "takeaways": [
        "Record an actual event, the responsible role, and the consequence of delay.",
        "Define a one-sentence release promise and the fallback for failures.",
        "Compare coordination effort before and during the trial, including founder support.",
        "Revise one recurring obstacle and observe whether the task becomes easier.",
        "Set a review date and evidence requirements for the next investment of effort."
      ],
      "advice": [
        "Editorial exercise: keep a release sheet with the promise, exclusions, failure cases, and responsible person.",
        "Editorial exercise: log coordination calls, team support time, and handover outcomes without collecting unnecessary personal data."
      ]
    },
    "ar": {
      "paragraphs": [
        "يجمع المصدر ستة اختيارات: البساطة، ومشكلة مهملة لكنها حقيقية، وتقديم بلا تكلف، وإصدار أول أولي، وتحسين سريع. قد يخفي المظهر المتواضع عملا مفيدا. وما يلي تمرين تحريري مستقل؛ مثال شركة الصيانة وطريقة التقييم ليسا من أمثلة المقال الأصلي.",
        "تخيلوا فريقا يبني أداة لمتابعة الإصلاحات في شركات خدمات صغيرة. قبل قبول طلب «نظام إدارة شامل»، راقبوا أسبوع عمل منسق الصيانة. سجلوا الحدث الذي يستدعي اتصالا، ومن ينتظر الرد، والعمل الذي يتأخر. لنفترض أن العميل لا يعرف متى وصلت القطعة البديلة. حددوا وعد الإصدار الأول: يسجل المنسق وصول القطعة ويؤكد العميل موعد الزيارة. يمكن تأجيل تقارير المخزون وتقييم الفنيين إلى بحث لاحق. أما تحديث الحالة خطأ أو إرسال الرسالة إلى شخص آخر فيقوض هذا الوعد المحدود نفسه. عينوا مسؤولا يكمل المهمة يدويا عند التعطل، وحددوا كيف تمنعون تكرار العمل. تقليص النطاق ينبغي أن يجعل الالتزام المتبقي أوضح.",
        "ابدؤوا تجربة صغيرة في مركز واحد وبموافقته. سجلوا أولا خط أساس لعدد اتصالات التنسيق لكل عملية تسليم، وعدد الزيارات قبل جاهزية الجهاز. تابعوا الملاحظتين نفسيهما أثناء التجربة، وأضيفوا وقت المساعدة الذي يقدمه المؤسسون. إذا انتقلت الاتصالات من المنسق إلى المؤسس فقد انتقل العمل ولم يختف. قارنوا حالات إصلاح متشابهة وسجلوا الفروق التي قد تفسر النتائج. تكشف هذه الملاحظات القليلة أعطالا واضحة، لكنها لا تثبت الطلب في السوق كله. في نهاية كل يوم، اكتبوا ما حاول المستخدم إنجازه، وما حدث فعلا، والتدخل الذي احتاجه. اختاروا عائقا متكررا واحدا للتعديل التالي، ثم راقبوا المهمة بعد التغيير.",
        "حددوا موعدا للقرار، مثلا بعد أسبوعين. قد يبرر الاستخدام دون تذكير وانخفاض الاتصالات المتكررة تجربة الأداة في مركز مشابه. أما الاستخدام الذي يعتمد على متابعة المؤسس فيحتاج إلى تفسير: ربما تكفي الطريقة الحالية، أو تكون التعليمات غامضة، أو يكون الدور المستخدم للأداة غير مناسب. اكتبوا مسبقا الأدلة اللازمة للاستمرار أو تغيير النهج أو التوقف. النتيجة الإيجابية لا تثبت بعد قابلية توسيع المبيعات والدعم؛ القرار أضيق من ذلك: هل تستحق جولة التعلم التالية كلفتها؟ احتفظوا بملاحظات الطلبات الأقل تكرارا مع سياقها، حتى يمكن اكتشاف نمط مشترك لاحقا."
      ],
      "takeaways": [
        "سجلوا حدثا فعليا والدور المسؤول عنه وأثر التأخير.",
        "اكتبوا وعد الإصدار الأول في جملة وحددوا إجراء التعويض عند الفشل.",
        "قارنوا جهد التنسيق قبل التجربة وأثناءها، بما فيه دعم المؤسسين.",
        "عدلوا عائقا متكررا واحدا وراقبوا سهولة إتمام المهمة بعده.",
        "حددوا موعد المراجعة والأدلة اللازمة قبل تخصيص جهد إضافي."
      ],
      "advice": [
        "تمرين تحريري: أعدوا ورقة تتضمن الوعد وما يقع خارج النطاق وحالات الفشل والمسؤول عن المعالجة.",
        "تمرين تحريري: سجلوا اتصالات التنسيق ووقت دعم الفريق ونتيجة التسليم دون جمع بيانات شخصية غير لازمة."
      ]
    }
  },
  "Novelty and Heresy": {
    "fa": {
      "paragraphs": [
        "ایده اصلی منبع این است که بعضی فرصت‌های تازه پشت فرض‌های نادرست اما محبوب پنهان می‌مانند. محیطی که مخالفت با آن فرض‌ها را تنبیه می‌کند، راه کشف را هم می‌بندد. ادامه این نوشته یک تمرین مستقل برای تیم محصول است: چگونه ادعایی جاافتاده را به پرسشی قابل آزمایش تبدیل کنیم؟ مثال، معیارها و روش اجرای زیر پیشنهاد تحریری‌اند و در مقاله اصلی نیامده‌اند.",
        "فرض کنید تیمی نرم‌افزار برنامه‌ریزی شیفت برای کارگاه‌های کوچک می‌سازد. در جلسه‌ها جمله‌ای تکرار می‌شود: «این مشتری‌ها حتماً داشبورد کامل می‌خواهند.» پیش از ساختن صفحه‌های بیشتر، منشأ این اطمینان را پیدا کنید. آیا سه مشتری مشخص چنین درخواستی کرده‌اند، فروشنده آن را از یک مذاکره برداشت کرده یا فقط در محصول رقیب دیده شده است؟ جمله را به یک ادعای محدود تبدیل کنید: «مسئول شیفت برای تأیید برنامه فردا به نمایش هم‌زمان همه کارکنان نیاز دارد.» اکنون می‌توان درباره کار معین یک فرد معین تحقیق کرد. واژه‌هایی مثل همه، همیشه و حتماً را با موقعیت، کاربر و کاری که باید انجام دهد جایگزین کنید؛ این کار اندازه پرسش را قابل مدیریت می‌کند.",
        "برای شناخت مسئله، از مسئول شیفت بخواهید آخرین بارِ تنظیم برنامه را بازسازی کند. چه اطلاعاتی داشت، کجا منتظر پاسخ ماند و کدام تصمیم را تغییر داد؟ به‌جای پرسیدن اینکه «داشبورد می‌خواهید؟»، جریان همان کار را روی کاغذ ترسیم کنید. ممکن است مشکل اصلی پیدا کردن جایگزین برای فرد غایب باشد، یا شاید واقعاً دیدن همه شیفت‌ها ضروری باشد. این دو احتمال را باز نگه دارید. یک مشاهده و یک تفسیر را در دو ستون جدا بنویسید: «سه بار برای تأیید تماس گرفت» مشاهده است؛ «به ابزار پیام‌رسان نیاز دارد» هنوز تفسیر است. از ثبت اطلاعات شخصی کارکنان صرف‌نظر کنید؛ برای طراحی آزمون، نقش‌ها و ترتیب کار کافی است.",
        "حالا یک مقایسه کوچک طراحی کنید. با داده ساختگیِ یک هفته، دو نمونه بسازید: نمای کامل برنامه و فهرست کوتاه تغییرهای نیازمند تأیید. از چند مسئول شیفت بخواهید در هر دو نمونه یک غیبت را جبران کنند و برنامه نهایی را توضیح دهند. ترتیب نمایش نمونه‌ها را عوض کنید تا آشنایی با مسئله فقط به نفع نمونه دوم نباشد. زمان انجام، خطا و درخواست کمک را ثبت کنید؛ بعد بپرسید چه اطلاعاتی کم بود. این آزمون اولیه برای پیدا کردن نقص‌های آشکار است و از چند مشاهده نمی‌توان ترجیح کل بازار را نتیجه گرفت. اگر فهرست کوتاه باعث جاافتادن یک شیفت شود، سادگی ظاهری آن به‌تنهایی امتیاز محسوب نمی‌شود.",
        "پیش از دیدن نتیجه، بنویسید چه شواهدی تصمیم را تغییر می‌دهد. مثلاً ادامه بررسی نمونه کوتاه را مشروط کنید به اینکه هیچ شیفتی از قلم نیفتد و کاربر بتواند تصمیم خود را بدون توضیح تیم بازگو کند. اگر هر دو نمونه شکست خوردند، سؤال بعدی درباره اطلاعات لازم است، نه انتخاب رنگ و چیدمان. یک نفر مسئول جمع‌کردن نتیجه‌ها باشد و نفر دیگری تلاش کند توضیح رقیبی برای آن‌ها پیدا کند؛ شاید تجربه قبلی کاربران یا ابهام متن دستور بر نتیجه اثر گذاشته باشد. سقف زمان این دور را هم تعیین کنید تا تحقیق به تعویق دائمی تصمیم تبدیل نشود. معیارها را وسط آزمون برای برنده‌شدن نمونه محبوب تغییر ندهید؛ هر تغییر را جدا ثبت و در دور بعد بررسی کنید.",
        "در پایان، یک یادداشت تصمیم کوتاه منتشر کنید: فرض اولیه، مشاهده‌ها، محدودیت آزمون و اقدام بعدی. اگر نمای کامل لازم بود، همان را با دامنه روشن بسازید؛ اگر فهرست تغییرها جواب داد، آن را با اجازه مشتری در یک موقعیت واقعی و محدود امتحان کنید و راه بازگشت را نگه دارید. نتیجه نامشخص هم خروجی معتبر است، به شرط آنکه دقیقاً معلوم باشد کدام ابهام باقی مانده است. موفقیت این تمرین را با تعداد مخالفت‌ها یا عجیب‌بودن ایده نسنجید. معیار پیشنهادی این است که آیا تیم توانست یک تصمیم واقعی را با شواهد قابل بررسی بگیرد و هزینه آزمون را محدود نگه دارد. تاریخ بازبینی بگذارید تا تغییر مشتری یا شیوه کار، تصمیم قدیمی را دوباره قابل پرسش کند."
      ],
      "takeaways": [
        "یک ادعای کلی را به کاربر، موقعیت و کار مشخص محدود کنید.",
        "منشأ فرض را ثبت کنید: مشاهده مشتری، برداشت فروش یا تقلید از رقیب.",
        "در مصاحبه، آخرین تجربه واقعی را بازسازی و مشاهده را از تفسیر جدا کنید.",
        "دو نمونه را با یک مسئله مشابه و ترتیب نمایش متفاوت مقایسه کنید.",
        "خطا، درخواست کمک و اطلاعات ازدست‌رفته را کنار زمان انجام بسنجید.",
        "پیش از آزمون، معیار تصمیم و سقف زمان را بنویسید؛ نتیجه چند نفر را به کل بازار تعمیم ندهید.",
        "تصمیم، محدودیت شواهد و تاریخ بازبینی را در یک یادداشت کوتاه نگه دارید."
      ],
      "advice": [
        "تمرین تحریری: یک برگه با ستون‌های فرض، شاهد فعلی، آزمون بعدی، مسئول و موعد تصمیم بسازید.",
        "تمرین تحریری: از یک همکار بخواهید برای نتیجه آزمایش توضیح جایگزین بنویسد و فقط مهم‌ترین ابهام را در دور بعد بررسی کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The source argues that promising discoveries can hide behind cherished false assumptions. Punishing challenges to those assumptions can obstruct discovery. The following product-team exercise is independent editorial guidance; its scenario, measurements, and procedures are not examples from the original essay.",
        "Imagine a team building shift-planning software for small workshops. Someone insists that customers require a complete dashboard. Trace that claim to its evidence: a particular customer request, a salesperson’s interpretation, or a competitor’s interface. Narrow it to a task: does the shift supervisor need to see every worker at once to approve tomorrow’s schedule? Ask supervisors to reconstruct their most recent scheduling task. Record what happened separately from your interpretation. Repeated phone calls might indicate missing information, uncertainty over responsibility, or another problem; they do not yet establish demand for a messaging feature. Roles and task sequences are sufficient for this exercise, so avoid collecting employees’ personal details.",
        "Build two small prototypes using invented weekly schedules: a complete view and a list of changes awaiting approval. Ask several supervisors to resolve the same absence in both versions, varying which version they see first. Record errors, help requests, and completion time, then ask what information was missing. Decide beforehand what would justify another trial; for example, no shift can disappear and users must explain their decision without coaching. A small usability exercise can expose obvious problems, but it cannot establish market-wide preference. If both versions fail, investigate the information needed before polishing either interface. Give the exercise a time limit and keep any changed criteria separate for the next round.",
        "Write a decision note with the initial claim, observations, limitations, and next action. Ask a colleague to propose an alternative explanation for the results, such as participants’ prior experience or unclear instructions. If the full view is necessary, build it with a clear scope. If the short list works, test it in one real situation with customer permission and a fallback. An inconclusive result should identify the uncertainty that remains. Review the decision on a named date. The proposed measure of success is a better-supported product decision within a bounded effort, rather than the number of objections raised in a meeting."
      ],
      "takeaways": [
        "Turn a broad claim into a specific user, situation, and task.",
        "Trace the evidence and separate observations from interpretations.",
        "Compare prototypes with the same task and vary presentation order.",
        "Set decision criteria and a time limit before observing results.",
        "Document limitations, an alternative explanation, and a review date."
      ],
      "advice": [
        "Editorial exercise: keep one sheet for the assumption, current evidence, next test, owner, and decision date.",
        "Editorial exercise: carry only the most consequential unresolved question into the next trial."
      ]
    },
    "ar": {
      "paragraphs": [
        "يرى المصدر أن بعض الاكتشافات الواعدة تختبئ خلف افتراضات خاطئة يتمسك بها الناس. ومعاقبة الاعتراض عليها قد تعرقل الاكتشاف. ما يلي تمرين تحريري مستقل لفريق المنتج؛ المثال ومعايير القياس وخطوات التنفيذ ليست حالات واردة في المقال الأصلي.",
        "تخيل فريقا يبني برنامجا لتنظيم الورديات في ورش صغيرة. تتكرر عبارة أن العملاء يحتاجون حتما إلى لوحة شاملة. ابحث عن أصل هذا الادعاء: طلب عميل محدد، أم تفسير موظف مبيعات، أم واجهة منتج منافس؟ حوله إلى مهمة محدودة: هل يحتاج مسؤول الورديات إلى رؤية جميع العاملين معا لاعتماد جدول الغد؟ اطلب منه إعادة سرد آخر مرة أعد فيها الجدول. سجل ما حدث في عمود وتفسيرك في عمود آخر. تكرار الاتصالات قد يشير إلى نقص المعلومات أو غموض المسؤولية؛ لا يثبت وحده الحاجة إلى ميزة مراسلة. تكفي الأدوار وتسلسل العمل لهذا التمرين، فلا تجمع بيانات العاملين الشخصية.",
        "اصنع نموذجين صغيرين بجدول أسبوعي وهمي: عرض كامل، وقائمة بالتغييرات التي تنتظر الموافقة. اطلب من عدة مسؤولين معالجة غياب واحد في النموذجين، مع تغيير ترتيب عرضهما. سجل الأخطاء وطلبات المساعدة والوقت، ثم اسأل عن المعلومات الناقصة. حدد مسبقا ما يبرر تجربة أخرى، مثل عدم إغفال أي وردية وقدرة المستخدم على شرح قراره دون توجيه. يمكن لتجربة استخدام صغيرة كشف عيوب واضحة، لكنها لا تثبت تفضيل السوق كله. إذا فشل النموذجان فابحث في المعلومات المطلوبة قبل تحسين الواجهة. ضع حدا زمنيا للتجربة، وسجل أي تعديل في المعايير لاختباره في جولة لاحقة.",
        "اكتب مذكرة قرار تتضمن الادعاء الأول والملاحظات وحدود الاختبار والخطوة التالية. اطلب من زميل اقتراح تفسير بديل للنتائج، مثل خبرة المشاركين السابقة أو غموض التعليمات. إذا كان العرض الكامل ضروريا فابنه بنطاق محدد؛ وإذا نجحت القائمة المختصرة فجربها في حالة حقيقية واحدة بإذن العميل ومع إمكانية العودة إلى الطريقة السابقة. النتيجة غير الحاسمة مفيدة عندما تحدد السؤال المتبقي بدقة. عين موعدا لمراجعة القرار. المقياس المقترح لنجاح التمرين هو اتخاذ قرار منتج تسنده أدلة قابلة للفحص ضمن جهد محدود، وليس عدد الاعتراضات في الاجتماع."
      ],
      "takeaways": [
        "حدد مستخدما وموقفا ومهمة بدلا من الادعاء العام.",
        "تتبع مصدر الدليل وافصل الملاحظات عن التفسيرات.",
        "قارن النموذجين بالمهمة نفسها وغير ترتيب العرض.",
        "اكتب معايير القرار والحد الزمني قبل مشاهدة النتائج.",
        "وثق حدود الاختبار وتفسيرا بديلا وموعد المراجعة."
      ],
      "advice": [
        "تمرين تحريري: استخدم ورقة للافتراض والدليل الحالي والاختبار التالي والمسؤول وموعد القرار.",
        "تمرين تحريري: انقل أهم سؤال غير محسوم فقط إلى الجولة التالية."
      ]
    }
  },
  "What We Look for in Founders": {
    "fa": {
      "paragraphs": [
        "منبع پنج ویژگی را در بنیان‌گذاران برجسته می‌کند: پشتکار، انعطاف، تخیل، فاصله‌گرفتن از عرف‌های غیرضروری و رابطه محکم میان شرکا. تأکیدش این است که پیگیری هدف باید با تغییر مسیر سازگار باشد. ادامه این نوشته، تمرین مستقلی برای ارزیابی همکاری پیش از تأسیس شرکت است؛ مثال‌ها و روش اجرا پیشنهاد تحریری‌اند.",
        "فرض کنید دو نفر قصد دارند برای فروشگاه‌های کوچک ابزاری بسازند که سفارش‌های عقب‌افتاده را مشخص کند. یکی تجربه فروش دارد و دیگری توسعه‌دهنده است. به‌جای اینکه سازگاری را فقط از روی رزومه یا چند گفت‌وگوی خوشایند نتیجه بگیرند، یک همکاری آزمایشی ده‌روزه تعریف می‌کنند. خروجی را کوچک و قابل بررسی می‌گذارند: مشاهده روش فعلی دو فروشگاه و ساخت یک نمونه با داده ساختگی. در شروع، هر نفر زمان در دسترس، مسئولیت خود و محدودیت‌هایی را که ممکن است باعث تأخیر شود می‌نویسد. این قرارداد کاری کوتاه قرار نیست موفقیت شرکت آینده را پیش‌بینی کند؛ فقط فرصتی می‌سازد تا رفتار واقعی دو نفر در برابر تعهد مشترک دیده شود.",
        "در روزهای نخست، رفتار هنگام برخورد با مانع را ثبت کنید. اگر فروشگاه اول وقت مصاحبه نمی‌دهد، مسئول ارتباط چه می‌کند: زمان دیگری پیشنهاد می‌دهد، به فروشگاه دوم مراجعه می‌کند یا مسئله را بی‌خبر رها می‌کند؟ پاسخ درست همیشه تماس بیشتر نیست؛ ممکن است آن مشتری برای آزمون مناسب نباشد. یک یادداشت سه‌خطی کافی است: مانع چه بود، چه گزینه‌هایی داشتیم و چرا این اقدام را انتخاب کردیم؟ طرف مقابل باید بتواند منطق تصمیم را بفهمد، حتی اگر با آن موافق نباشد. همچنین ثبت کنید درخواست کمک چه زمانی مطرح شد؛ پنهان‌کردن گرفتاری تا روز تحویل، هزینه تصمیم را به شریک منتقل می‌کند.",
        "در میانه کار، یک مشاهده تازه را وارد تصمیم محصول کنید. مثلاً معلوم شود فروشگاه به‌جای فهرست سفارش‌های عقب‌افتاده، بیشتر به مشخص‌شدن مسئول پیگیری هر سفارش نیاز دارد. پیش از افزودن قابلیت، هر دو نفر توضیح دهند کدام بخش مشاهده شده و کدام بخش هنوز فرض است. سپس دو راه کوچک پیشنهاد دهند: اصلاح نمونه موجود یا اجرای دستی یک فهرست پیگیری. هزینه، زمان و شاهد مورد انتظار هر راه را کنار هم بگذارید. هدف این تمرین انتخاب عجیب‌ترین ایده نیست؛ می‌خواهید ببینید آیا می‌توانید یک راه جایگزین را بدون دفاع شخصی از کار قبلی بررسی کنید و درباره آزمون بعدی توافق مشخص داشته باشید.",
        "اختلاف را هم به بخشی قابل بررسی از همکاری تبدیل کنید. اگر یک نفر می‌خواهد سریع نمونه را نشان دهد و دیگری نگران خطاست، موضوع را به «سرعت در برابر وسواس» تقلیل ندهید. بنویسید خطای مورد بحث چیست، به چه کسی آسیب می‌زند و آیا با داده ساختگی یا محدودکردن نمایش قابل کنترل است. مرزهای این آزمایش را روشن نگه دارید: اطلاعات واقعی مشتری بدون اجازه وارد نمونه نمی‌شود و درباره قابلیت آماده‌نشده وعده قطعی داده نمی‌شود. برای تصمیم‌های برگشت‌پذیر یک مسئول و موعد بازبینی تعیین کنید؛ تصمیمی که تعهد تازه برای هر دو نفر ایجاد می‌کند باید تأیید مشترک داشته باشد. این قواعد پیشنهادی، موضوع اختلاف را از شخصیت افراد جدا می‌کنند.",
        "در پایان ده روز، هر نفر جداگانه سه چیز بنویسد: یک تعهد انجام‌شده، یک موقعیت دشوار و یک تغییری که برای ادامه همکاری لازم می‌بیند. سپس یادداشت‌ها را کنار خروجی واقعی بررسی کنید. حجم کد یا تعداد تماس‌ها به‌تنهایی معیار کافی نیست؛ روشن‌بودن اطلاع‌رسانی، تقسیم بار کار و امکان حل اختلاف نیز مهم است. نتیجه می‌تواند شروع یک آزمایش دوم با دامنه مشخص، اصلاح تقسیم مسئولیت یا پایان محترمانه همکاری باشد. از یک تجربه کوتاه برچسب شخصیتی نسازید؛ محدودیت زمان، تجربه و شرایط هر نفر را ثبت کنید. اگر ادامه می‌دهید، تنها یک تغییر عملی را برای دور بعد انتخاب کنید تا معلوم شود بازخورد واقعاً به رفتار تبدیل می‌شود یا فقط در جلسه پذیرفته شده است."
      ],
      "takeaways": [
        "پیش از تعهد بلندمدت، یک همکاری کوتاه با خروجی و زمان در دسترس مشخص تعریف کنید.",
        "برای هر مانع، گزینه‌ها، تصمیم و زمان درخواست کمک را ثبت کنید.",
        "داده مشاهده‌شده را از برداشت شخصی جدا کنید و تغییر محصول را به یک آزمون کوچک وصل کنید.",
        "برای دو راه‌حل جایگزین، هزینه و شاهد مورد انتظار را کنار هم بنویسید.",
        "اختلاف را با نام‌بردن از خطا و پیامد آن بررسی کنید، نه با برچسب‌زدن به شریک.",
        "مرز استفاده از داده مشتری و وعده‌های محصول را پیش از آزمایش تعیین کنید.",
        "در پایان، شواهد همکاری را مرور و فقط یک تغییر رفتاری برای دور بعد انتخاب کنید."
      ],
      "advice": [
        "تمرین تحریری: یک برگه مشترک با ستون‌های تعهد، مسئول، موعد، مانع و تصمیم بعدی بسازید.",
        "در بازبینی پایانی، هر نفر یک نمونه مشخص از بازخوردی بیاورد که باعث تغییر کارش شده است."
      ]
    },
    "en": {
      "paragraphs": [
        "The source highlights determination, flexibility, imagination, questioning unnecessary conventions, and strong founder relationships. Persistence needs room for changing direction. The following trial-collaboration exercise is independent editorial guidance; its fictional scenario and procedures are not the author’s case study.",
        "Imagine two prospective cofounders building an order-follow-up tool for small shops. Run a ten-day collaboration with a narrow output: observe two shops and make a prototype using invented data. Each person records available time, responsibilities, and likely constraints. When access to a shop falls through, note the obstacle, alternatives, chosen action, and when help was requested. More calls are not automatically better; the shop may be a poor fit for the trial. The point is to make decisions and missed commitments visible while there is still time to respond.",
        "Midway through, suppose observation suggests that assigning a follow-up owner matters more than listing overdue orders. Separate observations from assumptions. Compare adapting the prototype with running a manual follow-up list, including effort and expected evidence. When partners disagree about showing unfinished work, identify the particular error and its consequences. Consider whether synthetic data or a smaller demonstration addresses the concern. Agree on permission for customer data and avoid promises about unfinished capabilities. Give reversible decisions an owner and review date; require joint agreement for new shared commitments.",
        "At the end, each person writes down one completed commitment, one difficult moment, and one change needed for another trial. Compare these notes with the actual output, including communication and workload distribution. Decide whether to run another bounded trial, revise responsibilities, or stop working together. A short project cannot establish a permanent personality judgment; record situational constraints too. If collaboration continues, choose one observable adjustment and check it next time. This makes the review a test of how feedback changes work, rather than a conversation both people simply agree with."
      ],
      "takeaways": [
        "Define a short collaboration with explicit availability and an inspectable output.",
        "Record obstacles, alternatives, decisions, and requests for help.",
        "Compare two small tests using effort and expected evidence.",
        "Discuss specific consequences of disagreement and set decision ownership.",
        "Review communication as well as output, then test one behavioral adjustment."
      ],
      "advice": [
        "Editorial exercise: keep a shared commitment log with owner, deadline, obstacle, and next decision.",
        "At the final review, bring a concrete example of feedback that changed your work."
      ]
    },
    "ar": {
      "paragraphs": [
        "يبرز المصدر الإصرار والمرونة والخيال وتجاوز الأعراف غير الضرورية وقوة العلاقة بين المؤسسين. ويقرن متابعة الهدف بالقدرة على تغيير المسار. ما يلي تمرين تحريري مستقل لتقييم التعاون؛ المثال وخطوات التطبيق ليسا دراسة حالة من الكاتب.",
        "تخيل شريكين محتملين يريدان بناء أداة لمتابعة طلبات المتاجر الصغيرة. يحددان تجربة عمل لعشرة أيام، بمخرج محدود: ملاحظة طريقة العمل في متجرين وبناء نموذج ببيانات افتراضية. يكتب كل منهما الوقت المتاح والمسؤوليات والقيود المتوقعة. إذا تعذر لقاء المتجر الأول، يسجل مسؤول التواصل العائق والبدائل والقرار ووقت طلب المساعدة. تكرار الاتصال ليس دائما الحل المناسب؛ قد لا يصلح المتجر لهذه التجربة. الغرض هو إظهار القرارات والتعثر مبكرا حتى يستطيع الشريك الآخر المشاركة في المعالجة.",
        "لنفترض أن الملاحظة كشفت أهمية تحديد مسؤول متابعة الطلب أكثر من عرض قائمة المتأخرات. افصلا ما شوهد فعلا عما لا يزال افتراضا، ثم قارنا تعديل النموذج بتشغيل قائمة متابعة يدوية، مع الجهد والدليل المتوقع من كل خيار. وعند الاختلاف حول عرض عمل غير مكتمل، حددا الخطأ المقصود وأثره وإمكان تقليصه ببيانات افتراضية أو عرض أضيق. اتفقا على ضوابط استخدام بيانات العملاء وعلى تجنب الوعود بشأن قدرات غير جاهزة. عينا مسؤولا وموعد مراجعة للقرار القابل للتراجع، واشترطا اتفاقا مشتركا لأي التزام جديد يخصكما معا.",
        "في نهاية التجربة، يكتب كل طرف التزاما أنجزه وموقفا صعبا وتغييرا يراه ضروريا للاستمرار. قارنا الملاحظات بالمخرج الفعلي، مع مراجعة التواصل وتوزيع عبء العمل. يمكن أن تكون النتيجة تجربة ثانية محددة أو تعديل المسؤوليات أو إنهاء التعاون باحترام. لا تحولا تجربة قصيرة إلى حكم دائم على شخصية الآخر؛ سجلا أيضا ظروف الوقت والخبرة. إذا قررتما الاستمرار، اختارا تعديلا سلوكيا واحدا قابلا للملاحظة وراجعاه في الجولة التالية. بذلك يصبح النقاش وسيلة لفحص أثر الملاحظات على العمل، لا مجرد اتفاق لفظي في نهاية الاجتماع."
      ],
      "takeaways": [
        "حددا تجربة تعاون قصيرة بوقت متاح ومخرج قابل للمراجعة.",
        "سجلا العوائق والبدائل والقرارات وتوقيت طلب المساعدة.",
        "قارنا اختبارين صغيرين بحسب الجهد والدليل المتوقع.",
        "ناقشا آثار الخطأ المحدد وحددا صاحب القرار وموعد مراجعته.",
        "راجعا التواصل والمخرج معا، ثم اختبرا تعديلا سلوكيا واحدا."
      ],
      "advice": [
        "تمرين تحريري: أنشئا سجلا مشتركا للالتزام والمسؤول والموعد والعائق والقرار التالي.",
        "في المراجعة الختامية، قدما مثالا محددا على ملاحظة أدت إلى تغيير العمل."
      ]
    }
  },
  "How to Lose Time and Money": {
    "fa": {
      "paragraphs": [
        "ایده محوری منبع این است که ظاهر مسئولانه یک فعالیت می‌تواند اتلاف منابع را پنهان کند؛ مشغول‌بودن به کاری شبیه کار واقعی، لزوماً پیشرفت نیست. ادامه این نوشته یک تمرین مستقل برای تیم‌های کوچک است، نه روایت یا دستورالعمل نویسنده. فرض کنید یک تیم نرم‌افزاری هر هفته گزارش وضعیت می‌نویسد، جلسه هماهنگی برگزار می‌کند و به درخواست‌های داخلی پاسخ می‌دهد، اما تحویل قابلیت اصلی مرتب عقب می‌افتد. مسئله را با متهم‌کردن افراد به کم‌کاری شروع نکنید. ابتدا ببینید هر فعالیت قرار است کدام تصمیم، تعهد یا نیاز عملی را پوشش دهد و چه مدرکی از انجام آن باقی می‌ماند.",
        "برای یک هفته، فهرستی از کارهای تکراری تهیه کنید و کنار هر مورد سه چیز بنویسید: دریافت‌کننده، کاربرد مورد انتظار و نمونه خروجی اخیر. برای گزارش هفتگی، صرف نام مدیر کافی نیست؛ معلوم کنید مدیر با خواندن آن چه تصمیمی می‌گیرد. برای جلسه، تصمیم ثبت‌شده یا مانعی که برطرف شده را پیدا کنید. اگر پاسخ مشخصی ندارید، آن مورد را «نیازمند بررسی» بگذارید، نه «بی‌فایده». بعضی فعالیت‌ها ارزش خود را در جلوگیری از خطا نشان می‌دهند و نبود حادثه به‌تنهایی ثابت نمی‌کند که آن کار لازم نبوده است. هدف این فهرست، قابل بحث‌کردن کارهاست، نه رتبه‌بندی افراد بر اساس سرعت.",
        "در مثال فرضی ما، گزارش هفتگی شامل وضعیت همه پروژه‌هاست، اما مدیر عملیات فقط برای تأخیرهای دارای وابستگی بیرونی تصمیم می‌گیرد. یک آزمایش محدود طراحی کنید: در دو نوبت آینده، گزارش با فهرست موارد نیازمند تصمیم شروع شود و جزئیات دیگر در پیوست بماند. هر مورد باید پرسش، مسئول پاسخ و آخرین زمان مفید برای تصمیم را مشخص کند. پیش از آزمایش، با دریافت‌کننده توافق کنید که تصمیم به‌موقع و نیاز به توضیح تکمیلی را بررسی خواهید کرد. این شکل گزارش یک پیشنهاد تحریری برای همین مثال است؛ اگر نیاز تیم متفاوت باشد، قالب نیز باید تغییر کند.",
        "برای جلسه هماهنگی هم به‌جای حذف فوری، دامنه را روشن کنید. اگر هدف حل وابستگی بین دو نفر است، لازم نیست همه تیم در تمام بحث حاضر باشند. پیش از جلسه، موضوع تصمیم و اطلاعات موجود را بنویسید؛ در پایان، تصمیم، مسئول اقدام و موعد پیگیری را ثبت کنید. ممکن است یک گفت‌وگوی کوتاه از چندین رفت‌وبرگشت متنی جلوگیری کند، پس کوتاه‌ترشدن تقویم به‌تنهایی معیار موفقیت نیست. زمان آماده‌سازی، پرسش‌های پس از جلسه و دوباره‌کاری ناشی از ابهام را کنار مدت جلسه ببینید. فقط انتقال بار از تقویم یک نفر به پیام‌های بقیه، بهبود فرآیند محسوب نمی‌شود.",
        "کارهای نگهداری، پشتیبانی و کنترل کیفیت را از این بررسی حذف نکنید، اما معیار متناسب با نقش آن‌ها بگذارید. مثلاً برای بررسی نسخه پشتیبان، خروجی قابل بررسی می‌تواند نتیجه یک آزمون بازیابی باشد؛ برای پاسخ پشتیبانی، روشن‌شدن قدم بعدی مشتری اهمیت دارد. نگذارید الزام به خروجی نمایشی، کار پیشگیرانه را بی‌ارزش نشان دهد. در عین حال، فعالیتی که فقط با عبارت «همیشه همین‌طور انجام داده‌ایم» دفاع می‌شود، به مالک و دلیل روشن نیاز دارد. هر تغییر در روال ضروری را با مسئول آن هماهنگ کنید و امکان بازگشت داشته باشید. این بررسی قرار است ظرفیت تیم را آزاد کند، نه کنترل‌های لازم را بی‌صاحب بگذارد.",
        "در پایان آزمایش، یک صفحه تصمیم بنویسید: چه چیزی تغییر کرد، چه شواهدی جمع شد، چه هزینه‌ای به دیگران منتقل شد و کدام پرسش باز ماند؟ برای هر روال یکی از سه تصمیم را بگیرید: ادامه با همین شکل، اصلاح دوباره یا توقف با مسئول مشخص برای پیامدها. زمان آزادشده را هم به یک کار اولویت‌دار اختصاص دهید؛ در غیر این صورت ممکن است درخواست‌های تازه بی‌برنامه جای آن را بگیرند. مثلاً دو بازه مشخص برای رفع مانع تحویل قابلیت اصلی رزرو کنید و در بازبینی بعد ببینید آن مانع واقعاً کمتر شده است یا نه. معیار نهایی این تمرین، تصمیم و تحویل روشن‌تر است، نه صرفاً کمترشدن تعداد جلسه‌ها."
      ],
      "takeaways": [
        "برای هر کار تکراری، دریافت‌کننده، کاربرد و نمونه خروجی اخیر را مشخص کنید.",
        "ابهام در ارزش یک فعالیت را ثبت کنید؛ فوراً آن را بی‌فایده اعلام نکنید.",
        "گزارش را با پرسش‌های نیازمند تصمیم، مسئول پاسخ و موعد مفید شروع کنید.",
        "برای جلسه، تصمیم نهایی و مالک اقدام را ثبت کنید و هزینه پیگیری را نیز بسنجید.",
        "کار پیشگیرانه را با شاهد مناسب، مثل آزمون بازیابی، بررسی کنید.",
        "هر تغییر را در دامنه محدود آزمایش کنید و امکان بازگشت بگذارید.",
        "زمان آزادشده را به یک مانع مشخص در اولویت اصلی تیم اختصاص دهید."
      ],
      "advice": [
        "تمرین پیشنهادی تحریری: یک گزارش تکراری را انتخاب کنید و از دریافت‌کننده بخواهید آخرین تصمیمی را که با آن گرفته نشان دهد.",
        "برای بازبینی بعد، هم زمان صرف‌شده و هم دوباره‌کاری ناشی از تغییر را ثبت کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "The source warns that responsible-looking activity can conceal wasted resources: apparent work does not necessarily mean progress. The following is an independent team exercise, not the author’s case study. Imagine a software team whose weekly reports and coordination meetings continue while an important delivery slips. List recurring activities for one week. For each, identify a recipient, an intended use, and a recent output. Ask what decision a report enables or what dependency a meeting resolves. Where the answer is unclear, mark it for investigation. Do not equate uncertain value with useless work, or use the list to rank individual employees.",
        "In this invented example, an operations manager uses the weekly report mainly to resolve external dependencies. Test a revised format over two reporting cycles: put decisions needed first, with a question, an owner, and the latest useful response date; retain other details in an appendix. Agree beforehand to review timely decisions and requests for clarification. For coordination meetings, record the decision, action owner, and follow-up date. Count preparation, subsequent messages, and rework alongside meeting duration. A shorter meeting that transfers confusion to everyone’s inbox has not necessarily improved the workflow. These are editorial suggestions for this scenario, to be adjusted to the team’s actual needs.",
        "Include maintenance and prevention, using evidence appropriate to their purpose: a recovery exercise can make backup work reviewable, while a support response should clarify the customer’s next step. Do not require a visible new feature as proof that every activity matters. Coordinate changes with the responsible owner and keep a way to revert. Close the experiment with a one-page decision: observations, transferred effort, remaining uncertainty, and whether to retain, revise, or stop the new routine. Assign released capacity to a named delivery obstacle, then check whether that obstacle actually shrank. The aim is clearer decisions and delivery, not a smaller meeting count for its own sake."
      ],
      "takeaways": [
        "Identify the recipient, purpose, and recent output of each recurring activity.",
        "Test a decision-first report over a bounded period and review clarification costs.",
        "Count preparation and rework alongside meeting time.",
        "Evaluate preventive work with evidence suited to its purpose.",
        "Assign released capacity to a specific delivery obstacle and review the result."
      ],
      "advice": [
        "Editorial exercise: ask a report recipient to show the last decision the report supported.",
        "Keep a named owner and a reversal path for changes to essential routines."
      ]
    },
    "ar": {
      "paragraphs": [
        "تحذر الفكرة الأساسية للمصدر من أن المظهر المسؤول للنشاط قد يخفي هدر الموارد؛ فالانشغال بما يشبه العمل لا يثبت التقدم. ما يلي تمرين مستقل لفريق صغير، وليس حالة دراسية من الكاتب. تخيل فريق برمجيات تتأخر مهمته الأساسية رغم انتظام التقارير والاجتماعات. سجّل الأنشطة المتكررة لأسبوع، وحدد لكل نشاط المستفيد والاستخدام المقصود ومثالا حديثا على الناتج. ما القرار الذي يساعد التقرير على اتخاذه؟ وما العائق الذي يعالجه الاجتماع؟ إذا غابت الإجابة، ضع علامة للمراجعة دون إعلان أن النشاط بلا قيمة. الغرض هو فهم العمل، وليس ترتيب الموظفين حسب سرعتهم.",
        "في هذا المثال الافتراضي، يحتاج مدير العمليات إلى التقرير لحسم التبعيات الخارجية. جرّب خلال دورتين أن يبدأ التقرير بالقرارات المطلوبة، مع سؤال واضح ومسؤول عن الإجابة وآخر موعد مفيد لها، وأن تبقى التفاصيل الأخرى في ملحق. اتفق مسبقا على مراجعة توقيت القرار والحاجة إلى توضيحات إضافية. وفي اجتماع التنسيق، سجّل القرار وصاحب الإجراء وموعد المتابعة. احسب التحضير والرسائل اللاحقة وإعادة العمل إلى جانب مدة الاجتماع؛ فقد ينقل تقصير الاجتماع العبء إلى الآخرين بدلا من تخفيفه. هذه أدوات تحريرية مقترحة لهذا السيناريو، ويجب تعديلها بحسب حاجة الفريق الفعلية.",
        "أدخل أعمال الصيانة والوقاية في المراجعة بمعايير تناسبها؛ فقد يكون اختبار الاستعادة دليلا مناسبا على فاعلية النسخ الاحتياطي، بينما توضح إجابة الدعم الخطوة التالية للعميل. لا تجعل إضافة ميزة جديدة الدليل الوحيد على قيمة العمل. نسّق تغيير الإجراءات الضرورية مع المسؤول عنها واترك طريقا للرجوع. اختم التجربة بصفحة قرار تسجل الملاحظات والجهد المنقول للآخرين والأسئلة الباقية، ثم تحدد الاستمرار أو التعديل أو التوقف. خصص الوقت المتاح لعائق محدد أمام التسليم، وتحقق لاحقا من انخفاضه. نجاح التمرين يقاس بوضوح القرارات والتسليم، وليس بعدد اجتماعات أقل فقط."
      ],
      "takeaways": [
        "حدد المستفيد والاستخدام وناتجا حديثا لكل نشاط متكرر.",
        "اختبر تقريرا يبدأ بالقرارات المطلوبة ضمن فترة محددة.",
        "احسب التحضير وإعادة العمل مع وقت الاجتماع.",
        "راجع العمل الوقائي بأدلة تناسب هدفه.",
        "خصص الوقت المتاح لعائق محدد وتابع النتيجة."
      ],
      "advice": [
        "تمرين تحريري: اطلب من مستفيد التقرير توضيح آخر قرار اتخذه اعتمادا عليه.",
        "حدد مسؤولا وطريقة للرجوع قبل تعديل إجراء ضروري."
      ]
    }
  },
  "Why to Start a Startup in a Bad Economy": {
    "fa": {
      "paragraphs": [
        "استدلال محوری منبع این است که وضعیت اقتصاد به‌تنهایی معیار کافی برای شروع شرکت نیست و کیفیت تیم اهمیت زیادی دارد. ادامه این نوشته یک تمرین مستقل برای تصمیم‌گیری است، نه شرح تجربه نویسنده یا پیش‌بینی اقتصاد: فرض کنید دو نفر ابزاری برای برنامه‌ریزی سرویس دستگاه‌های کارگاهی ساخته‌اند. چند مدیر از خرابی ناگهانی دستگاه‌ها شکایت دارند، اما هیچ‌کس هنوز درباره خرید تصمیم نگرفته است. پرسش مفید برای این تیم این است که پیش از تعهد به ساخت نسخه کامل، کدام مجهول را باید روشن کند. پاسخ را نمی‌توان فقط از خبرهای اقتصاد یا اشتیاق مدیران به یک نمایش محصول به دست آورد.",
        "سه پرسش را در مصاحبه‌ها از هم جدا کنید: مشکل چقدر تکرار می‌شود، حل آن چه ارزشی دارد و چه کسی اختیار پرداخت دارد؟ ممکن است مسئول تعمیرات با اشتیاق پایلوت را بپذیرد، ولی مدیر خرید فقط در دوره مشخصی اجازه عقد قرارداد داشته باشد. از مشتری بخواهید آخرین خرابی، اقدام انجام‌شده و مسیر تأیید هزینه تعمیر را توضیح دهد. اگر ارقام دقیق در دسترس نیست، ندانستن آن‌ها را ثبت کنید؛ برآورد شفاهی را به عدد قطعی در ارائه فروش تبدیل نکنید. خروجی گفت‌وگو باید نقشه‌ای از مسئله و تصمیم خرید باشد، نه فهرستی از کسانی که گفته‌اند ایده جالب است.",
        "در این سناریو، یک پایلوت محدود می‌تواند فقط برنامه سرویس یک دستگاه را برای مدت توافق‌شده پوشش دهد. قبل از شروع، با مسئول کارگاه مشخص کنید چه داده‌ای ثبت می‌شود، چه کسی برنامه را به‌روز می‌کند و موفقیت چگونه بررسی خواهد شد. برای مثال، ثبت به‌موقع کارهای سرویس در این بازه قابل مشاهده است؛ کاهش خرابی‌های نادر شاید در چنین مدت کوتاهی قابل سنجش نباشد. بنابراین درباره چیزی قول بدهید که امکان مشاهده‌اش وجود دارد. مسئولیت فنی تعمیرات همچنان باید روشن بماند و ابزار آزمایشی جای دستورالعمل ایمنی یا نظر متخصص نگهداری را نگیرد. این مرزبندی جزئی از طراحی همین تمرین است.",
        "برای ارزیابی نتیجه، یک برگه ساده با چهار ستون بسازید: وضعیت قبل، وضعیت پایلوت، هزینه اجرای تغییر و پرسش باقی‌مانده. اگر سرپرست برای واردکردن داده‌ها هر روز وقت بیشتری می‌گذارد، آن زمان باید کنار منافع احتمالی دیده شود. اگر تیم محصول پشت صحنه یادآوری‌ها را دستی ارسال می‌کند، این کار را نیز ثبت کنید. تعداد سرویس‌های انجام‌شده بدون توجه به تعداد سرویس‌های لازم معنی کاملی ندارد؛ مخرج مقایسه را مشخص نگه دارید. نتیجه مطلوب این مرحله، ادعای بزرگ درباره صرفه‌جویی نیست؛ داشتن گزارشی است که مشتری بتواند با اتکا به آن درباره قدم بعدی گفت‌وگو کند.",
        "از همان ابتدا جلسه پایان پایلوت را با فردی تنظیم کنید که اختیار تصمیم دارد. در آن جلسه استفاده واقعی، بار اجرایی و مسیر خرید را جدا بررسی کنید. سه نتیجه ممکن را از پیش تعریف کنید: پیشنهاد قرارداد با دامنه روشن، تمدید محدود برای پاسخ به یک پرسش مشخص، یا پایان آزمایش. اگر محصول استفاده شده اما خرید تا فصل بعد ممکن نیست، آن فرصت را با تاریخ پیگیری ثبت کنید؛ آن را قرارداد قطعی یا شکست محصول حساب نکنید. اگر هیچ‌کس حاضر نیست مسئول ادامه کار شود، افزودن قابلیت تازه لزوماً مشکل را حل نمی‌کند. ابتدا معلوم کنید مانع مربوط به ارزش، اجرا یا اختیار خرید است.",
        "در پایان هفته، بنیان‌گذاران یک یادداشت تصمیم مشترک بنویسند: چه چیزی دیده شد، کدام فرض رد شد و اقدام بعدی به چه شاهدی وابسته است؟ برای مثال، تصمیم ادامه توسعه می‌تواند به تکمیل داده‌های پایلوت و حضور صاحب اختیار خرید در جلسه بعد وابسته باشد؛ این شرط باید پیش از نتیجه‌گیری نوشته شود. اختلاف اعضای تیم را نیز دقیق ثبت کنید: آیا درباره داده اختلاف دارند یا درباره حد قابل قبول نتیجه؟ این تفکیک کمک می‌کند جلسه بعد به تکرار نظرها تبدیل نشود. شروع کوچک زمانی ارزش دارد که هر مرحله، تصمیم بعدی را روشن‌تر کند و تعهد تازه‌ای بدون شاهد به برنامه اضافه نشود."
      ],
      "takeaways": [
        "شدت مسئله، ارزش راه‌حل و اختیار خرید را در سه پرسش جدا بررسی کنید.",
        "آخرین رخداد واقعی و مسیر تأیید هزینه را ثبت کنید؛ تعریف از ایده را تعهد خرید ندانید.",
        "پایلوت را به یک دامنه مشخص محدود کنید و معیار قابل مشاهده را پیش از شروع توافق کنید.",
        "بار ورود داده و کمک دستی تیم را در ارزیابی نتیجه حساب کنید.",
        "برای مقایسه، تعداد کل موارد واجد شرایط را کنار تعداد موفقیت‌ها بنویسید.",
        "جلسه پایان پایلوت را با صاحب اختیار تصمیم تنظیم کنید و سه گزینه ادامه، تمدید محدود یا توقف داشته باشید.",
        "در یادداشت تصمیم، شواهد لازم برای تعهد بعدی و موعد پیگیری را مشخص کنید."
      ],
      "advice": [
        "پیشنهاد منبع: انتخاب هم‌بنیان‌گذار را جدی بگیرید."
      ]
    },
    "en": {
      "paragraphs": [
        "The source argues that economic conditions alone are an inadequate reason to start or postpone a company, emphasizing the founding team. What follows is an independent decision exercise, not the author’s case study or an economic forecast. Imagine two founders building maintenance scheduling software for workshops. Several managers describe unexpected equipment failures, but none has committed to purchasing. Before building a complete product, the team needs to identify the uncertainty that determines its next commitment. A compelling demo and an enthusiastic conversation have not yet established how a purchase would happen.",
        "Separate three questions: how often does the problem occur, what would solving it be worth, and who can authorize payment? Ask a maintenance lead to describe the latest incident and the actual approval path for repair spending. Mark missing numbers as unknown rather than treating estimates as measured savings. For this exercise, scope a pilot to one machine and an agreed period. Specify who enters information and what behavior can be observed. Timely completion of scheduled tasks might be measurable; a reduction in rare breakdowns may require a longer observation period. Keep technical maintenance responsibility and safety procedures explicit throughout the trial.",
        "Use four columns to review the pilot: the previous workflow, the trial workflow, implementation effort, and unanswered questions. Include the supervisor’s data-entry time and any reminders sent manually by the product team. Report completed service tasks alongside the number actually required, so the comparison has a clear denominator. Schedule the closing discussion with the person who can authorize a next step. Distinguish useful adoption from purchasing readiness: a workshop that uses the tool but cannot buy until its next budget cycle is a dated follow-up opportunity, not a signed contract.",
        "Agree on three possible pilot outcomes: a proposal with defined scope, a bounded extension to answer a specific question, or closure. If nobody will own the next step, investigate whether the obstacle is value, implementation, or purchasing authority before adding features. End the founders’ weekly review with a shared decision note: observations, rejected assumptions, and the evidence required for the next commitment. Record whether disagreements concern the evidence or the acceptance threshold. These are editorial tools for the workshop scenario; their purpose is to make each additional commitment depend on something the team has actually learned."
      ],
      "takeaways": [
        "Investigate problem frequency, solution value, and purchasing authority separately.",
        "Define a bounded pilot and an observable success criterion before starting.",
        "Include data-entry effort and manual assistance in the evaluation.",
        "Report completed tasks alongside the total number required.",
        "Close the pilot with an authorized decision maker and explicit next-step options.",
        "Write down the evidence required for the next commitment and a follow-up date."
      ],
      "advice": [
        "Source suggestion: give cofounder selection serious attention."
      ]
    },
    "ar": {
      "paragraphs": [
        "يرى المصدر أن حالة الاقتصاد وحدها لا تكفي للحكم على توقيت تأسيس شركة، ويؤكد أهمية فريق المؤسسين. ما يلي تمرين مستقل لاتخاذ القرار، وليس دراسة حالة من الكاتب أو توقعا اقتصاديا. تخيل مؤسسين يبنيان أداة لتنظيم صيانة آلات الورش. يشكو مديرون من الأعطال المفاجئة، لكن أحدا لم يلتزم بالشراء بعد. قبل تطوير منتج كامل، يحتاج الفريق إلى تحديد المجهول الذي يتوقف عليه التزامه التالي. الإعجاب بعرض المنتج لا يوضح كيف سيتخذ العميل قرار الشراء، ولا يكشف من يملك صلاحية اتخاذه.",
        "افصل بين ثلاثة أسئلة: كم تتكرر المشكلة، وما قيمة حلها، ومن يستطيع الموافقة على الدفع؟ اطلب من مسؤول الصيانة وصف آخر عطل ومسار الموافقة الفعلي على نفقات إصلاحه. سجل الأرقام المفقودة بوصفها مجهولة، ولا تحول تقديرا شفهيا إلى وفر مؤكد. في هذا التمرين، يمكن حصر التجربة في آلة واحدة ولمدة متفق عليها. حدد من يدخل البيانات وما السلوك الذي يمكن رصده. قد يمكن قياس إنجاز أعمال الصيانة المجدولة في موعدها، بينما يحتاج قياس انخفاض الأعطال النادرة إلى وقت أطول. أبق المسؤولية الفنية وإجراءات السلامة واضحة أثناء التجربة.",
        "راجع التجربة بأربعة أعمدة: طريقة العمل السابقة، وطريقة العمل أثناء الاختبار، وجهد التنفيذ، والأسئلة المتبقية. احسب وقت المشرف في إدخال البيانات والتذكيرات التي يرسلها فريق المنتج يدويا. اذكر عدد أعمال الصيانة المطلوبة إلى جانب عدد الأعمال المنجزة حتى تكون المقارنة مفهومة. رتب اجتماع النهاية مع صاحب صلاحية القرار. إذا استخدمت الورشة الأداة لكنها لا تستطيع الشراء قبل دورة الميزانية المقبلة، فسجلها فرصة متابعة بتاريخ محدد؛ لا تعاملها كعقد موقع أو كدليل كاف على فشل المنتج.",
        "اتفق مسبقا على ثلاث نتائج محتملة: عرض تعاقد بنطاق واضح، أو تمديد محدود للإجابة عن سؤال معين، أو إنهاء التجربة. إذا لم يقبل أحد مسؤولية الخطوة التالية، تحقق مما إذا كانت العقبة في القيمة أو التنفيذ أو صلاحية الشراء قبل إضافة مزايا. اختم مراجعة المؤسسين الأسبوعية بمذكرة مشتركة تسجل الملاحظات والافتراضات المرفوضة والشاهد المطلوب قبل الالتزام التالي. وعند الاختلاف، حدد هل الخلاف حول البيانات أم حول معيار قبول النتيجة. هذه أدوات تحريرية لسيناريو الورشة، وغايتها ربط كل التزام جديد بتعلم يمكن للفريق وصفه والتحقق منه."
      ],
      "takeaways": [
        "افحص تكرار المشكلة وقيمة الحل وصلاحية الشراء كلّا على حدة.",
        "حدد نطاق التجربة ومعيار نجاح قابل للرصد قبل البدء.",
        "احسب جهد إدخال البيانات والمساعدة اليدوية ضمن التقييم.",
        "قارن الأعمال المنجزة بإجمالي الأعمال المطلوبة.",
        "اختم التجربة مع صاحب صلاحية القرار وخيارات واضحة للخطوة التالية.",
        "سجل الدليل المطلوب قبل الالتزام التالي وموعد المتابعة."
      ],
      "advice": [
        "اقتراح المصدر: أعط اختيار الشريك المؤسس اهتماما جادا."
      ]
    }
  },
  "The Airbnbs": {
    "fa": {
      "paragraphs": [
        "در روایت منبع، بنیان‌گذاران Airbnb پیشنهادها را سریع به عمل تبدیل می‌کردند و تماس مستقیم با میزبان‌ها به یادگیری آن‌ها کمک می‌کرد. ادامه این نوشته یک تمرین مستقل است، نه بازگویی جزئیات آن شرکت: فرض کنید نرم‌افزاری برای ثبت سفارش یک کارگاه خیاطی ساخته‌اید، اما کارکنان هنوز اندازه‌ها و زمان تحویل را روی کاغذ می‌نویسند. مدیر کارگاه از محصول تعریف می‌کند و تیم تصور می‌کند فقط آموزش بیشتری لازم است. پیش از ساخت دوره آموزشی، باید ببینید در یک سفارش واقعی چه اتفاقی می‌افتد. هدف بازدید، پیدا کردن تصمیم بعدی محصول است؛ رضایت میزبان جلسه به‌تنهایی پاسخ این پرسش نیست.",
        "دامنه مشاهده را پیش از جلسه محدود کنید. از یکی از کارکنان بخواهید مسیر آخرین سفارش را از دریافت درخواست تا ثبت موعد تحویل نشان دهد. اگر مشتری حضور دارد، با اجازه افراد درگیر مشاهده کنید و اطلاعات شخصی غیرضروری را ثبت نکنید. هر جا کاربر بین دفتر کاغذی، پیام‌رسان و نرم‌افزار جابه‌جا می‌شود، بپرسید چه اطلاعاتی کم بوده است. توضیح محصول را به پایان مشاهده موکول کنید؛ راهنمایی لحظه‌ای ممکن است همان مشکلی را بپوشاند که برای دیدنش آمده‌اید. خروجی جلسه باید چند رخداد مشخص باشد، مثل دوباره‌نویسی اندازه‌ها یا تماس برای تأیید تاریخی که در سامانه روشن نیست.",
        "یادداشت‌ها را در سه ستون بنویسید: آنچه رخ داد، برداشت تیم و پرسشی که هنوز پاسخ ندارد. مثلاً کاربر تاریخ را روی کاغذ نوشته است؛ این یک مشاهده است. اینکه تقویم نرم‌افزار نامفهوم است، هنوز یک فرضیه است. شاید کارگاه تاریخ تحویل را پس از تأیید مسئول برش نهایی می‌کند و سامانه فقط یک تاریخ قطعی می‌پذیرد. برای تشخیص این دو، همان مرحله را در سفارش دیگری دنبال کنید و از مسئول بعدی فرایند هم توضیح بخواهید. با این تفکیک، یک شکایت مبهم درباره «سخت بودن برنامه» به پرسشی قابل بررسی تبدیل می‌شود و تیم زودتر از شواهد به راه‌حل متعهد نمی‌شود.",
        "یک مداخله کوچک انتخاب کنید که مستقیماً یکی از فرضیه‌ها را بررسی کند. در این مثال می‌توان برای چند سفارش آزمایشی، موعد را با دو وضعیت «پیشنهادی» و «تأییدشده» نمایش داد؛ این پیشنهاد مربوط به سناریوی ماست. قبل از شروع بنویسید چه رفتاری انتظار دارید تغییر کند: آیا کارکنان بدون پرسش دوباره می‌فهمند کدام تاریخ را به مشتری اعلام کنند؟ تعداد اصلاح موعد، تماس‌های توضیحی و سفارش‌های دارای اطلاعات ناقص را ثبت کنید. اگر هم‌زمان آموزش، طراحی فرم و شیوه تخصیص کار را تغییر دهید، تشخیص علت نتیجه دشوار می‌شود. برای هر مشاهده، شرایط اجرای آن را هم نگه دارید.",
        "کمک دستی تیم محصول را جداگانه حساب کنید. اگر بنیان‌گذار هر روز موعدها را با مسئول کارگاه تطبیق می‌دهد، کاهش خطا ممکن است از حضور او آمده باشد. برای هر سفارش بنویسید چه کسی مداخله کرد، چند دقیقه وقت گذاشت و کدام تصمیم را به‌جای کاربر گرفت. سپس در چند مورد مشابه، با امکان کمک در صورت نیاز، اجازه دهید کارکنان کار را خودشان انجام دهند. مقایسه این دو وضعیت کمک می‌کند معلوم شود محصول چه چیزی را حل کرده و چه کاری هنوز خدمت دستی است. این اطلاعات برای تصمیم درباره توسعه محصول، قیمت‌گذاری یا ظرفیت پشتیبانی لازم است؛ حذف آن‌ها تصویر نادرستی از پیشرفت می‌سازد.",
        "جلسه جمع‌بندی را با یک تصمیم مشخص تمام کنید: تغییر را حفظ کنیم، فرضیه را اصلاح کنیم یا آزمایش را متوقف کنیم؟ تعداد سفارش‌های دیده‌شده، موارد ناموفق و هزینه کمک دستی را کنار نتیجه بنویسید. اگر فقط یک کارگاه در آزمایش بوده، نتیجه را به همان محیط محدود کنید و برای محیط متفاوت، مشاهده تازه برنامه‌ریزی کنید. مسئول اقدام بعدی و موعد بازبینی را تعیین کنید و نتیجه را به کارکنانی که وقت گذاشته‌اند برگردانید. این کار نشان می‌دهد کدام بازخورد به تغییر منجر شده و کدام پرسش هنوز باز است. جلسه مشتری زمانی به کار ساخت شرکت می‌آید که پس از آن، تصمیمی با شواهد روشن‌تر گرفته شود."
      ],
      "takeaways": [
        "در بازدید مشتری، یک مسیر واقعی و محدود را از ابتدا تا انتها مشاهده کنید.",
        "رخداد مشاهده‌شده، برداشت تیم و پرسش باز را جدا ثبت کنید.",
        "پیش از تغییر محصول، توضیح جایگزین برای رفتار کاربر را بررسی کنید.",
        "برای آزمایش، رفتار مورد انتظار و شیوه ثبت خطاها را از قبل مشخص کنید.",
        "زمان و نوع کمک دستی تیم را از نتیجه خود محصول جدا گزارش دهید.",
        "نتیجه را همراه با تعداد موارد، شرایط اجرا، مسئول اقدام بعدی و موعد بازبینی ثبت کنید."
      ],
      "advice": [
        "هنگام شنیدن پیشنهاد یادداشت بردارید و نتیجه پیگیری را در گفت‌وگوی بعدی روشن کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "In the source account, Airbnb’s founders acted quickly on suggestions and learned through direct contact with hosts. The following exercise is independent editorial guidance, not a reconstruction of that company. Imagine building order software for a tailoring workshop whose staff still record measurements and delivery dates on paper. The manager praises the software, so your team proposes more training. Before producing a course, observe one real order from intake to the delivery commitment. Ask permission, avoid collecting unnecessary personal information, and save the product demonstration until after observation. Helping at every step may conceal the difficulty you came to understand.",
        "Keep three columns: observed event, team interpretation, and unanswered question. A worker writing a date on paper is an event. An unusable calendar is one possible explanation. Another is that the cutting supervisor must approve the date, while the software accepts only a final commitment. Follow another order and ask the next person in the workflow what they need. Choose a small intervention that tests one explanation. In this invented scenario, showing a date as proposed or confirmed could be useful. Define the expected behavior first: can staff identify the date they may promise without asking again?",
        "Record date corrections, clarification calls, and incomplete orders during the trial. Avoid changing the form, training, and work allocation together if the aim is to understand one mechanism. Record the circumstances of each case as well. Track founder assistance separately: minutes spent, decisions made for the worker, and information checked manually. Then observe comparable cases handled by staff, with help available if needed. If improvement depends on a founder checking every date, the trial has revealed a service requirement. That matters for support capacity and pricing, even if the apparent error rate looks encouraging.",
        "End the review with a decision to retain the change, revise the explanation, or stop the trial. Include the number of orders observed, unsuccessful cases, and assistance required. Evidence from one workshop supports a conclusion about that setting; testing a different setting requires another observation plan. Assign the next action and review date, then report back to the participating staff. Explain which observation changed the product and which question remains unresolved. This closes the practical loop between a customer conversation and a product decision without treating praise or a single successful demonstration as sufficient evidence."
      ],
      "takeaways": [
        "Observe one complete customer task before proposing more training.",
        "Separate observed events, interpretations, and unanswered questions.",
        "Specify the expected behavior before testing one product change.",
        "Report manual assistance alongside results and sample size.",
        "Finish with a decision, an owner, a review date, and feedback to participants."
      ],
      "advice": [
        "Take notes on suggestions and explain the follow-up at the next conversation."
      ]
    },
    "ar": {
      "paragraphs": [
        "في رواية المصدر، حوّل مؤسسو Airbnb الاقتراحات بسرعة إلى عمل وتعلموا من التواصل المباشر مع المضيفين. التمرين التالي دليل تحريري مستقل، وليس إعادة سرد لتفاصيل الشركة. تخيل أنك تبني برنامجا لطلبات ورشة خياطة، بينما يواصل الموظفون كتابة المقاسات ومواعيد التسليم على الورق. يثني المدير على البرنامج فيقترح فريقك مزيدا من التدريب. قبل إعداد دورة، راقب طلبا حقيقيا من استقباله حتى تحديد موعده. احصل على موافقة المشاركين وتجنب تسجيل بيانات شخصية غير ضرورية، وأجل شرح المنتج إلى ما بعد الملاحظة. قد تخفي المساعدة المستمرة الصعوبة التي جئت لفهمها.",
        "استخدم ثلاثة أعمدة للملاحظات: الحدث المشاهد، وتفسير الفريق، والسؤال المفتوح. كتابة الموظف موعدا على الورق واقعة؛ أما صعوبة التقويم فهي تفسير محتمل. قد يكون السبب أن مسؤول القص يجب أن يعتمد الموعد أولا، بينما لا يقبل البرنامج إلا تاريخا نهائيا. تابع طلبا آخر واسأل الشخص التالي في سير العمل عما يحتاجه. اختر تغييرا صغيرا يختبر تفسيرا واحدا. في هذا السيناريو الافتراضي يمكن إظهار الموعد بحالة مقترحة أو مؤكدة. حدد السلوك المتوقع قبل التجربة: هل يستطيع الموظف معرفة الموعد الذي يجوز إبلاغ العميل به دون سؤال إضافي؟",
        "سجل تصحيحات المواعيد ومكالمات الاستيضاح والطلبات الناقصة أثناء التجربة، مع ظروف كل حالة. إذا غيرت النموذج والتدريب وتوزيع العمل معا، سيصعب تفسير النتيجة. احسب تدخل الفريق يدويا في سجل منفصل: الوقت المستغرق والقرار الذي اتخذه بدلا من الموظف والمعلومة التي تحقق منها. ثم راقب حالات مشابهة ينفذها الموظفون بأنفسهم مع إتاحة المساعدة عند الحاجة. إذا كان تحسن النتائج يعتمد على مراجعة المؤسس لكل موعد، فقد كشفت التجربة عن خدمة يدوية لازمة. يؤثر ذلك في قدرة الدعم والتسعير، حتى لو بدا معدل الأخطاء منخفضا.",
        "اختم المراجعة بقرار واضح: الإبقاء على التغيير أو تعديل التفسير أو إيقاف التجربة. أرفق عدد الطلبات والحالات غير الناجحة وحجم المساعدة المطلوبة. نتائج ورشة واحدة تخص تلك البيئة؛ أما الانتقال إلى بيئة مختلفة فيحتاج إلى خطة ملاحظة جديدة. حدد مسؤول الخطوة التالية وموعد مراجعتها، وأبلغ الموظفين المشاركين بالنتيجة. وضح أي ملاحظة أدت إلى تعديل المنتج وأي سؤال ما زال مفتوحا. بذلك ترتبط محادثة العميل بقرار عملي، دون اعتبار الثناء أو نجاح عرض واحد دليلا كافيا على حل المشكلة."
      ],
      "takeaways": [
        "راقب مهمة عميل كاملة قبل اقتراح تدريب إضافي.",
        "افصل الوقائع المشاهدة عن التفسيرات والأسئلة المفتوحة.",
        "حدد السلوك المتوقع قبل اختبار تغيير واحد في المنتج.",
        "اذكر حجم المساعدة اليدوية وعدد الحالات إلى جانب النتائج.",
        "اختم بقرار ومسؤول وموعد مراجعة وإبلاغ المشاركين بالنتيجة."
      ],
      "advice": [
        "دوّن الاقتراحات ووضح نتيجة متابعتها في المحادثة التالية."
      ]
    }
  },
  "The Other Half of \"Artists Ship\"": {
    "fa": {
      "paragraphs": [
        "کنترل سازمانی هزینه دارد؛ محدودکردن امکان عرضه محصول می‌تواند سازندگان توانمند را از شرکت دور کند. این برداشت کوتاه از مقاله، مبنای راهنمای مستقل زیر است. فرض کنید تیمی نرم‌افزار هماهنگی ارسال سفارش می‌سازد و اصلاح یک پیام مبهم در صفحه پیگیری، چند روز در صف تأیید می‌ماند. در همین مدت پشتیبانی هر روز همان سؤال را پاسخ می‌دهد. سناریو و روش پیشنهادی این راهنما مثال‌های منبع نیستند؛ برای بررسی یک مسئله مشخص طراحی شده‌اند: چگونه بفهمیم انتظار در صف انتشار چه علتی دارد و کدام بخش فرایند را می‌توان با مسئولیت روشن تغییر داد؟",
        "ابتدا مسیر سه تغییر اخیر را روی یک برگه ثبت کنید. برای هرکدام، زمان آماده‌شدن، زمان درخواست بازبینی، زمان دریافت پاسخ و زمان رسیدن به کاربر را بنویسید. این زمان‌ها را از سابقه واقعی کار استخراج کنید؛ تخمین کلی «معمولاً دو روز» ممکن است انتظار طولانی یک مورد را پنهان کند. کنار هر فاصله مشخص کنید کار فعال انجام شده یا درخواست منتظر مانده است. در مثال پیام پیگیری، شاید بازبینی فقط ده دقیقه طول کشیده، اما کسی مسئول پاسخ‌دادن در روز غیبت مدیر نبوده است. این مشاهده مسئله‌ای متفاوت از کندبودن برنامه‌نویسی را نشان می‌دهد و به تصمیم متفاوتی نیاز دارد.",
        "سپس برای همان تغییر، یک برگه تصمیم کوتاه بسازید: کاربر چه چیزی خواهد دید، چه چیزی ممکن است اشتباه شود، اثر اشتباه تا کجا می‌رسد و بازگشت چگونه انجام می‌شود؟ اصلاح متن راهنمای پیگیری را با تغییر منطق محاسبه هزینه ارسال در یک گروه نگذارید. در اولی شاید بازگرداندن نسخه قبلی کافی باشد؛ در دومی ممکن است سفارش‌هایی با مبلغ نادرست ایجاد شوند که بازگشت کد آن‌ها را اصلاح نمی‌کند. دامنه اثر را بر اساس رفتار واقعی محصول بنویسید. برچسب «تغییر کوچک» بدون این توضیح، برای تعیین سطح بازبینی کافی نیست و اختلاف اعضای تیم را حل نمی‌کند.",
        "برای تصمیم یک مسئول مشخص و یک جانشین تعیین کنید. درخواست بازبینی باید پرسش روشنی داشته باشد؛ مثلاً «آیا این عبارت برای سفارش چندبسته‌ای هم درست است؟» از بازبین نخواهید صرفاً روی یک تغییر علامت تأیید بزند. در برگه بنویسید پاسخ مورد انتظار چیست و اگر پاسخ در زمان توافق‌شده نرسید، درخواست به چه کسی ارجاع می‌شود. سکوت را تأیید حساب نکنید. اگر دو نفر درباره دو موضوع مستقل نظر می‌دهند، پرسش هرکدام را جدا کنید تا درخواست بین واحدها گردش مبهم نداشته باشد. این نظم کوتاه کمک می‌کند مسئول انتشار بداند چه زمانی اطلاعات کافی برای تصمیم دارد.",
        "حالا یک آزمایش محدود اجرا کنید: برای یک هفته، فقط تغییر متن راهنمای پیگیری از مسیر تازه عبور کند. این مدت انتخاب سناریوست، نه معیار عمومی. پیش از انتشار، حالت‌های مرتبط مثل سفارش لغوشده و سفارش چندبسته‌ای را بررسی کنید؛ نسخه قبلی و مسئول بازگردانی هم مشخص باشند. تغییرهایی که مبلغ سفارش یا دسترسی به اطلاعات را عوض می‌کنند، وارد این آزمایش نشوند. زمان انتظار، تعداد رفت‌وبرگشت‌های بازبینی و نیاز به اصلاح پس از انتشار را برای هر مورد ثبت کنید. اگر تعداد تغییرها کم بود، نتیجه را با همان تعداد گزارش دهید؛ از یک انتشار موفق، حکم کلی درباره همه فرایندهای شرکت نسازید.",
        "در پایان هفته، تیم باید درباره همان مسیر تصمیم بگیرد: ادامه، اصلاح یا بازگشت به روش قبلی. اگر انتظار کم شده اما سؤال‌های پشتیبانی بیشتر شده‌اند، نمونه پیام‌های مبهم را بررسی کنید و دامنه راهنما را اصلاح کنید. اگر تأخیر همچنان در پیدا کردن بازبین است، حذف یک فرم احتمالاً مسئله را حل نمی‌کند؛ باید پوشش مسئولیت بازبینی تغییر کند. نتیجه جلسه را در چند خط ثبت کنید: چه چیزی مشاهده شد، کدام قاعده تغییر می‌کند، مسئول آن کیست و چه زمانی دوباره بررسی می‌شود. یک مسیر انتشار مفید باید از تجربه‌های ثبت‌شده بهتر شود؛ تعداد امضاها به‌تنهایی چیزی درباره کیفیت تصمیم نمی‌گوید."
      ],
      "takeaways": [
        "زمان آماده‌شدن، درخواست بازبینی، پاسخ و انتشار سه تغییر اخیر را جدا ثبت کنید.",
        "برای هر تغییر، دامنه اثر و روش بازگشت را پیش از تعیین مسیر تأیید روشن کنید.",
        "مسئول تصمیم، جانشین و مسیر ارجاع در صورت تأخیر را مشخص کنید.",
        "از هر بازبین پاسخ به یک پرسش مشخص بخواهید؛ سکوت را تأیید نگیرید.",
        "مسیر تازه را ابتدا برای یک نوع تغییر محدود آزمایش کنید و تعداد موارد را گزارش دهید.",
        "در موعد بازبینی، بر اساس انتظار، رفت‌وبرگشت‌ها و اصلاحات بعدی درباره ادامه مسیر تصمیم بگیرید."
      ],
      "advice": [
        "هنگام پیشنهاد یک کنترل تازه، فایده و هزینه آن را کنار هم توضیح دهید."
      ]
    },
    "en": {
      "paragraphs": [
        "Organizational checks have costs; restricting the ability to ship can drive capable builders away. That brief adaptation introduces the independent guide below. Imagine a delivery coordination team whose correction to a confusing tracking message waits days for approval while support answers the same question repeatedly. This scenario and method are original proposals, not examples from the source. Start by recording when three recent changes became ready, entered review, received a response, and reached users. Separate active work from waiting. A ten-minute review delayed by an absent manager calls for a different intervention from slow implementation.",
        "For the tracking-message change, write a short decision sheet: what users will see, what might go wrong, how far the effect could spread, and how to undo it. Do not group a wording correction with a change to delivery-price calculations simply because both involve few lines. Reverting code may restore a message, while incorrectly priced orders may require additional repair. Assign a decision owner and a backup. Give each reviewer a specific question, such as whether the wording remains accurate for a shipment containing several packages. Set a response window and an escalation route; silence should not count as approval.",
        "Test the revised path for one week using only tracking-message edits. The duration is an assumption for this exercise, not a benchmark. Check relevant order states before release, identify who can restore the previous version, and exclude changes to prices or data access. Record waiting time, review exchanges, and corrections after release for every case. At the review, report the sample size and decide whether to continue, revise, or revert the process. If delays still come from unavailable reviewers, removing a form will not provide coverage. Write down the observation, the rule being changed, its owner, and the next review date."
      ],
      "takeaways": [
        "Separate active work from waiting using timestamps from recent changes.",
        "Define the impact and recovery steps before choosing a review path.",
        "Assign an owner, backup, concrete review question, and escalation route.",
        "Pilot one change type and report sample size alongside outcomes.",
        "Use the review to decide which rule changes and who owns the follow-up."
      ],
      "advice": [
        "Explain both the benefit and the cost when proposing a new check."
      ]
    },
    "ar": {
      "paragraphs": [
        "للضوابط التنظيمية تكلفة؛ وتقييد القدرة على إطلاق المنتج قد يدفع المطورين الأكفاء إلى المغادرة. هذه المعالجة الموجزة تمهد للدليل المستقل التالي. تخيل فريقا يبني أداة لتنسيق توصيل الطلبات، بينما ينتظر تصحيح عبارة مربكة في صفحة التتبع أياما للحصول على الموافقة. خلال ذلك يجيب الدعم عن السؤال نفسه. السيناريو والطريقة هنا مقترحان مستقلان وليسا من أمثلة المصدر. ابدأ بتسجيل توقيت جاهزية ثلاثة تغييرات سابقة، وطلب مراجعتها، ووصول الرد، وإتاحتها للمستخدم. افصل العمل الفعلي عن الانتظار؛ فمراجعة تستغرق عشر دقائق وتتأخر بسبب غياب المسؤول تحتاج إلى معالجة تختلف عن بطء البرمجة.",
        "اكتب ورقة قرار قصيرة لتعديل رسالة التتبع: ماذا سيرى المستخدم، وما الخطأ المحتمل، وما نطاق أثره، وكيف يمكن التراجع؟ لا تضع تصحيح العبارة وتعديل حساب رسوم التوصيل في فئة واحدة لمجرد قلة الأسطر المعدلة. قد تعيد النسخة السابقة النص إلى حالته، لكنها لن تصلح تلقائيا طلبات احتسبت برسوم خاطئة. حدد صاحب القرار وبديله، واجعل لكل مراجع سؤالا محددا، مثل دقة العبارة عندما يتكون الطلب من عدة طرود. اتفق على مهلة للرد ومسار للتصعيد عند التأخر. لا تعتبر الصمت موافقة، ولا ترسل طلبا عاما يدور بين الأقسام دون معرفة القرار المطلوب من كل شخص.",
        "جرب المسار المعدل أسبوعا واحدا على تعديلات نص التتبع فقط. هذه المدة افتراض للتمرين وليست معيارا عاما. افحص حالات الطلب ذات الصلة قبل الإطلاق، وحدد من يستطيع استعادة النسخة السابقة، واستبعد تغييرات الأسعار أو صلاحيات الوصول إلى البيانات. سجل وقت الانتظار وعدد جولات المراجعة والتصحيحات اللاحقة لكل حالة. في نهاية التجربة اذكر عدد الحالات ثم قرر الاستمرار أو التعديل أو العودة إلى المسار السابق. إذا بقي التأخير مرتبطا بعدم توفر المراجع، فلن يعالج حذف نموذج نقص التغطية. سجل الملاحظة والقاعدة التي ستتغير والمسؤول عنها وموعد المراجعة التالية."
      ],
      "takeaways": [
        "افصل وقت العمل عن الانتظار باستخدام توقيتات تغييرات فعلية.",
        "حدد نطاق الأثر وخطوات التراجع قبل اختيار مسار المراجعة.",
        "عين صاحب قرار وبديله وسؤال مراجعة واضحا ومسار تصعيد.",
        "جرب المسار على نوع واحد من التغييرات واذكر عدد الحالات مع النتائج.",
        "اختم المراجعة بقاعدة محددة ومسؤول وموعد متابعة."
      ],
      "advice": [
        "عند اقتراح ضابط جديد، وضح فائدته وتكلفته معا."
      ]
    }
  },
  "Why to Not Not Start a Startup": {
    "fa": {
      "paragraphs": [
        "تردید درباره شروع شرکت یک مسئله واحد نیست. می‌توان آن را به نگرانی‌های جدا شکست و سنجید کدام‌یک دلیل موجهی برای شروع‌نکردن است. این برداشت کوتاه از مقاله، نقطه آغاز تمرین مستقل زیر است. فرض کنید دو نفر می‌خواهند ابزاری برای هماهنگی تعمیرات تجهیزات فروشگاه‌ها بسازند، اما هر گفت‌وگو با جمله «هنوز آماده نیستیم» تمام می‌شود. در این تمرین قرار نیست درباره شجاعت یا شخصیت آن‌ها حکم بدهیم؛ می‌خواهیم معلوم شود برای تصمیم بعدی چه اطلاعاتی کم است. سناریو، برگه شواهد و معیارهای آزمایش زیر پیشنهادهای مستقلی هستند و از مثال‌های منبع نقل نشده‌اند.",
        "یک برگه با چهار ستون بسازید: ادعا، شاهد موجود، اطلاعات لازم و تصمیمی که پاسخ آن را تغییر می‌دهد. مثلاً «فروشگاه‌ها ابزار جدید نمی‌خواهند» هنوز شاهد نیست. شاهد ممکن است این باشد که مسئول یک شعبه دعوت جلسه را رد کرده؛ این مشاهده به‌تنهایی درباره همه فروشگاه‌ها چیزی ثابت نمی‌کند. در ستون سوم بنویسید باید آخرین مورد تأخیر تعمیر را با فردی که مسئول پیگیری بوده مرور کنید. در ستون چهارم مشخص کنید پاسخ چه اثری دارد: انتخاب یک نوع فروشگاه، تغییر مخاطب یا توقف بررسی این مسئله. اگر هیچ پاسخ ممکنی تصمیم شما را تغییر نمی‌دهد، احتمالاً پرسش خوبی برای این مرحله انتخاب نکرده‌اید.",
        "از میان ردیف‌ها فقط یک ابهام را برای این نوبت انتخاب کنید. در مثال تعمیرات، شاید هنوز نمی‌دانید اطلاعات درخواست بین مدیر شعبه و تعمیرکار کجا گم می‌شود. یک مشاهده محدود طراحی کنید: با اجازه مسئول، مسیر یک درخواست بسته‌شده را از ثبت تا پایان روی کاغذ رسم کنید. زمان ارسال، زمان پاسخ و محل انتظار را جدا بنویسید. از این نقشه برای تشخیص یک نقطه مشخص استفاده کنید، مثلاً گم‌شدن تأیید زمان مراجعه. نتیجه این مشاهده نباید فوراً به فهرست ده قابلیت تبدیل شود؛ خروجی مناسب، جمله‌ای است که یک کاربر، یک موقعیت و یک مشکل قابل مشاهده را نام می‌برد.",
        "حالا آزمایشی تعریف کنید که فقط همان نقطه را بررسی کند. برای نمونه، طی پنج روز و در یک شعبه، تأیید زمان مراجعه را با یک فرم ساده و پیگیری دستی انجام دهید. این تعداد و مدت، فرض این تمرین‌اند و معیار عمومی موفقیت نیستند. پیش از شروع، بنویسید چه کسی فرم را تکمیل می‌کند، چه داده‌ای لازم است و اگر کسی پاسخ نداد چه خواهید کرد. فقط اطلاعات ضروری کار را ثبت کنید. تعداد موارد کامل‌شده را همراه با کل موارد واجد شرایط گزارش دهید و کمک دستی خودتان را نیز بشمارید؛ وگرنه ممکن است کار پنهان تیم را با کارکرد محصول اشتباه بگیرید.",
        "برای آزمایش، مرز تعهد را به اندازه خروجی روشن کنید. چه مقدار زمان می‌توانید صرف کنید، چه کسی پاسخ‌گوی شعبه است و در پایان چگونه وضعیت درخواست‌های باز را تحویل می‌دهید؟ آزمایش پنج‌روزه نباید بدون گفت‌وگو به پشتیبانی دائمی تبدیل شود. اگر مسئول پیگیری در این مدت در دسترس نیست، ابتدا زمان دیگری انتخاب کنید یا دامنه را کاهش دهید. همچنین پیش از مشاهده نتیجه، شرایط تکرار را بنویسید: مثلاً اگر بیشتر اطلاعات با کمک مستقیم شما تکمیل شد، نوبت بعد باید وابستگی به این کمک را بررسی کند. تعریف مرز کمک می‌کند نتیجه ضعیف را با تمدیدهای بی‌پایان پنهان نکنید.",
        "در پایان، برگه اول را دوباره بخوانید و کنار هر ادعا یکی از سه عبارت را بنویسید: شاهد تازه داریم، هنوز نمی‌دانیم، یا پرسش دیگر اولویت ندارد. برای همین مثال، ممکن است تأیید زمان سریع‌تر شده باشد اما مدیر شعبه حاضر نباشد فرم را بدون پیگیری شما استفاده کند. این نتیجه، تصمیم برای ساخت محصول کامل را توجیه نمی‌کند؛ شاید قدم بعدی بررسی مسئولیت ثبت درخواست باشد. تصمیم پایانی باید یک کار مشخص، یک مسئول و یک موعد بازبینی داشته باشد. اگر آزمایش به تعهدهای فعلی شما نمی‌خورد، آن را با ذکر شرط بازگشت کنار بگذارید. هدف این برگه تولید پاسخ «حتماً شروع کن» نیست؛ باید بتوانید توضیح دهید چرا قدم بعدی را انتخاب کرده‌اید."
      ],
      "takeaways": [
        "برای هر ادعا، شاهد موجود و تصمیمی را که پاسخ آن تغییر می‌دهد جدا ثبت کنید.",
        "در هر نوبت فقط یک ابهام را با مشاهده یک فرایند واقعی بررسی کنید.",
        "خروجی مشاهده را با کاربر، موقعیت و مشکل مشخص تعریف کنید.",
        "پیش از آزمایش، مدت، دامنه، مسئول و شیوه تحویل کارهای باز را بنویسید.",
        "نتایج را با مخرج روشن گزارش دهید و میزان کمک دستی تیم را پنهان نکنید.",
        "بر پایه شواهد، قدم بعدی یا شرط بازگشت به ایده را با موعد بازبینی ثبت کنید."
      ],
      "advice": [
        "دلیل‌های تردید را جداگانه بررسی کنید.",
        "پیش از انتخاب هم‌بنیان‌گذار، تجربه کار مشترک داشته باشید."
      ]
    },
    "en": {
      "paragraphs": [
        "Uncertainty about starting a company can be separated into specific concerns, including valid reasons to wait. That brief adaptation introduces the independent exercise below. Imagine two people considering a tool for coordinating equipment repairs across shops. Their conversations keep ending with “we are not ready.” The scenario, evidence sheet, and experiment rules here are original proposals, not examples from the source. The aim is to identify what information the next decision requires.",
        "Create four columns: claim, current evidence, missing information, and the decision an answer would change. “Shops do not want another tool” is a claim; one branch manager declining a meeting is a narrower observation. Instead of treating it as a market verdict, ask to review one completed repair request with the person who coordinated it. Map submission, response, waiting, and completion. Choose one gap, such as a missing confirmation of the technician’s arrival time. End the observation with a specific user, situation, and problem rather than a feature list. If no possible answer would change your decision, revise the question.",
        "Design a bounded trial around that gap: for example, five days in one branch, using a simple form and manual follow-up to confirm appointments. These numbers are assumptions for this exercise, not success benchmarks. Specify who fills in the form, which essential information is needed, and what happens when someone does not respond. Record completed cases against all eligible cases and count your manual interventions. Agree on available time, responsibility for responding to the branch, and how unresolved requests will be handed back. A short trial should not silently become an ongoing support commitment.",
        "Before starting, write the condition for another trial. If most records require your help, the next trial might examine that dependency rather than add features. At the review, mark each original claim as having new evidence, still unknown, or no longer a priority. Faster confirmations combined with a manager who will not use the form without prompting do not justify building the whole product. Record one next action with an owner and review date, or set the condition for revisiting the idea later. The useful output is a decision you can explain from observations, not an automatic recommendation to start."
      ],
      "takeaways": [
        "Separate each claim from its evidence and specify which decision the answer changes.",
        "Observe one real workflow and choose one gap for a bounded trial.",
        "Count eligible cases and manual interventions alongside completed cases.",
        "Agree on time limits, responsibility, and handover of unresolved work.",
        "Record a next action or revisit condition with an owner and review date."
      ],
      "advice": [
        "Examine reasons for hesitation separately.",
        "Work together before choosing a cofounder."
      ]
    },
    "ar": {
      "paragraphs": [
        "يمكن تفكيك التردد بشأن تأسيس شركة إلى مخاوف محددة، وقد يكون بعضها سببا وجيها للانتظار. هذه المعالجة الموجزة تمهد للتمرين المستقل التالي. تخيل شخصين يفكران في أداة لتنسيق إصلاح المعدات في المتاجر، لكن كل نقاش ينتهي بعبارة «لسنا مستعدين بعد». السيناريو وورقة الأدلة وقواعد التجربة هنا مقترحات مستقلة، وليست أمثلة من المصدر. المطلوب هو تحديد المعلومات الناقصة لاتخاذ القرار التالي، لا إصدار حكم على شخصية المؤسسين.",
        "أنشئ أربعة أعمدة: الادعاء، والدليل المتاح، والمعلومات الناقصة، والقرار الذي ستغيره الإجابة. عبارة «المتاجر لا تريد أداة أخرى» ادعاء؛ أما رفض مدير فرع واحد دعوة إلى اجتماع فهو ملاحظة أضيق. بدلا من اعتباره حكما على السوق، اطلب مراجعة طلب إصلاح مكتمل مع المسؤول عن متابعته. ارسم مراحل الإرسال والرد والانتظار والإغلاق، ثم اختر فجوة واحدة، مثل غياب تأكيد موعد وصول الفني. ينبغي أن تنتهي الملاحظة بتحديد مستخدم وموقف ومشكلة، لا بقائمة ميزات. وإذا لم توجد إجابة محتملة تغير القرار، فأعد صياغة السؤال.",
        "صمم تجربة محدودة لهذه الفجوة، كاستخدام نموذج بسيط ومتابعة يدوية لتأكيد المواعيد في فرع واحد خلال خمسة أيام. هذه الأرقام افتراضات للتمرين وليست معايير عامة للنجاح. حدد من يملأ النموذج، والبيانات الضرورية، وما ستفعله عند غياب الرد. سجل الحالات المكتملة من إجمالي الحالات المؤهلة، واحسب تدخلاتك اليدوية حتى لا تنسب عمل الفريق الخفي إلى الأداة. اتفق مسبقا على الوقت المتاح، والمسؤول عن الرد على الفرع، وكيفية تسليم الطلبات المفتوحة عند النهاية. لا ينبغي أن تتحول التجربة القصيرة بصمت إلى التزام دعم دائم.",
        "اكتب شرط تكرار التجربة قبل بدئها. إذا احتاجت معظم السجلات إلى مساعدتك، فقد تكون الخطوة التالية فحص هذا الاعتماد بدلا من إضافة ميزات. عند المراجعة، صنف كل ادعاء أولي: لدينا دليل جديد، أو ما زلنا لا نعرف، أو لم يعد السؤال أولوية. تسريع التأكيد مع رفض المدير استخدام النموذج دون تذكير لا يبرر بناء المنتج كله. سجل إجراء تاليا واحدا ومسؤولا وموعد مراجعة، أو شرطا واضحا للعودة إلى الفكرة لاحقا. الناتج المفيد هو قرار تستطيع تفسيره بالملاحظات، وليس توصية تلقائية بتأسيس الشركة."
      ],
      "takeaways": [
        "افصل الادعاء عن الدليل وحدد القرار الذي ستغيره الإجابة.",
        "راقب سير عمل حقيقيا واختر فجوة واحدة لتجربة محدودة.",
        "احسب الحالات المؤهلة والتدخلات اليدوية إلى جانب الحالات المكتملة.",
        "اتفق على حدود الوقت والمسؤولية وتسليم العمل المفتوح.",
        "سجل خطوة تالية أو شرط عودة مع مسؤول وموعد مراجعة."
      ],
      "advice": [
        "افحص أسباب التردد كل سبب على حدة.",
        "اعمل مع الشخص قبل اختياره شريكا مؤسسا."
      ]
    }
  },
  "The Anatomy of Determination": {
    "fa": {
      "paragraphs": [
        "عزم فقط شدت خواستن نیست؛ اراده به انضباط نیاز دارد و بلندپروازی جهت آن را تعیین می‌کند. این برداشت کوتاه از مقاله، نقطه شروع تمرین مستقل زیر است. فرض کنید تیمی سه‌نفره ابزار ثبت سفارش عمده می‌سازد و هر هفته چند کار نیمه‌تمام به هفته بعد منتقل می‌شود. سناریو و روش بازبینی این نوشته پیشنهادهای مستقلی هستند، نه مثال یا دستورالعمل نقل‌شده از منبع. پرسش تمرین این است: چگونه بفهمیم تعهدی که تکرار می‌کنیم هنوز قابل اجراست؟",
        "ابتدا از میان کارهای باز فقط یک تعهد مهم را انتخاب کنید و آن را به خروجی قابل مشاهده تبدیل کنید. «بهبود ورود مشتری» برای بازبینی کافی نیست؛ «یک مشتری آزمایشی بتواند فهرست کالاهایش را وارد کند و خطاهای هر ردیف را ببیند» روشن‌تر است. نام مسئول، موعد و کسی را که خروجی را بررسی می‌کند کنار همان جمله بنویسید. سپس مشخص کنید چه چیزهایی خارج از دامنه‌اند؛ مثلاً پاک‌سازی همه فایل‌های قدیمی مشتری یا پشتیبانی از هر قالب ممکن. این مرز به تیم کمک می‌کند هنگام مواجهه با درخواست تازه، درباره تعهد قبلی دوباره تصمیم بگیرد و بدون گفت‌وگو کار بیشتری را به همان موعد اضافه نکند.",
        "پیش از شروع، وابستگی‌های تعهد را بررسی کنید. در مثال ما، توسعه‌دهنده به یک فایل واقعی و توضیح معنای ستون‌ها نیاز دارد؛ مسئول ارتباط با مشتری باید این دو را تهیه کند. اگر دسترسی به نمونه هنوز قطعی نیست، زمان تحویل قابلیت را قطعی اعلام نکنید. یک قدم مقدماتی با مسئول و موعد مستقل ثبت کنید: دریافت نمونه‌ای که اطلاعات حساس آن حذف شده باشد. برای هر مانع نیز زمان درخواست کمک تعیین کنید. منتظر ماندن تا جلسه پایان هفته، مسئله قابل حل روز اول را به تأخیر کل هفته تبدیل می‌کند. ثبت وابستگی کمک می‌کند تفاوت میان ناتمام ماندن اجرا و آماده نبودن پیش‌نیاز دیده شود.",
        "در بازبینی، خروجی واقعی را کنار تعریف اولیه بگذارید. اگر واردکردن فایل کار می‌کند اما خطاها فقط در گزارش فنی دیده می‌شوند، تعهد هنوز کامل نشده است؛ در عین حال بخشی از کار واقعاً انجام شده و باید مشخص باشد. زمان صرف‌شده، مانع مشاهده‌شده و تغییر دامنه را جدا ثبت کنید. گزارش «خیلی تلاش کردیم» اطلاعات لازم برای تصمیم بعدی را نمی‌دهد. از سوی دیگر، یک تأخیر به‌تنهایی درباره شخصیت یا توانایی فرد حکم نمی‌دهد. ممکن است برآورد اشتباه بوده، کار فوری دیگری وارد شده یا تصمیم محصول مبهم مانده باشد. مسئول بازبینی باید علت قابل بررسی را پیدا کند، نه اینکه از اعضا دفاعیه بخواهد.",
        "برای تعهد ناتمام یکی از سه تصمیم را ثبت کنید: ادامه با همان دامنه، کوچک‌کردن خروجی، یا کنارگذاشتن آن با دلیل روشن. انتقال خودکار به هفته بعد تصمیم محسوب نمی‌شود. اگر مشتری فقط به تشخیص ردیف‌های ناقص نیاز دارد، شاید نمایش شماره ردیف و پیام روشن برای آزمون اول کافی باشد و ویرایش داخل محصول به بعد موکول شود. اگر فایل مورد نیاز هنوز در دسترس نیست، یک موعد تازه بدون تغییر پیش‌نیاز ارزشی ندارد. تصمیم باید بگوید چه چیزی نسبت به دفعه قبل عوض شده، چه کسی آن را انجام می‌دهد و در چه زمانی دوباره بررسی می‌شود.",
        "پس از چند نوبت بازبینی، به الگوی تعهدهای تکرارشونده نگاه کنید. اگر بیشتر تأخیرها از تأیید یک نفر می‌آیند، صف تصمیم آن فرد را کوتاه کنید؛ اگر دامنه مرتب بزرگ می‌شود، زمان مشخصی برای پذیرش درخواست تازه بگذارید. این داده را به جدول رتبه‌بندی افراد تبدیل نکنید، چون دشواری و وابستگی کارها یکسان نیست. خروجی مفید این تمرین، فهرست طولانی‌تری از کارها یا وعده تلاش بیشتر نیست؛ برای هر تعهد باز باید یک تصمیم تازه و قابل پیگیری وجود داشته باشد. در پایان هفته یک تغییر در روش کار انتخاب کنید و هفته بعد بررسی کنید آیا همان مانع دوباره رخ داده است."
      ],
      "takeaways": [
        "یک تعهد مهم را با خروجی قابل مشاهده، مسئول، موعد و بررسی‌کننده ثبت کنید.",
        "موارد خارج از دامنه را بنویسید تا درخواست تازه پنهانی به تعهد قبلی اضافه نشود.",
        "برای پیش‌نیازهای ناموجود، قدم مقدماتی و زمان درخواست کمک تعیین کنید.",
        "خروجی واقعی، زمان صرف‌شده و تغییر دامنه را جداگانه بررسی کنید.",
        "هر کار عقب‌افتاده باید تصمیم صریح ادامه، کوچک‌سازی یا توقف داشته باشد.",
        "از الگوی تأخیرها برای اصلاح روش کار استفاده کنید؛ دشواری کار افراد را یکسان فرض نکنید."
      ],
      "advice": [
        "انضباط را تمرین کنید؛ خواستن به‌تنهایی کافی نیست.",
        "با همتایانی معاشرت کنید که هدف‌های بلندپروازانه دارند."
      ]
    },
    "en": {
      "paragraphs": [
        "Determination involves more than wanting something strongly: discipline supports will, while ambition sets its direction. This brief adaptation introduces an independent commitment review exercise. Imagine a three-person team building wholesale ordering software, repeatedly carrying unfinished work into the following week. The scenario and review procedure below are proposals here, not examples or instructions from the source.",
        "Choose one important commitment and describe an observable result. Instead of “improve onboarding,” specify that a pilot customer can import a product list and see the errors in each row. Record the owner, deadline, reviewer, and exclusions, such as cleaning every historical file or supporting every format. Check dependencies before promising delivery. The developer may need a real file and explanations of its columns from the customer contact. If that input is unavailable, assign a separate preliminary action to obtain a sample with sensitive information removed. Set a time to request help before the end-of-week review.",
        "At the review, compare the actual result with the agreed definition. An importer that only exposes errors in technical logs is partially complete, not finished. Record time spent, observed obstacles, and scope changes separately. An effort report cannot substitute for examining the result, and a missed date does not establish a character flaw. Identify whether the estimate, missing input, an urgent interruption, or an unresolved product decision explains the gap. Then explicitly continue, reduce, or stop the commitment. For a first trial, a row number and a clear error message might suffice; in-product editing could wait. A revised deadline should identify what has changed since the previous promise.",
        "After several reviews, inspect recurring dependencies rather than ranking people by completed task counts. If one person must approve most work, reduce that decision queue; if requests keep expanding, agree when new scope can be accepted. Tasks differ in difficulty and dependencies, so their counts are not interchangeable performance measures. End each review with a traceable decision for every open commitment. Select one process change for the next week and check whether the same obstacle recurs."
      ],
      "takeaways": [
        "Define one observable result with an owner, deadline, and reviewer.",
        "Record exclusions and missing inputs before committing to delivery.",
        "Compare results with the original definition and separate scope changes from execution.",
        "Give overdue work an explicit continue, reduce, or stop decision.",
        "Use recurring obstacles to choose one process change, not to rank people."
      ],
      "advice": [
        "Practice discipline alongside willpower.",
        "Spend time with peers who pursue ambitious goals."
      ]
    },
    "ar": {
      "paragraphs": [
        "العزم يتجاوز قوة الرغبة؛ فالانضباط يدعم الإرادة والطموح يحدد وجهتها. تنطلق هذه المعالجة الموجزة إلى تمرين مستقل لمراجعة التزامات الفريق. تخيل فريقا من ثلاثة أشخاص يبني أداة لطلبات الجملة وينقل أعمالا غير مكتملة إلى الأسبوع التالي باستمرار. السيناريو وإجراءات المراجعة التالية مقترحات هنا، وليست أمثلة أو تعليمات منقولة عن المصدر.",
        "اختر التزاما مهما واحدا وصف نتيجته القابلة للملاحظة. بدلا من «تحسين بدء استخدام العميل»، اكتب أن عميلا تجريبيا يستطيع استيراد قائمة منتجاته ورؤية أخطاء كل صف. سجل المسؤول والموعد والمراجع وما يقع خارج النطاق، مثل تنظيف كل الملفات القديمة أو دعم جميع الصيغ. افحص المتطلبات السابقة قبل الوعد بالتسليم؛ فقد يحتاج المطور إلى ملف حقيقي وتفسير أعمدته من مسؤول التواصل مع العميل. إذا لم يتوفر ذلك، حدد خطوة مستقلة للحصول على عينة أزيلت منها المعلومات الحساسة. عين موعدا لطلب المساعدة قبل اجتماع نهاية الأسبوع حتى لا يتحول نقص مبكر إلى تأخير للأسبوع كله.",
        "قارن الناتج الفعلي بالتعريف المتفق عليه. إذا عمل الاستيراد لكن الأخطاء لم تظهر إلا في السجلات التقنية، فقد اكتمل جزء من الالتزام فقط. سجل الوقت المبذول والعوائق المرصودة وتغيرات النطاق بصورة منفصلة. تقرير الجهد لا يغني عن فحص الناتج، والتأخير وحده لا يثبت عيبا في شخصية المسؤول. ابحث عن تقدير خاطئ أو مدخل مفقود أو مقاطعة عاجلة أو قرار منتج لم يحسم. ثم اختر صراحة الاستمرار أو تقليص الناتج أو إيقاف العمل. قد يكفي في التجربة الأولى عرض رقم الصف ورسالة خطأ واضحة مع تأجيل التعديل داخل المنتج. يجب أن يبين الموعد الجديد ما الذي تغير منذ الوعد السابق.",
        "بعد عدة مراجعات، افحص العوائق المتكررة. إذا كانت معظم الأعمال تنتظر موافقة شخص واحد، خفف قائمة القرارات المنتظرة لديه؛ وإذا اتسع النطاق باستمرار، حدد وقتا لقبول الطلبات الجديدة. لا تحول عدد المهام المنجزة إلى ترتيب للأفراد، فصعوبة الأعمال واعتمادها على غيرها يختلفان. ينبغي أن ينتهي الاجتماع بقرار قابل للمتابعة لكل التزام مفتوح، لا بمجرد نقله إلى أسبوع آخر. اختر تغييرا واحدا في طريقة العمل للأسبوع التالي، ثم تحقق مما إذا كان العائق نفسه قد تكرر."
      ],
      "takeaways": [
        "حدد نتيجة قابلة للملاحظة ومسؤولا وموعدا ومراجعا.",
        "سجل ما يقع خارج النطاق والمدخلات المفقودة قبل الالتزام بالتسليم.",
        "قارن الناتج بالتعريف الأصلي وافصل تغير النطاق عن التنفيذ.",
        "اتخذ قرارا صريحا بالاستمرار أو التقليص أو الإيقاف لكل عمل متأخر.",
        "استخدم العوائق المتكررة لتعديل طريقة العمل لا لترتيب الأفراد."
      ],
      "advice": [
        "درب الانضباط إلى جانب الإرادة.",
        "خالط أقرانا يسعون إلى أهداف طموحة."
      ]
    }
  },
  "How to Present to Investors": {
    "fa": {
      "paragraphs": [
        "مخاطب باید بفهمد چه ساخته‌اید و چرا کسی آن را می‌خواهد. این برداشت کوتاه از مقاله، مبنای تمرین مستقل زیر است: چگونه پیش از جلسه، فهم مخاطب را آزمایش کنیم؟ سناریو، برگه بررسی و معیارهای بعدی پیشنهاد این نوشته‌اند و از تجربه نویسنده اصلی نقل نشده‌اند. فرض کنید تیمی ابزار هماهنگی تحویل سفارش برای کارگاه‌های کوچک ساخته است. قرار است در جلسه‌ای کوتاه درباره ادامه گفت‌وگو تصمیم گرفته شود، اما تیم هنوز نمی‌داند شنونده از توضیحاتش چه تصویری می‌سازد.",
        "تمرین را با نوشتن پاسخ مورد انتظار شروع کنید. اگر پس از ارائه از شنونده بپرسیم چه کسی از ابزار استفاده می‌کند، هنگام چه کاری آن را باز می‌کند و چه خروجی می‌گیرد، پاسخ قابل قبول چیست؟ در مثال ما، مدیر کارگاه باید سفارش‌های آماده تحویل را ببیند و مسئول تحویل هر سفارش را تعیین کند. ممکن است مخاطب به‌اشتباه تصور کند تیم یک شرکت حمل‌ونقل ساخته یا قرار است راننده استخدام کند. این اختلاف فقط مشکل انتخاب واژه نیست؛ ممکن است انتظار او از هزینه، عملیات و مرحله بعدی شرکت را عوض کند. پیش از تمرین، پاسخ‌ها را ثبت کنید تا تیم بعداً هر برداشت مخاطب را موفقیت حساب نکند.",
        "دو یا سه نفر بیرون از تیم را که با موضوع آشنایی یکسان ندارند دعوت کنید. ارائه را یک بار اجرا کنید و بلافاصله پس از آن، از هر نفر بخواهید بدون مشورت با دیگران پاسخ سه پرسش را بنویسد. در این مرحله توضیح تکمیلی ندهید؛ توضیح شما می‌تواند شکاف اصلی را پنهان کند. کنار پاسخ‌ها سه حالت بگذارید: درست فهمیده، ناقص فهمیده و برداشت دیگری ساخته است. اختلاف‌ها را به بخش مشخصی از ارائه وصل کنید. اگر همه محصول را شرکت حمل‌ونقل تصور کرده‌اند، عبارت آغازین یا تصویر گردش کار را بررسی کنید؛ افزودن شرح فناوری احتمالاً همان ابهام را برطرف نمی‌کند.",
        "برای کنترل ادعاها، یک برگه داخلی جدا بسازید. هر ادعای ارائه باید مسئول، تاریخ بررسی و محل شاهد داشته باشد؛ مثلاً مشخص شود «استفاده هفتگی» از کدام رویداد ثبت‌شده به دست آمده و حساب‌های آزمایشی تیم در آن شمرده شده‌اند یا نه. اگر دو نفر عددهای متفاوت دارند، پیش از اصلاح نمودار تعریف را یکسان کنید. کنار وعده‌های آینده نیز علامت برنامه بگذارید تا با قابلیت فعال اشتباه نشوند. این برگه قرار نیست اسلاید تازه‌ای به جلسه تحمیل کند؛ وسیله‌ای است برای اینکه پاسخ پیگیری به حافظه یک نفر وابسته نباشد و ادعای قدیمی بی‌بررسی در نسخه بعدی نماند.",
        "در دور دوم فقط یک ابهام مهم را اصلاح کنید و ارائه را برای شنونده تازه اجرا کنید. استفاده از همان افراد ممکن است نتیجه را بهتر نشان دهد، چون آن‌ها از دور اول موضوع را یاد گرفته‌اند. تعداد پاسخ‌های درست را همراه با متن پاسخ نگه دارید؛ در چنین نمونه کوچکی درصد چشمگیر می‌تواند گمراه‌کننده باشد. اگر نسخه تازه مفهوم محصول را روشن کرد اما پرسش جدیدی درباره مسئول تحویل ساخت، آن را شکست کامل حساب نکنید. اکنون یک تصمیم محصول یا عملیات آشکار شده است. مشخص کنید پرسش با تغییر بیان حل می‌شود یا واقعاً نیازمند تصمیم تیم درباره دامنه خدمت است.",
        "پس از جلسه واقعی نیز همین روش را ادامه دهید. پرسش‌های دریافت‌شده را در سه گروه ثبت کنید: نفهمیدن توضیح، نبود شاهد و مخالفت با فرض کسب‌وکار. اولی به بازنویسی نیاز دارد، دومی به جمع‌آوری اطلاعات و سومی به بررسی خود فرض. برای هر مورد یک مسئول و موعد بگذارید و نسخه بعدی ارائه را به همان تغییر وصل کنید. معیار این تمرین، کاهش ابهام قابل مشاهده است؛ فهم درست به‌تنهایی علاقه یا تعهد به سرمایه‌گذاری را ثابت نمی‌کند. خروجی هفته می‌تواند یک ارائه اصلاح‌شده، برگه ادعاهای بررسی‌شده و یک پرسش باز با مسئول مشخص باشد."
      ],
      "takeaways": [
        "پیش از تمرین، پاسخ مورد انتظار درباره کاربر، موقعیت استفاده و خروجی محصول را بنویسید.",
        "پاسخ شنوندگان را جدا و پیش از هر توضیح تکمیلی جمع کنید.",
        "برداشت اشتباه را به یک جمله یا تصویر مشخص در ارائه وصل کنید.",
        "برای هر ادعا مسئول، تاریخ بررسی و محل شاهد ثبت کنید.",
        "نسخه اصلاح‌شده را با شنونده تازه امتحان کنید تا اثر یادگیری قبلی کمتر شود.",
        "ابهام توضیح، کمبود شاهد و مخالفت با فرض را به کارهای متفاوت تبدیل کنید."
      ],
      "advice": [
        "برای جلسه تمرینی سه پرسش ثابت آماده کنید و پاسخ قابل قبول هرکدام را از قبل بنویسید.",
        "در برگه ادعاها، حساب‌های آزمایشی و تعریف رویداد استفاده را مشخص کنید.",
        "بعد از جلسه، برای یک پرسش حل‌نشده مسئول و موعد پاسخ تعیین کنید."
      ]
    },
    "en": {
      "paragraphs": [
        "An audience needs to understand what you built and why anyone would want it. This brief adaptation introduces an independent exercise in testing that understanding. The scenario, worksheet, and checks below are proposals here, not cases from the original essay. Imagine a team building delivery coordination software for small workshops, preparing for a short meeting about whether to continue the conversation.",
        "Before rehearsing, write the acceptable answers to three questions: who uses the tool, during which task, and what output they receive. Here, a workshop manager sees orders ready for dispatch and assigns responsibility for each delivery. A listener might instead imagine a transport operator that hires drivers. Ask two or three people outside the team to hear the presentation and answer independently, without clarification afterward. Label each response accurate, incomplete, or a different interpretation. Link a mistaken interpretation to a particular sentence or workflow image. Record the intended answers beforehand so the team cannot redefine success after seeing the results.",
        "Maintain an internal claim worksheet with an owner, verification date, and evidence location for each assertion. For a weekly usage figure, record the event definition and whether internal test accounts were excluded. Resolve inconsistent definitions before editing a chart. Mark planned capabilities separately from active ones. The worksheet supports follow-up answers; it need not become another slide. Revise one important ambiguity, then repeat with a fresh listener, since previous participants have already learned about the product. Keep the actual answers and counts rather than impressive percentages from a tiny sample.",
        "After the real meeting, distinguish an unclear explanation from missing evidence or disagreement with a business assumption. These call for different work: rewriting, gathering information, or examining the assumption itself. Assign an owner and due date to the unresolved question, and connect the next presentation revision to that work. Correct understanding does not establish investment interest or commitment. The useful weekly output is a revised presentation, checked claims, and one clearly owned open question."
      ],
      "takeaways": [
        "Define acceptable answers about user, task, and output before rehearsing.",
        "Collect independent listener answers before offering clarification.",
        "Give each claim an owner, verification date, and evidence location.",
        "Retest a specific revision with someone who has not heard the first version.",
        "Assign different follow-up work to ambiguity, missing evidence, and disputed assumptions."
      ],
      "advice": [
        "Use the same three comprehension questions in both rehearsal rounds.",
        "Keep usage definitions and treatment of test accounts in the claim worksheet.",
        "Leave the meeting with one unresolved question assigned to an owner and deadline."
      ]
    },
    "ar": {
      "paragraphs": [
        "يحتاج الجمهور إلى فهم ما بنيته ولماذا قد يرغب فيه أحد. تنطلق هذه المعالجة الموجزة من ذلك إلى تمرين مستقل لاختبار الفهم. الحالة وورقة المراجعة والمقاييس التالية مقترحات هنا، وليست أمثلة من المقالة الأصلية. تخيل فريقا يبني أداة لتنسيق تسليم الطلبات في الورش الصغيرة ويستعد لاجتماع قصير لتحديد جدوى مواصلة الحوار.",
        "قبل التدريب، اكتب الإجابات المقبولة عن ثلاثة أسئلة: من يستخدم الأداة، وأثناء أي مهمة، وما الناتج الذي يحصل عليه؟ في مثالنا يرى مدير الورشة الطلبات الجاهزة ويحدد مسؤول تسليم كل طلب. قد يفهم المستمع بدلا من ذلك أن الفريق يؤسس شركة نقل توظف سائقين. ادع شخصين أو ثلاثة من خارج الفريق للاستماع، ثم اجمع إجاباتهم منفصلة دون تقديم توضيح إضافي. صنف الإجابات إلى فهم صحيح أو ناقص أو تصور مختلف، واربط الخطأ بجملة أو صورة محددة. كتابة الإجابات المرجعية مسبقا تمنع الفريق من اعتبار أي تفسير نجاحا بعد انتهاء التجربة.",
        "أنشئ ورقة داخلية للادعاءات، تتضمن مسؤولا وتاريخ تحقق ومكان الدليل لكل ادعاء. إذا ذكرت استخداما أسبوعيا، فسجل الحدث الذي يعد استخداما وهل استبعدت حسابات الفريق التجريبية. عالج اختلاف التعريف قبل تعديل الرسم، وميز القدرات المخططة من المتاحة فعليا. تساعد الورقة في الإجابة عن المتابعة ولا يلزم تحويلها إلى شريحة إضافية. عدل موضع غموض واحدا ثم اختبر العرض مع مستمع جديد؛ فالمشارك السابق تعلم عن المنتج في الجولة الأولى. احتفظ بنص الإجابات وأعدادها، لأن النسب الكبيرة من عينة صغيرة قد تعطي انطباعا مضللا.",
        "بعد الاجتماع الفعلي، افصل غموض الشرح عن نقص الدليل وعن الاعتراض على فرضية العمل. الأول يحتاج إلى صياغة، والثاني إلى جمع معلومات، والثالث إلى فحص الفرضية نفسها. عين مسؤولا وموعدا للسؤال المفتوح واربط النسخة التالية بالعمل الناتج. الفهم الصحيح وحده لا يثبت اهتماما بالاستثمار أو التزاما به. يمكن أن تكون حصيلة الأسبوع عرضا معدلا وادعاءات جرى التحقق منها وسؤالا مفتوحا له مسؤول واضح."
      ],
      "takeaways": [
        "حدد مسبقا الإجابات المقبولة عن المستخدم والمهمة والناتج.",
        "اجمع إجابات المستمعين منفصلة قبل تقديم توضيحات.",
        "اربط كل ادعاء بمسؤول وتاريخ تحقق ومكان دليل.",
        "اختبر التعديل مع شخص لم يسمع النسخة السابقة.",
        "حول غموض الشرح ونقص الدليل والاعتراض على الفرضية إلى مهام مختلفة."
      ],
      "advice": [
        "استخدم أسئلة الفهم الثلاثة نفسها في جولتي التدريب.",
        "سجل تعريف الاستخدام وطريقة التعامل مع الحسابات التجريبية في ورقة الادعاءات.",
        "اختم الاجتماع بتحديد مسؤول وموعد لسؤال لم يحسم بعد."
      ]
    }
  },
  "The Trouble with the Segway": {
    "fa": {
      "paragraphs": [
        "کارکرد فنی به‌تنهایی پذیرش محصول را تضمین نمی‌کند؛ تصویری که استفاده از آن در برابر دیگران می‌سازد نیز اهمیت دارد. مقاله از این زاویه به سگ‌وی نگاه می‌کند. در ادامه، یک تمرین مستقل برای تیمی فرضی می‌سازیم که ابزار گزارش صوتی تعمیرکاران را عرضه می‌کند. موقعیت، معیارها و روش آزمایش زیر پیشنهاد این نوشته‌اند و از تجربه نویسنده اصلی نقل نشده‌اند.",
        "فرض کنید تعمیرکار پس از هر مأموریت باید شرح خرابی، کار انجام‌شده و قطعه مصرفی را ثبت کند. تیم محصول قابلیت تبدیل گفتار به گزارش را ساخته تا این کار سریع‌تر شود. نمایش داخل دفتر خوب پیش می‌رود، اما در محل مشتری کسی سراغ دکمه ضبط نمی‌رود. پیش از نسبت دادن این رفتار به مقاومت کارکنان، موقعیت را بررسی کنید: شاید تعمیرکار نمی‌خواهد مشتری تصور کند مشغول تماس شخصی است، شاید محیط پرسر‌وصداست یا شرح مشکل شامل اطلاعاتی است که نباید بلند گفته شود. هر علت، تصمیم متفاوتی می‌طلبد؛ آموزش بیشتر پاسخ مشترک همه آن‌ها نیست.",
        "آزمایش را به یک نوع مأموریت و چند داوطلب محدود کنید. با رضایت افراد، زمان و محل ثبت گزارش را مشاهده کنید؛ لازم نیست صدای مشتری یا اطلاعات واقعی او ذخیره شود. برای هر مأموریت فقط چند داده بگیرید: امکان استفاده از صدا وجود داشت یا نه، روش انتخاب‌شده چه بود، تکمیل گزارش چقدر طول کشید و چه چیزی مانع شد. بعد از کار، درباره همان موقعیت مشخص بپرسید؛ پرسش «این قابلیت را دوست دارید؟» ممکن است فقط پاسخ مؤدبانه بسازد. اگر فرد روش نوشتاری را انتخاب کرد، آن را شکست شخصی او حساب نکنید؛ این انتخاب بخشی از داده محصول است.",
        "حالا یک مانع را هدف بگیرید. اگر مشکل اصلی صحبت‌کردن جلوی مشتری است، دو مسیر روشن بدهید: ثبت کوتاه نوشتاری در محل، یا تکمیل صوتی پس از خروج و پیش از شروع مأموریت بعدی. مسئول عملیات باید مشخص کند کدام اطلاعات همان لحظه ضروری‌اند و کدام را می‌توان کمی عقب انداخت. این تغییر را با افزودن ده قابلیت دیگر همراه نکنید؛ در آن صورت معلوم نمی‌شود چه چیزی رفتار را عوض کرده است. امکان برگشت به روش قبلی را حفظ کنید و توضیح دهید که آزمایش برای ارزیابی ابزار است، نه رتبه‌بندی تعمیرکاران.",
        "برای تصمیم، سرعت را کنار کیفیت بگذارید. گزارشی که سریع‌تر ثبت شده اما نام قطعه یا اقدام بعدی در آن مبهم است، ممکن است کار بیشتری به پشتیبانی تحمیل کند. یک بازبین گزارش‌ها را با معیار ثابت بررسی کند: شرح مسئله، اقدام انجام‌شده و نیاز به پیگیری روشن است یا نه. تعداد اصلاح‌ها و پرسش‌های دوباره را هم ثبت کنید. مأموریت‌های مشابه را مقایسه کنید و تفاوت شلوغی یا پیچیدگی کار را یادداشت کنید. نتیجه چند داوطلب نشانه‌ای برای تصمیم بعدی است؛ هنوز نمی‌توان از آن درباره همه کارکنان یا همه مشتریان حکم صادر کرد.",
        "پیش از پایان آزمایش، شرط ادامه را مکتوب کنید: مثلاً روش تازه باید در مأموریت‌های مناسب زمان ثبت را کاهش دهد، بدون افزایش گزارش ناقص یا تماس پیگیری. اگر این شرط برقرار شد، آزمایش بعدی را در یک موقعیت متفاوت اجرا کنید. اگر استفاده کم بود، علت را از داده‌ها جدا کنید: نبود فرصت مناسب، دشواری کار با ابزار یا نگرانی از برداشت مشتری. برای هرکدام یک تصمیم مشخص بگیرید؛ تغییر رابط، تغییر زمان استفاده یا توقف سرمایه‌گذاری روی این مسیر. خروجی هفته یک تصمیم مستند با مسئول و موعد بازبینی باشد، نه صرفاً نمودار تعداد دفعات فشردن دکمه ضبط."
      ],
      "takeaways": [
        "واحد آزمایش را یک نوع مأموریت مشخص بگیرید، نه همه کاربران محصول.",
        "امکان استفاده در موقعیت واقعی را جدا از تمایل فرد به استفاده ثبت کنید.",
        "بعد از یک رفتار مشخص سؤال کنید و انتخاب روش قدیمی را هم داده معتبر بدانید.",
        "برای رفع یک مانع، فقط یک تغییر روشن در مسیر کار ایجاد کنید.",
        "زمان ثبت گزارش را همراه با نقص اطلاعات، اصلاح‌ها و تماس پیگیری بسنجید.",
        "پیش از جمع‌بندی، شرط ادامه یا توقف و مسئول تصمیم را مشخص کنید."
      ],
      "advice": [
        "برای آزمون بعدی برگه‌ای با ستون‌های موقعیت، روش انتخاب‌شده، زمان، مانع و کیفیت گزارش آماده کنید.",
        "ثبت اطلاعات را به حد لازم محدود کنید و رضایت افراد را پیش از مشاهده بگیرید.",
        "در جلسه پایان هفته یک تصمیم بگیرید: گسترش محدود آزمایش، اصلاح یک مانع یا توقف مسیر."
      ]
    },
    "en": {
      "paragraphs": [
        "Technical usefulness alone does not secure adoption; how using a product looks to other people also matters. The essay considers the Segway through that lens. The following is an independent exercise for a fictional technician-reporting product. Its scenario, workflow, and measurements are proposals here, not cases described by the original author.",
        "A technician must record a fault, completed work, and parts used after each visit. Voice entry works in an office demonstration, yet technicians avoid it at customer premises. Possible reasons include noise, sensitive details, or concern that speaking into a phone will look like a personal call. Run a small voluntary trial for one type of service visit. With consent, record whether voice entry was feasible, which method the technician chose, completion time, and the specific obstacle. Ask about the observed incident afterward. Choosing the existing text method is useful evidence, not employee failure.",
        "Change one obstacle at a time. If speaking in front of a customer is the problem, test a brief text entry on site followed by optional voice completion after leaving, before the next visit. Operations must decide which fields cannot wait. Keep the previous workflow available and explain that the trial evaluates the tool. Review each report for a clear fault, completed action, and next step. Compare similar visits and count corrections or follow-up questions alongside time saved; faster entry can move work onto another team.",
        "Write the continuation rule before reviewing results: for eligible visits, entry should become faster without increasing incomplete reports or follow-up calls. If it does, extend the trial to a different context. If use stays low, distinguish unavailable opportunities, interface difficulty, and concerns about customer perception. Assign an owner to change the workflow, revise the interface, or stop this experiment. A small voluntary sample guides the next test; it does not establish how every technician will behave."
      ],
      "takeaways": [
        "Test one defined service context with willing participants.",
        "Separate the opportunity to use a feature from willingness to use it.",
        "Change one observed obstacle and preserve an alternative workflow.",
        "Measure report quality and downstream corrections alongside speed.",
        "Agree on a continuation rule and assign the next decision to an owner."
      ],
      "advice": [
        "Use a simple record of context, chosen method, duration, obstacle, and report quality.",
        "End the trial with a decision to extend, revise, or stop, plus a review date."
      ]
    },
    "ar": {
      "paragraphs": [
        "لا تكفي الفائدة التقنية وحدها لتبني المنتج؛ فالصورة التي يتركها استخدامه أمام الآخرين مهمة أيضا. تتناول المقالة جهاز سيغواي من هذه الزاوية. أما التمرين التالي فمستقل ويخص منتجا افتراضيا لتقارير الفنيين. الحالة وخطوات العمل والمقاييس مقترحات هذه المعالجة، وليست تجارب رواها الكاتب الأصلي.",
        "يحتاج الفني بعد كل زيارة إلى تسجيل العطل والعمل المنجز والقطع المستخدمة. ينجح الإدخال الصوتي في عرض داخل المكتب، لكن الفنيين يتجنبونه عند العميل. ربما توجد ضوضاء أو معلومات لا يصح قولها بصوت مرتفع، أو يخشى الفني أن يبدو كأنه يجري مكالمة شخصية. ابدأ تجربة طوعية صغيرة لنوع واحد من الزيارات. بموافقة المشاركين، سجل هل كان استخدام الصوت ممكنا، والطريقة المختارة، ووقت إكمال التقرير، والعائق المحدد. اسأل بعد العمل عن تلك الواقعة. اختيار الكتابة دليل مفيد عن المنتج وليس فشلا من الموظف.",
        "عالج عائقا واحدا في كل مرة. إذا كانت المشكلة التحدث أمام العميل، جرب إدخالا كتابيا مختصرا في الموقع، ثم إكمالا صوتيا اختياريا بعد المغادرة وقبل الزيارة التالية. على مسؤول العمليات تحديد المعلومات التي لا يمكن تأجيلها. احتفظ بالطريقة السابقة ووضح أن التقييم يخص الأداة. ليراجع شخص التقارير وفق معيار ثابت: وضوح العطل والإجراء والخطوة التالية. قارن زيارات متشابهة واحسب التصحيحات وأسئلة المتابعة إلى جانب الوقت؛ فقد تنقل السرعة عبء العمل إلى فريق آخر.",
        "اكتب شرط الاستمرار قبل مراجعة النتائج: تقليل وقت التسجيل في الزيارات المناسبة دون زيادة التقارير الناقصة أو اتصالات المتابعة. إذا تحقق الشرط، انتقل إلى تجربة محدودة في سياق مختلف. وإذا بقي الاستخدام ضعيفا، افصل غياب الفرصة المناسبة عن صعوبة الواجهة وعن القلق من انطباع العميل. عين مسؤولا لاتخاذ قرار بتعديل سير العمل أو الواجهة أو إيقاف التجربة. تساعد عينة طوعية صغيرة على اختيار الاختبار التالي، لكنها لا تثبت سلوك جميع الفنيين."
      ],
      "takeaways": [
        "حدد نوع زيارة واحدا واختبره مع مشاركين راغبين.",
        "افصل توفر فرصة الاستخدام عن رغبة الشخص في الاستخدام.",
        "عالج عائقا واحدا واحتفظ بمسار عمل بديل.",
        "قس جودة التقارير والتصحيحات اللاحقة إلى جانب السرعة.",
        "اتفق مسبقا على شرط الاستمرار ومسؤول القرار التالي."
      ],
      "advice": [
        "جهز سجلا بسيطا للسياق والطريقة والوقت والعائق وجودة التقرير.",
        "اختم التجربة بقرار توسيع أو تعديل أو إيقاف، مع موعد للمراجعة."
      ]
    }
  },
  "Holding a Program in One's Head": {
    "fa": {
      "paragraphs": [
        "وقتی سازنده تصویر منسجمی از برنامه در ذهن دارد، تغییر دادن آن آسان‌تر می‌شود؛ وقفه‌ها می‌توانند این فهم را از بین ببرند. این برداشت کوتاه از مقاله، نقطه شروع تمرین مستقل زیر است: یک تیم فرضی نرم‌افزار نوبت‌دهی می‌خواهد امکان جابه‌جایی نوبت را اضافه کند. مسئله مدیریتی ما این است که چگونه پیش از تحویل، اختلاف برداشت درباره رفتار محصول را آشکار کنیم. مثال، روش اجرا و معیارهای زیر پیشنهاد این نوشته‌اند و گزارش تجربه نویسنده اصلی نیستند.",
        "در این مثال، فروش وعده داده مشتری بتواند زمان نوبت را عوض کند، اما پشتیبانی می‌داند بعضی خدمات به اتاق و تجهیز مشترک وابسته‌اند. برنامه‌نویس فقط آزاد بودن تقویم کارشناس را بررسی کرده است. هر سه نفر ممکن است کار خود را درست انجام داده باشند، ولی محصول هنوز می‌تواند دو رزرو ناسازگار بسازد. پیش از افزودن گزینه تازه، یک مسیر کامل را روی کاغذ دنبال کنید: درخواست تغییر، بررسی ظرفیت، ثبت زمان تازه و اطلاع‌رسانی. کنار هر مرحله بنویسید چه چیزی باید پیش از رفتن به مرحله بعد درست باشد و چه کسی می‌تواند درباره استثنا تصمیم بگیرد.",
        "برای گفت‌وگو از چند پرونده ساختگی استفاده کنید تا اطلاعات مشتری لازم نباشد. یک پرونده عادی، یک درخواست هم‌زمان برای آخرین ظرفیت و یک انصراف هنگام تغییر زمان کافی است تا بحث از عبارت مبهم «نوبت قابل ویرایش باشد» فاصله بگیرد. از محصول، پشتیبانی و مهندسی بخواهید پیش از جلسه، نتیجه مورد انتظار هر پرونده را جدا بنویسند. اختلاف پاسخ‌ها را به‌عنوان نقص فردی گزارش نکنید؛ آن‌ها پرسش‌های باز درباره قاعده محصول هستند. برای هر اختلاف مشخص کنید تصمیم لازم است، اطلاعات کم است یا رفتار موجود نرم‌افزار باید بررسی شود.",
        "سپس فقط یک اختلاف را برای اصلاح انتخاب کنید. فرض کنیم هنوز روشن نیست در صورت پرشدن زمان جدید، نوبت قبلی حفظ می‌شود یا نه. مسئول محصول باید قاعده را تعیین کند و مسئول پیاده‌سازی اثر آن را بر پیام خطا و داده ذخیره‌شده بررسی کند. درخواست‌های تازه درباره ظاهر صفحه را در فهرستی جدا ثبت کنید تا معیار پذیرش این تغییر وسط کار عوض نشود. زمان محدودی برای بازبینی مشترک بگذارید و خروجی را به نتیجه سه پرونده وصل کنید؛ تعداد جلسه یا تعداد کارهای بسته‌شده نشان نمی‌دهد قاعده درست اجرا شده است.",
        "پس از اصلاح، فردی که تغییر را ننوشته همان پرونده‌ها را اجرا کند و نتیجه دیده‌شده را کنار نتیجه مورد انتظار بگذارد. اگر نیاز به توضیح شفاهی سازنده دارد، آن توضیح را ثبت کنید؛ شاید پیام محصول یا تعریف قاعده هنوز کافی نیست. زمان صرف‌شده برای اصلاح خطا را از زمان صرف‌شده برای تصمیم تازه جدا نگه دارید. این تفکیک کمک می‌کند مدیر بداند تأخیر از نقص اجرا آمده یا از تصمیمی که دیر گرفته شده است. یک هفته داده برای حکم کلی درباره بهره‌وری تیم کافی نیست، اما می‌تواند علت یک دوباره‌کاری مشخص را روشن کند.",
        "در پایان، یک یادداشت کوتاه همراه تغییر نگه دارید: قاعده پذیرفته‌شده، پرونده‌های بررسی‌شده، پرسش باز و مسئول بازبینی بعدی. اگر آزمایش نشان داد تیم بر سر ظرفیت توافق ندارد، افزودن قابلیت‌های دیگر را به حل همان ابهام وابسته کنید. اگر قاعده روشن و رفتار درست بود، تغییر را طبق روال انتشار تیم پیش ببرید. معیار موفقیت این تمرین، امکان توضیح و بررسی یک تصمیم محصول توسط نفر بعدی است. هدف اجرایی هفته آینده را نیز محدود نگه دارید: پیدا کردن یک اختلاف برداشت پیش از آنکه به شکایت مشتری یا اصلاح عجولانه تبدیل شود."
      ],
      "takeaways": [
        "مسیر تغییر نوبت را مرحله‌به‌مرحله بنویسید و شرط عبور از هر مرحله را مشخص کنید.",
        "برای کشف اختلاف برداشت، پاسخ افراد به پرونده‌های ساختگی را پیش از جلسه جدا بگیرید.",
        "ابهام قاعده، کمبود اطلاعات و نقص پیاده‌سازی را جدا ثبت کنید.",
        "یک اختلاف را انتخاب کنید و مسئول تصمیم و مسئول اجرای آن را مشخص کنید.",
        "نتیجه مورد انتظار را با مشاهده فردی غیر از سازنده مقایسه کنید.",
        "زمان اصلاح خطا را از زمان تصمیم‌گیری تازه جدا بسنجید."
      ],
      "advice": [
        "برای بازبینی بعدی سه پرونده آماده کنید: تغییر عادی، رقابت بر سر ظرفیت و انصراف میان کار.",
        "کنار هر پرسش باز، نام نقش مسئول و موعد پاسخ را بنویسید.",
        "یادداشت قاعده و نتیجه بررسی را در همان محل پیگیری تغییر نگه دارید."
      ]
    },
    "en": {
      "paragraphs": [
        "A coherent mental model makes a program easier to change; interruptions can disrupt that understanding. This short adaptation introduces an independent exercise for a fictional appointment-software team. Its workflow and measures are proposals of this article, not examples reported by the original author. The team wants to let customers reschedule appointments. Before delivery, it needs to discover whether sales, support, and engineering expect the same behavior.",
        "Sales has promised editable appointments, while support knows that some services share a room or equipment. An engineer checks only the staff calendar. Map the request from the proposed time through capacity checks, saving, and notification. For each step, record what must remain true. Ask each role to predict the outcome of three invented cases independently: a normal change, competing requests for the final slot, and cancellation midway through a change. Compare answers before discussing implementation; an unexplained difference is an open product question.",
        "Choose one difference to resolve. If the new slot becomes unavailable, should the old appointment remain? Assign someone to decide the rule and someone to implement it. Keep unrelated display requests outside this change’s acceptance criteria. Have a person who did not write the change run the cases and record actual versus expected outcomes, including any verbal help needed. Separate time spent repairing an implementation error from time spent settling a newly discovered policy question.",
        "Keep a brief decision record with the accepted rule, checked cases, open question, and next review owner. If capacity rules remain disputed, resolve that dependency before expanding the feature. If behavior matches the agreed rule, use the team’s normal release process. This exercise should produce one reviewable decision and an explanation of one source of rework. A week of observations is not enough to rank team productivity; it can still reveal a misunderstanding before customers encounter it."
      ],
      "takeaways": [
        "Map the whole customer change and state the condition at every step.",
        "Collect independent predictions for invented cases before the review.",
        "Assign decision and implementation ownership for one unresolved rule.",
        "Compare observed outcomes with expectations using a reviewer other than the author.",
        "Separate defect repair from time spent making a new product decision."
      ],
      "advice": [
        "Prepare normal, capacity-conflict, and interrupted-change cases.",
        "Keep the rule and review evidence with the work item."
      ]
    },
    "ar": {
      "paragraphs": [
        "يسهل تعديل البرنامج عندما يملك صانعه تصورا مترابطا عنه، وقد تقطع المقاطعات هذا الفهم. تمهد هذه المعالجة الموجزة لتمرين مستقل يخص فريقا افتراضيا لبرنامج مواعيد. الخطوات والمقاييس هنا اقتراحات هذه المقالة، وليست حالات نقلها الكاتب الأصلي. يريد الفريق السماح للعميل بتغيير موعده، ويحتاج قبل التسليم إلى معرفة ما إذا كانت المبيعات والدعم والهندسة تتوقع السلوك نفسه.",
        "وعدت المبيعات بإمكان تعديل الموعد، بينما يعرف الدعم أن بعض الخدمات تتشارك غرفة أو جهازا. يفحص المهندس تقويم الموظف فقط. ارسم مسار الطلب من اقتراح الوقت إلى فحص السعة والحفظ والإشعار، وحدد ما يجب أن يبقى صحيحا عند كل خطوة. اطلب من كل دور توقع نتائج ثلاث حالات مصطنعة على حدة: تعديل عادي، وطلبان على آخر موعد متاح، وإلغاء أثناء التعديل. قارن الإجابات قبل مناقشة التنفيذ؛ الاختلاف غير المفسر سؤال مفتوح عن قاعدة المنتج.",
        "اختر اختلافا واحدا للحسم. إذا لم يعد الوقت الجديد متاحا، فهل يحتفظ العميل بموعده السابق؟ عين مسؤولا عن القاعدة ومسؤولا عن تطبيقها، وأبعد طلبات المظهر غير المرتبطة عن شروط قبول هذا التغيير. ليختبر الحالات شخص لم يكتب التعديل، ويسجل النتيجة الفعلية بجانب المتوقعة وأي شرح شفهي احتاجه. افصل وقت إصلاح خطأ التنفيذ عن وقت حسم سؤال جديد بشأن سياسة الخدمة، حتى يكون سبب التأخير قابلا للفهم.",
        "احتفظ بمذكرة قرار قصيرة تضم القاعدة المقبولة والحالات المفحوصة والسؤال المفتوح ومسؤول المراجعة التالية. إذا بقي الخلاف حول السعة، فاحسمه قبل توسيع الميزة. وإذا طابق السلوك القاعدة المتفق عليها، فاتبع مسار النشر المعتاد للفريق. ناتج التمرين قرار قابل للمراجعة وتفسير لسبب محدد لإعادة العمل. لا تكفي ملاحظات أسبوع لترتيب إنتاجية الأشخاص، لكنها قد تكشف سوء فهم قبل وصوله إلى العملاء."
      ],
      "takeaways": [
        "ارسم مسار تغيير العميل كاملا وحدد شرط كل خطوة.",
        "اجمع توقعات مستقلة للحالات المصطنعة قبل المراجعة.",
        "عين مسؤول القرار ومسؤول التنفيذ لقاعدة واحدة غير محسومة.",
        "قارن المتوقع بالمشاهد بواسطة مراجع غير صاحب التعديل.",
        "افصل وقت إصلاح العيب عن وقت اتخاذ قرار منتج جديد."
      ],
      "advice": [
        "جهز حالات التعديل العادي وتعارض السعة وانقطاع التعديل.",
        "احتفظ بالقاعدة ودليل المراجعة مع بند العمل."
      ]
    }
  },
  "How To Pick A Startup Idea": {
    "fa": {
      "paragraphs": [
        "ایده مناسب فقط با مقایسه ذهنی پیدا نمی‌شود؛ انتخاب یک مسیر و یادگیری عمیق از مشتری، امکان کشف مسئله بهتر را فراهم می‌کند. این برداشت کوتاه از منبع، نقطه شروع تمرین مستقل زیر است. فرض کنید تیمی میان دو محصول مردد است: ابزار مدیریت مرجوعی فروشگاه و ابزار نوشتن توضیح کالا. برای مقایسه، ابتدا یک سؤال محدود درباره مرجوعی تعریف می‌کنیم: چرا بعضی پرونده‌ها چند روز بدون تصمیم می‌مانند؟ این مثال و روش اجرایی، پیشنهاد این نوشته‌اند و گزارش تجربه نویسنده اصلی نیستند.",
        "پیش از نوشتن برنامه، محدوده پرونده را روشن کنید. در فروشگاه فرضی، «درخواست مرجوعی»، «تأیید درخواست» و «بازپرداخت انجام‌شده» سه رویداد جدا هستند. اگر فقط زمان آخرین پاسخ پشتیبانی را بسنجید، ممکن است مشتری جواب گرفته باشد اما پولش همچنان معطل بماند. با رضایت مسئول فروشگاه، چند پرونده بسته‌شده را بدون اطلاعات هویتی مرور کنید و زمان هر رویداد، فرد مسئول و دلیل توقف را بنویسید. تعداد پرونده‌ها را با ظرفیت مرور تعیین کنید؛ این مرور کوچک، برآورد آماری کل بازار نیست.",
        "برای هر توقف، توضیحی بنویسید که بتوان آن را بررسی کرد. «فرایند بد است» چیزی را روشن نمی‌کند؛ «کارشناس منتظر تأیید سلامت کالا از انبار بوده» قابل پیگیری است. در یک جدول، گفته کارشناس، شاهد موجود و پرسش باز را جدا نگه دارید. ممکن است تیم ابتدا مشکل را نبود اعلان بداند، اما معلوم شود کسی اختیار تأیید ندارد یا سیاست پذیرش کالای بازشده مبهم است. این سه علت به سه مداخله متفاوت نیاز دارند. قبل از پیشنهاد ابزار، مشخص کنید کدام علت در پرونده‌های مرورشده دیده شده و کدام فقط حدس شماست.",
        "آزمایش نخست را به یک مانع مشخص محدود کنید. اگر مسئول تصمیم معلوم نیست، می‌توان برای یک شیفت آزمایشی، مالک هر پرونده و موعد بررسی بعدی را در یک جدول ساده ثبت کرد. مسئول فروشگاه باید این تغییر را بپذیرد و روال بازپرداخت واقعی همان مسیر مجاز قبلی را طی کند. پیش از شروع، معیار را بنویسید: چند پرونده در موعد تعیین‌شده تصمیم روشن گرفته‌اند؟ زمان صرف‌شده برای پیگیری و تعداد ارجاع اشتباه را هم ثبت کنید تا سرعت ظاهری با انتقال کار به دیگران اشتباه نشود. کمک دستی تیم سازنده باید در گزارش قابل مشاهده باشد.",
        "نتیجه آزمایش را به تصمیم محصول وصل کنید. اگر جدول مسئولیت زمان انتظار را کم کرد، هنوز نیاز به ساخت یک سامانه کامل اثبات نشده است؛ شاید همان تغییر روال کافی باشد. اگر پرونده‌ها با وجود مسئول مشخص متوقف ماندند، علت جدید را ثبت کنید و همان آزمایش را بی‌هدف تکرار نکنید. از مسئول عملیات بخواهید بگوید کدام بخش را حاضر است در شیفت بعد هم ادامه دهد و چه هزینه‌ای برای نگهداری آن می‌پذیرد. ادامه استفاده با مسئولیت مشخص، داده متفاوتی از پسندیدن یک نمایش محصول است؛ هر دو را جدا گزارش کنید.",
        "در پایان، یک یادداشت تصمیم بنویسید: سؤال اولیه چه بود، چه پرونده‌هایی بررسی شد، چه چیزی تغییر کرد و چه چیزی هنوز نامعلوم است؟ برای ادامه، تغییر یا پایان آزمایش یک مسئول و موعد بگذارید. همچنین ثبت کنید چه شاهدی می‌تواند انتخاب فعلی را عوض کند؛ مثلاً روشن شود مانع اصلی قرارداد تأمین‌کننده است و ابزار داخلی اختیاری برای حل آن ندارد. انتخاب امروز تعهد به یادگیری در یک محدوده مشخص است. خروجی ارزشمند این تمرین، فهرستی بلند از امکانات نیست؛ توضیحی قابل دفاع برای تصمیم بعدی تیم است."
      ],
      "takeaways": [
        "درخواست، تأیید و بازپرداخت را رویدادهای جدا تعریف کنید و زمان هرکدام را ثبت کنید.",
        "گفته کارشناس، شاهد پرونده و حدس تیم را در ستون‌های جدا نگه دارید.",
        "نبود اعلان، ابهام اختیار و ابهام سیاست را پیش از انتخاب راه‌حل از هم تفکیک کنید.",
        "در آزمایش محدود، مسئول پرونده و موعد تصمیم بعدی را مشخص کنید.",
        "زمان پیگیری و کمک دستی را کنار سرعت تصمیم ثبت کنید تا هزینه پنهان دیده شود.",
        "پیش از ساخت سامانه، بررسی کنید آیا تغییر ساده روال برای ادامه استفاده کافی است."
      ],
      "advice": [
        "شناخت کار مشتری و تحویل محصول را هم‌زمان در چرخه‌های کوتاه پیش ببرید."
      ]
    },
    "en": {
      "paragraphs": [
        "An idea becomes clearer through commitment and deep customer learning, rather than comparison in the abstract. That is the brief source-derived starting point for the independent exercise below. Imagine a team choosing between a returns-management tool and a product-description tool. Investigate a specific returns question first: why do some cases wait several days for a decision? This fictional exercise is our own operating proposal, not a case reported in the source.",
        "Define a request, an approval, and a completed refund as separate events. With the store operator’s permission, review a small set of closed cases without personal customer details. Record event times, owners, and reasons for waiting. Keep staff statements separate from documentary evidence and open questions. A missing notification, missing authority, and an unclear returns policy require different interventions. The cases establish the scope of this review, not a statistical estimate of the market.",
        "Try one bounded change if ownership is the observed obstacle: for one shift, record a named owner and the next review time for each case. Obtain the operator’s agreement and keep refunds on the existing authorized route. Set the outcome before starting: how many cases receive a clear decision by the agreed time? Record follow-up effort, incorrect referrals, and any manual assistance from the builders alongside that result. Faster decisions that transfer more work to another team may be a poor trade.",
        "At review, decide whether to continue the process change, investigate a different obstacle, or end the trial. A useful table does not establish demand for a full software platform; it may already solve the problem. Ask which part the operator will keep using and who will maintain it next shift. Write the evidence, remaining uncertainty, next owner, and review date into a decision note. Include what could reverse the choice, such as finding that supplier contract terms control the delay."
      ],
      "takeaways": [
        "Separate requests, approvals, and completed refunds before measuring waiting time.",
        "Distinguish missing notifications, authority, and policy in the case record.",
        "Log manual assistance and follow-up effort alongside the trial outcome.",
        "Check whether a process change is sufficient before committing to a software platform.",
        "Close the review with a decision owner and evidence that could reverse the choice."
      ],
      "advice": [
        "Alternate customer learning and product delivery in short cycles."
      ]
    },
    "ar": {
      "paragraphs": [
        "تتضح الفكرة عبر الالتزام بمسار والتعلم العميق من العميل، أكثر مما تتضح بالمقارنة المجردة. هذه هي نقطة الانطلاق الموجزة من المصدر للتمرين المستقل التالي. تخيل فريقا يختار بين أداة لإدارة المرتجعات وأداة لكتابة وصف المنتجات. ابدأ بسؤال محدد عن المرتجعات: لماذا تنتظر بعض الملفات أياما قبل اتخاذ قرار؟ هذا المثال وطريقة تنفيذه اقتراح من هذه المعالجة، وليسا تجربة يرويها صاحب المصدر.",
        "عرّف طلب الإرجاع والموافقة عليه وإتمام رد المبلغ كأحداث منفصلة. بإذن مسؤول المتجر، راجع مجموعة صغيرة من الملفات المغلقة بعد إزالة بيانات العملاء الشخصية. سجل وقت كل حدث والمسؤول وسبب الانتظار. افصل أقوال الموظفين عن الأدلة المسجلة والأسئلة المفتوحة. غياب الإشعار وغياب الصلاحية وغموض سياسة الإرجاع مشكلات تستلزم تدخلات مختلفة. تحدد الملفات نطاق المراجعة، ولا تمثل تقديرا إحصائيا للسوق كله.",
        "إذا كان غموض المسؤولية هو العائق المرصود، اختبر تغييرا محدودا خلال وردية واحدة: اسم مسؤول كل ملف وموعد مراجعته التالية في جدول بسيط. اتفق مع مسؤول المتجر على التجربة وأبق رد الأموال ضمن المسار المعتمد. حدد النتيجة مسبقا: كم ملفا حصل على قرار واضح في الموعد المتفق عليه؟ سجل وقت المتابعة والإحالات الخاطئة والمساعدة اليدوية من الفريق بجانب النتيجة؛ فقد تخفي سرعة القرار نقل عبء أكبر إلى فريق آخر.",
        "في المراجعة، اختر استمرار تعديل الإجراء أو فحص عائق آخر أو إنهاء التجربة. نجاح الجدول لا يثبت الحاجة إلى منصة برمجية كاملة؛ ربما يكفي هذا التعديل. اسأل المسؤول أي جزء سيواصل استخدامه ومن سيتولى صيانته في الوردية التالية. اكتب الدليل وما بقي مجهولا والمسؤول التالي وموعد المراجعة في مذكرة قرار. أضف ما قد يغير الاختيار، مثل اكتشاف أن شروط عقد المورد هي التي تتحكم في التأخير."
      ],
      "takeaways": [
        "افصل طلب الإرجاع والموافقة ورد المبلغ قبل قياس الانتظار.",
        "ميز غياب الإشعار والصلاحية والسياسة في سجل الحالة.",
        "سجل المساعدة اليدوية ووقت المتابعة بجانب نتيجة التجربة.",
        "افحص كفاية تعديل الإجراء قبل الالتزام ببناء منصة برمجية.",
        "اختم المراجعة بمسؤول قرار ودليل يمكن أن يغير الاختيار."
      ],
      "advice": [
        "اربط تعلم احتياجات العميل بتسليم المنتج في دورات قصيرة."
      ]
    }
  },
  "Key Startup Metrics": {
    fa: {
      paragraphs: [
        "معیارها برای پر کردن داشبورد نیستند؛ ابزار دیدن و انتخاب‌کردن‌اند. برداشت آزاد این نوشته از راهنمای تام بلامفیلد در کتابخانه Y Combinator یک پرسش ساده دارد: اگر امروز فقط چند عدد در اختیار تیم باشد، کدام عدد به تصمیم بعدی کمک می‌کند؟ عدد بزرگ بدون تعریف، بازه زمانی و مسئول، بیشتر از آنکه اطلاعات بدهد، بهانه‌ای برای داستان‌سازی است.",
        "برای بیشتر کسب‌وکارهای اشتراکی، درآمد، burn و runway نقطه شروع مناسبی هستند. درآمد نشان می‌دهد مشتری برای چه چیزی پول می‌دهد؛ burn مقدار خالص نقدینگی مصرف‌شده در یک ماه است؛ runway نشان می‌دهد با موجودی و burn فعلی چند ماه فرصت داریم. این سه عدد را در گزارش مدیران ابتدای صفحه بگذارید و تعریفشان را ثابت نگه دارید. اگر یک ماه gross و ماه بعد net را گزارش کنید، تغییر ظاهری عدد جای تغییر واقعی را می‌گیرد.",
        "بعد از این پایه، ماندگاری را به تفکیک cohort بررسی کنید. از صد مشتری که در یک ماه شروع کرده‌اند چند نفر در ماه‌های بعد هنوز فعال یا پرداخت‌کننده‌اند؟ میانگین کلی می‌تواند افت یک گروه تازه را پنهان کند، پس گروه‌ها را با تاریخ شروع و نوع مشتری جدا کنید. برای محصول مصرفی ممکن است کاربر فعال معیار اصلی باشد؛ برای محصول سازمانی، درآمد تکرارشونده و تعداد حساب‌های در حال استفاده تصویر دقیق‌تری می‌دهد.",
        "هر معیار باید صاحب، منبع داده و دوره گزارش داشته باشد. اگر تیم برای تهیه عدد مجبور است چند فایل دستی را به هم بچسباند، اول یک تعریف کوچک و قابل تکرار بسازید؛ داشبورد پیچیده مشکل داده بی‌کیفیت را حل نمی‌کند. در کنار عدد نتیجه، یک عدد توضیح‌دهنده هم نگه دارید: افزایش ثبت‌نام بدون فعال‌شدن، یا رشد ارزش تراکنش بدون رشد درآمد، ممکن است فقط ظاهر پیشرفت باشد.",
        "از دو افراط دوری کنید: گزارش‌نکردن عدد بد و ساختن صدها معیار برای هر تصمیم. عدد ضعیف اگر بالای گزارش باشد، گفت‌وگو را به مسئله واقعی برمی‌گرداند و runway را قابل مدیریت می‌کند. در مقابل، معیارهای زیاد به تیم اجازه می‌دهند هر بار عدد مناسب داستان خود را انتخاب کند. یک جلسه هفتگی را به سه پرسش محدود کنید: چه چیزی تغییر کرده، چرا تغییر کرده، و این هفته کدام آزمایش یا تصمیم باید آن را روشن‌تر کند؟",
        "در پایان هر ماه، معیارها را با تصمیمی که قرار بود پشتیبانی کنند مقایسه کنید. اگر عددی هیچ تصمیمی را تغییر نمی‌دهد، حذف یا کم‌اولویت شود. اگر عددی دائماً محل اختلاف است، تعریف و منبع داده‌اش را مکتوب کنید و یک نفر را مسئول اصلاح آن بگذارید. سلامت استارتاپ از تعداد نمودارها نمی‌آید؛ از این می‌آید که تیم بتواند منابع محدود را به مسئله درست منتقل کند و پیش از تمام‌شدن runway بفهمد چه چیزی باید عوض شود.",
      ],
      takeaways: [
        "درآمد، burn و runway را با تعریف ثابت در ابتدای گزارش مدیران بیاورید.",
        "ماندگاری را بر اساس cohort و نوع مشتری بسنجید، نه فقط با میانگین کل.",
        "برای هر معیار یک صاحب، منبع داده و دوره گزارش مشخص کنید.",
        "ثبت‌نام، فعالیت و پرداخت را از هم جدا کنید تا رشد ظاهری جای سلامت واقعی را نگیرد.",
        "گزارش هفتگی را به تغییر، علت و تصمیم یا آزمایش بعدی محدود کنید.",
        "هر معیاری را که به هیچ تصمیمی وصل نیست حذف یا کم‌اولویت کنید.",
      ],
      advice: [
        "یک صفحه گزارش بسازید که سه عدد مالی و یک جدول cohort در آن ثابت بماند.",
        "برای هر عدد کنار مقدار، بازه زمانی، تعریف و مسئول به‌روزرسانی را بنویسید.",
        "پیش از ساخت داشبورد تازه، یک هفته داده خام را با تصمیم واقعی تیم تطبیق دهید.",
      ],
    },
    en: {
      paragraphs: [
        "Metrics are for seeing and choosing, not for filling a dashboard. This free adaptation of Tom Blomfield's YC guide starts with a practical question: if the team could see only a few numbers today, which ones would change the next decision? A large number without a definition, time window, and owner is an invitation to tell a story rather than evidence.",
        "For many subscription businesses, revenue, burn, and runway are a useful base. Revenue shows what customers pay for; burn is the net cash consumed in a month; runway is the time the current cash balance can support the current burn. Put those three numbers at the top of the operating update and keep their definitions stable. Switching between gross and net can create apparent progress where none exists.",
        "Then inspect retention by cohort. Of the customers who started in one month, how many are still active or paying later? A single average can hide a weak new cohort, so segment by start date and customer type. An early consumer product may watch active users; a B2B product may need recurring revenue and active accounts. The right metric follows the business model and the decision it must support.",
        "Every metric needs an owner, a data source, and a reporting period. If producing a number requires stitching together several manual files, first create a small repeatable definition; a complex dashboard cannot repair unreliable data. Keep one explanatory measure beside the outcome measure. More signups without activation, or higher transaction value without more revenue, can be a change in appearance rather than health.",
        "Avoid both hiding a bad number and tracking hundreds of numbers. A visible weak metric brings the conversation back to the constraint and makes runway manageable. Too many metrics let each meeting select the number that fits its preferred story. Limit the weekly review to three questions: what changed, why did it change, and what decision or experiment will make the next change clearer?",
        "At month end, compare each metric with the decision it was meant to support. Drop or demote metrics that never change a decision. When a number is disputed, document its definition and source and assign someone to repair the data. Startup health does not come from more charts; it comes from moving limited resources toward the right problem before runway is gone.",
      ],
      takeaways: [
        "Put revenue, burn, and runway at the top of the operating update with stable definitions.",
        "Review retention by cohort and customer type instead of relying on one average.",
        "Give every metric an owner, source, and reporting period.",
        "Separate signups, activation, usage, and payment so apparent growth is testable.",
        "Use the weekly review to connect a change and its cause to one next decision.",
        "Drop metrics that never influence a decision.",
      ],
      advice: [
        "Keep one page with the three financial numbers and a fixed cohort table.",
        "Write the definition, time window, and owner beside every reported value.",
        "Before building a new dashboard, match one week of raw data to a real team decision.",
      ],
    },
    ar: {
      paragraphs: [
        "المقاييس وسيلة للرؤية واتخاذ القرار، وليست طريقة لملء لوحة معلومات. تبدأ هذه المعالجة الحرة لدليل توم بلومفيلد في مكتبة Y Combinator بسؤال عملي: لو أمكن للفريق رؤية بضعة أرقام فقط اليوم، فأيها سيغير القرار التالي؟ الرقم الكبير بلا تعريف وفترة زمنية ومسؤول يتحول إلى مادة لرواية مريحة بدل أن يكون دليلا.",
        "بالنسبة إلى كثير من الأعمال القائمة على الاشتراك، يشكل الإيراد والحرق النقدي والمدى المالي نقطة بداية مفيدة. يوضح الإيراد ما الذي يدفع العملاء مقابله، ويبين الحرق صافي النقد المستهلك خلال شهر، ويقدر المدى المالي عدد الأشهر التي يسمح بها الرصيد الحالي مع الحرق الحالي. ضع هذه الأرقام الثلاثة في أعلى التقرير التشغيلي وحافظ على تعريفاتها؛ فالتبديل بين الإجمالي والصافي قد يصنع تقدما ظاهريا.",
        "بعد ذلك افحص الاحتفاظ بحسب مجموعة البداية. من العملاء الذين بدأوا في شهر معين، كم بقي نشطا أو دافعا في الأشهر التالية؟ قد يخفي المتوسط الواحد ضعف مجموعة جديدة، لذلك افصل المجموعات حسب تاريخ البدء ونوع العميل. قد تراقب الشركة الاستهلاكية المستخدمين النشطين، بينما تحتاج شركة الأعمال إلى الإيراد المتكرر والحسابات المستخدمة. المقياس الصحيح يتبع نموذج العمل والقرار المطلوب.",
        "يحتاج كل مقياس إلى مسؤول ومصدر بيانات وفترة تقرير. إذا تطلب استخراج الرقم جمع ملفات يدوية، فابدأ بتعريف صغير قابل للتكرار؛ لوحة معقدة لا تصلح بيانات غير موثوقة. احتفظ بمقياس يفسر النتيجة إلى جانب مقياس النتيجة نفسها. زيادة التسجيل بلا تفعيل، أو ارتفاع قيمة المعاملة بلا زيادة الإيراد، قد تكون تغيرا في المظهر لا في الصحة.",
        "تجنب إخفاء الرقم الضعيف وتتبع مئات الأرقام في الوقت نفسه. الرقم الضعيف الظاهر يعيد النقاش إلى القيد الحقيقي ويجعل المدى المالي قابلا للإدارة. أما كثرة المقاييس فتسمح باختيار الرقم الذي يخدم قصة الاجتماع. احصر المراجعة الأسبوعية في ثلاثة أسئلة: ما الذي تغير، ولماذا تغير، وما القرار أو التجربة التي ستوضح التغير التالي؟",
        "في نهاية الشهر، قارن كل مقياس بالقرار الذي كان يفترض أن يدعمه. احذف أو خفّض أولوية المقياس الذي لا يغير أي قرار. وعندما يختلف الفريق حول رقم، اكتب تعريفه ومصدره وحدد مسؤولا لإصلاح البيانات. صحة الشركة الناشئة لا تأتي من كثرة الرسوم؛ بل من نقل الموارد المحدودة إلى المشكلة الصحيحة قبل نفاد المدى المالي.",
      ],
      takeaways: [
        "ضع الإيراد والحرق والمدى المالي في أعلى التقرير بتعريفات ثابتة.",
        "راجع الاحتفاظ بحسب مجموعة البداية ونوع العميل بدلا من متوسط واحد.",
        "حدد مسؤولا ومصدرا وفترة تقرير لكل مقياس.",
        "افصل التسجيل والتفعيل والاستخدام والدفع حتى يمكن اختبار النمو الظاهري.",
        "اربط المراجعة الأسبوعية بالتغير وسببه وقرار تال واحد.",
        "احذف المقياس الذي لا يؤثر في أي قرار.",
      ],
      advice: [
        "احتفظ بصفحة واحدة تضم الأرقام المالية الثلاثة وجدول مجموعات ثابتا.",
        "اكتب التعريف والفترة والمسؤول بجانب كل قيمة في التقرير.",
        "قبل بناء لوحة جديدة، طابق بيانات أسبوع خام مع قرار حقيقي للفريق.",
      ],
    },
  },
  "A Word to the Resourceful": {
    fa: {
      paragraphs: [
        "توانمندی بنیان‌گذار فقط در عمل دیده نمی‌شود؛ در آمادگی او برای دنبال‌کردن پیامدهای یک حرف، حتی پیامدهای ناخوشایند، هم دیده می‌شود. این ایده مرکزی اقتباس کوتاه حاضر است. شنیدن توصیه به معنی اطاعت از آن نیست. ادامه این متن یک تمرین مستقل درباره بازخورد مشتری است، نه ترجمه کامل مقاله یا روشی که نویسنده اصلی ارائه کرده باشد.",
        "فرض کنید تیمی نرم‌افزار درخواست خرید برای شرکت‌های کوچک ساخته است. در نمایش محصول، مسئول خرید می‌گوید بدون تأیید مدیر مالی نمی‌تواند استفاده را شروع کند. تیم بلافاصله این جمله را به درخواست ساخت یک گردش تأیید چندمرحله‌ای تبدیل می‌کند. اما هنوز معلوم نیست مانع، نبود قابلیت محصول است یا نداشتن اجازه برای ورود اطلاعات شرکت. پیش از افزودن کار به برنامه توسعه، گفته دقیق مشتری را ثبت کنید و برداشت تیم را در ستونی جدا بنویسید. کنار هر برداشت، پرسش بی‌پاسخ را بیاورید؛ مثلا چه چیزی باید تأیید شود و چه کسی اختیار این تصمیم را دارد؟",
        "گام بعدی را یک جلسه فروش دیگر تعریف نکنید. با اجازه مشتری، گفت‌وگویی کوتاه با فرد مسئول ترتیب دهید و از او بخواهید مسیر آخرین درخواست خرید را با اطلاعات حذف‌شده یا نمونه ساختگی توضیح دهد. بپرسید تأیید در کدام نقطه لازم بوده، چه مدرکی بررسی شده و چه چیزی درخواست را متوقف کرده است. هدف این جلسه گرفتن قول خرید نیست؛ باید بتوانید میان مانع استفاده آزمایشی و نیاز واقعی به قابلیت تازه فرق بگذارید. اگر به تصمیم‌گیرنده دسترسی پیدا نکردید، نتیجه را «نامعلوم» ثبت کنید؛ سکوت او نه تأیید فرضیه شماست و نه رد محصول.",
        "حالا دو فرضیه رقیب را روی یک برگه بنویسید. فرضیه اول می‌گوید کاربر بدون مسیر تأیید داخل محصول نمی‌تواند کارش را انجام دهد؛ فرضیه دوم می‌گوید برای ارزیابی اولیه فقط مجوز استفاده از داده ساختگی لازم است. برای بررسی اول، نمونه‌ای غیرعملیاتی از مسیر تأیید را با مسئول فرایند مرور کنید. برای دومی، از همان مسئول بپرسید آیا یک جلسه آزمایشی بدون اتصال به سامانه‌های شرکت مجاز است. این‌ها پیشنهادهای تمرین‌اند، نه دستور اجرای خرید واقعی؛ هیچ تأیید سازمانی نباید دور زده شود. پیش از شروع، زمان بررسی و مشاهده‌ای را که هر فرضیه را ضعیف می‌کند تعیین کنید.",
        "مسئولیت پیگیری را هم بخشی از تصمیم محصول بدانید. یک نفر باید پرسش باز، مسئول پاسخ و تاریخ بازبینی را نگه دارد؛ نه اینکه همه تصور کنند دیگری موضوع را دنبال می‌کند. برای همین تمرین می‌توانید تا پایان هفته فرصت بگذارید و در بازبینی، نتیجه را یکی از سه حالت «شواهد کافی برای نمونه بعدی»، «نیازمند گفت‌وگوی مشخص دیگر» یا «فعلا متوقف» بنامید. این مهلت پیشنهادی برای محدودکردن کار است، نه یک قاعده عمومی فروش. اگر پاسخ نمی‌آید، با احترام پیگیری کنید و بی‌دلیل وعده ساخت قابلیت یا تخفیف ندهید.",
        "جلسه داخلی را با دفاع از تصمیم قبلی تمام نکنید؛ یک یادداشت تصمیم بنویسید که نشان دهد چه چیزی مشاهده شد، کدام برداشت تغییر کرد و چه چیزی هنوز روشن نیست. ممکن است نتیجه، ساخت نمونه تأیید باشد؛ ممکن است فعلا هیچ تغییری در محصول لازم نباشد. یک مشتری هم نماینده کل بازار نیست، پس یافته را به همان نوع سازمان و همان فرایند محدود کنید. خروجی مفید این تمرین، تعداد توصیه‌های پذیرفته‌شده نیست؛ تصمیمی است که همکار دیگری بتواند دلیل، حدود اعتبار و شرط بازنگری آن را بفهمد. برای مشتری نیز خلاصه کوتاهی بفرستید تا سوءبرداشت‌های باقی‌مانده آشکار شود.",
      ],
      takeaways: [
        "گفته دقیق مشتری را از برداشت تیم در دو ستون جدا ثبت کنید.",
        "مشخص کنید تأیید برای خرید واقعی، ورود داده یا فقط ارزیابی اولیه لازم است.",
        "با اجازه مشتری، مسیر یک درخواست گذشته را با مسئول فرایند بررسی کنید.",
        "برای هر فرضیه، مشاهده مخالف و موعد بازبینی بنویسید.",
        "دسترسی‌نداشتن به تصمیم‌گیرنده را نامعلوم ثبت کنید، نه اثبات نیاز به قابلیت.",
        "یک مسئول برای پیگیری تعیین کنید و نتیجه را به همان زمینه مشتری محدود نگه دارید.",
      ],
      advice: [
        "برگه جلسه را با پنج فیلد آماده کنید: گفته، برداشت، پرسش باز، مسئول پیگیری و موعد بازبینی.",
        "نمونه آزمایشی را با داده ساختگی اجرا کنید و مجوزهای سازمان را دور نزنید.",
        "پیش از افزودن قابلیت به برنامه توسعه، یادداشت تصمیم را با یک همکار مرور کنید.",
      ],
    },
    en: {
      paragraphs: [
        "A founder's resourcefulness includes following the implications of feedback, even when those implications are uncomfortable. That is the idea behind this short adaptation; taking advice seriously does not mean obeying it. The procurement-software scenario below is an independent exercise, not a complete translation or a method attributed to the original author.",
        "Imagine a buyer saying that a finance manager must approve use of your software. Before treating this as a request for an approval-workflow feature, separate the customer's statement from your interpretation. Approval might concern a real purchase, entering company data, or merely evaluating the tool. With permission, ask the process owner to walk through a past request using redacted or fictional information. Record where authorization was required and what stopped progress. If that person is unavailable, mark the question unresolved rather than treating silence as evidence for a feature.",
        "Write two competing explanations: the workflow is missing, or a limited evaluation simply needs permission. Review a non-operational workflow mockup to explore the first; ask whether a fictional-data session without company-system connections is permitted to explore the second. Do not bypass organizational approvals or process real purchases. Name an owner, a review date, and an observation that would weaken each explanation before beginning. An end-of-week review is a possible boundary for this exercise, not a general sales benchmark.",
        "At review, choose a bounded outcome: enough evidence for another prototype, one specific follow-up conversation, or a pause. Document the observation, the interpretation that changed, and the remaining uncertainty. Send the customer a brief recap to check for misunderstanding. A single organization's process does not establish market-wide demand. The useful output is a decision another teammate can inspect, including its scope and the evidence that would cause the team to revisit it, rather than a count of suggestions accepted.",
      ],
      takeaways: [
        "Keep customer statements separate from team interpretations.",
        "Clarify whether approval concerns a purchase, data use, or evaluation.",
        "Define a contrary observation and review date for each explanation.",
        "Treat unavailable decision-makers as unresolved evidence.",
        "Assign follow-up ownership and limit conclusions to the observed context.",
      ],
      advice: [
        "Prepare fields for the statement, interpretation, open question, owner, and review date.",
        "Use fictional data and respect the customer's approval process.",
        "Review the decision note with a teammate before scheduling feature development.",
      ],
    },
    ar: {
      paragraphs: [
        "تظهر قدرة المؤسس على التصرف أيضا في استعداده لتتبع نتائج الملاحظات، حتى حين تكون غير مريحة. هذه فكرة المعالجة الموجزة هنا؛ أخذ النصيحة بجدية لا يعني طاعتها. أما المثال التالي عن برنامج مشتريات فهو تمرين مستقل، وليس ترجمة كاملة أو منهجا ينسب إلى الكاتب الأصلي.",
        "تخيل أن مسؤول مشتريات يقول إن استخدام البرنامج يحتاج إلى موافقة المدير المالي. قبل تحويل كلامه إلى طلب لبناء مسار موافقات، افصل العبارة عن تفسير الفريق. قد تتعلق الموافقة بعملية شراء فعلية، أو بإدخال بيانات الشركة، أو بمجرد تقييم الأداة. بعد الحصول على الإذن، اطلب من مسؤول العملية شرح طلب سابق بمعلومات منزوعة التفاصيل الحساسة أو بيانات وهمية. حدد أين لزمت الموافقة وما الذي أوقف الطلب. إذا تعذر الوصول إليه، سجل المسألة غير محسومة؛ غياب الرد ليس دليلا على ضرورة إضافة ميزة.",
        "اكتب تفسيرين متنافسين: إما أن مسار الموافقات ناقص، وإما أن التقييم المحدود يحتاج فقط إلى إذن. لفحص الأول، راجع نموذجا غير تشغيلي للمسار مع المسؤول؛ ولفحص الثاني اسأل إن كانت جلسة ببيانات وهمية ودون اتصال بأنظمة الشركة مسموحة. لا تتجاوز صلاحيات المؤسسة ولا تنفذ مشتريات حقيقية. حدد مسؤولا للمتابعة، وموعد مراجعة، وملاحظة يمكن أن تضعف كل تفسير قبل البدء. نهاية الأسبوع حد مقترح لهذا التمرين وليست معيارا عاما لدورة البيع.",
        "اختم المراجعة بقرار محدود: أدلة تكفي لنموذج آخر، أو محادثة متابعة محددة، أو توقف مؤقت. سجل ما شوهد، والتفسير الذي تغير، وما بقي مجهولا؛ ثم أرسل للعميل خلاصة قصيرة للتحقق من سوء الفهم. عملية مؤسسة واحدة لا تثبت حاجة السوق كله. المخرج المفيد قرار يستطيع زميل مراجعة مبرراته وحدود صلاحيته وما يستدعي إعادة النظر فيه، لا عدد المقترحات المقبولة. وقد تكون النتيجة الصحيحة عدم تغيير المنتج حاليا بدلا من بناء ميزة قبل فهم العائق.",
      ],
      takeaways: [
        "افصل كلام العميل عن تفسير الفريق.",
        "حدد إن كانت الموافقة تخص الشراء أم البيانات أم التقييم.",
        "عين ملاحظة مضادة وموعد مراجعة لكل تفسير.",
        "سجل تعذر الوصول إلى صاحب القرار كمسألة غير محسومة.",
        "عين مسؤولا للمتابعة ولا تعمم النتيجة خارج السياق المرصود.",
      ],
      advice: [
        "جهز حقولا للعبارة والتفسير والسؤال المفتوح والمسؤول وموعد المراجعة.",
        "استخدم بيانات وهمية واحترم مسار الموافقات لدى العميل.",
        "راجع مذكرة القرار مع زميل قبل جدولة تطوير الميزة.",
      ],
    },
  },
  "Early Work": {
    fa: {
      paragraphs: [
        "نسخه ابتدایی یک کار بلندپروازانه ممکن است ضعیف به نظر برسد؛ قضاوت آن با معیار محصول تمام‌شده می‌تواند جلوی ادامه کار را بگیرد. این برداشت کوتاه از مقاله است. ادامه، تمرین مستقلی برای ارزیابی یک ابزار فرضی چاپخانه است، نه ترجمه کامل یا روش تجویزشده نویسنده.",
        "فرض کنید تیم شما برای یک چاپخانه کوچک، تابلویی ساخته که سفارش را از دریافت فایل تا بسته‌بندی دنبال می‌کند. در جلسه اول، رنگ‌ها ناهماهنگ‌اند و بعضی عنوان‌ها طولانی دیده می‌شوند؛ مدیر می‌خواهد پیش از نمایش به کارکنان همه‌چیز دوباره طراحی شود. به‌جای دفاع کلی از محصول، روی کاغذ بنویسید این نسخه دقیقا کدام پرسش را پاسخ می‌دهد: آیا مسئول شیفت بعد می‌تواند بدون تماس با سازنده ابزار بفهمد هر سفارش در چه مرحله‌ای است و اقدام بعدی با چه کسی است؟ ارزیابی این پرسش با ارزیابی زیبایی تابلو یکسان نیست؛ فعلا باید نتیجه هرکدام را جدا ثبت کرد.",
        "برای این تمرین، ده سفارش ساختگی آماده کنید؛ یکی منتظر تأیید فایل باشد، یکی از صف چاپ خارج شده باشد و یکی به بسته‌بندی رسیده باشد. داده واقعی مشتری لازم نیست. از دو همکار که در ساخت ابزار دخیل نبوده‌اند بخواهید وضعیت سفارش‌ها را بخوانند و مسئول اقدام بعدی را مشخص کنند. یکی کار کند و دیگری فقط مشاهده را بنویسد؛ سپس نقش‌ها عوض شوند. پیش از شروع، پاسخ درست هر پرونده را ثبت کنید تا بعدا نتیجه را مطابق انتظار تیم تغییر ندهید. این تعداد نمونه صرفا دامنه تمرین است و معیار عمومی اعتبارسنجی محصول نیست.",
        "هر ایراد را در یکی از سه ستون ثبت کنید: خوانایی و ظاهر، ابهام در وضعیت، یا تحویل اشتباه مسئولیت. ناهماهنگی رنگ را با پنهان شدن سفارش هم‌وزن نکنید. اگر کاربر وضعیت «آماده» را پایان چاپ می‌فهمد ولی تیم آن را آماده تحویل می‌داند، مسئله فقط انتخاب واژه زیباتر نیست؛ دو تعریف عملیاتی با هم تعارض دارند. برای همان وضعیت، شرط ورود و خروج بنویسید و روشن کنید چه کسی مجاز است آن را تغییر دهد. اگر سفارش از دید شیفت بعد ناپدید می‌شود، همان مسیر را پیش از افزودن قابلیت تازه بررسی کنید.",
        "کمک سازنده را نیز جزو داده آزمایش نگه دارید. اگر هنگام مکث کاربر، اعضای تیم محل دکمه یا معنای وضعیت را توضیح می‌دهند، انجام شدن کار را به حساب استفاده مستقل نگذارید. در برگه مشاهده، تعداد سفارش‌های درست تشخیص‌داده‌شده، موارد نیازمند توضیح و موارد مسئولیت نامعلوم را جدا بنویسید. پس از اصلاح یک ابهام، مجموعه دیگری از سفارش‌های ساختگی با همان پیچیدگی آماده کنید تا حفظ کردن پاسخ قبلی با بهبود ابزار اشتباه نشود. هدف این دور مقایسه روشن دو نسخه است؛ هنوز درباره تقاضای بازار یا موفقیت تجاری نتیجه نمی‌گیریم.",
        "جلسه بازبینی را با یک تصمیم محدود تمام کنید. اگر سفارش‌ها مسئول مشخص دارند و بدون راهنمایی پیدا می‌شوند، می‌توانید یک اجرای موازی و تحت نظارت طراحی کنید؛ دفتر جاری چاپخانه در این مرحله همچنان مرجع کار می‌ماند. اگر ابهام باقی است، فقط همان مسیر را اصلاح و دوباره بررسی کنید. مسئول آزمایش، مدت آن و شرط برگشت به روش قبلی را از پیش تعیین کنید؛ مثلا گم شدن وضعیت یک سفارش باید باعث توقف بررسی و تطبیق با دفتر شود. خروجی این تمرین، مجوز عرضه گسترده نیست؛ یک پرونده کوتاه است که معلوم می‌کند چه چیزی بررسی شده، کدام نقص باقی مانده و تصمیم بعدی بر چه مشاهده‌ای تکیه دارد.",
      ],
      takeaways: [
        "پرسش این نسخه را مشخص کنید: آیا شیفت بعد، وضعیت سفارش و مسئول اقدام بعدی را پیدا می‌کند؟",
        "برای تمرین از سفارش ساختگی و پاسخ مرجع ازپیش‌ثبت‌شده استفاده کنید.",
        "ایراد ظاهری، ابهام وضعیت و تحویل اشتباه مسئولیت را جدا بشمارید.",
        "برای هر وضعیت مبهم، شرط ورود و خروج و صاحب اختیار تغییر را بنویسید.",
        "انجام کار با توضیح سازنده را از استفاده مستقل جدا ثبت کنید.",
        "نسخه اصلاح‌شده را با پرونده‌های تازه و هم‌سطح بررسی کنید، نه پاسخ‌های حفظ‌شده.",
        "پیش از اجرای موازی، مرجع جاری، مسئول آزمایش و شرط توقف را تعیین کنید.",
      ],
      advice: [
        "برگه این تمرین را به شناسه سفارش، وضعیت تشخیص‌داده‌شده، مسئول بعدی و کمک دریافتی محدود کنید.",
        "ناظر هنگام انجام کار توضیح ندهد؛ پرسش‌های کاربر را برای گفت‌وگوی پس از تمرین یادداشت کند.",
        "تا پایان تطبیق سفارش‌ها، تابلوی آزمایشی را جایگزین دفتر عملیاتی نکنید.",
      ],
    },
    en: {
      paragraphs: [
        "An ambitious project's initial version can look unimpressive; judging it as finished work can prevent further progress. That is the short adaptation. The following fictional print-shop exercise is an independent application, not a full translation or a procedure attributed to the author.",
        "Imagine a small print shop trying an order board that tracks work from file receipt to packing. Its colors are inconsistent, and a manager wants a redesign before anyone uses it. Give this trial a narrower question: can the next shift identify each order's state and the person responsible for its next action without calling the tool's builder? Prepare ten fictional orders with reference answers recorded before the session. Include a file awaiting approval, an order removed from the printing queue, and a packed order. Have two colleagues unfamiliar with the implementation alternate between operator and observer. Ten cases define this exercise's scope, not a universal validation threshold. Use invented records rather than customer information.",
        "Separate visual issues, ambiguous states, and incorrect responsibility handoffs. If one person reads 'ready' as printing complete and another reads it as ready for collection, write entry and exit conditions for that state and identify who may change it. Record assistance from the builder: an order found after a whispered explanation is not an independent success. Track correctly identified orders, explanations needed, and unresolved ownership separately. After changing one ambiguity, use new cases of comparable complexity so remembered answers do not masquerade as improvement. This comparison concerns the workflow, not market demand or commercial viability.",
        "End the review with a bounded decision. If orders and owners can be found without assistance, plan a supervised parallel trial while keeping the existing shop ledger authoritative. Otherwise, revise the unclear handoff and repeat the exercise. Assign an owner, duration, and rollback trigger before any parallel use; a missing order state should stop the trial for reconciliation with the ledger. The deliverable is a short record of tested behavior, remaining defects, and the observation needed for the next decision, not permission for a broad rollout.",
      ],
      takeaways: [
        "Evaluate whether the next shift can identify order state and next-action ownership.",
        "Prepare fictional orders and reference answers before the session.",
        "Separate appearance, state ambiguity, and responsibility handoff errors.",
        "Record builder assistance separately from independent completion.",
        "Retest with fresh cases of comparable complexity.",
        "Keep the existing ledger authoritative during a supervised parallel trial.",
      ],
      advice: [
        "Use a sheet containing order ID, interpreted state, next owner, and assistance received.",
        "Have the observer save questions for the debrief rather than coaching during the task.",
        "Name a trial owner and reconciliation trigger before parallel use.",
      ],
    },
    ar: {
      paragraphs: [
        "قد تبدو النسخة الأولى من مشروع طموح ضعيفة؛ والحكم عليها بمعيار العمل المكتمل قد يمنع مواصلتها. هذه خلاصة موجزة للمقال. ما يلي تمرين مستقل لتقييم أداة افتراضية لمطبعة، وليس ترجمة كاملة أو إجراء ينسب إلى الكاتب.",
        "تخيل مطبعة صغيرة تجرب لوحة تتابع الطلب من استلام الملف حتى التغليف. ألوانها غير متناسقة، ويريد المدير إعادة تصميمها قبل عرضها على العاملين. حدد سؤالا أضيق للتجربة: هل يستطيع مسؤول الوردية التالية معرفة حالة كل طلب وصاحب الخطوة التالية دون الاتصال بمن بنى الأداة؟ جهز عشرة طلبات وهمية، وسجل الإجابات المرجعية قبل الجلسة. أدرج ملفا ينتظر الاعتماد، وطلبا خرج من قائمة الطباعة، وآخر وصل إلى التغليف. اطلب من زميلين لم يشاركا في البناء تبادل دوري المستخدم والمراقب. هذا العدد يحدد نطاق التمرين فقط، ولا يمثل حدا عاما لإثبات صلاحية المنتج؛ ولا حاجة إلى استخدام بيانات العملاء.",
        "افصل مشكلات المظهر عن غموض الحالة وعن تسليم المسؤولية للشخص الخطأ. إذا فهم أحدهم كلمة «جاهز» على أنها انتهاء الطباعة وفهمها آخر على أنها الاستعداد للتسليم، فاكتب شروط الدخول إلى هذه الحالة والخروج منها ومن يملك صلاحية تغييرها. سجل تدخل صانع الأداة أيضا؛ العثور على طلب بعد شرح شفهي ليس نجاحا مستقلا. احص الطلبات التي فُهمت بصورة صحيحة، والحالات التي احتاجت إلى توضيح، والمسؤوليات التي بقيت مجهولة كل على حدة. بعد تعديل موضع غموض واحد، استخدم حالات جديدة بمستوى تعقيد مماثل حتى لا تختلط الإجابات المحفوظة بتحسن الأداة. هذه المقارنة تخص سير العمل، لا حجم الطلب في السوق أو الجدوى التجارية.",
        "اختم المراجعة بقرار محدود. إذا أمكن العثور على الطلبات وأصحاب المسؤولية دون مساعدة، صمم تجربة موازية تحت الإشراف مع بقاء دفتر المطبعة الحالي مرجعا للعمل. وإلا فعدّل نقطة التسليم غير الواضحة وكرر الفحص. حدد المسؤول والمدة وشرط العودة قبل بدء الاستخدام الموازي؛ مثلا يستدعي اختفاء حالة طلب إيقاف التجربة ومطابقتها مع الدفتر. المخرج المطلوب سجل قصير يبين ما اختُبر، والعيوب المتبقية، والملاحظة اللازمة للقرار التالي، وليس تصريحا بإطلاق واسع.",
      ],
      takeaways: [
        "اختبر قدرة الوردية التالية على معرفة حالة الطلب وصاحب الخطوة المقبلة.",
        "جهز طلبات وهمية وإجابات مرجعية قبل الجلسة.",
        "افصل المظهر وغموض الحالة وأخطاء تسليم المسؤولية.",
        "سجل مساعدة صانع الأداة منفصلة عن إنجاز المهمة باستقلال.",
        "أعد الفحص بحالات جديدة ذات تعقيد مماثل.",
        "أبق دفتر العمل الحالي مرجعا خلال التجربة الموازية الخاضعة للإشراف.",
      ],
      advice: [
        "اجعل ورقة الرصد تشمل معرف الطلب والحالة المفهومة والمسؤول التالي والمساعدة المقدمة.",
        "ليؤجل المراقب الأسئلة إلى المناقشة اللاحقة بدلا من إرشاد المستخدم أثناء المهمة.",
        "حدد مسؤول التجربة وشرط مطابقة السجلات قبل الاستخدام الموازي.",
      ],
    },
  },
  "No Business Plan Survives First Contact With A Customer": {
    fa: {
      paragraphs: [
        "اجرای دقیق برنامه، اعتبار فرض‌های آن را تضمین نمی‌کند. در روایت ایریدیوم، توان فنی نتوانست فاصله میان طرح اولیه و بازار تغییرکرده را جبران کند. این برداشت کوتاه از مقاله است؛ ادامه، یک تمرین مستقل و فرضی برای بازبینی شواهد کسب‌وکار است، نه شرح روش نویسنده یا ترجمه کامل متن. پرسش تمرین روشن است: اگر امروز قرار بود همان تصمیم توسعه را بگیریم، کدام شاهد تازه از آن پشتیبانی می‌کرد؟",
        "فرض کنید خدمتی برای رزرو ساعتی اتاق جلسه ساخته‌اید. چند ماه پیش، مصاحبه‌ها کمبود فضای مناسب برای گروه‌های کوچک را نشان می‌دادند و تیم بر همان اساس در حال افزودن محله‌های تازه است. اما در هفته اخیر، رزروهای تکمیل‌شده کمتر شده‌اند. در این مثال نباید از افت یک هفته نتیجه قطعی بگیرید؛ ابتدا معلوم کنید آیا تقاضای کمتر می‌بینید، ظرفیت قابل رزرو کم شده یا مسیر پرداخت خراب است. این سه مسئله به تصمیم‌های متفاوت نیاز دارند و یک نمودار کلی نمی‌تواند جای تشخیص را بگیرد.",
        "برای جلسه بازبینی، یک برگه کوتاه بسازید و فقط سه فرض را روی آن بیاورید: چه گروهی اتاق می‌خواهد، برای چه نوع جلسه‌ای و در چه بازه‌ای از روز. کنار هر فرض، تاریخ آخرین مشاهده، تعداد درخواست‌های مرتبط و محدودیت داده را ثبت کنید. پاسخ مصاحبه سه ماه پیش را با رزرو انجام‌شده این هفته هم‌وزن نکنید؛ البته رزرو یک مشتری قدیمی هم نماینده تمام بازار نیست. نام و اطلاعات شخصی مشتری لازم نیست؛ شناسه بی‌نام و توضیح مختصر موقعیت برای پیگیری کافی است.",
        "اکنون چند درخواست تکمیل‌شده و چند درخواست رهاشده را با همان تعریف زمانی مقایسه کنید. از مشتری منصرف‌شده درباره آخرین جلسه واقعی بپرسید: جلسه کجا برگزار شد، چه کسی مکان را انتخاب کرد و مانع استفاده از اتاق شما چه بود؟ شاید در این نمونه فرضی، جلسات کوتاه به تماس آنلاین منتقل شده باشند ولی کارگاه‌های نیم‌روزه همچنان فضای حضوری بخواهند. شاید هم فقط ساعت دلخواه در دسترس نبوده باشد. دلیل گفته‌شده مشتری را جدا از تفسیر تیم بنویسید و پاسخ نگرفتن را به حساب رضایت یا بی‌نیازی نگذارید.",
        "پیش از اجاره فضای بیشتر، یک بررسی محدود پیشنهاد کنید: برای یک محله و یک نوع جلسه، دو بازه زمانی مشخص عرضه کنید و از قبل سقف هزینه و روز پایان بررسی را تعیین کنید. تعداد درخواست، رزرو تأییدشده، لغو و استفاده واقعی را جدا نگه دارید؛ تخفیف یا هماهنگی دستی تیم را نیز ثبت کنید تا تقاضای وابسته به کمک پنهان نماند. تعداد نمونه این تمرین برای اثبات بازار کافی نیست؛ هدف، انتخاب پرسش بعدی و جلوگیری از تعهد بزرگ بر پایه داده مبهم است، نه ساختن یک نرخ موفقیت دلخواه.",
        "در پایان، مسئول محصول و عملیات باید یکی از سه تصمیم را با دلیل بنویسند: ادامه بررسی با دامنه فعلی، تغییر مشتری یا موقعیت هدف، یا توقف توسعه تا رفع ابهام. برای فرضی که هنوز نامعلوم است، صاحب پیگیری و تاریخ بازبینی تعیین کنید. اگر رزرو کاهش یافته ولی اتاق‌ها اغلب بسته بوده‌اند، نتیجه درباره تقاضا قابل اتکا نیست؛ ابتدا دسترس‌پذیری را اصلاح کنید. خروجی جلسه یک برنامه قطعی تازه نیست، بلکه تصمیمی محدود با شاهد قابل بررسی و شرط روشن برای تجدیدنظر است.",
      ],
      takeaways: [
        "افت رزرو را به تقاضا، دسترس‌پذیری و خطای مسیر خرید تفکیک کنید.",
        "کنار هر فرض، تاریخ شاهد و محدودیت نمونه را ثبت کنید.",
        "درخواست تکمیل‌شده و رهاشده را در بازه زمانی یکسان بررسی کنید.",
        "دلیل بیان‌شده مشتری را از تفسیر تیم جدا نگه دارید.",
        "پیش از بررسی محدود، سقف هزینه و روز پایان آن را مشخص کنید.",
        "رزرو، لغو و استفاده واقعی را جدا بشمارید و کمک دستی را ثبت کنید.",
        "برای تصمیم توسعه، مسئول و شرط بازبینی تعیین کنید؛ ابهام را پنهان نکنید.",
      ],
      advice: [
        "در تمرین این هفته، فقط سه فرض خدمت رزرو را وارد برگه بازبینی کنید.",
        "پیش از تماس با مشتری، داده‌های هویتی غیرضروری را از پرونده تیم حذف کنید.",
        "اگر مشکل دسترس‌پذیری حل نشده، درباره نبود تقاضا حکم صادر نکنید.",
      ],
    },
    en: {
      paragraphs: [
        "Executing a plan well does not establish that its assumptions remain valid. The Iridium account illustrates technical achievement outlasting its original market logic. That is the short adaptation; the following fictional booking-service exercise is an independent application, not the author's prescribed method or a full translation.",
        "Imagine a service renting meeting rooms by the hour. Interviews several months ago supported expansion, but completed bookings have recently declined. Before attributing the decline to demand, distinguish unavailable rooms from checkout failures and fewer requests. Create a review sheet with three assumptions: the customer group, the meeting purpose, and the required time slot. Attach the date and limits of each observation. An old interview and a completed booking answer different questions; neither alone represents the whole market. Use anonymous case identifiers rather than circulating personal customer details.",
        "Compare completed and abandoned requests from the same period. Ask a departing customer about their last actual meeting: where it happened, who selected the venue, and what prevented this booking. In this fictional case, short meetings might have moved online while half-day workshops still need rooms; alternatively, the desired slot might simply be unavailable. Keep the customer's explanation separate from the team's interpretation. No response is missing evidence, not satisfaction. Offer two defined slots for one meeting type in one neighborhood before committing to more space. Set an expense limit and an end date first.",
        "Record requests, confirmed bookings, cancellations, and actual attendance separately, including discounts and manual coordination. This small exercise cannot establish market size; use it to choose the next question. At review, name an owner and record whether to continue within the same scope, investigate another use case, or pause expansion. If rooms were often unavailable, do not treat low bookings as evidence of absent demand. Specify which observation would reopen the decision and when the unresolved assumption will be checked again.",
      ],
      takeaways: [
        "Separate demand, room availability, and checkout failures before interpreting booking totals.",
        "Date each observation and record its sample limitations.",
        "Compare completed and abandoned requests within the same period.",
        "Track attendance separately from reservations, discounts, and manual assistance.",
        "Assign an owner, expense limit, end date, and review trigger to the exercise.",
      ],
      advice: [
        "Limit this week's review sheet to three booking-service assumptions.",
        "Remove unnecessary personal details before sharing cases with the team.",
      ],
    },
    ar: {
      paragraphs: [
        "إتقان تنفيذ الخطة لا يثبت بقاء افتراضاتها صالحة. توضح قصة إيريديوم أن الإنجاز التقني قد يستمر بعد تغير منطق السوق الأصلي. هذه معالجة موجزة؛ وما يلي تمرين مستقل لخدمة حجز افتراضية، وليس طريقة ينسبها النص إلى الكاتب أو ترجمة كاملة للمقال.",
        "تخيل خدمة لتأجير غرف الاجتماعات بالساعة. دعمت مقابلات قبل أشهر قرار التوسع، لكن الحجوزات المكتملة انخفضت مؤخرا. قبل تفسير الانخفاض بأنه ضعف طلب، افصل بين نقص الغرف المتاحة وتعطل الدفع وتراجع الطلبات نفسها. أنشئ ورقة مراجعة لثلاثة افتراضات: فئة العميل، وغرض الاجتماع، والفترة الزمنية المطلوبة. سجل تاريخ كل ملاحظة وحدود العينة. المقابلة القديمة والحجز المكتمل يجيبان عن سؤالين مختلفين؛ ولا يمثل أي منهما السوق كله منفردا. استخدم معرفات مجهولة للحالات بدلا من تداول معلومات العملاء الشخصية.",
        "قارن الطلبات المكتملة والمتروكة خلال الفترة نفسها. اسأل العميل المنصرف عن آخر اجتماع فعلي: أين انعقد، ومن اختار المكان، وما الذي منع الحجز؟ في هذا المثال قد تكون الاجتماعات القصيرة انتقلت إلى الإنترنت، بينما تحتاج ورش نصف اليوم إلى غرفة؛ وقد تكون المشكلة مجرد عدم توفر الموعد المناسب. افصل كلام العميل عن تفسير الفريق، ولا تعتبر غياب الرد رضا أو غياب حاجة. قبل الالتزام بمساحة إضافية، اعرض فترتين واضحتين لنوع اجتماع واحد في حي واحد، وحدد سقف التكلفة وتاريخ انتهاء الفحص مسبقا.",
        "سجل الطلبات والحجوزات المؤكدة والإلغاءات والحضور الفعلي بصورة منفصلة، مع الخصومات والتنسيق اليدوي. هذا التمرين المحدود لا يثبت حجم السوق؛ غايته اختيار السؤال التالي. عند المراجعة، حدد مسؤولا وسجل قرار الاستمرار بالنطاق نفسه، أو فحص استخدام آخر، أو تعليق التوسع. إذا كانت الغرف غير متاحة كثيرا فلا تستنتج غياب الطلب من قلة الحجوزات. اكتب الملاحظة التي ستدفع إلى إعادة النظر وموعد فحص الافتراض الذي بقي مجهولا، بدلا من تحويل الغموض إلى يقين شكلي.",
      ],
      takeaways: [
        "افصل الطلب وتوفر الغرف وأعطال الدفع قبل تفسير إجمالي الحجوزات.",
        "سجل تاريخ كل ملاحظة وحدود عينتها.",
        "قارن الطلبات المكتملة والمتروكة ضمن الفترة نفسها.",
        "افصل الحضور الفعلي عن الحجز وسجل الخصومات والمساعدة اليدوية.",
        "حدد مسؤولا وسقف تكلفة وتاريخ نهاية وشرطا لإعادة المراجعة.",
      ],
      advice: [
        "اقتصر في ورقة هذا الأسبوع على ثلاثة افتراضات لخدمة الحجز.",
        "احذف التفاصيل الشخصية غير اللازمة قبل مشاركة الحالات مع الفريق.",
      ],
    },
  },
  "How to Work Hard": {
    fa: {
      paragraphs: [
        "سخت کار کردن فقط افزایش ساعت نیست؛ تشخیص کار واقعی، یافتن زمینه‌ای متناسب با علاقه و توانایی، و حفظ کیفیت تلاش هم اهمیت دارند. این برداشت کوتاه از مقاله است، نه ترجمه کامل آن. ادامه، یک تمرین مستقل برای بنیان‌گذار و تیم محصول است: چطور درباره ظرفیت کاری تصمیم بگیریم، بدون اینکه حضور طولانی را با نتیجه اشتباه بگیریم یا هر تأخیری را کم‌کاری بنامیم؟",
        "فرض کنید تیم کوچکی ابزار مدیریت موجودی برای فروشگاه‌ها می‌سازد. مشتری فایل کالاها را وارد می‌کند، اما تعدادی از ردیف‌ها ناپدید می‌شوند و پشتیبانی هر بار فایل را دستی اصلاح می‌کند. تیم می‌تواند آخر هفته را هم صرف پاسخ‌گویی کند و تعداد زیادی درخواست را ببندد، بی‌آنکه تجربه ورود بعدی بهتر شود. در این مثال فرضی، پیش از افزودن ساعت کاری، یک خروجی دقیق تعریف کنید: فایل نمونه یا کامل وارد شود یا ردیف‌های ردشده را با دلیل روشن نشان دهد؛ هیچ ردیفی نباید بی‌خبر حذف شود. این معیار را مسئول محصول و پشتیبانی با هم تأیید کنند.",
        "اکنون مسیر همان مشکل را ثبت کنید، نه فعالیت تمام افراد را. یک نمونه بی‌نام از فایل، تعداد ردیف‌های ورودی، تعداد ردیف‌های پذیرفته‌شده و پیام خطا برای بازتولید کافی است؛ اطلاعات واقعی مشتری را بی‌دلیل در گزارش پخش نکنید. زمان پیدا کردن علت، اصلاح، بازبینی و پاسخ دوباره به مشتری را جدا بنویسید. اگر کار منتظر پاسخ یک نفر مانده، آن را انتظار ثبت کنید، نه زمان اجرای مهندس. چنین جدولی قرار نیست ابزار رتبه‌بندی کارکنان باشد؛ قرار است معلوم کند هزینه این مشکل در کدام مرحله تکرار می‌شود و برای رفع آن چه همکاری‌ای لازم است.",
        "برای نوبت بعدی، تنها یک علت مشخص را هدف بگیرید؛ مثلا تفاوت قالب ستون تعداد در فایل نمونه. اصلاح را با همان فایل و یک فایل سالم بررسی کنید تا حل یک مورد، مسیر قبلی را خراب نکند. اگر مهندس ناچار است وسط بررسی مرتب به پیام‌های پشتیبانی پاسخ دهد، با توافق تیم یک نفر را برای پاسخ‌گویی در آن بازه مشخص کنید و زمان پایان این مسئولیت را هم بنویسید. این جابه‌جایی نقش باید با ظرفیت واقعی سازگار باشد، نه اینکه فشار پنهانی به همکار دیگری منتقل کند. هدف تمرین، تحویل یک اصلاح قابل بررسی است، نه ثبت یک روز ظاهرا شلوغ.",
        "در بازبینی، فقط نپرسید چند کار بسته شد. بپرسید کدام اصلاح دوباره باز شد، کدام بررسی جا افتاد و چه مقدار زمان صرف تعمیر خروجی قبلی شد. اگر خطاهای تازه بیشتر شده‌اند، ابتدا درباره علت گفت‌وگو کنید: آیا معیار پذیرش مبهم بود، دانش لازم در دسترس نبود یا حجم کار از ظرفیت توافق‌شده بیشتر شد؟ از یک روز بد، درباره توانایی فرد حکم ندهید. برای دور بعد فقط یک تغییر انتخاب کنید؛ مثلا محدود کردن تعداد اصلاح‌های هم‌زمان یا روشن کردن مسئول بازبینی. نتیجه را با همان پرونده‌ها مقایسه کنید، نه با جدول حضور افراد.",
        "پایان این تمرین یک تصمیم روشن است: اصلاح تأیید شده و پرونده بسته می‌شود، هنوز شاهد کافی نداریم و آزمون دیگری لازم است، یا باید دامنه کار را عوض کنیم. مسئول تصمیم و تاریخ مراجعه بعدی را کنار آن بنویسید. اگر فایل تازه‌ای برای بررسی وجود ندارد، صریح بگویید نتیجه هنوز معلوم نیست؛ کاهش پیام‌های پشتیبانی به‌تنهایی اثبات رفع خطا نیست. خروجی جلسه می‌تواند فقط یک برگه باشد که نمونه آزمون، معیار پذیرش، زمان بازکاری و تصمیم بعدی را کنار هم قرار می‌دهد. در این مثال، ظرفیت تیم بر مبنای کاری تنظیم می‌شود که واقعا قابل تحویل و بررسی است.",
      ],
      advice: [
        "تمرین پیشنهادی: پیش از شروع اصلاح، یک نمونه بی‌نام و معیار پذیرش آن را آماده کنید.",
        "انتظار برای پاسخ را از زمان اجرای کار جدا ثبت کنید؛ گزارش را به نظارت فردی تبدیل نکنید.",
        "برای بازبینی ظرفیت، یک تغییر محدود انتخاب کنید و مسئول و زمان بررسی بعدی را بنویسید.",
      ],
      takeaways: [
        "برای خطای ورود فایل، تکلیف همه ردیف‌ها باید قابل مشاهده باشد.",
        "تعداد درخواست‌های بسته‌شده را با تعداد اصلاح‌های تأییدشده یکی نگیرید.",
        "زمان رفع علت، بازبینی و بازکاری را در همان پرونده جدا کنید.",
        "اصلاح را هم با فایل مسئله‌دار و هم با یک فایل سالم بسنجید.",
        "مسئول پاسخ‌گویی موقت را با توافق و متناسب با ظرفیت تعیین کنید.",
        "نبود پیام تازه را به‌جای شاهد رفع خطا ننشانید؛ نتیجه نامعلوم را نامعلوم ثبت کنید.",
      ],
    },
    en: {
      paragraphs: [
        "Working hard involves more than adding hours: it requires recognizing worthwhile work, finding a fit with your interests and abilities, and protecting the quality of your effort. That is the brief adaptation. The following product-team exercise is an independent application, not a method supplied by the original essay.",
        "Imagine a small inventory-software team whose import tool silently drops rows from a shop's file. Support repeatedly repairs the file by hand. For this exercise, define one deliverable before allocating more time: every input row must either be imported or rejected with a visible reason. Keep an anonymized example and record input, accepted, and rejected row counts. Log diagnosis, implementation, review, and repeat repairs separately; time waiting for an answer is not implementation time. Track the case, not individual attendance.",
        "Choose one reproducible cause, such as an unexpected quantity-column format. Check the proposed fix against both the failing example and a valid file. If support interruptions prevent completion, agree on temporary response coverage with a named end time and realistic capacity. Do not simply move an unmanageable workload to another teammate. At review, inspect reopened fixes and skipped checks rather than celebrating the number of closed tickets. Discuss whether unclear acceptance criteria, missing knowledge, or excess parallel work contributed before making judgments about individuals.",
        "Finish with a recorded decision: accept the verified repair, request another test, or change the scope. Give the next check an owner and a date. If no new file has been processed, report that the outcome remains unknown; fewer support messages alone do not prove success. A one-page record containing the test case, acceptance rule, rework time, and next decision is enough for this exercise. Change one working arrangement at a time so that the next review has something specific to examine.",
      ],
      advice: [
        "Prepare an anonymized failing example before starting the repair.",
        "Separate waiting from implementation; do not turn the case log into employee surveillance.",
        "Assign temporary support coverage by agreement, with an explicit end time.",
      ],
      takeaways: [
        "Make every imported or rejected row observable.",
        "Track verified repairs separately from closed support tickets.",
        "Test both the failing input and a valid file before accepting a fix.",
        "Record an unknown result honestly and assign the next verification step.",
      ],
    },
    ar: {
      paragraphs: [
        "العمل الجاد ليس مجرد زيادة الساعات؛ فهو يحتاج إلى تمييز العمل الجدير بالجهد، واختيار ما يلائم الاهتمام والقدرة، والحفاظ على جودة المحاولة. هذه معالجة موجزة للفكرة، وليست ترجمة كاملة. أما التمرين التالي لفريق منتج فهو تطبيق مستقل، وليس منهجا يقدمه المقال الأصلي.",
        "تخيل فريقا صغيرا يبني برنامجا لإدارة المخزون، لكن أداة الاستيراد تحذف بعض صفوف ملف المتجر دون تنبيه. يصلح الدعم الملف يدويا في كل مرة. قبل تخصيص وقت إضافي، حدد مخرجا واحدا لهذا التمرين: كل صف يدخل النظام أو يظهر سبب رفضه. احتفظ بعينة منزوعة بيانات العميل وسجل عدد الصفوف الداخلة والمقبولة والمرفوضة. افصل وقت التشخيص والتنفيذ والمراجعة والإصلاح المتكرر؛ انتظار إجابة ليس وقت تنفيذ. تابع تكلفة الحالة ومراحلها، لا حضور الأفراد وانصرافهم.",
        "اختر سببا واحدا يمكن إعادة إنتاجه، مثل صيغة غير متوقعة في عمود الكمية. اختبر الإصلاح بالملف المتعطل وبملف سليم أيضا. إذا كانت رسائل الدعم تقطع التنفيذ باستمرار، اتفق على مسؤول مؤقت للرد ووقت واضح لانتهاء هذه المسؤولية، ضمن قدرته الفعلية. لا تنقل عبئا غير محتمل إلى زميل آخر. في المراجعة، افحص الإصلاحات التي أعيد فتحها والفحوص التي لم تنفذ، بدلا من الاكتفاء بعدد الطلبات المغلقة. ناقش غموض معيار القبول أو نقص المعرفة أو كثرة العمل المتزامن قبل الحكم على الأشخاص.",
        "اختم بقرار مكتوب: قبول الإصلاح بعد التحقق، أو طلب اختبار إضافي، أو تغيير نطاق المهمة. حدد مسؤول الفحص التالي وتاريخه. إذا لم يعالج النظام ملفا جديدا بعد، فاكتب أن النتيجة غير معروفة؛ انخفاض رسائل الدعم وحده لا يثبت زوال الخلل. تكفي لهذا التمرين ورقة تضم عينة الاختبار ومعيار القبول ووقت إعادة العمل والقرار التالي. غير ترتيبا واحدا في كل دورة، حتى تكون المراجعة التالية قادرة على فحص تغيير محدد بدلا من مقارنة الانطباعات.",
      ],
      advice: [
        "جهز عينة فشل منزوعة بيانات العميل قبل بدء الإصلاح.",
        "افصل الانتظار عن التنفيذ، ولا تحول سجل الحالة إلى مراقبة للموظفين.",
        "اتفق على تغطية مؤقتة للدعم مع وقت انتهاء واضح.",
      ],
      takeaways: [
        "اجعل مصير كل صف مستورد أو مرفوض قابلا للملاحظة.",
        "افصل الإصلاحات المتحقق منها عن طلبات الدعم المغلقة.",
        "اختبر الملف المتعطل وملفا سليما قبل قبول الإصلاح.",
        "سجل النتيجة المجهولة بوضوح وحدد مسؤول التحقق التالي.",
      ],
    },
  },
  "How to Convince Investors": {
    fa: {
      paragraphs: [
        "فکر مرکزی مقاله این است که ارائه خوب جای کسب‌وکار قابل دفاع را نمی‌گیرد؛ بنیان‌گذار باید ابتدا دلیل ارزشمندبودن شرکتش را بفهمد و سپس آن را روشن توضیح دهد. ادامه این نوشته یک تمرین مستقل برای آماده‌سازی شواهد است، نه ترجمه کامل مقاله یا دستورالعمل منتسب به نویسنده. این تمرین را می‌توان پیش از گفت‌وگوی جذب سرمایه اجرا کرد تا اعضای تیم بدانند هر عدد از کجا آمده، چه چیزی را نشان می‌دهد و درباره چه چیزی هنوز نمی‌توان نتیجه گرفت.",
        "فرض کنید تیمی نرم‌افزار ثبت سفارش برای کارگاه‌های کوچک ساخته و می‌خواهد در ارائه بنویسد «هشت مشتری فعال داریم». پیش از طراحی نمودار، همین جمله را باز کنید: آیا منظور هشت حساب ساخته‌شده است، هشت کارگاه با یک سفارش آزمایشی، یا هشت کارگاه که سفارش واقعی هفته گذشته را ثبت کرده‌اند؟ برای این تمرین، یک تعریف ثابت انتخاب کنید؛ مثلا کارگاهی که در هفته مورد بررسی دست‌کم یک سفارش واقعی را تا مرحله تأیید پیش برده است. این تعریف پیشنهادی متناسب با مثال است، نه استاندارد عمومی موفقیت. تاریخ بازه و تعداد کل کارگاه‌های دعوت‌شده را نیز کنار عدد بیاورید تا مخرج کسر پنهان نماند.",
        "در مرحله بعد، سهم محصول را از کمک تیم جدا کنید. ممکن است در یکی از کارگاه‌ها بنیان‌گذار سفارش‌ها را از پیام‌رسان به نرم‌افزار منتقل کرده باشد و در دیگری مسئول کارگاه خودش کار را انجام داده باشد. هر دو تجربه اطلاعات دارند، اما یک چیز را ثابت نمی‌کنند. جدولی ساده بسازید که برای هر کارگاه، نوع سفارش، مرحله تکمیل‌شده و دقیقه‌های دخالت تیم را نشان دهد. نام مشتری و جزئیات سفارش را در نسخه ارائه حذف کنید؛ برای بررسی داخلی هم فقط داده لازم را با دسترسی محدود نگه دارید. هدف، ساخت انبار داده تازه نیست؛ هدف این است که یک عدد تجمیعی تفاوت تجربه‌ها را پنهان نکند.",
        "اکنون یک پرونده را از ابتدا تا انتها بازبینی کنید. فردی غیر از تهیه‌کننده گزارش باید بتواند از عدد نهایی به رخداد ثبت‌شده برسد و همان نتیجه را به دست آورد. اگر سفارش لغو شده، دوبار ثبت شده یا فقط برای نمایش ساخته شده است، تکلیف آن را با همان تعریف اولیه روشن کنید. در مثال ما، نتیجه ممکن است این باشد که از هشت کارگاه، فقط سه کارگاه سفارش واقعی داشته‌اند و دو مورد به کمک تیم نیاز داشته است. این اعداد صرفا فرضی‌اند. کار مفید این نیست که عنوان نمودار را عوض کنیم تا عدد بزرگ‌تر بماند؛ باید معلوم شود کدام تجربه را باید دوباره مشاهده کرد.",
        "برای دور بعد، یک سؤال محدود انتخاب کنید: آیا همان کارگاهی که به ورود دستی اطلاعات نیاز داشت، می‌تواند سفارش بعدی را با راهنمای کوتاه خودش ثبت کند؟ مسئول آزمون، زمان بررسی و سقف کمک مجاز را پیش از شروع بنویسید. اگر سفارش تازه‌ای رخ نداد، نبود فرصت استفاده را از ناتوانی در استفاده جدا کنید. اگر کار متوقف شد، محل توقف را ثبت کنید و همان یک مرحله را تغییر دهید. این آزمایش کوچک نه اندازه بازار را اثبات می‌کند و نه نتیجه جذب سرمایه را پیش‌بینی؛ فقط کمک می‌کند درباره استقلال استفاده از محصول جمله دقیق‌تری داشته باشید.",
        "خروجی جلسه آمادگی را به یک برگه محدود کنید: ادعای فعلی، تعریف سنجه، شاهد قابل بازبینی، محدودیت مشاهده و آزمون بعدی. برای نمونه بنویسید «سه کارگاه سفارش واقعی ثبت کردند؛ دو کارگاه کمک گرفتند؛ هفته بعد استقلال ثبت سفارش را دوباره بررسی می‌کنیم». یک نفر مسئول به‌روزرسانی برگه باشد تا نسخه اسلاید و گزارش داخلی از هم فاصله نگیرند. پیش از هر ارائه، فقط تغییرات از آخرین نسخه را مرور کنید. با این روش پیشنهادی، آماده‌سازی جلسه به تولید اسلاید بیشتر ختم نمی‌شود؛ یک ابهام مشخص در محصول به کار بعدی تیم تبدیل می‌شود.",
      ],
      advice: [
        "اعتمادبه‌نفس نمایشی را جای شناخت واقعی نگذارید.",
        "پاسخ نامعلوم را با حدس قطعی پر نکنید؛ راه بررسی را بگویید.",
      ],
      takeaways: [
        "برای «کارگاه فعال» یک رفتار قابل مشاهده و بازه زمانی ثابت تعریف کنید.",
        "تعداد دعوت‌شده‌ها را کنار تعداد استفاده‌کننده‌ها بیاورید.",
        "دقیقه‌های کمک تیم را جدا از تکمیل سفارش ثبت کنید.",
        "از هم‌تیمی دیگری بخواهید یک عدد را از روی رخداد اولیه بازسازی کند.",
        "سفارش آزمایشی، تکراری و لغوشده را طبق تعریف قبلی تفکیک کنید.",
        "برای آزمون استقلال استفاده، مسئول، موعد و سقف کمک تعیین کنید.",
        "یک برگه مشترک برای ادعا، شاهد، محدودیت و اقدام بعدی نگه دارید.",
      ],
    },
    en: {
      paragraphs: [
        "The essay's central point is that a polished pitch cannot replace an investable business: understand the case for the company, then explain it clearly. What follows is an independent evidence-preparation exercise, not a full translation or a procedure attributed to the author. Imagine a team building order-entry software for small workshops. Before presenting 'eight active customers,' define what active means. For this exercise, use at least one real order reaching confirmation during the stated week, and report the number of invited workshops alongside the number using the tool. This is a definition for the example, not a universal success benchmark.",
        "Keep a small table of completed orders and minutes of staff assistance for each workshop. A founder copying messages into the application and a workshop operator entering an order independently are different observations. Have a teammate trace one reported result back to its underlying event. Handle cancelled, duplicate, and demonstration orders according to the definition chosen beforehand; remove customer identifiers from presentation materials. Suppose the review finds that three of eight workshops handled real orders and two needed assistance. Those numbers are hypothetical. Do not relabel the chart to preserve the larger headline; use the discrepancy to choose what to inspect next.",
        "A next trial could ask whether an assisted workshop can enter its next order using only a short guide. Assign an owner, a review date, and a limit on help before running it. Distinguish having no new order from failing to enter one. The trial cannot establish market size or predict fundraising success; it can clarify one claim about independent usage.",
        "Finish with one shared page containing the claim, metric definition, traceable evidence, observation limits, and next trial. Give someone responsibility for updating it so the presentation and internal report do not drift apart. Before each meeting, review only what has changed since the previous version. The proposed output is a product question with an owner, not another deck revision.",
      ],
      advice: [
        "Do not substitute performed confidence for understanding.",
        "For an unknown answer, explain how you would investigate.",
      ],
      takeaways: [
        "Define an active workshop with an observable event and a fixed reporting period.",
        "Report invited workshops and staff assistance alongside completed orders.",
        "Ask a teammate to reconstruct one metric from the underlying event.",
        "Give the independent-use trial an owner, a deadline, and an assistance limit.",
        "Maintain one shared page for the claim, evidence, limitations, and next action.",
      ],
    },
    ar: {
      paragraphs: [
        "الفكرة المركزية للمقال أن العرض المتقن لا يعوض شركة تستحق الاستثمار؛ افهم مبررات قيمة الشركة ثم اشرحها بوضوح. ما يلي تمرين مستقل لإعداد الأدلة، لا ترجمة كاملة ولا إجراء منسوب إلى الكاتب. تخيل فريقا يبني برنامجا لتسجيل طلبات الورش الصغيرة ويريد عرض عبارة «لدينا ثمانية عملاء نشطين». حدد أولا معنى النشاط: في هذا المثال، ورشة أوصلت طلبا حقيقيا واحدا على الأقل إلى التأكيد خلال الأسبوع المحدد. أظهر أيضا عدد الورش التي دعوتها للتجربة. هذا تعريف مقترح للمثال، وليس معيارا عاما للنجاح أو دليلا كافيا على الطلب في السوق.",
        "أنشئ جدولا صغيرا يربط الطلب المكتمل بدقائق مساعدة الفريق لكل ورشة. نقل المؤسس بيانات الرسائل إلى البرنامج يختلف عن إدخال مسؤول الورشة طلبه بنفسه. اطلب من زميل آخر تتبع نتيجة واحدة من الرقم المعروض إلى الحدث الأصلي. افصل الطلبات الملغاة والمكررة والتوضيحية وفقا للتعريف السابق، واحذف بيانات تعريف العملاء من مادة العرض. افترض أن المراجعة أظهرت أن ثلاث ورش من أصل ثمان سجلت طلبات حقيقية وأن اثنتين احتاجتا إلى مساعدة. هذه أرقام افتراضية. لا تغير اسم المؤشر للحفاظ على الرقم الأكبر؛ حدد التجربة التي تحتاج إلى مشاهدة أخرى، واحتفظ داخليا بالبيانات اللازمة فقط بصلاحيات محدودة.",
        "قد تسأل التجربة التالية: هل تستطيع الورشة التي احتاجت إلى مساعدة إدخال طلبها القادم باستخدام دليل قصير فقط؟ حدد المسؤول وموعد المراجعة وسقف المساعدة قبل التنفيذ. ميز بين عدم وصول طلب جديد والعجز عن تسجيله. هذه التجربة لا تثبت حجم السوق ولا تتنبأ بنجاح التمويل؛ إنها توضح ادعاء واحدا عن الاستخدام المستقل.",
        "اختتم التحضير بصفحة مشتركة تضم الادعاء وتعريف المؤشر والدليل القابل للمراجعة وحدود الملاحظة والتجربة التالية. عين مسؤولا لتحديثها حتى لا يختلف العرض عن التقرير الداخلي. قبل كل اجتماع، راجع فقط ما تغير منذ النسخة السابقة. النتيجة المقترحة سؤال محدد عن المنتج له مسؤول وخطوة تالية، وليست مجرد نسخة جديدة من الشرائح.",
      ],
      advice: [
        "لا تستبدل الفهم بثقة مصطنعة.",
        "عندما تجهل الإجابة، وضح طريقة التحقق منها.",
      ],
      takeaways: [
        "عرف الورشة النشطة بحدث قابل للملاحظة وفترة قياس ثابتة.",
        "أظهر عدد الورش المدعوة ومساعدة الفريق بجانب الطلبات المكتملة.",
        "اطلب من زميل إعادة حساب مؤشر واحد انطلاقا من الحدث الأصلي.",
        "حدد لتجربة الاستخدام المستقل مسؤولا وموعدا وسقفا للمساعدة.",
        "احتفظ بصفحة مشتركة للادعاء والأدلة والحدود والخطوة التالية.",
      ],
    },
  },
  "Black Swan Farming": {
    fa: {
      paragraphs: [
        "ایده محوری مقاله این است که بازده سرمایه‌گذاری استارتاپی در تعداد کمی نتیجه بسیار بزرگ متمرکز می‌شود و بعضی فرصت‌های خوب در ابتدا نامطلوب به نظر می‌رسند. البته نامطلوب‌بودن ظاهر یک ایده، دلیل خوب‌بودن آن نیست. ادامه این نوشته، تمرین مستقل و پیشنهادی برای بررسی یک ایده محصول است؛ نه بازگویی کامل مقاله و نه روش اجرایی منتسب به نویسنده. هدف تمرین این است که تیم بتواند میان یک ایراد قابل آزمودن و یک نظر کلی تفاوت بگذارد.",
        "فرض کنید تیمی می‌خواهد هماهنگی مراجعه تعمیرکار به فروشگاه‌های کوچک را ساده کند. یکی از اعضا می‌گوید صاحبان فروشگاه با تلفن کارشان را راه می‌اندازند و محصول تازه‌ای نمی‌خواهند. پاسخ مناسب، ساخت فوری اپلیکیشن یا دفاع طولانی از ایده نیست. این اعتراض را به پرسشی محدود تبدیل کنید: آیا صاحب فروشگاه در آخرین خرابی، برای پیداکردن زمان مشترک یا پیگیری حضور تعمیرکار چند بار مجبور به تماس شده است؟ درباره همان رخداد مشخص سؤال کنید؛ خاطره یک دردسر واقعی با اظهار علاقه به یک محصول فرضی یکسان نیست.",
        "برای این سناریوی فرضی، نخست فقط هماهنگی زمان را بررسی کنید؛ نه انتخاب تعمیرکار، تضمین کیفیت تعمیر و پرداخت را هم‌زمان. با رضایت طرفین، یک درخواست واقعی را از اعلام زمان‌های آزاد تا تأیید نهایی پیگیری کنید. هر جایی را که کار به دخالت تیم نیاز دارد ثبت کنید: اطلاعات ناقص، پاسخ دیرهنگام یا تغییر ساعت. اگر اطلاعات شخصی لازم نیست، جمع‌آوری نکنید و زمان حذف داده‌های آزمایش را از ابتدا مشخص کنید. ارزش این مشاهده در کشف مرحله دشوار کار است، نه در نمایش یک نسخه ظاهرا کامل از محصول.",
        "پیش از شروع، نتیجه قابل مشاهده را بنویسید. مثلا آیا هر دو طرف بدون تماس دوباره درباره ساعت مراجعه به توافق می‌رسند؟ در پایان از مشتری بخواهید برای درخواست بعدی یکی از دو مسیر قبلی یا آزمایشی را انتخاب کند؛ بدون وعده تخفیف یا اصرار تیم. انتخاب او را همراه با دلیل ثبت کنید. اگر تجربه موفق فقط با پیگیری مداوم یک عضو تیم ممکن شده، آن زمان را از گزارش حذف نکنید. یک خدمت مفید اما پرزحمت با یک ابزار قابل استفاده بدون کمک، دو یافته متفاوت‌اند و باید جداگانه توصیف شوند.",
        "برای جلوگیری از گسترش بی‌پایان آزمایش، یک بازه و سقف تلاش کوچک تعیین کنید؛ مثلا یک هفته و حداکثر سه درخواست داوطلبانه. این تعداد، پیشنهاد این تمرین است و برای اثبات اندازه بازار یا پیش‌بینی رشد کافی نیست. اگر هیچ درخواست واقعی وارد نشد، نتیجه را «مشتری مسئله ندارد» نام‌گذاری نکنید؛ ممکن است دسترسی شما به مشتری مناسب ضعیف بوده باشد. اگر درخواست وارد شد ولی هماهنگی بهتر نشد، پیش از افزودن قابلیت تازه بررسی کنید کدام مرحله خراب شده است. قرار نیست هر نتیجه نامطلوب با تغییر تعریف موفقیت به نتیجه مثبت تبدیل شود.",
        "در جلسه جمع‌بندی، سه خروجی را جدا نگه دارید: آنچه مشاهده شد، توضیح احتمالی آن و تصمیم بعدی. در مثال ما ممکن است فروشگاه خدمت را بخواهد اما تعمیرکار زمان پاسخ‌گویی نداشته باشد؛ این یافته با بی‌علاقگی هر دو طرف فرق دارد. تصمیم بعدی می‌تواند تغییر یک مرحله، تکرار محدود با گروه مناسب‌تر یا کنارگذاشتن همین پیشنهاد باشد. یک نفر مسئول پاسخ به شرکت‌کنندگان و حذف داده‌های اضافی شود. حاصل مطلوب، داستان قانع‌کننده درباره آینده شرکت نیست؛ دانستن این است که کدام بخش پیشنهاد برای چه کسی کار کرده و کدام پرسش هنوز باز مانده است.",
      ],
      takeaways: [
        "یک اعتراض کلی به ایده را به سؤال درباره آخرین تجربه واقعی مشتری تبدیل کنید.",
        "برای آزمون نخست، فقط یک مرحله از کار مشتری را انتخاب کنید.",
        "رضایت شرکت‌کنندگان و حداقل داده لازم را پیش از اجرای آزمایش مشخص کنید.",
        "زمان دخالت دستی تیم را کنار نتیجه مشتری ثبت کنید؛ آن را پنهان نکنید.",
        "نبود درخواست، شکست هماهنگی و انتخاب‌نکردن دوباره خدمت را سه نتیجه متفاوت بدانید.",
        "پیش از شروع، سقف تلاش و تاریخ جمع‌بندی را تعیین کنید و نتیجه را بیش از دامنه آزمون تعمیم ندهید.",
      ],
      advice: [
        "برگه پیشنهادی آزمایش: اعتراض اولیه، رخداد مشتری، مرحله منتخب، رضایت، معیار مشاهده، زمان تیم، انتخاب مشتری و تصمیم بعدی.",
        "در جلسه پایانی از هر ادعا بپرسید: این را دیدیم، از آن برداشت کردیم یا هنوز باید بررسی کنیم؟",
      ],
    },
    en: {
      paragraphs: [
        "The essay argues that startup investment returns concentrate in a few exceptional outcomes, and that some good opportunities initially look unpromising. Looking unpromising is not itself evidence of merit. What follows is an independent product investigation exercise, not the author's procedure or a complete retelling of the essay.",
        "Imagine a team exploring appointment coordination between small shops and repair technicians. A colleague objects that shopkeepers already manage by telephone. Instead of building an app or debating the claim, ask about one recent repair: how many calls were needed to agree on a time, and where did coordination break down? Test only scheduling, not technician selection, repair quality, and payment together. With both parties' permission, follow one real request from available time slots to confirmation. Record missing information, late replies, and every intervention by the team. Collect only necessary data and agree on a deletion date.",
        "Before starting, define the observation: can both parties confirm the appointment without another scheduling call? Afterwards, invite the customer to choose between the old route and the trial service for another request, without discounts or pressure. Record the choice and its reason, alongside the staff time needed to deliver the service. A useful service that requires constant manual coordination is a different finding from a tool people can use unaided. For this exercise, a possible limit is one week and three voluntary requests; that is a planning example, not a sample sufficient to establish market size or forecast growth.",
        "At the review, separate observation, interpretation, and the next decision. No incoming requests may indicate poor access to suitable participants rather than no customer problem. A shop wanting help while a technician cannot respond is different from both parties rejecting the offer. Decide whether to change one step, repeat a bounded trial with a more suitable group, or stop this proposal. Assign responsibility for participant follow-up and data deletion. The useful output is an explicit account of what worked for whom, including unanswered questions, rather than a persuasive story about the company's future.",
      ],
      takeaways: [
        "Convert a broad objection into a question about a recent customer event.",
        "Test one workflow step with consent and only the necessary data.",
        "Report manual coordination time alongside the customer's outcome and next choice.",
        "Distinguish missing requests, failed coordination, and a customer choosing not to return.",
        "Set an effort limit and review date; do not generalize beyond the trial's scope.",
      ],
      advice: [
        "Suggested worksheet: objection, customer event, selected step, consent, observation, staff time, customer choice, next decision.",
        "For each review claim, ask whether it was observed, inferred, or remains to be tested.",
      ],
    },
    ar: {
      paragraphs: [
        "تقول المقالة إن عوائد الاستثمار في الشركات الناشئة تتركز في نتائج استثنائية قليلة، وإن بعض الفرص الجيدة تبدو غير واعدة أولا. لكن المظهر غير الواعد ليس دليلا على الجودة. ما يلي تمرين مستقل لفحص فكرة منتج، وليس إجراء منسوبا إلى الكاتب أو إعادة سرد كاملة للمقالة.",
        "تخيل فريقا يدرس تنسيق مواعيد الإصلاح بين متاجر صغيرة وفنيين. يعترض زميل بأن أصحاب المتاجر يدبرون الأمر بالهاتف. بدلا من بناء تطبيق أو مناقشة الرأي طويلا، اسأل عن إصلاح حديث: كم اتصالا احتاج تحديد الموعد، وأين تعطل التنسيق؟ اختبر تحديد الوقت وحده، لا اختيار الفني وجودة الإصلاح والدفع معا. بموافقة الطرفين، تابع طلبا حقيقيا من اقتراح الأوقات إلى تأكيد الموعد. سجل المعلومات الناقصة وتأخر الرد وكل تدخل من الفريق، واجمع البيانات الضرورية فقط وحدد موعد حذفها مسبقا.",
        "حدد الملاحظة المطلوبة قبل البدء: هل يستطيع الطرفان تأكيد الموعد دون اتصال آخر بشأن الوقت؟ بعد التجربة، اطلب من العميل الاختيار بين المسار السابق والخدمة التجريبية لطلب تال، دون خصم أو ضغط. سجل اختياره وسببه والوقت الذي قضاه الفريق في التنسيق. خدمة مفيدة تحتاج متابعة يدوية مستمرة ليست النتيجة نفسها لأداة يستخدمها الناس دون مساعدة. يمكن لهذا التمرين أن يستغرق أسبوعا وبحد أقصى ثلاثة طلبات طوعية؛ هذا مثال لتنظيم الجهد، وليس عينة تكفي لإثبات حجم السوق أو توقع النمو.",
        "في المراجعة، افصل ما لوحظ عن تفسيره وعن القرار التالي. غياب الطلبات قد يعني صعوبة الوصول إلى المشاركين المناسبين، لا غياب المشكلة. واحتياج المتجر إلى المساعدة مع عجز الفني عن الرد يختلف عن رفض الطرفين للخدمة. اختر تعديل خطوة واحدة، أو تكرار تجربة محدودة مع مجموعة أنسب، أو إيقاف هذا المقترح. حدد مسؤولا عن متابعة المشاركين وحذف البيانات الزائدة. المخرج المفيد هو وصف صريح لما نجح ولمن، مع الأسئلة المفتوحة، لا رواية مقنعة عن مستقبل الشركة.",
      ],
      takeaways: [
        "حول الاعتراض العام إلى سؤال عن واقعة حديثة عاشها العميل.",
        "اختبر خطوة واحدة بموافقة المشاركين وبالبيانات الضرورية فقط.",
        "سجل وقت التنسيق اليدوي إلى جانب نتيجة العميل واختياره التالي.",
        "ميز بين غياب الطلبات وفشل التنسيق وعدم رغبة العميل في العودة.",
        "حدد سقف الجهد وموعد المراجعة، ولا تعمم النتيجة خارج نطاق التجربة.",
      ],
      advice: [
        "ورقة مقترحة: الاعتراض، واقعة العميل، الخطوة المختارة، الموافقة، الملاحظة، وقت الفريق، اختيار العميل والقرار التالي.",
        "اسأل عن كل ادعاء في المراجعة: هل لاحظناه، أم استنتجناه، أم ما زال بحاجة إلى اختبار؟",
      ],
    },
  },
  "Good and Bad Procrastination": {
    fa: {
      paragraphs: [
        "همه تعویق‌ها یکسان نیستند. ایده محوری مقاله این است که عقب‌انداختن کار را باید با چیزی سنجید که جای آن انجام می‌دهیم: ممکن است مشغولیتی کم‌اهمیت را جایگزین مسئله اصلی کنیم، یا برعکس، کار کوچک‌تری را برای کار مهم‌تر کنار بگذاریم. خلاصه‌کردن فهرست وظایف، به‌تنهایی نشانه پیشرفت نیست. ادامه این متن یک تمرین مستقل برای تیم‌های کوچک است، نه دستورالعمل یا تجربه نقل‌شده از نویسنده.",
        "فرض کنید تیم یک ابزار مدیریت سفارش هر هفته گزارش پشتیبانی را مرتب می‌کند، اما درباره علت بازگشت یک خطای تکراری تصمیم نمی‌گیرد. برای شروع، جلسه دیگری به تقویم اضافه نکنید؛ یک پرونده بسته‌شده را از ابتدا تا انتها بخوانید. مشتری چه کاری می‌خواست انجام دهد، پاسخ تیم چه بود و آیا مشکل واقعا برطرف شد؟ در این مثال فرضی، هدف تمرین یافتن تفاوت میان پاسخ‌دادن به پیام و حل‌شدن مسئله است. اگر اطلاعات کافی ندارید، همان شکاف را ثبت کنید؛ روایت منظم جای مشاهده را نمی‌گیرد.",
        "حالا تصمیم معوق را در یک جمله بنویسید: آیا باید متن خطا روشن‌تر شود، مسیر ثبت سفارش اصلاح شود یا فعلا اطلاعات بیشتری جمع کنیم؟ برای هر گزینه بنویسید چه شاهدی آن را تقویت می‌کند و چه شاهدی می‌تواند ردش کند. یک نفر مسئول جمع‌کردن اطلاعات باشد و یک نفر اختیار انتخاب گزینه را داشته باشد؛ در تیم کوچک ممکن است هر دو نقش با یک نفر باشد. خروجی این مرحله فهرست طولانی کارها نیست، بلکه پرسشی روشن با صاحب مشخص است. درخواست مبهم «بهبود تجربه مشتری» هنوز تصمیم قابل اجرا نیست.",
        "برای همان پرونده، کوچک‌ترین مشاهده بعدی را انتخاب کنید. مثلا با اجازه مشتری، مراحل ثبت سفارش را در یک محیط آزمایشی بازسازی کنید و نقطه‌ای را که نتیجه با انتظار او فرق می‌کند ثبت کنید. از داده ساختگی استفاده کنید تا سفارش واقعی تغییر نکند. پیش از شروع، سقف زمان و نتیجه مورد انتظار را بنویسید: یک بازتولید روشن، یا گزارشی از اینکه چرا مشکل هنوز قابل بازتولید نیست. این خروجی دوم هم مفید است، به شرط آنکه به‌عنوان حل مشکل گزارش نشود. اگر دسترسی یا رضایت لازم فراهم نیست، تمرین را متوقف و مانع را ثبت کنید.",
        "کارهای کنارگذاشته‌شده را بی‌صاحب رها نکنید. یک جدول ساده بسازید که در آن نام کار، فرد منتظر، اثر تأخیر و زمان پاسخ بعدی مشخص باشد. در مثال ما، تغییر قالب گزارش داخلی می‌تواند منتظر بماند، اما سفارش ناموفق مشتری باید مسیر پاسخ‌گویی فعال داشته باشد. تیم باید بتواند تفاوت این دو را توضیح دهد و برای موارد فوری یک مسئول در دسترس بگذارد. این مرزبندی پیشنهاد عملی این تمرین است: اولویت‌گذاری نباید بهانه‌ای برای ناپدیدشدن از برابر مشتری یا انتقال نامرئی بار کار به همکاران شود.",
        "در پایان بازه، پرونده را با سه سؤال مرور کنید: چه چیزی فهمیدیم که قبلا نمی‌دانستیم، کدام گزینه را انتخاب کردیم و چه تغییری باید برای مشتری قابل مشاهده باشد؟ اگر فقط قالب گزارش بهتر شده، تصمیم اصلی هنوز باز است. اگر علت روشن شده ولی اصلاح به زمان دیگری نیاز دارد، مسئول و موعد بازبینی آن را ثبت کنید. برای هفته بعد تنها یک تصمیم معوق دیگر انتخاب کنید و همین مسیر را تکرار کنید. معیار این تمرین تعداد وظایف بسته‌شده نیست؛ روشن‌شدن یک تصمیم و پیگیری اثر آن است، بدون پنهان‌کردن تعهداتی که هنوز باقی مانده‌اند.",
      ],
      takeaways: [
        "یک پرونده واقعی را بررسی کنید و پاسخ پشتیبانی را از حل مسئله جدا نگه دارید.",
        "تصمیم معوق را به صورت یک پرسش با گزینه‌های مشخص بنویسید.",
        "برای جمع‌آوری شواهد و انتخاب نهایی، مسئول تعیین کنید.",
        "مشکل را در محیط آزمایشی و با داده ساختگی بازسازی کنید؛ نتیجه نامشخص را حل‌شده ننامید.",
        "برای هر کار عقب‌افتاده، اثر تأخیر و زمان پاسخ بعدی را روشن کنید.",
        "بازبینی را با تصمیم ثبت‌شده و تغییر قابل مشاهده برای مشتری تمام کنید.",
      ],
      advice: [
        "برگه پیشنهادی تمرین: پرونده، تصمیم باز، گزینه‌ها، شاهد لازم، مسئول، سقف زمان، نتیجه و موعد بازبینی.",
        "اگر شواهد کافی نیست، یک سؤال بی‌پاسخ و راه جمع‌آوری اطلاعاتش را ثبت کنید؛ اجماع تیم را جای شاهد ننشانید.",
        "این تمرین را ابتدا روی یک مسئله محدود اجرا کنید؛ برای اجرای آن فرایند گزارش‌گیری تازه‌ای به کل شرکت تحمیل نکنید.",
      ],
    },
    en: {
      paragraphs: [
        "The essay distinguishes postponement by the work that replaces the deferred task. Choosing something more important differs from staying occupied with something less important. A completed checklist alone cannot settle that distinction. What follows is an independent exercise for a small team, not a process or case study supplied by the author.",
        "Imagine an order-management team that tidies its support report every week without deciding why the same error returns. Inspect one closed ticket: what did the customer attempt, what did the team answer, and was the underlying problem resolved? Write the pending decision as a choice between changing the error message, repairing the order flow, or collecting more evidence. Assign responsibility for gathering evidence and authority for the final choice. Record what would support or contradict each option rather than asking everyone for a general opinion about customer experience.",
        "For this hypothetical exercise, try reproducing the reported sequence in a test environment, with permission and synthetic data rather than a live order. Set an effort limit and name the expected output: a reproducible failure, or a precise account of what remains unknown. Do not label the second outcome a fix. If access or consent is unavailable, record the blocker and stop. Keep a separate list of deferred obligations, including who is waiting, the consequence of delay, and the next response time; an internal report redesign and a failed customer order need not receive the same treatment.",
        "Close the review by recording what changed in your understanding, which option you chose, and what the customer should eventually notice. A prettier report is not evidence that the original issue disappeared. If investigation is complete but repair is pending, name the owner and review date explicitly. Start with one case rather than imposing a new reporting system on the company. The proposed exercise succeeds when a previously hidden decision becomes explicit and its effect is checked, while unfinished obligations remain visible.",
      ],
      takeaways: [
        "Separate a support response from evidence that the customer's problem was resolved.",
        "Write one pending decision with explicit options and an accountable owner.",
        "Use a bounded reproduction with synthetic data; report uncertainty honestly.",
        "Record the impact and next response time for deferred obligations.",
        "Review the chosen action and its customer-visible result, not just ticket closure.",
      ],
      advice: [
        "Suggested worksheet: case, open decision, options, evidence needed, owner, effort limit, result, review date.",
        "When evidence is insufficient, name the unanswered question and the next observation instead of treating agreement as proof.",
      ],
    },
    ar: {
      paragraphs: [
        "تميز المقالة بين أنواع التأجيل بحسب العمل الذي يحل محل المهمة المؤجلة. اختيار عمل أهم يختلف عن الانشغال بعمل أقل أهمية، وإنجاز قائمة مهام لا يكفي وحده للحكم. ما يلي تمرين مستقل لفريق صغير، وليس إجراء أو دراسة حالة قدمها الكاتب.",
        "تخيل فريق أداة لإدارة الطلبات يرتب تقرير الدعم أسبوعيا دون أن يقرر سبب عودة الخطأ نفسه. افحص تذكرة مغلقة واحدة: ماذا حاول العميل فعله، وبماذا أجاب الفريق، وهل زالت المشكلة فعلا؟ اكتب القرار المعلق بوصفه اختيارا بين توضيح رسالة الخطأ، وإصلاح مسار الطلب، وجمع معلومات إضافية. حدد من يجمع الأدلة ومن يملك صلاحية الاختيار النهائي؛ قد يكونان الشخص نفسه. سجل ما يدعم كل خيار وما قد ينفيه، بدلا من طلب آراء عامة عن تحسين تجربة العميل.",
        "في هذا المثال الافتراضي، حاول إعادة خطوات المشكلة في بيئة اختبار، بإذن مناسب وبيانات مصطنعة بدلا من طلب حقيقي. حدد سقف الجهد والمخرج المتوقع: خطأ قابل لإعادة الإنتاج، أو وصف دقيق لما لا يزال مجهولا. لا تسم النتيجة الثانية إصلاحا. إذا غاب الإذن أو الوصول المطلوب، سجل العائق وتوقف. احتفظ بقائمة منفصلة للالتزامات المؤجلة تتضمن الشخص المنتظر وأثر التأخير وموعد الرد التالي؛ فتغيير تصميم تقرير داخلي ليس مماثلا لطلب عميل تعذر تنفيذه.",
        "اختم المراجعة بتسجيل ما تغير في فهم الفريق، والخيار المتخذ، والنتيجة التي ينبغي أن يلاحظها العميل. تحسين شكل التقرير لا يثبت اختفاء المشكلة الأصلية. إذا انتهى التحقيق وبقي الإصلاح، فحدد المسؤول وموعد المراجعة بوضوح. ابدأ بحالة واحدة دون فرض نظام تقارير جديد على الشركة. ينجح هذا التمرين المقترح عندما يصبح القرار المخفي صريحا وتتابع آثاره، مع إبقاء الالتزامات غير المنجزة ظاهرة لا نقلها بصمت إلى زملاء آخرين.",
      ],
      takeaways: [
        "افصل الرد على تذكرة الدعم عن الدليل على حل مشكلة العميل.",
        "اكتب قرارا معلقا واحدا بخيارات واضحة ومسؤول محدد.",
        "أعد إنتاج المشكلة ضمن سقف جهد وببيانات مصطنعة، واذكر عدم اليقين بصراحة.",
        "سجل أثر التأخير وموعد الرد التالي لكل التزام مؤجل.",
        "راجع الإجراء المختار ونتيجته الملحوظة للعميل، لا مجرد إغلاق التذكرة.",
      ],
      advice: [
        "ورقة مقترحة: الحالة، القرار المفتوح، الخيارات، الدليل المطلوب، المسؤول، سقف الجهد، النتيجة وموعد المراجعة.",
        "عندما لا تكفي الأدلة، حدد السؤال المفتوح والملاحظة التالية؛ اتفاق الفريق ليس برهانا.",
      ],
    },
  },
  "How to Be an Expert in a Changing World": {
    fa: {
      paragraphs: [
        "تجربه ممکن است درباره نسخه‌ای قدیمی از جهان درست باشد، نه شرایط امروز. ایده محوری مقاله این است که فرض‌های کاری را قطعی نکنیم و پذیرای تغییر بمانیم. ادامه این نوشته ترجمه خط‌به‌خط یا روش پیشنهادی نویسنده نیست؛ یک تمرین مستقل برای تیم محصول است. پرسش تمرین مشخص است: وقتی کسی می‌گوید «این مسیر را قبلاً امتحان کرده‌ایم»، چطور بدون نادیده گرفتن تجربه او، درباره آزمون دوباره تصمیم بگیریم؟ هدف جلسه، اثبات اشتباه همکار قدیمی نیست؛ باید معلوم شود دقیقاً کدام تصمیم هنوز پشتوانه دارد و کدام بخش نیازمند داده تازه است.",
        "فرض کنید یک شرکت نرم‌افزاری شش ماه پیش ثبت‌نام بدون جلسه فروش را کنار گذاشته است. کاربران آزمایشی آن دوره به راهنمایی زیادی نیاز داشتند و تیم نتیجه گرفته بود که شروع کار باید همیشه با تماس انجام شود. امروز یکی از همکاران پیشنهاد می‌کند برای مشتریانی که فقط یک خروجی ساده می‌خواهند، مسیر کوتاه‌تری ساخته شود. به‌جای رأی‌گیری درباره «ثبت‌نام خودکار خوب است یا بد»، پرونده تصمیم قبلی را باز کنید: کدام مشتریان بررسی شدند، محصول چه امکاناتی داشت، دشواری اصلی کجا بود و موفقیت را با چه رفتاری می‌سنجیدید؟ اگر سندی ندارید، خاطره را با برچسب «بازسازی از حافظه» ثبت کنید، نه به‌عنوان داده قطعی.",
        "حالا ادعا را محدود کنید. جمله «مشتری بدون تماس راه نمی‌افتد» برای این تمرین بیش از حد کلی است. آن را به پرسشی تبدیل کنید که بتوان برایش شاهد جمع کرد: آیا مشتری تازه‌ای که تنها به یک گزارش آماده نیاز دارد، با راهنمای داخل محصول می‌تواند نخستین گزارشش را بسازد؟ در یک برگه دو ستون بگذارید: چیزی که از دوره قبلی می‌دانیم و چیزی که درباره این گروه هنوز نمی‌دانیم. موارد نامعلوم را با عددهای خوش‌بینانه پر نکنید. اگر برای اجرای آزمون به دسترسی داده یا تغییر در محصول نیاز دارید، مسئول فراهم‌کردن آن را پیش از تعیین موعد مشخص کنید.",
        "برای نمونه، آزمون را به پنج مشتری داوطلب از همان گروه و یک هفته محدود کنید؛ این تعداد صرفاً انتخابی برای تمرین است، نه معیار آماری یا توصیه همگانی. مسیر قبلی را برای بقیه باز نگه دارید و راه درخواست کمک را هم از شرکت‌کنندگان نگیرید. برای هر نفر ثبت کنید که آیا گزارش ساخته شد، چه کمکی دریافت کرد و پشتیبانی چقدر زمان صرف کرد. نتیجه کاربری که تیم بیشتر مراحل را برایش انجام داده، نباید در ستون «تکمیل مستقل» قرار بگیرد. داده موردنیاز را به حداقل برسانید و اگر مشتری منصرف شد، آزمایش را برای او ادامه ندهید.",
        "قبل از شروع، قاعده تصمیم را بنویسید. مثلاً برای همین آزمایش فرضی، تکمیل مستقل کار توسط چهار نفر از پنج نفر، بدون خطای مهم و در سقف زمان پشتیبانی تعیین‌شده، فقط مجوز یک آزمون بزرگ‌تر باشد؛ نه مجوز حذف جلسه فروش برای همه. اگر افراد در یک مرحله متوقف شدند، ابتدا همان مرحله را اصلاح کنید. اگر حتی انجام کار با کمک هم نتیجه مفیدی نداد، مسئله ممکن است انتخاب گروه یا تعریف خروجی باشد. یک نفر مسئول جمع‌بندی باشد و هزینه زمانی آزمون، موعد مرور و شرط توقف نیز ثبت شود تا یک تجربه کوچک بی‌سروصدا به پروژه دائمی تبدیل نشود.",
        "در پایان هفته، یک یادداشت تصمیم کوتاه بنویسید: چه چیزی دیدیم، نتیجه فقط درباره کدام گروه معتبر است و اقدام بعدی چیست؟ تعداد کم شرکت‌کنندگان و داوطلب بودن آن‌ها را کنار نتیجه بیاورید؛ از این آزمایش نمی‌توان رفتار کل بازار را نتیجه گرفت. اگر تصمیم قبلی همچنان مناسب بود، دلیل و تاریخ بررسی را تازه کنید. اگر نیازمند تغییر بود، دقیقاً بنویسید کدام بخش تغییر می‌کند و کدام بخش حفظ می‌شود. خروجی این تمرین یک فهرست بلند از تردیدها نیست؛ یک تصمیم محدود با مسئول مشخص است که تیم می‌تواند اجرا کند و بعداً دوباره بسنجد.",
      ],
      takeaways: [
        "پیش از تکرار یا رد یک آزمایش قدیمی، گروه مشتری، نسخه محصول و تعریف موفقیت آن را ثبت کنید.",
        "خاطره همکاران را از گزارش قابل‌بررسی جدا کنید؛ نبودن سند را پنهان نکنید.",
        "یک ادعای کلی را به پرسشی درباره یک گروه و یک کار مشخص تبدیل کنید.",
        "تکمیل مستقل کار و تکمیل با کمک تیم را در دو ستون جدا بسنجید.",
        "سقف زمان، مسئول، موعد مرور و شرط توقف را پیش از شروع تعیین کنید.",
        "موفقیت آزمون کوچک را مجوز یادگیری بیشتر بدانید، نه شاهد کافی برای تغییر کل محصول.",
      ],
      advice: [
        "قالب پیشنهادی برگه: تصمیم قبلی، دامنه شواهد، سؤال باز، گروه آزمون، خروجی قابل‌مشاهده، سقف هزینه، مسئول و تاریخ مرور.",
        "در یادداشت پایان آزمون سه انتخاب روشن بگذارید: حفظ مسیر، اصلاح یک مرحله یا اجرای آزمونی بزرگ‌تر؛ برای انتخاب نهایی دلیل بنویسید.",
        "پنج شرکت‌کننده و یک هفته، اعداد مثال‌اند؛ اندازه و مدت آزمون واقعی را با ریسک و امکانات تیم تنظیم کنید.",
      ],
    },
    en: {
      paragraphs: [
        "Expertise can describe an earlier world rather than the present one. The essay argues for keeping working hypotheses provisional and remaining receptive to change. What follows is an independent product-team exercise, not the author's procedure. Imagine a software company that abandoned signup without a sales call six months ago. A teammate now proposes a shorter path for customers who need only one standard report. Reconstruct the earlier decision before debating it: which customers participated, what the product supported, where they struggled, and what counted as success. Label recollections as recollections when the original records are missing.",
        "Frame a narrower question: can a new customer in that specific segment produce a first report using in-product guidance? Separate existing evidence from unanswered questions. For this hypothetical exercise, invite five volunteers for a one-week trial, keep the existing route available, and retain a way to request help. These numbers are illustrative, not a statistical standard. Record report completion, assistance received, and support time separately. Do not count work performed by your team as independent customer completion. Minimize the data collected and allow participants to withdraw. Assign an owner to each prerequisite before setting the trial date.",
        "Write the decision rule before starting. In this example, four independent completions out of five, with no significant errors and support effort inside an agreed limit, could justify a larger trial—not removal of sales calls for everyone. A shared obstacle could instead justify fixing one step. Set an effort cap, review date, and stopping condition. Close the exercise with a short decision note: what happened, which segment the result covers, and who owns the next action. State the limitations of a small volunteer sample. Choose explicitly between keeping the current route, revising one step, and testing more broadly; do not let a temporary trial silently become permanent work.",
      ],
      takeaways: [
        "Reconstruct the customer segment, product version, and success criterion behind the earlier decision.",
        "Turn a broad claim into a question about one segment completing one task.",
        "Measure independent completion separately from team-assisted completion and support effort.",
        "Agree on ownership, an effort cap, a review date, and stopping conditions before the trial.",
        "Treat a small trial as evidence for the next bounded decision, not the whole market.",
      ],
      advice: [
        "Suggested review sheet: old decision, evidence scope, open question, trial segment, observable outcome, effort cap, owner, review date.",
        "The example's five participants and one week are placeholders; adapt the trial to your team's risk and capacity.",
      ],
    },
    ar: {
      paragraphs: [
        "قد تصف الخبرة عالما سابقا لا الواقع الحالي. تدعو المقالة إلى إبقاء فرضيات العمل قابلة للمراجعة والانفتاح على التغير. ما يلي تمرين مستقل لفريق منتج، وليس إجراء من وضع الكاتب. تخيل شركة برمجيات أوقفت التسجيل دون مكالمة مبيعات قبل ستة أشهر، ثم اقترح أحد الزملاء مسارا أقصر للعملاء الذين يحتاجون تقريرا جاهزا واحدا. أعد بناء القرار السابق قبل مناقشته: من شارك، وما إمكانات المنتج حينها، وأين تعثر المستخدمون، وكيف عرفتم النجاح؟ إذا غابت السجلات، فسم ذكريات الفريق ذكريات، ولا تقدمها بوصفها بيانات موثقة.",
        "ضيق السؤال: هل يستطيع عميل جديد من هذه الشريحة إنتاج تقريره الأول باستخدام الإرشادات داخل المنتج؟ افصل الأدلة المتاحة عن الأسئلة المفتوحة. في المثال الافتراضي، ادع خمسة متطوعين لتجربة مدتها أسبوع مع إبقاء المسار الحالي وخيار طلب المساعدة متاحين. هذه الأعداد للتوضيح وليست معيارا إحصائيا. سجل إنجاز التقرير والمساعدة المقدمة ووقت الدعم كل منها على حدة. لا تصنف العمل الذي أنجزه فريقك عن العميل ضمن الإنجاز المستقل. اجمع أقل قدر لازم من البيانات، وأوقف مشاركة من يطلب الانسحاب. حدد مسؤولا عن كل متطلب سابق للتجربة قبل تثبيت موعدها.",
        "اكتب قاعدة القرار قبل البدء. في هذا المثال، إنجاز أربعة من خمسة مشاركين للمهمة باستقلال، دون أخطاء مهمة وضمن سقف الدعم المتفق عليه، قد يبرر تجربة أوسع، لا إلغاء مكالمات المبيعات للجميع. تعثر المشاركين في نقطة واحدة قد يبرر إصلاح تلك الخطوة أولا. حدد سقف الجهد وموعد المراجعة وشرط التوقف ومسؤول التلخيص. اختم بمذكرة قصيرة توضح ما حدث، والشريحة التي تشملها النتيجة، وصاحب الخطوة التالية. اذكر صغر العينة وطبيعتها التطوعية. اختر بوضوح بين الإبقاء على المسار وإصلاح خطوة وتوسيع الاختبار، حتى لا تتحول تجربة مؤقتة إلى عمل دائم بلا قرار.",
      ],
      takeaways: [
        "وثق شريحة العملاء ونسخة المنتج ومعيار النجاح وراء القرار السابق.",
        "حول الادعاء العام إلى سؤال عن شريحة واحدة ومهمة محددة.",
        "افصل الإنجاز المستقل عن الإنجاز بمساعدة الفريق وعن تكلفة الدعم.",
        "حدد المسؤول وسقف الجهد وموعد المراجعة وشروط التوقف قبل التجربة.",
        "استخدم الاختبار الصغير لاتخاذ قرار محدود تال، لا للحكم على السوق بأكمله.",
      ],
      advice: [
        "ورقة مقترحة: القرار السابق، نطاق الأدلة، السؤال المفتوح، شريحة الاختبار، النتيجة المرصودة، سقف الجهد، المسؤول وموعد المراجعة.",
        "خمسة مشاركين وأسبوع واحد أرقام توضيحية؛ اضبط التجربة حسب المخاطر وقدرة الفريق.",
      ],
    },
  },
  "How to Disagree": {
    fa: {
      paragraphs: [
        "ایده اصلی مقاله این است که مخالفت با شخص یا لحن او، ادعایش را رد نمی‌کند؛ نقد قوی باید سراغ نکته مرکزی و دلیل آن برود. البته شکل بهتر استدلال، درستی نتیجه را تضمین نمی‌کند. ادامه این نوشته ترجمه خط‌به‌خط یا دستورالعمل نویسنده نیست؛ تمرینی مستقل برای استفاده از این تمایز در یک تصمیم استارتاپی است: وقتی فروش و محصول درباره یک درخواست مشتری اختلاف دارند، جلسه را چطور به تصمیم برسانیم؟",
        "فرض کنید فروش می‌خواهد برای یک مشتری بالقوه، خروجی اختصاصی گزارش بسازید و تیم محصول می‌خواهد همان زمان را صرف رفع مشکل فعال‌سازی کاربران کند. پیش از جلسه، هر طرف یک کارت کوتاه آماده کند: تصمیم پیشنهادی، نتیجه مورد انتظار در دو هفته آینده، زمان لازم و کاری که در مقابل عقب می‌افتد. هدف این قالب، هم‌نظر کردن افراد نیست؛ می‌خواهیم دو پیشنهاد با افق زمانی و محدودیت یکسان روی میز قرار بگیرند، نه اینکه یکی درباره درآمد امسال حرف بزند و دیگری درباره خرابی امروز.",
        "روی هر کارت، دانسته‌ها را از برآوردها جدا کنید. در مثال فرضی ما، «مشتری در تماس درخواست گزارش کرده» یک مشاهده است؛ «با ساخت گزارش قرارداد بسته می‌شود» هنوز پیش‌بینی است. برای مورد دوم بنویسید چه کسی از مشتری پاسخ می‌گیرد و کدام سؤال باز مانده است: آیا گزارش شرط خرید است، چه کسی خرید را تأیید می‌کند و موعد تصمیم چه زمانی است؟ یادداشت تماس را هم کنار کارت نگه دارید تا تیم مجبور نباشد هر بار از حافظه افراد مذاکره را بازسازی کند.",
        "به‌جای انتخاب فوری بین دو پروژه کامل، یک آزمون کم‌هزینه پیشنهاد کنید. مثلاً با داده ساختگی و بدون اطلاعات شخصی، نمونه گزارش را دستی آماده کنید و از مشتری بخواهید مراحل بررسی خرید و مانع باقی‌مانده را توضیح دهد. این آزمایش، قرارداد یا درآمد را ثابت نمی‌کند؛ فقط بخشی از ابهام درخواست را کم می‌کند. پیش از شروع، سقف زمان، مسئول اجرا و نشانه توقف را بنویسید. اگر آزمایش به اتصال واقعی سامانه یا تعهد پشتیبانی نیاز پیدا کرد، آن را پروژه تازه بدانید و دوباره درباره هزینه‌اش تصمیم بگیرید.",
        "تصمیم نهایی لازم نیست با رضایت کامل همه گرفته شود، اما باید صاحب و تاریخ بازبینی داشته باشد. مسئول تصمیم در یک یادداشت ثبت کند کدام گزینه انتخاب شد، کدام کار عقب افتاد و چه مشاهده‌ای می‌تواند تصمیم را عوض کند. برای نمونه، تیم می‌تواند یک روز به بررسی گزارش بدهد و سپس به رفع مشکل فعال‌سازی برگردد، مگر اینکه اطلاعات تازه‌ای درباره فرایند خرید به دست آید. این فقط یک مثال است؛ اندازه آزمون باید با ظرفیت واقعی تیم متناسب باشد، نه با فشار کسی که بلندتر صحبت می‌کند.",
        "یک هفته بعد، کیفیت تصمیم را جدا از نتیجه فوری بررسی کنید. ممکن است آزمایش درست طراحی شده باشد و مشتری همچنان خرید نکند؛ ممکن است هم فروش اتفاق بیفتد ولی تعهدی پرهزینه برای تیم بماند. در مرور هفتگی بپرسید کدام برآورد تغییر کرد، چقدر زمان صرف شد و آیا شرط بازبینی رعایت شد. برای بحث‌های همراه با توهین، تهدید یا نقض مرزهای کاری نیز مسیر رسیدگی جداگانه داشته باشید؛ این تمرین جایگزین آن نیست. خروجی مطلوب، پرونده‌ای کوتاه از تصمیم و یادگیری است، نه ثبت برنده و بازنده جلسه.",
      ],
      takeaways: [
        "هر پیشنهاد را با نتیجه مورد انتظار، هزینه زمانی و کار عقب‌افتاده ثبت کنید.",
        "مشاهده مشتری و پیش‌بینی فروش را در دو بخش جدا بنویسید.",
        "برای سؤال بازِ خرید، مسئول پیگیری و موعد پاسخ تعیین کنید.",
        "آزمون را با سقف زمان و نشانه توقف شروع کنید؛ افزایش دامنه نیازمند تصمیم تازه است.",
        "نام مسئول تصمیم، تاریخ بازبینی و شرط تغییر مسیر را نگه دارید.",
        "در مرور هفتگی، نتیجه تجاری و کیفیت فرایند تصمیم را جدا بسنجید.",
      ],
      advice: [
        "قالب پیشنهادی کارت: گزینه، نتیجه دو هفته آینده، مشاهده موجود، فرض باز، هزینه فرصت، مسئول و موعد.",
        "پیش از جلسه، از هر طرف بخواهید هزینه عقب‌افتادن پیشنهاد خودش را مشخص کند.",
        "برای آزمون نمونه گزارش از داده ساختگی استفاده کنید و تعهد اجرایی تازه ندهید.",
      ],
    },
    en: {
      paragraphs: [
        "The essay distinguishes criticism of a person or tone from a reasoned challenge to the central claim. Better argumentative form does not guarantee a correct conclusion. What follows is an independent startup exercise, not the author's prescribed process. Imagine sales requesting a custom report for a prospect while product wants to fix user activation. Ask each side for a decision card with a proposed outcome over the next two weeks, the time required, and the work that would be delayed. Use the same planning horizon for both options.",
        "Separate observations from forecasts on each card. A prospect asking for a report is an observation; expecting that report to close the sale is a forecast. Assign someone to clarify the buying process and remaining obstacles. Before committing to an integration, consider a manually prepared sample using synthetic data. Set a time limit, an owner, and a stopping condition. A useful response to the sample does not prove that a contract will follow. If the test starts requiring production access or a support commitment, bring the expanded scope back for a new decision rather than silently absorbing it.",
        "Have one accountable person record the choice, the displaced work, a review date, and the information that would justify changing course. For example, a team might spend one day investigating the report, then return to activation unless new information about the buying process warrants another review. This is an illustrative limit, not a universal allocation rule. Size the test for the team's actual capacity.",
        "A week later, compare actual effort with the estimate and check whether the agreed review happened. Assess the commercial outcome separately from the decision process: a sale can still leave an expensive obligation, and a well-designed test can end without a sale. Keep harassment or boundary violations on a separate escalation path; this exercise is not a substitute for addressing them. The practical output is a short record that the team can revisit, not a scorecard of meeting winners.",
      ],
      takeaways: [
        "Compare options over the same horizon, including displaced work.",
        "Separate observed customer requests from sales forecasts and assign follow-up.",
        "Bound the test with an owner, time limit, and stopping condition.",
        "Record the decision owner, review date, and conditions for changing course.",
      ],
      advice: [
        "Suggested card: option, two-week outcome, observation, open assumption, opportunity cost, owner, deadline.",
        "Use synthetic data for the sample and avoid creating an unreviewed delivery commitment.",
      ],
    },
    ar: {
      paragraphs: [
        "تميز المقالة بين انتقاد الشخص أو نبرته وبين الاعتراض المعلل على الفكرة المركزية. لكن جودة صياغة الحجة لا تضمن صحة النتيجة. ما يلي تمرين مستقل لفريق شركة ناشئة، وليس إجراء يقدمه الكاتب. تخيل أن المبيعات تطلب تقريرا مخصصا لعميل محتمل، بينما يريد فريق المنتج معالجة مشكلة تفعيل المستخدمين. اطلب من كل طرف بطاقة قرار تتضمن النتيجة المتوقعة خلال أسبوعين، والوقت المطلوب، والعمل الذي سيتأخر. استخدم الأفق الزمني نفسه حتى تكون المقارنة بين خيارين واضحين.",
        "افصل الملاحظات عن التوقعات داخل البطاقة. طلب العميل تقريرا ملاحظة، أما توقع إتمام البيع بعد بنائه فما زال افتراضا. كلف شخصا بتوضيح خطوات الشراء والعوائق المتبقية. قبل بناء تكامل كامل، اقترح نموذجا يدويا ببيانات اصطناعية، وحدد له سقفا زمنيا ومسؤولا وشرط توقف. الاستجابة الإيجابية للنموذج لا تثبت أن العقد سيوقع؛ إنها تقلل جزءا من الغموض فقط. إذا احتاج الاختبار إلى الوصول إلى بيئة التشغيل أو إلى التزام بالدعم، فأعد عرض النطاق الجديد لاتخاذ قرار آخر بدلا من إضافته بصمت إلى عمل الفريق.",
        "يسجل مسؤول القرار الخيار المعتمد والعمل المؤجل وموعد المراجعة والمعلومة التي تستدعي تغيير المسار. مثلا، يمكن تخصيص يوم لاستكشاف التقرير ثم العودة إلى مشكلة التفعيل، إلا إذا ظهرت معلومات جديدة عن خطوات الشراء تستحق مراجعة أخرى. هذا حد توضيحي لا قاعدة عامة لتوزيع الوقت. حدد حجم الاختبار بحسب قدرة الفريق الفعلية، لا بحسب حدة المطالبة به.",
        "بعد أسبوع، قارن الجهد الفعلي بالتقدير وتحقق من إجراء المراجعة المتفق عليها. قيّم النتيجة التجارية بصورة منفصلة عن طريقة اتخاذ القرار: قد يحدث بيع يترك التزاما مكلفا، وقد ينتهي اختبار جيد دون بيع. خصص مسارا منفصلا للتعامل مع الإهانات أو تجاوز حدود العمل؛ فهذا التمرين لا يحل محل معالجتها. المخرج المطلوب سجل قصير يستطيع الفريق الرجوع إليه، لا قائمة بالفائزين والخاسرين في الاجتماع.",
      ],
      takeaways: [
        "قارن الخيارات ضمن أفق زمني واحد مع توضيح العمل الذي سيتأخر.",
        "افصل طلب العميل المرصود عن توقع البيع وحدد مسؤولا للمتابعة.",
        "ابدأ الاختبار بمسؤول وسقف زمني وشرط توقف.",
        "سجل مسؤول القرار وموعد المراجعة وشروط تغيير المسار.",
      ],
      advice: [
        "بطاقة مقترحة: الخيار، نتيجة الأسبوعين، الملاحظة، الافتراض المفتوح، تكلفة الفرصة، المسؤول والموعد.",
        "استخدم بيانات اصطناعية للنموذج وتجنب إنشاء التزام بالتسليم دون مراجعة.",
      ],
    },
  },
  "Write Simply": {
    fa: {
      paragraphs: [
        "ایده محوری مقاله این است که زبان ساده، توجه خواننده را برای فهم ایده آزاد می‌گذارد؛ پیچیدگی موضوع مجوز پیچیده‌نویسی نیست. این متن اقتباسی آزاد از همین ایده است، نه ترجمه کامل. مثال‌ها و روش‌های اجرایی ادامه، پیشنهادهای مستقل این بازنویسی برای ارتباطات در یک تیم نوپا هستند. برای شروع، یک پیام واقعی را انتخاب کنید که پس از ارسال آن هنوز لازم بوده در جلسه توضیح دهید چه کسی باید چه کاری انجام دهد. آن پیام را مسئله‌ای قابل اصلاح ببینید، نه نشانه کم‌دقتی مخاطب.",
        "فرض کنید تیم محصول می‌نویسد: «در راستای بهینه‌سازی تجربه، بازطراحی فرایند فعال‌سازی در اولویت قرار گرفت.» گیرنده هنوز نمی‌داند چه چیزی تغییر می‌کند یا وظیفه‌اش چیست. در تمرین پیشنهادی، پیام را به یک تصمیم مشخص تبدیل کنید: «تا سه‌شنبه، مسئول محصول دلایل توقف پنج کاربر آزمایشی در مرحله ثبت سفارش را بررسی می‌کند؛ پنجشنبه درباره حذف یا حفظ فیلد نشانی تصمیم می‌گیریم.» این اعداد و زمان‌ها نمونه‌اند، نه نسخه‌ای برای همه تیم‌ها. مسئله، جدا کردن تصمیم فعلی از بررسی‌ای است که باید قبل از تصمیم بعدی انجام شود.",
        "برای یادداشت‌های داخلی، چهار بخش کوتاه در نظر بگیرید: مشاهده، پیشنهاد، مسئول و موعد بازبینی. در بخش مشاهده بنویسید چه چیزی واقعاً دیده‌اید؛ برداشت خود از علت را همان‌جا به‌عنوان واقعیت جا نزنید. سپس مشخص کنید کدام انتخاب را پیشنهاد می‌کنید و چه شاهدی ممکن است نظر شما را عوض کند. مسئول باید بداند اختیار اجرای پیشنهاد را دارد یا هنوز منتظر تأیید است. اگر موضوع حساس است، گیرندگان و محل نگهداری یادداشت را محدود کنید؛ روشن بودن متن به معنی انتشار بی‌قید اطلاعات مشتری یا تصمیم‌های محرمانه نیست.",
        "در پیام به مشتری، تمرین را با یک پرسش متفاوت انجام دهید: مخاطب بعد از خواندن این متن باید چه انتظاری از ما داشته باشد؟ به‌جای وعده مبهم «پشتیبانی سریع»، ساعت پاسخ‌گویی و مسیر پیگیری را مطابق توان واقعی تیم بنویسید. اگر زمان حل مسئله معلوم نیست، زمان پاسخ بعدی را مشخص کنید و این دو را یکی نگیرید. یک جمله کوتاه اما نادرست از یک توضیح دقیق بهتر نیست. شرط‌ها، محدودیت‌ها و هزینه‌هایی را که بر تصمیم مشتری اثر می‌گذارند نگه دارید؛ آن‌ها را فقط برای کوتاه شدن متن حذف نکنید.",
        "پیش از ارسال، از یک همکار ناآشنا با موضوع بخواهید بدون راهنمایی بگوید درخواست چیست، مسئول کیست و موعد کدام است. برای پیام مشتری نیز بپرسید چه وعده‌ای از متن فهمیده است. پاسخ او را با قصد نویسنده مقایسه کنید و محل اختلاف را اصلاح کنید. این آزمون کوچک اثبات نمی‌کند که همه مخاطبان متن را یکسان خواهند فهمید؛ فقط ابهام‌های قابل مشاهده در همین مرور را نشان می‌دهد. اگر اطلاعات تخصصی ضروری است، تعریف کوتاهی در همان محل بیاورید یا جزئیات را در پیوست بگذارید، بدون اینکه تصمیم اصلی پشت پیوست پنهان شود.",
        "در پایان هفته، سه پیام مهم را همراه با پرسش‌های پیگیری مرور کنید. هدف این تمرین، کمینه کردن تعداد پرسش‌ها نیست؛ پرسش تازه گاهی نشانه بررسی جدی یک تصمیم است. پرسش‌ها را به دو دسته تقسیم کنید: ابهام درباره درخواست و گفت‌وگو درباره خود تصمیم. برای دسته اول قالب را اصلاح کنید و برای دسته دوم زمان بحث بگذارید. فقط یک قالب پرتکرار، مثلاً تحویل کار از فروش به اجرا، را برای هفته بعد تغییر دهید. صاحب قالب و تاریخ بازبینی را مشخص کنید تا این کار به تولید یک دستورالعمل طولانی و فراموش‌شده تبدیل نشود.",
      ],
      takeaways: [
        "در هر پیام تصمیم‌محور، درخواست، مسئول و موعد را قابل تشخیص کنید.",
        "مشاهده را از تفسیر علت و پیشنهاد اقدام جدا بنویسید.",
        "روشن کنید پیام، اطلاع‌رسانی است یا درخواست تأیید یا اجازه اجرا.",
        "در وعده به مشتری، زمان پاسخ بعدی را با زمان حل مسئله اشتباه نگیرید.",
        "از مخاطب آزمایشی بخواهید برداشتش از درخواست و تعهد را بازگو کند.",
        "پرسش‌های ناشی از ابهام را از پرسش‌های لازم برای تصمیم‌گیری جدا بررسی کنید.",
      ],
      advice: [
        "امروز یک پیام تحویل کار را با چهار بخش مشاهده، پیشنهاد، مسئول و موعد بازنویسی کنید.",
        "پیش از ارسال یک وعده خدماتی، توان اجرای آن و شرط‌های مؤثر بر مشتری را بررسی کنید.",
        "یک هفته بعد، اختلاف برداشت‌ها را مرور کنید و فقط همان قالب را اصلاح کنید.",
      ],
    },
    en: {
      paragraphs: [
        "The essay's central idea is that straightforward language leaves readers more attention for the idea itself; a difficult subject does not require difficult prose. This is a free adaptation, not a complete translation. The following team exercises are independent applications proposed here. Start with a recent handoff message that still needed a meeting to explain who should do what, and treat that message as something the team can redesign.",
        "Consider a hypothetical product update announcing an initiative to optimize activation. Replace it with an explicit assignment: by Tuesday, the product owner reviews where five trial users stopped placing an order; on Thursday, the team decides whether to retain the address field. These numbers are illustrative, not a research standard. Organize the note around observation, proposal, owner, and review date. Separate evidence from your explanation of it, and say whether the owner can act now or needs approval. Restrict recipients when customer information or sensitive decisions are involved.",
        "For a customer message, ask what commitment the recipient will reasonably understand. Replace an unspecified promise of fast support with service hours and an escalation route the team can actually honor. If resolution time is unknown, give the next update time without implying the issue will be solved then. Preserve conditions, costs, and limitations that affect the customer's decision. Ask a colleague unfamiliar with the case to restate the request and promise without coaching. Their answer can reveal ambiguity in this review, but it cannot establish how every reader will interpret the message.",
        "At the end of the week, review three important messages alongside their follow-up questions. Distinguish confusion about the request from substantive questions about the decision. Do not optimize for silence: a useful challenge should still happen. Revise one recurring handoff template for the first type of question and reserve discussion time for the second. Give the template an owner and a review date, then check whether the same interpretation gaps recur before extending the format to other workflows.",
      ],
      takeaways: [
        "Make the request, owner, and review date identifiable in each decision note.",
        "Separate observed evidence from explanations, proposals, and approval status.",
        "Distinguish the next customer update from a promised resolution time.",
        "Test interpretation with an unfamiliar reader and review recurring gaps rather than counting silence as success.",
      ],
      advice: [
        "Rewrite one handoff using observation, proposal, owner, and review date.",
        "Check delivery capacity and material conditions before sending a service commitment.",
        "Revisit the same template after a week before rolling it out elsewhere.",
      ],
    },
    ar: {
      paragraphs: [
        "الفكرة المركزية للمقالة أن اللغة المباشرة تترك للقارئ انتباها أكبر للفكرة نفسها؛ صعوبة الموضوع لا تستلزم تعقيد العبارة. هذا النص معالجة حرة لا ترجمة كاملة، والتمارين التالية تطبيقات مستقلة نقترحها لاتصالات الفريق. ابدأ برسالة تسليم عمل احتاجت بعد إرسالها إلى اجتماع لتوضيح من سيفعل ماذا. تعامل مع الرسالة باعتبارها شيئا يمكن تحسينه، لا دليلا جاهزا على أن المتلقي لم ينتبه.",
        "تخيل تحديثا من فريق المنتج يعلن مبادرة لتحسين التفعيل دون تكليف محدد. في هذا التمرين، اجعله مهمة واضحة: يراجع مسؤول المنتج حتى الثلاثاء مواضع توقف خمسة مستخدمين تجريبيين عن إتمام الطلب، ويقرر الفريق يوم الخميس إبقاء حقل العنوان أو حذفه. الأعداد والمواعيد أمثلة وليست معيارا بحثيا. قسم المذكرة إلى ملاحظة واقتراح ومسؤول وموعد مراجعة. افصل ما شاهدته عن تفسيرك للسبب، وحدد هل التنفيذ مسموح الآن أم يحتاج موافقة. وقيد المستلمين عندما تتضمن المذكرة معلومات حساسة عن العملاء أو الشركة.",
        "في رسالة العميل، اسأل عن الالتزام الذي سيفهمه المتلقي. بدلا من وعد غير محدد بدعم سريع، اذكر ساعات الرد ومسار التصعيد اللذين يستطيع الفريق الالتزام بهما. إذا كان موعد الحل مجهولا، حدد موعد التحديث التالي دون تقديمه على أنه موعد إنجاز. لا تحذف الشروط والتكاليف والقيود المؤثرة في قرار العميل لمجرد تقصير الرسالة. اطلب من زميل غير مطلع على الحالة إعادة شرح الطلب والوعد دون توجيه، ثم قارن فهمه بقصد الكاتب. تكشف هذه المراجعة التباسا محددا، لكنها لا تثبت أن جميع القراء سيفهمون الرسالة بالطريقة نفسها.",
        "في نهاية الأسبوع، راجع ثلاث رسائل مهمة مع أسئلة المتابعة. ميز بين الغموض حول التكليف والأسئلة الجوهرية حول القرار؛ قلة الأسئلة ليست هدفا بحد ذاتها. عدل قالبا متكررا واحدا، مثل تسليم العمل من المبيعات إلى التنفيذ، لمعالجة النوع الأول، وخصص نقاشا للنوع الثاني. حدد مسؤولا عن القالب وموعدا لمراجعته، ثم افحص تكرار اختلافات الفهم قبل تعميمه على أعمال أخرى. بهذه الطريقة يبقى التمرين محدودا وقابلا للتقييم بدلا من التحول إلى دليل طويل لا يستخدمه الفريق.",
      ],
      takeaways: [
        "اجعل الطلب والمسؤول وموعد المراجعة واضحة في مذكرة القرار.",
        "افصل الملاحظة عن تفسير السبب والاقتراح وحالة الموافقة.",
        "ميز موعد التحديث التالي للعميل عن موعد حل المشكلة.",
        "اختبر الفهم مع قارئ غير مطلع وراجع اختلاف التفسير بدلا من اعتبار الصمت نجاحا.",
      ],
      advice: [
        "أعد كتابة رسالة تسليم عمل باستخدام الملاحظة والاقتراح والمسؤول وموعد المراجعة.",
        "تحقق من القدرة على التنفيذ والشروط المهمة قبل إرسال التزام خدمي.",
        "راجع القالب نفسه بعد أسبوع قبل تعميمه على مسارات أخرى.",
      ],
    },
  },
  "The Lesson to Unlearn": {
    fa: {
      paragraphs: [
        "گاهی بنیان‌گذار، شرکت را مثل امتحانی می‌بیند که باید پاسخ مطلوب ممتحن را پیدا کند. ایده مرکزی این مقاله این است که عادت به گرفتن تأیید می‌تواند جای ساختن محصولی را بگیرد که مردم واقعاً می‌خواهند. این متن اقتباسی آزاد از همین ایده است، نه ترجمه کامل؛ چارچوب بازبینی شاخص‌ها و مثال عملی ادامه، پیشنهادهای مستقل این بازنویسی‌اند. پرسش پیشنهادی برای جلسه بعدی تیم ساده است: اگر هیچ سرمایه‌گذار یا داوری گزارش ما را نمی‌دید، کدام بخش این هفته کاری همچنان ارزش انجام دادن داشت؟",
        "برای پاسخ، فهرست کارهای هفته گذشته را بدون قضاوت اولیه بنویسید. کنار هر کار، یک ذی‌نفع و یک نتیجه مورد انتظار بگذارید: مشتری بتواند سفارش ناقص را اصلاح کند، فروشنده پاسخ دقیق‌تری بدهد، یا تیم خطای تکراری را پیدا کند. کارهایی مثل آماده کردن ارائه را حذف خودکار نکنید؛ ممکن است برای هماهنگی یا تأمین منابع لازم باشند. اما اگر نتیجه یک فعالیت فقط «حرفه‌ای‌تر به نظر رسیدن» است، آن را از کارهایی که فرض محصول را می‌آزمایند جدا کنید. سپس سهم زمانی هر دسته را ببینید و درباره هفته بعد تصمیم بگیرید، نه اینکه برای هفته قبل مقصر پیدا کنید.",
        "فرض کنید محصول شما ابزار پیگیری پیشنهاد فروش است. داشبورد، تعداد پیشنهادهای ارسال‌شده را نشان می‌دهد و تیم از رشد آن خوشحال است. اکنون یک آزمون فکری انجام دهید: آیا با ارسال پیشنهادهای تکراری یا کم‌کیفیت هم می‌توان این عدد را بالا برد؟ اگر پاسخ مثبت است، عدد لزوماً بی‌فایده نیست، اما به‌تنهایی نتیجه کار را نشان نمی‌دهد. در تمرین پیشنهادی، آن را کنار تعداد پاسخ‌های مرتبط مشتری و زمان لازم برای رسیدن به تصمیم قرار دهید. هدف طراحی یک نمره پیچیده‌تر نیست؛ می‌خواهیم معلوم شود حجم فعالیت کجا به پیشرفت واقعی تبدیل شده و کجا فقط کار بیشتری ایجاد کرده است.",
        "برای شاخص منتخب، یک تعریف عملیاتی کوتاه بنویسید: دقیقاً چه رویدادی شمرده می‌شود، در چه بازه‌ای، برای کدام گروه و با چه موارد استثنا؟ در مثال پیشنهاد فروش، پیام خودکار دریافت را پاسخ مرتبط مشتری حساب نکنید و حساب‌های آزمایشی را از مشتریان واقعی جدا نگه دارید. تعریف و تاریخ تغییر آن را کنار گزارش ثبت کنید تا مقایسه دو هفته بر پایه دو روش متفاوت نباشد. اگر نمونه کوچک است یا داده‌ای ثبت نشده، همان محدودیت را بنویسید. یک جدول با خانه خالی صادقانه برای تصمیم بعدی مفیدتر از عددی است که منشأ آن مشخص نیست.",
        "در جلسه بازبینی، از صاحب شاخص بخواهید یک مورد موفق و یک مورد ناموفق را با حذف اطلاعات حساس توضیح دهد. مثلاً یک مشتری پس از دریافت پیشنهاد سؤال روشن پرسیده، اما مشتری دیگری به‌دلیل ابهام در دامنه خدمت ارتباط را قطع کرده است. پیش از نتیجه‌گیری درباره کل محصول، تفاوت این دو مسیر را بررسی کنید و یک تغییر محدود، مانند روشن کردن اقلام خارج از قرارداد، انتخاب کنید. مسئول اجرا، مدت مشاهده و علامت توقف را از قبل تعیین کنید. این مرور موردی جای سنجش گسترده را نمی‌گیرد؛ کمک می‌کند آزمایش بعدی به یک مسئله مشخص پاسخ دهد، نه به میل تیم برای بهتر نشان دادن نمودار.",
        "در پایان هفته یک یادداشت تصمیم تهیه کنید: چه چیزی مشاهده شد، چه توضیح‌های دیگری ممکن است وجود داشته باشد و کدام اقدام را ادامه می‌دهیم یا متوقف می‌کنیم؟ برای نمونه، اگر پاسخ‌های مرتبط بیشتر شد ولی زمان تهیه هر پیشنهاد دو برابر شد، پیش از گسترش درباره هزینه این تغییر تصمیم بگیرید. همین یادداشت را مبنای ارائه بیرونی قرار دهید؛ مشاهده، فرض و برنامه را در سه بخش جدا بنویسید. قرار نیست هر آزمایش داستان موفقیت بسازد. خروجی قابل اتکا، تصمیمی است که با شواهد موجود تناسب دارد و تیم می‌داند چه داده تازه‌ای می‌تواند آن را عوض کند.",
      ],
      takeaways: [
        "برای کارهای هفته، ذی‌نفع و نتیجه مورد انتظار بنویسید؛ ظاهر حرفه‌ای را با یادگیری محصول یکی نگیرید.",
        "از خود بپرسید آیا شاخص با فعالیت بی‌فایده هم بهتر می‌شود؛ اگر بله، یک نشانه نتیجه کنارش بگذارید.",
        "رویداد، گروه، بازه و موارد استثنای هر شاخص را پیش از گزارش تعریف کنید.",
        "یک مورد موفق و یک مورد ناموفق را بررسی کنید؛ فقط نمونه‌های تأییدکننده روایت تیم را انتخاب نکنید.",
        "برای آزمایش بعدی، مسئول، موعد بررسی و علامت توقف تعیین کنید.",
        "مشاهده، فرض و تصمیم را در گزارش جدا نگه دارید و هزینه تغییر را هم ثبت کنید.",
      ],
      advice: [
        "در جلسه بعد یک شاخص را انتخاب کنید و سه راه بالا بردن آن بدون بهتر شدن نتیجه مشتری بنویسید.",
        "تعریف همان شاخص را با یک همکار مرور کنید؛ اگر یک نمونه را متفاوت می‌شمارید، تعریف نیاز به اصلاح دارد.",
        "پیش از افزودن فعالیت تازه، یک کار کم‌اثر را برای توقف یک‌هفته‌ای انتخاب کنید و پیامدش را ثبت کنید.",
      ],
    },
    en: {
      paragraphs: [
        "The essay challenges a habit founders can carry into company building: optimizing for approval instead of making something people want. This is a free adaptation of that idea, not a full translation. The metric review and sales example below are original operating exercises proposed by this adaptation. Start by listing last week's activities, their intended beneficiary, and the result each was meant to produce. Do not automatically discard presentation work; it can support coordination. Instead, distinguish that purpose from testing a product assumption, then decide how to allocate the next week.",
        "Imagine a tool for tracking sales proposals. Its dashboard celebrates proposals sent. Ask whether duplicates or poorly targeted messages could raise that number too. For this exercise, pair volume with relevant customer replies and time to a decision. Define the event, customer group, reporting window, and exclusions before comparing weeks. An automated receipt should not count as a substantive response. Keep test accounts separate and record definition changes. When observations are missing or the sample is small, state the limitation rather than presenting the result as proof.",
        "At the review, inspect one successful case and one unsuccessful case with sensitive details removed. If an unclear service scope appears to be a problem, test a narrower proposal template with an owner, review date, and stopping condition. Record preparation time alongside customer response so the team can see the cost of any improvement. Finish with a decision note separating observations, alternative explanations, and the next action. Use that same note for external reporting. The exercise succeeds when the next choice becomes clearer, including when the appropriate choice is to stop a change.",
      ],
      takeaways: [
        "List a beneficiary and intended result for each significant weekly activity.",
        "Test whether a metric can improve through unhelpful activity; pair it with a result signal.",
        "Define reporting events, groups, windows, and exclusions before comparing periods.",
        "Review contrasting cases and separate observations from explanations and decisions.",
      ],
      advice: [
        "Choose one dashboard metric and write three ways it could rise without a better customer result.",
        "Have two teammates independently classify the same example to check the metric definition.",
        "Assign one bounded experiment with a review date and an explicit stopping condition.",
      ],
    },
    ar: {
      paragraphs: [
        "تناقش المقالة عادة قد يحملها المؤسس إلى بناء الشركة: البحث عن الاستحسان بدلا من صنع منتج يريده الناس. هذا النص معالجة حرة لهذه الفكرة، وليس ترجمة كاملة؛ ومراجعة المؤشرات ومثال المبيعات التاليان تمرينان مستقلان تقترحهما هذه المعالجة. ابدأ بقائمة أعمال الأسبوع الماضي، واكتب المستفيد والنتيجة المقصودة بجانب كل عمل. لا تحذف إعداد العروض تلقائيا؛ فقد يخدم التنسيق. لكن افصل هذا الغرض عن اختبار فرضية تخص المنتج، ثم قرر كيف توزع وقت الأسبوع المقبل.",
        "تخيل أداة لمتابعة عروض البيع تحتفي لوحة بياناتها بعدد العروض المرسلة. هل يمكن رفع العدد بإرسال عروض مكررة أو غير مناسبة؟ في هذا التمرين، ضع بجانبه عدد ردود العملاء ذات الصلة والوقت اللازم للوصول إلى قرار. عرّف الحدث الذي تحسبه، ومجموعة العملاء، والفترة، والاستثناءات قبل المقارنة. لا تعتبر رسالة الاستلام الآلية ردا ذا مضمون، وافصل الحسابات التجريبية عن العملاء الفعليين. سجل تاريخ أي تغيير في التعريف، واذكر نقص البيانات أو صغر العينة بوضوح بدلا من تقديم الإشارة المحدودة على أنها إثبات.",
        "راجع حالة ناجحة وأخرى غير ناجحة بعد إزالة التفاصيل الحساسة. إذا بدا أن نطاق الخدمة غير واضح، اختبر تعديلا محدودا في قالب العرض وحدد مسؤولا وموعد مراجعة وشرطا للتوقف. سجل وقت إعداد العرض بجانب رد العميل حتى تظهر تكلفة التحسن المحتمل. اختم بمذكرة تفصل المشاهدات عن التفسيرات البديلة والقرار التالي، واستخدمها أيضا عند إعداد التقرير الخارجي. ليس مطلوبا أن ينتج كل اختبار قصة نجاح؛ المطلوب قرار يتناسب مع الأدلة المتاحة ومعرفة ما قد يدفع الفريق إلى تغييره.",
      ],
      takeaways: [
        "حدد المستفيد والنتيجة المقصودة لكل نشاط أسبوعي مهم.",
        "اسأل إن كان المؤشر يتحسن بنشاط غير مفيد، وضع إشارة للنتيجة بجانبه.",
        "عرّف الأحداث والمجموعات والفترات والاستثناءات قبل مقارنة التقارير.",
        "راجع حالات متباينة وافصل المشاهدة عن التفسير والقرار.",
      ],
      advice: [
        "اختر مؤشرا واحدا واكتب ثلاث طرق لرفعه دون تحسين نتيجة العميل.",
        "اطلب من زميلين تصنيف المثال نفسه بصورة مستقلة للتحقق من وضوح التعريف.",
        "حدد تجربة محدودة بموعد مراجعة وشرط توقف واضح.",
      ],
    },
  },
  "Be Good": {
    fa: {
      paragraphs: [
        "ایده محوری مقاله این است که کمک واقعی به کاربر می‌تواند معیار انتخاب مسیر شرکت باشد، نه فقط یک ادعای اخلاقی. متن حاضر اقتباسی آزاد از این ایده است، نه ترجمه کامل؛ مثال، شاخص‌ها و تمرین‌های بعدی پیشنهادهای مستقل این بازنویسی‌اند. برای استفاده عملی، به‌جای نوشتن «ما مشتری‌محوریم»، یک جمله قابل بررسی بنویسید: کدام گروه از کاربران، کدام کار را با محصول ما بهتر انجام خواهد داد؟ اگر هنوز نمی‌توانید نتیجه را توصیف کنید، بحث درباره اینکه کدام قابلیت در اولویت است زود شروع شده است.",
        "فرض کنید برای کسب‌وکارهای خدماتی کوچک، ابزار مدیریت نوبت می‌سازید. «داشبورد کامل‌تر» وعده تیم است، اما لزوماً منفعت مشتری نیست. پیشنهاد این تمرین آن است که پیش از ساخت، چند نوبت واقعی را با رضایت مسئول پذیرش دنبال کنید: ثبت از کجا شروع می‌شود، تغییر ساعت کجا گم می‌شود و اصلاح اشتباه چقدر کار ایجاد می‌کند؟ اطلاعات شخصی مراجعه‌کنندگان را وارد یادداشت پژوهش نکنید. سپس فقط یک نتیجه انتخاب کنید؛ مثلاً کاهش نوبت‌هایی که کارکنان ناچارند دوباره درباره ساعتشان تماس بگیرند. این نتیجه را از تعداد ورود به داشبورد جدا نگه دارید.",
        "حالا میان دو درخواست تصمیم بگیرید: افزودن نمودار مدیریتی یا روشن کردن وضعیت تأیید نوبت. برای هر گزینه یک کارت کوتاه بنویسید که مشکل مشاهده‌شده، تغییر پیشنهادی و نشانه موفقیت را مشخص کند. اگر شواهد فعلی فقط درباره سردرگمی در تأیید است، همان مسیر را در یک نسخه کوچک آزمایش کنید؛ نه به این دلیل که نمودار همیشه بی‌فایده است، بلکه چون این تصمیم پشتوانه مشخص دارد. مدت آزمایش و روش ثبت نتیجه را پیشاپیش تعیین کنید. تعداد کم نوبت‌ها ممکن است فقط سرنخی برای آزمون بعدی بدهد؛ آن را اثبات قطعی اثر محصول معرفی نکنید.",
        "در این تمرین، منفعت را برای همه افراد درگیر بررسی کنید. شاید پیام یادآوری، تماس‌های پذیرش را کم کند اما ارسال مکرر یا متن مبهم برای مراجعه‌کننده مزاحمت بسازد. امکان انتخاب نوع یادآوری و توقف آن را در طراحی آزمایشی بگنجانید و شکایت‌ها را کنار نتیجه اصلی ثبت کنید. اگر شاخص اصلی بهتر شد ولی بار کار به فرد دیگری منتقل شد، هنوز تصویر کاملی ندارید. پیش از گسترش، یک گفت‌وگوی کوتاه با هر دو طرف ترتیب دهید و مشخص کنید کدام هزینه حذف شده و کدام هزینه فقط از جلوی چشم تیم کنار رفته است.",
        "مرز دوم، توان ارائه خدمت است. برای دوره آزمایشی سقف زمانی پشتیبانی تعیین کنید و زمان واقعی رسیدگی به هر حساب را ثبت کنید. اگر هر مشتری به تنظیمات اختصاصی طولانی نیاز دارد، آن را زیر عنوان علاقه به مشتری پنهان نکنید؛ درباره محدود کردن دامنه، ساده کردن راه‌اندازی یا تغییر قیمت تصمیم بگیرید. در یک پیشنهاد جداگانه و روشن، هزینه ادامه استفاده و آنچه در برابرش ارائه می‌شود را توضیح دهید. تمایل به استفاده رایگان را با پذیرش این پیشنهاد یکی نگیرید. این بررسی کوچک قرار نیست مدل درآمد نهایی را اثبات کند، فقط فرض بعدی را روشن‌تر می‌کند.",
        "در بازبینی پایان آزمایش، یک برگه تصمیم داشته باشید: آیا نتیجه مورد انتظار دیده شد، چه آسیبی یا اصطکاکی ایجاد شد و ارائه همین خدمت چه ظرفیتی می‌خواهد؟ بر اساس همین سه پرسش، میان گسترش محدود، اصلاح و توقف انتخاب کنید. حتی اگر تصمیم توقف است، تکلیف نوبت‌های ثبت‌شده و خروج اطلاعات موردنیاز مشتری را روشن کنید و وعده پشتیبانی نامحدود ندهید. خروجی جلسه باید یک مسئول، یک موعد و یک تعهد مشخص به مشتری باشد. با این روش پیشنهادی، ادعای مفید بودن به تصمیمی تبدیل می‌شود که تیم می‌تواند بعداً کیفیتش را بررسی کند.",
      ],
      takeaways: [
        "منفعت را به شکل یک کار مشخص برای یک گروه مشخص بنویسید؛ تعداد قابلیت‌ها معیار آن نیست.",
        "پیش از تغییر محصول، مسیر انجام کار فعلی و یک خط مبنا را با رضایت مشتری ثبت کنید.",
        "برای هر گزینه محصول، مشکل مشاهده‌شده و نشانه موفقیت را روی یک کارت تصمیم بیاورید.",
        "اثر جانبی روی افراد دیگر را کنار شاخص اصلی بسنجید؛ جابه‌جایی زحمت را حذف زحمت ننامید.",
        "زمان پشتیبانی و پذیرش پیشنهاد پولی را جداگانه بررسی کنید؛ استفاده رایگان شاهد کافی نیست.",
        "در پایان آزمایش، تصمیم گسترش، اصلاح یا توقف را با مسئول و موعد مشخص ثبت کنید.",
      ],
      advice: [
        "این هفته یک وعده محصول را انتخاب کنید و آن را به نتیجه‌ای قابل مشاهده در کار مشتری بازنویسی کنید.",
        "پیش از آزمایش، سقف زمان پشتیبانی و شرایط توقف را بنویسید؛ عددها را متناسب با ظرفیت همین تیم انتخاب کنید.",
        "برای خروج از آزمایش هم مسیر داشته باشید: اطلاع‌رسانی، تحویل اطلاعات لازم و پایان روشن تعهدات.",
      ],
    },
    en: {
      paragraphs: [
        "The essay's central idea is that genuinely helping users can guide a company's choices rather than remain a statement of virtue. This is a free adaptation, not a full translation; the exercise and constraints that follow are original applications developed here. Start by replacing a vague promise of customer focus with a specific outcome: which users should be able to complete which task better? Use that sentence to frame the next product decision, rather than beginning with a list of requested features.",
        "Consider a scheduling tool for small service businesses. With permission, observe how staff record an appointment and handle a changed time, without retaining clients' personal information. For this exercise, choose one outcome, such as fewer appointments requiring a follow-up call to clarify the time. Compare a dashboard request with a clearer confirmation state by writing a decision card for each: observed problem, proposed change, and evidence of improvement. Set the trial duration and measurement method beforehand. A small sample can inform another test without establishing a reliable effect across the market.",
        "Check who bears the cost of the change. A reminder might reduce reception work while creating unwanted interruptions for the person receiving it. In the proposed trial, let recipients choose or stop reminders, and record complaints alongside the main outcome. Separately, cap and log support time per account. If setup requires extensive custom work, decide whether to narrow the offer, simplify onboarding, or change the price. Present an explicit paid continuation offer; willingness to use a free trial is not the same observation as accepting that offer.",
        "End the trial with three questions: did the intended outcome appear, what new friction arose, and what capacity would continued delivery require? Choose a limited expansion, a revision, or a stop, then assign an owner and a review date. If stopping, explain how customers can recover the information they need and what happens to existing appointments. Avoid promising indefinite support. This proposed decision record makes the team's judgment inspectable without treating either good intentions or one encouraging metric as a sufficient verdict.",
      ],
      takeaways: [
        "Define one user task and outcome before ranking feature requests.",
        "Give each candidate change an observed problem, a test window, and a success signal.",
        "Track burdens on other participants alongside the main benefit and support effort.",
        "Make a bounded expand, revise, or stop decision, including a responsible exit plan.",
      ],
      advice: [
        "Rewrite one product promise this week as an observable customer outcome.",
        "Set a support-time limit before the trial and review the actual effort afterward.",
        "Test a clear paid offer separately from free usage; document the distinction.",
      ],
    },
    ar: {
      paragraphs: [
        "الفكرة الأساسية للمقال هي أن مساعدة المستخدم فعليا يمكن أن توجه اختيارات الشركة، بدلا من أن تبقى عبارة أخلاقية. هذا اقتباس حر لا ترجمة كاملة؛ أما التمرين والحدود التالية فهي تطبيقات مستقلة نقترحها هنا. ابدأ باستبدال عبارة الاهتمام بالعميل بنتيجة محددة: أي مستخدم سيتمكن من إنجاز أي مهمة بصورة أفضل؟ اجعل هذه الجملة مدخل نقاش الأولويات، قبل جمع طلبات الخصائص أو المفاضلة بينها على أساس سهولة البناء وحدها.",
        "تخيل أداة لإدارة المواعيد لدى منشآت خدمية صغيرة. راقب، بإذن الموظف، تسجيل موعد وتعديل وقته، من دون الاحتفاظ ببيانات المراجعين الشخصية. اختر للتمرين نتيجة واحدة، مثل تقليل المواعيد التي تتطلب اتصالا إضافيا لتوضيح وقتها. قارن طلب لوحة تقارير بطلب توضيح حالة التأكيد عبر بطاقة لكل خيار: المشكلة المرصودة والتغيير المقترح ودليل التحسن. حدد مدة التجربة وطريقة التسجيل مسبقا. قد تمنح العينة الصغيرة إشارة لتجربة أخرى، لكنها لا تثبت أن الأثر سيتكرر في السوق كله.",
        "افحص من يتحمل كلفة التغيير. ربما تقلل رسالة التذكير عمل الاستقبال، لكنها تقاطع المتلقي بصورة مزعجة. في التجربة المقترحة، أتح اختيار التذكيرات أو إيقافها وسجل الشكاوى بجانب النتيجة الرئيسية. ضع أيضا حدا لوقت الدعم وسجل الجهد لكل حساب. إذا احتاج كل عميل إعدادا خاصا طويلا، ناقش تضييق العرض أو تبسيط البداية أو تعديل السعر. قدم عرضا واضحا للاستمرار المدفوع، ولا تخلط بين قبول الاستخدام المجاني وقبول ذلك العرض؛ إنهما ملاحظتان مختلفتان.",
        "اختم التجربة بثلاثة أسئلة: هل ظهرت النتيجة المطلوبة، وما الاحتكاك الجديد، وما القدرة اللازمة لمواصلة تقديم الخدمة؟ اختر توسعا محدودا أو تعديلا أو توقفا، مع مسؤول وموعد للمراجعة. إذا توقفت، وضح طريقة استعادة المعلومات التي يحتاجها العميل ومصير المواعيد المسجلة، ولا تعد بدعم مفتوح المدة. هذا السجل المقترح يجعل القرار قابلا للفحص لاحقا، بدلا من الاكتفاء بالنية الحسنة أو اعتبار تحسن مؤشر واحد حكما نهائيا على التجربة.",
      ],
      takeaways: [
        "حدد مهمة واحدة ونتيجة للمستخدم قبل ترتيب طلبات الخصائص.",
        "اربط كل تغيير بمشكلة مرصودة ومدة اختبار وإشارة نجاح.",
        "سجل العبء على الأطراف الأخرى ووقت الدعم بجانب المنفعة الرئيسية.",
        "اختر التوسع أو التعديل أو التوقف بحدود واضحة وخطة خروج مسؤولة.",
      ],
      advice: [
        "أعد كتابة وعد واحد للمنتج هذا الأسبوع كنتيجة قابلة للملاحظة لدى العميل.",
        "حدد سقف وقت الدعم قبل التجربة وقارنه بالجهد الفعلي بعدها.",
        "اختبر عرضا مدفوعا واضحا بصورة منفصلة عن الاستخدام المجاني وسجل الفرق.",
      ],
    },
  },
  "How Not to Die": {
    fa: {
      paragraphs: [
        "بقای استارتاپ فقط به موجودی حساب وابسته نیست. ایده محوری این مقاله آن است که دلسردی و قطع ارتباط می‌توانند پیش از تعطیلی رسمی، حرکت شرکت را متوقف کنند؛ تماس منظم و ادامه اصلاح محصول راه مقابله‌اند. این متن اقتباسی آزاد از همین ایده است، نه ترجمه کامل مقاله. تمرین‌ها، مثال‌ها و مرزهای تصمیم‌گیری در ادامه، پیشنهادهای اجرایی این بازنویسی‌اند؛ به‌ویژه تأکید بر اینکه ادامه دادن باید مشروط به شواهد و توان واقعی تیم باشد، نه وعده موفقیت قطعی.",
        "برای عملی کردن این نگاه، یک گزارش هفتگی یک‌صفحه‌ای طراحی کنید که حتی در هفته بد هم قابل نوشتن باشد. چهار خانه کافی است: چه تعهدی داشتیم، چه اتفاقی افتاد، چه چیزی هنوز نمی‌دانیم و تصمیم بعدی چیست. به‌جای نوشتن «روی فروش کار کردیم»، بنویسید کدام مشتری چه مانعی برای خرید مطرح کرد و مسئول پیگیری چه کسی است. گزارش را برای یک همکار باتجربه یا مشاور قابل‌اعتماد بفرستید؛ نه برای جمع‌کردن تشویق، بلکه برای اینکه یک نفر بتواند تفاوت میان توضیح روشن و توجیه تأخیر را ببیند. اطلاعات حساس مشتری را هم حذف کنید.",
        "پیشنهاد بعدی، جدا کردن مسئله تقاضا از مسئله استفاده است. فرض کنید ابزاری برای پیگیری سفارش ساخته‌اید و مشتری پس از ثبت اولین سفارش برنمی‌گردد. هنوز معلوم نیست اصلاً به این ابزار نیاز ندارد یا وارد کردن اطلاعات برایش دشوار است. یک جلسه مشاهده کوتاه ترتیب دهید و از او بخواهید سفارش واقعی بعدی را ثبت کند، بدون اینکه مسیر را قدم‌به‌قدم نشان دهید. نقطه توقف را یادداشت کنید و فقط همان مانع را تغییر دهید. پیش از اجرا مشخص کنید چه رفتاری نتیجه را قابل‌قبول می‌کند؛ برای مثال، تکمیل مستقل ثبت سفارش بعدی. این آزمایش برای همین مشتری اطلاعات می‌سازد، نه اثباتی درباره کل بازار.",
        "برای هر آزمایش یک برگه تصمیم بسازید: فرض، مسئول، موعد بررسی و سقف زمانی که تیم می‌تواند صرف کند. اگر نتیجه مبهم بود، دقیق بنویسید کدام داده کم است؛ «باید بیشتر تلاش کنیم» تصمیم قابل اجرا نیست. در مثال پیگیری سفارش، اگر کاربر کار را کامل می‌کند اما همچنان روش قبلی را ترجیح می‌دهد، پرسش بعدی درباره ارزش تغییر عادت است، نه رنگ دکمه. پیشرفت را با بسته شدن یک ابهام بسنجید، حتی اگر پاسخ ناخوشایند باشد. انباشتن قابلیت‌ها بدون تغییر پرسش، فقط تشخیص علت شکست را دشوارتر می‌کند.",
        "در کنار گزارش محصول، یک گفت‌وگوی کوتاه و جداگانه درباره ظرفیت تیم داشته باشید. هر عضو بگوید تا بازبینی بعدی واقعاً چه زمانی در اختیار دارد، کدام تعهد بیرونی تغییر کرده و برای انجام مسئولیتش چه کمکی لازم است. تعهد اسمی را با ظرفیت واقعی جایگزین نکنید. اگر یک نفر نمی‌تواند کار توافق‌شده را ادامه دهد، دامنه کار یا تقسیم مسئولیت را آشکارا اصلاح کنید؛ سرزنش و شرم را ابزار مدیریت نکنید. هدف این جلسه تشخیص محدودیت قابل حل است، نه گرفتن قول کار شبانه‌روزی یا مجبور کردن افراد به پنهان کردن خستگی.",
        "در پایان، از پیش یک موعد انتخاب میان ادامه، تغییر مسیر و توقف تعیین کنید. روی همان برگه بنویسید برای ادامه چه شواهدی لازم است و چه محدودیتی اجازه آزمایش بعدی را نمی‌دهد. اگر داده کافی ندارید، تنها وقتی آزمایش را تمدید کنید که سؤال تازه و هزینه قابل‌تحملی داشته باشد؛ نه برای عقب انداختن یک تصمیم سخت. یک پایان منظم هم می‌تواند تصمیم مسئولانه‌ای باشد: روشن کردن تعهدات مشتری، تحویل داده‌ها و ثبت آموخته‌ها. معیار این چارچوب، طولانی‌تر کردن عمر شرکت به هر قیمت نیست؛ حفظ امکان تصمیم صادقانه پیش از تمام شدن توان تیم است.",
      ],
      takeaways: [
        "گزارش هفتگی را با تعهد، نتیجه مشاهده‌شده، ابهام و تصمیم بعدی بنویسید.",
        "از یک فرد قابل‌اعتماد بخواهید درباره تصمیم‌ها سؤال کند؛ داده حساس مشتری را ارسال نکنید.",
        "در یک کار واقعی مشاهده کنید مانع مشتری نیاز نداشتن است یا دشواری استفاده.",
        "برای هر آزمایش، مسئول، موعد، سقف زمان و رفتار قابل‌قبول را از قبل مشخص کنید.",
        "ظرفیت واقعی اعضای تیم را جدا از وضعیت محصول مرور و تعهدات را اصلاح کنید.",
        "معیار ادامه، تغییر مسیر و توقف را پیش از بازبینی بنویسید.",
      ],
      advice: [
        "منظم به همتایان خود گزارش پیشرفت بدهید.",
        "پس از عرضه ناموفق، محصول را اصلاح کنید.",
        "علت علاقه کاربران مشتاق را پیدا کنید.",
      ],
    },
    en: {
      paragraphs: [
        "A startup can lose momentum before it formally closes. The source essay connects demoralization and disappearing from contact with this decline, and argues for staying engaged and iterating. This is a free adaptation of that premise, not a complete translation. The reporting template, experiments, and decision boundaries below are editorial applications, not prescriptions quoted from the author. In particular, persistence here remains conditional on evidence and the team's actual capacity; it is not a promise of eventual success.",
        "Try a weekly note with four fields: commitment, observed result, unresolved question, and next decision. Send it to one trusted reviewer, without confidential customer information. Replace 'worked on sales' with a concrete objection and a named follow-up owner. Then design an observation that distinguishes two explanations. For an order-tracking product, a customer who never returns may lack a recurring need or may struggle with data entry. Watch that customer enter the next real order without coaching. Change one obstacle and define acceptable behavior beforehand, such as independently completing the next entry. Treat the result as evidence about this case, not proof of market demand.",
        "Give the experiment an owner, a review date, and a time budget. If a customer completes the task but still prefers the old workflow, investigate the value of switching rather than polishing another button. Separately review each teammate's actual availability and renegotiate commitments when capacity changes; shame and exhaustion are not management tools. Before the next review, write down the conditions for continuing, changing direction, or stopping. Extend an inconclusive test only with a specific unanswered question and an affordable scope. If stopping is the responsible choice, plan customer handoffs and record the learning rather than leaving obligations unresolved.",
      ],
      takeaways: [
        "Report commitments, observations, open questions, and decisions instead of activity totals.",
        "Observe a real task to separate a usability obstacle from a missing customer need.",
        "Assign each test an owner, deadline, time budget, and observable acceptance condition.",
        "Review team capacity separately and renegotiate unrealistic commitments.",
        "Define continue, change, and stop conditions before reviewing results.",
      ],
      advice: [
        "Keep trusted peers updated regularly.",
        "Iterate when an initial launch disappoints.",
        "Understand what enthusiastic users value.",
      ],
    },
    ar: {
      paragraphs: [
        "قد تفقد الشركة الناشئة حركتها قبل إغلاقها رسميا. تربط فكرة المقال الأصلي هذا التراجع بالإحباط وانقطاع التواصل، وتقترح الحفاظ على الاتصال ومواصلة تعديل المنتج. هذه معالجة حرة لتلك الفكرة وليست ترجمة كاملة. أما نموذج المتابعة والتجارب وحدود القرار التالية فهي تطبيقات تحريرية مقترحة، لا تعليمات منقولة عن الكاتب. والاستمرار هنا مشروط بالأدلة وقدرة الفريق الفعلية، وليس وعدا بأن طول المحاولة يضمن النجاح.",
        "جرب تقريرا أسبوعيا بأربع خانات: الالتزام، والنتيجة الملحوظة، والسؤال المفتوح، والقرار التالي. أرسله إلى مراجع موثوق من دون معلومات العملاء الحساسة. بدلا من عبارة «عملنا على المبيعات»، سجل اعتراضا محددا واسم المسؤول عن متابعته. ثم صمم ملاحظة تفصل بين تفسيرين. في أداة لتتبع الطلبات، قد لا يعود العميل لأنه لا يحتاجها باستمرار، أو لأن إدخال البيانات صعب. راقبه وهو يسجل طلبه الحقيقي التالي من دون إرشاد خطوة بخطوة. غير عائقا واحدا وحدد مسبقا السلوك المقبول، مثل إكمال الإدخال التالي مستقلا. هذه النتيجة دليل يتعلق بالحالة المشاهدة، لا إثبات للطلب في السوق كله.",
        "حدد لكل تجربة مسؤولا وموعد مراجعة وحدا للوقت المخصص لها. إذا أنجز العميل المهمة لكنه فضل طريقته القديمة، فالسؤال التالي عن قيمة تغيير عادته، لا عن لون الزر. وراجع قدرة أعضاء الفريق في لقاء منفصل: ما الوقت المتاح فعلا، وأي التزام يحتاج إلى تعديل؟ لا تجعل اللوم أو الإرهاق وسيلة إدارة. اكتب قبل المراجعة شروط الاستمرار وتغيير الاتجاه والتوقف. لا تمدد تجربة غامضة إلا بسؤال محدد ونطاق يمكن تحمله. وإذا كان التوقف هو الخيار المسؤول، فرتب تسليم بيانات العملاء وتسوية الالتزامات وتوثيق ما تعلمتموه، بدلا من ترك النهاية معلقة.",
      ],
      takeaways: [
        "اكتب الالتزام والملاحظة والسؤال والقرار بدلا من تعداد الأنشطة.",
        "راقب مهمة حقيقية للفصل بين صعوبة الاستخدام وغياب الحاجة.",
        "حدد للتجربة مسؤولا وموعدا وحدا زمنيا وشرط قبول سلوكيا.",
        "راجع قدرة الفريق الفعلية وعدل الالتزامات غير الواقعية.",
        "ضع شروط الاستمرار وتغيير الاتجاه والتوقف قبل تقييم النتائج.",
      ],
      advice: [
        "أطلع زملاءك على التقدم بانتظام.",
        "عدل المنتج إذا خابت آمال الإطلاق.",
        "افهم ما يقدره المستخدمون المتحمسون.",
      ],
    },
  },
  "Startups in 13 Sentences": {
    fa: {
      paragraphs: [
        "ساختن استارتاپ بیشتر از آنکه به یک نقشه جامع و بی‌نقص وابسته باشد، به چند تصمیم تکرارشونده بستگی دارد: با چه کسی کار می‌کنیم، برای چه کسی می‌سازیم و چقدر زود از واقعیت خبر می‌گیریم. این بازنویسی آزاد، توصیه‌های کوتاه مقاله را به یک منطق اجرایی پیوند می‌دهد؛ نه اینکه موفقیت را با سیزده دستور تضمین کند. نقطه شروع، انتخاب هم‌بنیان‌گذار خوب است. ایده می‌تواند با یادگیری تغییر کند، اما ناتوانی تیم در همکاری، تصمیم‌گیری و تحمل فشار، همان فرایند یادگیری را مختل می‌کند. برای کاربرد عملی این اصل، پیش از تعهد بلندمدت یک کار واقعی را با هم انجام دهید و ببینید اختلاف نظر چگونه به تصمیم تبدیل می‌شود.",
        "زود عرضه کردن و تغییر دادن ایده، دو توصیه جدا از هم نیستند. تا وقتی محصول فقط در جلسه‌های داخلی دیده می‌شود، تیم درباره تصویری خیالی از کاربر تصمیم می‌گیرد. نسخه اولیه باید آن‌قدر محدود باشد که بتوان آن را سریع به دست کاربر رساند، اما آن‌قدر کار کند که واکنشی واقعی ایجاد کند. پس از عرضه، دفاع از طرح اولیه وظیفه اصلی نیست؛ باید دید کدام فرض غلط بوده و چه تغییری محصول را مفیدتر می‌کند. اجرای عملی این نگاه می‌تواند با انتخاب یک کار مشخص شروع شود که کاربر باید بدون کمک تیم انجام دهد. جایی که او متوقف می‌شود، ورودی تصمیم بعدی است؛ نه صرفاً یک ایراد ظاهری برای فهرست باگ‌ها.",
        "فهمیدن کاربر یعنی شناختن مسئله از داخل زندگی و کار او، نه جمع‌کردن تأیید برای راه‌حل خودمان. در شروع، محصولی که گروه کوچکی واقعاً به آن نیاز دارد، پایه محکم‌تری از محصولی دارد که افراد زیادی فقط آن را بد نمی‌دانند. این تفاوت در تعریف رشد هم اثر دارد: تعداد ثبت‌نام‌ها به‌تنهایی نمی‌گوید کسی به محصول وابسته شده است. پشتیبانی نزدیک و جدی از همان کاربران اول، هم اعتماد می‌سازد و هم جزئیاتی را آشکار می‌کند که در نمودارها گم می‌شوند. در عمل، وقتی یک مشتری مشکلش را توضیح می‌دهد، فقط تیکت را نبندید؛ بررسی کنید آیا باید خود محصول یا فرایند شروع استفاده تغییر کند تا مشکل تکرار نشود.",
        "اندازه‌گیری، فاصله میان نیت تیم و رفتار واقعی بازار را قابل دیدن می‌کند. اما داشتن داشبورد زیاد با یادگیری یکی نیست؛ باید عددی را دنبال کنیم که تصمیمی را تغییر می‌دهد. برای تبدیل این توصیه به کار هفتگی، می‌توان یک رفتار کلیدی مانند بازگشت کاربر برای انجام دوباره کار اصلی را انتخاب کرد و پس از هر تغییر محصول، آن را بررسی کرد. کنار این سنجه، هزینه زنده ماندن شرکت هم باید روشن باشد. رسیدن به درآمدی که حداقل هزینه زندگی بنیان‌گذاران را پوشش دهد، همان هدف محدودِ سودآوری در حد بقاست؛ نه اثبات کامل مدل کسب‌وکار و نه مجوز استخدام سریع. ارزشش این است که فشار وابستگی فوری به سرمایه بیرونی را کمتر می‌کند و برای یادگیری زمان می‌خرد.",
        "بخش مهمی از پیشرفت از کارهایی می‌آید که انجام نمی‌دهیم. جلسه‌های جذاب، همکاری‌های بزرگ و فرصت‌های ظاهراً معتبر می‌توانند توجه را از محصول و کاربر جدا کنند، حتی اگر روی کاغذ ارزشمند باشند. در همین حال، مسیر استارتاپ پر از جواب منفی و دوره‌های بی‌نتیجه است؛ اگر هر ناکامی را حکم نهایی درباره شرکت بدانیم، فرصت اصلاح از دست می‌رود. توصیه به دلسرد نشدن و ادامه دادن را نباید با اصرار بر یک راه‌حل ناموفق اشتباه گرفت. کاربرد سالم آن، حفظ توان تیم برای آزمودن مسیر بعدی است: هزینه‌ها را کنترل کنیم، از شکست اطلاعات بگیریم و با شواهد تازه روش کار را عوض کنیم، نه اینکه صرفاً زمان و پول بیشتری به همان فرض بدهیم.",
        "آخرین احتیاط، حساب نکردن روی معامله‌ای است که هنوز نهایی نشده است. علاقه یک سرمایه‌گذار، قول یک مشتری بزرگ یا مذاکره با شریک تجاری ممکن است به نتیجه نرسد؛ اگر برنامه هزینه و استخدام بر آن بنا شود، یک تأخیر بیرونی می‌تواند شرکت را به بحران بکشاند. در کاربرد عملی، بودجه پایه را با پول و تعهدات قطعی تنظیم کنید و برای هر معامله باز، مسیر ادامه کار بدون آن را بنویسید. حاصل این توصیه‌ها یک برنامه پرزرق‌وبرق نیست، بلکه ریتمی ساده است: با تیم قابل‌اعتماد کار کنید، چیزی قابل استفاده عرضه کنید، کاربر را بفهمید، اثر تغییر را بسنجید و فرصت ادامه یادگیری را حفظ کنید. هر هفته باید روشن شود چه چیزی آموخته‌ایم و کدام تصمیم بر اساس آن عوض شده است.",
      ],
      takeaways: [
        "پیش از انتخاب هم‌بنیان‌گذار، همکاری و حل اختلاف را در یک کار واقعی امتحان کنید.",
        "نسخه اولیه را حول یک کار قابل انجام عرضه کنید و بر اساس رفتار کاربر تغییر دهید.",
        "یک گروه کوچک با نیاز جدی را انتخاب کنید؛ رضایت سطحی جمع بزرگ را با تقاضای واقعی اشتباه نگیرید.",
        "گفت‌وگوهای پشتیبانی را به اصلاح محصول و تجربه شروع استفاده تبدیل کنید.",
        "یک سنجه رفتاری تصمیم‌ساز را هفتگی بررسی کنید، نه فقط تعداد ثبت‌نام‌ها را.",
        "هزینه بقا و درآمد لازم برای پوشش حداقل زندگی بنیان‌گذاران را جداگانه حساب کنید.",
        "برای معامله‌های نهایی‌نشده، برنامه جایگزین بنویسید و هزینه قطعی ایجاد نکنید.",
      ],
      advice: [
        "در جلسه هفتگی، یک مشاهده واقعی از کاربر و تصمیم ناشی از آن را ثبت کنید.",
        "برای نسخه بعدی، یک مانع اصلی کاربر را حذف کنید و تغییر سنجه مرتبط را ببینید.",
        "یک فعالیت پرهزینه در تقویم را که به یادگیری از کاربر یا بقای شرکت کمک نمی‌کند، کنار بگذارید.",
        "دو برنامه نقدینگی داشته باشید: با نهایی‌شدن معامله و بدون آن؛ تعهدات پایه را با دومی بسنجید.",
        "پس از یک نتیجه ناموفق، فرض و روش را بازبینی کنید؛ ادامه دادن را با تکرار بی‌تغییر یکی نگیرید.",
      ],
    },
    en: {
      paragraphs: [
        "A startup is shaped by a few recurring decisions more than by a comprehensive plan. This free adaptation connects the essay's short recommendations into an operating approach, rather than treating them as a guarantee. Choosing good cofounders comes first because the initial idea can change, while a team unable to work through disagreement will struggle to learn. Launching early and allowing the idea to evolve belong together: a usable first version exposes assumptions to reality. As a practical application, give a user one concrete task and observe where the product fails them before defending the original design.",
        "Understanding users means learning about their actual needs, not collecting approval for your solution. A small group that strongly needs the product is a better starting point than a large audience with mild interest. Close customer service helps reveal the details behind that need and builds trust while the product is still rough. Measurement makes the resulting learning visible. In practice, choose a behavior that would change your next decision, such as returning to complete the core task, rather than treating registrations as sufficient evidence. Turn repeated support problems into product improvements, then check whether behavior changes.",
        "Survival preserves the opportunity to keep learning. Ramen profitability is the limited goal of covering founders' basic living expenses, not proof that the whole business model is solved or a reason to hire quickly. Avoid distractions that consume the attention needed for users and product work. Setbacks are expected; staying in the game should mean revising a failed approach rather than repeating it without evidence. Finally, deals can fall through. A practical extension is to budget against confirmed resources, keep an operating plan that does not depend on an unfinished deal, and review each week what the team learned and what it changed as a result.",
      ],
      takeaways: [
        "Test cofounder collaboration on real work before making a long-term commitment.",
        "Ship a usable core task early, then revise the idea from observed user behavior.",
        "Serve a small group with a strong need and use support conversations to improve the product.",
        "Track a decision-relevant behavior alongside the cost of keeping the founders going.",
        "Keep spending commitments independent of deals that have not closed.",
      ],
      advice: [
        "Record one user observation and the decision it changes in the weekly review.",
        "Remove one distraction and address one repeated obstacle in the core user task.",
        "Maintain a cash plan that still works if the pending deal does not happen.",
      ],
    },
    ar: {
      paragraphs: [
        "تتشكل الشركة الناشئة عبر قرارات متكررة أكثر مما تتشكل عبر خطة شاملة. تربط هذه المعالجة الحرة توصيات المقال القصيرة بمنهج عملي، ولا تقدمها بوصفها ضمانا للنجاح. يبدأ الأمر باختيار شركاء تأسيس جيدين؛ فالفكرة الأولى قابلة للتغيير، لكن فريقا لا يستطيع معالجة خلافاته سيجد صعوبة في التعلم. والإطلاق المبكر وتطوير الفكرة توصيتان متكاملتان: نسخة قابلة للاستخدام تضع الافتراضات أمام الواقع. ولتطبيق ذلك، أعط المستخدم مهمة محددة وراقب أين يتعثر، بدلا من الدفاع عن التصميم قبل فهم المشكلة.",
        "فهم المستخدم يعني التعرف إلى حاجته الفعلية، لا جمع عبارات الموافقة على الحل. مجموعة صغيرة تحتاج المنتج بجدية نقطة انطلاق أقوى من جمهور واسع لا يبدي سوى اهتمام محدود. وتكشف خدمة العملاء القريبة تفاصيل هذه الحاجة وتبني الثقة بينما لا يزال المنتج ناقصا. أما القياس فيجعل أثر التعلم مرئيا. كتطبيق عملي، اختر سلوكا يؤثر في القرار التالي، مثل عودة المستخدم لإنجاز المهمة الأساسية، ولا تعتبر التسجيل وحده دليلا كافيا على القيمة. حول المشكلات المتكررة في الدعم إلى تحسينات في المنتج، ثم راقب إن كان السلوك قد تغير.",
        "البقاء يمنح الفريق فرصة لمواصلة التعلم. والوصول إلى إيراد يغطي الحد الأدنى لمعيشة المؤسسين هدف محدود يقلل الاعتماد العاجل على التمويل، وليس إثباتا لاكتمال نموذج العمل أو مبررا للتوظيف السريع. تجنب المشتتات التي تسحب الانتباه من المستخدم والمنتج. والإخفاقات متوقعة؛ الاستمرار المفيد يقتضي تعديل النهج الذي لم ينجح، لا تكراره بلا أدلة جديدة. وأخيرا، قد تفشل الصفقات رغم تقدم المفاوضات. لذلك، كتطبيق عملي، ابن الميزانية على الموارد المؤكدة، واحتفظ بخطة تشغيل لا تعتمد على صفقة لم تغلق، وراجع أسبوعيا ما تعلمه الفريق وما غيره بناء عليه.",
      ],
      takeaways: [
        "اختبر التعاون مع شريك التأسيس في عمل حقيقي قبل الالتزام الطويل.",
        "أطلق مهمة أساسية قابلة للإنجاز مبكرا، وعدل الفكرة وفق سلوك المستخدم.",
        "اخدم مجموعة صغيرة ذات حاجة قوية، وحول ملاحظات الدعم إلى تحسينات.",
        "راقب سلوكا يغير قراراتك إلى جانب تكلفة بقاء المؤسسين.",
        "لا تربط التزامات الإنفاق بصفقات لم تغلق بعد.",
      ],
      advice: [
        "سجل في المراجعة الأسبوعية ملاحظة من مستخدم والقرار الذي تغير بسببها.",
        "احذف نشاطا مشتتا وعالج عائقا متكررا في المهمة الأساسية.",
        "احتفظ بخطة نقدية تصمد إذا لم تتم الصفقة المنتظرة.",
      ],
    },
  },
  "The Equity Equation": {
    fa: {
      paragraphs: [
        "واگذاری سهام معمولاً با این سؤال شروع می‌شود که چقدر از شرکت را از دست می‌دهیم. اما درصد مالکیت به‌تنهایی معیار خوبی برای تصمیم نیست؛ سهم بزرگ از شرکتی که پیش نمی‌رود لزوماً از سهم کوچک‌تر در شرکتی توانمندتر ارزشمندتر نیست. ایده مرکزی معادله سهام این است که هر واگذاری را در برابر ارزشی بسنجیم که به شرکت اضافه می‌کند. بنابراین پیش از بحث بر سر درصد، باید معلوم کنیم سرمایه‌گذار یا همکار تازه کدام محدودیت واقعی را برطرف می‌کند و چرا شرکت بدون او به همان نتیجه نمی‌رسد.",
        "منطق حساب ساده است: اگر پس از معامله ۹۰ درصد از سهم قبلی شما باقی بماند، ارزش کل شرکت باید بیش از یک تقسیم بر ۰٫۹، یعنی حدود ۱٫۱۱۱ برابر شود تا ارزش سهم شما افزایش پیدا کند. پس واگذاری ۱۰ درصد با افزایش ۱۰ درصدی ارزش جبران نمی‌شود؛ در این حالت ۹۰ درصدِ ۱۱۰ هنوز فقط ۹۹ است. این محاسبه درباره سهم باقی‌مانده از مالکیت قبلی شماست، نه الزاماً مالکیت کل شرکت. فایده‌اش هم پیش‌بینی دقیق آینده نیست؛ یک حداقل روشن می‌دهد تا به‌جای احساس زیان یا هیجان معامله، درباره اندازه ارزش افزوده حرف بزنیم.",
        "در جذب سرمایه، پرسش بعدی این است که پول و همراهی سرمایه‌گذار چگونه این افزایش ارزش را ایجاد می‌کنند. آیا نقدینگی فرصت کافی برای رسیدن به یک محصول قابل‌فروش می‌دهد؟ آیا یک مانع توزیع را برمی‌دارد یا احتمال تعطیلی شرکت را کم می‌کند؟ صرف طولانی‌تر شدن عمر شرکت، بدون برنامه‌ای برای یادگیری و پیشرفت، پاسخ کافی نیست. برای کاربرد عملی این منطق، مسیر بدون سرمایه را کنار مسیر با سرمایه بنویسید و برای هرکدام نقطه عطف، هزینه و مهم‌ترین فرض را مشخص کنید؛ قیمت اعلام‌شده در جلسه جای این مقایسه را نمی‌گیرد.",
        "همین نگاه درباره سهام یک همکار کلیدی هم مفید است. صرفه‌جویی در درصد سهام، اگر باعث از دست رفتن فردی شود که گلوگاه اصلی شرکت را حل می‌کند، می‌تواند معامله بدی باشد. در مقابل، عنوان شغلی بزرگ یا سابقه چشمگیر به‌خودی‌خود ارزش افزوده نیست. باید بتوان توضیح داد این فرد چه خروجی متفاوتی می‌سازد: مثلاً تحویل محصولی که تیم فعلی قادر به ساختنش نیست، یا ایجاد یک مسیر فروش که امروز وجود ندارد. در این اقتباس، تعریف خروجی و زمان ارزیابی، راهی عملی برای تبدیل آن منطق اقتصادی به تصمیم استخدام است؛ نه یک درصد ثابت برای همه نقش‌ها.",
        "مرز مهم این چارچوب، نامطمئن بودن برآورد ارزش آینده است. ممکن است حساب درصدها درست باشد اما فرض اصلی درباره اثر سرمایه یا استخدام غلط از آب دربیاید. به همین دلیل بهتر است به‌جای یک عدد خوش‌بینانه، چند سناریو بسازید و ببینید کدام فرض نتیجه را عوض می‌کند. همچنین این معادله ساده تمام قرارداد را توصیف نمی‌کند: حقوق کنترلی، تعهدات و شرایط دریافت عایدی می‌توانند نتیجه واقعی را تغییر دهند. این ملاحظه اجرایی جای بررسی حقوقی را نمی‌گیرد؛ فقط یادآوری می‌کند که مقایسه درصد مالکیت، پایان بررسی معامله نیست.",
        "خروجی مفید برای جلسه بعدی، یک برگه تصمیم کوتاه است: چه سهمی واگذار می‌شود، چه مقدار از سهم قبلی باقی می‌ماند، حداقل افزایش ارزش لازم چقدر است و چه شواهدی از عبور از آن حد داریم. کنار آن، بهترین گزینه جایگزین و ریسک تحقق‌نیافتن وعده‌ها را بنویسید. اگر تنها دفاع از معامله این است که درصد کمی می‌دهیم، هنوز مسئله اصلی پاسخ نگرفته است. هدف نه حفظ هر درصد به هر قیمت است و نه توجیه هر رقیق‌شدن با وعده رشد؛ هدف این است که سهم باقی‌مانده، با فرض‌های قابل دفاع، از قبل ارزشمندتر شود.",
      ],
      takeaways: [
        "پیش از مذاکره درصد، گلوگاهی را نام ببرید که سرمایه یا همکار تازه باید حل کند.",
        "حداقل ضریب افزایش ارزش را با یک تقسیم بر نسبت سهم باقی‌مانده محاسبه کنید.",
        "واگذاری ۱۰ درصد به بیش از ۱۱٫۱ درصد افزایش ارزش نیاز دارد؛ افزایش ۱۰ درصدی کافی نیست.",
        "مسیر با معامله و بدون معامله را با نقطه عطف، هزینه و فرض‌های یکسان مقایسه کنید.",
        "ارزش همکار کلیدی را به خروجی متفاوت و قابل ارزیابی وصل کنید، نه فقط عنوان و سابقه.",
        "سناریوی بدبینانه و شرایط حقوقی را پیش از تصمیم بررسی کنید؛ معادله جای قرارداد را نمی‌گیرد.",
      ],
      advice: [
        "برای پیشنهاد فعلی، درصد واگذاری و حداقل افزایش ارزش جبران‌کننده را در یک سطر بنویسید.",
        "سه فرض اصلی درباره ارزش افزوده طرف مقابل را فهرست کنید و برای هرکدام یک شاهد بخواهید.",
        "پیش از امضا، گزینه جایگزین و اثر حقوق کنترلی و مالی قرارداد را با مشاور بررسی کنید.",
      ],
    },
    en: {
      paragraphs: [
        "An equity decision should not begin and end with the percentage a founder gives away. Ownership is a claim on a business, and a smaller claim on a more valuable business can be worth more. The central question is whether the investor or new colleague adds enough value to make the remaining stake more valuable than it would have been without the deal. Protecting a percentage while leaving the company's main bottleneck unresolved can be expensive.",
        "The arithmetic supplies a useful threshold. If a transaction leaves you with 90 percent of your previous stake, total company value must rise by more than one divided by 0.9, or roughly 1.111 times, for you to come out ahead. A ten percent increase does not offset ten percent dilution: 0.9 times 1.1 is only 0.99. This is a comparison with your previous ownership, not a claim that you personally own the entire company. The equation clarifies the hurdle; it does not forecast the outcome.",
        "For financing, explain how cash or investor support changes the company's prospects: reaching a sellable product, removing a distribution constraint, or reducing the risk of running out of money. For a key hire, identify the result the existing team cannot deliver without that person. As a practical application, compare the with-deal and without-deal paths using explicit milestones and assumptions. An impressive title or a high headline valuation does not establish the added value by itself.",
        "The uncertain part is the estimate of future value, not the multiplication. In applying the idea, test a downside case and name the assumptions that reverse the decision. The simple equation also does not capture every contractual right, control provision, or payout term, so legal review remains a separate requirement. A useful decision memo records the dilution, the break-even uplift, the evidence for exceeding it, and the best alternative. Neither avoiding all dilution nor accepting it on the strength of a growth story is a sound default.",
      ],
      takeaways: [
        "Name the bottleneck the proposed investor or colleague will remove before negotiating a percentage.",
        "Calculate the break-even value multiplier as one divided by the fraction of your stake retained.",
        "Compare the deal with a realistic no-deal path, using explicit milestones rather than prestige.",
        "Stress-test the value assumptions and review control and payout terms separately.",
      ],
      advice: [
        "Put the proposed dilution and required value uplift on one line.",
        "Ask for evidence behind the three assumptions driving the expected contribution.",
        "Document the best alternative and review contractual rights before signing.",
      ],
    },
    ar: {
      paragraphs: [
        "لا ينبغي أن يبدأ قرار منح حصة في الشركة وينتهي عند النسبة التي يتنازل عنها المؤسس. فالملكية حصة من قيمة مشروع، وقد تكون حصة أصغر في شركة أقوى أكثر قيمة من حصة كبيرة في شركة متعثرة. السؤال الأساسي هو ما إذا كان المستثمر أو الزميل الجديد يضيف قيمة تكفي لجعل حصتك المتبقية أعلى قيمة مما كانت ستكون عليه من دون الاتفاق. الحفاظ على النسبة مع إبقاء العائق الرئيسي أمام الشركة ليس بالضرورة قرارا اقتصاديا جيدا.",
        "يوفر الحساب عتبة واضحة: إذا احتفظت بعد الصفقة بتسعين بالمئة من حصتك السابقة، فيجب أن تزيد قيمة الشركة إلى أكثر من واحد مقسوما على ٠٫٩، أي نحو ١٫١١١ من قيمتها السابقة، لكي تستفيد. زيادة القيمة بعشرة بالمئة لا تعوض تخفيف الملكية بعشرة بالمئة؛ فحاصل ضرب ٠٫٩ في ١٫١ هو ٠٫٩٩ فقط. المقارنة هنا مع حصتك السابقة، ولا تفترض أنك تملك الشركة كلها. فائدة المعادلة تحديد الحد الأدنى المطلوب، لا تقديم توقع مضمون للمستقبل.",
        "عند جمع التمويل، وضح كيف يغير المال أو دعم المستثمر فرص الشركة: الوصول إلى منتج قابل للبيع، أو إزالة عائق في التوزيع، أو تقليل خطر نفاد السيولة. وعند توظيف شخص أساسي، حدد النتيجة التي لا يستطيع الفريق الحالي تحقيقها من دونه. ولتطبيق الفكرة عمليا، قارن مسار الشركة مع الاتفاق بمسارها بدونه باستخدام مراحل إنجاز وافتراضات صريحة. اللقب الكبير أو التقييم المرتفع في المفاوضات لا يثبتان وحدهما وجود قيمة مضافة.",
        "الجزء غير المؤكد هو تقدير القيمة المستقبلية، لا عملية الضرب. لذلك اختبر سيناريو متحفظا وحدد الافتراضات التي قد تقلب القرار. كذلك لا تختزل المعادلة البسيطة حقوق التحكم أو الالتزامات أو شروط توزيع العوائد؛ فمراجعة العقد تبقى عملا مستقلا. مذكرة قرار مفيدة تسجل نسبة التخفيف، والزيادة اللازمة للتعادل، والأدلة على تجاوزها، وأفضل بديل متاح. الهدف ليس رفض كل تنازل أو تبرير كل تنازل بوعد نمو، بل زيادة قيمة الحصة المتبقية على أساس قابل للدفاع عنه.",
      ],
      takeaways: [
        "حدد العائق الذي سيزيله المستثمر أو الزميل الجديد قبل مناقشة نسبة الملكية.",
        "احسب معامل زيادة القيمة اللازم للتعادل بقسمة واحد على نسبة حصتك المحتفظ بها.",
        "قارن الاتفاق بمسار واقعي بدونه، مع مراحل إنجاز وافتراضات واضحة.",
        "اختبر تقديرات القيمة وراجع حقوق التحكم وشروط العوائد بصورة مستقلة.",
      ],
      advice: [
        "اكتب نسبة التخفيف والزيادة المطلوبة في القيمة في سطر واحد.",
        "اطلب دليلا على كل من الافتراضات الثلاثة الأساسية وراء القيمة المضافة المتوقعة.",
        "وثق أفضل بديل وراجع الحقوق التعاقدية قبل التوقيع.",
      ],
    },
  },
  "Don't Talk to Corp Dev": {
    fa: {
      paragraphs: [
        "تماس یک شرکت بزرگ برای صحبت درباره خرید استارتاپ می‌تواند شبیه تأیید نهایی مسیر به نظر برسد. اما علاقه یک خریدار احتمالی نه قرارداد است، نه درآمد و نه نشانه قطعی ارزش محصول برای مشتری. مسئله اصلی این نوشته حفظ تمرکز است: اگر تصمیمی برای فروش شرکت ندارید، گفت‌وگوی اکتشافی درباره تملک ممکن است پیش از آنکه چیزی به کسب‌وکار اضافه کند، توجه لازم برای ساختنش را بگیرد. سؤال اول نباید این باشد که چه زمانی جلسه بگذاریم؛ باید روشن کنیم اصلاً چرا می‌خواهیم وارد این مسیر شویم.",
        "منظور از Corp Dev در این بحث، تیم توسعه شرکتی است که فرصت‌های خرید و ادغام را بررسی می‌کند؛ نه هر مدیر فروش یا مسئول همکاری تجاری. برای این تیم، آشنایی با ده‌ها استارتاپ بخشی از کار روزانه است و بسیاری از این رابطه‌ها هرگز به معامله نمی‌رسند. برای بنیان‌گذار، همان چند جلسه می‌تواند بخش بزرگی از ظرفیت تصمیم‌گیری هفته را مصرف کند. این تفاوت در هزینه فرصت مهم است: طرف مقابل با بررسی شما کار خودش را پیش می‌برد، ولی شما ممکن است با بررسی پیشنهاد او از کار اصلی شرکت دور شوید.",
        "دام معمول با یک دعوت کم‌هزینه شروع می‌شود: فقط آشنا شویم، محصول را نشان بدهید، چند عدد بفرستید. هر قدم به‌تنهایی قابل دفاع است، اما کنار هم یک فرایند می‌سازند که پایان و احتمال موفقیت روشنی ندارد. حتی وقتی در جلسه نیستید، ذهن می‌تواند مشغول قیمت احتمالی فروش یا زندگی پس از معامله باشد. آن وقت یک مشکل قابل‌حل در محصول یا فروش، در مقایسه با تصور خروج آسان، بی‌ارزش جلوه می‌کند. هزینه واقعی فقط ساعت‌های تقویم نیست؛ تغییر معیاری است که با آن درباره کار روزانه قضاوت می‌کنید.",
        "اگر شرکت مسیر مستقلی دارد و قصد فروش ندارید، پاسخ کوتاه و محترمانه معمولاً از یک زنجیره جلسه مبهم بهتر است. لازم نیست برای حفظ رابطه وارد مذاکره شوید؛ می‌توانید توضیح دهید که اکنون روی ساخت کسب‌وکار متمرکزید و فرایند فروش را دنبال نمی‌کنید. اگر موضوع واقعاً همکاری تجاری است، آن را از بحث تملک جدا کنید و درباره مشتری، تعهد و خروجی مشخص حرف بزنید. چنین مرزی دشمنی با شرکت‌های بزرگ نیست؛ جلوگیری از تبدیل یک احتمال دور به اولویت روزانه تیم است.",
        "وقتی فروش واقعاً یکی از گزینه‌های جدی است، توصیه عملی تغییر می‌کند: به‌جای کنجکاوی بی‌انتها، یک فرایند آگاهانه بسازید. به‌عنوان کاربرد اجرایی این ایده، پیش از ادامه روشن کنید چرا فروش را بررسی می‌کنید، چه کسی در طرف مقابل اختیار تصمیم دارد، گام بعدی چیست و چه زمانی دوباره درباره ادامه مسیر تصمیم می‌گیرید. اطلاعات حساس را متناسب با مرحله و با مشورت حقوقی به اشتراک بگذارید. این‌ها تضمین بسته‌شدن معامله نیستند؛ کمک می‌کنند علاقه اولیه را با تعهد واقعی اشتباه نگیرید و هزینه مذاکره را قابل مشاهده نگه دارید.",
        "آزمون نهایی ساده است: اگر فردا خریدار احتمالی کنار بکشد، شرکت شما در چه وضعی خواهد بود؟ اگر پاسخ این است که فروش، محصول و ارتباط با مشتری هفته‌ها متوقف شده‌اند، مذاکره بیش از حد از کسب‌وکار تغذیه کرده است. برای اجرای این اصل، مسئولیت کارهای جاری را روشن نگه دارید و در بازبینی هفتگی، پیشرفت معامله را جدا از پیشرفت شرکت بسنجید. هدف این نیست که هیچ‌وقت نفروشید؛ هدف این است که تصمیم فروش از دل وضعیت واقعی شرکت بیاید، نه از خستگی و جذابیت یک وعده نامطمئن.",
      ],
      takeaways: [
        "پیش از پذیرش جلسه تملک، با هم‌بنیان‌گذاران روشن کنید آیا واقعاً فروش شرکت را بررسی می‌کنید.",
        "تماس تیم توسعه شرکتی را پیشنهاد خرید یا تأیید تناسب محصول و بازار حساب نکنید.",
        "اگر قصد فروش ندارید، پاسخ محترمانه و روشن بدهید و جلسات اکتشافی را ادامه ندهید.",
        "همکاری تجاری را با خروجی مشخص از گفت‌وگو درباره خرید شرکت جدا نگه دارید.",
        "برای مذاکره جدی، صاحب تصمیم، گام بعدی و زمان بازبینی ادامه مسیر را مشخص کنید.",
        "پیشرفت محصول و فروش را مستقل از مذاکره بسنجید تا توقف معامله به توقف شرکت تبدیل نشود.",
      ],
      advice: [
        "پاسخ پیشنهادی در صورت نداشتن قصد فروش: از توجه شما ممنونیم؛ در حال حاضر روی رشد مستقل شرکت تمرکز داریم و وارد فرایند فروش نمی‌شویم.",
        "پیش از جلسه بعد، در یک یادداشت داخلی دلیل بررسی فروش و هزینه زمانی این مسیر را بنویسید.",
        "اگر هیچ گام مشخصی از طرف خریدار وجود ندارد، به‌جای افزودن جلسه، درباره توقف گفت‌وگو تصمیم بگیرید.",
      ],
    },
    en: {
      paragraphs: [
        "An acquisition inquiry can feel like validation, but attention from a large company is not a transaction, revenue, or proof that customers need your product. The central issue is focus. If you have not decided to consider selling, exploratory acquisition conversations can consume the attention needed to build the business before they produce anything of value. Decide whether a sale belongs on the agenda before deciding when to meet.",
        "Corporate development teams investigate potential acquisitions as part of their normal work. Many introductions never become deals. The cost is asymmetric: a buyer advances its search by meeting another startup, while a founder may divert a substantial share of the week's decision-making capacity. A sequence of apparently harmless introductions, demos, and requests for numbers can become a process with no clear endpoint.",
        "The distraction also extends beyond the calendar. Imagining an exit can make ordinary product and sales problems feel less worth solving. If you are not interested in selling, a polite, direct decline protects the company better than indefinite exploratory meetings. Keep genuine commercial partnerships separate from acquisition discussions and evaluate them through concrete commitments and customer value.",
        "If selling is a serious option, make it an intentional process. As an operating application of this principle, document the reason for considering a sale, identify the buyer's decision-maker, and agree on a next step and a review date. Share sensitive information with appropriate legal guidance. Continue measuring product and sales progress separately: if the buyer walks away tomorrow, the company should still have an operating plan rather than weeks of neglected work.",
      ],
      takeaways: [
        "Align with co-founders on whether a sale is genuinely under consideration before accepting acquisition meetings.",
        "Do not treat a corporate development introduction as an offer or evidence of product-market fit.",
        "Decline clearly when you are not selling; separate commercial partnerships from acquisition talks.",
        "For a serious process, identify decision authority, a concrete next step, and a review date while protecting ongoing operations.",
      ],
      advice: [
        "If you are not selling, say that the team is focused on building an independent business rather than accepting an exploratory meeting.",
        "Before each additional meeting, ask what new commitment or decision makes the time worthwhile.",
        "Review the business on the assumption that the acquisition may never close.",
      ],
    },
    ar: {
      paragraphs: [
        "قد يبدو اتصال شركة كبيرة لاستكشاف الاستحواذ اعترافا بنجاح المشروع، لكنه ليس صفقة ولا إيرادا ولا دليلا على حاجة العملاء إلى المنتج. القضية الأساسية هنا هي التركيز. إذا لم تقرر أصلا النظر في بيع الشركة، فقد تستهلك المحادثات الاستكشافية الانتباه الذي تحتاجه لبنائها قبل أن تضيف أي قيمة. لذلك يسبق سؤال لماذا نفكر في البيع سؤال متى نعقد الاجتماع.",
        "المقصود بفريق التطوير المؤسسي هنا هو الفريق الذي يبحث فرص الاستحواذ والاندماج، لا كل مسؤول عن شراكة تجارية. التعرف إلى شركات ناشئة كثيرة جزء من عمله، ومعظم العلاقات الأولية لا تتحول بالضرورة إلى صفقات. تكلفة الوقت غير متساوية: ينجز المشتري المحتمل عمله بمقابلتك، بينما قد تستهلك أنت جزءا كبيرا من قدرتك الأسبوعية على اتخاذ القرار. ويمكن لسلسلة تعارف وعروض وطلبات بيانات صغيرة أن تتحول إلى مسار بلا نهاية واضحة.",
        "لا يقتصر التشتيت على ساعات الاجتماعات. تخيل الخروج من الشركة قد يجعل مشكلات المنتج والمبيعات اليومية تبدو أقل استحقاقا للجهد. إذا لم تكن راغبا في البيع، فالرفض المهذب والواضح أفضل من الاستمرار في محادثات مفتوحة للحفاظ على العلاقة. وإذا كان الموضوع شراكة تجارية حقيقية، فافصلها عن الاستحواذ وناقش التزامات محددة وقيمة يمكن أن تصل إلى العميل، لا احتمالات غامضة.",
        "أما إذا كان البيع خيارا جديا، فاجعل البحث فيه عملية مقصودة. كتطبيق تشغيلي للفكرة، اكتب سبب التفكير في البيع، وحدد صاحب القرار لدى المشتري والخطوة التالية وموعد مراجعة الاستمرار. شارك المعلومات الحساسة بما يناسب المرحلة ومع مشورة قانونية. وفي الوقت نفسه، قس تقدم المنتج والمبيعات بصورة مستقلة: إذا انسحب المشتري غدا، ينبغي أن تبقى لدى الشركة خطة تشغيل لا أسابيع من العمل المؤجل.",
      ],
      takeaways: [
        "اتفق مع الشركاء المؤسسين على ما إذا كان البيع خيارا حقيقيا قبل قبول اجتماعات الاستحواذ.",
        "لا تعتبر اتصال التطوير المؤسسي عرض شراء أو دليلا على ملاءمة المنتج للسوق.",
        "ارفض بوضوح عندما لا تنوي البيع، وافصل الشراكات التجارية عن محادثات الاستحواذ.",
        "في المسار الجدي، حدد سلطة القرار والخطوة التالية وموعد المراجعة، مع حماية التشغيل اليومي.",
      ],
      advice: [
        "عند عدم الرغبة في البيع، وضح أن الفريق يركز حاليا على بناء شركة مستقلة بدلا من قبول لقاء استكشافي.",
        "قبل أي اجتماع إضافي، اسأل عن الالتزام أو القرار الجديد الذي يبرر وقته.",
        "راجع خطة الشركة على أساس احتمال عدم إتمام الاستحواذ.",
      ],
    },
  },
  "Do Things that Don't Scale": {
    fa: {
      paragraphs: [
        "در شروع یک شرکت، وسوسه طبیعی این است که همه‌چیز از روز اول scalable باشد: فرایندها، فروش، جذب کاربر، پشتیبانی و حتی فرهنگ. اما واقعیت شروع، بیشتر شبیه ساختن اعتماد با دست است تا ساختن ماشین رشد. بنیان‌گذار باید نزدیک کاربر بماند، خودش درد را بشنود و خودش بخشی از تجربه اولیه را بسازد.",
        "کار غیرقابل‌مقیاس، اگر درست انتخاب شود، اتلاف وقت نیست؛ ابزار یادگیری است. وقتی بنیان‌گذار خودش با کاربر صحبت می‌کند، خودش onboarding انجام می‌دهد یا خودش کیفیت اولین تجربه را نگه می‌دارد، چیزهایی می‌فهمد که هیچ داشبوردی در هفته‌های اول نشان نمی‌دهد. این کارها برای همیشه نمی‌مانند، اما DNA محصول و سازمان را شکل می‌دهند.",
        "معیار مهم این است که کار دستی باید به یادگیری یا وفاداری تبدیل شود. اگر فقط بنیان‌گذار را خسته کند و insight نسازد، دام است. اما اگر باعث شود کاربر حس کند با یک تیم جدی طرف است، یا تیم بفهمد ارزش واقعی کجا ساخته می‌شود، همان کار کوچک می‌تواند نقطه شروع رشد بزرگ باشد.",
        "کار دستی وقتی ارزشش را حفظ می‌کند که هر بار چیزی به روش کار اضافه کند. تجربه‌های پشتیبانی، فروش یا راه‌اندازی را ثبت کنید و الگوهای تکرارشونده را از دل آن بیرون بکشید؛ بعد فقط همان بخش‌هایی را خودکار کنید که منطقشان روشن شده است. این ترتیب جلوی آن را می‌گیرد که تیم، فرایند مبهمی را زودتر از موعد به نرم‌افزار تبدیل کند.",
        "هم‌زمان باید نقطه توقف را از قبل تعریف کرد. وقتی یک رفتار ثابت شد، کیفیت قابل اندازه‌گیری پیدا کرد و حجم کار از توان تیم گذشت، نوبت ساختن فرایند یا ابزار می‌رسد. هدف کار غیرقابل‌مقیاس ماندن نیست؛ هدف این است که پیش از مقیاس دادن، بدانیم دقیقاً چه چیزی ارزش مقیاس دادن دارد.",
      ],
      takeaways: [
        "در فاز صفر و یک، با کاربرها مستقیم حرف بزن و تجربه را دستی کامل کن.",
        "قبل از automation، بفهم کدام بخش تجربه واقعا ارزش می‌سازد.",
        "کار غیرقابل‌مقیاس باید موقت، هدفمند و یادگیری‌ساز باشد.",
        "الگوهای تکرارشونده در کار دستی را ثبت کن و فقط پس از روشن شدن منطق، آن‌ها را خودکار کن.",
        "برای عبور از کار دستی به فرایند مقیاس‌پذیر، معیار حجم، کیفیت و ثبات تعریف کن.",
      ],
    },
    en: {
      paragraphs: [
        "At the beginning of a company, it is tempting to make everything scalable from day one: acquisition, sales, onboarding, support, even culture. But the beginning is usually less like building a growth machine and more like earning trust by hand. The founder has to stay close to users, hear the pain directly, and help create the first version of the experience personally.",
        "Unscalable work is not waste when it is chosen well. It is a learning instrument. When founders onboard users themselves, answer support, or protect quality manually, they learn things that early dashboards cannot reveal. These habits should not last forever, but they often shape the product and the organization.",
        "The operating test is whether the manual work creates learning or loyalty. If it only exhausts the founder, it is a trap. If it helps users feel that a serious team is listening, or helps the team see where value is really created, a small manual act can become the root of large growth.",
      ],
      takeaways: [
        "In the earliest stage, talk to users directly and complete the experience manually.",
        "Before automating, learn which part of the experience creates real value.",
        "Unscalable work should be temporary, intentional, and insight-generating.",
      ],
    },
    ar: {
      paragraphs: [
        "في بداية الشركة، من السهل أن يرغب المؤسس في جعل كل شيء قابلا للتوسع منذ اليوم الأول: الاكتساب، البيع، الانضمام، الدعم وحتى الثقافة. لكن البداية غالبا لا تشبه آلة نمو جاهزة؛ إنها أقرب إلى بناء الثقة باليد. على المؤسس أن يبقى قريبا من المستخدم، يسمع الألم مباشرة، ويساهم بنفسه في تشكيل التجربة الأولى.",
        "العمل غير القابل للتوسع ليس هدرا إذا تم اختياره بعناية؛ إنه أداة تعلم. عندما يقوم المؤسس بإدخال المستخدمين بنفسه، أو يجيب عن الدعم، أو يحافظ على الجودة يدويا، يرى أشياء لا تكشفها لوحات البيانات في البداية. هذه الأعمال لا يجب أن تبقى إلى الأبد، لكنها تصنع ملامح المنتج والمنظمة.",
        "السؤال التشغيلي هو: هل هذا العمل اليدوي يصنع تعلما أو ولاء؟ إذا كان يستهلك المؤسس فقط فهو فخ. أما إذا جعل المستخدم يشعر أن فريقا جادا يستمع إليه، أو جعل الفريق يفهم أين تولد القيمة، فقد يصبح الفعل الصغير أساس نمو كبير.",
      ],
      takeaways: [
        "في المرحلة الأولى، تحدث مع المستخدمين مباشرة وأكمل التجربة يدويا.",
        "قبل الأتمتة، افهم أي جزء من التجربة يخلق القيمة الحقيقية.",
        "العمل غير القابل للتوسع يجب أن يكون مؤقتا ومقصودا ومولدا للتعلم.",
      ],
    },
  },
  "Startup = Growth": {
    fa: {
      paragraphs: [
        "همه کسب‌وکارهای کوچک استارتاپ نیستند. تفاوت اصلی، ظرفیت رشد سریع است. یک مغازه خوب، یک شرکت خدماتی سودده یا یک محصول niche می‌تواند ارزشمند باشد، اما اگر منطق اصلی آن رشد سریع و بزرگ شدن تکرارپذیر نباشد، با تعریف venture-scale هم‌خوان نیست.",
        "این نگاه برای تصمیم‌گیری سرمایه‌گذاری و استراتژی مهم است. اگر شرکت واقعا استارتاپ است، باید بازار، محصول و مدل توزیع آن توان رشد نمایی داشته باشند. در غیر این صورت، فشار دادن آن به قالب استارتاپ فقط تیم را خسته و انتظارات را نادرست می‌کند.",
        "رشد، فقط عدد درآمد یا نصب نیست. کیفیت رشد مهم است: آیا هر موج رشد، یادگیری و قدرت توزیع بیشتری می‌سازد؟ آیا محصول با بزرگ شدن بهتر می‌شود یا شکننده‌تر؟ استارتاپی که رشد را می‌فهمد، growth را نتیجه سیستم می‌بیند نه یک کمپین موقت.",
        "رشد سریع زمانی پایدار می‌شود که هر مشتری یا کاربر، مسیر رسیدن به مشتری بعدی را تقویت کند. این می‌تواند از معرفی، داده بهتر، کاهش هزینه توزیع یا بهبود محصول بیاید؛ اما باید در رفتار واقعی دیده شود، نه فقط در پیش‌بینی بازار. اگر هر موج رشد به تزریق هزینه بیشتری نیاز دارد، باید منبع آن رشد را دوباره بررسی کرد.",
        "پس از روشن شدن ظرفیت رشد، انتخاب مدل مالی هم مهم است. کسب‌وکاری که با سود و رشد تدریجی ساخته می‌شود الزاماً شکست‌خورده نیست؛ فقط باید با معیار خودش سنجیده شود. برچسب استارتاپ نباید تیم را به دنبال کردن نرخ رشدی ببرد که اقتصاد واحد و توان عملیاتی آن را تحمل نمی‌کند.",
      ],
      takeaways: [
        "قبل از جذب سرمایه، روشن کن آیا کسب‌وکار واقعا ظرفیت رشد سریع دارد یا نه.",
        "رشد سالم باید از محصول، بازار و توزیع با هم بیاید.",
        "هر metric رشد را با کیفیت، تکرارپذیری و هزینه آن بسنج.",
        "بررسی کن آیا هر موج رشد، مسیر توزیع یا ارزش محصول را برای موج بعدی بهتر می‌کند.",
        "مدل رشد را با اقتصاد واحد و توان عملیاتی واقعی شرکت تطبیق بده.",
      ],
    },
    en: {
      paragraphs: [
        "Not every small business is a startup. The core distinction is the capacity for fast growth. A good shop, a profitable services firm, or a niche product can be valuable, but if it is not designed for repeatable rapid expansion, it is not the same kind of company as a venture-scale startup.",
        "This matters for strategy and investment. If a company is truly a startup, its market, product, and distribution model must be capable of compounding growth. Otherwise, forcing it into the startup frame creates exhaustion and distorted expectations.",
        "Growth is not just revenue or installs. The quality of growth matters. Does each wave of growth create more learning and distribution power? Does the product improve as it scales, or become fragile? A growth-aware startup treats growth as a system outcome, not a temporary campaign.",
      ],
      takeaways: [
        "Before fundraising, clarify whether the business truly has rapid-growth potential.",
        "Healthy growth comes from product, market, and distribution working together.",
        "Measure every growth metric by quality, repeatability, and cost.",
      ],
    },
    ar: {
      paragraphs: [
        "ليست كل شركة صغيرة شركة ناشئة. الفارق الأساسي هو القدرة على النمو السريع. قد يكون المتجر الجيد أو شركة الخدمات المربحة أو المنتج المتخصص أعمالا قيمة، لكنها ليست بالضرورة شركة قابلة للنمو الجريء إذا لم يكن منطقها قائما على توسع سريع ومتكرر.",
        "هذا مهم للاستراتيجية والاستثمار. إذا كانت الشركة ناشئة فعلا، فيجب أن يكون السوق والمنتج ونموذج التوزيع قادرين على خلق نمو تراكمي. أما إذا لم يكن ذلك موجودا، فإن دفعها إلى قالب الشركات الناشئة يخلق إرهاقا وتوقعات خاطئة.",
        "النمو ليس مجرد إيراد أو تحميلات. جودة النمو مهمة. هل تخلق كل موجة نمو تعلما وقوة توزيع أكبر؟ هل يصبح المنتج أفضل عندما يكبر أم أكثر هشاشة؟ الشركة التي تفهم النمو تراه نتيجة نظام، لا حملة مؤقتة.",
      ],
      takeaways: [
        "قبل جمع الاستثمار، وضح هل لدى العمل قدرة حقيقية على النمو السريع.",
        "النمو الصحي يأتي من تفاعل المنتج والسوق والتوزيع معا.",
        "قيّم كل رقم نمو من حيث الجودة والتكرار والتكلفة.",
      ],
    },
  },
  "How to Get Startup Ideas": {
    fa: {
      paragraphs: [
        "ایده استارتاپی معمولا با نشستن پشت میز و فشار آوردن به ذهن ساخته نمی‌شود. اگر قرار باشد فقط با «فکر کردن به ایده» به نتیجه برسی، احتمال زیادی هست که به چیزهایی برسی که در ظاهر جذاب‌اند اما ریشه واقعی در زندگی مردم ندارند. ایده خوب اغلب از جایی می‌آید که کسی با یک مسئله زندگی کرده، آن را از نزدیک لمس کرده و زودتر از دیگران دیده که چیزی در دنیا کم است.",
        "راه بهتر این است که به جای شکار ایده بزرگ، دنبال مسئله واقعی بگردی. مسئله واقعی معمولا نشانه دارد: آدم‌ها برای حلش پول، زمان یا انرژی خرج می‌کنند؛ با راه‌حل‌های بد کنار آمده‌اند؛ یا آن‌قدر تکرار می‌شود که دیگر نمی‌توان نادیده‌اش گرفت. خیلی از ایده‌های قوی در شروع شبیه pitchهای درخشان نیستند. بیشتر شبیه یک ناراحتی کوچک، یک فرایند کُند، یک ابزار ناکافی یا یک نیاز تکراری‌اند.",
        "یکی از نکته‌های اصلی این نگاه این است که باید در آینده زندگی کنی. یعنی خودت را در معرض تکنولوژی، رفتار یا بازاری قرار بدهی که هنوز برای همه عادی نشده است. کسی که زودتر در چنین محیطی زندگی می‌کند، کمبودهایی را می‌بیند که بقیه بعدا خواهند دید. برای همین خیلی از بنیان‌گذارهای خوب، ایده را اختراع نمی‌کنند؛ آن را از دل تجربه روزمره کشف می‌کنند.",
        "مسئله‌ای که برای خودت هم واقعی باشد معمولا بهتر از مسئله‌ای است که فقط از بیرون جذاب به نظر می‌رسد. وقتی خودت درد را تجربه کرده باشی، درباره جزئیاتش حساس‌تر می‌شوی، زبان کاربر را بهتر می‌فهمی و کمتر فریب پاسخ‌های سطحی را می‌خوری. البته این کافی نیست؛ باید ببینی آیا افراد دیگری هم همان درد را دارند و آیا حاضرند برای حلش رفتارشان را تغییر دهند یا نه.",
        "ایده خوب لزوما از روز اول بزرگ به نظر نمی‌رسد. گاهی بهترین ایده‌ها ابتدا کوچک، تخصصی یا حتی عجیب‌اند، چون فقط گروه کوچکی از آدم‌ها هنوز شدت مسئله را حس کرده‌اند. اما اگر آن گروه کوچک واقعا مسئله را جدی بگیرد، همان نقطه می‌تواند شروع یک بازار بزرگ‌تر باشد. مهم این است که از یک نیاز واقعی شروع کنی، نه از یک شعار بزرگ.",
        "پس کار بنیان‌گذار فقط ایده‌پردازی نیست؛ مشاهده دقیق است. باید ببینی چه چیزی بارها تکرار می‌شود، چه چیزی مردم را مجبور به workaround می‌کند، کجا ابزارهای موجود جواب نمی‌دهند و کدام تغییر تازه، امکان راه‌حل جدید را باز کرده است. بعد از آن، ایده باید با کاربر، رفتار واقعی و شواهد بازار تست شود. ایده‌ای که نتوان آن را با واقعیت تماس داد، فقط یک جمله خوب است.",
      ],
      takeaways: [
        "در محیط‌هایی زندگی و کار کن که آینده زودتر خودش را نشان می‌دهد.",
        "به مسئله‌هایی توجه کن که خودت یا کاربران بارها تجربه کرده‌اید.",
        "ایده را با شدت درد، تکرارپذیری و امکان توزیع بسنج.",
        "از نیاز واقعی شروع کن، نه از pitch جذاب.",
        "قبل از ساخت، دنبال شواهد رفتار واقعی کاربر بگرد.",
      ],
    },
    en: {
      paragraphs: [
        "Startup ideas rarely come from forcing the mind to invent something impressive. Good ideas usually come from living inside a problem. When someone is close to the edge of a new industry, technology, or behavior, they notice missing pieces that remain invisible to others.",
        "The more practical path is to look for real problems rather than big ideas. Real problems leave evidence: people already pay to solve them, tolerate bad workarounds, or repeatedly experience the pain themselves. Many strong ideas look small or messy at first, not like polished pitches.",
        "For a founder, the quality of observation matters more than the number of ideas. If you stay close to users, markets, and technical change, ideas are discovered more than invented. Then the real work begins: deciding which problem is painful, repeated, and large enough to deserve a company.",
      ],
      takeaways: [
        "Live and work where the future becomes visible earlier.",
        "Pay attention to problems you or users experience repeatedly.",
        "Judge ideas by pain intensity, repeatability, and distribution potential.",
      ],
    },
    ar: {
      paragraphs: [
        "نادرا ما تأتي أفكار الشركات الناشئة من الضغط على الذهن لاختراع شيء مبهر. الأفكار الجيدة تأتي غالبا من العيش داخل مشكلة. عندما يكون الشخص قريبا من حافة صناعة أو تقنية أو سلوك جديد، يرى النواقص التي لا تزال غير مرئية للآخرين.",
        "الطريق العملي هو البحث عن مشكلة حقيقية لا عن فكرة كبيرة. المشكلة الحقيقية لها أدلة: الناس يدفعون لحلها، أو يتحملون حلولا سيئة، أو يختبرون الألم مرارا. كثير من الأفكار القوية تبدو صغيرة أو غير مرتبة في البداية، وليست عروضا براقة.",
        "بالنسبة للمؤسس، جودة الملاحظة أهم من عدد الأفكار. إذا بقيت قريبا من المستخدمين والسوق والتغير التقني، فالأفكار تكتشف أكثر مما تخترع. ثم يبدأ العمل الحقيقي: تحديد أي مشكلة مؤلمة ومتكررة وكبيرة بما يكفي لبناء شركة حولها.",
      ],
      takeaways: [
        "عش واعمل في أماكن يظهر فيها المستقبل مبكرا.",
        "انتبه للمشكلات التي تختبرها أنت أو المستخدمون بشكل متكرر.",
        "قيّم الفكرة من حيث شدة الألم والتكرار وإمكان التوزيع.",
      ],
    },
  },
  "Maker's Schedule, Manager's Schedule": {
    fa: {
      paragraphs: [
        "Paul Graham در این مقاله از یک سوءتفاهم بسیار ساده شروع می‌کند: چرا برنامه‌نویس‌ها، نویسنده‌ها و آدم‌هایی که چیزی می‌سازند این‌قدر از جلسه بدشان می‌آید؟ پاسخ او این نیست که این آدم‌ها اجتماعی نیستند یا از هماهنگی فرار می‌کنند. مسئله این است که آن‌ها زمان را با واحد متفاوتی مصرف می‌کنند. جلسه برای کسی که کارش مدیریت است یک بخش طبیعی از روز است؛ اما برای کسی که کار عمیق می‌کند، همان جلسه می‌تواند ساختار کل روز را خراب کند.",
        "او دو نوع تقویم را از هم جدا می‌کند: تقویم مدیر و تقویم سازنده. تقویم مدیر شبیه دفتر قرارهای سنتی است؛ روز به خانه‌های یک‌ساعته تقسیم می‌شود، هر خانه می‌تواند به یک جلسه، تماس یا تصمیم اختصاص پیدا کند، و تغییر موضوع در طول روز اتفاق عجیبی نیست. اگر کسی روی این مدل کار کند، پیدا کردن یک زمان خالی و گذاشتن جلسه در آن بیشتر یک مسئله لجستیکی است تا یک بحران ذهنی.",
        "اما تقویم سازنده با چنین واحدهایی کار نمی‌کند. برنامه‌نویس، نویسنده، طراح، استراتژیست یا هر کسی که باید چیزی پیچیده را بسازد، معمولاً به نیم‌روزهای کامل یا بلوک‌های طولانی احتیاج دارد. یک ساعت برای شروع کار عمیق کافی نیست؛ بیشتر شبیه گرم کردن موتور است. ذهن باید مسئله را دوباره بالا بیاورد، لایه‌هایش را نگه دارد، چند مسیر را امتحان کند و تازه بعد از مدتی به نقطه‌ای برسد که خروجی واقعی ساخته شود.",
        "به همین دلیل جلسه برای سازنده فقط یک جابه‌جایی ساده از کاری به کار دیگر نیست. یک جلسه در وسط بعدازظهر می‌تواند کل بعدازظهر را به دو تکه بی‌مصرف تقسیم کند؛ هر تکه برای کار سخت کوتاه است و خودِ آگاهی از اینکه جلسه‌ای در راه است، بخشی از توجه را می‌گیرد. آدمی که در تقویم مدیریتی زندگی می‌کند همیشه منتظر اتفاق بعدی است، اما آدمی که در ریتم سازندگی است باید حضور ذهن عمیقش را حفظ کند.",
        "Graham حتی می‌گوید اثر جلسه ممکن است فقط همان نیم‌روز نباشد. وقتی آدم بداند عصرش شکسته می‌شود، ممکن است صبح هم سراغ کار بلندپروازانه نرود، چون می‌داند فرصت کافی برای فرو رفتن در آن ندارد. پروژه‌های جدی معمولاً نزدیک مرز توان ذهنی آدم قرار دارند؛ کمی افت انرژی یا انگیزه کافی است که آدم شروعشان نکند. برای همین یک قرار کوچک می‌تواند اثر آبشاری روی کل روز بگذارد.",
        "هر دو مدل تقویم به‌تنهایی سالم‌اند. مدیر واقعاً باید با آدم‌های مختلف هماهنگ شود، تصمیم بگیرد، پیگیری کند و دسترسی‌پذیر باشد. سازنده هم واقعاً باید زمان بی‌وقفه داشته باشد. مشکل وقتی شروع می‌شود که این دو مدل روی هم می‌افتند. چون آدم‌های قدرتمندتر سازمان‌ها اغلب در تقویم مدیریتی زندگی می‌کنند، ناخواسته بقیه را هم مجبور می‌کنند با ریتم آن‌ها کار کنند. مدیران باهوش این هزینه را می‌فهمند و برای آدم‌هایی که کار عمیق می‌کنند فضای طولانی و محافظت‌شده می‌گذارند.",
        "Graham از تجربه Y Combinator مثال می‌زند. سرمایه‌گذارها معمولاً با تقویم مدیریتی کار می‌کنند، اما او می‌گوید در YC تلاش کرده‌اند تا حدی روی تقویم سازنده بمانند. راه‌حلشان چیزی شبیه office hours است: چند بازه مشخص در هفته را برای ملاقات با بنیان‌گذارها کنار می‌گذارند و قرارها را در انتهای روز جمع می‌کنند. این کار باعث می‌شود جلسه‌ها مزاحم قلب روز کاری نشوند؛ یعنی جلسه هست، اما وسط جریان ساختن فرو نمی‌رود.",
        "او از تجربه استارتاپ قبلی خودش هم یک الگوی جالب می‌آورد: روزش را عملاً به دو روز کاری تقسیم کرده بود. شب‌ها تا دیروقت برنامه‌نویسی می‌کرد، چون آن زمان احتمال وقفه کم بود؛ بعد دیرتر می‌خوابید و بخش دیگری از روز را به کارهای تجاری و ارتباطی اختصاص می‌داد. بدون اینکه آن موقع اسمش را بداند، در واقع یک بخش روز را با تقویم سازنده جلو می‌برد و بخش دیگر را با تقویم مدیر.",
        "بخش مهم دیگر مقاله درباره جلسه‌های حدسی است؛ همان جلسه‌هایی که فقط برای آشنا شدن، قهوه خوردن، شبکه‌سازی یا بررسی احتمال همکاری پیشنهاد می‌شوند. برای کسی که تقویم مدیریتی دارد، چنین جلسه‌ای ممکن است تقریباً رایگان به نظر برسد؛ یک جای خالی در تقویم هست و شاید چیزی از آن دربیاید. در فرهنگ کسب‌وکار، مخصوصاً در سیلیکون‌ولی، این نوع ملاقات‌ها طبیعی و رایج‌اند.",
        "اما برای کسی که روی تقویم سازنده کار می‌کند، جلسه حدسی هزینه بسیار بالاتری دارد. او باید نیم‌روز یا بخش بزرگی از تمرکزش را خرج احتمالی کند که شاید هیچ نتیجه‌ای نداشته باشد. اینجاست که یک تعارض اجتماعی هم شکل می‌گیرد: اگر جلسه را بپذیری، تمرکزت را از دست می‌دهی؛ اگر رد کنی، ممکن است بی‌ادب یا غیرهمکار به نظر برسی. مشکل فقط مدیریت زمان نیست، مدیریت انتظارات آدم‌هایی است که با ریتم دیگری کار می‌کنند.",
        "Graham راه‌حل را در روشن کردن همین تفاوت می‌بیند. کسانی که تقویم سازنده دارند قرار نیست هیچ‌وقت جلسه نداشته باشند. آن‌ها هم می‌دانند که هماهنگی، رابطه و تصمیم‌گیری لازم است. خواسته اصلی‌شان این است که طرف مقابل هزینه واقعی جلسه را بفهمد. وقتی این هزینه دیده شود، می‌شود جلسه‌ها را خوشه‌بندی کرد، زمان‌های مشخص ساخت، درخواست‌های حدسی را کمتر کرد و کار عمیق را بی‌دلیل تکه‌تکه نکرد.",
        "برای بنیان‌گذارها، این مقاله فقط درباره برنامه‌نویس‌ها نیست؛ درباره طراحی انرژی شرکت است. بنیان‌گذار در سال‌های اول هم باید بفروشد، استخدام کند، مذاکره کند و سرمایه جذب کند، هم باید محصول، روایت، سیستم و فرهنگ بسازد. اگر تقویم او کاملاً مدیریتی شود، ممکن است شرکت پرجنب‌وجوش به نظر برسد اما چیزهای عمیق ساخته نشوند. اگر هم کاملاً از هماهنگی فرار کند، سازمان قفل می‌شود. هنر کار این است که برای هر نوع کار، ریتم درست بسازد.",
        "برداشت عملی مقاله این است که تقویم، فقط فهرست قرارها نیست؛ معماری توجه سازمان است. هر بار که جلسه‌ای می‌گذاری، فقط زمان همان جلسه را مصرف نمی‌کنی؛ ممکن است یک بلوک تمرکز، یک شروع جسورانه یا یک خروجی عمیق را هم حذف کنی. شرکت‌های بهتر آن‌هایی‌اند که هم تصمیم‌گیری سریع دارند و هم به آدم‌های سازنده اجازه می‌دهند نیم‌روزهای سالم و بی‌وقفه داشته باشند.",
      ],
      takeaways: [
        "جلسه را فقط با مدت خودش نسنج؛ اثرش روی قبل و بعدِ کار عمیق را هم حساب کن.",
        "برای تیم‌های محصول، تکنولوژی، محتوا و استراتژی، بلوک‌های نیم‌روزه محافظت‌شده بساز.",
        "جلسه‌ها را در پنجره‌های مشخص یا انتهای روز خوشه‌بندی کن تا وسط جریان ساختن نیفتند.",
        "جلسه‌های حدسی و صرفاً شبکه‌سازی را برای آدم‌های maker با دقت بیشتری بپذیر یا رد کن.",
        "به‌عنوان بنیان‌گذار، روزت را آگاهانه بین ریتم مدیریت و ریتم ساختن تقسیم کن.",
        "در سازمان توضیح بده که رد کردن جلسه همیشه بی‌احترامی نیست؛ گاهی دفاع از خروجی عمیق است.",
        "برای هر نوع کار، واحد زمانی مناسب خودش را طراحی کن: تصمیم سریع با واحد کوتاه، ساختن سخت با واحد بلند.",
        "تقویم را معماری توجه شرکت بدان، نه فقط ابزار هماهنگی.",
      ],
    },
    en: {
      paragraphs: [
        "A founder's calendar is often split between two rhythms: making and managing. Maker work needs deep blocks of time. Manager work moves through meetings, quick decisions, and context switching. The problem begins when the two rhythms are mixed without boundaries.",
        "A short meeting in the middle of the day may look cheap to a manager, but it can destroy an entire focus block for a maker. For product and engineering teams, that hidden cost is very real. If the organization misses this distinction, communication may look faster while output becomes shallower.",
        "The answer is not to hate meetings. It is to design rhythm deliberately. Decision time, sync time, and management time should be clear, while protected blocks exist for building. A strong founder knows when to operate as a manager and when to defend the team's maker space.",
      ],
      takeaways: [
        "Design calendars around the type of work, not just people's availability.",
        "Short meetings can still carry high focus costs.",
        "Create protected blocks for deep work without interruption.",
      ],
    },
    ar: {
      paragraphs: [
        "ينقسم تقويم المؤسس غالبا بين إيقاعين: البناء والإدارة. عمل الصانع يحتاج إلى كتل عميقة من الوقت، بينما يتحرك عمل المدير عبر الاجتماعات والقرارات السريعة وتغيير السياق. تبدأ المشكلة عندما يختلط الإيقاعان بلا حدود.",
        "قد يبدو اجتماع قصير في منتصف اليوم منخفض التكلفة للمدير، لكنه قد يدمر كتلة تركيز كاملة للصانع. بالنسبة لفرق المنتج والهندسة، هذه الكلفة الخفية حقيقية. إذا لم تفهم المنظمة هذا الفرق، قد تبدو الاتصالات أسرع بينما يصبح الناتج أقل عمقا.",
        "الحل ليس كراهية الاجتماعات، بل تصميم الإيقاع بوعي. يجب أن يكون وقت القرار والتنسيق والإدارة واضحا، وأن توجد بجانبه كتل محمية للبناء. المؤسس الجيد يعرف متى يعمل كمدير ومتى يدافع عن مساحة الصانع داخل الفريق.",
      ],
      takeaways: [
        "صمم التقويم حسب نوع العمل، لا حسب توفر الأشخاص فقط.",
        "الاجتماعات القصيرة قد تحمل كلفة تركيز عالية.",
        "أنشئ كتل وقت محمية للعمل العميق بلا مقاطعة.",
      ],
    },
  },
  "1,000 True Fans": {
    fa: {
      paragraphs: [
        "همه مسیرهای رشد از جذب میلیون‌ها کاربر شروع نمی‌شوند. بعضی کسب‌وکارها با تعداد محدودی مشتری یا طرفدار عمیق ساخته می‌شوند؛ کسانی که ارزش را می‌فهمند، تکرار خرید دارند و حاضرند رابطه بلندمدت بسازند.",
        "برای creatorها، جامعه‌ها و بعضی محصولات تخصصی، عمق رابطه می‌تواند از اندازه خام مخاطب مهم‌تر باشد. هزار نفر که واقعا به محصول باور دارند، بازخورد می‌دهند و هزینه می‌کنند، از صد هزار نفر مخاطب بی‌تفاوت ارزشمندترند. این نگاه مخصوصا برای برند شخصی و کسب‌وکارهای اعتمادمحور مهم است.",
        "اما این ایده به معنی کوچک فکر کردن نیست. نقطه اصلی این است که پیش از وسواس روی scale، باید هسته‌ای از وفاداری واقعی ساخت. وقتی ارزش برای گروه کوچک روشن شد، توسعه بازار سالم‌تر و ارزان‌تر می‌شود.",
        "هستهٔ طرفداران واقعی فقط با شمارش دنبال‌کننده سنجیده نمی‌شود. نرخ بازگشت، خرید تکراری، معرفی داوطلبانه و زمانی که برای استفاده یا مشارکت می‌گذارند، تصویر دقیق‌تری از عمق رابطه می‌دهد. این داده‌ها کمک می‌کند بفهمید چه چیزی باید حفظ شود و کدام مخاطب فقط عددی روی نمودار است.",
        "این مدل زمانی به کسب‌وکار تبدیل می‌شود که اقتصاد آن روشن باشد: ارزش سالانه هر طرفدار، هزینه خدمت‌رسانی و ظرفیت رشد جامعه را کنار هم بگذارید. اگر رابطه عمیق است اما هزینه حفظ آن از درآمد بیشتر می‌شود، باید پیشنهاد، قیمت یا شیوه ارائه ارزش را اصلاح کرد.",
      ],
      takeaways: [
        "قبل از بزرگ کردن audience، کیفیت رابطه با کاربران اصلی را بسنج.",
        "طرفدار واقعی کسی است که خرید، معرفی یا مشارکت تکرارشونده دارد.",
        "وفاداری عمیق می‌تواند پایه توزیع و برند باشد.",
        "بازگشت، خرید تکراری و معرفی داوطلبانه را به‌جای تعداد دنبال‌کننده اندازه بگیر.",
        "اقتصاد خدمت‌رسانی به طرفداران را با ارزش رابطه و ظرفیت رشد جامعه مقایسه کن.",
      ],
    },
    en: {
      paragraphs: [
        "Not every growth path begins with millions of users. Some businesses are built on a smaller number of deeply committed customers or fans: people who understand the value, buy repeatedly, and are willing to form a long-term relationship.",
        "For creators, communities, and specialized products, relationship depth can matter more than raw audience size. A thousand people who believe in the product, give feedback, and pay are often more valuable than a hundred thousand indifferent viewers. This is especially relevant for personal brands and trust-based businesses.",
        "The idea does not mean thinking small. The point is to build a core of real loyalty before obsessing over scale. Once value is clear for a small group, market expansion becomes healthier and cheaper.",
      ],
      takeaways: [
        "Before growing the audience, measure the quality of relationships with core users.",
        "A true fan buys, refers, or participates repeatedly.",
        "Deep loyalty can become the foundation of distribution and brand.",
      ],
    },
    ar: {
      paragraphs: [
        "ليست كل مسارات النمو تبدأ بملايين المستخدمين. بعض الأعمال تبنى على عدد أقل من العملاء أو المعجبين شديدي الالتزام: أشخاص يفهمون القيمة، يشترون بشكل متكرر، ويرغبون في علاقة طويلة الأمد.",
        "بالنسبة لصناع المحتوى والمجتمعات والمنتجات المتخصصة، قد يكون عمق العلاقة أهم من حجم الجمهور الخام. ألف شخص يؤمنون بالمنتج ويقدمون ملاحظات ويدفعون المال أكثر قيمة من مئة ألف مشاهد غير مبال. هذا مهم خصوصا للعلامات الشخصية والأعمال المبنية على الثقة.",
        "الفكرة لا تعني التفكير الصغير. النقطة هي بناء نواة من الولاء الحقيقي قبل الهوس بالتوسع. عندما تصبح القيمة واضحة لمجموعة صغيرة، يصبح توسيع السوق أكثر صحة وأقل تكلفة.",
      ],
      takeaways: [
        "قبل تكبير الجمهور، قس جودة العلاقة مع المستخدمين الأساسيين.",
        "المعجب الحقيقي يشتري أو يوصي أو يشارك بشكل متكرر.",
        "الولاء العميق يمكن أن يكون أساس التوزيع والعلامة.",
      ],
    },
  },
  "The Only Thing that Matters": {
    fa: {
      paragraphs: [
        "در بسیاری از روایت‌های استارتاپی، تیم و محصول بیشترین توجه را می‌گیرند. اما بازار می‌تواند از هر دو قوی‌تر باشد. اگر بازار تشنه راه‌حل باشد، محصول متوسط هم فرصت یادگیری و اصلاح پیدا می‌کند؛ اگر بازار کشش نداشته باشد، حتی محصول خوب هم ممکن است بی‌صدا بماند.",
        "product-market fit یعنی بازار محصول را به جلو بکشد، نه اینکه تیم با فشار دائم آن را هل بدهد. نشانه‌هایش معمولا در رفتار واقعی دیده می‌شود: کاربران برمی‌گردند، معرفی می‌کنند، حاضرند پول بدهند، و نبود محصول برایشان دردناک می‌شود.",
        "این نگاه برای بنیان‌گذارها یک هشدار جدی است: عاشق محصول شدن کافی نیست. باید بی‌رحمانه بررسی کرد که آیا بازار واقعا بیدار است یا نه. گاهی بهترین تصمیم، تغییر segment، تغییر مسئله یا حتی توقف ساخت چیزی است که بازار آن را نمی‌کشد.",
        "برای تشخیص کشش، به یک نشانه اکتفا نکنید. ماندگاری در cohortهای مختلف، پرداخت واقعی، استفادهٔ تکرارشونده و معرفی به دیگران را کنار هم ببینید. بازخورد مثبت در یک جلسه می‌تواند مفید باشد، اما جای رفتار مستمر را نمی‌گیرد.",
        "وقتی کشش کافی دیده نمی‌شود، آزمایش بعدی باید فرضیه را محدودتر کند: یک بخش مشتری، یک مسئله و یک وعده روشن. اگر پس از چند چرخه یادگیری هنوز رفتار تغییر نکرد، تغییر مسیر از ادامه دادن polish محصول صادقانه‌تر است.",
      ],
      takeaways: [
        "کشش بازار را با رفتار واقعی کاربران بسنج، نه تعریف و تمجید.",
        "اگر بازار نمی‌کشد، فقط polish محصول مسئله را حل نمی‌کند.",
        "PMF بیشتر کشف می‌شود تا اعلام.",
        "ماندگاری، پرداخت و معرفی را در cohortهای مشخص کنار بازخورد کیفی بررسی کن.",
        "آزمایش‌های کشش را با یک بخش مشتری، یک مسئله و یک وعده روشن محدود کن.",
      ],
    },
    en: {
      paragraphs: [
        "In many startup stories, team and product get most of the attention. But the market can be stronger than both. If the market is hungry, an imperfect product gets room to learn and improve. If the market lacks pull, even a good product can remain quiet.",
        "Product-market fit means the market pulls the product forward instead of the team constantly pushing it. The signs usually appear in behavior: users return, refer others, pay, and feel real pain when the product is absent.",
        "For founders, this is a serious warning: loving the product is not enough. You have to test whether the market is truly awake. Sometimes the best decision is to change the segment, change the problem, or stop building something the market does not pull.",
      ],
      takeaways: [
        "Measure market pull through behavior, not compliments.",
        "If the market does not pull, polishing the product will not solve the core problem.",
        "PMF is discovered more than declared.",
      ],
    },
    ar: {
      paragraphs: [
        "في كثير من قصص الشركات الناشئة، يحصل الفريق والمنتج على معظم الاهتمام. لكن السوق قد يكون أقوى من الاثنين. إذا كان السوق متعطشا، يحصل المنتج غير الكامل على فرصة للتعلم والتحسن. وإذا لم يكن هناك جذب من السوق، فقد يبقى المنتج الجيد صامتا.",
        "ملاءمة المنتج للسوق تعني أن السوق يسحب المنتج إلى الأمام، لا أن الفريق يدفعه باستمرار. تظهر العلامات في السلوك: يعود المستخدمون، يوصون به، يدفعون المال، ويشعرون بألم حقيقي عند غياب المنتج.",
        "هذه رسالة مهمة للمؤسسين: حب المنتج لا يكفي. يجب اختبار ما إذا كان السوق مستيقظا فعلا. أحيانا يكون القرار الأفضل تغيير الشريحة أو المشكلة أو إيقاف بناء شيء لا يسحبه السوق.",
      ],
      takeaways: [
        "قس جذب السوق من خلال السلوك، لا المجاملات.",
        "إذا لم يسحب السوق المنتج، فلن يحل التلميع المشكلة الأساسية.",
        "ملاءمة المنتج للسوق تكتشف أكثر مما تعلن.",
      ],
    },
  },
  "Good Product Manager/Bad Product Manager": {
    fa: {
      paragraphs: [
        "مدیر محصول خوب فقط هماهنگ‌کننده جلسه‌ها یا نویسنده backlog نیست. او مالک مسئله است. بازار را می‌فهمد، کاربر را می‌شناسد، محدودیت‌های تیم را می‌بیند و در نهایت مسئول نتیجه محصول می‌ماند.",
        "تفاوت اصلی در سطح ownership است. مدیر محصول ضعیف مسئولیت را بین تیم فنی، فروش، طراحی یا مدیرعامل پخش می‌کند. مدیر محصول قوی ابهام را جمع می‌کند، تصمیم را شفاف می‌کند و کمک می‌کند تیم روی مهم‌ترین مسئله متمرکز بماند.",
        "برای بنیان‌گذارها، این متن یادآوری می‌کند که product management یک نقش اجرایی جدی است، نه یک لایه اداری. محصول خوب از ترکیب قضاوت، داده، حساسیت به کاربر و استاندارد بالا ساخته می‌شود.",
        "مالکیت محصول در کشف مسئله و اولویت‌بندی هم دیده می‌شود، نه فقط در تحویل قابلیت. مدیر محصول باید بتواند بین درخواست‌های پر سر و صدا و مسئله‌ای که بیشترین اثر را دارد فرق بگذارد و دلیل این انتخاب را برای تیم توضیح دهد.",
        "این نقش به همکاری نزدیک با مهندسی، طراحی، فروش و پشتیبانی نیاز دارد، اما مسئولیت را پخش نمی‌کند. خروجی خوب زمانی شکل می‌گیرد که مدیر محصول شواهد را جمع کند، trade-offها را آشکار کند و تیم را به تصمیمی قابل سنجش متعهد نگه دارد.",
      ],
      takeaways: [
        "مدیر محصول باید مالک outcome باشد، نه فقط owner تسک‌ها.",
        "ابهام بازار و کاربر را به تصمیم‌های روشن برای تیم تبدیل کن.",
        "استاندارد محصول را با رفتار کاربر و نتیجه کسب‌وکار بسنج.",
        "در اولویت‌بندی، درخواست پر سر و صدا را از مسئله با بیشترین اثر جدا کن.",
        "trade-offهای تصمیم محصول را روشن کن و نتیجه آن را با معیار قابل سنجش دنبال کن.",
      ],
    },
    en: {
      paragraphs: [
        "A good product manager is not just a meeting coordinator or backlog writer. They own the problem. They understand the market, know the user, see team constraints, and remain responsible for the product outcome.",
        "The main difference is ownership. A weak PM spreads responsibility across engineering, sales, design, or the CEO. A strong PM absorbs ambiguity, clarifies decisions, and helps the team stay focused on the most important problem.",
        "For founders, the lesson is that product management is a serious operating role, not an administrative layer. Good products come from judgment, data, user sensitivity, and high standards working together.",
      ],
      takeaways: [
        "The PM should own outcomes, not just tasks.",
        "Turn market and user ambiguity into clear decisions for the team.",
        "Judge product standards by user behavior and business results.",
      ],
    },
    ar: {
      paragraphs: [
        "مدير المنتج الجيد ليس منسق اجتماعات أو كاتب قائمة مهام فقط. إنه يملك المشكلة. يفهم السوق، يعرف المستخدم، يرى قيود الفريق، ويبقى مسؤولا عن نتيجة المنتج.",
        "الفارق الأساسي هو الملكية. مدير المنتج الضعيف يوزع المسؤولية على الهندسة أو المبيعات أو التصميم أو المدير التنفيذي. مدير المنتج القوي يمتص الغموض، يوضح القرارات، ويساعد الفريق على التركيز على المشكلة الأهم.",
        "بالنسبة للمؤسسين، الدرس هو أن إدارة المنتج دور تشغيلي جاد، لا طبقة إدارية. المنتجات الجيدة تأتي من تفاعل الحكم الجيد والبيانات والحساسية للمستخدم والمعايير العالية.",
      ],
      takeaways: [
        "يجب أن يملك مدير المنتج النتائج، لا المهام فقط.",
        "حوّل غموض السوق والمستخدم إلى قرارات واضحة للفريق.",
        "قيّم معايير المنتج من خلال سلوك المستخدم ونتائج العمل.",
      ],
    },
  },
  "How Superhuman Built an Engine to Find Product Market Fit": {
    fa: {
      paragraphs: [
        "product-market fit وقتی مفید می‌شود که از حس مبهم به یک سیستم قابل مشاهده تبدیل شود. روایت Superhuman مهم است چون نشان می‌دهد PMF فقط یک لحظه جادویی نیست؛ می‌توان آن را با سؤال درست، segment دقیق و حلقه یادگیری منظم بهتر فهمید.",
        "ایده کلیدی این است که از کاربران بپرسی اگر محصول دیگر در دسترس نباشد چه احساسی دارند. پاسخ کسانی که «خیلی ناراحت می‌شوم» می‌گویند، یک signal جدی است. اما خود عدد کافی نیست؛ باید فهمید این کاربران چه کسانی‌اند، چرا محصول برایشان مهم است و چه چیزی بقیه را عقب نگه می‌دارد.",
        "برای تیم‌های در حال رشد، این مقاله یادآوری می‌کند که PMF یک داشبورد ثابت نیست. باید segmentهای پرکشش را پیدا کرد، محصول را برای آن‌ها تیزتر کرد و بعد به تدریج دایره را بزرگ‌تر کرد. رشد خوب از تمرکز شروع می‌شود.",
        "پرسش «خیلی ناراحت می‌شوم» باید با نمونه‌گیری درست همراه باشد. اگر فقط کاربران فعال یا طرفداران اولیه را بپرسید، عدد به‌طور طبیعی خوش‌بینانه می‌شود. پاسخ‌ها را بر اساس بخش مشتری، میزان استفاده و دلیل ارزشمند بودن محصول جدا کنید تا معلوم شود کدام گروه واقعاً کشش دارد.",
        "این سنجه زمانی به موتور تصمیم تبدیل می‌شود که در طول زمان تکرار شود. بعد از هر تغییر مهم، هم شدت نیاز و هم رفتار واقعی مثل ماندگاری و پرداخت را دوباره بسنجید؛ افزایش یک پاسخ مثبت بدون بهبود استفاده، به‌تنهایی نشانهٔ PMF نیست.",
      ],
      takeaways: [
        "PMF را با رفتار و شدت نیاز segmentهای مشخص بسنج.",
        "کاربرانی را که نبود محصول برایشان دردناک است جدا تحلیل کن.",
        "قبل از گسترش بازار، محصول را برای گروه پرکشش‌تر دقیق‌تر کن.",
        "نمونهٔ سنجش PMF را بر اساس بخش مشتری و میزان استفاده بررسی کن تا سوگیری کم شود.",
        "پس از تغییرات مهم، شدت نیاز را کنار ماندگاری و پرداخت دوباره اندازه بگیر.",
      ],
    },
    en: {
      paragraphs: [
        "Product-market fit becomes useful when it moves from vague feeling to observable system. The Superhuman story matters because it shows that PMF is not only a magical moment; it can be understood through better questions, precise segments, and disciplined learning loops.",
        "The central move is asking users how they would feel if the product were no longer available. People who answer that they would be very disappointed are a serious signal. But the number alone is not enough. The team must understand who those users are, why the product matters to them, and what holds others back.",
        "For scaling teams, the lesson is that PMF is not a static dashboard. Find the segments with strongest pull, sharpen the product for them, and then expand the circle gradually. Good growth begins with focus.",
      ],
      takeaways: [
        "Measure PMF through behavior and need intensity inside specific segments.",
        "Study users who would feel real pain if the product disappeared.",
        "Before expanding the market, sharpen the product for the strongest segment.",
      ],
    },
    ar: {
      paragraphs: [
        "تصبح ملاءمة المنتج للسوق مفيدة عندما تنتقل من إحساس غامض إلى نظام قابل للملاحظة. قصة Superhuman مهمة لأنها توضح أن الملاءمة ليست لحظة سحرية فقط؛ يمكن فهمها عبر أسئلة أفضل وشرائح أدق وحلقات تعلم منتظمة.",
        "الحركة الأساسية هي سؤال المستخدمين عن شعورهم إذا لم يعد المنتج متاحا. من يقولون إنهم سيشعرون بخيبة كبيرة يمثلون إشارة قوية. لكن الرقم وحده لا يكفي. يجب فهم من هم هؤلاء المستخدمون، ولماذا يهمهم المنتج، وما الذي يمنع الآخرين.",
        "للفرق التي تنمو، الدرس أن ملاءمة المنتج للسوق ليست لوحة ثابتة. ابحث عن الشرائح ذات الجذب الأقوى، اجعل المنتج أدق لها، ثم وسّع الدائرة تدريجيا. النمو الجيد يبدأ بالتركيز.",
      ],
      takeaways: [
        "قس الملاءمة من خلال السلوك وشدة الحاجة داخل شرائح محددة.",
        "حلل المستخدمين الذين سيتألمون فعلا إذا اختفى المنتج.",
        "قبل توسيع السوق، اجعل المنتج أدق للشريحة الأقوى.",
      ],
    },
  },
  "The Minimum Viable Testing Process for Evaluating Startup Ideas": {
    fa: {
      paragraphs: [
        "بسیاری از تیم‌ها وقتی از MVP حرف می‌زنند، ناخودآگاه به «نسخه کوچک محصول» فکر می‌کنند؛ چیزی با چند feature کمتر، طراحی ساده‌تر و زمان توسعه کوتاه‌تر. اما تست حداقلی همیشه محصول نیست. گاهی بهترین تست، یک صفحه ساده، یک گفت‌وگوی فروش، یک prototype نمایشی، یک pre-order یا حتی یک فرایند کاملا دستی است که فقط یک فرضیه مهم را می‌سنجد.",
        "نکته اصلی این رویکرد این است که قبل از ساختن سنگین، باید بفهمی کدام بخش ایده واقعاً پرریسک است. شاید ریسک اصلی این نباشد که تیم می‌تواند محصول را بسازد یا نه؛ شاید ریسک این باشد که مشتری اصلا مسئله را اولویت نمی‌داند، حاضر نیست پول بدهد، کانال دسترسی به او گران است، یا پیام محصول برایش واضح نیست. MVP خوب به جای نمایش محصول، ریسک را روشن می‌کند.",
        "برای ارزیابی یک ایده، باید آن را به فرضیه‌های کوچک‌تر بشکنی. مثلا فرضیه اول: گروه مشخصی از مشتریان این درد را دارند. فرضیه دوم: این درد برایشان آن‌قدر مهم است که برای حلش زمان یا پول بدهند. فرضیه سوم: می‌توان با یک کانال مشخص به آن‌ها رسید. فرضیه چهارم: راه‌حل پیشنهادی برایشان قابل فهم و قابل اعتماد است. تا وقتی این فرضیه‌ها جدا نشوند، تیم فقط درباره یک ایده کلی بحث می‌کند.",
        "تست حداقلی خوب باید به رفتار واقعی نزدیک شود. تعریف و تمجید کاربر کافی نیست؛ رفتار مهم‌تر است. آیا کاربر ایمیل می‌دهد؟ جلسه بعدی می‌گذارد؟ پول پیش می‌دهد؟ حاضر می‌شود داده واقعی بدهد؟ محصول ناقص را امتحان می‌کند؟ این رفتارها از جواب‌های مودبانه معتبرترند، چون هزینه‌ای هرچند کوچک از کاربر می‌گیرند.",
        "مزیت این روش این است که غرور ساختن را کم می‌کند. تیم قبل از اینکه ماه‌ها برای محصول وقت بگذارد، با واقعیت بازار تماس می‌گیرد. اگر فرضیه غلط باشد، شکست کوچک و زودهنگام اتفاق می‌افتد؛ شکستی که ارزان است و مسیر را روشن می‌کند. اگر فرضیه درست باشد، تیم با اعتماد بیشتری وارد ساخت می‌شود، چون چیزی بیشتر از حدس در دست دارد.",
        "در نهایت، تست کردن ایده به معنی کند شدن نیست؛ اتفاقا راهی برای سریع‌تر حرکت کردن است. تیمی که بی‌مدرک می‌سازد، ممکن است سریع به نظر برسد اما ماه‌ها در مسیر اشتباه جلو برود. تیمی که فرضیه‌ها را کوچک و سریع تست می‌کند، زودتر می‌فهمد چه چیزی ارزش ساختن دارد، چه چیزی باید تغییر کند و چه چیزی باید متوقف شود.",
      ],
      takeaways: [
        "برای هر ایده، سه فرضیه پرریسک را جدا کن.",
        "قبل از ساخت محصول، ارزان‌ترین تست معتبر را طراحی کن.",
        "نتیجه تست باید تصمیم بسازد: ادامه، تغییر یا توقف.",
        "رفتار واقعی کاربر را جدی‌تر از تعریف و نظر مثبت بگیر.",
        "MVP را ابزار کاهش ریسک بدان، نه نسخه کوچک محصول نهایی.",
      ],
    },
    en: {
      paragraphs: [
        "Many teams confuse an MVP with a smaller version of the product. Minimum viable testing is different: it is the cheapest credible way to test an important hypothesis. Sometimes the test is not a product at all; it may be a landing page, interview, pre-order, prototype, or manual sale.",
        "The value of this approach is that it reduces the pride of building. Before spending months in development, the team learns which assumption is truly risky: is the problem painful, will the customer pay, does a channel exist, does the message make sense?",
        "A good testing process moves the team from internal debate to evidence. The evidence will not always be perfect, but it is better than building in the dark. Founders need to break each idea into smaller hypotheses that can be tested.",
      ],
      takeaways: [
        "Separate the three riskiest assumptions behind each idea.",
        "Design the cheapest credible test before building the product.",
        "A test should create a decision: continue, change, or stop.",
      ],
    },
    ar: {
      paragraphs: [
        "تخلط فرق كثيرة بين MVP ونسخة صغيرة من المنتج. الاختبار الأدنى القابل للتنفيذ مختلف: إنه أرخص طريقة موثوقة لاختبار فرضية مهمة. أحيانا لا يكون الاختبار منتجا أصلا؛ قد يكون صفحة هبوط أو مقابلة أو طلبا مسبقا أو نموذجا أو بيعا يدويا.",
        "قيمة هذا الأسلوب أنه يقلل غرور البناء. قبل قضاء أشهر في التطوير، يتعلم الفريق أي افتراض يحمل الخطر الحقيقي: هل المشكلة مؤلمة؟ هل سيدفع العميل؟ هل توجد قناة وصول؟ هل تفهم الرسالة؟",
        "فرایند الاختبار الجيد ينقل الفريق من الجدل الداخلي إلى الدليل. الدليل لن يكون كاملا دائما، لكنه أفضل من البناء في الظلام. على المؤسس أن يكسر كل فكرة إلى فرضيات أصغر قابلة للاختبار.",
      ],
      takeaways: [
        "افصل أخطر ثلاث فرضيات خلف كل فكرة.",
        "صمم أرخص اختبار موثوق قبل بناء المنتج.",
        "يجب أن ينتج الاختبار قرارا: الاستمرار أو التغيير أو التوقف.",
      ],
    },
  },
  "Ramen Profitable": {
    fa: {
      paragraphs: [
        "Paul Graham در این مقاله از یک وضعیت کوچک اما تعیین‌کننده حرف می‌زند: لحظه‌ای که درآمد شرکت آن‌قدر هست که هزینه زندگی بنیان‌گذارها را پوشش بدهد. این سودآوری به معنای موفقیت نهایی نیست و با سودآوری یک شرکت بالغ فرق دارد؛ اما یک چیز مهم می‌خرد: زمان. وقتی شرکت برای زنده‌ماندن کاملاً وابسته به سرمایه بعدی نیست، کیفیت تصمیم‌ها تغییر می‌کند.",
        "درآمد کوچک واقعی، تیم را از حالت نظری بیرون می‌آورد. تا قبل از آن، شرکت ممکن است بیشتر شبیه ایده، pitch یا پروژه باشد. وقتی چند مشتری پول واقعی می‌دهند، حتی اگر عدد بزرگ نباشد، یک پیام جدی به تیم می‌رسد: کسی بیرون از ساختمان حاضر است برای این ارزش هزینه کند. این سیگنال از تعریف، تشویق و جلسه‌های خوب معتبرتر است.",
        "نکته مهم مقاله این است که ramen profitable بودن مقصد نیست. قرار نیست شرکت در همان سطح کوچک بماند یا به یک کسب‌وکار خدماتی کم‌مقیاس تبدیل شود. این وضعیت بیشتر شبیه پلی است برای زنده‌ماندن در مسیر ساخت محصول بزرگ‌تر. اگر تیم این درآمد اولیه را با هدف نهایی اشتباه بگیرد، ممکن است در کارهای مشاوره‌ای یا فروش‌های غیرقابل‌تکرار گیر کند.",
        "اما اگر درست استفاده شود، این درآمد کوچک چند مزیت عملی دارد. اول اینکه فشار فاندریزینگ را کم می‌کند؛ تیم مجبور نیست با هر شرایطی پول بگیرد. دوم اینکه برای سرمایه‌گذار هم نشانه جدی‌تری است: محصول فقط ایده نیست، کسی بابتش پول داده است. سوم اینکه روحیه تیم بهتر می‌شود، چون بقا از یک امید مبهم به یک واقعیت قابل مدیریت نزدیک‌تر می‌شود.",
        "این نگاه برای بنیان‌گذارهایی مهم است که بین رشد، محصول و سرمایه سرگردان‌اند. اگر تمام ذهن تیم درگیر جذب سرمایه باشد، تمرکز از محصول و کاربر دور می‌شود. اما اگر شرکت بتواند بخشی از هزینه‌های پایه را با درآمد واقعی پوشش دهد، فاندریزینگ از اضطرار به انتخاب نزدیک‌تر می‌شود. آن وقت سرمایه می‌تواند برای شتاب گرفتن باشد، نه فقط برای نمردن.",
        "البته هر نوع درآمدی مفید نیست. درآمدی که تیم را از مسیر محصول اصلی منحرف کند، می‌تواند خطرناک باشد. مسئله این است که درآمد اولیه باید یا از خود محصول بیاید، یا دست‌کم یادگیری معتبری برای محصول بسازد. اگر درآمد فقط با کار سفارشی و غیرقابل‌تکرار به دست بیاید، شاید runway را زیاد کند اما تمرکز استارتاپ را از بین ببرد.",
        "برداشت عملی مقاله این است که پول کوچک را جدی بگیری، اما آن را با پیروزی اشتباه نگیری. هدف، ساختن یک ماشین درآمد بزرگ از روز اول نیست؛ هدف این است که یک سیگنال واقعی از بازار بگیری، هزینه بقا را پایین نگه داری و برای تصمیم‌های سخت زمان بخری. در استارتاپ، گاهی همین زمان اضافه، تفاوت بین ساختن و تمام‌شدن است.",
      ],
      takeaways: [
        "یک عدد روشن برای هزینه بقا تعریف کن: حداقل درآمدی که هزینه زندگی بنیان‌گذارها و کار ضروری شرکت را پوشش می‌دهد.",
        "درآمد اولیه را به‌عنوان سیگنال بازار بخوان، نه فقط پول نقد.",
        "فاندریزینگ را تا حد ممکن از حالت اضطرار خارج کن؛ پول بهتر است شتاب بدهد، نه فقط شرکت را زنده نگه دارد.",
        "مراقب درآمدهای خدماتی باش که تیم را از مسیر محصول اصلی منحرف می‌کنند.",
        "هزینه‌ها را پایین نگه دار تا زمان بیشتری برای یادگیری، فروش و اصلاح محصول داشته باشی.",
      ],
    },
    en: {
      paragraphs: [
        "Paul Graham describes a small but important state: the company earns enough to cover the founders' basic living costs. This is not final success, and it is not the profitability of a mature company. Its value is that it buys time. When survival is not fully dependent on the next financing round, the founder's choices become cleaner.",
        "Small real revenue changes the company from a theory into something more concrete. Before that point, the startup may feel like an idea, a deck, or a project. When customers pay, even modestly, the team receives a stronger signal than praise: someone outside the building values the product enough to spend money.",
        "Ramen profitability is not the destination. The danger is mistaking survival revenue for the final business model, especially if the money comes from custom work that does not scale. Used well, it is a bridge: it lowers fundraising pressure, improves morale, and gives the team more room to keep building the real product.",
        "The practical discipline is to know the survival number, keep costs low, and make early revenue serve learning as well as cash. Fundraising can still be useful, but it becomes healthier when it accelerates a company rather than rescuing it from immediate death. That shift changes the negotiation and the founder's focus.",
      ],
      takeaways: [
        "Define the survival number: the revenue needed to cover founder living costs and essential company work.",
        "Treat early revenue as a market signal, not only cash.",
        "Use revenue to reduce fundraising urgency and protect focus.",
        "Avoid service revenue that pulls the team away from the product path.",
        "Keep burn low enough to buy more time for learning, selling, and improving the product.",
      ],
    },
    ar: {
      paragraphs: [
        "يتحدث Paul Graham عن حالة صغيرة لكنها مهمة: أن تحقق الشركة إيرادا يكفي لتغطية تكاليف معيشة المؤسسين الأساسية. هذا لا يعني النجاح النهائي، ولا يشبه ربحية شركة ناضجة. قيمته أنه يشتري الوقت. عندما لا يكون البقاء معتمدا كليا على جولة تمويل جديدة، تصبح قرارات المؤسس أوضح.",
        "الإيراد الحقيقي ولو كان صغيرا يخرج الشركة من مرحلة النظرية. قبل ذلك قد تبدو الشركة كفكرة أو عرض أو مشروع. عندما يدفع العملاء، حتى بمبلغ متواضع، يحصل الفريق على إشارة أقوى من المجاملة: شخص خارج المبنى يرى قيمة كافية ليدفع مالا.",
        "هذه الحالة ليست الوجهة النهائية. الخطر أن يخلط الفريق بين إيراد البقاء ونموذج العمل النهائي، خصوصا إذا جاء المال من أعمال مخصصة لا تتكرر. إذا استُخدمت جيدا، فهي جسر: تخفف ضغط جمع التمويل، ترفع المعنويات، وتمنح الفريق مساحة أكبر لبناء المنتج الحقيقي.",
        "الانضباط العملي هو معرفة رقم البقاء، إبقاء التكاليف منخفضة، وجعل الإيراد المبكر يخدم التعلم كما يخدم النقد. لا يزال التمويل مفيدا، لكنه يصبح أصح عندما يسرع شركة موجودة لا عندما ينقذها من الموت الفوري. هذا التحول يغير التفاوض وتركيز المؤسس.",
      ],
      takeaways: [
        "حدد رقم البقاء: الإيراد اللازم لتغطية معيشة المؤسسين والعمل الأساسي للشركة.",
        "عامل الإيراد المبكر كإشارة من السوق، لا كنقد فقط.",
        "استخدم الإيراد لتقليل استعجال التمويل وحماية التركيز.",
        "تجنب إيرادات الخدمات التي تسحب الفريق بعيدا عن مسار المنتج.",
        "أبق الحرق المالي منخفضا لتشتري وقتا أطول للتعلم والبيع وتحسين المنتج.",
      ],
    },
  },
  "How to Talk to Users": {
    fa: {
      paragraphs: [
        "صحبت با کاربر ساده به نظر می‌رسد، اما بسیاری از بنیان‌گذارها با سؤال‌های اشتباه داده خراب تولید می‌کنند. اگر از کاربر بپرسی «آیا این را دوست داری؟» معمولا جواب مودبانه می‌گیری. سؤال خوب باید به رفتار گذشته، درد واقعی و تصمیم‌های خرج‌کردن وصل شود.",
        "مصاحبه کاربر جای pitch نیست. بنیان‌گذار باید کمتر توضیح بدهد و بیشتر گوش کند. هدف این نیست که کاربر را قانع کنی ایده تو خوب است؛ هدف این است که بفهمی زندگی واقعی او چگونه کار می‌کند و مسئله کجا آن‌قدر دردناک می‌شود که تغییر رفتار ارزش داشته باشد.",
        "کیفیت کشف مسئله، کیفیت محصول را تعیین می‌کند. اگر مسئله را سطحی بفهمی، محصول هم سطحی می‌شود. مصاحبه خوب به تیم کمک می‌کند زبان کاربر، trigger خرید، workaroundهای فعلی و شدت نیاز را دقیق‌تر ببیند.",
        "نکته مهم این است که کاربر معمولا تحلیل‌گر محصول تو نیست؛ او راوی زندگی خودش است. وقتی از او می‌خواهی آینده را پیش‌بینی کند، یا درباره چیزی که هنوز وجود ندارد نظر قطعی بدهد، اغلب پاسخ قابل اتکا نمی‌گیری. اما وقتی درباره آخرین باری که با مسئله روبه‌رو شده، راه‌حل فعلی‌اش، هزینه‌ای که پرداخته و چیزی که آزارش داده می‌پرسی، گفت‌وگو از سطح تعارف وارد واقعیت می‌شود.",
        "مصاحبه خوب شبیه بازجویی نیست. باید فضا آن‌قدر آرام باشد که کاربر بتواند بدون دفاع‌کردن، تجربه‌اش را توضیح دهد. بنیان‌گذار هم باید مراقب باشد با لحن، سؤال جهت‌دار یا واکنش‌های هیجانی جواب را دستکاری نکند. گاهی بهترین جمله در مصاحبه فقط یک سکوت کوتاه است؛ سکوتی که اجازه می‌دهد کاربر ادامه بدهد و جزئیاتی را بگوید که در پاسخ اول پنهان مانده بود.",
        "یکی از خروجی‌های مهم گفت‌وگو با کاربر، واژه‌هاست. تیم‌ها معمولا با زبان داخلی خودشان مسئله را توصیف می‌کنند، اما بازار با زبان دیگری حرف می‌زند. اگر چند مصاحبه خوب انجام شود، کم‌کم می‌توانی جمله‌هایی را ببینی که کاربر واقعا برای توصیف درد، تردید، امید یا راه‌حل فعلی‌اش استفاده می‌کند. همین جمله‌ها بعدها در محصول، فروش، پشتیبانی و حتی تصمیم‌گیری استراتژیک به درد می‌خورند.",
        "در نهایت، صحبت با کاربر یک فعالیت مقطعی قبل از ساخت محصول نیست؛ باید تبدیل به ریتم کاری شود. تیمی که فقط قبل از لانچ مصاحبه می‌کند، خیلی زود دوباره از بازار دور می‌شود. اما تیمی که هر هفته با کاربر واقعی تماس دارد، آهسته‌تر دچار توهم می‌شود، زودتر خطا را می‌بیند و تصمیم‌هایش کمتر از جلسه داخلی و بیشتر از واقعیت بیرون تغذیه می‌شود.",
      ],
      takeaways: [
        "درباره رفتار گذشته بپرس، نه نظر فرضی درباره آینده.",
        "در مصاحبه pitch نکن؛ کشف کن.",
        "به workaroundهای فعلی کاربر به چشم signal نگاه کن.",
        "واژه‌های خود کاربر را ثبت کن؛ آن‌ها معمولا از اصطلاحات داخلی تیم دقیق‌ترند.",
        "مصاحبه با کاربر را به ریتم هفتگی تبدیل کن، نه پروژه‌ای مقطعی.",
      ],
    },
    en: {
      paragraphs: [
        "Talking to users sounds simple, but many founders create bad data with bad questions. If you ask whether someone likes your idea, you often get politeness. A better question connects to past behavior, real pain, and decisions that involved time or money.",
        "A user interview is not a pitch. The founder should explain less and listen more. The goal is not to convince the user that the idea is good; it is to understand how their real life works and where the problem becomes painful enough to justify behavior change.",
        "The quality of problem discovery shapes the quality of the product. If the problem is understood shallowly, the product will be shallow too. Good interviews reveal the user's language, buying triggers, current workarounds, and intensity of need.",
        "Users are usually not product analysts; they are witnesses to their own lives. Asking them to predict the future or judge an unfinished idea often creates unreliable answers. Asking about the last time the problem happened, what they did, what it cost, and what frustrated them moves the conversation from opinion into evidence.",
        "Good discovery should become a rhythm, not a one-time research phase. A team that keeps speaking to real users every week is less likely to drift into internal fiction. It notices weak signals sooner, learns the user's language more accurately, and makes product decisions with a stronger connection to reality.",
      ],
      takeaways: [
        "Ask about past behavior, not hypothetical future opinions.",
        "Do not pitch during discovery; listen.",
        "Treat current workarounds as strong signals.",
        "Capture the user's own words; they are often sharper than internal terminology.",
        "Make user conversations a weekly habit, not a pre-launch project.",
      ],
    },
    ar: {
      paragraphs: [
        "يبدو الحديث مع المستخدمين بسيطا، لكن كثيرا من المؤسسين ينتجون بيانات سيئة بأسئلة سيئة. إذا سألت المستخدم هل يحب فكرتك، فغالبا تحصل على مجاملة. السؤال الأفضل يرتبط بسلوك سابق وألم حقيقي وقرارات تضمنت وقتا أو مالا.",
        "مقابلة المستخدم ليست عرضا للبيع. يجب أن يشرح المؤسس أقل ويستمع أكثر. الهدف ليس إقناع المستخدم بأن الفكرة جيدة، بل فهم كيف تعمل حياته فعلا وأين تصبح المشكلة مؤلمة بما يكفي لتغيير السلوك.",
        "جودة اكتشاف المشكلة تصنع جودة المنتج. إذا فهمت المشكلة بسطحية، سيكون المنتج سطحيا. المقابلات الجيدة تكشف لغة المستخدم ومحفزات الشراء والحلول البديلة الحالية وشدة الحاجة.",
        "المستخدم غالبا ليس محلل منتج؛ إنه شاهد على حياته اليومية. عندما تطلب منه أن يتنبأ بالمستقبل أو يحكم على فكرة غير مكتملة، تحصل غالبا على إجابات ضعيفة. أما عندما تسأله عن آخر مرة حدثت فيها المشكلة، وما الذي فعله، وما التكلفة التي دفعها، وما الذي أزعجه، يصبح الحديث أقرب إلى الدليل.",
        "يجب أن يصبح الحديث مع المستخدمين إيقاعا مستمرا، لا مرحلة بحث قبل الإطلاق فقط. الفريق الذي يتواصل كل أسبوع مع مستخدمين حقيقيين يقل وقوعه في الخيال الداخلي، ويرى الإشارات الضعيفة مبكرا، ويتعلم لغة السوق بدقة أكبر.",
      ],
      takeaways: [
        "اسأل عن السلوك السابق، لا الآراء الافتراضية عن المستقبل.",
        "لا تقدم عرضا أثناء الاكتشاف؛ استمع.",
        "اعتبر الحلول البديلة الحالية إشارات قوية.",
        "سجل كلمات المستخدم نفسها؛ فهي غالبا أدق من مصطلحات الفريق الداخلية.",
        "اجعل مقابلات المستخدمين عادة أسبوعية، لا مشروعا مؤقتا قبل الإطلاق.",
      ],
    },
  },
  "Default Alive or Default Dead?": {
    fa: {
      paragraphs: [
        "در این مقاله، Paul Graham یک سؤال ساده اما تعیین‌کننده جلوی بنیان‌گذار می‌گذارد: اگر مسیر فعلی را ادامه بدهی، با همین پول، رشد، درآمد و هزینه‌ها زنده می‌مانی یا نه؟ پاسخ این سؤال باید قبل از امیدواری به جذب سرمایه بعدی روشن باشد. بسیاری از تیم‌ها وقتی runway دارند احساس امنیت می‌کنند، اما runway به‌تنهایی امنیت نیست؛ مهم این است که شرکت در انتهای آن مسیر به نقطه‌ای رسیده باشد که خودش بتواند ادامه بدهد.",
        "مفهوم «default alive» یعنی اگر هیچ اتفاق معجزه‌آسایی نیفتد، شرکت با روند فعلی به وضعیتی می‌رسد که دخل و خرجش قابل دوام است. شاید هنوز کوچک باشد، شاید هنوز بسیار سریع رشد نکند، اما برای زنده‌ماندن وابسته به چک بعدی سرمایه‌گذار نیست. در مقابل، «default dead» یعنی اگر سرمایه تازه نرسد، شرکت تمام می‌شود؛ حتی اگر محصول خوب، تیم باهوش یا رشد ظاهری داشته باشد.",
        "اهمیت این چارچوب در این است که توهم را کم می‌کند. بنیان‌گذار ممکن است بگوید «بعداً پول جذب می‌کنیم» یا «رشد حلش می‌کند»، اما این‌ها تا وقتی با عدد و روند فعلی پشتیبانی نشوند، فرضیه‌اند نه برنامه. سؤال اصلی این نیست که آیا می‌توانی سرمایه جذب کنی؛ سؤال اول این است که آیا کسب‌وکار در مسیر فعلی می‌تواند خودش را به نقطه بقا برساند یا نه.",
        "اگر شرکت default dead است، مسئله لزوماً این نیست که شکست خورده؛ مسئله این است که زمان تصمیم‌گیری فرا رسیده است. تیم باید یا رشد درآمد را جدی‌تر کند، یا هزینه‌ها را پایین بیاورد، یا محصول و بازار را چنان دقیق‌تر کند که مسیر جذب سرمایه قابل دفاع شود. خطرناک‌ترین حالت، ادامه‌دادن با خوش‌بینی مبهم است؛ چون هر ماه هم پول کم می‌شود و هم گزینه‌های تصمیم‌گیری محدودتر می‌شوند.",
        "این مقاله همچنین رابطه سالم‌تری با فاندریزینگ پیشنهاد می‌دهد. سرمایه‌گذاری می‌تواند شتاب بدهد، اما اگر تنها راه زنده‌ماندن باشد، قدرت تصمیم‌گیری از تیم دور می‌شود. شرکتی که به بقا نزدیک‌تر است، در مذاکره سرمایه هم بهتر می‌ایستد؛ چون سرمایه برای رشد می‌خواهد، نه برای نفس‌کشیدن. همین تفاوت، کیفیت تصمیم‌های بنیان‌گذار را تغییر می‌دهد.",
        "برای کار عملی، بنیان‌گذار باید هر ماه یک مدل ساده و بی‌رحمانه بسازد: cash، burn، درآمد، رشد واقعی، نرخ تبدیل، هزینه جذب و زمانی که تا بقا باقی مانده است. این مدل لازم نیست پیچیده باشد؛ باید صادق باشد. اگر مدل نشان دهد مسیر فعلی زنده نمی‌ماند، بهتر است زودتر درد را ببینی و اقدام کنی تا اینکه چند ماه بعد با گزینه‌های کمتر به همان واقعیت برسی.",
        "ارزش اصلی مقاله در نام‌گذاری یک وضعیت مدیریتی است. وقتی تیم بتواند صادقانه بگوید default alive است یا default dead، گفت‌وگو از امید و ترس به تصمیم تبدیل می‌شود. این سؤال ساده، فاندریزینگ، استخدام، هزینه، roadmap و حتی سرعت رشد را روی زمین واقعی می‌آورد.",
      ],
      takeaways: [
        "هر ماه با عدد روشن کن شرکت در مسیر فعلی default alive است یا default dead.",
        "runway را جدا از مسیر بقا تحلیل کن؛ داشتن پول موقت با دوام کسب‌وکار یکی نیست.",
        "اگر default dead هستی، هم‌زمان روی رشد درآمد، کاهش burn و دفاع‌پذیری مسیر سرمایه کار کن.",
        "سرمایه را برای شتاب بهتر ببین، نه تنها راه نفس‌کشیدن شرکت.",
        "قبل از کم‌شدن گزینه‌ها، تصمیم سخت را زودتر بگیر: تمرکز، کاهش هزینه، تغییر مسیر یا فاندریزینگ جدی.",
      ],
    },
    en: {
      paragraphs: [
        "Paul Graham's frame asks a direct operating question: if nothing unusually lucky happens, will the company survive on its current trajectory? Runway alone is not safety. A startup is safer when the current combination of revenue, growth, spending, and time points toward durability rather than dependence on the next financing round.",
        "Being default alive means the company can reach a sustainable state if it keeps executing from here. It may still be small, and it may still want more capital, but survival is not entirely outsourced to investors. Being default dead means the company runs out of money unless something external changes, even if the team is talented and the product looks promising.",
        "The value of the concept is that it replaces vague optimism with a decision. A founder can always say that fundraising will happen later, or that growth will solve the burn rate, but those statements need numbers behind them. If the current path does not lead to survival, the team has to change the path while it still has options.",
        "The practical response is not panic. It is operating discipline. Increase revenue quality, reduce burn where it does not create learning or growth, sharpen the product and market story, and decide whether fundraising is a growth accelerant or a survival dependency. The earlier this is known, the more room the founder has to act.",
      ],
      takeaways: [
        "Review monthly whether the company is default alive or default dead.",
        "Separate runway from survivability; temporary cash is not the same as a durable business.",
        "If the company is default dead, work on revenue, burn, and fundraising readiness together.",
        "Prefer raising money for acceleration, not as the only way to keep breathing.",
        "Make the hard decision while there are still options: focus, cut, pivot, or fundraise deliberately.",
      ],
    },
    ar: {
      paragraphs: [
        "يطرح Paul Graham في هذا المقال سؤالا تشغيليا مباشرا: إذا لم يحدث شيء استثنائي، هل ستبقى الشركة حية بمسارها الحالي؟ وجود runway لا يعني الأمان وحده. تكون الشركة أكثر أمانا عندما تشير الإيرادات والنمو والمصاريف والوقت إلى قدرة حقيقية على الاستمرار، لا إلى اعتماد كامل على جولة تمويل جديدة.",
        "أن تكون الشركة default alive يعني أنها تستطيع الوصول إلى وضع قابل للاستمرار إذا واصلت التنفيذ من هنا. قد تكون صغيرة، وقد ترغب في رأس مال إضافي، لكن البقاء ليس مرهونا تماما بالمستثمرين. أما default dead فيعني أن الشركة ستنفد أموالها ما لم يتغير شيء خارجي، حتى لو كان الفريق قويا والمنتج واعدا.",
        "قيمة الفكرة أنها تستبدل التفاؤل الغامض بقرار واضح. يستطيع المؤسس دائما أن يقول إن التمويل سيأتي لاحقا أو إن النمو سيحل مشكلة الحرق المالي، لكن هذه الجمل تحتاج إلى أرقام. إذا لم يؤد المسار الحالي إلى البقاء، فعلى الفريق تغيير المسار بينما لا تزال لديه خيارات.",
        "الاستجابة العملية ليست الذعر، بل الانضباط التشغيلي: تحسين جودة الإيراد، خفض المصاريف التي لا تصنع تعلما أو نموا، توضيح قصة المنتج والسوق، وتحديد هل التمويل وسيلة تسريع أم شرط للبقاء. كلما عرف المؤسس ذلك مبكرا، امتلك مساحة أكبر للحركة.",
      ],
      takeaways: [
        "راجع شهريا هل الشركة default alive أم default dead.",
        "افصل بين runway وبين القدرة على البقاء؛ المال المؤقت لا يعني عملا قابلا للاستمرار.",
        "إذا كانت الشركة default dead، اعمل في الوقت نفسه على الإيراد والحرق والاستعداد للتمويل.",
        "اجعل التمويل أداة تسريع قدر الإمكان، لا الطريقة الوحيدة للتنفس.",
        "اتخذ القرار الصعب مبكرا: التركيز، خفض المصاريف، تغيير المسار، أو جمع التمويل بوضوح.",
      ],
    },
  },
  "The 30 Best Pieces of Advice for Entrepreneurs in 2023": {
    fa: {
      paragraphs: [
        "این مقاله First Round Review یک فهرست خطی از جمله‌های انگیزشی نیست؛ جمع‌بندی ۳۰ قطعه توصیه عملی از گفت‌وگوهای سالانه آن‌ها با بنیان‌گذارها، مدیران محصول، مدیران تیم و اپراتورهای شرکت‌ساز است. ارزشش در این است که هر توصیه به یک موقعیت واقعی وصل است: استخدام مدیر، هدف‌گذاری، تصمیم‌گیری محصول، فروش اولیه، نگهداشت مشتری، رابطه هم‌بنیان‌گذارها و ساخت MVP.",
        "بهترین استفاده از چنین مقاله‌ای این نیست که همه توصیه‌ها را یک‌باره وارد شرکت کنیم. شرکت در هر مرحله فقط ظرفیت چند تغییر جدی دارد. اگر تیم درگیر پیدا کردن محصول/بازار است، توصیه‌های مربوط به گفت‌وگوی مشتری، فروش بنیان‌گذارمحور و MVP کوچک مهم‌ترند. اگر تیم در حال رشد است، توصیه‌های مربوط به مدیریت، بازخورد، استخدام و تصمیم‌های برگشت‌پذیر به درد می‌خورند.",
        "یک نخ مشترک در مقاله دیده می‌شود: سرعت خوب از شتاب‌زدگی نمی‌آید؛ از وضوح می‌آید. وقتی هدف به شکل روایت روشن شود، وقتی مسئله مشتری دقیق فهمیده شود، وقتی تصمیم دوطرفه از تصمیم یک‌طرفه جدا شود، و وقتی MVP فقط برای اثبات فرضیه ساخته شود، تیم می‌تواند سریع‌تر حرکت کند بدون اینکه خودش را با کار اضافه خسته کند.",
        "نکته مهم دیگر، فروتنی بنیان‌گذار است. مقاله چند بار به شکل‌های مختلف یادآوری می‌کند که نظر بنیان‌گذار هزینه دارد؛ فروش اولیه باید برای یادگیری باشد، نه فقط بستن قرارداد؛ و محصول نباید قبل از فهم مسئله ساخته شود. این‌ها توصیه‌های ضدنمایشی‌اند: کمتر ادعا کن، بیشتر گوش بده، و زودتر با واقعیت تماس بگیر.",
        "برای خواندن عملی، می‌شود این مقاله را به یک جلسه بازنگری تبدیل کرد. هر نفر از تیم یک توصیه انتخاب کند، بگوید چرا الان مهم است، و آن را به یک رفتار کوچک این هفته تبدیل کند. خروجی خوب از این مقاله یک فهرست بلند نیست؛ یک تصمیم بهتر، یک سؤال دقیق‌تر، یا حذف یک کار کم‌اثر است.",
      ],
      advice: [
        "برای استخدام مدیر، از سؤال‌های کلی درباره سبک مدیریت فاصله بگیر؛ از نمونه‌های واقعی بپرس: آخرین بار چه بازخوردی گرفتی و چه چیزی را در رفتار مدیریتی‌ات تغییر دادی؟",
        "هدف‌گذاری را با روایت شروع کن. اول داستان سه ماه آینده را بگو، بعد آن را به فصل‌ها، خروجی‌ها و چند معیار محدود تبدیل کن.",
        "قبل از اضافه کردن هر کار به برنامه، بپرس اگر این کار انجام نشود آیا محصول یا خروجی اصلی واقعاً زمین می‌ماند؟ اگر نه، احتمالاً باید حذف شود.",
        "نظر بنیان‌گذار همیشه رایگان نیست. قبل از گفتن نظر، فرق بین «می‌دانم» و «فقط سلیقه دارم» را روشن کن و هزینه درست‌بودن خودت را بسنج.",
        "بازخورد مدیریتی باید آن‌قدر واضح باشد که طرف مقابل بتواند بعد از جلسه دقیقاً به همان جمله اشاره کند.",
        "تصمیم‌های دوطرفه را زیادی سنگین نکن. اگر تصمیم قابل برگشت است، بهتر است با ریسک کنترل‌شده حرکت کنی و یاد بگیری.",
        "با مشتری آن‌قدر حرف بزن که بتوانی بخش بزرگی از حرف‌هایش را پیش‌بینی کنی؛ آن‌وقت احتمالاً مسئله را واقعاً فهمیده‌ای.",
        "برای ایده‌های اولیه، همیشه لازم نیست demo بسازی. گاهی یک روایت فروش/اسلاید سبک که ارزش پیشنهادی را روشن کند، سریع‌تر علاقه بازار را نشان می‌دهد.",
        "حتی در محصول‌های PLG، فروش اولیه توسط بنیان‌گذار می‌تواند حلقه یادگیری را کوتاه کند؛ چون هم زبان فروش را می‌سازد، هم محصول را دقیق‌تر می‌کند.",
        "قبل از عاشق‌شدن به راه‌حل، ترمزهای تغییر را پیدا کن: چرا مشتری تا امروز رفتار فعلی‌اش را عوض نکرده است؟",
        "جامعه و کاربران اولیه فقط کانال توزیع نیستند؛ اگر اعتماد وجود داشته باشد، می‌توانند آزمایشگاه محصول و تحقیق مشتری باشند.",
        "MVP را لاغر کن. هدف نسخه اولیه اثبات فرضیه است، نه نمایش کامل آینده محصول.",
      ],
      takeaways: [
        "یک توصیه را به یک آزمایش یک‌هفته‌ای تبدیل کن، نه یک پروژه بزرگ.",
        "برای تصمیم‌های برگشت‌پذیر سرعت را بالا ببر و برای تصمیم‌های سخت‌برگشت مکث بیشتری بگذار.",
        "هر هفته حداقل یک سؤال مشتری/محصول را با واقعیت بیرون از شرکت چک کن.",
        "در برنامه تیم، کارهایی را پیدا کن که اگر حذف شوند خروجی اصلی همچنان جلو می‌رود.",
        "بازخورد، هدف و مسئله را با جمله‌های قابل اشاره و قابل پیگیری بنویس.",
      ],
    },
    en: {
      paragraphs: [
        "This First Round Review piece is not a motivational list. It is a collection of thirty operating lessons from founders, product leaders, managers, and startup operators, covering hiring, goal-setting, product decisions, early sales, customer learning, co-founder rituals, and MVP design.",
        "The useful way to read it is stage-by-stage. A team looking for product-market fit should pay attention to customer conversations, founder-led sales, lightweight validation, and skinny MVPs. A scaling team may get more value from the advice on management interviews, feedback, decision quality, and retention.",
        "A common thread is that speed comes from clarity, not from rushing. A clear narrative for goals, a better model of the customer problem, a distinction between reversible and irreversible decisions, and a small MVP all help teams move faster without adding unnecessary work.",
        "The article is also a reminder of founder humility. Founder opinions have a cost; early sales should create learning, not only revenue; and solutions should wait until the problem is understood. The best output is not a long checklist, but one sharper question or one better operating habit.",
      ],
      advice: [
        "Refresh management interviews with real examples: ask what feedback changed the candidate's leadership behavior.",
        "Set goals as a story first, then turn the next three months into a few concrete outcomes.",
        "Before adding work, ask whether the core product or outcome would fail without it.",
        "Treat founder opinions as costly; distinguish evidence from preference before speaking.",
        "Make feedback explicit enough that the receiver can point to the exact sentence.",
        "Move faster on reversible decisions, while giving irreversible decisions more care.",
        "Keep talking to customers until you can predict a large share of what they will say.",
        "Use lightweight marketing vignettes to test positioning before building a demo.",
        "Use founder-led sales early to shorten the learning loop, even in PLG products.",
        "Find the customer's parking brakes before prescribing a solution.",
        "Use community as a trusted source for product discovery, not only distribution.",
        "Make the MVP small enough to test the hypothesis, not to represent the whole vision.",
      ],
      takeaways: [
        "Turn one piece of advice into a one-week experiment.",
        "Separate reversible decisions from hard-to-reverse decisions.",
        "Check one product or customer question against reality every week.",
        "Remove work that does not support the core outcome.",
        "Write goals, feedback, and problems in language people can point back to.",
      ],
    },
    ar: {
      paragraphs: [
        "مقال First Round Review هذا ليس قائمة تحفيزية، بل تجميع لثلاثين درساً عملياً من مؤسسين وقادة منتج ومديرين ومشغلين في الشركات الناشئة. يدور حول التوظيف، وضع الأهداف، قرارات المنتج، البيع المبكر، التعلم من العملاء، علاقة الشركاء المؤسسين، وتصميم MVP.",
        "القراءة المفيدة تكون بحسب مرحلة الشركة. إذا كان الفريق يبحث عن ملاءمة المنتج للسوق، فالنصائح المتعلقة بحديث العملاء، البيع بقيادة المؤسس، الاختبار الخفيف، وتصغير MVP ستكون أهم. أما الفريق الذي يتوسع فقد يستفيد أكثر من الإدارة، التغذية الراجعة، جودة القرار، والاحتفاظ بالعملاء.",
        "الخيط المشترك هو أن السرعة تأتي من الوضوح لا من الاستعجال. عندما تتحول الأهداف إلى قصة مفهومة، وتصبح مشكلة العميل أوضح، ويفصل الفريق بين القرارات القابلة للرجوع وغير القابلة للرجوع، يمكنه أن يتحرك أسرع من دون إضافة عمل غير ضروري.",
        "كما يذكّر المقال بتواضع المؤسس. رأي المؤسس له كلفة، والبيع المبكر يجب أن يصنع تعلماً لا إيراداً فقط، والحل لا ينبغي أن يسبق فهم المشكلة. الناتج الجيد من المقال ليس قائمة طويلة، بل سؤال أدق أو عادة تشغيلية أفضل.",
      ],
      advice: [
        "حدّث أسئلة مقابلات المديرين واسأل عن أمثلة حقيقية لا عن أسلوب إدارة عام.",
        "ابدأ الأهداف بقصة ثم حوّل الأشهر الثلاثة القادمة إلى مخرجات قليلة وواضحة.",
        "قبل إضافة عمل جديد، اسأل هل سيفشل المنتج أو الناتج الأساسي من دونه؟",
        "عامل رأي المؤسس كشيء له كلفة، وافصل بين الدليل والتفضيل الشخصي.",
        "اجعل التغذية الراجعة صريحة بما يكفي ليشير المتلقي إلى الجملة المحددة.",
        "تحرك أسرع في القرارات القابلة للرجوع، وتمهل أكثر في القرارات صعبة الرجوع.",
        "واصل الحديث مع العملاء حتى تستطيع توقع جزء كبير مما سيقولونه.",
        "اختبر التموضع برسالة بيع خفيفة قبل بناء عرض أو نموذج كامل.",
        "استخدم البيع بقيادة المؤسس مبكراً لتقصير حلقة التعلم، حتى في منتجات PLG.",
        "ابحث عن مكابح التغيير لدى العميل قبل وصف الحل.",
        "استخدم المجتمع كمصدر موثوق لاكتشاف المنتج، لا كقناة توزيع فقط.",
        "اجعل MVP صغيراً بما يكفي لاختبار الفرضية، لا لتمثيل الرؤية كلها.",
      ],
      takeaways: [
        "حوّل نصيحة واحدة إلى تجربة لمدة أسبوع.",
        "افصل بين القرارات القابلة للرجوع والقرارات صعبة الرجوع.",
        "اختبر كل أسبوع سؤالاً واحداً عن المنتج أو العميل مع الواقع.",
        "احذف العمل الذي لا يخدم الناتج الأساسي.",
        "اكتب الأهداف والتغذية الراجعة والمشكلات بلغة يمكن الرجوع إليها.",
      ],
    },
  },
  "Product-User Fit Comes Before Product-Market Fit": {
    fa: {
      paragraphs: [
        "قبل از اینکه یک تیم درباره بازار بزرگ حرف بزند، باید بفهمد کدام کاربر مشخص واقعا محصول را می‌خواهد. product-user fit یعنی یک گروه قابل تعریف از کاربران وجود دارد که مسئله را جدی حس می‌کنند و راه‌حل برایشان معنی‌دار است.",
        "این مرحله جلوی خطای رایج را می‌گیرد: ساخت محصول برای یک بازار خیالی. وقتی user fit روشن نیست، تیم پیام محصول، featureها و کانال توزیع را برای همه طراحی می‌کند و در نتیجه برای هیچ‌کس تیز نیست. تمرکز روی user fit باعث می‌شود محصول زبان دقیق‌تری پیدا کند.",
        "بعد از user fit، صحبت از market fit واقعی‌تر می‌شود. ابتدا باید فهمید چه کسی عاشق محصول می‌شود، چرا، و در چه موقعیتی. سپس می‌توان پرسید آیا تعداد بیشتری از همان نوع کاربر وجود دارد و آیا دسترسی به آن‌ها اقتصادی است یا نه.",
        "برای پیدا کردن این کاربر، یک موقعیت مشخص را انتخاب کنید و ببینید محصول در همان لحظه چه تغییری در کار یا زندگی او ایجاد می‌کند. گفت‌وگو، مشاهدهٔ استفاده و بررسی راه‌حل فعلی باید به شواهدی برسد که فراتر از علاقهٔ لفظی باشد.",
        "user fit پایان کار نیست؛ نقطهٔ شروع گسترش سنجیده است. وقتی الگوی ارزش برای یک گروه تکرار شد، اندازهٔ گروه‌های مشابه، هزینهٔ دسترسی و تفاوت نیازهایشان را بررسی کنید تا رشد بازار، نسخهٔ رقیق‌شدهٔ تناسب اولیه نشود.",
      ],
      takeaways: [
        "قبل از بازار بزرگ، کاربر عاشق کوچک اما مشخص را پیدا کن.",
        "پیام، feature و کانال را برای همان user segment تیز کن.",
        "بعد از user fit، اندازه و اقتصاد بازار را بسنج.",
        "ارزش محصول را در یک موقعیت واقعی با مشاهده و رفتار، نه علاقهٔ لفظی، تأیید کن.",
        "پس از تکرار الگوی ارزش، هزینهٔ دسترسی و تفاوت گروه‌های مشابه را بررسی کن.",
      ],
    },
    en: {
      paragraphs: [
        "Before a team talks about a large market, it has to understand which specific user truly wants the product. Product-user fit means there is a definable group of users who feel the problem seriously and find the solution meaningful.",
        "This prevents a common mistake: building for an imaginary market. When user fit is unclear, the team designs messaging, features, and distribution for everyone, which means the product is sharp for no one. User fit gives the product a more precise language.",
        "After user fit, market fit becomes a more realistic conversation. First learn who loves the product, why, and in what situation. Then ask whether more people like that exist and whether reaching them is economically sensible.",
      ],
      takeaways: [
        "Before the big market, find the small specific user who loves the product.",
        "Sharpen messaging, features, and channels for that user segment.",
        "After user fit, evaluate market size and economics.",
      ],
    },
    ar: {
      paragraphs: [
        "قبل أن يتحدث الفريق عن سوق كبير، عليه أن يفهم أي مستخدم محدد يريد المنتج فعلا. ملاءمة المنتج للمستخدم تعني وجود مجموعة واضحة من المستخدمين تشعر بالمشكلة بجدية وترى أن الحل ذو معنى.",
        "هذا يمنع خطأ شائعا: البناء لسوق خيالي. عندما لا تكون ملاءمة المستخدم واضحة، يصمم الفريق الرسالة والميزات والتوزيع للجميع، فيصبح المنتج غير حاد لأي أحد. التركيز على المستخدم يعطي المنتج لغة أدق.",
        "بعد ملاءمة المستخدم، يصبح الحديث عن ملاءمة السوق أكثر واقعية. أولا افهم من يحب المنتج ولماذا وفي أي موقف. ثم اسأل هل يوجد المزيد من هذا النوع من المستخدمين وهل الوصول إليهم اقتصادي.",
      ],
      takeaways: [
        "قبل السوق الكبير، ابحث عن مستخدم صغير ومحدد يحب المنتج.",
        "اجعل الرسالة والميزات والقنوات دقيقة لهذه الشريحة.",
        "بعد ملاءمة المستخدم، قيّم حجم السوق واقتصادياته.",
      ],
    },
  },
  "Nail the Customer Development Manifesto to the Wall": {
    fa: {
      paragraphs: [
        "این متن Steve Blank یک یادآوری سخت اما حیاتی برای هر بنیان‌گذار است: هیچ حقیقتی درباره مشتری، بازار و مدل کسب‌وکار داخل اتاق جلسه پیدا نمی‌شود. داخل شرکت فقط فرضیه داریم؛ بیرون از ساختمان است که معلوم می‌شود کدام فرضیه زنده می‌ماند و کدام فقط یک خیال خوش‌ساخت بوده است.",
        "بسیاری از تیم‌ها با یک vision شروع می‌کنند و خیلی زود آن را با واقعیت اشتباه می‌گیرند. برنامه مالی، pitch deck، roadmap و حتی طراحی محصول می‌توانند ظاهر اعتمادبه‌نفس بسازند، اما تا وقتی مشتری واقعی دیده نشده و رفتار واقعی سنجیده نشده، همه این‌ها بیشتر شبیه نقشه‌اند تا زمین. Customer Development یعنی پذیرفتن همین فاصله بین نقشه و زمین.",
        "اصل مهم این است که استارتاپ نسخه کوچک یک شرکت بزرگ نیست. شرکت بزرگ معمولا در حال اجرای یک مدل شناخته‌شده است؛ اما استارتاپ در حال جست‌وجوی مدل تکرارپذیر و مقیاس‌پذیر است. بنابراین metricها، جلسات، ساختار تصمیم‌گیری و حتی تحمل شکست در استارتاپ باید با منطق جست‌وجو طراحی شوند، نه با منطق اجرای مطمئن.",
        "وقتی تیم از ساختمان بیرون می‌رود، هدفش فروش اجباری ایده نیست. هدف این است که فرضیه‌ها را با واقعیت تماس بدهد: آیا مشتری درد را جدی حس می‌کند؟ آیا مسئله اولویت دارد؟ آیا راه‌حل فعلی کافی نیست؟ آیا کسی حاضر است برای راه‌حل بهتر هزینه، زمان یا تغییر رفتار بدهد؟ جواب این سؤال‌ها با نظر مدیران، مشاوران یا دوستان به دست نمی‌آید؛ باید از بازار و مشتری گرفته شود.",
        "Customer Development همچنین به بنیان‌گذار یاد می‌دهد شکست کوچک را زود و ارزان بپذیرد. اگر فرضیه‌ای غلط است، بهتر است در یک مصاحبه، تست فروش یا آزمایش کوچک بفهمی تا بعد از چند ماه توسعه محصول. این رویکرد شکست را رمانتیک نمی‌کند؛ آن را به ابزار کاهش ریسک تبدیل می‌کند. شکست مفید، شکستی است که فرضیه را روشن‌تر کند.",
        "برای اپراتوری، پیام متن روشن است: یادگیری باید در سیستم کار شرکت طراحی شود. هر هفته باید فرضیه مشخص، تماس واقعی با مشتری، evidence قابل ثبت و تصمیم بعدی وجود داشته باشد. اگر تیم فقط می‌سازد اما یاد نمی‌گیرد، احتمال دارد با سرعت زیاد در مسیر اشتباه حرکت کند.",
        "در نهایت، این متن درباره فروتنی عملیاتی است. بنیان‌گذار باید آن‌قدر به vision خود باور داشته باشد که شروع کند، اما آن‌قدر هم فروتن باشد که اجازه دهد مشتری، بازار و داده‌های واقعی شکل دقیق آن vision را اصلاح کنند. شرکت خوب از ترکیب ایمان اولیه و یادگیری بی‌رحمانه ساخته می‌شود.",
      ],
      takeaways: [
        "هر ایده را به فرضیه‌های قابل تست درباره مشتری، مسئله، کانال و درآمد تبدیل کن.",
        "هفته‌ای چند گفت‌وگوی واقعی با مشتری داشته باش؛ نه فقط جلسه داخلی.",
        "استارتاپ را مثل سازمان جست‌وجو مدیریت کن، نه نسخه کوچک شرکت بزرگ.",
        "شکست کوچک و زودهنگام را به‌عنوان ابزار کاهش ریسک بپذیر.",
        "بعد از هر تست، تصمیم روشن بگیر: ادامه، تغییر فرضیه یا توقف.",
      ],
    },
    en: {
      paragraphs: [
        "Steve Blank's customer development message is blunt: there are no facts about customers, markets, or business models inside the building. Inside the company, founders mostly have hypotheses. Outside the building, those hypotheses meet reality.",
        "A startup is not a smaller version of a large company. A large company usually executes a known model; a startup searches for a repeatable and scalable one. That means the operating system of a startup should be designed around learning, testing, and iteration rather than confident execution.",
        "Getting outside the building is not about pitching harder. It is about testing assumptions: does the customer feel the pain, is it a priority, are current alternatives weak, and will someone pay or change behavior for a better solution? These answers come from customers and markets, not from internal meetings.",
        "The discipline also changes the meaning of failure. A small failed test is not a tragedy if it saves months of building the wrong thing. Useful failure clarifies the model, lowers risk, and helps the team decide whether to continue, change direction, or stop.",
      ],
      takeaways: [
        "Convert ideas into testable hypotheses about customers, problems, channels, and revenue.",
        "Schedule real customer contact every week, not only internal discussion.",
        "Manage the startup as a search system, not a miniature large company.",
        "Use small early failures to reduce risk before heavy product investment.",
        "After each test, make a decision: continue, pivot the hypothesis, or stop.",
      ],
    },
    ar: {
      paragraphs: [
        "رسالة Steve Blank في تطوير العملاء واضحة وحادة: لا توجد حقائق عن العملاء أو السوق أو نموذج العمل داخل المبنى. داخل الشركة توجد فرضيات، أما خارجها فتلتقي هذه الفرضيات بالواقع.",
        "الشركة الناشئة ليست نسخة صغيرة من شركة كبيرة. الشركة الكبيرة تنفذ غالبا نموذجا معروفا، أما الشركة الناشئة فتبحث عن نموذج قابل للتكرار والتوسع. لذلك يجب أن يعمل نظامها حول التعلم والاختبار والتكرار، لا حول التنفيذ الواثق فقط.",
        "الخروج من المبنى لا يعني بيع الفكرة بقوة أكبر. معناه اختبار الافتراضات: هل يشعر العميل بالألم؟ هل المشكلة أولوية؟ هل البدائل الحالية ضعيفة؟ هل سيدفع العميل أو يغير سلوكه من أجل حل أفضل؟ هذه الإجابات تأتي من العملاء والسوق لا من الاجتماعات الداخلية.",
        "هذا الانضباط يغير معنى الفشل. الاختبار الصغير الفاشل ليس كارثة إذا وفر على الفريق أشهرا من بناء الشيء الخطأ. الفشل المفيد يوضح النموذج، يقلل المخاطر، ويساعد الفريق على قرار الاستمرار أو تغيير الفرضية أو التوقف.",
      ],
      takeaways: [
        "حوّل الأفكار إلى فرضيات قابلة للاختبار عن العميل والمشكلة والقناة والإيراد.",
        "اجعل التواصل الحقيقي مع العملاء عادة أسبوعية، لا تعتمد على النقاش الداخلي فقط.",
        "أدر الشركة الناشئة كنظام بحث، لا كشركة كبيرة مصغرة.",
        "استخدم الفشل الصغير المبكر لتقليل المخاطر قبل الاستثمار الكبير في المنتج.",
        "بعد كل اختبار، اتخذ قرارا واضحا: الاستمرار أو تعديل الفرضية أو التوقف.",
      ],
    },
  },
  "Schlep Blindness": {
    fa: {
      paragraphs: [
        "Paul Graham در این مقاله روی نوعی نابینایی کارآفرینانه دست می‌گذارد: ما بعضی ایده‌های خوب را نمی‌بینیم، نه چون پنهان‌اند، بلکه چون دیدن‌شان ما را مجبور می‌کند کارهای ناخوشایند و پرزحمت را هم ببینیم. مسئله‌هایی مثل پرداخت، لجستیک، قانون، فروش سازمانی، پشتیبانی یا هماهنگی با چند بازیگر بیرونی ممکن است درست جلوی چشم باشند، اما ذهن بنیان‌گذار آرام‌آرام آن‌ها را از فهرست گزینه‌ها حذف می‌کند.",
        "این حذف معمولاً آگاهانه نیست. کمتر تیمی می‌نشیند و صادقانه می‌گوید چون این بازار سخت است، سراغ مسئله کم‌ارزش‌تر می‌رویم. اتفاق رایج‌تر این است که ذهن راهی پیدا می‌کند تا اصلاً آن فرصت سخت را مسئله محسوب نکند. نتیجه این می‌شود که تیم‌ها سراغ ایده‌هایی می‌روند که ساختن‌شان تمیزتر، قابل‌تصورتر و از نظر احساسی سبک‌تر است، حتی اگر مشتری برای آن‌ها کشش جدی نداشته باشد.",
        "ارزش مقاله در این است که سختی را از «علامت بد» به «سیگنال قابل بررسی» تبدیل می‌کند. سخت بودن یک حوزه الزاماً یعنی نباید واردش شد؛ اما گاهی دقیقاً یعنی دیگران هم از آن فرار کرده‌اند. اگر مسئله مهم باشد، مشتری درد واقعی داشته باشد و تیم بتواند بخش سخت را قدم‌به‌قدم یاد بگیرد، همان زحمت می‌تواند به مزیت رقابتی تبدیل شود. مانع عملیاتی اگر حل شود، فقط یک feature نیست؛ یک دیوار دفاعی هم هست.",
        "برای بنیان‌گذارها، این نگاه انتخاب مسئله را جدی‌تر می‌کند. ایده خوب فقط چیزی نیست که ساختنش جذاب به نظر برسد؛ چیزی است که ارزش حل کردن دارد، حتی وقتی اجرای آن پر از تماس انسانی، مذاکره، خطای سیستم‌های قدیمی یا کارهای کسل‌کننده است. شرکت واقعی اغلب از همین بخش‌های بی‌زرق‌وبرق ساخته می‌شود، نه فقط از کد تمیز و صفحه فرود قشنگ.",
        "در عین حال، مقاله دعوت به رنج بی‌هدف نیست. هر کار سختی ارزشمند نیست. بعضی سختی‌ها فقط نشانه بازار بد، مشتری بی‌اولویت یا مدل اقتصادی ضعیف‌اند. تفاوت مهم این است که آیا سختی در مسیر حل یک درد مهم قرار دارد یا صرفاً نشانه گیر کردن در ایده‌ای کم‌ارزش است. بنیان‌گذار باید بین سختی سازنده و سختی فرساینده فرق بگذارد.",
        "یک تمرین مفید بعد از خواندن این مقاله این است که فهرست ایده‌هایی را بنویسیم که همیشه گفته‌ایم «خیلی دردسر دارد». بعد برای هرکدام بپرسیم: اگر این دردسر حل شود، چه ارزش واقعی آزاد می‌شود؟ چه کسی حاضر است برای آن پول، توجه یا تغییر رفتار بدهد؟ و آیا بخشی از این سختی را می‌توان با یک آزمایش کوچک، یک تماس مشتری یا یک فرایند دستی فهمید؟ این سؤال‌ها کمک می‌کنند فرصت از پشت زحمت دیده شود.",
      ],
      takeaways: [
        "فهرست مسئله‌هایی را بنویس که به خاطر سختی اجرایی از آن‌ها فرار کرده‌ای.",
        "برای هر مسئله سخت، جدا کن کدام بخش واقعاً ارزش مشتری می‌سازد و کدام فقط اصطکاک داخلی است.",
        "قبل از رد کردن یک حوزه دشوار، با سه مشتری واقعی درباره شدت درد و جایگزین‌های فعلی حرف بزن.",
        "یک آزمایش دستی طراحی کن تا بفهمی سختی عملیاتی قابل یادگیری است یا نه.",
        "اگر سختی مسئله باعث فرار رقبا شده و درد مشتری جدی است، آن سختی را به عنوان مزیت احتمالی بررسی کن.",
      ],
    },
    en: {
      paragraphs: [
        "Paul Graham's idea of schlep blindness is a useful warning about problem selection. Some startup ideas are visible, important, and still ignored because they come with messy work: regulation, payments, sales, support, integrations, operations, or negotiations with institutions. Founders may not reject these ideas explicitly; they may simply fail to notice them as real options.",
        "That matters because the unpleasant work can be part of the opportunity. If a customer pain is serious and the work required to solve it scares away other teams, the difficulty may create protection rather than only cost. The hard part is not automatically a reason to leave the market; it is a signal to study more carefully.",
        "The essay is also a correction to the fantasy that startups are mostly clever software released into the world. Real companies often contain a lot of human contact, boring coordination, and operational learning. A founder who refuses all of that may keep the work elegant but miss the problem customers actually need solved.",
        "The practical distinction is between useful difficulty and wasteful difficulty. Some hard markets are just bad markets. Others are hard because the value is real and the system around the value is broken. The founder's job is to test which kind of hard they are facing before choosing the easier, weaker idea.",
      ],
      takeaways: [
        "List the ideas you have dismissed because they looked tedious or operationally messy.",
        "Separate customer value from internal friction before rejecting a difficult market.",
        "Talk to real customers about how painful the broken workflow is today.",
        "Run a small manual test to learn whether the operational work is manageable.",
        "Treat scary but valuable work as a possible moat, not only as a cost.",
      ],
    },
    ar: {
      paragraphs: [
        "فكرة Paul Graham عن Schlep Blindness تحذر المؤسس من طريقة خفية في اختيار المشكلات. قد تكون بعض الأفكار واضحة ومهمة، لكنها تُهمل لأنها تأتي مع عمل مزعج: تنظيمات، مدفوعات، بيع، دعم، تكاملات، عمليات، أو تفاوض مع جهات خارجية. لا يرفضها المؤسس دائما بوعي؛ أحيانا لا يراها أصلا كخيار جاد.",
        "هذا مهم لأن العمل غير المريح قد يكون جزءا من الفرصة. إذا كان ألم العميل حقيقيا وكانت صعوبة الحل تجعل الفرق الأخرى تبتعد، فقد تتحول الصعوبة إلى حماية، لا إلى كلفة فقط. لذلك لا ينبغي اعتبار السوق الصعب سببا تلقائيا للانسحاب؛ بل إشارة تحتاج إلى فحص أدق.",
        "المقال يصحح أيضا خيال أن الشركة الناشئة هي برنامج ذكي يطلقه الفريق وينتظر النمو. الشركات الحقيقية تحتوي غالبا على تواصل بشري، وتنسيق ممل، وتعلم تشغيلي. المؤسس الذي يرفض كل ذلك قد يحافظ على عمل أنيق، لكنه يفوّت المشكلة التي يحتاج العميل فعلا إلى حلها.",
        "التمييز العملي هو بين الصعوبة المفيدة والصعوبة المهدرة. بعض الأسواق الصعبة سيئة فعلا. وأسواق أخرى صعبة لأن القيمة حقيقية والنظام حولها مكسور. مهمة المؤسس أن يختبر أي نوع من الصعوبة يواجه قبل أن يختار فكرة أسهل لكنها أضعف.",
      ],
      takeaways: [
        "اكتب الأفكار التي رفضتها لأنها بدت مملة أو معقدة تشغيليا.",
        "افصل قيمة العميل عن الاحتكاك الداخلي قبل رفض سوق صعب.",
        "تحدث مع عملاء حقيقيين عن مدى ألم سير العمل الحالي.",
        "نفذ اختبارا يدويا صغيرا لمعرفة هل العمل التشغيلي قابل للتعلم.",
        "عامل العمل المخيف لكنه قيّم كخندق دفاعي محتمل، لا ككلفة فقط.",
      ],
    },
  },
  "How to Build an MVP": {
    fa: {
      paragraphs: [
        "Michael Seibel در این راهنمای Y Combinator، MVP را از یک شعار مبهم به یک تصمیم عملی تبدیل می‌کند. مسئله این نیست که اولین نسخه محصول چقدر کامل، زیبا یا قابل مقیاس است؛ مسئله این است که آیا می‌تواند با کمترین ساخت ممکن، یک فرضیه مهم را جلوی کاربر واقعی ببرد و یادگیری معتبر بسازد.",
        "بسیاری از تیم‌ها MVP را با نسخه کوچک‌شده محصول نهایی اشتباه می‌گیرند. نتیجه این می‌شود که هفته‌ها و ماه‌ها صرف featureهایی می‌شود که هنوز معلوم نیست کاربر واقعاً آن‌ها را می‌خواهد یا نه. MVP خوب قرار نیست تصویر کامل آینده باشد؛ باید فقط آن بخش از تجربه را نشان دهد که برای سنجیدن تقاضا و فهمیدن رفتار کاربر کافی است.",
        "نکته مهم دیگر این است که MVP همیشه لازم نیست از روز اول نرم‌افزار کامل باشد. گاهی prototype، demo، landing page، فرایند دستی یا حتی یک سرویس concierge می‌تواند سریع‌تر از کد زیاد به پاسخ برسد. اگر هدف یادگیری است، شکل ابزار باید تابع سؤال باشد: دقیقاً چه چیزی را می‌خواهیم بفهمیم و ارزان‌ترین راه معتبر برای فهمیدنش چیست؟",
        "این نگاه، کیفیت را حذف نمی‌کند؛ فقط محدوده کیفیت را کوچک می‌کند. کاربر اولیه باید بتواند ارزش اصلی را لمس کند، حتی اگر پشت صحنه هنوز دستی، ناقص یا موقت باشد. MVP بد نسخه‌ای است که هم زیاد ساخته شده و هم چیزی را روشن نمی‌کند. MVP خوب محدود است، اما سؤال درستی می‌پرسد و واکنش واقعی می‌گیرد.",
        "برای بنیان‌گذار، سخت‌ترین بخش معمولاً کم کردن دامنه کار است. تیم‌ها از ترس قضاوت کاربر، محصول را دیرتر نشان می‌دهند و با هر تأخیر، هزینه یادگیری بالاتر می‌رود. اما اگر مسئله واقعاً مهم باشد، کاربر اولیه با نسخه ساده هم واکنش نشان می‌دهد: وقت می‌گذارد، بازخورد دقیق می‌دهد، منتظر نسخه بعدی می‌ماند یا حتی حاضر می‌شود برای راه‌حل ناقص پول بدهد.",
        "پس ساخت MVP بیشتر از اینکه تمرین مهندسی باشد، تمرین وضوح است. باید فرضیه اصلی، کاربر هدف، لحظه ارزش و معیار یادگیری مشخص باشد. وقتی این چهار مورد روشن شد، تیم می‌تواند عمداً کوچک بسازد، سریع نشان بدهد و به جای دفاع از ایده، از رفتار کاربر یاد بگیرد.",
      ],
      takeaways: [
        "فرضیه اصلی MVP را در یک جمله بنویس: اگر این درست باشد، چه رفتار کاربری باید ببینیم؟",
        "قبل از نوشتن کد زیاد، ارزان‌ترین prototype یا demo قابل تست را طراحی کن.",
        "دامنه MVP را به لحظه‌ای محدود کن که کاربر ارزش اصلی را لمس می‌کند.",
        "برای هر تست، معیار یادگیری تعیین کن؛ فقط تعداد بازدید یا تعریف شفاهی کافی نیست.",
        "بعد از اولین واکنش کاربران، تصمیم بگیر: کوچک‌تر کن، ادامه بده، یا فرضیه را تغییر بده.",
      ],
    },
    en: {
      paragraphs: [
        "Michael Seibel's YC guide frames an MVP as a tool for learning, not as a small monument to the final product. The first version should answer a sharp question: can a real user understand the value, try it, and show behavior that makes the next build decision clearer?",
        "A common mistake is to shrink the full roadmap into a crowded first release. That feels safer, but it delays contact with reality. A useful MVP does less. It exposes the riskiest assumption in a form that users can react to, even if the system behind it is manual, temporary, or narrow.",
        "This does not mean quality is irrelevant. It means quality should be focused on the value moment. The early user does not need every future workflow, but they do need enough of the core experience to reveal whether the problem is urgent and whether the proposed solution changes behavior.",
        "The discipline is scope control. Write the hypothesis, pick the first user segment, choose the cheapest credible test, and define the signal before building. Then let user behavior decide what deserves more engineering time.",
      ],
      takeaways: [
        "State the MVP hypothesis as a behavior you expect from a real user.",
        "Use a prototype, demo, landing page, or manual workflow if it answers the question faster.",
        "Protect the core value moment and cut features that do not test the main risk.",
        "Define the learning signal before launch so feedback turns into a decision.",
      ],
    },
    ar: {
      paragraphs: [
        "يقدم Michael Seibel في دليل Y Combinator فكرة النموذج الأولي كأداة للتعلم، لا كنسخة صغيرة من المنتج النهائي. يجب أن تجيب النسخة الأولى عن سؤال واضح: هل يفهم المستخدم الحقيقي القيمة، وهل يتصرف بطريقة تجعل قرار البناء التالي أوضح؟",
        "الخطأ الشائع هو ضغط خريطة الطريق كلها داخل إطلاق أول مزدحم. يبدو ذلك أكثر أمانا، لكنه يؤخر مواجهة الواقع. النموذج المفيد يفعل أقل: يعرض الافتراض الأكثر خطورة بشكل يستطيع المستخدم اختباره، حتى لو كان ما خلفه يدويا أو مؤقتا أو ضيقا.",
        "هذا لا يعني أن الجودة غير مهمة. المعنى أن الجودة يجب أن تتركز في لحظة القيمة. لا يحتاج المستخدم الأول إلى كل سير العمل المستقبلي، لكنه يحتاج إلى ما يكفي ليتضح هل المشكلة ملحة وهل الحل المقترح يغير السلوك.",
        "الانضباط العملي هنا هو ضبط النطاق. اكتب الفرضية، اختر أول شريحة مستخدمين، حدد أرخص اختبار موثوق، وعرّف الإشارة قبل البناء. بعدها اجعل سلوك المستخدم يقرر ما يستحق وقتا هندسيا إضافيا.",
      ],
      takeaways: [
        "صغ فرضية النموذج الأولي كسلوك تتوقعه من مستخدم حقيقي.",
        "استخدم نموذجا، عرضا تجريبيا، صفحة هبوط، أو عملا يدويا إذا كان يجيب أسرع.",
        "احم لحظة القيمة الأساسية واحذف الميزات التي لا تختبر الخطر الرئيسي.",
        "حدد إشارة التعلم قبل الإطلاق حتى يتحول feedback إلى قرار.",
      ],
    },
  },
  "Founder Mode": {
    fa: {
      paragraphs: [
        "Paul Graham در این مقاله از تجربه‌ای شروع می‌کند که بعد از سخنرانی Brian Chesky در یک رویداد Y Combinator پررنگ شده بود: بسیاری از بنیان‌گذارها وقتی شرکت‌شان بزرگ‌تر می‌شود، نصیحتی شبیه هم می‌شنوند. به آن‌ها گفته می‌شود آدم‌های خوب استخدام کن، کار را به آن‌ها بسپار، و در جزئیات دخالت نکن. این توصیه در ظاهر بالغ و حرفه‌ای است، اما Graham می‌گوید برای بعضی شرکت‌های بنیان‌گذارمحور، همین نسخه می‌تواند شرکت را از منبع اصلی قوتش جدا کند.",
        "ایده اصلی مقاله این است که اداره شرکت فقط یک مدل ندارد. چیزی که Graham آن را manager mode می‌نامد برای مدیر حرفه‌ای طراحی شده است: کارها به شاخه‌های سازمان سپرده می‌شود، مدیر بیشتر از مسیر گزارش‌های مستقیم عمل می‌کند و جزئیات زیرمجموعه‌ها تا حد زیادی جعبه سیاه فرض می‌شوند. این مدل می‌تواند در سازمان‌های جاافتاده کار کند، اما الزاماً همان چیزی نیست که یک شرکت در حال رشد، با بنیان‌گذاری هنوز فعال و دارای شهود محصولی، نیاز دارد.",
        "در برابر آن، founder mode یعنی بنیان‌گذار پس از بزرگ شدن شرکت هم حق و وظیفه دارد مستقیم‌تر با واقعیت سازمان تماس داشته باشد. این به معنی انجام دادن همه کارها یا بی‌اعتماد کردن تیم نیست. معنی‌اش این است که بنیان‌گذار نباید فقط به نقشه رسمی سازمان محدود شود؛ باید بتواند از سطح‌های مختلف سازمان سیگنال بگیرد، کیفیت محصول و فرهنگ را مستقیم لمس کند و وقتی چیزی با شهود و شواهد نمی‌خواند، آن را صرفاً به نام تفویض اختیار رها نکند.",
        "Graham هشدار می‌دهد که واژه micromanagement گاهی خیلی زود و خام استفاده می‌شود. دخالت بیمارگونه در همه تصمیم‌های کوچک قطعاً می‌تواند سازمان را فلج کند، اما هر نزدیک‌شدن به جزئیات هم micromanagement نیست. اگر بنیان‌گذار چیزی را بهتر از مدیر استخدام‌شده می‌فهمد، یا هنوز تصویر محصول و مشتری را عمیق‌تر در ذهن دارد، فاصله گرفتن کامل از جزئیات می‌تواند به جای حرفه‌ای‌تر شدن، نوعی کور شدن مدیریتی باشد.",
        "نقطه حساس مقاله همین توازن است. Founder mode نباید بهانه‌ای برای ناتوانی در تفویض اختیار شود. شرکتی با دو هزار نفر را نمی‌توان مثل تیم بیست نفره اداره کرد. باید اختیار، ساختار و مدیران قابل اعتماد وجود داشته باشند. اما مرز اختیار باید از تجربه و کیفیت آدم‌ها ساخته شود، نه از یک نسخه آماده که می‌گوید مدیرعامل فقط از مسیر چند گزارش مستقیم حق دیدن شرکت را دارد.",
        "یکی از پیام‌های مهم مقاله برای تیم‌های در حال رشد این است که مقیاس فقط با ساختار بیشتر ساخته نمی‌شود؛ با نوع درست حضور بنیان‌گذار هم ساخته می‌شود. حضور درست یعنی بنیان‌گذار از جزئیات مهم خبر دارد، اما همه تصمیم‌ها را مصادره نمی‌کند؛ مدیر می‌سازد، اما خودش را از محصول، کاربر و آدم‌های کلیدی جدا نمی‌کند؛ به تیم اختیار می‌دهد، اما سیگنال‌های ضعیف را زود می‌بیند و اجازه نمی‌دهد سیاست سازمانی جای حقیقت محصول را بگیرد.",
        "پس برداشت عملی مقاله این نیست که همه بنیان‌گذارها باید شبیه هم رفتار کنند. خود Graham هم می‌گوید هنوز این مدل خوب فهمیده نشده و احتمال سوءاستفاده از آن وجود دارد. پیام عملی‌تر این است: هنگام رشد، کورکورانه از founder به manager تبدیل نشو. ببین شرکت تو برای زنده ماندنِ کیفیت، سرعت و حقیقت‌جویی به چه نوع حضوری از بنیان‌گذار نیاز دارد؛ بعد ساختار را طوری طراحی کن که هم اختیار بسازد و هم تماس مستقیم با واقعیت را حفظ کند.",
      ],
      takeaways: [
        "در هر مرحله رشد، مشخص کن بنیان‌گذار باید کجا مستقیم‌تر ببیند و کجا باید واقعاً تفویض کند.",
        "هر برچسب micromanagement را بدون تحلیل نپذیر؛ اول ببین دخالت در جزئیات، کیفیت و یادگیری می‌سازد یا تیم را فلج می‌کند.",
        "جلسه‌های skip-level و تماس مستقیم با آدم‌های کلیدی را به شکل سالم و شفاف طراحی کن.",
        "مدیران را با نتیجه، صداقت سیگنال و کیفیت تصمیم بسنج، نه فقط توانایی گزارش دادن به بالا.",
        "ساختار سازمان را نسخه آماده ندان؛ آن را با مرحله شرکت، کیفیت تیم و نوع محصول تنظیم کن.",
      ],
    },
    en: {
      paragraphs: [
        "Paul Graham's essay starts from a scaling pattern many founders recognize: as the company grows, they are told to hire strong executives, step back, and stop getting involved in details. The advice sounds mature, but Graham argues that for founder-led companies it can remove the company from one of its strongest assets: the founder's direct contact with product, people, and reality.",
        "The essay separates manager mode from founder mode. Manager mode treats the organization like a set of delegated subtrees: give direct reports goals and let them figure out the details. That can work in some mature organizations, but it is not automatically the right operating model for a scaling startup whose founder still has unusually strong context and judgment.",
        "Founder mode does not mean doing everyone's job or refusing delegation. It means the founder should not be trapped behind the org chart. They may need skip-level contact, direct inspection of product quality, and a closer relationship with the signals that matter. In that model, staying close to important details is not inherently micromanagement; it can be a way to protect the company's taste, speed, and truth-seeking.",
        "The hard part is boundary design. A founder cannot run a large company exactly like a tiny team, and founder mode can become an excuse for control if used badly. The useful lesson is to avoid copying professional-manager habits blindly. A scaling company needs both trusted delegation and direct founder contact with the places where quality, customers, and culture are actually formed.",
      ],
      takeaways: [
        "Define where the founder must stay close and where delegation should be real.",
        "Do not label all detail work as micromanagement; judge whether it improves quality and learning.",
        "Use skip-level contact deliberately and transparently.",
        "Evaluate executives by signal honesty and decision quality, not only by upward reporting.",
        "Design the operating model around the company's stage, team quality, and product reality.",
      ],
    },
    ar: {
      paragraphs: [
        "ينطلق مقال Paul Graham من نمط يعرفه كثير من المؤسسين عند التوسع: عندما تكبر الشركة، يسمعون نصيحة تقول لهم إن عليهم توظيف مديرين أقوياء، ثم التراجع وترك التفاصيل لهم. تبدو النصيحة ناضجة، لكن Graham يرى أنها قد تفصل الشركة المؤسسة عن أحد أهم مصادر قوتها: اتصال المؤسس المباشر بالمنتج والناس والواقع.",
        "يفصل المقال بين manager mode و founder mode. في manager mode تعامل المنظمة كأقسام مفوضة: تعطي التقارير المباشرة أهدافا وتترك لهم التفاصيل. قد ينجح ذلك في بعض الشركات الناضجة، لكنه ليس بالضرورة النموذج المناسب لشركة ناشئة تتوسع وما زال مؤسسها يملك سياقا وحكما عميقين حول المنتج والسوق.",
        "founder mode لا يعني أن يقوم المؤسس بعمل الجميع أو يرفض التفويض. معناه ألا يصبح المؤسس سجينا للخريطة التنظيمية. قد يحتاج إلى تواصل مباشر مع مستويات مختلفة، وفحص مباشر لجودة المنتج، وقرب أكبر من الإشارات المهمة. في هذا السياق، القرب من التفاصيل المهمة ليس دائما إدارة تفصيلية سيئة؛ قد يكون حماية للذوق والسرعة والصدق.",
        "الصعوبة في تصميم الحدود. لا يستطيع المؤسس إدارة شركة كبيرة بالطريقة نفسها التي أدار بها فريقا صغيرا، كما يمكن أن يتحول founder mode إلى ذريعة للسيطرة إذا أسيء استخدامه. الدرس العملي هو عدم نسخ عادات المدير المحترف بشكل أعمى. الشركة التي تتوسع تحتاج إلى تفويض حقيقي، وإلى اتصال مباشر للمؤسس بالأماكن التي تتشكل فيها الجودة والعميل والثقافة.",
      ],
      takeaways: [
        "حدد أين يجب أن يبقى المؤسس قريبا وأين يجب أن يكون التفويض حقيقيا.",
        "لا تعتبر كل اهتمام بالتفاصيل إدارة تفصيلية؛ اسأل هل يحسن الجودة والتعلم أم لا.",
        "استخدم التواصل مع مستويات مختلفة بوضوح ومن دون فوضى.",
        "قيّم المديرين بصدق الإشارات وجودة القرار، لا بمهارة رفع التقارير فقط.",
        "صمم نموذج العمل حسب مرحلة الشركة وجودة الفريق وحقيقة المنتج.",
      ],
    },
  },
  "Relentlessly Resourceful": {
    fa: {
      paragraphs: [
        "Paul Graham در این مقاله تلاش می‌کند کیفیتی را نام‌گذاری کند که در بنیان‌گذارهای خوب بارها دیده است. او به جای فهرست بلندبالایی از ویژگی‌ها، به دو کلمه می‌رسد: relentlessly resourceful. ترجمه تحت‌اللفظی‌اش شاید چیزی شبیه «بی‌وقفه چاره‌جو» باشد، اما منظور فقط پشتکار یا فقط باهوش بودن نیست؛ ترکیبی است از حرکت نکردن به حالت قربانی، دیدن مانع، و پیدا کردن راه بعدی.",
        "نقطه مقابل این کیفیت، در نگاه Graham، آدم یا تیمی است که منفعل می‌ماند. چنین تیمی شاید باهوش باشد، شاید ایده خوبی داشته باشد، اما وقتی دنیا طبق نقشه‌اش پیش نمی‌رود، بیشتر تماشا می‌کند تا عمل. در استارتاپ، این حالت خطرناک است، چون تقریباً هیچ چیز از ابتدا طبق برنامه پیش نمی‌رود: مشتری دیر جواب می‌دهد، کانال فروش کار نمی‌کند، محصول بد فهمیده می‌شود، شریک احتمالی عقب می‌کشد و منابع همیشه کمتر از چیزی است که دوست داری.",
        "او تأکید می‌کند که «relentless» به‌تنهایی کافی نیست. صرفاً فشار آوردن، جلو رفتن و خسته نشدن در مسئله‌های پیچیده جواب نمی‌دهد، چون مانع‌ها همیشه از یک جنس نیستند. گاهی باید بیشتر تلاش کنی، گاهی مسیر را عوض کنی، گاهی راه کوچک‌تری پیدا کنی، گاهی با آدم تازه‌ای حرف بزنی و گاهی قبول کنی که مسئله را اشتباه فهمیده‌ای. بنیان‌گذار خوب فقط محکم نیست؛ منعطف هم هست.",
        "از طرف دیگر، «resourceful» بدون استمرار هم کافی نیست. آدم‌های خلاق زیادند، اما اگر بعد از دو مانع اول انرژی‌شان بریزد، خلاقیت به شرکت تبدیل نمی‌شود. در ساخت شرکت، چاره‌جویی باید عادت روزانه باشد: هر بار که یک در بسته می‌شود، سؤال بعدی این نیست که چرا نشد؛ این است که حالا از کدام مسیر می‌شود به همان یادگیری، مشتری یا نتیجه نزدیک شد.",
        "ارزش مقاله در همین ترکیب است. Graham نمی‌گوید بنیان‌گذار باید همیشه جواب را بداند. اتفاقاً می‌گوید در حوزه‌های جالب، مانع‌ها تازه‌اند و از اول معلوم نیست با سنگ طرفی یا با چیزی نرم‌تر. بنابراین نسخه درست این نیست که فقط با سر بروی داخل دیوار؛ باید آزمایش کنی، دور بزنی، از منابع اطرافت استفاده کنی، از آدم‌ها کمک بگیری و در عین حال ریتم حرکت را از دست ندهی.",
        "این نگاه برای انتخاب هم‌بنیان‌گذار و تیم اولیه هم مهم است. رزومه، هوش خام، اعتمادبه‌نفس یا حتی تجربه قبلی کافی نیستند. باید دید فرد وقتی جواب آماده وجود ندارد چه می‌کند. آیا منتظر دستور می‌ماند؟ آیا با اولین مانع روایت شکست می‌سازد؟ یا مسئله را خرد می‌کند، چند راه را امتحان می‌کند، بازخورد می‌گیرد و دوباره جلو می‌رود؟ این رفتار در روزهای عادی شاید کم‌صدا باشد، اما در بحران تفاوت تیم‌ها را آشکار می‌کند.",
        "برای کار روزمره، مقاله یک معیار ساده می‌دهد: آیا امروز نسبت به دیروز راه‌های بیشتری امتحان کرده‌ایم، یا فقط درباره سختی شرایط حرف زده‌ایم؟ بنیان‌گذار بی‌وقفه چاره‌جو قرار نیست همه چیز را کنترل کند؛ قرار است در برابر بی‌نظمی دنیا منفعل نشود. او مسئله را کوچک می‌کند، مسیرهای تازه می‌سازد و از محدودیت‌ها بهانه نمی‌سازد؛ از آن‌ها ورودی طراحی می‌سازد.",
      ],
      takeaways: [
        "برای هر مانع، حداقل سه مسیر جایگزین بنویس: تلاش بیشتر، مسیر متفاوت، یا تعریف کوچک‌تر مسئله.",
        "در انتخاب هم‌بنیان‌گذار، رفتار فرد در ابهام و مانع را جدی‌تر از حرف‌هایش ارزیابی کن.",
        "جلسه‌های مرور کار را از گزارش مشکل به طراحی قدم بعدی تبدیل کن.",
        "وقتی منبعی نداری، اول فهرست منابع پنهان را بساز: رابطه‌ها، دانش، توزیع، زمان، اعتماد و تجربه کاربر.",
        "پشتکار را با انعطاف همراه کن؛ فشار بی‌جهت روی مسیر غلط، چاره‌جویی نیست.",
      ],
    },
    en: {
      paragraphs: [
        "Paul Graham tries to name the quality he keeps seeing in strong founders and lands on two words: relentlessly resourceful. The phrase is useful because it combines two traits that are often separated. A founder needs persistence, but persistence alone is not enough. A founder also needs the ability to invent paths when the obvious path breaks.",
        "The opposite is passivity. A passive team can be smart, talented, and even well-funded, but when reality refuses to follow the plan, it waits for conditions to improve. Startups punish that posture. Customers ignore you, distribution fails, partners disappear, and the product is misunderstood. The question is not whether obstacles will arrive, but whether the team keeps making moves.",
        "Relentlessness without resourcefulness can become brute force. Resourcefulness without relentlessness can remain clever talk. The useful founder has both: enough drive to keep going and enough flexibility to change tactics. In hard domains, the founder often does not know whether the obstacle is foam or granite until they test it. So the work is to try, learn, route around, ask for help, and keep moving.",
        "This idea is also a practical filter for cofounders and early hires. Credentials matter less than behavior under uncertainty. Does the person wait for instructions, narrate why things are impossible, or break the problem into smaller tests and look for leverage? The answer may not show up in a resume, but it becomes visible quickly in real work.",
      ],
      takeaways: [
        "For every obstacle, write three possible moves: push, reroute, or reduce the problem.",
        "Evaluate cofounders by how they behave when no answer is ready.",
        "Turn status meetings from problem reporting into next-step design.",
        "List hidden resources before declaring that resources are missing.",
        "Pair persistence with flexibility; pushing the wrong path harder is not resourcefulness.",
      ],
    },
    ar: {
      paragraphs: [
        "يحاول Paul Graham في هذا المقال تسمية الصفة التي يراها مرارا في المؤسسين الأقوياء، ويصل إلى عبارتين: الإصرار مع الحيلة العملية. قيمة العبارة أنها تجمع صفتين غالبا ما نفصل بينهما. يحتاج المؤسس إلى المثابرة، لكن المثابرة وحدها لا تكفي؛ يحتاج أيضا إلى القدرة على اختراع طريق عندما ينكسر الطريق الواضح.",
        "العكس هو السلبية. قد يكون الفريق السلبي ذكيا وموهوبا وحتى ممولا جيدا، لكنه عندما لا يتبع الواقع الخطة ينتظر تحسن الظروف. الشركات الناشئة تعاقب هذا الموقف. العملاء لا يردون، قناة التوزيع لا تعمل، الشركاء يختفون، والمنتج يساء فهمه. السؤال ليس هل ستظهر العوائق، بل هل سيواصل الفريق صنع الحركة.",
        "الإصرار بلا حيلة قد يتحول إلى قوة عمياء، والحيلة بلا إصرار قد تبقى كلاما ذكيا. المؤسس المفيد يملك الاثنين: دافعا كافيا للاستمرار ومرونة كافية لتغيير التكتيك. في المجالات الصعبة لا يعرف المؤسس منذ البداية هل العائق صلب أم قابل للاختراق، لذلك عليه أن يجرب ويتعلم ويدور حول المشكلة ويطلب المساعدة ويواصل الحركة.",
        "هذه الفكرة تصلح أيضا كمرشح عملي لاختيار الشريك المؤسس والفريق الأول. الشهادات والخبرة مهمة، لكنها أقل أهمية من السلوك تحت الغموض. هل ينتظر الشخص التعليمات؟ هل يشرح لماذا كل شيء مستحيل؟ أم يقسم المشكلة إلى اختبارات أصغر ويبحث عن نقطة قوة؟ الجواب لا يظهر دائما في السيرة الذاتية، لكنه يظهر بسرعة في العمل الحقيقي.",
      ],
      takeaways: [
        "لكل عائق، اكتب ثلاث حركات ممكنة: الدفع، تغيير الطريق، أو تصغير المشكلة.",
        "قيّم الشريك المؤسس من سلوكه عندما لا تكون الإجابة جاهزة.",
        "حوّل اجتماعات المتابعة من عرض المشكلات إلى تصميم الخطوة التالية.",
        "اكتب قائمة الموارد الخفية قبل أن تقول إن الموارد غير موجودة.",
        "اجمع المثابرة مع المرونة؛ الضغط أكثر على الطريق الخطأ ليس حيلة عملية.",
      ],
    },
  },
  "The 18 Mistakes That Kill Startups": {
    fa: {
      paragraphs: [
        "این مقاله از زاویه معکوس به ساخت شرکت نگاه می‌کند: به جای اینکه بگوید چه کارهایی حتماً موفقیت می‌آورد، نشان می‌دهد چه خطاهایی معمولاً تیم را از مسیر خارج می‌کند. ایده مرکزی ساده است: بیشتر شکست‌ها در نهایت به یک چیز برمی‌گردند؛ تیم چیزی نمی‌سازد که کاربران واقعاً بخواهند. بقیه خطاها، شکل‌های مختلف همین فاصله گرفتن از کاربر و واقعیت بازارند.",
        "بخش مهمی از این خطاها از انتخاب مسئله شروع می‌شود. وقتی تیم فقط از روی یک شرکت موفق کپی می‌کند، یا از ترس رقابت سراغ گوشه‌ای خیلی کوچک و بی‌اهمیت می‌رود، معمولاً مسئله‌ای جدی در دست ندارد. مسئله خوب باید آن‌قدر واقعی باشد که آدم‌ها برای حلش رفتارشان را تغییر دهند. اگر کاربر مشخص نیست، درد مشخص نیست، و شواهد بیرونی نداریم، ایده هنوز بیشتر شبیه حدس است تا پایه یک شرکت.",
        "Graham روی کاربر مشخص تأکید جدی دارد. ساختن برای «مردم»، «شرکت‌ها» یا «بازار» کافی نیست. باید بدانی دقیقاً چه کسی با این مشکل درگیر است، امروز چطور آن را حل می‌کند، چرا راه‌حل فعلی ناکافی است، و آیا می‌توانی چند نفر از همین آدم‌ها را قانع کنی محصول ناقص اولیه را امتحان کنند یا نه. اگر نتوانی با کاربر واقعی تماس بگیری، عملاً با ابزار کور حرکت می‌کنی.",
        "اشتباه بعدی به زمان لانچ برمی‌گردد. دیر لانچ کردن معمولاً خطرناک‌تر از زود لانچ کردن است، چون یادگیری را عقب می‌اندازد. اما زود لانچ کردن هم اگر بدون یک هسته مفید باشد، اعتماد کاربر اولیه را می‌سوزاند. راه عملی این است که کوچک‌ترین نسخه‌ای را بسازی که خودش به تنهایی فایده دارد و بعد بتواند رشد کند. این نسخه قرار نیست کامل باشد؛ قرار است تماس واقعی با کاربر بسازد.",
        "در مقاله، تیم اولیه هم یک عامل تعیین‌کننده است. تک‌بنیان‌گذار بودن، هم‌بنیان‌گذار نامناسب، اختلاف حل‌نشده، یا استخدام آدم‌هایی که نمی‌توانی کیفیت‌شان را بسنجی، فقط مسئله منابع انسانی نیست؛ روی سرعت یادگیری و کیفیت تصمیم اثر مستقیم دارد. در شروع، تیم کوچک باید بتواند سریع فکر کند، سریع بسازد، مستقیم با کاربر حرف بزند و وقتی فرضیه غلط شد، بدون فرسایش مسیر را اصلاح کند.",
        "پول هم در این نگاه ابزار زمان است، نه نشانه موفقیت. کم پول گرفتن ممکن است تیم را قبل از رسیدن به مرحله بعد زمین‌گیر کند؛ زیاد پول گرفتن هم می‌تواند سرعت را کم کند، فشار بیرونی بسازد و انعطاف تغییر مسیر را بگیرد. خرج زیاد، مخصوصاً استخدام زودهنگام و سنگین، هم هزینه را بالا می‌برد و هم تصمیم‌گیری را کند می‌کند. معیار درست این است که پول چقدر runway و یادگیری واقعی می‌خرد.",
        "ارزش عملی مقاله در این است که می‌شود آن را مثل چک‌لیست مرور هفتگی استفاده کرد. آیا کاربر مشخص داریم؟ آیا چیزی لانچ شده که از آن یاد بگیریم؟ آیا داریم برای حل مسئله واقعی می‌سازیم یا برای دفاع از ایده اولیه؟ آیا پول، تیم و سرمایه‌گذارها به یادگیری کمک می‌کنند یا آن را سنگین‌تر کرده‌اند؟ اگر این سؤال‌ها مرتب پرسیده شوند، مقاله از یک فهرست خطا به یک ابزار عملیاتی تبدیل می‌شود.",
      ],
      advice: [
        "قبل از ساخت بیشتر، کاربر هدف را با اسم و موقعیت دقیق تعریف کن؛ «شرکت‌ها» یا «مصرف‌کننده‌ها» تعریف کافی نیست.",
        "اگر ایده شبیه نسخه ضعیف‌تر یک شرکت موفق است، دوباره از مسئله شروع کن و نه از راه‌حل موجود.",
        "یک هسته کوچک اما مفید لانچ کن؛ چیزی که ناقص است ولی ارزش مستقل دارد.",
        "هر تصمیم استخدامی در شروع باید یا ساخت محصول را بهتر کند یا رسیدن به کاربر را سریع‌تر.",
        "runway را با مرحله بعد بسنج: نمونه اولیه، لانچ، رشد اولیه یا درآمد واقعی.",
        "سرمایه زیاد را با دقت بگیر؛ پولی که انعطاف را کم کند، همیشه مزیت نیست.",
        "اختلاف هم‌بنیان‌گذارها را زود و صریح حل کن؛ ابهام در رابطه مؤسس‌ها در بحران بزرگ‌تر می‌شود.",
        "از کارهای بیرون از کدنویسی فرار نکن؛ در شروع، فروش، مذاکره و گفت‌وگو با کاربر بخشی از محصول است.",
      ],
      takeaways: [
        "هر هفته بررسی کن آیا کار امروز تیم مستقیماً به ساختن چیزی که کاربر می‌خواهد نزدیک‌تر شده یا نه.",
        "برای هر ایده، کاربر مشخص، درد مشخص و شاهد رفتاری مشخص بنویس.",
        "لانچ را تا داشتن محصول کامل عقب نینداز؛ یک هسته مفید و قابل گسترش کافی است.",
        "استخدام و جذب سرمایه را با اثرشان روی سرعت یادگیری بسنج، نه با ظاهر رشد.",
        "وقتی داده کاربر با ایده اولیه نمی‌خواند، دفاع از ایده را با اصلاح مسیر اشتباه نگیر.",
      ],
    },
    en: {
      paragraphs: [
        "This essay looks at startup building from the reverse angle. Instead of promising a recipe for success, it lists the mistakes that usually move a team away from success. The central idea is that most startup failure eventually passes through one gate: the company fails to make something users truly want. The other mistakes are different ways of losing contact with users, learning too slowly, or making the organization heavier before the product deserves it.",
        "The first cluster is about the problem and the user. A derivative idea, a marginal niche, or a vague target customer usually means the team has not found a sharp enough problem. Building for generic users is especially dangerous. The team needs to know who has the pain, what they do today, why that current behavior persists, and whether real people will try an imperfect early product.",
        "The second cluster is about operating discipline. Launch too late and learning is delayed; launch too early without a useful core and early trust can be damaged. Hire poorly and the product slows down. Raise too little money and the company may not reach the next milestone; raise too much and the company may lose flexibility. The useful lesson is to treat every choice as a question of learning speed and closeness to users.",
        "Used well, the essay becomes a weekly diagnostic tool. Does the team know its user? Has something useful reached the market? Are hires and spending increasing learning, or only increasing weight? Are investors helping the company make better decisions, or pulling attention away from the product? These questions make the piece practical rather than merely cautionary.",
      ],
      advice: [
        "Define the target user precisely before building more product.",
        "If the idea is mainly a copy of another company, return to the underlying problem.",
        "Launch a small useful core instead of waiting for a complete product.",
        "Hire early only when the role improves product quality or user access.",
        "Measure runway against the next concrete milestone.",
        "Treat fundraising as a tool for learning time, not as validation by itself.",
      ],
      takeaways: [
        "Check every week whether the team is getting closer to something users want.",
        "Write down the specific user, pain, and behavioral evidence for each idea.",
        "Keep product, hiring, and fundraising decisions tied to learning speed.",
        "Do not confuse loyalty to the original idea with discipline.",
      ],
    },
    ar: {
      paragraphs: [
        "ينظر هذا المقال إلى بناء الشركة من الاتجاه المعاكس. لا يقدم وصفة للنجاح، بل يعدد الأخطاء التي تبعد الفريق عن النجاح. الفكرة المركزية هي أن معظم فشل الشركات الناشئة يمر من بوابة واحدة: عدم صنع شيء يريده المستخدمون فعلا. الأخطاء الأخرى هي صور مختلفة من الابتعاد عن المستخدم، أو التعلم ببطء، أو جعل الشركة أثقل قبل أن يستحق المنتج ذلك.",
        "المجموعة الأولى من الأخطاء تتعلق بالمشكلة والمستخدم. الفكرة المشتقة، أو السوق الهامشي، أو العميل غير المحدد تعني غالبا أن الفريق لم يمسك بمشكلة حادة بما يكفي. البناء لمستخدم عام خطر عملي. يجب أن يعرف الفريق من يشعر بالألم، كيف يحله الآن، لماذا بقي السلوك الحالي، وهل سيجرب أشخاص حقيقيون منتجا أوليا ناقصا.",
        "المجموعة الثانية تتعلق بالانضباط التشغيلي. الإطلاق المتأخر يؤخر التعلم، والإطلاق المبكر من دون نواة مفيدة قد يضر الثقة الأولى. التوظيف السيئ يبطئ المنتج. التمويل القليل قد لا يكفي للوصول إلى المرحلة التالية، والتمويل الكثير قد يقلل المرونة. الدرس العملي هو أن كل قرار يجب أن يقاس بسرعة التعلم وقربه من المستخدم.",
        "إذا استُخدم المقال جيدا، يصبح أداة تشخيص أسبوعية. هل يعرف الفريق مستخدمه؟ هل وصل شيء مفيد إلى السوق؟ هل يزيد التوظيف والإنفاق التعلم أم يزيدان الوزن فقط؟ هل يساعد المستثمرون على قرار أفضل أم يسحبون الانتباه من المنتج؟ بهذه الأسئلة يتحول النص من تحذير عام إلى أداة تشغيلية.",
      ],
      advice: [
        "عرّف المستخدم المستهدف بدقة قبل بناء مزيد من المنتج.",
        "إذا كانت الفكرة نسخة من شركة أخرى، ارجع إلى المشكلة الأصلية.",
        "أطلق نواة صغيرة مفيدة بدلا من انتظار منتج كامل.",
        "وظف مبكرا فقط عندما يزيد الدور جودة المنتج أو الوصول إلى المستخدم.",
        "قس runway بالمرحلة التالية الواضحة، لا بعدد الأشهر فقط.",
        "عامل التمويل كأداة لشراء وقت التعلم، لا كدليل نجاح بحد ذاته.",
      ],
      takeaways: [
        "افحص كل أسبوع هل يقترب الفريق من صنع شيء يريده المستخدمون.",
        "اكتب المستخدم المحدد والألم والدليل السلوكي لكل فكرة.",
        "اربط قرارات المنتج والتوظيف والتمويل بسرعة التعلم.",
        "لا تخلط بين الوفاء للفكرة الأولى والانضباط الحقيقي.",
      ],
    },
  },
  "10 Questions to Discuss with a Potential Co-founder": {
    fa: {
      paragraphs: [
        "پیدا کردن هم‌بنیان‌گذار خوب، بیشتر از پیدا کردن یک هم‌فکر هیجان‌انگیز، شبیه کم کردن ریسک یک رابطه کاری بلندمدت است. خیلی از شکست‌های زودهنگام از اختلاف در هدف، ریتم کار یا تصور هر نفر از نقش خودش شروع می‌شود. برای همین، پرسش‌نامه‌ای مثل این مقاله ارزش دارد: به جای حدس زدن، اختلاف‌های مهم را زود آشکار می‌کند.",
        "اول باید روشن شود هر نفر چرا می‌خواهد این کار را شروع کند. یکی دنبال پول است، یکی دنبال استقلال، یکی دنبال یادگیری و یکی دنبال ساختن چیزی ماندگار. هیچ‌کدام ذاتا غلط نیست، اما اگر انگیزه‌ها هم‌سو نباشند، بعدا در لحظه‌های سخت تبدیل به سوءتفاهم می‌شوند. یک تیم وقتی دوام می‌آورد که بداند هر نفر با چه قیمتی حاضر است ادامه دهد.",
        "بعد نوبت نقش‌هاست: چه کسی CEO می‌شود، کار هر نفر چیست، equity چطور تقسیم می‌شود، و تیم در کجا و با چه ریتمی کار می‌کند. این‌ها سوالات اداری ظاهری نیستند. اگر از اول روشن نشوند، اختلاف‌های کوچک در تصمیم‌گیری به سوءظن‌های بزرگ تبدیل می‌شوند. حتی یک توافق موقت بهتر از ابهام طولانی است، چون حداقل معلوم می‌کند چه چیزی باید بعدا دوباره بررسی شود.",
        "بخش مهم دیگر پول و تعهد تمام‌وقت است. خیلی از تیم‌ها تا وقتی یکی از بنیان‌گذارها هنوز شغل یا درس دیگری دارد، درباره commitment واقعی حرف نمی‌زنند. اما باید از قبل روشن باشد چه عددی، چه مشتری‌ای یا چه نشانه‌ای باعث می‌شود هر دو نفر تمام‌وقت شوند. اگر یکی از نفرات به salary نیاز دارد و دیگری نه، این تفاوت باید قبل از بحران دیده شود.",
        "سپس باید ببینی آیا این همکاری در عمل هم کار می‌کند یا نه. یک project کوچک مشترک، چند تماس مرجع و یک دوره کاری کوتاه کنار هم، از هر questionnaire دقیق‌تر است. اختلاف‌نظر در استرس، سبک feedback یا نحوه مواجهه با فشارهای شخصی، در جلسه اول معلوم نمی‌شود. اما همین‌ها در سال اول شرکت، از همه چیز مهم‌تر می‌شوند.",
        "جمع‌بندی عملی این است که co-founder matching نباید بر اساس حس خوب لحظه‌ای باشد. باید با سوال، آزمون و شفافیت جلو برود. اگر کسی حاضر نیست صادقانه به سوال‌های سخت جواب دهد، احتمالا هنوز برای شریک‌شدن آماده نیست. و اگر جواب‌ها روشن شد اما همکاری روزمره جواب نداد، بهتر است زودتر اصلاح مسیر شود تا بعد از ساختن یک ساختار شکننده.",
      ],
      advice: [
        "پیش از commit، هر دو نفر جواب‌ها را جداگانه بنویسند و بعد مقایسه کنند.",
        "نقش CEO، equity، محل کار و ریتم هفتگی را قبل از شروع تمام‌وقت مشخص کنید.",
        "برای full-time شدن، یک آستانه روشن تعریف کنید: سرمایه، مشتری یا زمان.",
        "یک trial project کوتاه طراحی کن که همکاری واقعی را نشان دهد.",
        "از reference check شفاف نترس؛ رضایت کوتاه‌مدت جایگزین داده واقعی نیست.",
        "اگر فشارهای شخصی یا سبک feedback ناسازگار است، آن را قبل از تعهد سنگین مطرح کن.",
      ],
      takeaways: [
        "این پرسش‌نامه یک تست زودهنگام برای هم‌راستایی است، نه یک کار اداری اضافی.",
        "انگیزه، نقش، equity، محل کار و زمان‌بندی باید قبل از تعهد روشن شوند.",
        "شرط full-time شدن را از قبل بنویس تا اختلاف در بحران آشکار نشود.",
        "trial project و reference call از جواب‌های خوش‌ساخت مهم‌ترند.",
        "حل اختلاف و روند feedback بخشی از طراحی شرکت است، نه موضوعی بعد از launch.",
      ],
    },
    en: {
      paragraphs: [
        "A co-founder relationship should be treated as an operating decision, not a vibe check. Early startups often fail for ordinary reasons: goals diverge, work rhythms conflict, and unspoken expectations turn into resentment under pressure.",
        "The YC questionnaire is useful because it forces the hard questions early: why each person wants the company, who owns what, where the team works, when everyone goes full-time, and what happens when decisions are hard. That is not bureaucracy. It is a way to make hidden assumptions visible before they become expensive.",
        "The practical test is work, not talk. A short trial project, reference calls, and repeated time together tell you more than polished answers. If the collaboration does not feel stable in small conditions, it will not improve when the company gets louder.",
        "What matters is not whether every answer is perfect on day one. What matters is whether the founders can surface disagreement early, make explicit tradeoffs, and keep revisiting the operating rules as the company changes.",
      ],
      advice: [
        "Answer the questions separately before comparing notes.",
        "Lock roles, CEO, equity, location, and work rhythm before committing full-time.",
        "Set a clear trigger for quitting other work, whether that is funding, a customer, or elapsed time.",
      ],
      takeaways: [
        "Alignment is about explicit tradeoffs, not chemistry alone.",
        "Money, location, and schedule are operating choices, not side topics.",
        "Use a trial project and reference calls to test the relationship in real conditions.",
        "If conflict handling is vague, treat that as a real risk signal.",
      ],
    },
    ar: {
      paragraphs: [
        "علاقة الشريك المؤسس ليست مجرد انطباع جيد، بل قرار تشغيلي طويل الأمد. كثير من تعثرات البدايات تأتي من اختلاف الأهداف أو إيقاع العمل أو التوقعات غير المعلنة.",
        "قيمة الاستبيان أنه يجبر الطرفين على طرح الأسئلة الصعبة مبكرا: لماذا نبدأ؟ من يقود ماذا؟ كيف نقسم الأسهم؟ أين نعمل؟ ومتى ننتقل إلى التفرغ الكامل؟ هذه ليست بيروقراطية؛ إنها طريقة لإظهار الافتراضات الخفية قبل أن تصبح مكلفة.",
        "الاختبار الحقيقي هو العمل المشترك نفسه. مشروع تجريبي قصير، ومراجعات مرجعية، ووقت كافٍ معا تكشف أكثر من الإجابات المصقولة. إذا لم يكن التعاون مستقرا في الظروف الصغيرة، فلن يصبح أفضل عندما تكبر الشركة.",
        "المهم ليس أن تكون كل الإجابات مثالية من اليوم الأول. المهم أن يستطيع المؤسسان كشف الخلاف مبكرا، واتخاذ مقايضات واضحة، ومراجعة قواعد العمل كلما تغيرت الشركة.",
      ],
      advice: [
        "أجب كل طرف عن الأسئلة وحده ثم قارنوا الإجابات.",
        "ثبّتوا الأدوار والأسهم وقرار CEO وإيقاع العمل قبل الالتزام الكامل.",
        "حددوا شرطا واضحا للتفرغ الكامل، سواء كان تمويلا أو عميلًا أو زمنا.",
      ],
      takeaways: [
        "التوافق هنا يعني مقايضات واضحة، لا مجرد كيمياء جيدة.",
        "المال والمكان والوقت قرارات تشغيلية مبكرة وليست تفاصيل جانبية.",
        "المشروع التجريبي والمراجع الفعلية أفضل من الإجابات المصقولة.",
        "إذا كانت طريقة حل الخلاف غير واضحة، فهذه إشارة خطر حقيقية.",
      ],
    },
  },
  "The Lighthouse Playbook": {
    fa: {
      paragraphs: [
        "در مرحله اول یک شرکت، مشکل اصلی خیلی وقت‌ها محصول نیست؛ نداشتن سیگنال است. بهترین مشتری، بهترین همکار و بهترین استخدام هنوز چند گزینه دیگر هم جلویشان دارند. اگر فقط ادعا داشته باشی، در این رقابت دیده نمی‌شوی.",
        "ایده این مقاله ساده است: در بازارِ پر از انتخاب، سیگنال را با بلندتر حرف زدن نمی‌سازی. باید به آدمی که خودش در یک شبکه معتبر است کمک کنی بهتر دیده شود، مفیدتر باشد و حرف دقیق‌تری بزند. وقتی او اعتبار بیشتری پیدا می‌کند، بخشی از آن اعتماد به سمت تو هم حرکت می‌کند.",
        "برای شروع باید روایت خودت را روشن کنی. مردم فقط به یک محصول نمی‌چسبند؛ به معنایی می‌چسبند که آن محصول برای آینده‌شان می‌سازد. اگر خودت ندانی چه آینده‌ای را نمایندگی می‌کنی، دیگران هم نمی‌توانند با اطمینان تو را به شبکه‌شان معرفی کنند.",
        "بعد باید آدم‌های مرجع را پیدا کنی. این‌ها همیشه چهره‌های پر سر و صدا نیستند؛ گاهی یک مهندس قوی، یک مشتری معتبر، یک اپراتور دقیق یا یک مشاور خوش‌فکر، برای شبکه هدف تو بسیار اثرگذارتر از یک نام مشهور است. معیار درست این است که آیا حرف او در آن جامعه وزن واقعی دارد یا نه.",
        "مرحله بعد این نیست که از آن‌ها بخواهی درباره تو تبلیغ کنند. باید چیزی بسازی که برای خودشان هم ارزش داشته باشد: یک صحنه بهتر برای دیده شدن، دسترسی مفیدتر به مخاطب، یا کمکی که اعتبار حرفه‌ای‌شان را جلو ببرد. اگر رابطه فقط به تایید صوری برسد، سیگنال ضعیف می‌شود؛ اگر کمک واقعی بدهی، اعتماد منتقل می‌شود.",
        "وقتی چند آدم معتبر دور تو جمع شوند و با هم حرف بزنند، اثر اصلی شروع می‌شود. جمع‌های کوچک، شام‌های محدود، نشست‌های تخصصی یا یک گفت‌وگوی واقعی بین هم‌سطح‌ها از هر کمپین پرهزینه‌ای ماندگارترند. در این فضاها اعتماد از یک نفر به نفر بعدی منتقل می‌شود و بعد از چند دور، مشتری بعدی و نیروی بعدی هم خودش تبدیل به سیگنال تازه می‌شود.",
      ],
      advice: [
        "یک جمله درباره آینده‌ای که شرکت باید نمایندگی کند، بنویس و آن را به زبان ساده امتحان کن.",
        "فهرستی از 10 نفر، مشتری یا همکار با اعتبار واقعی در شبکه هدف تهیه کن.",
        "برای هرکدام یک کمک عملی تعریف کن که قبل از هر درخواست به او برسانی.",
        "یک رویداد کوچک یا گروه محدود با گفت‌وگوی واقعی راه بینداز.",
        "هر نمونه موفق را به یک داستان قابل نقل تبدیل کن: مصاحبه، پست، رویداد یا معرفی.",
      ],
      takeaways: [
        "قبل از خرج‌کردن برای دسترسی، یک روایت روشن از آینده و جایگاه خودت بنویس.",
        "آدم‌های مرجعِ واقعی را در شبکه هدف پیدا کن، نه فقط نام‌های مشهور.",
        "به آن‌ها چیزی مفید بده قبل از اینکه چیزی از آن‌ها بخواهی.",
        "جمع‌های کوچک و واقعی بساز تا اعتماد بین افراد منتقل شود.",
        "هر موفقیت را به سیگنال بعدی تبدیل کن و چرخه را تکرار کن.",
      ],
    },
    en: {
      paragraphs: [
        "At the earliest stage, the hardest problem is often not product quality. It is credibility. The customers, hires, and partners you want most all have choices, and they rarely move because a startup talks louder than everyone else.",
        "The better move is to move trust through people who already carry it. Find aligned people who are already respected in the circles you care about, then make them more useful, more visible, and more effective. That is different from trying to rent attention or borrow applause.",
        "The work starts with a worldview. People do not only attach to products; they attach to the future a product seems to stand for. If you cannot explain that future clearly, nobody else can confidently explain you to their network.",
        "Once those credible people start talking to one another in small rooms, trust compounds. The room matters more than the announcement. Small gatherings, real conversations, and peer co-signing create a flywheel that a campaign usually cannot match. AI may lower the cost of building, but it does not lower the cost of trust.",
      ],
      advice: [
        "Write one sentence about the future your company should represent.",
        "Make a short list of credible people in the networks you want to reach.",
        "Give each one a useful offer before asking for an endorsement.",
        "Host a small room where they can meet, trade ideas, and reinforce one another.",
      ],
      takeaways: [
        "Write the future and mission you want people to recognize.",
        "Pick lighthouses with real credibility, not just familiar names.",
        "Give them something useful before you ask for anything.",
        "Create small rooms where trust can travel between peers.",
      ],
    },
    ar: {
      paragraphs: [
        "في بدايات الشركة، المشكلة ليست المنتج فقط بل الثقة. أفضل العملاء والموظفين والشركاء لديهم بدائل كثيرة، ولن يتحركوا لمجرد أن الشركة تتحدث بصوت أعلى.",
        "الطريقة الأقوى هي أن تنقل الثقة عبر أشخاص موثوقين أصلا. ابحث عن أشخاص منسجمين معك ولهم احترام حقيقي في الدوائر التي تهمك، ثم ساعدهم على أن يصبحوا أوضح وأكثر نفعا وأكثر حضورا. هذا مختلف تماما عن شراء الانتباه أو استعارة التصفيق.",
        "العمل يبدأ من رواية واضحة: ما المستقبل الذي تمثله الشركة؟ الناس لا يلتصقون بالمنتجات فقط، بل بالمعنى الذي تعد به. وإذا لم تستطع شرح هذا المعنى بوضوح، فلن يستطيع غيرك أن يشرحه بثقة لشبكته.",
        "عندما يلتقي هؤلاء الأشخاص في غرف صغيرة وحوارات حقيقية، تنتقل الثقة من شخص إلى آخر وتصبح الحركة مركبة. الذكاء الاصطناعي قد يجعل البناء أرخص، لكنه لا يجعل كسب الثقة أسهل.",
      ],
      advice: [
        "اكتب جملة واحدة عن المستقبل الذي تريد الشركة أن تمثله.",
        "حدّد قائمة قصيرة بأشخاص أو عملاء محترمين في الشبكات التي تستهدفها.",
        "قدّم لهم فائدة حقيقية قبل أن تطلب أي إعلان أو توصية.",
        "اصنع لقاءات صغيرة أو مجموعات محدودة يتحدث فيها هؤلاء مع بعضهم بصدق.",
      ],
      takeaways: [
        "اكتب روايتك المستقبلية بوضوح.",
        "اختر أشخاصا موثوقين فعلا في شبكتك المستهدفة.",
        "ابنِ غرفا صغيرة حتى تتراكم الثقة.",
        "حوّل كل نجاح إلى إشارة جديدة ثم كرر الدورة.",
      ],
    },
  },
  "The Hardest Lessons for Startups to Learn": {
    fa: {
      paragraphs: [
        "بخشی از سختی استارتاپ از این می‌آید که بسیاری از واکنش‌های طبیعی آدم در آن اشتباه کار می‌کند. در مدرسه، شرکت‌های بزرگ یا پروژه‌های عادی، معمولاً برنامه کامل‌تر، کنترل بیشتر و صبر بیشتر نشانه بلوغ است. اما در شروع یک شرکت، همین عادت‌ها می‌توانند تیم را از واقعیت بازار دور نگه دارند. درس اصلی این مقاله این است که بنیان‌گذار باید چند غریزه معمول را دوباره تربیت کند: زودتر با بازار تماس بگیرد، سریع‌تر یاد بگیرد و به جای حفظ تصویر ذهنی محصول، آن را در برابر کاربر واقعی قرار دهد.",
        "اولین درس عملی، لانچ زودهنگام است؛ نه به معنی انتشار محصول خراب، بلکه انتشار کوچک‌ترین نسخه پایداری که یک ارزش روشن دارد. محصولی که هنوز بیرون نرفته، تیم را در منطقه امن نگه می‌دارد: مسئله‌ها نظری‌اند، اولویت‌ها قابل تعویق‌اند و هر ایرادی می‌تواند بعداً حل شود. اما وقتی نسخه‌ای واقعی در دست کاربر قرار می‌گیرد، ابهام تبدیل به داده می‌شود. تیم می‌فهمد چه چیزی واقعاً مهم است، کدام فرضیه اشتباه بوده و کجا باید سخت‌تر کار کند.",
        "لانچ زودهنگام بدون ریتم بهبود، فقط یک نمایش ناقص است. بخش دوم ماجرا این است که تیم باید تقریباً پیوسته محصول را بهتر کند. ویژگی جدید در این نگاه یعنی یک واحد کوچک از بهتر کردن زندگی کاربر، نه اضافه کردن شلوغی به محصول. وقتی کاربران می‌بینند محصول هر چند روز یک‌بار به حرف‌ها و دردهایشان پاسخ می‌دهد، اعتماد شکل می‌گیرد. همین ریتم بهبود، هم موتور یادگیری است و هم نوعی بازاریابی آرام؛ چون نشان می‌دهد پشت محصول، تیمی بیدار و پاسخ‌گو ایستاده است.",
        "درس بعدی ساده به نظر می‌رسد اما در عمل سخت است: کاربر را خوشحال کن. استارتاپ قدرت تحمیل ندارد؛ نه برند تثبیت‌شده دارد، نه کانال توزیع تضمینی، نه حق طبیعی برای گرفتن توجه مردم. پس صفحه اول، تجربه اول و جمله اول باید خیلی سریع روشن کند این محصول چه کاری برای کاربر می‌کند. اگر تیم نتواند ارزش را ساده و قابل لمس نشان دهد، کاربر وقت نمی‌گذارد تا پیچیدگی‌های پشت محصول را کشف کند. وضوح، بخشی از خود محصول است.",
        "این مقاله همچنین می‌گوید تیم‌ها معمولاً از چیزهای اشتباه می‌ترسند. رقیب بزرگ، خبر بد، خراب شدن یک سرور یا به‌هم خوردن یک مذاکره می‌تواند ترسناک باشد، اما اغلب کشنده‌ترین خطرها نزدیک‌ترند: اختلاف حل‌نشده بین بنیان‌گذارها، اینرسی، و بی‌توجهی به کاربران. بازار بیشتر از هر جلسه داخلی تخیل دارد. اگر تیم به جای گوش دادن، روی برنامه اولیه تعصب داشته باشد، ممکن است با انرژی زیاد در مسیر غلط بدود.",
        "در نهایت، تعهد باید با انعطاف همراه باشد. استارتاپ با بنیان‌گذار نیمه‌متعهد جلو نمی‌رود، اما تعهد به معنی لجبازی روی مسیر غلط هم نیست. باید آن‌قدر جدی باشی که دیگران بفهمند این پروژه کار حاشیه‌ای نیست، و آن‌قدر منعطف باشی که وقتی کاربر یا بازار مسیر بهتری نشان می‌دهد، آن را ببینی. همین منطق درباره جذب سرمایه، خرید شرکت یا قرارداد بزرگ هم صادق است: تا وقتی چیزی قطعی نشده، شرکت را به امید آن متوقف نکن. کار اصلی همچنان ساختن، فروش، یادگیری و حرکت سریع است.",
      ],
      advice: [
        "یک نسخه کوچک اما پایدار را منتشر کن؛ محصول خراب اعتماد نمی‌سازد، ولی محصول مینیمال می‌تواند یادگیری بسازد.",
        "برای هر هفته یک ریتم بهبود قابل مشاهده تعریف کن، حتی اگر تغییر کوچک باشد.",
        "ارزش محصول را در یک یا دو جمله ساده امتحان کن و ببین کاربر واقعی آن را می‌فهمد یا نه.",
        "فهرست ترس‌های تیم را بازنویسی کن: کدام‌ها نمایشی‌اند و کدام‌ها واقعاً به کاربر، تمرکز یا رابطه بنیان‌گذارها ضربه می‌زنند؟",
        "هیچ مذاکره سرمایه‌گذاری، فروش یا همکاری را تا امضای واقعی مبنای توقف کار قرار نده.",
        "تعهد را با انعطاف جفت کن؛ مسیر را عوض کن، اما حرکت را قطع نکن.",
      ],
      takeaways: [
        "لانچ زودهنگام، حدس‌های داخلی را به داده واقعی تبدیل می‌کند.",
        "بهبود مداوم باید روی بهتر شدن زندگی کاربر متمرکز باشد، نه زیاد شدن پیچیدگی محصول.",
        "خوشحال کردن کاربر برای استارتاپ انتخاب زیبایی‌شناختی نیست؛ شرط بقاست.",
        "خطرهای اصلی معمولاً در بی‌توجهی به کاربر، اینرسی و اختلاف داخلی پنهان می‌شوند.",
        "خوش‌بینی بنیان‌گذار باید با مدیریت ریسک بیرونی و ادامه حرکت روزانه محافظت شود.",
      ],
    },
    en: {
      paragraphs: [
        "Many startup lessons are hard because they run against habits that work elsewhere. In school or larger companies, more planning, more polish, and more control often look responsible. In an early startup, those same instincts can keep the team away from market reality for too long. The practical discipline is to expose the product to users sooner and let reality reshape the plan.",
        "Launching early does not mean shipping broken work. It means shipping the smallest stable version that creates a clear value moment. Before launch, problems stay abstract and easy to postpone. After launch, the team receives pressure, feedback, and evidence. That pressure is useful because it forces the company to learn what users actually care about.",
        "An early launch only works if improvement follows quickly. A feature should be treated as a small unit of making the user's life better, not as product clutter. When users see steady improvement in response to real friction, trust grows. This rhythm is also a quiet form of distribution: users notice when a product is alive and listening.",
        "The essay also separates visible fears from lethal ones. Large competitors, bad news, server problems, or uncertain deals can feel urgent, but the deeper threats are often internal disputes, inertia, and ignoring users. Commitment matters, but it has to be flexible commitment. Keep moving, keep learning, and do not lean the company against a funding round, acquisition, or big customer until it is real.",
      ],
      advice: [
        "Ship a small stable version before the product becomes a private theory.",
        "Set a weekly improvement rhythm tied to user friction.",
        "Test whether a new visitor can understand the product in one or two plain sentences.",
        "Keep fundraising, partnership, and acquisition conversations from freezing the operating cadence.",
      ],
      takeaways: [
        "Early launch turns internal guesses into market evidence.",
        "Continuous improvement is product work and distribution work at the same time.",
        "The most dangerous risks are often user neglect, inertia, and founder conflict.",
        "Strong founders combine commitment with tactical flexibility.",
      ],
    },
    ar: {
      paragraphs: [
        "كثير من دروس الشركات الناشئة صعبة لأنها تخالف عادات تنجح في أماكن أخرى. في الدراسة أو الشركات الكبيرة، يبدو التخطيط الأطول والكمال والسيطرة الأعلى علامات نضج. أما في البداية، فقد تبعد هذه العادات الفريق عن واقع السوق. الانضباط العملي هو أن يواجه المنتج المستخدمين مبكرا، وأن تسمح الأدلة بإعادة تشكيل الخطة.",
        "الإطلاق المبكر لا يعني نشر عمل معطوب. معناه إطلاق أصغر نسخة مستقرة تخلق لحظة قيمة واضحة. قبل الإطلاق تبقى المشكلات نظرية ويسهل تأجيلها. بعد الإطلاق يحصل الفريق على ضغط وردود فعل ودليل. هذا الضغط مفيد لأنه يعلّم الشركة ما الذي يهم المستخدم فعلا.",
        "الإطلاق المبكر لا يكفي إذا لم يتبعه تحسن سريع. الميزة الجديدة يجب أن تكون وحدة صغيرة من تحسين حياة المستخدم، لا زيادة في فوضى المنتج. عندما يرى المستخدمون أن المنتج يتحسن باستمرار استجابة للاحتكاك الحقيقي، تنمو الثقة. هذا الإيقاع نفسه يصبح شكلا هادئا من التوزيع، لأن الناس يلاحظون المنتج الحي الذي يستمع.",
        "يميز المقال أيضا بين المخاوف الظاهرة والمخاطر القاتلة. المنافس الكبير أو الخبر السيئ أو تعطل الخادم أو الصفقة غير المؤكدة قد تبدو عاجلة، لكن الأخطر غالبا هو خلاف المؤسسين، والجمود، وتجاهل المستخدمين. الالتزام مهم، لكنه يجب أن يكون التزاما مرنا: استمر في الحركة والتعلم، ولا تسند الشركة إلى تمويل أو استحواذ أو عميل كبير قبل أن يصبح ذلك واقعيا.",
      ],
      advice: [
        "أطلق نسخة صغيرة ومستقرة قبل أن يتحول المنتج إلى نظرية داخلية.",
        "ضع إيقاع تحسين أسبوعي مرتبطا باحتكاك المستخدمين.",
        "اختبر هل يستطيع زائر جديد فهم المنتج في جملة أو جملتين واضحتين.",
        "لا تسمح لمحادثات التمويل أو الشراكات أو الاستحواذ بتجميد إيقاع العمل.",
      ],
      takeaways: [
        "الإطلاق المبكر يحول الافتراضات الداخلية إلى دليل من السوق.",
        "التحسين المستمر عمل منتج وعمل توزيع في الوقت نفسه.",
        "أخطر المخاطر غالبا هي تجاهل المستخدم، والجمود، وخلاف المؤسسين.",
        "المؤسس القوي يجمع الالتزام بالمرونة التكتيكية.",
      ],
    },
  },
  "Before the Startup": {
    fa: {
      paragraphs: [
        "این مقاله درباره لحظه‌ای است که هنوز شرکت شروع نشده، اما آدم کم‌کم خودش را در نقش بنیان‌گذار تصور می‌کند. نکته مهم این است که استارتاپ برخلاف بسیاری از مسیرهای آشنا عمل می‌کند؛ عادت‌هایی که در مدرسه، سازمان بزرگ یا پروژه‌های معمول نشانه موفقیت‌اند، در شروع شرکت ممکن است باعث خطای جدی شوند. آمادگی واقعی یعنی قبل از ساختن شرکت، بفهمی کدام غریزه‌ها را باید دوباره تنظیم کنی.",
        "اولین تنظیم، مربوط به آدم‌هاست. قبل از اینکه کسی را به عنوان هم‌بنیان‌گذار، کارمند، سرمایه‌گذار یا شریک وارد مسیر کنی، فقط رزومه و ظاهر حرفه‌ای را نبین. اگر نشانه‌ای از بی‌اعتمادی، ناراستی یا ناسازگاری جدی می‌بینی، آن را با هیجان شروع کار نپوشان. شرکت کوچک فشار را بزرگ می‌کند؛ رابطه‌ای که در روز آرام کمی مبهم است، در روز بحران می‌تواند کل شرکت را از کار بیندازد.",
        "دومین نکته این است که دانستن ادبیات استارتاپ، جای فهمیدن کاربر را نمی‌گیرد. بلد بودن اصطلاحات سرمایه‌گذاری، ساختار سهام یا مدل‌های pitch مفید است، اما اگر تیم هنوز مسئله واقعی و رفتار کاربر را نمی‌فهمد، این دانش بیشتر شبیه لباس است تا توان عملی. خطر بزرگ این است که تیم نقش استارتاپ را بازی کند: جلسه، اسلاید، جذب پول، دفتر و استخدام؛ اما هنوز محصولی نساخته باشد که کسی واقعاً بخواهد.",
        "برای همین، قبل از شروع باید از خودت بپرسی دنبال حل مسئله‌ای واقعی هستی یا دنبال برنده شدن در یک بازی اجتماعی تازه. در استارتاپ، کاربر رئیس قابل فریب نیست؛ یا محصول دردش را کم می‌کند یا نمی‌کند. سرمایه‌گذار شاید مدتی با روایت خوب همراه شود، اما بازار در نهایت با رفتار واقعی جواب می‌دهد. اگر کشش کاربر، یادگیری معتبر و پیشرفت محصول وجود ندارد، ظاهر حرفه‌ای فقط زمان بیشتری را هدر می‌دهد.",
        "مقاله همچنین درباره هزینه زمانی و روانی مسیر هشدار می‌دهد. شروع شرکت یک فعالیت جانبی شیک نیست؛ اگر جدی شود، سال‌ها زندگی را می‌بلعد و مسئله‌های تازه را جایگزین مسئله‌های قبلی می‌کند. این حرف برای ترساندن نیست، برای انتخاب زمان درست است. گاهی قبل از شروع، بهتر است آدم در پروژه‌های سخت، یادگیری عمیق، سفر، کار کنار آدم‌های قوی یا لمس بازارهای تازه وقت بگذارد؛ چون همین تجربه‌ها بعداً مواد خام ایده و قضاوت می‌شوند.",
        "مسیر بهتر برای آماده شدن، ساختن ذهنی است که ایده‌های خوب در آن شکل می‌گیرند. یعنی چیزهای مهم یاد بگیری، روی مسئله‌هایی کار کنی که واقعاً کنجکاوت می‌کنند، و این کار را با آدم‌هایی انجام دهی که دوستشان داری و به قضاوتشان احترام می‌گذاری. ایده و هم‌بنیان‌گذار اغلب از همین محیط بیرون می‌آیند، نه از جلسه‌ای که فقط برای ایده‌پردازی گذاشته شده است. وقتی در لبه یک تغییر واقعی زندگی می‌کنی، کمبودهایی را می‌بینی که برای دیگران هنوز واضح نیست.",
      ],
      advice: [
        "قبل از شروع، بنویس دقیقاً کدام مسئله کاربر را دیده‌ای و شاهد رفتاری آن چیست.",
        "برای هم‌بنیان‌گذار یا شریک کلیدی، فقط مهارت را نسنج؛ سابقه اعتماد، ریتم کار و واکنش در اختلاف را هم امتحان کن.",
        "دانش حقوقی و جذب سرمایه را در زمان نیاز یاد بگیر، اما هفته‌های اول را صرف فهمیدن کاربر و مسئله کن.",
        "از خودت بپرس کدام بخش کار فقط ظاهر استارتاپ است و کدام بخش واقعاً محصول را بهتر یا کاربر را نزدیک‌تر می‌کند.",
        "اگر هنوز زمان شروع نیست، پروژه‌های سخت و واقعی بساز؛ پروژه‌هایی که مهارت، قضاوت و رابطه کاری تولید کنند.",
        "به جای جلسه ایده‌پردازی انتزاعی، خودت را در معرض بازار، تکنولوژی یا رفتاری قرار بده که آینده را زودتر نشان می‌دهد.",
      ],
      takeaways: [
        "آمادگی بنیان‌گذار با نقش بازی کردن ساخته نمی‌شود؛ با تماس واقعی با مسئله ساخته می‌شود.",
        "اعتماد به آدم‌های کلیدی یک دارایی عملیاتی است، نه موضوعی حاشیه‌ای.",
        "فهم کاربر از دانستن تشریفات استارتاپ مهم‌تر است.",
        "ظاهر حرفه‌ای بدون کشش کاربر فقط تأخیر را مرتب‌تر می‌کند.",
        "شروع شرکت زمان‌بندی می‌خواهد؛ بعضی تجربه‌های قبل از شروع، شانس قضاوت درست را بالا می‌برند.",
        "ایده‌های بهتر از کنجکاوی عمیق، پروژه‌های واقعی و همکاری با آدم‌های قابل احترام بیرون می‌آیند.",
      ],
    },
    en: {
      paragraphs: [
        "This essay is useful because it looks at the period before a company exists, when someone is beginning to imagine becoming a founder. The practical warning is that startup work behaves differently from many familiar systems. Habits that help in school or larger organizations can mislead an early founder, especially the habit of trying to look successful before anything real is working.",
        "The first discipline is judgment about people. Before choosing a cofounder, employee, investor, or partner, do not let impressive credentials override real reservations. A small company amplifies trust problems. A relationship that feels slightly wrong in a calm moment can become a serious operating risk when pressure rises.",
        "The second discipline is to become expert in the user and the problem, not merely fluent in startup language. Fundraising mechanics, legal structures, and pitch craft can be learned when needed. They are dangerous when they become substitutes for the core work: learning what users struggle with and building something they pull toward.",
        "The third discipline is timing. A startup is not a polished side activity; if it works, it can absorb years of attention. Preparation can therefore mean doing hard real projects, learning powerful domains, and working with people you respect before committing to a company. Better ideas and better cofounder relationships often emerge from that kind of work.",
      ],
      advice: [
        "Write down the user problem and the behavior that proves it is real.",
        "Test cofounder trust through real work before formal commitment.",
        "Learn startup mechanics when they become necessary, but do not let them replace user understanding.",
        "Separate activities that only look like a startup from activities that create learning, product pull, or trust.",
      ],
      takeaways: [
        "Founder preparation starts with real exposure to users and problems.",
        "Trust in key people is an operating requirement.",
        "Startup theater can hide the absence of product pull.",
        "Hard side projects and deep learning can be better preparation than premature incorporation.",
      ],
    },
    ar: {
      paragraphs: [
        "قيمة هذا المقال أنه ينظر إلى الفترة التي تسبق وجود الشركة، حين يبدأ الشخص في تخيل نفسه مؤسسا. التحذير العملي هو أن العمل الناشئ لا يشبه كثيرا من الأنظمة المألوفة. عادات تنجح في الدراسة أو المؤسسات الكبيرة قد تضلل المؤسس المبكر، خصوصا عادة الظهور بمظهر النجاح قبل أن يعمل شيء حقيقي.",
        "الانضباط الأول يتعلق بالحكم على الأشخاص. قبل اختيار شريك مؤسس أو موظف أو مستثمر أو شريك، لا تجعل السيرة اللامعة تغطي تحفظات حقيقية. الشركة الصغيرة تضخم مشكلات الثقة. علاقة تبدو مقلقة قليلا في وقت هادئ قد تصبح خطرا تشغيليا كبيرا تحت الضغط.",
        "الانضباط الثاني هو أن تصبح خبيرا بالمستخدم والمشكلة، لا مجرد شخص يتقن لغة الشركات الناشئة. تفاصيل التمويل والبنية القانونية والعرض يمكن تعلمها عند الحاجة. تصبح خطرة عندما تحل محل العمل الأساسي: فهم ما يعانيه المستخدمون وبناء شيء يجذبهم فعلا.",
        "الانضباط الثالث هو التوقيت. الشركة الناشئة ليست نشاطا جانبيا مصقولا؛ إذا نجحت فقد تستهلك سنوات من الانتباه. لذلك قد تعني الاستعدادات تنفيذ مشاريع حقيقية صعبة، وتعلم مجالات قوية، والعمل مع أشخاص تحترمهم قبل الالتزام بشركة. الأفكار الأفضل وعلاقات الشركاء الأفضل غالبا تخرج من هذا النوع من العمل.",
      ],
      advice: [
        "اكتب مشكلة المستخدم والسلوك الذي يثبت أنها حقيقية.",
        "اختبر الثقة مع الشريك المؤسس عبر عمل حقيقي قبل الالتزام الرسمي.",
        "تعلم آليات الشركات الناشئة عند الحاجة، لكن لا تجعلها بديلا عن فهم المستخدم.",
        "افصل بين ما يمنح مظهرا ناشئا فقط وما يصنع تعلما أو جذبا للمنتج أو ثقة.",
      ],
      takeaways: [
        "استعداد المؤسس يبدأ من احتكاك حقيقي بالمستخدمين والمشكلات.",
        "الثقة في الأشخاص الأساسيين شرط تشغيلي.",
        "مسرح الشركات الناشئة قد يخفي غياب جذب المنتج.",
        "المشاريع الجانبية الصعبة والتعلم العميق قد يكونان أفضل من تأسيس مبكر بلا دليل.",
      ],
    },
  },
  "What Startups Are Really Like": {
    fa: {
      paragraphs: [
        "این مقاله ارزشش را از نزدیک بودن به تجربه واقعی بنیان‌گذارها می‌گیرد. تصویر بیرونی استارتاپ معمولاً روی ایده، محصول، سرمایه و رشد می‌ماند، اما بعد از شروع معلوم می‌شود که شرکت بیشتر از مجموعه‌ای از تصمیم‌های فنی یا مالی است. رابطه هم‌بنیان‌گذارها، توان تحمل فشار، ریتم یادگیری، کیفیت تصمیم‌های کوچک و نحوه برخورد با بدشانسی، هر روز روی سرنوشت شرکت اثر می‌گذارد.",
        "اولین واقعیت جدی، انتخاب و نگهداری رابطه هم‌بنیان‌گذار است. مهارت مهم است، اما فشار استارتاپ شخصیت، تعهد و اعتماد را زودتر از هر مصاحبه‌ای آشکار می‌کند. دو نفر ممکن است در پروژه‌های معمول خوب کنار هم کار کنند، اما وقتی پول کم است، مشتری ناراضی است، سرمایه‌گذار جواب نمی‌دهد و تیم خسته شده، کیفیت رابطه شکل واقعی خودش را نشان می‌دهد. بنابراین انتخاب شریک فقط تصمیم منابع انسانی نیست؛ بخشی از معماری ریسک شرکت است.",
        "واقعیت دوم این است که استارتاپ زندگی را اشغال می‌کند. نه به این معنا که بنیان‌گذار باید بی‌وقفه فرسوده شود، بلکه به این معنا که مسئله شرکت از ذهن جدا نمی‌شود. سرعت اتفاق‌ها، ابهام تصمیم‌ها و وابستگی مستقیم نتیجه به کار تیم، زمان را فشرده‌تر می‌کند. اگر کسی با تصور شغل معمولی وارد مسیر شود، خیلی زود از شدت درگیری ذهنی غافلگیر می‌شود.",
        "نوسان احساسی هم بخشی از سیستم است، نه یک استثنای شخصی. در یک روز ممکن است یک گفت‌وگوی خوب با مشتری همه‌چیز را ممکن نشان دهد و چند ساعت بعد یک deal لغوشده یا bug جدی تصویر را برعکس کند. تیم بالغ قرار نیست این نوسان را انکار کند؛ باید برایش ریتم بسازد: تصمیم‌های مهم را فقط در اوج یا کف احساسی نگیرد، گزارش واقعیت را از حال روحی جدا کند و انرژی بنیان‌گذارها را مثل یک منبع محدود مدیریت کند.",
        "یکی از درس‌های عملی مقاله این است که مسیر معمولاً طولانی‌تر و خرده‌کاری‌تر از چیزی است که در ذهن اولیه می‌آید. موفقیت کمتر از یک حرکت درخشان و بیشتر از صدها اصلاح کوچک ساخته می‌شود: لانچ ساده‌تر، گفت‌وگوی بیشتر با کاربر، رفع اصطکاک‌های بی‌نام، پیگیری فروش، تحمل کندی سازمان‌های بزرگ و تغییر فرضیه وقتی شواهد عوض می‌شود. بنیان‌گذار خوب فقط مقاوم نیست؛ مقاومتش را با انعطاف ترکیب می‌کند تا در مسیر اشتباه قهرمانانه نماند.",
        "جذب کاربر و بستن deal نیز سخت‌تر از ظاهر pitch deck است. محصول خوب به‌تنهایی همیشه توزیع نمی‌سازد، و مذاکره با شرکت‌ها یا سرمایه‌گذارها اغلب زیر کنترل مستقیم تیم نیست. خوش‌بینی باید روی کیفیت محصول، سرعت یادگیری و توان ادامه حرکت متمرکز بماند؛ اما درباره پول بیرونی، قراردادهای بزرگ و توجه بازار باید محافظه‌کارتر بود. اگر revenue کوچک یا جامعه‌ای جدی بتواند زمان بخرد، شرکت از تصمیم‌های هیجانی دورتر می‌شود.",
        "در نهایت، متن یادآوری می‌کند که استارتاپ فقط تنهایی بنیان‌گذار نیست. جامعه درست، همتایان جدی، آدم‌های باتجربه و دسترسی به بازخورد واقعی می‌توانند فشار مسیر را قابل‌تحمل‌تر و تصمیم‌ها را دقیق‌تر کنند. این جامعه جای کار سخت را نمی‌گیرد، اما کمک می‌کند بنیان‌گذار بفهمد کدام سختی طبیعی است، کدام هشدار جدی است و کجا باید از تجربه دیگران برای کوتاه کردن مسیر یادگیری استفاده کند.",
      ],
      advice: [
        "قبل از formal کردن همکاری، با هم‌بنیان‌گذار احتمالی یک پروژه واقعی و فشرده انجام بده و واکنش در فشار را ببین.",
        "برای نوسان احساسی شرکت یک ریتم تصمیم‌گیری بساز؛ تصمیم‌های بزرگ را فقط از روی هیجان یا ترس نگیر.",
        "اولین نسخه را کوچک اما کامل منتشر کن تا گفت‌وگو با کاربر شروع شود.",
        "فرضیه محصول را نقشه قطعی ندان؛ بعد از تماس با کاربر، تغییر مسئله یا زاویه راه‌حل را مجاز کن.",
        "برای جذب کاربر، فقط روی بهتر شدن محصول حساب نکن؛ کانال، هزینه جذب و مانع تغییر رفتار را جداگانه بسنج.",
        "در برنامه مالی، قراردادها و سرمایه بیرونی را قطعی فرض نکن؛ runway را با سناریوی محافظه‌کارانه مدیریت کن.",
      ],
      takeaways: [
        "شخصیت و تعهد هم‌بنیان‌گذار زیر فشار واقعی مهم‌تر از رزومه تنهاست.",
        "استارتاپ از نظر ذهنی تمام‌وقت است، حتی وقتی تقویم رسمی چنین چیزی نشان نمی‌دهد.",
        "نوسان احساسی باید مدیریت شود، نه اینکه معیار حقیقت شرکت باشد.",
        "موفقیت بیشتر از اصلاح‌های پیوسته ساخته می‌شود تا یک feature یا deal نجات‌بخش.",
        "جذب کاربر و بستن قرارداد به سیستم توزیع، اعتماد و زمان وابسته است.",
        "جامعه و همتایان خوب می‌توانند کیفیت قضاوت و دوام تیم را بالا ببرند.",
      ],
    },
    en: {
      paragraphs: [
        "This essay is useful because it removes some of the glamour from startup work without making the work smaller. A company is not only an idea, a product, or a financing path. After the start, founders discover that cofounder trust, emotional endurance, small decisions, user contact, and luck all become operating variables.",
        "The first operating lesson is to treat the cofounder relationship as core infrastructure. Skill matters, but pressure tests character and commitment faster than a resume can. A relationship that works in ordinary projects may behave differently when money is short, users are confused, investors are slow, and the team is tired.",
        "The second lesson is that startups compress life and time. Progress, fear, excitement, and disappointment can rotate within the same day. A serious team has to separate mood from evidence, avoid making major decisions only at emotional highs or lows, and manage founder energy as a limited resource.",
        "The third lesson is that most progress is incremental. Launch something minimal, start the user conversation, keep changing the hypothesis when reality demands it, and do not wait for one feature, one deal, or one investor to rescue the company. Persistence matters, but only when it is paired with flexibility and a willingness to keep learning.",
      ],
      advice: [
        "Test a possible cofounder through real stressful work before formal commitment.",
        "Create a decision rhythm that keeps emotional swings from driving the company.",
        "Ship the smallest complete version that can start a real user conversation.",
        "Measure customer acquisition separately from product quality.",
        "Plan cash and deals with conservative assumptions about what you do not control.",
      ],
      takeaways: [
        "Cofounder character is an operating risk, not a soft issue.",
        "Founder energy and emotional volatility need active management.",
        "Small continuous improvements usually matter more than a single breakthrough.",
        "User acquisition is a separate discipline, not an automatic reward for good product work.",
        "Community can improve judgment by normalizing hard problems and exposing better choices.",
      ],
    },
    ar: {
      paragraphs: [
        "قيمة هذا المقال أنه يزيل بعض اللمعان عن عمل الشركات الناشئة من دون أن يقلل من أهميته. الشركة ليست فكرة أو منتجا أو مسار تمويل فقط. بعد البداية يكتشف المؤسسون أن ثقة الشركاء، والتحمل العاطفي، والقرارات الصغيرة، والاحتكاك بالمستخدمين، والحظ كلها تصبح متغيرات تشغيلية.",
        "الدرس الأول هو التعامل مع علاقة الشركاء المؤسسين كبنية أساسية للشركة. المهارة مهمة، لكن الضغط يختبر الشخصية والالتزام أسرع من السيرة الذاتية. علاقة تنجح في مشاريع عادية قد تتصرف بشكل مختلف عندما يقل المال، ويتردد المستخدمون، ويتأخر المستثمرون، ويتعب الفريق.",
        "الدرس الثاني أن الشركة الناشئة تضغط الحياة والزمن. التقدم والخوف والحماس وخيبة الأمل قد تدور في اليوم نفسه. على الفريق الجاد أن يفصل المزاج عن الدليل، وألا يتخذ القرارات الكبيرة فقط في قمة الحماس أو قاع الخوف، وأن يدير طاقة المؤسسين كمورد محدود.",
        "الدرس الثالث أن معظم التقدم تراكمي. أطلق نسخة صغيرة كاملة، وابدأ الحديث الحقيقي مع المستخدم، وغيّر الفرضية عندما يطلب الواقع ذلك، ولا تنتظر ميزة واحدة أو صفقة واحدة أو مستثمرا واحدا لينقذ الشركة. المثابرة مهمة، لكنها لا تكفي من دون مرونة وتعلم مستمر.",
      ],
      advice: [
        "اختبر الشريك المؤسس المحتمل عبر عمل حقيقي تحت ضغط قبل الالتزام الرسمي.",
        "اصنع إيقاع قرار يمنع التقلب العاطفي من قيادة الشركة.",
        "أطلق أصغر نسخة كاملة تبدأ حديثا حقيقيا مع المستخدم.",
        "قس اكتساب العملاء كمسار مستقل عن جودة المنتج.",
        "خطط للنقد والصفقات بافتراضات محافظة حول ما لا تسيطر عليه.",
      ],
      takeaways: [
        "شخصية الشريك المؤسس خطر تشغيلي، وليست موضوعا جانبيا.",
        "طاقة المؤسسين والتقلب العاطفي يحتاجان إلى إدارة نشطة.",
        "التحسينات الصغيرة المستمرة غالبا أهم من اختراق واحد.",
        "اكتساب المستخدمين تخصص مستقل، لا مكافأة تلقائية لجودة المنتج.",
        "المجتمع الجيد يحسن الحكم لأنه يجعل المشكلات الصعبة مفهومة ويكشف خيارات أفضل.",
      ],
    },
  },
  "How to Start a Startup": {
    fa: {
      paragraphs: [
        "ارزش این مقاله در این است که شروع استارتاپ را از حالت رازآلود بیرون می‌آورد و به چند الزام قابل مدیریت تبدیل می‌کند: آدم‌های درست، محصولی که مشتری واقعاً بخواهد، و خرج کردن با احتیاط تا زمانی که شواهد بازار روشن شود. این سه مورد ساده‌اند، اما ساده بودنشان به معنی آسان بودن نیست؛ هر کدام باید در برنامه هفتگی تیم دیده شوند.",
        "اولین خطا معمولاً بزرگ کردن نقش ایده اولیه است. ایده خوب مهم است، اما بیشتر شبیه یک سؤال کاری است تا یک دارایی کامل. تیمی که درست فکر می‌کند، ایده را با تماس مداوم با واقعیت اصلاح می‌کند؛ تیمی که فقط عاشق ایده است، زود به دفاع از فرضیه‌های خودش می‌رسد. در شروع، کیفیت یادگیری از خود ایده مهم‌تر است.",
        "درباره تیم، پیام عملی این است که مهارت خام کافی نیست. هم‌بنیان‌گذار و اعضای اولیه باید بتوانند کار واقعی را جلو ببرند، ابهام را تحمل کنند، بدون نمایش هوشمندی یاد بگیرند و با مشتری روبه‌رو شوند. اگر تیم فنی نمی‌خواهد یا نمی‌تواند مسئله مشتری را بفهمد، شرکت از همان ابتدا یک شکاف خطرناک دارد.",
        "مهم‌ترین بخش محصول این است که نسخه‌ای کوچک، قابل استفاده و قابل مشاهده سریع جلوی مشتری قرار بگیرد. برنامه کامل روی کاغذ جای تماس با کاربر را نمی‌گیرد. کاربر وقتی محصول را لمس می‌کند، چیزهایی نشان می‌دهد که در جلسه داخلی پیدا نمی‌شود: کجا می‌ترسد، کجا گیج می‌شود، کجا حاضر است زمان یا پول بدهد و کجا فقط مودبانه لبخند می‌زند.",
        "مقاله همچنین نگاه واقع‌بینانه‌ای به بازار می‌دهد. فرصت‌های خوب همیشه در بازارهای پرزرق‌وبرق نیستند؛ گاهی در کارهای معمولی و فرسوده‌ای‌اند که ابزارهای موجودشان بد، کند یا پرهزینه است. برای شروع، مشتری کوچک‌تر و قابل دسترس‌تر اغلب بهتر از سازمان بزرگی است که فروش به آن زمان و قدرت سیاسی زیادی می‌خواهد.",
        "در نهایت، پول باید احتمال زنده ماندن و یادگیری را بالا ببرد، نه اینکه خودش معیار موفقیت شود. هزینه کم به بنیان‌گذار زمان و آزادی تصمیم می‌دهد. جذب سرمایه اگر لازم است، باید با روایت ساده، نمونه اولیه، شواهد مشتری و توافق روشن بین بنیان‌گذارها همراه باشد؛ مخصوصاً درباره سهم، تعهد تمام‌وقت و مالکیت فکری.",
      ],
      advice: [
        "تیم اولیه را کوچک نگه دار و آدم‌هایی را انتخاب کن که هم کار را جلو می‌برند و هم واقعیت مشتری را می‌پذیرند.",
        "ایده را به فرضیه‌های قابل تست تبدیل کن؛ نه به چیزی که باید از آن دفاع شود.",
        "یک نمونه کوچک بساز و خیلی زود رفتار مشتری واقعی را مشاهده کن.",
        "تا وقتی کشش بازار روشن نشده، هزینه ثابت و استخدام را پایین نگه دار.",
        "برای شروع، سراغ مشتریانی برو که دردشان واضح، دسترسی به آن‌ها ممکن و ابزار فعلی‌شان ضعیف است.",
        "قبل از جدی شدن کار، درباره سهم، تعهد، مالکیت فکری و نقش‌ها توافق مکتوب داشته باش.",
      ],
      takeaways: [
        "شروع استارتاپ یک معمای جادویی نیست؛ ترکیبی از تیم، خواست مشتری و انضباط هزینه است.",
        "ایده اولیه نقطه شروع یادگیری است، نه تضمین موفقیت.",
        "مشاهده رفتار مشتری از برنامه‌ریزی طولانی قابل اتکاتر است.",
        "تیم فنی هم باید مالک فهم مشتری باشد، نه فقط مالک کد.",
        "بازارهای کوچک و بدخدمت‌شده می‌توانند نقطه شروع بهتری از بازارهای بزرگ و سخت‌فروش باشند.",
        "خرج کم و توافق روشن بین بنیان‌گذارها قدرت تصمیم‌گیری شرکت را بالا می‌برد.",
      ],
    },
    en: {
      paragraphs: [
        "The useful part of this essay is that it makes starting up feel operational rather than mystical. A startup needs the right people, something customers genuinely want, and enough spending discipline to stay alive while the team learns. None of these is glamorous, but each one has to show up in weekly behavior.",
        "The first correction is about ideas. A starting idea matters, but it is more like a working question than a finished asset. Strong teams keep changing the idea as contact with reality improves. Weak teams defend the idea longer than the evidence deserves.",
        "The second correction is about people. Early team members need more than raw intelligence or credentials. They have to move work forward, handle ambiguity, learn without posturing, and face customers directly. If the technical side of the company does not understand users, the company begins with a dangerous split.",
        "The product lesson is to get a small usable version in front of real customers quickly. A long internal plan cannot replace watching someone try to use the product. Customer behavior reveals confusion, fear, willingness to pay, and real urgency in a way meetings rarely do.",
        "The financing lesson is restraint. Money should improve the odds of learning and surviving; it should not become the scoreboard. Low burn gives founders time and negotiating power. Before things get serious, founders also need clear agreement on equity, roles, full-time commitment, and intellectual property.",
      ],
      advice: [
        "Keep the first team small and biased toward people who can both build and learn from customers.",
        "Turn the idea into testable assumptions instead of treating it as something to defend.",
        "Put a small working version in front of real users before expanding the plan.",
        "Keep fixed costs low until market pull is visible.",
        "Write down founder equity, roles, commitment, and IP expectations early.",
      ],
      takeaways: [
        "Starting up is a system of people, customer demand, and spending discipline.",
        "The first idea is a starting point for learning, not the value by itself.",
        "Watching users is more reliable than extended internal planning.",
        "Technical founders still need ownership of customer understanding.",
        "Low burn and clear founder agreements increase decision power.",
      ],
    },
    ar: {
      paragraphs: [
        "قيمة هذا المقال أنه يجعل بداية الشركة عملا تشغيليا لا لغزا. تحتاج الشركة الناشئة إلى أشخاص مناسبين، وشيء يريده العملاء فعلا، وانضباط في الإنفاق يبقي الفريق حيا بينما يتعلم. هذه الأمور ليست براقة، لكنها يجب أن تظهر في سلوك الفريق كل أسبوع.",
        "التصحيح الأول يتعلق بالفكرة. فكرة البداية مهمة، لكنها أقرب إلى سؤال عملي منها إلى أصل مكتمل. الفريق القوي يغير الفكرة كلما أصبح احتكاكه بالواقع أفضل. أما الفريق الضعيف فيدافع عن الفكرة أكثر مما يسمح به الدليل.",
        "التصحيح الثاني يتعلق بالأشخاص. أعضاء الفريق الأوائل يحتاجون إلى أكثر من الذكاء أو السيرة الجيدة. عليهم دفع العمل إلى الأمام، وتحمل الغموض، والتعلم من دون استعراض، ومواجهة العملاء مباشرة. إذا كان الجانب التقني لا يفهم المستخدمين، تبدأ الشركة بانقسام خطر.",
        "درس المنتج هو وضع نسخة صغيرة قابلة للاستخدام أمام عملاء حقيقيين بسرعة. الخطة الداخلية الطويلة لا تعوض مشاهدة شخص يحاول استخدام المنتج. سلوك العميل يكشف الحيرة والخوف والاستعداد للدفع والإلحاح الحقيقي بطريقة لا تكشفها الاجتماعات عادة.",
        "درس التمويل هو الانضباط. المال يجب أن يزيد فرص التعلم والبقاء، لا أن يصبح لوحة النتيجة. الإنفاق المنخفض يمنح المؤسسين وقتا وقوة تفاوض. وقبل أن يصبح العمل جديا، يحتاج المؤسسون إلى اتفاق واضح حول الأسهم والأدوار والالتزام الكامل والملكية الفكرية.",
      ],
      advice: [
        "أبق الفريق الأول صغيرا واختر أشخاصا يستطيعون البناء والتعلم من العملاء معا.",
        "حوّل الفكرة إلى افتراضات قابلة للاختبار بدلا من التعامل معها كشيء يجب الدفاع عنه.",
        "ضع نسخة صغيرة عاملة أمام مستخدمين حقيقيين قبل توسيع الخطة.",
        "اخفض التكاليف الثابتة حتى يظهر جذب واضح من السوق.",
        "اكتب مبكرا توقعات الأسهم والأدوار والالتزام والملكية الفكرية بين المؤسسين.",
      ],
      takeaways: [
        "بداية الشركة نظام يجمع الأشخاص وطلب العملاء وانضباط الإنفاق.",
        "الفكرة الأولى نقطة بداية للتعلم، وليست القيمة بذاتها.",
        "مشاهدة المستخدمين أكثر موثوقية من التخطيط الداخلي الطويل.",
        "على المؤسسين التقنيين امتلاك فهم العميل أيضا.",
        "الإنفاق المنخفض والاتفاقات الواضحة بين المؤسسين يزيدان قوة القرار.",
      ],
    },
  },
  "How to Get Your First Customers": {
    fa: {
      paragraphs: [
        "این راهنمای Y Combinator از یک واقعیت ساده شروع می‌کند: مشتری اول معمولاً خودش از راه نمی‌رسد. در شروع، جذب مشتری بیشتر شبیه کار میدانی بنیان‌گذار است تا اجرای یک کمپین تمیز بازاریابی. Gustaf Alstromer، که هم تجربه رشد در Airbnb را داشته و هم با تیم‌های YC کار کرده، مسئله را به زبان عملی توضیح می‌دهد: اگر هنوز نمی‌توانی چند مشتری واقعی را با گفت‌وگوی مستقیم پیدا کنی، احتمالاً کانال رشد خودکار هم فعلاً چیزی برای بزرگ‌کردن ندارد.",
        "نقطه مهم مقاله این است که فروش اولیه با تبلیغ عمومی فرق دارد. اول باید بدانی دقیقاً دنبال چه کسی هستی: چه نقشی دارد، چه مشکلی را امروز تحمل می‌کند، کجا پیدایش می‌کنی و چرا ممکن است حاضر شود با یک محصول تازه وقت بگذارد. تا وقتی این تصویر مبهم است، هر کانال توزیع فقط ابهام را گران‌تر می‌کند. کار درست این است که دامنه را کوچک کنی و سراغ آدم‌هایی بروی که احتمال درد واقعی در آن‌ها بیشتر است.",
        "رد شدن در این مرحله نشانه شکست نیست؛ بخشی از داده است. بیشتر آدم‌ها برای امتحان کردن چیز تازه انگیزه ندارند، حتی اگر محصول بد نباشد. بنابراین بنیان‌گذار نباید از جواب نگرفتن یا نه شنیدن نتیجه بگیرد که همه چیز تمام است. سؤال دقیق‌تر این است: آیا در بین آدم‌های درست، چند نفر حاضر شدند وقت بگذارند، مشکلشان را توضیح دهند، محصول را امتحان کنند، پول بدهند یا تو را به نفر بعدی وصل کنند؟",
        "برای محصول‌های B2B، مقاله عملاً می‌گوید بنیان‌گذار باید خودش فروش اولیه را انجام دهد. نه برای اینکه همیشه فروشنده شرکت بماند، بلکه برای اینکه زبان بازار را بشنود. در تماس فروش، معلوم می‌شود مشتری مشکل را با چه کلماتی توضیح می‌دهد، چه چیزی برایش ریسک است، کدام بخش پیشنهاد مبهم است و خرید واقعاً از کجا گیر می‌کند. اگر این یادگیری خیلی زود به تیم فروش یا آژانس بیرونی واگذار شود، محصول از واقعیت بازار دور می‌ماند.",
        "برای محصول‌های مصرفی یا marketplace هم منطق مشابهی وجود دارد: از یک گوشه مشخص شروع کن. لازم نیست همه بازار را همزمان بگیری. اگر گروه کوچکی از کاربران در یک شهر، یک جامعه، یک نقش شغلی یا یک رفتار مشترک مسئله را جدی حس می‌کنند، همان‌جا نقطه شروع بهتری است. کار دستی، دعوت مستقیم، onboarding شخصی و پیگیری بعد از استفاده، در این مرحله بخشی از محصول‌اند؛ چون نشان می‌دهند ارزش واقعاً کجا ساخته می‌شود.",
        "مشتری اول فقط کسی نیست که خرید می‌کند. مشتری اول باید یادگیری تولید کند. اگر کسی پول می‌دهد اما استفاده نمی‌کند، سیگنال کامل نیست. اگر کسی استفاده می‌کند اما حاضر نیست دوباره برگردد، هنوز جای کار هست. اگر کسی مشکل را جدی توضیح می‌دهد، محصول را امتحان می‌کند، بازخورد مشخص می‌دهد و شاید نفر بعدی را معرفی می‌کند، آن رابطه ارزش بیشتری از یک ثبت‌نام بی‌صدا دارد.",
        "خروجی عملی مقاله یک سیستم ساده است: هر هفته تعداد مشخصی آدم مناسب پیدا کن، پیام دقیق و غیرتبلیغاتی بفرست، تماس کوتاه بگیر، مشکل را بفهم، پیشنهاد را تست کن و نتیجه را ثبت کن. این کار از بیرون ساده و حتی خسته‌کننده به نظر می‌رسد، اما برای تیم نوپا همان جایی است که بازار از تصور جدا می‌شود. قبل از رشد، باید یاد بگیری چه کسی واقعاً مسئله دارد و چرا باید همین حالا به تو جواب بدهد.",
      ],
      advice: [
        "اول niche را دقیق کن؛ مشتری اول باید قابل پیدا کردن، قابل تماس و دارای درد مشخص باشد.",
        "پیام اولیه را کوتاه و انسانی بنویس؛ هدف مکالمه است، نه فروش با یک پیام بلند.",
        "نه شنیدن را به داده تبدیل کن؛ دنبال الگوی رد شدن باش، نه فقط تعداد جواب‌های مثبت.",
        "در فروش B2B، خود بنیان‌گذار باید چند تماس اول را انجام دهد تا زبان واقعی بازار را بشنود.",
        "برای محصول مصرفی، از یک جامعه کوچک و فشرده شروع کن؛ پراکندگی، یادگیری را کند می‌کند.",
        "مشتری خوب فقط ثبت‌نام نمی‌کند؛ استفاده، بازگشت، پرداخت یا معرفی بعدی ایجاد می‌کند.",
      ],
      takeaways: [
        "برای هفته آینده یک فهرست ۵۰تایی از مشتری‌های احتمالی بساز، نه یک برنامه کلی بازاریابی.",
        "هر پیام outreach را با مسئله مشخص مخاطب شروع کن، نه با توضیح طولانی محصول.",
        "بعد از هر تماس، سه چیز ثبت کن: درد واقعی، راه‌حل فعلی، و مانع خرید یا استفاده.",
        "اگر جواب نمی‌گیری، قبل از تغییر محصول، کیفیت انتخاب مخاطب و متن پیام را بررسی کن.",
        "اولین مشتری‌ها را مثل کانال یادگیری ببین؛ فروش، تحقیق کاربر و onboarding در این مرحله از هم جدا نیستند.",
      ],
    },
    en: {
      paragraphs: [
        "This Y Combinator guide treats first customers as founder work, not as something a polished launch automatically produces. Gustaf Alstromer frames early acquisition as direct, manual learning: identify a narrow group, reach out, start conversations, sell, help users succeed, and let the market's resistance improve the company.",
        "The core distinction is between marketing broadly and learning specifically. Before a startup tries to scale a channel, it needs to know who has the problem, where those people can be found, what language they use, and what kind of commitment they are willing to make. A broad campaign can make ambiguity expensive; a narrow customer search makes it inspectable.",
        "Rejection is not automatically bad signal. Most people are not waiting for a new product, and early users are a minority by definition. The useful question is whether the right segment contains enough people who will talk, try, pay, return, or introduce the founder to someone similar. Those actions are more useful than polite interest.",
        "For B2B companies, founder-led sales is a learning system. The founder hears objections directly, sees how budget and risk are discussed, learns where the proposal is unclear, and discovers what must be true before the customer can buy. Outsourcing that too early may hide the market's most important feedback from the people making product decisions.",
      ],
      advice: [
        "Start with a narrow customer profile before testing channels.",
        "Use outreach to start a conversation, not to compress the whole pitch into one message.",
        "Track rejection patterns instead of treating every no as the same signal.",
        "Founders should personally run the first B2B sales conversations.",
        "For consumer products, begin with a concentrated community or use case.",
      ],
      takeaways: [
        "Build a concrete prospect list before writing a broad marketing plan.",
        "Record the customer's current workaround after every conversation.",
        "Use payment, repeated use, referrals, or serious time spent as stronger evidence than compliments.",
        "Improve the target segment and message before assuming the product itself is wrong.",
        "Treat early sales, user research, and onboarding as one learning loop.",
      ],
    },
    ar: {
      paragraphs: [
        "يتعامل دليل Y Combinator هذا مع العملاء الأوائل كعمل يجب أن يقوم به المؤسس، لا كشيء يظهر تلقائيا بعد إطلاق أنيق. يشرح Gustaf Alstromer الاكتساب المبكر كتعلم يدوي ومباشر: حدد فئة ضيقة، تواصل معها، ابدأ محادثات، بع المنتج، ساعد المستخدمين على النجاح، واجعل مقاومة السوق تحسن الشركة.",
        "الفرق الأساسي هو بين التسويق الواسع والتعلم المحدد. قبل أن تحاول الشركة الناشئة توسيع قناة اكتساب، يجب أن تعرف من لديه المشكلة، أين يمكن العثور عليه، بأي لغة يصف ألمه، وما نوع الالتزام الذي يقبل به. الحملة الواسعة قد تجعل الغموض مكلفا، أما البحث الضيق عن العميل فيجعله قابلا للفحص.",
        "الرفض ليس إشارة سيئة دائما. معظم الناس لا ينتظرون منتجا جديدا، والمستخدمون الأوائل أقلية بطبيعتهم. السؤال المفيد هو هل توجد داخل الشريحة الصحيحة مجموعة مستعدة للحديث، أو التجربة، أو الدفع، أو العودة، أو تعريف المؤسس بأشخاص مشابهين. هذه الأفعال أهم من المجاملة.",
        "في شركات B2B، البيع الذي يقوده المؤسس هو نظام تعلم. يسمع المؤسس الاعتراضات مباشرة، يرى كيف يتحدث العميل عن الميزانية والمخاطر، يفهم أين يكون العرض غير واضح، ويكتشف ما الذي يجب أن يحدث قبل الشراء. تفويض هذا العمل مبكرا قد يخفي أهم ملاحظات السوق عن صناع قرار المنتج.",
      ],
      advice: [
        "ابدأ بتعريف عميل ضيق قبل اختبار قنوات الاكتساب.",
        "استخدم الرسالة الأولى لفتح محادثة، لا لشرح العرض كله.",
        "سجل أنماط الرفض بدلا من اعتبار كل رفض إشارة واحدة.",
        "يجب أن يقود المؤسس أول محادثات البيع في B2B بنفسه.",
        "في المنتج الاستهلاكي، ابدأ بمجتمع مركز أو حالة استخدام واضحة.",
      ],
      takeaways: [
        "ابن قائمة عملاء محتملين محددة قبل كتابة خطة تسويق عامة.",
        "سجل الحل الحالي الذي يستخدمه العميل بعد كل محادثة.",
        "اعتبر الدفع أو الاستخدام المتكرر أو الإحالة دليلا أقوى من المجاملة.",
        "حسن الشريحة والرسالة قبل افتراض أن المنتج نفسه خطأ.",
        "عامل البيع المبكر وبحث المستخدم وتهيئة العميل كحلقة تعلم واحدة.",
      ],
    },
  },
  "How Universities Should Prepare Founders": {
    fa: {
      paragraphs: [
        "این مقاله درباره یک سوءتفاهم رایج در آموزش کارآفرینی است: تصور اینکه اگر دانشگاه‌ها چند واحد بیشتر درباره استارتاپ، بیزینس‌پلن و ارائه به سرمایه‌گذار اضافه کنند، بنیان‌گذارهای بهتری تربیت می‌شوند. نگاه عملی‌تر این است که بنیان‌گذار خوب قبل از هر چیز باید بتواند چیزی واقعی بسازد و عادت داشته باشد از کنجکاوی خودش پروژه جلو ببرد.",
        "برای دانشگاه، این حرف خلاف غریزه مدیریتی است. ساختن مرکز نوآوری، مسابقه طرح کسب‌وکار و کلاس رسمی کارآفرینی قابل نمایش است؛ اما زمان آزاد دادن به دانشجو و جدی گرفتن پروژه‌های شخصی، از بیرون کم‌کارتر به نظر می‌رسد. مشکل همین‌جاست: چیزی که برای آماده‌کردن بنیان‌گذار مفیدتر است، الزاماً پر سر و صدا یا قابل نصب روی تابلو نیست.",
        "هسته مقاله این است که استارتاپ یک تمرین ارائه نیست؛ یک تمرین ساختن محصول برای کاربر واقعی است. کسی که علوم کامپیوتر، مهندسی، زیست‌شناسی، طراحی یا هر حوزه قدرتمند دیگری را عمیق یاد می‌گیرد، ابزار فکر و ساخت پیدا می‌کند. مهم‌تر از رشته، این است که دانشجو با ایده‌های جدی درگیر شود و توان تبدیل فهم به خروجی واقعی را تمرین کند.",
        "پروژه شخصی چند کار را همزمان انجام می‌دهد. اول، یادگیری را عمیق می‌کند چون انگیزه ساختن از ترس امتحان قوی‌تر است. دوم، هم‌بنیان‌گذار احتمالی را از راه کار واقعی نشان می‌دهد؛ آدم‌ها را با حرف نمی‌شود شناخت، باید کنارشان کار کرد. سوم، شروع شرکت را طبیعی‌تر می‌کند، چون کسی که بارها بدون دستور استاد یا مدیر پروژه ساخته، از ابهام نمی‌ترسد.",
        "نکته مهم دیگر این است که ایده‌های قوی معمولاً وقتی پیدا می‌شوند که کسی دنبال ایده استارتاپی نمی‌گردد. خیلی از پروژه‌های جانبی در ابتدا کوچک، نامرتب یا حتی ناموجه به نظر می‌رسند، اما همین بی‌نظمی می‌تواند نشانه تماس با آینده باشد. دانشجوی سازنده، اگر فضای آزمایش داشته باشد، گاهی کمبودهایی را می‌بیند که هنوز برای بازار عمومی واضح نشده است.",
        "برای مدیران دانشگاه و شتاب‌دهنده‌ها، برداشت اجرایی روشن است: اگر می‌خواهید بنیان‌گذار بسازید، انرژی را از نمایش کارآفرینی به سمت توان ساخت، فرهنگ امکان‌پذیری و زمان بی‌وقفه برای پروژه ببرید. الگوی درست ممکن است کمتر شبیه برنامه رسمی و بیشتر شبیه محیطی باشد که آدم‌های جدی در آن بتوانند با دوستانشان چیزهای واقعی بسازند، خراب کنند، یاد بگیرند و دوباره شروع کنند.",
      ],
      advice: [
        "به‌جای اضافه کردن کلاس کارآفرینی، کیفیت آموزش حوزه‌هایی را بالا ببر که توان ساخت واقعی می‌دهند.",
        "برای دانشجوها زمان آزاد قابل دفاع بساز؛ پروژه جدی معمولاً بین تکلیف‌های فشرده شکل نمی‌گیرد.",
        "بنیان‌گذارهای نزدیک به سن دانشجو را نشان بده؛ الگوی قابل لمس از سخنران مشهور دوردست اثر بیشتری دارد.",
        "پروژه‌های شخصی را زیادی رسمی نکن؛ مالکیت و شوق وقتی کم می‌شود که همه چیز تبدیل به برنامه اداری شود.",
        "مسابقه طرح کسب‌وکار را جایگزین ساخت نمونه، تماس با کاربر و یادگیری واقعی نکن.",
      ],
      takeaways: [
        "آمادگی بنیان‌گذار از توان ساختن و عادت پروژه‌داشتن می‌آید، نه از حفظ واژگان استارتاپی.",
        "فرهنگ دانشگاه باید شروع شرکت را گزینه‌ای ممکن نشان دهد، نه کاری مخصوص آدم‌های دوردست.",
        "پروژه مشترک بهترین آزمون برای پیدا کردن هم‌بنیان‌گذار است.",
        "ایده‌های خوب اغلب از پروژه‌های جانبی کنجکاوانه بیرون می‌آیند، نه از جلسه ایده‌پردازی رسمی.",
        "وقت آزاد برای آدم‌های پرانرژی اتلاف نیست؛ زیرساخت کشف، ساخت و جهش است.",
        "کاربر و محصول باید معیار اصلی باشند؛ نه زیبایی pitch و نظر داورهای فرضی.",
      ],
    },
    en: {
      paragraphs: [
        "The useful edge of this essay is its refusal to treat founder preparation as a branding exercise. A university does not create stronger founders by adding more visible entrepreneurship theater. It helps them more by teaching powerful builder disciplines well and by leaving enough space for students to make things of their own.",
        "The distinction matters because startups are not won through business-plan fluency. They are won when a team knows what to build, can build it, and can learn from users fast enough. Deep work in computer science, engineering, biology, design, or another serious creative field gives students the tools to make and understand difficult things.",
        "Personal projects are the operating mechanism. They deepen learning, reveal potential cofounders through actual collaboration, make self-directed work feel normal, and often generate the best startup ideas before anyone recognizes them as startup ideas. A side project can look small precisely because it is closer to a new behavior than to an existing category.",
        "The practical warning is aimed at institutions. Business-plan contests and pitch simulations may look like startup preparation, but they can train the wrong reflex: impress investors with a story before building something users want. The better system is quieter: serious classes, credible founder examples, and protected time for students to build real projects.",
      ],
      advice: [
        "Invest first in disciplines that teach people how to build difficult things.",
        "Give ambitious students protected time for their own projects.",
        "Show nearby founder examples that feel reachable, not only famous success stories.",
        "Keep student projects owned by students instead of absorbing them into bureaucracy.",
        "Do not let pitch competitions replace prototypes, user contact, and product learning.",
      ],
      takeaways: [
        "Founder readiness comes from building ability and the habit of making projects.",
        "A startup culture begins when starting a company feels like a real option.",
        "Working together on projects is the best cofounder test.",
        "Strong startup ideas often emerge from curious side projects.",
        "Users and products matter more than polished investor stories.",
      ],
    },
    ar: {
      paragraphs: [
        "القيمة العملية في هذا المقال أنه لا يتعامل مع إعداد المؤسس كتمرين في المظهر. الجامعة لا تصنع مؤسسين أقوى بمجرد إضافة مواد ريادة أعمال أو فعاليات أكثر وضوحا. ما يساعد أكثر هو تعليم مجالات قوية للبناء بجدية، وترك مساحة كافية للطلاب كي يصنعوا مشاريعهم الخاصة.",
        "هذا الفرق مهم لأن الشركة الناشئة لا تنجح بطلاقة خطة العمل. تنجح عندما يعرف الفريق ما الذي يجب بناؤه، ويستطيع بناءه، ويتعلم من المستخدمين بسرعة كافية. الدراسة العميقة في علوم الحاسوب أو الهندسة أو الأحياء أو التصميم أو أي مجال خلاق قوي تمنح الطالب أدوات لصنع أشياء صعبة وفهمها.",
        "المشاريع الشخصية هي الآلية التشغيلية هنا. فهي تعمق التعلم، وتكشف الشركاء المؤسسين المحتملين من خلال عمل حقيقي، وتجعل العمل الذاتي أمرا طبيعيا، وكثيرا ما تولد أفضل أفكار الشركات قبل أن يتعرف عليها أحد كأفكار شركات. قد يبدو المشروع الجانبي صغيرا لأنه أقرب إلى سلوك جديد من فئة سوقية جاهزة.",
        "التحذير العملي موجه للمؤسسات. مسابقات خطط العمل ومحاكاة العروض قد تبدو كإعداد للشركات الناشئة، لكنها قد تدرب reflex خاطئا: إقناع المستثمرين بقصة قبل بناء شيء يريده المستخدمون. النظام الأفضل أهدأ: مواد قوية، أمثلة مؤسسين يمكن لمسها، ووقت محمي لبناء مشاريع حقيقية.",
      ],
      advice: [
        "استثمر أولا في المجالات التي تعلم الناس كيف يبنون أشياء صعبة.",
        "امنح الطلاب الطموحين وقتا محميا لمشاريعهم الخاصة.",
        "اعرض أمثلة مؤسسين قريبة وقابلة للتخيل، لا قصصا مشهورة بعيدة فقط.",
        "اترك ملكية مشاريع الطلاب لهم بدلا من تحويلها إلى برنامج إداري.",
        "لا تجعل مسابقات العروض بديلا عن النماذج الأولية واحتكاك المستخدم والتعلم من المنتج.",
      ],
      takeaways: [
        "جاهزية المؤسس تأتي من القدرة على البناء وعادة تنفيذ المشاريع.",
        "تبدأ ثقافة الشركات الناشئة عندما يبدو تأسيس شركة خيارا ممكنا.",
        "العمل المشترك على مشروع هو أفضل اختبار للشريك المؤسس.",
        "الأفكار القوية كثيرا ما تخرج من مشاريع جانبية بدافع الفضول.",
        "المستخدمون والمنتج أهم من قصة مصقولة للمستثمرين.",
      ],
    },
  },
  "How to Raise Money": {
    fa: {
      paragraphs: [
        "جذب سرمایه هدف شرکت نیست؛ ابزاری است برای سریع‌تر ساختن شرکتی که نشانه‌های واقعی تقاضا دارد. اگر پول بیرونی رشد را شتاب نمی‌دهد یا هنوز نمی‌توانی با شواهد معتبر سرمایه‌گذار را قانع کنی، شروع فرایند فقط زمان و اعتبارت را مصرف می‌کند. نقطه شروع درست زمانی است که بتوانی روشن بگویی چه ساخته‌ای، کاربران چگونه واکنش نشان داده‌اند و سرمایه دقیقاً کدام گلوگاه رشد را باز می‌کند.",
        "این کار بیش از تعداد ساعت جلسات، ذهن بنیان‌گذار را اشغال می‌کند. یک گفت‌وگوی سرمایه‌گذاری می‌تواند تمام روز را با آماده‌سازی، رفت‌وآمد و مرور نتیجه بسوزاند و رشد محصول را متوقف کند. بنابراین شرکت باید یا در حالت جذب سرمایه باشد یا نباشد: یک دوره کوتاه و متمرکز تعریف کند، مسئولیت‌های عملیاتی را بین بنیان‌گذارها تقسیم کند و بعد سریع به ساختن و صحبت با کاربر برگردد.",
        "بازار سرمایه‌گذاری شبیه کلاس درس نیست؛ تلاش زیاد به‌تنهایی امتیاز نمی‌گیرد. سرمایه‌گذار باید باور کند این شرکت یک فرصت خوب است و بنیان‌گذار هم نمی‌تواند با روایت پرزرق‌وبرق، نبود واقعیت را برای مدت طولانی پنهان کند. داستان قانع‌کننده از وضوح می‌آید: مسئله مهم، تیم توانمند، نشانه‌ای از کشش و تصویری قابل دفاع از اینکه این ترکیب چگونه بزرگ می‌شود.",
        "ترتیب مذاکره‌ها اهمیت دارد. اگر هر سرمایه‌گذار را جدا و پشت سر هم ملاقات کنی، فرایند کش می‌آید و هیچ‌کس فوریت تصمیم را حس نمی‌کند. گفت‌وگوها را در یک بازه نزدیک و موازی بچین، علاقه مبهم را با تعهد اشتباه نگیر و تا وقتی پاسخ قطعی نگرفته‌ای گزینه‌های دیگر را متوقف نکن. رقابت واقعی برای معامله از فشار مصنوعی مؤثرتر است.",
        "ارزش‌گذاری بالاتر همیشه نتیجه بهتر نیست. عددی که امروز جذاب به نظر می‌رسد می‌تواند دور بعدی را سخت کند، توقعات نامتناسب بسازد یا با واگذاری کمتر، همکاری نامناسبی را وارد شرکت کند. شرایط را به‌صورت یک بسته ببین: مقدار پول لازم برای رسیدن به نقطه اثبات بعدی، درصد واگذاری، کیفیت و سرعت تصمیم سرمایه‌گذار و هزینه بندهای پیچیده.",
        "قاعده نهایی ساده است: خوب باش، فرایند را ساده نگه دار و زود تمامش کن. جذب سرمایه نباید جای پیشرفت واقعی را بگیرد. پیش از شروع، معیار موفقیت و حداقل مبلغ قابل قبول را مشخص کن؛ در طول فرایند داده‌ها را منظم نگه دار؛ و پس از بستن دور، تقویم جلسات سرمایه‌گذار را ببند و دوباره تمام توجه سازمان را روی محصول، کاربر و رشد برگردان.",
      ],
      advice: [
        "فقط وقتی وارد جذب سرمایه شو که بتوانی فرصت را با شواهد واقعی توضیح بدهی.",
        "یک بازه فشرده برای فرایند تعیین کن و مذاکره‌ها را تا حد ممکن موازی پیش ببر.",
        "علاقه شفاهی را تعهد حساب نکن؛ تا امضای واقعی گزینه‌های دیگر را باز نگه دار.",
        "مبلغ و ارزش‌گذاری را بر اساس نقطه اثبات بعدی شرکت انتخاب کن، نه پرستیژ عدد.",
        "از شروط پیچیده‌ای که سرعت تصمیم یا دور بعدی را خراب می‌کنند دوری کن.",
        "بعد از پایان دور، فوراً تمرکز تیم را به ساخت محصول و گفتگو با کاربر برگردان.",
      ],
      takeaways: [
        "جذب سرمایه وسیله رشد است، نه معیار موفقیت شرکت.",
        "فرایند را به یک دوره کوتاه و تمام‌وقت تبدیل کن، نه حواس‌پرتی دائمی.",
        "شواهد کاربر و رشد از ارائه زیبا قانع‌کننده‌ترند.",
        "جلسات موازی، کش‌دار شدن و وابستگی به یک سرمایه‌گذار را کم می‌کند.",
        "به کل شرایط معامله نگاه کن، نه فقط ارزش‌گذاری.",
        "هدف عملی، گرفتن پول کافی برای رسیدن به نقطه اثبات بعدی و بازگشت به اجراست.",
      ],
    },
    en: {
      paragraphs: [
        "Fundraising is not the company’s mission. It is a tool for accelerating a company that can already present credible evidence: a meaningful problem, a capable team, user response, and a clear use for the capital. Starting merely because fundraising feels like the next startup milestone wastes attention and may damage future conversations.",
        "The process consumes more mental bandwidth than its meetings suggest, so founders should be either fundraising or not fundraising. Define a short, concentrated window, divide operating responsibilities, and run investor conversations in parallel. Vague interest is not a commitment; keep alternatives moving until a real decision exists.",
        "Optimize for a clean path to the next proof point, not the most flattering headline valuation. Consider the amount required, dilution, investor quality, decision speed, and the cost of complicated terms as one package. Once the round closes, end fundraising mode and return the organization’s attention to product, users, and growth.",
      ],
      advice: [
        "Raise only when credible evidence makes the opportunity explainable.",
        "Concentrate meetings into a short window and keep conversations parallel.",
        "Choose enough capital to reach the next proof point without optimizing for prestige.",
        "Treat verbal enthusiasm as interest, not commitment.",
      ],
      takeaways: [
        "Fundraising is a means to growth, not evidence of success.",
        "A focused process protects the company from permanent distraction.",
        "Evaluate the whole deal, not valuation alone.",
        "Close efficiently and return to building what users want.",
      ],
    },
    ar: {
      paragraphs: [
        "جمع التمويل ليس مهمة الشركة، بل أداة لتسريع شركة تملك دليلا يمكن الدفاع عنه: مشكلة مهمة، وفريقا قادرا، واستجابة من المستخدمين، واستخداما واضحا لرأس المال. البدء لأن التمويل يبدو محطة إلزامية يستهلك الانتباه وقد يضعف المحادثات اللاحقة.",
        "تستهلك العملية حيزا ذهنيا أكبر من ساعات الاجتماعات، لذلك يجب أن تكون الشركة في وضع جمع التمويل أو خارجه. حدد نافذة قصيرة ومركزة، ووزع مسؤوليات التشغيل، وأدر محادثات المستثمرين بالتوازي. الاهتمام الغامض ليس التزاما؛ أبق الخيارات الأخرى نشطة حتى يوجد قرار حقيقي.",
        "حسّن الصفقة للوصول بوضوح إلى نقطة الإثبات التالية، لا للحصول على أعلى تقييم شكلي. انظر إلى المبلغ المطلوب، والتخفيف، وجودة المستثمر، وسرعة قراره، وكلفة الشروط المعقدة كحزمة واحدة. وبعد إغلاق الجولة، أنهِ وضع التمويل وأعد تركيز المؤسسة إلى المنتج والمستخدمين والنمو.",
      ],
      advice: [
        "ابدأ التمويل فقط عندما يجعل الدليل الحقيقي الفرصة قابلة للشرح.",
        "اجمع الاجتماعات في نافذة قصيرة وأدر المحادثات بالتوازي.",
        "اطلب ما يكفي للوصول إلى نقطة الإثبات التالية، لا إلى رقم للوجاهة.",
        "عامل الحماس الشفهي كاهتمام لا كالتزام.",
      ],
      takeaways: [
        "جمع التمويل وسيلة للنمو وليس دليلا على النجاح.",
        "العملية المركزة تحمي الشركة من التشتت الدائم.",
        "قيّم الصفقة كاملة ولا تنظر إلى التقييم وحده.",
        "أغلق الجولة بكفاءة ثم عد إلى بناء ما يريده المستخدمون.",
      ],
    },
  },
  "How to Hire Your First Engineer": {
    fa: {
      paragraphs: [
        "استخدام اولین مهندس فقط پر کردن یک جای خالی نیست؛ اضافه کردن کسی است که روی سرعت محصول، کیفیت تصمیم‌ها و شکل فرهنگ اولیه اثر می‌گذارد. در این مرحله هنوز برند استخدامی، تیم جذب یا فرایند جاافتاده‌ای وجود ندارد و بنیان‌گذار هم‌زمان باید محصول بسازد و مشتری پیدا کند. بنابراین سخت بودن استخدام نشانه خراب بودن فرایند نیست؛ بخشی از واقعیت مرحله آغاز است و باید برای آن وقت مدیریتی واقعی کنار گذاشت.",
        "پیش از جست‌وجو باید دقیقاً معلوم باشد چه کسی لازم است. عنوان کلی «مهندس قوی» تصمیم‌ساز نیست. معیارها را به توان فنی مورد نیاز، نوع مسئله‌هایی که فرد باید مستقل حل کند، سرعت یادگیری، شیوه همکاری و تحمل ابهام تبدیل کن. سپس همه نامزدها را با همان معیارها بسنج تا فشار کمبود زمان یا جذابیت یک گفت‌وگوی خوب، استاندارد استخدام را در میانه راه عوض نکند.",
        "برای نخستین استخدام‌ها، شبکه شخصی مزیتی دارد که آگهی عمومی ندارد: سابقه کار واقعی و اعتماد قابل بررسی. فهرست آدم‌های خوب را فقط به کسانی که ظاهراً دنبال کارند محدود نکن. با افراد مناسب گفت‌وگو کن، درخواست همکاری را صریح مطرح کن و حتی اگر پاسخ منفی بود بپرس با چه مهندسی حاضرند دوباره هم‌تیمی شوند. هر معرفی می‌تواند حلقه بعدی یک شبکه باکیفیت باشد؛ به شرط آنکه بنیان‌گذار از شنیدن نه فرار نکند.",
        "اگر شبکه شخصی کافی نبود، کانال بعدی باید با اقتصاد همان مرحله انتخاب شود. بازارهای استخدام می‌توانند سریع‌تر نامزد آماده بدهند اما رقابت و هزینه بیشتری دارند؛ آگهی عمومی معمولاً حجم می‌سازد نه الزاماً کیفیت؛ و outreach سرد فقط با پیام شخصی و پیگیری منظم جواب می‌دهد. مسئله انتخاب یک کانال جادویی نیست، بلکه دانستن نرخ پاسخ، کیفیت ورودی و زمان بنیان‌گذار در هر کانال است.",
        "نامزد خوب فقط شرکت را ارزیابی نمی‌کند؛ ریسک پیوستن به تیمی کوچک را هم می‌سنجد. ارائه استخدام باید روشن کند چرا این مسئله ارزش ساختن دارد، مهندس نخست دقیقاً چه مالکیتی خواهد داشت و چه چالش فنی واقعی پیش روی اوست. متن شرکتی و وعده‌های مبهم مزیت استارتاپ را پنهان می‌کنند. سرعت پاسخ، صداقت درباره ابهام‌ها و حضور مستقیم بنیان‌گذار بخشی از تجربه نامزد و نشانه‌ای از کیفیت آینده همکاری‌اند.",
        "در نهایت استخدام اولیه یک pipeline فروش با تصمیمی بسیار پرهزینه‌تر است. منبع نامزد، مرحله فعلی، دلیل رد یا انصراف و قدم بعدی را ثبت کن؛ هر هفته تبدیل مراحل را مرور کن و پیام جذب را بر اساس بازخورد واقعی اصلاح کن. استخدام را صرفاً به recruiter نسپار، چون بهترین نامزدهای اولیه اغلب برای ارتباط مستقیم با سازنده شرکت پاسخ می‌دهند. فرایند ممکن است ماه‌ها طول بکشد، اما یک استخدام عجولانه می‌تواند بسیار بیشتر از یک صندلی خالی هزینه بسازد.",
      ],
      advice: [
        "پیش از اولین تماس، پنج معیار ضروری نقش را بنویس و میان ضروری و ترجیحی مرز بگذار.",
        "فهرست بهترین مهندسان شبکه‌ات را بدون حدس زدن درباره آمادگی آن‌ها تهیه کن و درخواست را مستقیم مطرح کن.",
        "پس از هر پاسخ منفی، معرفی کسی را بخواه که مخاطب حاضر باشد دوباره با او کار کند.",
        "پیام جذب را حول مسئله، مالکیت نقش و چالش فنی بنویس؛ نه توضیح عمومی شرکت.",
        "برای outreach زمان ثابت روزانه، پیگیری مشخص و ثبت نرخ پاسخ تعریف کن.",
        "کیفیت، سرعت و هزینه زمانی هر کانال را جدا اندازه بگیر و ترکیب کانال‌ها را بر همان اساس تغییر بده.",
      ],
      takeaways: [
        "اولین مهندس یک تصمیم سازمانی و فرهنگی است، نه فقط تأمین ظرفیت کدنویسی.",
        "معیار روشن پیش از مصاحبه، تصمیم را در برابر عجله و برداشت لحظه‌ای مقاوم می‌کند.",
        "شبکه شخصی برای استخدام‌های نخست معمولاً باکیفیت‌ترین نقطه شروع است.",
        "جذب نامزد مانند فروش به پیام دقیق، پیگیری و سنجش pipeline نیاز دارد.",
        "بنیان‌گذار باید مسئله و فرصت نقش را شخصاً بفروشد و پاسخ‌گویی سریع داشته باشد.",
        "صندلی خالی دردناک است، اما استخدام اشتباه در تیم کوچک هزینه بیشتری دارد.",
      ],
    },
    en: {
      paragraphs: [
        "Hiring the first engineer is not simply adding coding capacity. This person changes product speed, decision quality, and the early culture, while the company has little recruiting brand or process. The founder must therefore reserve meaningful time for the search and define the role before urgency starts moving the bar.",
        "Turn the vague idea of a strong engineer into explicit technical and nontechnical criteria: the problems they must solve, the autonomy required, learning speed, collaboration style, and comfort with ambiguity. Start with people whose work you already know, ask directly, and request introductions even after a no. Personal networks provide evidence and trust that broad inbound cannot reproduce at this stage.",
        "Beyond the network, treat each channel according to its economics. Marketplaces may offer speed at a price, job boards often create volume, and cold outreach requires personalization and repeated follow-up. Whatever the channel, the founder needs a credible recruiting pitch built around the problem, real ownership, and interesting technical work—not generic company language.",
        "Run hiring as a measured pipeline. Track sources, stages, reasons for rejection or withdrawal, and the next action; review conversion weekly and refine the message from candidate feedback. Founder responsiveness is part of the candidate experience. The search may take months, but lowering the bar to end the discomfort can cost a small team far more than an open seat.",
      ],
      advice: [
        "Write the essential role criteria before sourcing candidates.",
        "Ask the strongest people in your network directly, then ask each for introductions.",
        "Make the pitch specific to the problem, ownership, and engineering challenge.",
        "Give outreach a fixed weekly cadence and track response rates by channel.",
      ],
      takeaways: [
        "The first engineer shapes the company, not only the codebase.",
        "Explicit criteria protect the hiring bar from urgency and charisma.",
        "Personal networks are usually the strongest first source for early hires.",
        "Recruiting needs the same message discipline and pipeline management as sales.",
      ],
    },
    ar: {
      paragraphs: [
        "تعيين المهندس الأول ليس مجرد إضافة قدرة برمجية. هذا الشخص يؤثر في سرعة المنتج وجودة القرار والثقافة الأولى، بينما لا تملك الشركة علامة توظيف أو عملية ناضجة. لذلك يحتاج المؤسس إلى تخصيص وقت حقيقي للبحث وتعريف الدور قبل أن تغير العجلة مستوى القبول.",
        "حوّل عبارة «مهندس قوي» إلى معايير تقنية وسلوكية واضحة: المشكلات التي سيحلها، والاستقلال المطلوب، وسرعة التعلم، وطريقة التعاون، والراحة مع الغموض. ابدأ بمن تعرف جودة عملهم، واطلب الانضمام مباشرة، واطلب ترشيحات حتى بعد الرفض. الشبكة الشخصية تمنح دليلا وثقة يصعب أن يوفرهما التقديم العام في هذه المرحلة.",
        "بعد الشبكة، قيّم كل قناة باقتصادها. قد توفر الأسواق سرعة مقابل كلفة، وتنتج إعلانات الوظائف حجما لا جودة، ويحتاج التواصل البارد إلى تخصيص ومتابعة. في كل الحالات يجب أن يقدم المؤسس رسالة مقنعة حول المشكلة والملكية والعمل الهندسي الحقيقي، لا لغة شركة عامة.",
        "أدر التوظيف كمسار مقاس: سجل المصدر والمرحلة وسبب الرفض أو الانسحاب والخطوة التالية، وراجع التحويل أسبوعيا، وحسن الرسالة من ملاحظات المرشحين. سرعة استجابة المؤسس جزء من تجربة المرشح. قد يستغرق البحث أشهرا، لكن خفض المعيار لإنهاء القلق قد يكلف الفريق الصغير أكثر كثيرا من المقعد الشاغر.",
      ],
      advice: [
        "اكتب معايير الدور الضرورية قبل البحث عن المرشحين.",
        "اطلب من أقوى أشخاص شبكتك مباشرة ثم اطلب من كل واحد ترشيحات.",
        "اجعل الرسالة محددة حول المشكلة والملكية والتحدي الهندسي.",
        "خصص إيقاعا أسبوعيا للتواصل وقس معدل الاستجابة لكل قناة.",
      ],
      takeaways: [
        "المهندس الأول يشكل الشركة لا قاعدة الشفرة فقط.",
        "المعايير الواضحة تحمي مستوى التوظيف من العجلة والانطباع اللحظي.",
        "الشبكة الشخصية غالبا أقوى مصدر لأول التعيينات.",
        "يحتاج التوظيف إلى انضباط الرسالة وإدارة المسار مثل المبيعات.",
      ],
    },
  },
  "Organic Startup Ideas": {
    fa: {
      paragraphs: [
        "ایده خوب استارتاپی لزوماً از جلسه ایده‌پردازی یا بررسی فهرست صنایع داغ بیرون نمی‌آید. اغلب از اصطکاکی می‌آید که سازنده در زندگی خودش لمس کرده است: کاری که هر روز با راه‌حل بد انجام می‌شود، ابزاری که باید وجود داشته باشد اما ندارد، یا رفتاری تازه که محصولات موجود هنوز برایش ساخته نشده‌اند. مزیت این نقطه شروع ساده است؛ لازم نیست وجود مسئله را حدس بزنی، چون خودت کاربر اولیه‌ای.",
        "در مقابل، ایده‌ای که از دور برای گروهی ناآشنا طراحی می‌شود به قضاوت بیشتری نیاز دارد. ممکن است بازار واقعی باشد، اما بنیان‌گذار درد، زبان و اولویت‌های آن آدم‌ها را نمی‌شناسد و به‌آسانی چیزی معقول اما بی‌مصرف می‌سازد. اگر در یک حوزه تجربه عمیق نداری، پیش از محصول باید با مشاهده، کار میدانی و تعهد واقعی مشتری فاصله دانشت را کم کنی.",
        "مانع اصلی دیدن ایده‌های ارگانیک، عادت کردن به خرابی‌های روزمره است. مردم workaround می‌سازند، چند ابزار را به هم می‌دوزند و هزینه ناکارآمدی را طبیعی فرض می‌کنند. تمرین بنیان‌گذار این است که یک هفته اصطکاک‌ها را ثبت کند: کجا فایل را دوباره وارد کردی، برای گرفتن پاسخ به چه کسی پیام دادی، کدام مرحله فقط به حافظه یک نفر وابسته بود، و برای چه کاری آرزو کردی محصول بهتری وجود داشت.",
        "نسخه اول چنین ایده‌ای معمولاً به‌اندازه یک «شرکت بزرگ» جدی به نظر نمی‌رسد. شاید یک ابزار کوچک برای خودت، افزونه‌ای برای چند همکار یا پروژه‌ای باشد که دیگران اسباب‌بازی می‌نامند. این کوچکی الزاماً ضعف نیست؛ می‌تواند نشانه این باشد که بازار هنوز زبان آماده‌ای برای مسئله ندارد. معیار بهتر از ظاهر حرفه‌ای این است که آیا چند کاربر مشخص پس از امتحان کردن، دوباره برمی‌گردند یا نبود محصول را حس می‌کنند.",
        "البته تجربه شخصی به‌تنهایی اثبات بازار نیست. بعد از ساخت نسخه‌ای که مسئله خودت را حل می‌کند، باید حلقه‌های نزدیک را آزمایش کنی: چه کسانی همین درد را دارند، چند بار رخ می‌دهد، امروز چگونه حلش می‌کنند و برای حذفش چه هزینه‌ای می‌پردازند. ایده زمانی از پروژه شخصی به فرصت کسب‌وکار نزدیک می‌شود که درد در گروهی روشن تکرار شود و محصول بدون توضیح طولانی ارزشش را نشان دهد.",
        "روش اجرایی این است که کمتر نقش «ایده‌پرداز استارتاپ» را بازی کنی و بیشتر سازنده‌ای باشی که خرابی‌ها را برطرف می‌کند. یک اصطکاک واقعی را انتخاب کن، کوچک‌ترین ابزار مفید را بساز، استفاده خودت و چند کاربر مشابه را مشاهده کن و فقط بعد درباره بازار بزرگ‌تر تصمیم بگیر. شرکت می‌تواند پیامد حل پیگیرانه یک مسئله باشد؛ لازم نیست از روز اول ظاهر یک شرکت را داشته باشد.",
      ],
      advice: [
        "برای هفت روز، هر workaround، ورود دستی داده و انتظار تکراری را در یک فهرست اصطکاک ثبت کن.",
        "مسئله‌ای را انتخاب کن که خودت دست‌کم هفتگی تجربه می‌کنی و بتوانی نسخه‌ای مفید از راه‌حلش بسازی.",
        "نسخه اول را به پنج کاربر شبیه خودت بده و بازگشت داوطلبانه آن‌ها را بسنج.",
        "از کاربران بپرس امروز این کار را چگونه انجام می‌دهند و حذف مشکل چه زمان یا پولی برایشان آزاد می‌کند.",
        "تا پیش از مشاهده استفاده تکراری، برای بازار بزرگ، برند کامل یا سازمان سنگین هزینه نکن.",
      ],
      takeaways: [
        "ایده ارگانیک از مسئله‌ای می‌آید که بنیان‌گذار آن را از نزدیک می‌شناسد.",
        "workaroundهای عادی‌شده معدن مسئله‌های واقعی‌اند.",
        "کوچک یا اسباب‌بازی به نظر رسیدن نسخه اول، به‌تنهایی علامت بدی نیست.",
        "استفاده تکراری شواهد قوی‌تری از تحسین شفاهی است.",
        "تجربه شخصی نقطه شروع است و باید با رفتار کاربران مشابه اعتبارسنجی شود.",
        "پیش از ساختن ظاهر شرکت، یک چیز واقعاً مفید بساز.",
      ],
    },
    en: {
      paragraphs: [
        "Strong startup ideas often come from friction the founder has personally experienced, not from a brainstorming exercise about attractive markets. A missing tool, a repeated workaround, or a new behavior poorly served by existing products gives the builder an important advantage: the problem is observed rather than imagined, and the founder can be the first demanding user.",
        "Familiarity can also hide these opportunities. People normalize manual steps and stitch together inadequate tools until the waste becomes invisible. Keep a friction log, choose one recurring problem you can solve, and build the smallest version that is useful to you. Do not reject it merely because outsiders call it a toy; an unimpressive starting shape may explain why the opportunity has been overlooked.",
        "Personal need is a starting signal, not proof of a market. Put the tool in front of people with the same problem and watch whether they return without persuasion, abandon their workaround, or pay to remove the pain. Expand only when repeated behavior shows that the problem travels beyond you. Build usefulness first; let the company emerge from persistent demand.",
      ],
      advice: [
        "Record recurring workarounds and manual handoffs for one week.",
        "Build the smallest tool that solves one problem you personally face.",
        "Test it with five similar users and measure voluntary return behavior.",
      ],
      takeaways: [
        "Lived problems are safer starting points than imagined demand.",
        "A toy-like first version can still reveal an overlooked opportunity.",
        "Repeated use matters more than verbal enthusiasm.",
        "Validate personal need with the behavior of similar users.",
      ],
    },
    ar: {
      paragraphs: [
        "تأتي أفكار قوية للشركات الناشئة غالبا من احتكاك اختبره المؤسس بنفسه، لا من جلسة عصف ذهني عن الأسواق الجذابة. أداة مفقودة، أو حل يدوي متكرر، أو سلوك جديد لا تخدمه المنتجات الحالية تمنح الباني ميزة مهمة: المشكلة ملاحظة وليست متخيلة، ويمكن أن يكون المؤسس أول مستخدم شديد المتطلبات.",
        "لكن الاعتياد قد يخفي هذه الفرص. يطبع الناس الخطوات اليدوية ويربطون أدوات ضعيفة حتى تصبح الهدر غير مرئي. سجل الاحتكاكات لأسبوع، واختر مشكلة متكررة تستطيع حلها، وابن أصغر نسخة مفيدة لك. لا ترفضها لأن الآخرين يسمونها لعبة؛ فقد يفسر شكلها الصغير لماذا لم ينتبه أحد إلى الفرصة.",
        "الحاجة الشخصية إشارة بداية وليست إثباتا للسوق. ضع الأداة أمام أشخاص يواجهون المشكلة نفسها، وراقب هل يعودون من دون إقناع، أو يتركون الحل القديم، أو يدفعون لإزالة الألم. توسع فقط عندما يثبت السلوك المتكرر أن المشكلة تتجاوزك. ابن المنفعة أولا، ودع الشركة تنشأ من الطلب المستمر.",
      ],
      advice: [
        "سجل الحلول الالتفافية والتسليمات اليدوية المتكررة مدة أسبوع.",
        "ابن أصغر أداة تحل مشكلة تواجهها أنت شخصيا.",
        "اختبرها مع خمسة مستخدمين مشابهين وقس العودة الطوعية.",
      ],
      takeaways: [
        "المشكلات المعاشة نقطة بداية أكثر أمانا من الطلب المتخيل.",
        "قد تكشف النسخة التي تبدو كلعبة فرصة أغفلها الآخرون.",
        "الاستخدام المتكرر أهم من الحماس الكلامي.",
        "تحقق من حاجتك الشخصية عبر سلوك مستخدمين مشابهين.",
      ],
    },
  },
  "How to Do Great Work": {
    fa: {
      paragraphs: [
        "کار بزرگ معمولاً با اعلام یک هدف پرزرق‌وبرق شروع نمی‌شود؛ با پیدا کردن کاری آغاز می‌شود که هم برایش استعداد داری و هم آن‌قدر به آن علاقه‌مندی که سؤال‌هایش رهایت نمی‌کنند. برای بنیان‌گذار، این یعنی انتخاب مسئله‌ای که تماس طولانی با آن انرژی می‌دهد، نه بازاری که فقط در اسلاید جذاب است. اندازه فرصت مهم است، اما علاقه عمیق همان سوختی است که اجازه می‌دهد سال‌ها جزئیات خسته‌کننده را جدی بگیری.",
        "این انتخاب را نمی‌توان فقط با فکر کردن پشت میز انجام داد. شناخت توانایی و علاقه از پروژه‌های واقعی می‌آید: چیزی بساز، با مسئله‌ای سخت درگیر شو و ببین کدام بخش تو را به ادامه‌دادن می‌کشاند. به‌جای برنامه ده‌ساله‌ای که بر دانسته‌های امروز قفل شده، در هر مرحله کاری را انتخاب کن که جالب است و گزینه‌های آینده را بیشتر می‌کند. مسیر خوب اغلب از چند تجربه نزدیک به هم شکل می‌گیرد، نه از یک تصمیم قطعی و زودهنگام.",
        "پس از انتخاب میدان، پروژه باید کمی فراتر از محدوده امن باشد. کار مهم از حل مسئله‌ای شناخته‌شده با دستورالعمل آماده بیرون نمی‌آید؛ از دیدن شکاف‌ها، ناهماهنگی‌ها و پرسش‌هایی می‌آید که دیگران عادی فرض کرده‌اند. دفترچه‌ای از سؤال‌ها و چیزهای عجیب نگه دار. هر بار که داده، رفتار کاربر یا منطق محصول با توضیح رایج جور نیست، آن را به‌عنوان سرنخ ثبت کن، نه مزاحمت.",
        "سخت‌کوشی لازم است، اما فرسودگی معیار جدیت نیست. کار فکری باکیفیت به بازه‌های بدون وقفه، خواب کافی و فاصله‌ای نیاز دارد که ذهن بتواند ارتباط‌ها را بسازد. چند ساعت تمرکز واقعی معمولاً از یک روز پر از جلسه و پیام ارزشمندتر است. تقویم باید از مهم‌ترین کار محافظت کند و کارهای اداری را دور آن بچیند؛ اگر انرژی شناختی تمام شود، طولانی‌تر ماندن فقط کیفیت تصمیم را پایین می‌آورد.",
        "اولین نسخه‌ها احتمالاً ناقص یا حتی کمی شرم‌آورند. کمال‌گرایی اگر انتشار و برخورد با واقعیت را عقب بیندازد، شکل محترمانه تعلل است. خروجی کوچک را زود در معرض نقد دقیق بگذار، اما هر بازخوردی را برابر ندان: به نقد کسی وزن بده که مسئله را می‌فهمد و می‌تواند دقیق بگوید چه چیزی کار نمی‌کند. سپس چرخه ساختن، دیدن و اصلاح‌کردن را کوتاه نگه دار.",
        "در نهایت، اصالت را نمی‌توان مستقیم طراحی کرد. اگر مسئله‌ای واقعی را عمیق بفهمی، استاندارد خودت را بالا ببری و بارها کار را اصلاح کنی، روش متمایز به‌تدریج ظاهر می‌شود. برای یک تیم، ترجمه عملی این حرف ساده است: میدان درست را انتخاب کن، سؤال‌های زنده را ثبت کن، زمان تمرکز را حفظ کن و هر هفته چیزی تولید کن که بتوان آن را با واقعیت سنجید.",
      ],
      advice: [
        "فهرستی از پروژه‌هایی بنویس که هم در آن‌ها توانایی نشان داده‌ای و هم بدون اجبار به آن‌ها برمی‌گردی.",
        "یک پروژه بلندپروازانه انتخاب کن که در چهار هفته بتوان اولین خروجی قابل نقد آن را ساخت.",
        "برای سؤال‌ها، ناهماهنگی‌ها و رفتارهای غیرمنتظره کاربر یک دفترچه زنده نگه دار.",
        "در تقویم هفتگی حداقل سه بازه بدون جلسه برای مهم‌ترین کار فکری محافظت کن.",
        "هر هفته یک خروجی را به فردی مطلع نشان بده و یک اصلاح مشخص را تا چرخه بعد تمام کن.",
      ],
      takeaways: [
        "بهترین میدان کار در تقاطع توانایی واقعی، علاقه عمیق و امکان اثرگذاری قرار دارد.",
        "شناخت مسیر از پروژه واقعی می‌آید، نه فقط خودشناسی و برنامه‌ریزی.",
        "سؤال‌ها و ناهماهنگی‌های کوچک می‌توانند ورودی ایده‌های مهم باشند.",
        "ریتم پایدار تمرکز از ساعت‌های طولانی و فرساینده ارزشمندتر است.",
        "نسخه ناقص و قابل نقد، از کمالی که هرگز منتشر نمی‌شود مفیدتر است.",
        "تمایز نتیجه فهم عمیق و اصلاح مداوم است، نه تلاش برای متفاوت به‌نظررسیدن.",
      ],
    },
    en: {
      paragraphs: [
        "Great work begins by finding a field where real aptitude meets sustained interest. For a founder, that means choosing a problem whose details remain compelling after the market narrative loses its novelty. The choice is discovered through projects, not introspection alone: build things, notice which questions pull you back, and favor steps that preserve valuable future options.",
        "Once the field is chosen, work slightly beyond the comfortable edge. Keep track of anomalies, awkward user behavior, and questions that standard explanations dismiss. These are often better inputs than a polished roadmap. Protect uninterrupted time for the hardest work, while treating sleep and recovery as parts of judgment rather than rewards after exhaustion.",
        "Early versions will be imperfect, so shorten the loop between making and informed criticism. Publish something concrete, seek feedback from people who understand the problem, and complete a specific revision. Originality is rarely produced by trying to look original; it emerges when a team understands a worthwhile problem deeply and keeps raising the standard of its work.",
      ],
      advice: [
        "List projects that combine demonstrated ability with voluntary, recurring interest.",
        "Choose an ambitious project with a critique-ready output possible within four weeks.",
        "Protect three meeting-free blocks each week for the most important work.",
      ],
      takeaways: [
        "Use real projects to discover the intersection of aptitude and interest.",
        "Treat anomalies and unanswered questions as valuable leads.",
        "Sustainable focus beats performative overwork.",
        "Concrete output and informed criticism create progress.",
      ],
    },
    ar: {
      paragraphs: [
        "يبدأ العمل العظيم بالعثور على مجال تلتقي فيه القدرة الحقيقية باهتمام مستمر. بالنسبة إلى المؤسس، يعني ذلك اختيار مشكلة تبقى تفاصيلها جذابة بعد أن تفقد قصة السوق بريقها. يُكتشف هذا الاختيار عبر المشاريع لا التأمل وحده: ابن أشياء، ولاحظ الأسئلة التي تعيدك إليها، واختر خطوات تحفظ خيارات مستقبلية مفيدة.",
        "بعد اختيار المجال، اعمل قليلا خارج حدود الراحة. سجل التناقضات وسلوك المستخدم الغريب والأسئلة التي تتجاهلها التفسيرات المعتادة؛ فهي غالبا مدخلات أفضل من خارطة طريق مصقولة. احم وقتا متصلا للعمل الأصعب، واعتبر النوم والتعافي جزءا من جودة الحكم لا مكافأة بعد الإنهاك.",
        "ستكون النسخ الأولى ناقصة، لذلك قصّر الحلقة بين الصنع والنقد المطلع. انشر شيئا ملموسا، واطلب ملاحظات ممن يفهم المشكلة، وأنجز تعديلا محددا. لا تأتي الأصالة غالبا من محاولة الظهور بشكل مختلف؛ بل تظهر عندما يفهم الفريق مشكلة جديرة بعمق ويرفع مستوى عمله باستمرار.",
      ],
      advice: [
        "اكتب قائمة بمشاريع تجمع بين قدرة أثبتها واهتمام تعود إليه طوعا.",
        "اختر مشروعا طموحا يمكن إنتاج نسخة قابلة للنقد منه خلال أربعة أسابيع.",
        "احم ثلاث فترات خالية من الاجتماعات أسبوعيا لأهم عمل.",
      ],
      takeaways: [
        "استخدم المشاريع الحقيقية لاكتشاف تقاطع القدرة والاهتمام.",
        "عامل التناقضات والأسئلة المفتوحة كإشارات ثمينة.",
        "التركيز المستدام أفضل من العمل المفرط الاستعراضي.",
        "الإنتاج الملموس والنقد المطلع يصنعان التقدم.",
      ],
    },
  },
  "The Refragmentation": {
    fa: {
      paragraphs: [
        "وقتی شرکت‌ها بزرگ می‌شوند، لایه‌های هماهنگی و جلسه‌ها زیاد می‌شود و تمرکز از بین می‌رود. ایده اصلی این مقاله این است که فناوری و بازار دوباره امکان می‌دهند گروه‌های کوچک، مستقل و متخصص کارهای ارزشمند بسازند.",
        "برای بنیان‌گذار، این به معنی کوچک نگه‌داشتن مصنوعی تیم نیست؛ یعنی هر گروه باید مسئله، کاربر و معیار خودش را روشن ببیند. تیمی که برای هر تصمیم منتظر چند لایه تأیید است، سرعت یادگیری را با اندازه سازمان معاوضه کرده است.",
        "تفکیک درست، نیازمند رابط‌های شفاف است. هدف‌ها و APIهای سازمانی باید روشن باشند، اما روش رسیدن به نتیجه را تا حد ممکن به تیم نزدیک مسئله بسپارید. استقلال بدون شفافیت به جزیره‌سازی، و شفافیت بدون استقلال به بوروکراسی منجر می‌شود.",
        "این رویکرد برای محصول هم کاربرد دارد: به جای نقشه راهی که همه‌چیز را همزمان پوشش دهد، چند مسئله محدود را انتخاب کنید و تیمی کوچک را مالک نتیجه کنید. هر چرخه باید با شواهد کاربر و یک تصمیم مشخص تمام شود.",
        "معیار موفقیت، تعداد تیم‌ها یا نمودار سازمانی نیست؛ تعداد یادگیری‌های معتبر در هر ماه است. اگر تقسیم کار باعث نزدیک‌تر شدن سازنده به کاربر و کوتاه‌تر شدن حلقه بازخورد شود، سازمان واقعا سبک‌تر شده است.",
      ],
      takeaways: ["مسئله و معیار هر تیم را یک‌صفحه‌ای و روشن بنویس.", "تأییدهای غیرضروری را حذف و مالکیت نتیجه را نزدیک کاربر نگه دار.", "رابط‌های بین تیمی را مستند کن، اما روش اجرا را آزاد بگذار.", "هر چرخه را با یک آزمایش و تصمیم قابل مشاهده ببند.", "سبک‌بودن را با سرعت یادگیری بسنج، نه با تعداد افراد."],
    },
    en: { paragraphs: ["As companies grow, coordination layers and meetings can consume the attention that made the product good. The essay argues that technology and markets again let small, focused groups build valuable things.", "For a founder, this is not a fetish for staying tiny. Each group should own a clear problem, user, and measure. Waiting for several layers of approval trades learning speed for organizational size.", "Separation only works with clear interfaces: goals, responsibilities, and handoffs are explicit, while the path to the result stays with the team closest to the problem."], takeaways: ["Give every team one clear problem and measure.", "Remove approvals that do not improve decisions.", "Document interfaces while preserving local autonomy."] },
    ar: { paragraphs: ["مع نمو الشركات، قد تستهلك طبقات التنسيق والاجتماعات الانتباه الذي صنع المنتج. تجادل المقالة بأن التقنية والأسواق تتيحان مجددا لفرق صغيرة ومركزة بناء أشياء قيّمة.", "هذا لا يعني تمجيد الصغر؛ بل أن يمتلك كل فريق مشكلة ومستخدما ومقياسا واضحا. انتظار موافقات متعددة يستبدل سرعة التعلم بحجم المنظمة.", "ينجح التقسيم مع واجهات واضحة: الأهداف والمسؤوليات والتسليمات محددة، بينما تبقى طريقة التنفيذ بيد الفريق الأقرب إلى المشكلة."], takeaways: ["امنح كل فريق مشكلة ومقياسا واحدا واضحا.", "أزل الموافقات التي لا تحسن القرار.", "وثّق الواجهات مع الحفاظ على استقلالية التنفيذ."] },
  },
  "The Bus Ticket Theory of Genius": {
    fa: { paragraphs: ["«بلیت اتوبوس» در عنوان مقاله پل گراهام به وقت‌های کوتاه بین کارها اشاره ندارد. او از کسانی حرف می‌زند که بلیت‌های قدیمی را با اشتیاق جمع می‌کنند و تفاوت‌های ظریفشان را می‌شناسند، بی‌آنکه دنبال اعتبار یا درآمد باشند. این مثال راهی است برای توضیح نوعی علاقه عمیق و بی‌چشمداشت.", "به نظر گراهام، توانایی طبیعی و پشتکار برای کار بزرگ کافی نیستند. کنجکاوی وسواس‌گونه درباره موضوعی مشخص هم اهمیت دارد: علاقه‌ای که آدم را حتی وقتی پاداشی در کار نیست، به دنبال کردن جزئیات وادار می‌کند. چنین علاقه‌ای می‌تواند نیروی پیگیری را از درون تأمین کند؛ اما صرف علاقه داشتن به هر چیزی به معنای کشف مهم نیست.", "تفاوت تعیین‌کننده در این است که موضوعِ این کنجکاوی اثرگذار باشد. تشخیص این موضوع از پیش آسان نیست، چون مسیرهای تازه اغلب در ابتدا بی‌اهمیت به نظر می‌رسند. گراهام ساختن چیزی به جای صرفاً مصرف کردن، دشوار بودن مسئله و تناسب آن با توانایی فرد را نشانه‌هایی امیدوارکننده می‌داند، نه آزمونی قطعی برای انتخاب موضوع.", "نمونه‌هایی که او از داروین و رامانوجان می‌آورد، یادآور می‌شوند که کشف همیشه از نقشه‌ای روشن آغاز نمی‌شود. کسی ممکن است از سر علاقه به جزئیاتی توجه کند که دیگران نادیده می‌گیرند و بعدها همان جزئیات راه تازه‌ای باز کنند. نمی‌شود این فرایند را به نسخه‌ای فوری برای موفقیت تبدیل کرد.", "پیگیری کنجکاوی ریسک دارد. بعضی مسیرها به نتیجه مهمی نمی‌رسند و حتی ارزش یک علاقه ممکن است با زمان تغییر کند. انتخاب چند علاقه واقعی و دیدن اینکه کدام‌یک ظرفیت پیشرفت دارد می‌تواند کمک کند، اما پراکندگی بیش از حد هم مانع عمیق شدن می‌شود.", "برای خواننده‌ای که محصول یا کسب‌وکار می‌سازد، برداشت عملی این است: کنار هدف‌های جاری، به مسئله‌ای که واقعاً شما را کنجکاو می‌کند فرصت بررسی عمیق بدهید. پرسش، مشاهده و نمونه اولیه را ثبت کنید؛ سپس با شواهد واقعی بسنجید آیا آن علاقه به چیزی مفید برای دیگران می‌رسد. این پیشنهاد، برداشتی کاربردی از مقاله است، نه وعده‌ای درباره نبوغ."], takeaways: ["فهرست کنجکاوی‌هایی را بنویس که بدون پاداش فوری هم به آن‌ها برمی‌گردی.", "برای یکی از آن‌ها مسئله‌ای مشخص انتخاب کن و جزئیاتش را عمیق بررسی کن.", "به جای مصرف صرف محتوا، یک پرسش، آزمایش یا نمونه اولیه بساز.", "اهمیت مسئله را با شواهد و گفت‌وگو با افراد درگیر بسنج، نه فقط با هیجان خودت.", "برای مسیرهای بی‌نتیجه جا بگذار و پیش از پراکنده شدن میان چند پروژه، آموخته‌ها را مرور کن."] },
    en: { paragraphs: ["The bus tickets in Paul Graham's title are not a metaphor for using spare minutes. They refer to collectors who care deeply about tiny distinctions in old tickets without seeking status or money. Graham uses them to describe an intense, disinterested interest in a subject.", "His argument adds this interest to ability and determination as an ingredient of great work. Curiosity can pull someone through difficult details that mere ambition would overlook. The important qualification is that the subject must matter; fascination alone does not make a discovery valuable.", "Which interests matter is hard to know beforehand. Graham suggests that creating rather than only consuming, working on a difficult problem, and following a genuine aptitude are useful clues, not guarantees. His examples show how apparently unpromising paths can become fruitful only after sustained attention.", "There is real risk: some interests lead nowhere, and spreading effort across too many projects can prevent depth. For a builder, a practical interpretation is to make room for a compelling question, investigate it seriously, and test whether the resulting work helps anyone. That is an application of the essay, not a formula for genius."], takeaways: ["Notice which questions keep drawing you back without an immediate reward.", "Choose one difficult question and investigate its details deeply.", "Create an experiment or prototype instead of only consuming related material.", "Test whether the subject matters to others, while accepting that some paths will fail."] },
    ar: { paragraphs: ["تذاكر الحافلة في عنوان مقال بول غراهام ليست استعارة لاستغلال الدقائق المتفرقة. إنه يتحدث عن هواة يهتمون بفروق دقيقة بين التذاكر القديمة دون طلب شهرة أو مال. يستخدم هذا المثال لشرح اهتمام عميق بموضوع لذاته.", "يضيف غراهام هذا الفضول إلى القدرة والمثابرة بوصفه عنصرا قد يساعد على إنجاز عمل مهم. فالاهتمام الحقيقي يدفع صاحبه إلى تتبع تفاصيل قد يتجاهلها الطموح المجرد. لكن الشرط الحاسم هو أن يكون للموضوع أهمية؛ فالشغف وحده لا يجعل كل اكتشاف ذا قيمة.", "يصعب معرفة المسارات المهمة مسبقا. يقترح المقال إشارات لا ضمانات: أن تبتكر شيئا بدل الاكتفاء بالاستهلاك، وأن تتعامل مع مسألة صعبة تناسب قدراتك. قد يبدو مسار الاكتشاف غير واعد في بدايته، ولا تظهر قيمته إلا بعد متابعة طويلة.", "تبقى المخاطرة حقيقية: بعض الاهتمامات لا تثمر، والتشتت بين مشاريع كثيرة يمنع التعمق. وبالنسبة لمن يبني منتجا، يمكن تخصيص وقت لسؤال يثير فضوله فعلا، ودراسته بجدية، ثم اختبار نفع ما ينتج عنه للآخرين. هذا تطبيق عملي للفكرة، وليس وصفة مضمونة للعبقرية."], takeaways: ["لاحظ الأسئلة التي تعود إليها حتى بلا مكافأة قريبة.", "اختر سؤالا صعبا واحدا وتعمق في تفاصيله.", "أنشئ تجربة أو نموذجا أوليا بدلا من الاكتفاء بقراءة ما كُتب عنه.", "اختبر أهمية الموضوع للآخرين وتقبل احتمال ألا تنجح بعض المسارات."] }
  },
  "Your Startup Is Probably Dead On Arrival": {
    fa: {
      paragraphs: [
        "عنوان این مقاله عمداً تند است، اما مسئله‌ای که مطرح می‌کند بیشتر از مرگ ناگهانی درباره فرسوده شدن بی‌سر و صدای فرض‌هاست. ممکن است شرکتی هنوز محصول، مشتری و تیم داشته باشد، اما بازار اطرافش عوض شده باشد و برنامه‌ای که زمانی منطقی بوده دیگر بهترین مسیر نباشد.",
        "Steve Blank با روایت بنیان‌گذاری شروع می‌کند که چند سال روی یک مسئله فنی پیچیده کار کرده بود. در این فاصله، رقبای تازه، بازارهای مجاور و مسیرهای تازه سرمایه‌گذاری شکل گرفته بودند. چیزی که برای او مزیت متمایزکننده به نظر می‌رسید، در محیط جدید دیگر همان وزن قبلی را نداشت؛ در عین حال، دارایی‌های واقعی شرکت هنوز می‌توانستند در یک کاربرد یا بازار تازه ارزش بسازند.",
        "نکته اصلی این نیست که هر تیمی باید با دیدن یک روند جدید فوراً pivot کند. نکته این است که هیچ تیمی حق ندارد برنامه‌اش را حقیقتی ثابت فرض کند. هر چند وقت یک‌بار باید از کار روزانه فاصله گرفت و پرسید در فناوری، رفتار مشتری، اقتصاد، رقابت و مسیر توزیع چه چیزی تغییر کرده است.",
        "هوش مصنوعی این بازنگری را فوری‌تر کرده است. هزینه و سرعت ساخت نرم‌افزار تغییر کرده، تعداد کمتری از آدم‌ها می‌توانند خروجی بیشتری بسازند و یک MVP دیگر به‌تنهایی نشانه توان فنی تیم نیست. حالا گلوگاه بیشتر در انتخاب مسئله، تشخیص سیگنال مشتری، طراحی آزمون و پیدا کردن مسیر توزیع قرار دارد.",
        "این تغییر فقط به ابزار توسعه مربوط نیست. وقتی نرم‌افزار از نمایش اطلاعات به انجام دادن کار حرکت می‌کند، باید دوباره به محصول، تجربه کاربر و مدل قیمت‌گذاری نگاه کرد. شاید مشتری برای دیدن داشبورد پول ندهد، اما برای حل شدن یک کار مشخص پول بدهد. این پرسش برای همه یک جواب ندارد، ولی نپرسیدن آن خطرناک است.",
        "مقاله بین هزینه‌های گذشته هم تفاوت می‌گذارد. دانش عمیق حوزه، رابطه با مشتری، داده اختصاصی، مجوزهای سخت‌به‌دست‌آمده و اتصال‌های فیزیکی ممکن است دارایی باشند. در مقابل، بخشی از کد، roadmap، ساختار تیم یا قیمت‌گذاری که برای دنیای قدیمی ساخته شده، شاید دیگر مزیت نباشد و فقط تصمیم‌گیری را سنگین کند.",
        "تمرین سخت اما مفید این است: اگر امروز، با ابزارها و شرایط امروز، از صفر شروع می‌کردیم، چه چیزی می‌ساختیم؟ پاسخ قرار نیست همیشه به کنار گذاشتن کار قبلی منجر شود. اما کمک می‌کند بین چیزهایی که باید حفظ شوند و چیزهایی که فقط به‌خاطر هزینه گذشته نگه داشته شده‌اند فرق بگذاریم. گاهی نجات شرکت در ادامه دادن نیست؛ در دیدن دوباره آن است.",
      ],
      advice: [
        "هر فصل یک جلسه بازنگری بدون دفاع از roadmap برگزار کن و پنج تغییر مهم بازار، فناوری و مشتری را روی یک صفحه بنویس.",
        "دارایی‌های واقعی را از هزینه‌های گذشته جدا کن: رابطه، دانش حوزه و داده اختصاصی را با کد قدیمی یا فرایند سنگین یکی نگیر.",
        "یک مسئله را با چند پیام، مسیر تجربه یا مدل قیمت‌گذاری کوچک و موازی آزمایش کن؛ سرعت ساخت باید به سرعت یادگیری وصل باشد.",
        "به‌جای شمردن قابلیت‌ها، نتیجه‌ای را که مشتری می‌خرد تعریف کن و بسنج محصول چقدر سریع‌تر به آن نتیجه می‌رسد.",
        "اگر مسیر فعلی بدون تغییر بیرونی به نقطه پایدار نمی‌رسد، تاریخ مشخصی برای تصمیم درباره تمرکز، کاهش هزینه، تغییر بازار یا جذب سرمایه بگذار.",
      ],
      takeaways: [
        "برنامه کسب‌وکار سند مقدس نیست؛ فرضیه‌ای است که باید مرتب با واقعیت مقایسه شود.",
        "در عصر هوش مصنوعی، قضاوت، شناخت مشتری و توزیع از حجم کدنویسی مهم‌تر شده‌اند.",
        "هزینه گذشته فقط وقتی ارزشمند است که در بازار امروز مزیت بسازد.",
        "محصول را بر اساس نتیجه‌ای که مشتری می‌خواهد بازبینی کن، نه تعداد صفحه‌ها و قابلیت‌ها.",
        "بازنگری زودهنگام گزینه‌های بیشتری برای اصلاح مسیر باقی می‌گذارد.",
      ],
    },
    en: {
      paragraphs: [
        "The title is deliberately severe, but the article is really about assumptions becoming obsolete without the team noticing. A company can still have a product, customers, and a capable team while the market around it has changed enough to invalidate the original plan.",
        "Steve Blank uses the story of a founder who spent years on a difficult technical problem. During that time, new competitors, adjacent markets, and new funding patterns appeared. The company still had valuable assets, but the opportunity was no longer exactly the one it had started to pursue.",
        "The lesson is not that every startup should pivot whenever a new trend appears. It is that a plan must remain a hypothesis. Founders need regular distance from execution to inspect changes in technology, customer behavior, economics, competition, and distribution.",
        "AI has moved the bottleneck. Software can be built faster and with fewer people, so an MVP is no longer strong evidence of technical ability. The harder questions are now judgment questions: which problem matters, what outcome customers want, which test will teach the team something, and how the product reaches users.",
        "The practical exercise is uncomfortable but clarifying: if the company started today with today’s tools and market, what would it build? The answer may preserve domain knowledge, customer relationships, proprietary data, or physical integrations while replacing an old roadmap, team shape, or pricing model.",
      ],
      advice: [
        "Run a quarterly review that begins with market, technology, and customer changes rather than defending the roadmap.",
        "Separate durable assets such as relationships and domain knowledge from code and processes that only reflect past constraints.",
        "Test several messages, workflows, or pricing ideas in small parallel experiments and connect build speed to learning speed.",
        "Define the customer outcome you are paid to create, not only the features your product contains.",
        "Set a decision date for focus, cost reduction, market change, or fundraising if the current path cannot reach sustainability.",
      ],
      takeaways: [
        "A business plan is a hypothesis, not a permanent fact.",
        "In the AI era, judgment, customer insight, and distribution can matter more than coding volume.",
        "Past investment matters only when it creates an advantage in today’s market.",
        "Review the product around the outcome customers buy, not the screens they use.",
        "Early reassessment leaves more options open.",
      ],
    },
    ar: {
      paragraphs: [
        "العنوان قاس عمدا، لكن المقال يتحدث في الحقيقة عن تقادم الافتراضات من دون أن يلاحظ الفريق ذلك. قد تملك الشركة منتجا وعملاء وفريقا جيدا، بينما تغير السوق من حولها بما يكفي لجعل الخطة الأصلية أقل ملاءمة.",
        "يبدأ Steve Blank بقصة مؤسس أمضى سنوات في مشكلة تقنية صعبة. خلال تلك السنوات ظهر منافسون جدد وأسواق مجاورة وأنماط تمويل مختلفة. بقيت لدى الشركة أصول مهمة، لكن الفرصة لم تعد هي نفسها التي بدأت من أجلها.",
        "الدرس ليس أن تغير كل شركة ناشئة مسارها كلما ظهر اتجاه جديد. الدرس أن الخطة يجب أن تبقى فرضية. يحتاج المؤسسون إلى الابتعاد دوريا عن التنفيذ لفحص ما تغير في التقنية وسلوك العملاء والاقتصاد والمنافسة والتوزيع.",
        "لقد نقل الذكاء الاصطناعي عنق الزجاجة. أصبح بناء البرمجيات أسرع وبعدد أقل من الأشخاص، ولذلك لم يعد النموذج الأولي وحده دليلا قويا على القدرة التقنية. الأسئلة الأصعب تتعلق بالحكم: أي مشكلة مهمة، وما النتيجة التي يشتريها العميل، وما الاختبار الذي سيعلم الفريق شيئا، وكيف يصل المنتج إلى المستخدمين.",
        "التمرين العملي المزعج لكنه واضح هو: لو بدأت الشركة اليوم، بأدوات وسوق اليوم، فماذا كانت ستبني؟ قد يحافظ الجواب على معرفة المجال وعلاقات العملاء والبيانات الخاصة والتكاملات المادية، لكنه يستبدل خارطة طريق أو هيكل فريق أو طريقة تسعير قديمة.",
      ],
      advice: [
        "اعقد مراجعة فصلية تبدأ بما تغير في السوق والتقنية والعملاء، لا بالدفاع عن خارطة الطريق.",
        "افصل الأصول الدائمة مثل العلاقات ومعرفة المجال عن الشفرة والعمليات التي تعكس قيود الماضي فقط.",
        "اختبر رسائل ومسارات استخدام وأسعارا متعددة في تجارب صغيرة ومتوازية، واربط سرعة البناء بسرعة التعلم.",
        "حدد النتيجة التي يدفع العميل مقابلها، لا عدد الميزات الموجودة في المنتج فقط.",
        "ضع موعدا لاتخاذ قرار بشأن التركيز أو خفض التكلفة أو تغيير السوق أو التمويل إذا لم يستطع المسار الحالي الوصول إلى الاستدامة.",
      ],
      takeaways: [
        "خطة العمل فرضية وليست حقيقة دائمة.",
        "في عصر الذكاء الاصطناعي قد يصبح الحكم وفهم العميل والتوزيع أهم من حجم البرمجة.",
        "لا تكون الاستثمارات السابقة مفيدة إلا إذا صنعت ميزة في سوق اليوم.",
        "راجع المنتج حول النتيجة التي يشتريها العميل، لا حول الشاشات التي يراها.",
        "المراجعة المبكرة تترك خيارات أكثر لتصحيح المسار.",
      ],
    },
  },
  "The Top Idea in Your Mind": {
    fa: {
      paragraphs: [
        "هر بنیان‌گذار در هر مقطع، مسئله‌ای دارد که ذهنش بی‌اجبار به آن برمی‌گردد. همین فکرِ غالب فقط یک موضوع ذهنی نیست؛ بخشی از ظرفیت حل مسئله و توجه تیم را تعیین می‌کند. اگر این ظرفیت روی مسئله درست متمرکز باشد، حتی زمان‌های ظاهراً خالی به مشاهده، ترکیب ایده‌ها و تصمیم بهتر کمک می‌کنند. اما اگر روی حاشیه‌ای پرتنش یا کاری صرفاً فوری قفل شود، مسئله اصلی شرکت بی‌صدا عقب می‌رود.",
        "یکی از نمونه‌های روشن، جذب سرمایه است. جلسه‌ها و آماده‌سازی‌های آن شاید در تقویم قابل شمارش باشند، اما هزینه اصلی این است که تأمین پول به موضوعی تبدیل می‌شود که همه‌جا همراه تیم است. بعد از آن، تصمیم‌ها ممکن است به جای یادگیری از کاربر و ساخت محصول، حول ارائه بعدی، نگرانی از نقدینگی یا تأیید سرمایه‌گذار بچرخند. جذب سرمایه گاهی لازم است، اما نباید اجازه داد به‌طور پیش‌فرض مسئله مرکزی شرکت شود.",
        "برای تیم‌های کوچک، اختلاف و درگیری نیز همین اثر را دارد. اختلاف حل‌نشده مثل یک کار باز، توجه را بارها به خودش می‌کشد؛ حتی وقتی جلسه تمام شده است. نتیجه فقط زمان از دست‌رفته نیست: کیفیت فکر کردن درباره مشتری، محصول و مسیر توزیع هم کاهش می‌یابد. این به معنی فرار از گفت‌وگوی سخت نیست؛ یعنی اختلاف را سریع به تصمیم، مسئول و زمان بازبینی تبدیل کنیم تا ذهن دوباره آزاد شود.",
        "کنترل مستقیم فکرهای پراکنده ممکن نیست، اما می‌توان شرایطی را که آن‌ها را تولید می‌کند تغییر داد. اگر هر روز شرکت را در معرض کارهای واکنشی، اعلان‌های بی‌پایان و تعهدات مبهم قرار دهیم، طبیعی است که مهم‌ترین مسئله به حاشیه برود. در مقابل، حذف تعهدهای کم‌اثر، محدود کردن کانال‌های تصمیم‌گیری و مشخص کردن یک مسئله اصلی برای هفته، احتمال ماندن موضوع درست در ذهن تیم را بیشتر می‌کند.",
        "این نگاه به معنی نادیده گرفتن پول یا بحران نیست. نقدینگی، اختلاف و ریسک‌های حقوقی باید دیده شوند؛ اما باید برای آن‌ها مسیر رسیدگی داشته باشیم، نه اینکه تمام هویت شرکت را اشغال کنند. یک جلسه مالی با خروجی روشن، یک تصمیم درباره اختلاف و یک برنامه جایگزین برای سناریوی بد، بهتر از نگرانی مبهمی است که هر روز از نو بازتولید می‌شود.",
        "تمرین عملی این است که در پایان هفته بپرسیم: وقتی فشار برنامه کم می‌شود، ذهن تیم به چه چیزی برمی‌گردد؟ آیا همان مسئله‌ای است که بیشترین ارزش را برای مشتری و بقای شرکت دارد؟ اگر نه، باید محیط کار و تعهدها را اصلاح کنیم، نه اینکه فقط از خودمان تمرکز بیشتری مطالبه کنیم. تمرکز پایدار بیشتر از اراده فردی، محصول طراحی درست شرایط کار است.",
      ],
      advice: [
        "در ابتدای هفته یک مسئله اصلی شرکت را در یک جمله بنویسید و هر تعهد جدید را نسبت به آن بسنجید.",
        "برای جذب سرمایه، اختلاف و بحران‌های عملیاتی مسیر رسیدگی و زمان‌بندی مشخص بسازید تا به دغدغه دائمی تبدیل نشوند.",
        "هر روز یک بازه بدون جلسه و اعلان برای سخت‌ترین مسئله محصول یا مشتری حفظ کنید.",
        "در پایان هفته ثبت کنید ذهن تیم بیشتر به کدام موضوع برگشته و آیا آن موضوع با اولویت شرکت هم‌راستا بوده است.",
        "اختلاف‌های مهم را به تصمیم موقت، مالک مشخص و تاریخ بازبینی تبدیل کنید؛ اختلاف مبهم را باز نگذارید.",
      ],
      takeaways: [
        "مسئله‌ای که بی‌اختیار به ذهن برمی‌گردد، بخشی از ظرفیت حل مسئله شرکت را مصرف می‌کند.",
        "جذب سرمایه ممکن است بدون اشغال کامل توجه تیم انجام نشود؛ برای آن مرز و ریتم بگذارید.",
        "اختلاف حل‌نشده مانند یک کار باز، تمرکز را از مشتری و محصول می‌گیرد.",
        "تمرکز با حذف شرایط حواس‌پرتی ساخته می‌شود، نه فقط با دستور به افراد برای بیشتر تمرکز کردن.",
        "پول و بحران را مدیریت کنید، اما نگذارید به مسئله پیش‌فرض و دائمی شرکت تبدیل شوند.",
        "آزمون ساده تمرکز این است که ببینید ذهن تیم در زمان آزاد به چه موضوعی برمی‌گردد.",
      ],
    },
    en: {
      paragraphs: [
        "A founder usually has one problem that keeps returning when attention is free. That recurring thought is not just a private mental habit: it determines where the team's problem-solving capacity goes. When it points at the right customer or product problem, even unstructured time can produce useful connections. When it points at a distraction, the central work of the company quietly loses ground.",
        "Fundraising is a clear example. The visible cost is the calendar, but the larger cost is that getting money becomes the topic that follows the team everywhere. Product decisions start orbiting the next investor meeting instead of user evidence. Fundraising may be necessary, but it needs boundaries so it does not become the company's default problem.",
        "You cannot directly command your thoughts to drift toward the right subject. You can change the conditions around them: remove low-value commitments, give disputes a decision path, protect uninterrupted work, and define one operating question for the week. The practical test is simple: when the schedule opens up, what does the team think about? If the answer is not the highest-value problem, redesign the environment rather than demanding more willpower.",
      ],
      advice: [
        "Write one operating question for the week and test every new commitment against it.",
        "Give fundraising and disputes a defined process, owner, and review date.",
        "Protect a daily block without meetings or notifications for the hardest product or customer problem.",
      ],
      takeaways: [
        "The mind's default subject is a leading indicator of where company capacity is going.",
        "Fundraising needs boundaries because attention, not only calendar time, is expensive.",
        "Focus is designed through working conditions, decision paths, and fewer low-value commitments.",
        "Use the free-attention test to see whether the team is thinking about the right problem.",
      ],
    },
    ar: {
      paragraphs: [
        "غالبا ما توجد لدى المؤسس مشكلة واحدة يعود إليها ذهنه عندما يخف الضغط. هذه الفكرة المتكررة ليست عادة ذهنية خاصة فقط؛ فهي تحدد أين تذهب قدرة الفريق على حل المشكلات. عندما تتجه إلى مشكلة العميل أو المنتج الصحيحة، يمكن حتى للوقت غير المنظم أن ينتج روابط مفيدة. وعندما تتجه إلى تشتيت، يتراجع العمل المركزي للشركة بهدوء.",
        "جمع التمويل مثال واضح. التكلفة الظاهرة هي الوقت في التقويم، لكن التكلفة الأكبر أن الحصول على المال يصبح الموضوع الذي يرافق الفريق في كل مكان. تبدأ قرارات المنتج بالدوران حول الاجتماع التالي مع المستثمر بدلا من دليل المستخدم. قد يكون التمويل ضروريا، لكنه يحتاج إلى حدود حتى لا يصبح المشكلة الافتراضية للشركة.",
        "لا يمكنك أن تأمر أفكارك مباشرة بأن تنجرف إلى الموضوع الصحيح، لكن يمكنك تغيير الظروف المحيطة بها: احذف الالتزامات قليلة القيمة، امنح النزاعات مسارا للقرار، احم وقت العمل المتواصل، وحدد سؤالا تشغيليا واحدا للأسبوع. الاختبار العملي بسيط: عندما يخف ازدحام الجدول، فيم يفكر الفريق؟ إذا لم تكن الإجابة هي المشكلة الأعلى قيمة، صمم البيئة من جديد بدلا من مطالبة الناس بمزيد من قوة الإرادة.",
      ],
      advice: [
        "اكتب سؤالا تشغيليا واحدا للأسبوع واختبر كل التزام جديد أمامه.",
        "امنح جمع التمويل والنزاعات مسارا ومالكا وموعد مراجعة واضحا.",
        "احم فترة يومية بلا اجتماعات أو إشعارات لأصعب مشكلة في المنتج أو لدى العميل.",
      ],
      takeaways: [
        "الموضوع الافتراضي في الذهن مؤشر على اتجاه قدرة الشركة.",
        "يحتاج جمع التمويل إلى حدود لأن الانتباه، لا وقت التقويم فقط، مكلف.",
        "يصنع التركيز عبر ظروف العمل ومسارات القرار وتقليل الالتزامات قليلة القيمة.",
        "استخدم اختبار الوقت الحر لمعرفة إن كان الفريق يفكر في المشكلة الصحيحة.",
      ],
    },
  },
  "A Fundraising Survival Guide": {
    fa: {
      paragraphs: [
        "جذب سرمایه برای یک شرکت نوپا فقط مجموعه‌ای از جلسه‌ها، اسلایدها و مذاکره‌ها نیست. این فرایند می‌تواند چند ماه از توجه بنیان‌گذار را مصرف کند و اگر درست مدیریت نشود، خودِ شرکت را متوقف کند. بازار سرمایه‌گذار مثل رابطه معمولی کار و زندگی رفتار نمی‌کند: علاقه امروز الزاماً به تصمیم فردا یا انتقال پول منجر نمی‌شود. بنابراین باید از ابتدا جذب سرمایه را یک ریسک عملیاتی بدانیم، نه یک مسیر قطعی.",
        "اولین کار، تنظیم انتظار است. یک سرمایه‌گذار علاقه‌مند، تعهد مالی نیست و یک جلسه خوب، نشانه بسته‌شدن معامله نیست. بنیان‌گذار نباید حقوق، استخدام، هزینه‌های فنی یا برنامه رشد را بر اساس پولی که هنوز وارد حساب نشده تنظیم کند. برای هر وعده یا نشانه مثبت، یک سناریوی بدون آن پول داشته باشید. این بدبینی بی‌دلیل نیست؛ ابزار حفظ اختیار در فرایندی است که کنترل بخش زیادی از آن دست شما نیست.",
        "در همان زمان، شرکت باید به کار اصلی خود ادامه دهد. جذب سرمایه به‌راحتی همه تقویم را می‌بلعد: آماده‌سازی، رفت‌وآمد، پیگیری و انتظار برای پاسخ. اگر محصول، فروش و یادگیری از مشتری متوقف شوند، هم روحیه تیم آسیب می‌بیند و هم شرکت برای سرمایه‌گذار کم‌تحرک به نظر می‌رسد. جلسه‌های سرمایه‌گذاری را در حاشیه برنامه ساختن جا دهید، نه اینکه کار ساختن را در فاصله بین جلسه‌ها انجام دهید. اگر تیم چندنفره است، مسئولیت جذب سرمایه را تا حد امکان از اجرای روزانه جدا کنید.",
        "انعطاف در اندازه و شکل دور سرمایه نیز مهم است. لازم نیست از روز اول یک عدد ثابت را تنها مسیر نجات بدانید. چند سطح از سرمایه را به چند مسیر اجرایی وصل کنید: با حداقل چه کاری زنده می‌مانیم، با مقدار میانی چه چیزی سریع‌تر می‌شود و با سرمایه بیشتر چه آزمایشی را جلو می‌اندازیم؟ این مدل، شرکت را از حالت «اگر دقیقاً این مبلغ را نگیریم تمام است» خارج می‌کند و امکان شروع با سرمایه کمتر یا بستن مرحله‌ای را به وجود می‌آورد.",
        "کاهش وابستگی، قدرت مذاکره و آرامش تصمیم‌گیری را بالا می‌برد. اگر درآمد بتواند حتی هزینه‌های پایه تیم را پوشش دهد، سرمایه‌گذار دیگر تنها راه ادامه‌دادن نیست. این به معنی رها کردن محصول برای مشاوره یا فروش کوتاه‌مدت نیست؛ یعنی پیدا کردن کوچک‌ترین مسیر درآمدی که زمان بخرد و گزینه‌ها را بیشتر کند. هم‌زمان، هزینه‌ها را طوری نگه دارید که چند ماه تأخیر یا شکست یک معامله شرکت را به دیوار نرساند.",
        "رد شدن را هم باید به داده تبدیل کرد، نه به یک توده مبهم از ناامیدی. مشخص کنید هر پاسخ منفی به کدام بخش مربوط بوده است: مسئله، بازار، شواهد، ارائه یا زمان‌بندی. اگر ایراد واقعی است، اصلاحش کنید؛ اگر قضاوت سرمایه‌گذار محدود یا نامرتبط است، آن را با واقعیت مشتری مقایسه کنید و مسیر را عوض نکنید. در نهایت، یک نقطه توقف روشن داشته باشید: وقتی گزینه‌ها واقعاً تمام می‌شوند، باید سریع به کاهش هزینه، درآمدزایی، مشاوره یا پایان کنترل‌شده فکر کرد. ادامه‌دادن بی‌برنامه، بقا نیست؛ تعویق تصمیم است.",
      ],
      advice: [
        "برای هر وعده سرمایه‌گذاری، برنامه مالی و عملیاتی مستقلی بنویسید که بدون آن پول هم قابل اجرا باشد.",
        "جذب سرمایه را صاحب مشخص، بازه زمانی و سقف جلسه کنید و کار محصول و مشتری را متوقف نکنید.",
        "سه سناریوی سرمایه طراحی کنید: حداقل برای بقا، مقدار میانی برای پیشرفت و مقدار بیشتر برای شتاب.",
        "اگر با کمی فروش می‌توانید هزینه پایه را پوشش دهید، رسیدن به سودآوری حداقلی را به یک پروژه فوری تبدیل کنید.",
        "پاسخ‌های منفی را بر اساس ایراد مشخص دسته‌بندی کنید و فقط مشکلات واقعی و تکرارشونده را وارد برنامه اصلاح کنید.",
        "برای تمام‌شدن گزینه‌های جذب سرمایه، از قبل نقطه تصمیم و برنامه کاهش هزینه یا تغییر مسیر داشته باشید.",
      ],
      takeaways: [
        "معامله‌ای که بسته نشده، منبع نقدینگی نیست؛ برنامه شرکت را بر اساس پول قطعی تنظیم کنید.",
        "جذب سرمایه نباید موتور اصلی شرکت را خاموش کند؛ محصول و مشتری باید حتی با سرعت کمتر جلو بروند.",
        "انعطاف در اندازه دور سرمایه، تعداد مسیرهای قابل‌اجرا را بیشتر می‌کند.",
        "درآمد حداقلی فقط پول نیست؛ زمان و استقلال مذاکره می‌خرد.",
        "رد شدن زمانی مفید است که به تشخیص دقیق مسئله و اقدام اصلاحی تبدیل شود.",
        "بقا به تصمیم‌های به‌موقع درباره هزینه، درآمد و پایان فرایند وابسته است.",
      ],
    },
    en: {
      paragraphs: [
        "Fundraising is not just a sequence of pitches and meetings. It is an operating risk that can consume a founder's attention while producing no cash. Investor interest is not a commitment, and a promising conversation can still disappear at the last moment. Treat the process as uncertain from the beginning so the company does not spend money, hire people, or set targets against funds that have not arrived.",
        "The first survival rule is to keep the startup moving. Fundraising expands to fill the calendar through preparation, travel, follow-up, and waiting. Put investor meetings around product, customer, and sales work instead of doing company work in the gaps between meetings. If there are several founders, separate the fundraising load from day-to-day execution as much as possible. A company that keeps shipping is healthier and presents better evidence than one that has paused for a round.",
        "Be flexible about the amount and structure of the raise. Map several funding levels to several operating plans: what keeps the team alive, what makes the next milestone faster, and what additional bet becomes possible with more capital. This is stronger than pretending one exact number is the only path to survival. At the same time, look for a small revenue path that buys time and reduces dependence. Ramen profitability is valuable because it creates options, not because it eliminates ambition.",
        "Finally, turn rejection into categorized data and define an exit point for the process. Separate problems in the product, evidence, market, pitch, and timing; fix repeated real problems without treating every investor's opinion as truth. If the pipeline produces only air, switch to cost reduction, consulting, revenue, or a controlled shutdown before the company runs out of choices. The goal is not to win a great round. It is to finish fundraising and return to building a company customers want.",
      ],
      advice: [
        "Build a cash plan that works without every expected check.",
        "Assign fundraising ownership and protect product and customer work on the calendar.",
        "Define operating plans for minimum, middle, and larger funding outcomes.",
        "Use early revenue to buy time and preserve negotiating independence.",
        "Classify rejections by cause and fix only evidence-backed problems.",
        "Set a clear stop point before the process consumes the company's runway.",
      ],
      takeaways: [
        "Unclosed interest is not cash and should not fund commitments.",
        "The startup must keep moving while fundraising is underway.",
        "Flexible funding plans create more survivable paths than one fixed target.",
        "Small revenue can buy strategic time and bargaining power.",
        "Rejection is useful only when converted into a specific diagnosis.",
        "A stop point protects the company from fundraising becoming the company.",
      ],
    },
    ar: {
      paragraphs: [
        "جمع التمويل ليس مجرد سلسلة من العروض والاجتماعات، بل هو خطر تشغيلي قد يستهلك انتباه المؤسس من دون أن ينتج نقدا. اهتمام المستثمر ليس التزاما، والمحادثة الواعدة قد تتوقف في اللحظة الأخيرة. لذلك تعامل مع العملية على أنها غير مؤكدة منذ البداية، ولا تنفق أو توظف أو تضع أهدافا اعتمادا على أموال لم تصل بعد.",
        "قاعدة البقاء الأولى هي إبقاء الشركة تتحرك. فجمع التمويل يملأ التقويم بسهولة عبر التحضير والتنقل والمتابعة وانتظار الردود. ضع اجتماعات المستثمرين حول عمل المنتج والعملاء والمبيعات، لا تجعل بناء الشركة نشاطا هامشيا بين الاجتماعات. وإذا كان هناك أكثر من مؤسس، فافصل مسؤولية التمويل عن التنفيذ اليومي قدر الإمكان. الشركة التي تواصل الإطلاق والتعلم تقدم دليلا أقوى من شركة توقفت بانتظار الجولة.",
        "كن مرنا في حجم الجولة وبنيتها. اربط عدة مستويات من التمويل بعدة خطط تشغيلية: ما الذي يبقي الفريق حيا، وما الذي يسرع الإنجاز التالي، وما الرهان الإضافي الذي يصبح ممكنا مع رأس مال أكبر. هذا أفضل من التظاهر بأن رقما واحدا هو الطريق الوحيد. وابحث في الوقت نفسه عن مسار إيراد صغير يشتري الوقت ويقلل الاعتماد. فالربحية التي تغطي الأساسيات تمنح خيارات، ولا تعني التخلي عن الطموح.",
        "حوّل الرفض إلى بيانات مصنفة، وحدد نقطة توقف للعملية مسبقا. افصل بين مشكلات المنتج والدليل والسوق والعرض والتوقيت، وأصلح المشكلات الحقيقية المتكررة من دون اعتبار كل رأي استثماري حقيقة. إذا لم ينتج المسار إلا الوعود، فانتقل مبكرا إلى خفض التكلفة أو الإيراد أو الاستشارات أو الإغلاق المنضبط قبل نفاد الخيارات. الهدف ليس الفوز بجولة مثالية؛ الهدف إنهاء التمويل والعودة إلى بناء شركة يريدها العملاء.",
      ],
      advice: [
        "ابن خطة نقدية قابلة للتنفيذ من دون افتراض وصول كل شيك متوقع.",
        "حدد مالكاً لجمع التمويل واحم وقت المنتج والعملاء في التقويم.",
        "صمم خططا تشغيلية لنتائج تمويل صغيرة ومتوسطة وكبيرة.",
        "استخدم الإيراد المبكر لشراء الوقت والحفاظ على استقلال التفاوض.",
        "صنف الرفض حسب سببه ولا تصلح إلا المشكلات التي يؤيدها الدليل.",
        "حدد نقطة توقف واضحة قبل أن تستهلك العملية مدة بقاء الشركة.",
      ],
      takeaways: [
        "الاهتمام غير المكتمل ليس نقدا ولا ينبغي أن يمول الالتزامات.",
        "يجب أن تواصل الشركة التقدم أثناء جمع التمويل.",
        "الخطط المرنة تخلق مسارات بقاء أكثر من هدف مالي واحد.",
        "الإيراد الصغير قد يشتري وقتا وقوة تفاوضية.",
        "يصبح الرفض مفيدا عندما يتحول إلى تشخيص محدد.",
        "تحمي نقطة التوقف الشركة من تحول جمع التمويل إلى هويتها كلها.",
      ],
    },
  },
  "Advice for First Time Founders": {
    fa: {
      paragraphs: [
        "تجربه بنیان‌گذار تازه‌کار معمولاً با کمبود اطلاعات شروع نمی‌شود؛ با زیادیِ توصیه شروع می‌شود. هر سرمایه‌گذار، مشاور یا دوست باتجربه یک قیاس آماده دارد و می‌خواهد شرکت را در همان قالب توضیح دهد. این میان‌بُرها گاهی مفیدند، اما اگر زود به مدل تصمیم‌گیری تبدیل شوند، تیم به‌جای فهمیدن واقعیت، تلاش می‌کند شبیه نمونه‌ای رفتار کند که هنوز نمی‌داند واقعاً به آن شباهت دارد. سؤال اول باید این باشد: کاربر چه کاری را به‌طور واقعی با محصول انجام می‌دهد و چه چیزی حاضر است برایش تغییر دهد؟",
        "یادگیری از مشتری به معنای جمع‌کردن تعریف و تأیید نیست. مشتری باید با رفتار و محدودیت‌هایش به تیم نشان دهد مسئله کجاست، چه چیزی ارزش دارد و کدام فرضیه اشتباه است. برای این کار، مصاحبه را به مشاهده یک کار مشخص وصل کنید: از کاربر بخواهید فرایند واقعی را انجام دهد، لحظه توقف را ببینید و بپرسید آخرین بار چگونه این مشکل را حل کرده است. پاسخ‌های کلی را به یک تصمیم قابل آزمایش تبدیل کنید؛ مثلاً حذف یک مرحله، تغییر پیام یا بازنویسی پیشنهاد ارزش.",
        "استخدام و استفاده از نیروی کمکی هم باید با همین دقت پیش برود. کار مبهم را نمی‌توان با انبوهی نیروی ارزان حل کرد؛ ارتباط، مدیریت و بازبینی آن گاهی بیشتر از خروجی ارزش می‌گیرد. پیش از استخدام، خودتان یک نمونه واقعی از کار را انجام دهید و نتیجه قابل قبول را تعریف کنید. اگر نمی‌دانید این نقش دقیقاً چه مسئله‌ای را حل می‌کند، احتمالاً هنوز برای استخدام آماده نیستید. تیم کوچک‌تر با مسئولیت روشن می‌تواند از تیم بزرگ‌تری که فقط کارهای مبهم را پخش می‌کند، بهره‌ورتر باشد.",
        "حقوق، مشاور، پیمانکار و هر تعهد دیگر، فقط هزینه مالی ندارد؛ هزینه تمرکز و مسئولیت هم دارد. وقتی به کسی حقوق می‌دهید، بقا و درآمد او را به توان پرداخت شرکت گره می‌زنید. بنابراین تصمیم استخدام را با هیجان رشد یا فشار اطرافیان نگیرید. برای هر نقش، خروجی، زمان رسیدن به آن و هزینه شکست را روی یک برگه بنویسید. اگر نتیجه قابل اندازه‌گیری نیست، ابتدا یک همکاری محدود و آزمایشی طراحی کنید، نه یک تعهد دائمی.",
        "بنیان‌گذار لازم نیست از روز اول در همه مهارت‌ها عالی باشد، اما باید حاضر باشد مهارت‌های حیاتی را یاد بگیرد. فروش فقط ارائه محصول نیست؛ گوش دادن، ساختن رابطه، پیگیری منظم و فهمیدن مانع تصمیم مشتری است. همین مهارت در استخدام، جذب سرمایه و مذاکره هم به کار می‌آید. اگر تیم فنی است، فروش را به‌سرعت به فردی بیرون از مسئله واگذار نکنید؛ ابتدا خودتان چند چرخه فروش را انجام دهید تا بفهمید چه کسی، چرا و در چه لحظه‌ای ارزش را می‌خرد.",
        "پیشرفت پایدار بیشتر شبیه مجموعه‌ای از دوره‌های فشار و بازیابی است تا فرسودگی مداوم. کار طولانیِ بی‌وقفه کیفیت تصمیم را پایین می‌آورد و نشانه‌های مسئله را پنهان می‌کند. هر هفته یک نقص در روش کار خود یا شرکت پیدا کنید و فقط همان را یک درصد بهتر کنید: یک جلسه حذف شود، یک شاخص روشن‌تر شود، یک مرحله فروش کوتاه‌تر شود یا یک کاربر سریع‌تر به ارزش برسد. این بهبود کوچک وقتی ارزش دارد که در رفتار تیم و نتیجه کار دیده شود، نه فقط در فهرست اهداف.",
      ],
      takeaways: [
        "قیاس‌های آماده را فرضیه بدانید و تصمیم اصلی را از رفتار واقعی مشتری بگیرید.",
        "مصاحبه را به مشاهده یک کار واقعی و یک آزمایش مشخص وصل کنید.",
        "پیش از استخدام، خودتان نمونه کار را انجام دهید و خروجی قابل قبول را تعریف کنید.",
        "هر تعهد نیروی انسانی را با هزینه مالی، هزینه تمرکز و هزینه شکست بسنجید.",
        "مهارت‌های حیاتی مثل فروش را پیش از واگذاری، از نزدیک یاد بگیرید.",
        "هر هفته فقط یک نقص قابل مشاهده در سیستم کار را بهتر کنید و اثرش را بررسی کنید.",
      ],
      advice: [
        "این هفته یک قیاس رایج درباره شرکت را بنویسید و یک مشاهده مشتری برای تأیید یا رد آن جمع کنید.",
        "برای یک نقش احتمالی، نمونه کار، معیار نتیجه و هزینه شکست را در یک صفحه مشخص کنید.",
        "سه گفت‌وگوی مشتری را به مشاهده انجام یک کار واقعی تبدیل کنید، نه فقط پرسش درباره علاقه.",
        "یک تعهد هزینه‌زا را که خروجی یا مالک مشخص ندارد، متوقف یا آزمایشی کنید.",
        "در مرور هفتگی، یک بهبود کوچک را با یک رفتار یا عدد قابل مشاهده ثبت کنید.",
      ],
    },
    en: {
      paragraphs: [
        "First-time founders rarely suffer from a lack of advice. They suffer from too many ready-made analogies. Investors, mentors, and friends may describe a company as one familiar business applied to another market. That shortcut can help generate questions, but it becomes dangerous when the team starts shaping the company to fit the analogy before it understands what customers actually do. The first operating question is simpler: what real job does a customer perform with the product, and what are they willing to change to get the result?",
        "Learning from customers is not collecting compliments. It means watching the work, finding the constraint, and turning a specific observation into a test. Ask a customer to complete the real task, notice where they stop, and compare their behavior with their explanation. Then change one step, message, or offer and observe again. Customer language is useful when it changes a decision; otherwise it is only a reassuring conversation.",
        "Hiring and outsourcing deserve the same discipline. Vague work is not made clear by adding more inexpensive people; coordination and review can cost more than the output. Before hiring, do a small version of the work yourself and define what a good result looks like. Treat salary, contractors, and advisors as commitments that consume cash, attention, and responsibility. A smaller team with explicit ownership can outperform a larger team that merely distributes ambiguity.",
        "A founder does not need every skill on day one, but must be willing to learn the skills that control the company. Sales is listening, relationship-building, process, and follow-through—not just presenting a product. The same capability helps with hiring and fundraising. Sustainable progress also requires recovery: every week, identify one operating weakness and make it measurably better. A one-percent improvement matters when it changes behavior, customer completion, or the quality of the next decision.",
      ],
      takeaways: [
        "Treat outside analogies as hypotheses and let customer behavior decide.",
        "Turn customer conversations into observed tasks and concrete experiments.",
        "Do a sample of a role yourself before hiring for it.",
        "Price every people decision by cash, attention, and failure cost.",
        "Learn critical founder skills, especially sales, before delegating them.",
        "Improve one visible operating weakness each week and check the result.",
      ],
      advice: [
        "Write down one popular analogy about the company and collect one customer observation that could disprove it.",
        "For a possible hire, define the sample task, success measure, and cost of failure on one page.",
        "Replace three opinion-based customer calls with observation of the real task.",
        "Pause one commitment that has no clear owner, output, or review date.",
      ],
    },
    ar: {
      paragraphs: [
        "نادرا ما يعاني المؤسس لأول مرة من نقص النصائح؛ المشكلة غالبا هي كثرة القياسات الجاهزة. قد يصف المستثمر أو المرشد الشركة بأنها نسخة من عمل معروف في سوق آخر. يمكن أن يساعد ذلك على طرح الأسئلة، لكنه يصبح خطرا عندما يبدأ الفريق بتشكيل الشركة لتشبه القياس قبل أن يفهم ما يفعله العملاء فعلا. السؤال التشغيلي الأول أبسط: ما المهمة الحقيقية التي ينفذها العميل بالمنتج، وما الذي يقبل تغييره للحصول على النتيجة؟",
        "التعلم من العملاء لا يعني جمع الإطراء. يعني مشاهدة العمل، واكتشاف العائق، وتحويل الملاحظة المحددة إلى اختبار. اطلب من العميل تنفيذ المهمة الحقيقية، ولاحظ أين يتوقف، ثم قارن السلوك بالشرح الذي يقدمه. غيّر خطوة أو رسالة أو عرضا واحدا، ثم راقب من جديد. تصبح لغة العميل مفيدة عندما تغير قرارا؛ وإلا فهي محادثة مطمئنة فقط.",
        "يحتاج التوظيف والاستعانة بالمصادر الخارجية إلى الانضباط نفسه. لا يحل توزيع العمل الغامض بإضافة أشخاص أكثر وبأجر أقل؛ فقد تكلف المتابعة والتنسيق أكثر من الناتج. نفذ نسخة صغيرة من العمل بنفسك قبل التوظيف، وحدد شكل النتيجة الجيدة. احسب الراتب والمستشار والمقاول كالتزامات تستهلك المال والانتباه والمسؤولية. قد يتفوق فريق أصغر بملكية واضحة على فريق أكبر يوزع الغموض فقط.",
        "لا يحتاج المؤسس إلى إتقان كل المهارات في اليوم الأول، لكنه يحتاج إلى تعلم المهارات التي تتحكم في الشركة. البيع هو الإصغاء وبناء العلاقة والانضباط والمتابعة، وليس عرض المنتج فقط؛ وهذه القدرة نفسها تفيد في التوظيف وجمع التمويل. ويتطلب التقدم المستدام التعافي أيضا: حدد كل أسبوع ضعفا تشغيليا واحدا وحسنه بطريقة يمكن ملاحظتها. يصبح التحسن الصغير مهما عندما يغير السلوك أو إكمال العميل للمهمة أو جودة القرار التالي.",
      ],
      takeaways: [
        "اعتبر القياسات الخارجية فرضيات ودع سلوك العميل يحسم القرار.",
        "حوّل محادثات العملاء إلى مهام ملحوظة وتجارب محددة.",
        "نفذ عينة من العمل بنفسك قبل التوظيف له.",
        "احسب تكلفة قرار الأفراد بالمال والانتباه وكلفة الفشل.",
        "تعلم مهارات المؤسس الأساسية، وخصوصا البيع، قبل تفويضها.",
        "حسن ضعفا تشغيليا واضحا كل أسبوع وتحقق من النتيجة.",
      ],
      advice: [
        "اكتب قياسا شائعا عن الشركة واجمع ملاحظة واحدة من عميل يمكن أن تنفيه.",
        "حدد المهمة التجريبية ومقياس النجاح وكلفة الفشل لأي وظيفة محتملة في صفحة واحدة.",
        "استبدل ثلاث مكالمات تعتمد على الآراء بمشاهدة تنفيذ المهمة الحقيقية.",
        "أوقف التزاما لا يملك مالكا أو ناتجا أو موعد مراجعة واضحا.",
      ],
    },
  },
  "How to Make Wealth": {
    fa: {
      paragraphs: [
        "این مقاله با یک جابه‌جایی مفهومی شروع می‌کند: کسب‌وکار قرار نیست صرفاً پول جابه‌جا کند؛ باید چیزی بسازد که مردم واقعاً بخواهند. پول معمولاً علامت و واسطه این ارزش است، نه خود ارزش. برای تیم نوپا، این تفاوت مهم است چون توجه را از ظاهر درآمد به مسئله‌ای برمی‌گرداند که مشتری حاضر است برای حل شدنش وقت یا پول بدهد. سؤال اجرایی این نیست که «چطور پول بیشتری بگیریم؟»؛ این است که «چه نتیجه‌ای را برای چه کسی بهتر و قابل‌اعتمادتر می‌سازیم؟»",
        "ساختن ارزش با علاقه شخصی یکی نیست. ممکن است تیم به موضوعی علاقه‌مند باشد، اما این علاقه هنوز نشان نمی‌دهد بازار به آن نیاز دارد. از طرف دیگر، مسئله‌ای که مشتری برایش هزینه می‌کند همیشه جذاب‌ترین مسئله برای سازنده نیست. بنابراین در هر ایده، بین چیزی که خودمان دوست داریم و چیزی که دیگران برایش تغییری واقعی در رفتارشان ایجاد می‌کنند فاصله بگذارید. گفت‌وگو با مشتری کافی نیست؛ باید ببینید امروز این مشکل را چگونه حل می‌کند، چه چیزی را کنار می‌گذارد و کجا حاضر است تعهد بدهد.",
        "برای اینکه اثر کار دیده شود، دو چیز لازم است: اندازه‌گیری و اهرم. اندازه‌گیری یعنی بتوانیم بفهمیم یک تصمیم، ویژگی یا فرایند چه تغییری در رفتار مشتری یا درآمد ایجاد کرده است. اهرم یعنی یک راه‌حل خوب فقط به تعداد ساعت‌های تیم وابسته نباشد و بتواند برای کاربران بیشتری تکرار شود. یک محصول نرم‌افزاری، فرایند استاندارد، شبکه توزیع یا روش بهتر انجام کار، وقتی بارها به کار می‌آید، اثر یک تصمیم کوچک را بزرگ می‌کند. اگر هیچ معیاری برای نتیجه نداریم یا هر مشتری به کار دستی تازه‌ای نیاز دارد، هنوز اهرم واقعی ساخته نشده است.",
        "تیم کوچک فقط برای کم کردن هزینه نیست. در تیم کوچک‌تر، فاصله میان کار هر فرد و نتیجه شرکت کوتاه‌تر است؛ تصمیم‌ها زودتر دیده می‌شوند و مسئولیت کمتر در لایه‌های هماهنگی گم می‌شود. اما کوچک بودن به‌تنهایی مزیت نیست. تیم باید از افرادی تشکیل شود که هم مسئله را جدی می‌گیرند و هم توان حل آن را دارند. پیش از اضافه کردن نفرات، روشن کنید کدام خروجی مالک ندارد، چه کاری تکرارپذیر شده و کدام گلوگاه با یک نفر جدید واقعاً حل می‌شود. استخدام برای پخش کردن ابهام، اهرم نیست.",
        "سختی مسئله می‌تواند راهنمای انتخاب باشد. اگر دو مسیر ارزش مشابهی دارند، مسیری که اجرای آن برای رقبا سخت‌تر است احتمالاً دفاع‌پذیری بیشتری می‌سازد. این به معنی عاشق شدن به پیچیدگی نیست؛ مسئله سخت باید به نیاز واقعی وصل باشد و هر مرحله دشوار باید یادگیری یا مزیت قابل‌مشاهده تولید کند. یک تیم نوپا می‌تواند با انتخاب زمینی کار کند که شرکت‌های بزرگ به‌دلیل کندی، ساختار یا عادت‌های قدیمی کمتر مایل‌اند وارد آن شوند. سختیِ مفید، مانعی است که هم‌زمان ارزش مشتری را بیشتر می‌کند.",
        "تمرکز هم بخشی از اهرم است. شرکت در شروع با هر فرصت، شریک، ویژگی یا درخواست مشتری نباید مسیرش را عوض کند. کارهایی را انتخاب کنید که هم به نتیجه اصلی نزدیک‌اند و هم امکان یادگیری سریع دارند. هر هفته یک رابطه روشن میان کار تیم و رفتار مشتری بنویسید؛ اگر این رابطه را نمی‌توان توضیح داد، احتمالاً آن کار بیشتر شبیه فعالیت است تا پیشرفت. حذف کار کم‌اثر، به‌اندازه افزودن قابلیت جدید، ظرفیت ساختن ایجاد می‌کند.",
        "در نهایت، ارزش‌آفرینی را باید در چرخه‌های کوتاه دید، نه در داستانی که بعداً درباره شرکت می‌سازیم. یک مسئله مشخص انتخاب کنید، نسخه محدود راه‌حل را عرضه کنید، نتیجه را اندازه بگیرید و تصمیم بعدی را بر اساس شواهد تغییر دهید. درآمد، رشد یا سرمایه زمانی معنا پیدا می‌کنند که به کار مفیدی وصل باشند که برای مشتری تکرارپذیر شده است. هدف روزانه، بزرگ جلوه کردن نیست؛ ساختن چیزی است که اگر فردا حذف شود، مشتری واقعاً نبودنش را حس کند.",
      ],
      advice: [
        "برای هر ایده بنویسید مشتری امروز این مشکل را چگونه حل می‌کند و چه تعهد قابل‌مشاهده‌ای حاضر است بدهد.",
        "یک سنجه اصلی انتخاب کنید که بتواند تصمیم محصول یا فروش هفته بعد را تغییر دهد.",
        "هر کار مهم را با این سؤال بررسی کنید: آیا خروجی آن برای مشتری بعدی هم قابل‌تکرار است؟",
        "پیش از استخدام، نمونه کوچک کار را اجرا کنید و خروجی قابل‌قبول و مالک آن را روشن کنید.",
        "میان دو مسیر هم‌ارزش، مسیری را انتخاب کنید که حل مسئله در آن برای رقیب سخت‌تر اما برای مشتری مفیدتر است.",
      ],
      takeaways: [
        "پول را نشانه ارزش بدان، نه جایگزین ساختن چیزی که مردم می‌خواهند.",
        "برای تصمیم‌ها هم‌زمان معیار نتیجه و اهرم تکرارپذیری تعریف کن.",
        "تیم کوچک زمانی مزیت است که مسئولیت و خروجی هر نفر قابل‌مشاهده باشد.",
        "سختی مفید می‌تواند مزیت دفاعی بسازد؛ پیچیدگی بی‌هدف فقط سرعت را کم می‌کند.",
        "هر هفته کارهایی را حذف کن که رابطه روشنی با رفتار مشتری یا بقای شرکت ندارند.",
        "چرخه عرضه، اندازه‌گیری و اصلاح را کوتاه نگه دار تا داستان شرکت از شواهد جلو نزند.",
      ],
    },
    en: {
      paragraphs: [
        "The essay begins with a useful shift in language: a business is not mainly moving money around; it is making something people want. Money is usually the signal and medium for that value, not the value itself. For a young company, this keeps attention on the result a customer will spend time, money, or trust to obtain. The operating question is not simply how to collect more money, but what outcome the team can make better and more reliably for whom.",
        "Creating value is not the same as pursuing personal taste. A founder may love a topic that customers do not prioritize, while a painful paid problem may look unglamorous to the builder. Test the gap by studying current behavior: how is the problem solved today, what gets abandoned, and where will a customer make a real commitment? Conversations help, but observable action is stronger evidence than enthusiasm.",
        "Two ingredients make work economically powerful: measurement and leverage. Measurement connects a decision, feature, or process to a change in customer behavior or business results. Leverage lets a good solution work repeatedly without adding the same amount of labor each time. Software, a repeatable process, a distribution system, or a better technique can multiply the effect of one good decision. Without a meaningful measure or repeatability, the company may be busy without building leverage.",
        "Small teams are valuable not only because they cost less. They shorten the distance between an individual’s work and the company’s result, so decisions and responsibility stay visible. Smallness alone is not enough; the group must be capable and aligned around a hard, useful problem. Before hiring, identify the missing output, the real bottleneck, and the work that has become repeatable. Hiring to spread ambiguity is not leverage.",
        "Difficulty can guide prioritization. When two paths create similar value, the one that is harder for competitors to copy may create stronger protection. This is not a celebration of complexity. The hard part must connect to a real customer need and produce learning or advantage. A startup can often choose terrain where larger companies are slowed by structure, habits, or coordination. Useful difficulty raises customer value while increasing the cost of imitation.",
      ],
      advice: [
        "Write down how the customer solves the problem today and what observable commitment they will make.",
        "Choose one metric that can change next week’s product or sales decision.",
        "Ask whether each important task creates an output that can serve the next customer too.",
        "Run a small sample of a role before hiring and define its acceptable output.",
        "When value is similar, prefer the path that is harder to copy and more useful to the customer.",
      ],
      takeaways: [
        "Treat money as evidence of value, not a substitute for creating something wanted.",
        "Define both a result measure and a repeatability lever for major decisions.",
        "Small teams win when ownership and output remain visible.",
        "Useful difficulty can create defensibility; needless complexity only slows learning.",
        "Remove work that has no clear link to customer behavior or company survival.",
      ],
    },
    ar: {
      paragraphs: [
        "يبدأ المقال بتحويل مفيد في طريقة التفكير: الشركة لا تنقل المال فقط، بل تصنع شيئا يريده الناس. المال غالبا إشارة إلى هذه القيمة ووسيلة لتبادلها، وليس القيمة نفسها. بالنسبة إلى الشركة الناشئة، يعيد هذا السؤال إلى مكانه الصحيح: ما النتيجة التي نصنعها بصورة أفضل وأكثر موثوقية، ولأي عميل؟",
        "خلق القيمة لا يساوي متابعة ذوق المؤسس. قد يحب الفريق موضوعا لا يراه العملاء أولوية، بينما تكون المشكلة التي يدفع الناس لحلها أقل بريقا. لذلك افحص السلوك الحالي: كيف يحل العميل المشكلة اليوم، ماذا يتخلى عنه، وأين يقبل التزاما حقيقيا؟ المحادثة مفيدة، لكن الفعل الملحوظ أقوى من الحماس العام.",
        "تحتاج القوة الاقتصادية للعمل إلى القياس والرافعة. القياس يربط القرار أو الميزة بتغير في سلوك العميل أو نتيجة الشركة. والرافعة تجعل الحل الجيد قابلا للتكرار من دون إضافة القدر نفسه من الجهد كل مرة. قد تكون الرافعة برمجية أو عملية قابلة للتكرار أو قناة توزيع أو طريقة أفضل للعمل. إذا لم يوجد مقياس مهم أو قابلية تكرار، فقد يكون الفريق مشغولا من دون أن يبني ميزة.",
        "الفريق الصغير مفيد لأنه يقرب المسافة بين عمل الفرد ونتيجة الشركة، لا لأنه أقل تكلفة فقط. لكن الصغر وحده ليس ميزة؛ يجب أن يضم الفريق أشخاصا قادرين ومتوافقين حول مشكلة صعبة ومفيدة. قبل التوظيف، حدد الناتج المفقود والاختناق الحقيقي والعمل الذي أصبح قابلا للتكرار. توظيف أشخاص لتوزيع الغموض ليس رافعة.",
        "يمكن أن تكون الصعوبة دليلا على الأولوية. إذا أنتج مساران قيمة متقاربة، فقد يمنح المسار الأصعب على المنافسين تقليده حماية أقوى. لا يعني ذلك تمجيد التعقيد؛ يجب أن ترتبط الصعوبة بحاجة حقيقية وأن تنتج تعلما أو ميزة. اختر أحيانا أرضا تبطئ فيها البنية والعادات الشركات الأكبر، بشرط أن تزيد الصعوبة قيمة العميل أيضا.",
      ],
      advice: [
        "اكتب كيف يحل العميل المشكلة اليوم وما الالتزام الملحوظ الذي سيقدمه.",
        "اختر مقياسا واحدا يمكنه تغيير قرار المنتج أو المبيعات في الأسبوع المقبل.",
        "اسأل هل ينتج كل عمل مهم مخرجا قابلا للاستخدام مع العميل التالي أيضا.",
        "نفذ عينة صغيرة من الدور قبل التوظيف وحدد الناتج المقبول.",
        "عندما تتقارب القيمة، فضل المسار الأصعب تقليدا والأكثر فائدة للعميل.",
      ],
      takeaways: [
        "اعتبر المال دليلا على القيمة لا بديلا عن خلق شيء يريده الناس.",
        "حدد لكل قرار مهم مقياس نتيجة ورافعة تكرار.",
        "ينجح الفريق الصغير عندما تبقى الملكية والمخرجات واضحتين.",
        "قد تصنع الصعوبة المفيدة حماية؛ أما التعقيد غير الضروري فيبطئ التعلم.",
        "احذف العمل الذي لا يرتبط بوضوح بسلوك العميل أو بقاء الشركة.",
      ],
    },
  },
  "The Fatal Pinch": {
    fa: {
      paragraphs: [
        "تنگنای مرگبار از روزی شروع نمی‌شود که حساب شرکت خالی شده است. ممکن است هنوز چند ماه پول در بانک باشد، اما خرج ماهانه بالا، رشد درآمد کند و برنامه بقا بر فرض جذب سرمایه بعدی بنا شده باشد. خطر دقیقاً در فاصله میان این دو واقعیت است: پول فعلاً وجود دارد، ولی مدل فعلی پیش از رسیدن به درآمد کافی آن را مصرف می‌کند. برای تشخیص وضعیت، مانده نقد، جریان ورودی واقعی و هزینه قطعی ماهانه را کنار هم بگذارید؛ نه ارزش‌گذاری قبلی و نه علاقه شفاهی سرمایه‌گذار جای این محاسبه را نمی‌گیرد.",
        "دور بعدی سرمایه‌گذاری را نباید ادامه خودکار دور قبلی دانست. پس از دریافت پول، شرکت معمولاً بزرگ‌تر و پرهزینه‌تر شده و سرمایه‌گذار هم برای پیشرفت آن شواهد بیشتری می‌خواهد. اگر بنیان‌گذار احتمال جذب پول را بیش از اندازه خوش‌بینانه ببیند، اصلاح هزینه و درآمد را عقب می‌اندازد؛ همین تعویق، شرکت را برای سرمایه‌گذار کم‌جذاب‌تر می‌کند. برای شکستن این چرخه، برنامه پایه را طوری بنویسید که بدون پول تازه هم روشن باشد کدام نقطه توقف یا تغییر مسیر در چه تاریخی فرا می‌رسد.",
        "در مواجهه با کمبود زمان، ابتدا میان سه تصمیم واقعی فرق بگذارید: ادامه دادن با افزایش درآمد، ادامه دادن با کاهش هزینه، یا پایان دادن مسئولانه به شرکتی که دیگر مسیر معتبری ندارد. هیچ‌کدام را با گفت‌وگوی مبهم درباره «فرصت‌های احتمالی» جایگزین نکنید. یک جدول ساده از چند سناریوی فروش و هزینه بسازید و در هر سناریو تاریخ پایان نقدینگی را حساب کنید. اگر کسی وعده سرمایه‌گذاری می‌دهد، تنها زمانی آن را در سناریوی پایه وارد کنید که تعهد و زمان دریافت پول روشن شده باشد.",
        "کم‌کردن هزینه فقط حذف ردیف‌های کوچک نیست؛ در بسیاری از تیم‌ها بخش اصلی هزینه حقوق است و تصمیم نیروی انسانی می‌تواند سخت‌ترین بخش بازطراحی باشد. پیش از هر اقدام، هزینه‌های غیرضروری و دستمزد بنیان‌گذاران را شفاف ببینید و مشخص کنید آیا کوچک‌تر شدن تیم واقعاً شرکت را تا نقطه پایداری می‌رساند یا صرفاً چند هفته زمان می‌خرد. اگر مسئله از استخدام زودهنگام آمده، کوچک کردن دامنه کار و بازسازی تیم متناسب با محصول ممکن است از نگه داشتن ساختاری بی‌جهت بزرگ مسئولانه‌تر باشد. این تصمیم‌ها باید با احترام، شفافیت و توجه به تعهدات کارکنان گرفته شوند.",
        "اگر تیم کوچک است و کاهش هزینه به‌تنهایی کافی نیست، پرسش فروش را عوض کنید. به جای تکرار ارائه محصولی که هنوز مشتری برایش پول نمی‌دهد، از مشتری بپرسید کدام مسئله فوری را حاضر است همین حالا برای حل آن هزینه کند. گاهی اجرای سفارشیِ محدود و با قیمت و خروجی مشخص، نقدینگی ایجاد می‌کند و در عین حال نیاز عمیق‌تری را آشکار می‌سازد. اما مرز آن را تعیین کنید: مالکیت فکری، محدوده تحویل و زمان لازم برای محصول اصلی باید روشن بماند تا درآمد کوتاه‌مدت شرکت را به مجموعه‌ای از پروژه‌های بی‌ربط تبدیل نکند.",
        "قاعده پیشگیری ساده اما سخت است: پس از هر جذب سرمایه طوری هزینه کنید که گویی آن آخرین پول بیرونی است. هر ماه بپرسید با پول قطعی موجود و روند واقعی درآمد، چه زمانی می‌توان به نقطه بقا رسید. برای شرکت‌هایی که ذاتاً تا مدت طولانی درآمد ندارند، به جای وعده مبهم «پیشرفت»، شاخص‌های از پیش توافق‌شده با سرمایه‌گذار را بررسی کنید. این نگاه ضد رشد نیست؛ فرصتی است برای حفظ اختیار تصمیم‌گیری. وقتی بقا وابسته به بله گفتن سرمایه‌گذار بعدی نباشد، تیم می‌تواند درباره محصول، مشتری و حتی جذب سرمایه از موضع روشن‌تری تصمیم بگیرد.",
      ],
      takeaways: [
        "هر ماه مانده نقد، هزینه خالص و تاریخ پایان پول قطعی را به‌روز کنید.",
        "قول شفاهی سرمایه‌گذار را در برنامه پایه معادل پول دریافت‌شده حساب نکنید.",
        "برای ادامه، کاهش هزینه و توقف، سناریوی عددی و موعد تصمیم بنویسید.",
        "بسنجید کاهش هزینه واقعاً مسیر رسیدن به پایداری را باز می‌کند یا فقط بحران را عقب می‌اندازد.",
        "فروش کوتاه‌مدت را روی مسئله‌ای با پرداخت واقعی مشتری آزمایش کنید.",
        "برای کار سفارشی، قیمت، محدوده و مالکیت محصول را از ابتدا مشخص کنید.",
      ],
      advice: [
        "این هفته سه سناریوی نقدینگی با فرض صفر بودن سرمایه تازه تنظیم کنید.",
        "فهرست هزینه‌ها را از بزرگ‌ترین قلم شروع کنید و اثر هر حذف را بر زمان بقا بسنجید.",
        "با سه مشتری درباره مسئله‌ای که اکنون برای حل آن بودجه دارند گفت‌وگو کنید.",
        "برای هر وعده جذب سرمایه، تاریخ قطعی دریافت یا نقطه تصمیم جایگزین تعیین کنید.",
      ],
    },
    en: {
      paragraphs: [
        "A startup can still have money in the bank and already be in danger. When monthly losses remain high, revenue barely grows, and the operating plan assumes another funding round, the gap between cash on hand and the time needed to become sustainable narrows quickly. The first useful move is to calculate runway using confirmed cash and current net burn, not the valuation from the previous round or an investor's expressions of interest.",
        "Fundraising becomes less certain after the first round, not more automatic. A larger team raises the cost of waiting, while investors expect stronger evidence from a company they can now evaluate against its earlier promises. Optimism can therefore delay changes to revenue and spending, which in turn makes financing harder. Build a base plan that survives without fresh capital and give it explicit dates for changing course.",
        "If that plan does not work, compare three real choices: increase revenue, reduce costs, or close responsibly when there is no credible path forward. Model how each choice changes the cash-out date. Examine major expenses and founder pay before deciding what team size the business can sustain; a small reduction that merely postpones the same crisis is not a solution. Handle any staffing decisions transparently and with care for existing obligations.",
        "For a small team, revenue may be the stronger lever. Ask customers what urgent problem they will pay to solve now, rather than simply repeating the existing product pitch. A tightly scoped paid customization can buy time and reveal a wider product opportunity, but protect the product roadmap, delivery scope, and IP. After any fundraise, operate as though it may be the last: less dependence on the next check preserves the freedom to make better product decisions.",
      ],
      takeaways: [
        "Track confirmed cash, net burn, and the runway date monthly.",
        "Do not treat a possible funding round as committed operating cash.",
        "Compare revenue, expense, and shutdown scenarios with decision deadlines.",
        "Scope short-term custom work so it supports rather than replaces the product.",
      ],
    },
    ar: {
      paragraphs: [
        "قد تملك الشركة الناشئة رصيدا في المصرف وتكون مع ذلك قريبة من أزمة حقيقية. إذا بقي الإنفاق الشهري مرتفعا ونمت الإيرادات ببطء وكانت الخطة تفترض جولة تمويل جديدة، فإن الوقت المتاح للوصول إلى الاستدامة يتقلص. ابدأ بحساب مدة البقاء من النقد المؤكد وصافي الاستنزاف، لا من تقييم الجولة السابقة أو اهتمام شفهي من مستثمر.",
        "لا تصبح الجولة التالية مضمونة لأن الجولة الأولى نجحت. يرتفع الإنفاق بعد توسيع الفريق، فيما ينتظر المستثمرون دليلا أقوى على التقدم. قد يؤدي التفاؤل المفرط إلى تأجيل إصلاح الإيرادات والتكاليف، فيضعف فرص التمويل نفسه. ضع خطة أساسية لا تعتمد على مال جديد وحدد فيها تواريخ واضحة لمراجعة المسار واتخاذ القرار.",
        "إذا لم تكن الخطة قابلة للاستمرار، فقارن ثلاثة خيارات فعلية: زيادة الإيرادات أو خفض النفقات أو إنهاء الشركة بمسؤولية عندما لا يبقى مسار موثوق. احسب تاريخ نفاد النقد في كل خيار. افحص النفقات الكبيرة وأجور المؤسسين قبل تغيير حجم الفريق، وتأكد من أن التخفيض يفتح طريقا إلى الاستدامة بدلا من تأجيل المشكلة فقط. احترم التزامات العاملين عند اتخاذ القرارات الصعبة.",
        "في الفريق الصغير قد تكون زيادة الدخل أجدى من خفض إضافي للنفقات. اسأل العملاء عن مشكلة عاجلة مستعدين للدفع لحلها الآن، لا عن رأيهم المجرد في عرض المنتج. قد يوفر عمل مخصص محدود ومدفوع وقتا ويكشف فرصة لمنتج أوسع، شرط تحديد النطاق والسعر وملكية العمل وحماية مسار المنتج. بعد أي تمويل، أنفق كما لو أنه آخر تمويل خارجي: تقل تبعيتك للجولة المقبلة وتزداد قدرتك على اتخاذ قرار جيد.",
      ],
      takeaways: [
        "حدّث رصيد النقد المؤكد وصافي الاستنزاف وتاريخ نفاده كل شهر.",
        "لا تعامل اهتمام المستثمر أو الوعد الشفهي كمال متاح للإنفاق.",
        "قارن سيناريوهات الإيرادات والنفقات والإغلاق مع موعد قرار لكل منها.",
        "حدد حدود العمل المخصص حتى يدعم المنتج ولا يستبدله.",
      ],
    },
  },
  "Making Startups Powerful": {
    fa: {
      paragraphs: [
        "پرسش «چطور درآمد بیشتری بسازیم؟» برای یک شرکت جوان لازم است، اما معمولاً فقط بهبودهای کوچک پیشنهاد می‌دهد. پرسش قوی‌تر این است: چه تغییری شرکت را برای مشتری قدرتمندتر می‌کند؟ این متن اقتباسی آزاد از ایده‌های مقاله اصلی است، نه ترجمه کامل آن؛ مثال‌ها و تمرین‌های این نسخه برای تبدیل ایده به تصمیم عملی طراحی شده‌اند. قدرت در اینجا به معنی سلطه بر مشتری نیست؛ یعنی توانایی ایجاد ارزش بیشتر، ماندن در رابطه با مشتری و ساختن مزیتی که با هر چرخه قوی‌تر شود.",
        "برای شروع، محدودیت اصلی شرکت را روی یک برگه بنویسید. آیا محصول فقط یک جزء فنی را به شرکت دیگری می‌فروشد؟ آیا رابطه با کاربر در اختیار واسطه است؟ آیا داده یا جریان مالی از محصول عبور نمی‌کند؟ سپس سه مسیر را بررسی کنید: محصول را طوری توسعه دهید که مشتریان دیگر بتوانند روی آن بسازند، بخشی از کار را خودتان انجام دهید و مستقیماً نتیجه نهایی را تحویل دهید، یا در نقطه‌ای از زنجیره قرار بگیرید که تصمیم و رابطه با مشتری شکل می‌گیرد. هیچ‌کدام نسخه آماده نیست؛ هر مسیر باید با یک منفعت روشن برای مشتری آغاز شود.",
        "گاهی شبکه‌سازی از جایی شروع می‌شود که در برنامه اولیه نبوده است. کاربران ممکن است محصول را برای کاری فرعی یا حتی «اشتباه» به کار ببرند، چون آن نیاز برایشان فوری‌تر است. به‌جای اصلاح سریع رفتارشان، این استفاده را ثبت کنید: چه گروهی این کار را انجام می‌دهد، چه نتیجه‌ای می‌گیرد و چه چیزی حاضر است برایش بپردازد؟ اگر یک قابلیت فرعی می‌تواند به استاندارد، بازارگاه یا محل تعامل کاربران تبدیل شود، یک آزمون کوچک برای آن طراحی کنید؛ نه اینکه معماری شرکت را یک‌شبه عوض کنید.",
        "انتخاب مشتری هم بخشی از استراتژی قدرت است. مشتریان کوچک‌تر و در حال رشد معمولاً سریع‌تر تصمیم می‌گیرند و اگر محصول در کارشان جا بیفتد، همراه آن‌ها بزرگ می‌شوید. در مقابل، فروش به سازمان‌های بسیار بزرگ ممکن است ماه‌ها طول بکشد و نتیجه را بیشتر به فرایند خرید وابسته کند تا کیفیت محصول. بررسی کنید آیا می‌توانید محصول را به شکلی عرضه کنید که یک تیم کوچک همین امروز نصب و استفاده کند و قیمت‌گذاری بر اساس استفاده، رشد مشتری را با رشد خودتان هم‌راستا کند.",
        "بازی بلندمدت با بخشیدن ارزش بیشتر از مقدار درآمد کوتاه‌مدت هم‌خوان است. API، قابلیت توسعه، مستندات خوب و حتی بازمتن کردن بخشی از محصول می‌تواند اعتماد و توزیع بسازد؛ به شرطی که برای مشتری واقعاً بهتر باشد. از خودتان نپرسید کدام ویژگی را می‌توان قفل کرد تا پول بیشتری بگیریم؛ بپرسید کدام ارزش تازه را می‌توان ساخت که مشتری و شرکت هر دو از آن منتفع شوند. این تصمیم‌ها باید با ظرفیت تیم و اقتصاد واقعی شرکت سنجیده شوند، نه با شعار.",
        "هر هفته یک مرور کوتاه برگزار کنید: شرکت این هفته در چه نقطه‌ای قدرتمندتر شد و این تغییر چگونه در تجربه مشتری دیده می‌شود؟ اگر پاسخ فقط «کار بیشتری انجام دادیم» است، مسئله را دوباره تعریف کنید. مسیرهای بزرگ‌تر—مالکیت رابطه، جریان پول، شبکه، داده یا فروش به مشتری زودتر—فقط زمانی ارزش دارند که انتخاب مشتری را بهتر کنند. همین قید از جاه‌طلبی بی‌حساب جلوگیری می‌کند و به تیم اجازه می‌دهد از یک محصول کوچک، قدم‌به‌قدم، یک موقعیت ماندگار بسازد.",
      ],
      takeaways: [
        "محدودیت ساختاری شرکت را مشخص کنید: رابطه با مشتری، جریان پول، داده، توزیع یا وابستگی به واسطه.",
        "برای هر ایده بزرگ، یک منفعت قابل مشاهده برای مشتری و یک آزمون کوچک با مسئول و موعد بنویسید.",
        "استفاده‌های غیرمنتظره از محصول را به‌عنوان سیگنال نیاز ثبت کنید، نه صرفاً خطای کاربر.",
        "محصول را برای مشتریانی طراحی کنید که زود تصمیم می‌گیرند و امکان رشد همراه با آن‌ها وجود دارد.",
        "قابلیت توسعه، API یا بازمتن‌سازی را فقط وقتی انتخاب کنید که اعتماد، توزیع یا نتیجه مشتری را بهتر کند.",
        "هر هفته بررسی کنید شرکت چگونه قدرتمندتر شده و این قدرت دقیقاً در کدام رفتار مشتری دیده می‌شود.",
        "از ساختاری که به مشتری ارزش بیشتری می‌دهد شروع کنید؛ قدرت پایدار نتیجه ارزش است، نه جایگزین آن.",
      ],
      advice: [
        "یک جدول سه‌ستونه بسازید: محدودیت فعلی، تغییر ساختاری ممکن، شواهد منفعت برای مشتری.",
        "با پنج مشتری سریع‌تصمیم یک مسیر نصب یا استفاده اولیه را آزمایش کنید و زمان تصمیم را ثبت کنید.",
        "یک استفاده غیرمنتظره از محصول را انتخاب کنید و پیش از هر توسعه، مصاحبه و آزمون محدود انجام دهید.",
        "در جلسه هفتگی قدرت، هر پیشنهاد را با یک معیار نتیجه مشتری و شرط توقف بررسی کنید.",
      ],
    },
    en: {
      paragraphs: [
        "Asking how to make more money matters, but it often produces incremental improvements. A more useful question is what would make the company more powerful for customers over time. This is a free adaptation of the source, not a complete translation; the examples and exercises here are independent applications. Power does not mean controlling customers. It means creating more value, keeping a useful relationship with them, and building an advantage that compounds.",
        "Start by naming the constraint. Is the company only a technical component while someone else owns the customer relationship? Does money or data flow around the product instead of through it? Consider three paths: let other products build on yours, take on more of the customer's difficult work, or move closer to the point where the final customer outcome is decided. None is automatically correct. Each needs a concrete customer benefit and a bounded test.",
        "Unexpected usage can reveal a stronger business. When users apply a product to a peripheral job, record who does it, what outcome they get, and what they would pay to improve. A side feature may become a standard, a marketplace, or the real product, but do not redesign the company overnight. Test the behavior first. Customer choice is the constraint that keeps an ambitious strategy honest.",
        "Customer timing is strategic too. Smaller, fast-moving customers can install a product now, decide on quality, and grow with it. Usage-based pricing can align their growth with yours. APIs, extensibility, documentation, or open source can build trust and distribution, but only when they make the customer's world better. Review one question each week: where did the company become more useful and structurally stronger, and what customer behavior proves it?",
      ],
      takeaways: [
        "Name the structural constraint: customer relationship, money, data, distribution, or an intermediary.",
        "Pair every ambitious move with a visible customer benefit and a bounded test.",
        "Treat unexpected usage as evidence of demand before treating it as misuse.",
        "Prefer customers who decide quickly and can grow with the product.",
        "Use APIs, extensibility, or open source when they improve trust, distribution, or customer outcomes.",
        "Review weekly which customer behavior demonstrates increasing company power.",
      ],
      advice: [
        "Map one constraint, one structural option, and the evidence that would show customer benefit.",
        "Test onboarding with five fast-deciding customers and record time to decision and first value.",
        "Choose one unexpected use case and interview users before building around it.",
        "Require a customer-result metric and a stopping condition for each power-building experiment.",
      ],
    },
    ar: {
      paragraphs: [
        "سؤال كيف نزيد الإيرادات مهم، لكنه يقود غالبا إلى تحسينات صغيرة. السؤال الأقوى هو: ما الذي يجعل الشركة أكثر قوة للعميل مع مرور الوقت؟ هذه معالجة حرة لأفكار المصدر وليست ترجمة كاملة؛ الأمثلة والتمارين هنا تطبيقات مستقلة. القوة لا تعني السيطرة على العملاء، بل تعني خلق قيمة أكبر، والحفاظ على علاقة مفيدة معهم، وبناء ميزة تتراكم.",
        "ابدأ بتسمية القيد الأساسي. هل تبيع الشركة مكوّنا تقنيا بينما يملك طرف آخر علاقة العميل؟ هل يمر المال أو البيانات حول المنتج بدلا من المرور عبره؟ ادرس ثلاثة مسارات: أن تسمح لمنتجات أخرى بالبناء فوق منتجك، أو أن تنجز جزءا أكبر من العمل الصعب للعميل، أو أن تقترب من النقطة التي تتحدد فيها النتيجة النهائية. لا يوجد مسار صحيح تلقائيا؛ يحتاج كل واحد إلى فائدة واضحة للعميل واختبار محدود.",
        "قد يكشف الاستخدام غير المتوقع عن عمل أقوى. عندما يستخدم العملاء المنتج في مهمة جانبية، سجل من يفعل ذلك والنتيجة التي يحصل عليها وما الذي سيدفع لتحسينه. قد تتحول الميزة الجانبية إلى معيار أو سوق أو المنتج الحقيقي، لكن لا تعيد تصميم الشركة في ليلة واحدة. اختبر السلوك أولا. تظل فائدة العميل هي القيد الذي يبقي الطموح منضبطا.",
        "توقيت العميل جزء من الاستراتيجية أيضا. يستطيع العملاء الأصغر والأسرع قرارا تثبيت المنتج الآن والحكم عليه من جودته والنمو معه. ويمكن للتسعير حسب الاستخدام أن يربط نموهم بنموك. قد تبني واجهات البرمجة وقابلية التوسع والتوثيق أو المصدر المفتوح الثقة والتوزيع، لكن فقط عندما تجعل عالم العميل أفضل. راجع كل أسبوع أين أصبحت الشركة أكثر فائدة وأقوى هيكليا، وما السلوك الذي يثبت ذلك.",
      ],
      takeaways: [
        "سم القيد الهيكلي: علاقة العميل أو المال أو البيانات أو التوزيع أو الوسيط.",
        "اربط كل خطوة طموحة بفائدة ظاهرة للعميل واختبار محدود.",
        "اعتبر الاستخدام غير المتوقع دليلا على الطلب قبل اعتباره إساءة استخدام.",
        "فضل العملاء الذين يقررون بسرعة ويمكنهم النمو مع المنتج.",
        "استخدم الواجهات وقابلية التوسع أو المصدر المفتوح عندما تحسن الثقة والتوزيع ونتيجة العميل.",
        "راجع أسبوعيا السلوك الذي يثبت ازدياد قوة الشركة للعميل.",
      ],
      advice: [
        "ارسم قيدا واحدا وخيارا هيكليا واحدا ودليلا يثبت فائدته للعميل.",
        "اختبر بدء الاستخدام مع خمسة عملاء سريعي القرار وسجل زمن القرار وأول قيمة.",
        "اختر استخداما غير متوقعا وأجر مقابلات قبل بناء استراتيجية كاملة حوله.",
        "اشترط مقياسا لنتيجة العميل وشرط توقف لكل تجربة لبناء القوة.",
      ],
    },
  },
  "Killing Your Startup By Listening to Customers": {
    fa: {
      paragraphs: [
        "استیو بلنک در منبع اصلی یک خطای رایج را بررسی می‌کند: تیم از ساختمان بیرون می‌رود، با مشتریان حرف می‌زند و بعد هر چیزی را که می‌شنود می‌سازد. شنیدن، شروع خوبی است اما هدف شناختن مشتری مناسب و پیدا کردن مدل کسب‌وکاری است که بتواند تکرار و مقیاس پیدا کند. این نوشته اقتباسی آزاد است؛ مثال‌ها و تمرین‌های عملی آن برای این صفحه طراحی شده‌اند.",
        "فرض کنید تیمی ابزار ساده‌ای برای پیگیری کارهای روزانه ساخته است. چند کاربر می‌گویند گزارش‌های بیشتر، اتصال‌های تازه و گزینه‌های سفارشی می‌خواهند. اگر تیم همه درخواست‌ها را به محصول اضافه کند، شاید استفاده کوتاه‌مدت بالا برود اما هنوز معلوم نیست چه کسی برای نتیجه بهتر پول می‌دهد. هر درخواست را به یک کار واقعی وصل کنید: چه کسی، در چه موقعیتی، با کدام مانع روبه‌رو است و اکنون چه راهی برای حل آن دارد؟ کاربر، خریدار و پرداخت‌کننده ممکن است سه نفر متفاوت باشند.",
        "گفت‌وگو و آزمایش باید به یک فرض مدل کسب‌وکار وصل شوند. برای یک بخش محدود بنویسید چه چیزی باید ثابت شود: آیا کاربر در هفته چند بار به نتیجه می‌رسد؟ آیا حاضر است برای صرفه‌جویی قابل مشاهده پول بدهد؟ آیا هزینه رسیدن به او از ارزش طول عمرش کمتر است؟ نظرسنجی درباره علاقه، به‌تنهایی، این پاسخ را نمی‌دهد. رفتار واقعی، ادامه استفاده، معرفی همکار یا پرداخت آزمایشی شواهد قوی‌تری هستند؛ با این حال هر کدام را در زمینه و اندازه نمونه خود تفسیر کنید.",
        "قیمت‌گذاری و مدل فریمیوم هم فرضیه‌اند، نه جایزه‌ای برای پایان ساخت محصول. پیش از بازکردن دسترسی رایگان برای همه، مشخص کنید کدام گروه باید پول بدهد و چه لحظه‌ای ارزش را می‌بیند. یک آزمایش کوچک می‌تواند دو بسته قیمت، یک تعهد خرید یا یک پایلوت محدود داشته باشد. معیار را قبل از آزمون بنویسید: مثلاً مشتری باید در یک فرایند واقعی به نتیجه برسد و برای ادامه زمان یا بودجه مشخص کنار بگذارد. اگر کسی استفاده می‌کند اما برنمی‌گردد یا پرداخت را عقب می‌اندازد، این داده باید فرض محصول و بازار را تغییر دهد.",
        "تمرکز یعنی انتخاب مشتریانی که با مدل شما سازگارند، نه تلاش برای راضی‌کردن همه. ممکن است لازم باشد بخشی از کاربران را کنار بگذارید تا تیم برای گروهی که مسئله فوری، اختیار تصمیم و توان پرداخت دارد خدمت بهتری بسازد. این حذف باید بر اساس شواهد باشد: نرخ بازگشت، کیفیت نتیجه، زمان فروش و هزینه پشتیبانی را برای بخش‌ها جدا کنید. عدد بزرگ ثبت‌نام، بدون فهم اینکه چه کسی می‌ماند و چرا، فقط اندازه فهرست است.",
        "هر هفته یک یادداشت کوتاه مدل کسب‌وکار را به‌روزرسانی کنید: کدام بخش را هدف گرفته‌ایم، چه مسئله‌ای را حل می‌کنیم، چه کسی پرداخت می‌کند، کدام آزمایش اجرا شد و چه چیزی تصمیم بعدی را تغییر می‌دهد. درخواست‌های تازه را در یک صف نگه دارید و تا وقتی به فرضی قابل سنجش وصل نشده‌اند، به تعهد توسعه تبدیل نکنید. اگر شواهد مبهم است، دامنه آزمایش را کوچک‌تر کنید؛ اگر یک بخش بارها نتیجه و پرداخت نشان می‌دهد، سرمایه‌گذاری را به همان مسیر محدود و قابل بازگشت منتقل کنید.",
      ],
      takeaways: [
        "هدف گفت‌وگوی مشتری، فهم بخش مناسب و مدل کسب‌وکار است؛ رضایت همه معیار کافی نیست.",
        "هر درخواست ویژگی را به کاربر، موقعیت، مانع و نتیجه قابل مشاهده وصل کنید.",
        "کاربر، خریدار و پرداخت‌کننده را جداگانه مشخص کنید و فرض رابطه میان آن‌ها را بیازمایید.",
        "برای قیمت‌گذاری و فریمیوم معیار رفتاری و شرط تصمیم بنویسید، نه فقط تعداد ثبت‌نام.",
        "بازگشت، نتیجه واقعی و پرداخت آزمایشی را در کنار هزینه جذب و پشتیبانی بسنجید.",
        "بخش‌هایی را که با مدل شما سازگار نیستند با شواهد کنار بگذارید تا تمرکز تیم حفظ شود.",
        "یادداشت هفتگی مدل کسب‌وکار را با هر آزمایش به‌روزرسانی و فرض‌های ضعیف را کوچک‌تر کنید.",
      ],
      advice: [
        "تمرین تحریری: برای سه بخش مشتری، مسئله فوری، تصمیم‌گیرنده، پرداخت‌کننده، نتیجه مورد انتظار و شاهد بعدی را در یک جدول بنویسید.",
        "یک پایلوت محدود طراحی کنید که در آن مشتری برای نتیجه واقعی زمان یا بودجه مشخصی متعهد شود؛ معیار ادامه را پیش از شروع تعیین کنید.",
        "در پایان هر هفته فقط یک درخواست ویژگی را به آزمایش تبدیل کنید و بقیه را تا روشن‌شدن فرض در صف نگه دارید.",
      ],
    },
    en: {
      paragraphs: [
        "Steve Blank examines a common failure: a team leaves the building, talks to customers, and then builds everything it hears. Listening is a useful start, but the goal is to understand which customers fit a repeatable, scalable business model. This is a free adaptation; the examples and exercises on this page are independent applications.",
        "Imagine a team that built a simple tool for tracking daily work. Users ask for reports, integrations, and customization. Adding every request may increase short-term activity without showing who will pay for a better outcome. Tie each request to a real job: who has the problem, in what situation, what blocks them, and what do they do today? A user, buyer, and payer may be different people.",
        "Conversations and experiments should sharpen a business-model hypothesis. For one narrow segment, write what must be true: how often does the user reach an outcome, will someone pay for measurable savings, and is the cost of reaching that customer lower than the value they create? Interest surveys cannot answer all of this. Repeated use, a referral, or a paid pilot is stronger evidence, interpreted within the limits of the test.",
        "Pricing and freemium are hypotheses, not rewards for finishing the product. Decide which group pays and when it experiences value before opening free access to everyone. Test two packages, a purchase commitment, or a bounded pilot. Set the decision rule first: the customer should reach a real outcome and reserve a defined budget or amount of time to continue. If users try the product and disappear, update the product and market assumptions.",
        "Focus means choosing customers who fit the model rather than trying to satisfy everyone. Some users may need to be dropped so the team can serve a segment with an urgent problem, decision authority, and ability to pay. Compare return rate, outcome quality, sales time, and support cost by segment. A large sign-up count without knowing who stays and why is only a list size.",
        "Review the business model weekly: target segment, customer problem, payer, experiment, and the evidence that would change the next decision. Keep feature requests in a queue until they become testable hypotheses. When evidence is unclear, narrow the test. When one segment repeatedly shows outcomes and payment, move more effort into that path while keeping the next commitment reversible.",
      ],
      takeaways: [
        "Use customer conversations to identify a segment and business model, not to please everyone.",
        "Tie every feature request to a user, situation, obstacle, and observable outcome.",
        "Separate user, buyer, and payer, then test the relationship among them.",
        "Set behavioral criteria for pricing and freemium before measuring sign-ups.",
        "Measure return, real outcomes, and payment alongside acquisition and support cost.",
        "Drop segments that conflict with the model when the evidence supports that choice.",
        "Update a short business-model memo after each experiment and shrink weak assumptions.",
      ],
      advice: [
        "Map three customer segments with their urgent problem, decision-maker, payer, expected outcome, and next evidence.",
        "Run a bounded pilot that requires a real outcome and a defined time or budget commitment; set the continuation rule first.",
        "Turn one feature request per week into a test and keep the rest queued until its hypothesis is clear.",
      ],
    },
    ar: {
      paragraphs: [
        "يفحص ستيف بلانك خطأ شائعا: يخرج الفريق من المكتب ويتحدث مع العملاء ثم يبني كل ما يسمعه. الاستماع بداية مفيدة، لكن الهدف هو فهم العملاء الذين يناسبون نموذجا تجاريا قابلا للتكرار والتوسع. هذه معالجة حرة للمصدر؛ الأمثلة والتمارين في هذه الصفحة تطبيقات مستقلة.",
        "تخيلوا فريقا بنى أداة بسيطة لمتابعة العمل اليومي. يطلب المستخدمون تقارير وتكاملات وخيارات تخصيص. قد يزيد تنفيذ كل الطلبات النشاط القصير من دون أن يوضح من سيدفع مقابل نتيجة أفضل. اربطوا كل طلب بمهمة فعلية: من يواجه المشكلة، وفي أي موقف، وما العائق، وماذا يفعل اليوم؟ قد يكون المستخدم والمشتري والدافع أشخاصا مختلفين.",
        "يجب أن توضح المحادثات والتجارب فرضية نموذج العمل. اختاروا شريحة ضيقة واكتبوا ما الذي يجب أن يكون صحيحا: كم مرة يصل المستخدم إلى نتيجة، وهل سيدفع أحد مقابل توفير قابل للقياس، وهل تكلفة الوصول إليه أقل من القيمة التي يولدها؟ لا تجيب استطلاعات الاهتمام عن كل ذلك. الاستخدام المتكرر أو الإحالة أو التجربة المدفوعة دليل أقوى، مع تفسيره ضمن حدود الاختبار.",
        "التسعير وفريميوم فرضيتان وليسا مكافأة بعد إنهاء المنتج. حددوا من سيدفع ومتى يرى القيمة قبل فتح الوصول المجاني للجميع. اختبروا حزمتين أو التزام شراء أو تجربة محدودة. اكتبوا قاعدة القرار مسبقا: يجب أن يحقق العميل نتيجة حقيقية ويحجز وقتا أو ميزانية محددة للاستمرار. إذا جرب المستخدمون المنتج ثم اختفوا، فهذه إشارة لتحديث افتراضات المنتج والسوق.",
        "التركيز يعني اختيار العملاء الملائمين للنموذج لا محاولة إرضاء الجميع. قد يلزم التخلي عن بعض المستخدمين حتى يخدم الفريق شريحة ذات مشكلة عاجلة وسلطة قرار وقدرة على الدفع. قارنوا معدل العودة وجودة النتيجة ومدة البيع وتكلفة الدعم بين الشرائح. كثرة التسجيلات بلا معرفة من يبقى ولماذا ليست إلا حجما لقائمة.",
        "راجعوا نموذج العمل كل أسبوع: الشريحة المستهدفة، مشكلة العميل، الدافع، التجربة، والدليل الذي يغير القرار التالي. ضعوا طلبات الميزات في قائمة حتى تتحول إلى فرضيات قابلة للاختبار. عندما يكون الدليل غامضا صغروا التجربة. وعندما تظهر شريحة نتيجة ودفعا مرارا، انقلوا الجهد إليها مع إبقاء الالتزام التالي قابلا للتراجع.",
      ],
      takeaways: [
        "استخدموا محادثات العملاء لاكتشاف الشريحة ونموذج العمل، لا لإرضاء الجميع.",
        "اربطوا كل طلب ميزة بمستخدم وموقف وعائق ونتيجة يمكن ملاحظتها.",
        "افصلوا بين المستخدم والمشتري والدافع ثم اختبروا العلاقة بينهم.",
        "حددوا معايير سلوكية للتسعير وفريميوم قبل عد التسجيلات.",
        "قيسوا العودة والنتيجة والدفع إلى جانب تكلفة الوصول والدعم.",
        "اتركوا الشرائح التي تتعارض مع النموذج عندما يؤيد الدليل ذلك.",
        "حدثوا مذكرة قصيرة لنموذج العمل بعد كل تجربة وصغروا الافتراضات الضعيفة.",
      ],
      advice: [
        "ارسموا ثلاث شرائح مع المشكلة العاجلة وصاحب القرار والدافع والنتيجة المتوقعة والدليل التالي.",
        "نفذوا تجربة محدودة تتطلب نتيجة حقيقية والتزاما بوقت أو ميزانية محددين، واكتبوا شرط الاستمرار قبل البدء.",
        "حولوا طلب ميزة واحدا كل أسبوع إلى اختبار وأبقوا الباقي في القائمة حتى تتضح فرضيته.",
      ],
    },
  },
  "Blitzscaling — Book Summary": {
    "fa": {
      "paragraphs": [
        "ایده مرکزی کتاب ساده و در عین حال پرریسک است: در بعضی بازارها، برنده کسی نیست که کارآمدتر است؛ برنده کسی است که زودتر به مقیاس می‌رسد. نویسندگان این راهبرد را «بلیتس‌اسکیلینگ» می‌نامند: اولویت دادن آگاهانه به سرعت، حتی به قیمت ناکارآمدی، در شرایطی که عدم‌قطعیت بالاست و بازار به اولین بازیگر بزرگ پاداش نامتناسب می‌دهد.",
        "نکته مهم کتاب این است که بلیتس‌اسکیلینگ برای همه شرکت‌ها نیست. نویسندگان چهار عامل را شرط مناسب بودن آن می‌دانند: بازار بزرگ، کانال توزیع قابل اتکا، حاشیه سود ناخالص بالا، و اثر شبکه‌ای. هرچه این چهار عامل قوی‌تر باشند، سرعت بیشتر توجیه دارد؛ و هرچه ضعیف‌تر باشند، رشد شتاب‌زده فقط سوختن نقدینگی است.",
        "کتاب همچنین سه نوع نوآوری را هم‌زمان لازم می‌داند: نوآوری در مدل کسب‌وکار، در استراتژی، و در مدیریت. پیام عملی‌اش این است که مقیاس فقط مسئله فروش بیشتر نیست؛ سازمانی که برای ده نفر طراحی شده، برای هزار نفر کار نمی‌کند.",
        "برای همین، نویسندگان رشد را در پنج مرحله بر اساس اندازه تیم توضیح می‌دهند: خانواده (۱ تا ۹ نفر)، قبیله (۱۰ تا ۹۹)، روستا (۱۰۰ تا ۹۹۹)، شهر (۱٬۰۰۰ تا ۹٬۹۹۹) و ملت (۱۰٬۰۰۰ نفر به بالا). در هر گذار، عادت‌های مدیریت قبلی می‌شکنند و بنیان‌گذار باید نقشش را از نو تعریف کند؛ از انجام‌دهنده به سازنده سیستم.",
        "بخش قابل توجه کتاب به تصمیم‌های خلاف شهود در دوره رشد سریع اختصاص دارد: پذیرفتن مقداری آشفتگی، خاموش کردن فقط آتش‌های حیاتی، استخدام «به‌اندازه کافی خوب برای همین مرحله» به جای انتظار برای فرد ایده‌آل، و تحمل موقت مدیریت ناقص تا وقتی ساختارها برسند. این‌ها توصیه به بی‌نظمی نیستند؛ اولویت‌بندی سخت‌گیرانه‌اند وقتی منابع و زمان محدود است.",
        "حدود این رویکرد هم روشن است: خود نویسندگان تأکید می‌کنند که بلیتس‌اسکیلینگ بدون تناسب محصول و بازار، یا در بازاری که به مقیاس پاداش نمی‌دهد، نسخه‌ای برای شکست سریع‌تر است. هزینه‌اش هم واقعی است: فشار فرهنگی، خطاهای پرهزینه و وابستگی به سرمایه بیرونی. سرعت وقتی استراتژی است که بازار واقعاً «برنده تقریباً همه‌چیز را می‌برد» باشد.",
        "برداشت تحریریه، جدا از ادعاهای نویسندگان: برای تیمی که در بازار ایران می‌سازد، ترجمه عملی کتاب می‌تواند یک آزمون چهارسؤالی قبل از هر جهش هزینه باشد: بازار چقدر بزرگ است؟ توزیع ما چقدر قابل تکرار است؟ حاشیه سود اجازه خطا می‌دهد؟ و اثر شبکه‌ای واقعی داریم یا فقط امیدواریم؟ اگر پاسخ بیشتر این‌ها منفی است، نسخه درست کتاب برای ما «آهسته‌تر و دقیق‌تر» است، نه سریع‌تر. و اگر مثبت است، درس دوم کتاب مهم می‌شود: مدیریت مرحله بعد را از امروز طراحی کنیم، نه وقتی بحران رسید.",
        "درباره پوشش منابع: این متن یک سنتز اصیل و کوتاه بر اساس معرفی ناشر و نویسندگان، صفحه رسمی کتاب و منابع پشتیبان است؛ خوانش کامل کتاب نیست و هیچ نقل‌قول مستقیمی از کتاب در آن نیامده است."
      ],
      "takeaways": [
        "قبل از جهش هزینه، چهار عامل رشد را صادقانه بسنج: اندازه بازار، توزیع، حاشیه سود و اثر شبکه‌ای.",
        "بدون تناسب محصول و بازار، سرعت فقط شکست را سریع‌تر می‌کند.",
        "در هر مرحله رشد، نقش بنیان‌گذار و عادت‌های مدیریت باید از نو طراحی شود.",
        "در دوره رشد سریع فقط آتش‌های حیاتی را خاموش کن؛ بقیه را آگاهانه تحمل کن.",
        "مدیریت مرحله بعد را پیش از رسیدن بحران طراحی کن."
      ]
    },
    "en": {
      "paragraphs": [
        "The book's central idea is simple and risky: in some markets the winner is not the most efficient company, but the one that reaches scale first. The authors call this blitzscaling — deliberately prioritizing speed over efficiency under uncertainty, when the market rewards the first mover at scale.",
        "Crucially, the authors argue this path is not for every company. They point to four growth factors that make it viable: a large market, a dependable distribution channel, high gross margins, and network effects. The stronger these are, the more speed is justified; the weaker they are, the more rapid growth is just burning cash.",
        "They also argue that scaling requires three kinds of innovation at once: in the business model, in strategy, and in management. A company designed for ten people does not work at a thousand.",
        "Their five stages, by headcount — Family (1–9), Tribe (10–99), Village (100–999), City (1,000–9,999), Nation (10,000+) — describe how each transition breaks the previous management habits and forces founders to move from doing the work to building the system that does the work.",
        "The counterintuitive part of the book is about triage under speed: accepting some chaos, fighting only the fires that matter, hiring people who are good enough for the current stage, and tolerating imperfect management until structure catches up. This is not a celebration of disorder; it is strict prioritization when time and resources are scarce.",
        "The limits matter as much as the promise: without product–market fit, or in a market that does not reward scale, blitzscaling is a faster way to fail. Speed is a strategy only when the market truly is winner-take-most.",
        "Editorial note, separate from the authors' claims: before any spending surge, test the four factors honestly — market size, repeatable distribution, margin headroom, and real network effects. If most answers are no, the right lesson is to go slower and sharper, not faster.",
        "On source coverage: this is an original, concise synthesis based on the publisher's and authors' introductions, the book's official site, and supporting sources; it is not a full reading of the book and contains no direct quotations from it."
      ],
      "takeaways": [
        "Test the four growth factors honestly before any spending surge.",
        "Without product–market fit, speed only fails faster.",
        "Redesign the founder's role and management habits at each stage of scale.",
        "Under rapid growth, fight only the fires that matter.",
        "Design next-stage management before the crisis arrives."
      ]
    },
    "ar": {
      "paragraphs": [
        "الفكرة المركزية في الكتاب بسيطة ومحفوفة بالمخاطر: في بعض الأسواق، الفائز ليس الأكثر كفاءة بل من يصل إلى الحجم الكبير أولاً. يسمي المؤلفان ذلك «بليتزسكيلينغ»: تقديم السرعة على الكفاءة بوعي في ظل عدم اليقين، عندما يكافئ السوق أول من يصل إلى نطاق واسع.",
        "يؤكد المؤلفان أن هذا المسار لا يناسب كل شركة؛ بل يحتاج إلى أربعة عوامل نمو: سوق كبير، وقناة توزيع موثوقة، وهوامش ربح إجمالية عالية، وتأثيرات شبكية. وكلما ضعفت هذه العوامل، أصبح النمو السريع مجرد حرق للنقد.",
        "كما يصفان خمس مراحل للنمو بحسب حجم الفريق: العائلة (١–٩)، القبيلة (١٠–٩٩)، القرية (١٠٠–٩٩٩)، المدينة (١٬٠٠٠–٩٬٩٩٩)، الأمة (١٠٬٠٠٠ فأكثر)، حيث تنكسر عادات الإدارة السابقة عند كل انتقال. والحدّ الأساسي واضح: بلا ملاءمة بين المنتج والسوق، السرعة طريق أسرع إلى الفشل.",
        "هذا ملخص أصيل وموجز يستند إلى تعريف الناشر والمؤلفين والموقع الرسمي للكتاب ومصادر داعمة؛ وليس قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة منه."
      ],
      "takeaways": [
        "اختبر عوامل النمو الأربعة بصدق قبل أي قفزة في الإنفاق.",
        "بلا ملاءمة بين المنتج والسوق، السرعة تسرّع الفشل فقط.",
        "أعد تصميم دور المؤسس وعادات الإدارة في كل مرحلة نمو.",
        "في النمو السريع، عالج الحرائق الحاسمة فقط."
      ]
    }
  },
  "Startup Playbook": {
    "ar": {
      "paragraphs": [
        "كتب سام ألتمان هذا الدليل عام 2015 عبر واي كومبيناتور للمؤسسين الجدد، وجمع فيه نصائح متفرقة في إطار واحد مختصر. يقوم الإطار على أربعة عناصر مترابطة: فكرة واضحة في سوق ذي معنى، وفريق قادر، ومنتج يريده المستخدمون فعلاً، وتنفيذ منضبط.",
        "في موضوع الفكرة، يشدد ألتمان على إجابة بسيطة عما يُبنى ولمن ولماذا الآن، ويعد السوق جزءاً من الفكرة نفسها من حيث حجمه ونموه ومستقبله. كما يفضل الاختبار المبكر عبر إطلاق محدود أو محاولة بيع على النقاش النظري الطويل.",
        "أما المنتج الجيد فيبدأ عنده برضا عميق لدى مجموعة صغيرة وحقيقية من المستخدمين، لا بانتباه سطحي من جمهور واسع. ويتحقق ذلك بالحوار المباشر والإطلاق السريع والتحسين المستمر، مع توظيف انتقائي وفريق قادر على حل المشكلات بموارد محدودة.",
        "رأينا التحريري أن قيمة الدليل في بساطته لا في جدة كل نصيحة على حدة، وأنه خريطة لترتيب الأسئلة أكثر منه وصفة صالحة لكل سوق ومرحلة دون تعديل."
      ],
      "takeaways": [
        "قيّم الفكرة وسوقها معاً.",
        "رضا مجموعة صغيرة بعمق أهم من انتباه واسع وسطحي.",
        "التوظيف يشكل جودة التنفيذ منذ البداية.",
        "التركيز يعني ترك الأعمال قليلة الأثر عمداً."
      ]
    },
    "en": {
      "paragraphs": [
        "Sam Altman's 2015 guide, published through Y Combinator, was written for people new to startups and gathers common advice into one compact frame. Its centre is four connected parts: a clear idea in a meaningful market, a capable team, a product users genuinely want, and disciplined execution.",
        "On the idea, Altman stresses a plain answer to what is being built, for whom, and why now. The market is part of the idea itself, including its present size, growth, and likely future. Early tests through a limited launch or an attempt to sell are treated as more useful than prolonged theory.",
        "A strong product, in this account, begins with deep satisfaction among a small but real group of users rather than shallow attention from a large crowd. Direct conversations, fast release, and steady improvement based on actual behaviour are the route toward that outcome, supported by selective hiring and a founding team able to solve problems with limited resources.",
        "Execution combines focus with intensity: few priorities, measured growth, attention to unit economics, and limited anxiety about competitors. The chief executive's work is framed as setting direction, bringing in and keeping the right people, and securing the resources needed to continue.",
        "Our editorial take is that the guide's value lies in its simplicity rather than the novelty of each point. It works best as a map for ordering questions, not as a formula that fits every market or stage unchanged."
      ],
      "takeaways": [
        "Judge the idea and its market together.",
        "Deep satisfaction in a small user group matters more than scattered attention.",
        "Hiring shapes execution quality from the start.",
        "Focus means deliberately leaving low-impact work aside."
      ]
    },
    "fa": {
      "paragraphs": [
        "راهنمای سم آلتمن، که در سال ۲۰۱۵ از مسیر وای کامبینیتور منتشر شد، برای بنیان‌گذاران تازه‌کار نوشته شده و کوشش می‌کند توصیه‌های پراکنده درباره شروع شرکت را در یک چارچوب فشرده کنار هم بگذارد. محور آن چهار جزء به‌هم‌پیوسته است: ایده‌ای روشن در بازاری معنادار، تیمی توانمند، محصولی که کاربران واقعاً بخواهند و اجرایی منضبط.",
        "در بخش ایده، تأکید بر پاسخ ساده به این پرسش است که چه چیزی ساخته می‌شود، برای چه کسی و چرا اکنون. آلتمن بازار را جدا از ایده نمی‌بیند؛ اندازه امروز، سرعت رشد و چشم‌انداز آینده بازار بخشی از کیفیت خود ایده است. آزمودن زودهنگام با عرضه محدود یا تلاش برای فروش، از بحث نظری طولانی ارزشمندتر دانسته می‌شود.",
        "تیم در این چارچوب فقط مجموعه‌ای از مهارت‌ها نیست. پایداری، توان حل مسئله با منابع محدود و شناخت عمیق مسئله از ویژگی‌هایی است که برای بنیان‌گذاران برجسته می‌شود. استخدام نیز باید گزینشی و آهسته باشد، زیرا هر عضو تازه هم فرهنگ و هم سرعت تصمیم‌گیری را تغییر می‌دهد.",
        "محصول خوب از نظر نویسنده با رضایت عمیق گروهی کوچک اما واقعی از کاربران آغاز می‌شود، نه با جلب توجه سطحی جمعیت بزرگ. گفت‌وگوی مستقیم با کاربران، عرضه سریع و بهبود پیوسته بر اساس رفتار واقعی، راه رسیدن به چنین محصولی معرفی می‌شود.",
        "در اجرا، تمرکز و شدت عمل در کنار هم قرار می‌گیرند: انتخاب چند اولویت محدود، سنجش رشد، توجه به اقتصاد واحد و پرهیز از وسواس نسبت به رقبا. نقش مدیرعامل نیز تعیین جهت، جذب و حفظ افراد مناسب و تأمین منابع لازم برای ادامه مسیر دانسته می‌شود.",
        "برداشت تحریریه ما این است که ارزش اصلی این راهنما در سادگی آن است، نه در تازگی تک‌تک توصیه‌ها. خواننده باید آن را نقشه‌ای برای مرتب‌کردن پرسش‌ها بداند، نه دستورالعملی که در هر بازار و هر مرحله‌ای بدون تغییر جواب بدهد."
      ],
      "takeaways": [
        "ایده و بازار را جدا از هم ارزیابی نکنید.",
        "رضایت عمیق گروهی کوچک از کاربران، نشانه‌ای مهم‌تر از توجه پراکنده است.",
        "تیم و استخدام، کیفیت اجرا را از همان ابتدا شکل می‌دهند.",
        "تمرکز یعنی کنار گذاشتن آگاهانه کارهای کم‌اثر.",
        "رشد و اقتصاد واحد باید هم‌زمان دیده شوند."
      ]
    }
  },
  "Working Backwards": {
    "ar": {
      "paragraphs": [
        "تنبيه حول التغطية: هذا تركيب أصيل مبني على تقديم الناشر والمؤلفين للكتاب، لا على قراءة كاملة له، ولا يتضمن أي اقتباس مباشر. صدر كتاب Working Backwards لكولين براير وبيل كار عام 2021، ويستند إلى خبرتهما الطويلة في أمازون لشرح ثقافة الشركة وطرق عملها.",
        "يؤكد تقديم الناشر أن نجاح أمازون لا يُنسب إلى عبقرية قائد واحد، بل إلى مجموعة مبادئ وآليات واضحة وقابلة للتكرار، منها مبادئ القيادة والتركيز على العميل والتفكير طويل الأمد والرغبة في الابتكار والتميز التشغيلي.",
        "في عمل المنتج، الفكرة المحورية هي البدء من تجربة العميل المرغوبة ثم العودة إلى قرارات اليوم. وترافقها آليات تنظيمية مثل حماية مستوى التوظيف، ومسؤولية واضحة ومركزة عن كل مبادرة، وكتابة سرد تحليلي، وقياس مؤشرات المدخلات إلى جانب النتائج النهائية.",
        "رأينا التحريري أن الدرس القابل للنقل ليس تقليد مظهر أمازون، بل اختيار آليات بسيطة قليلة وتعريفها بدقة وتطبيقها باستمرار بما يناسب حجم كل منظمة وسوقها وثقافتها."
      ],
      "takeaways": [
        "ابدأ من تجربة العميل المرغوبة واعمل بالعكس.",
        "المبادئ الثقافية محدودة الأثر دون آليات تنفيذ.",
        "امنح كل مبادرة مسؤولية واضحة ومركزة.",
        "قس مؤشرات المدخلات القابلة للتحكم إلى جانب النتائج."
      ]
    },
    "en": {
      "paragraphs": [
        "A note on coverage: this is an original synthesis based on publisher and author introductions to the book, not on a full reading of it, and it contains no direct quotations. Working Backwards by Colin Bryar and Bill Carr was published in 2021 and draws on the authors' long experience as Amazon executives to explain the company's culture and ways of working.",
        "The publisher's introduction stresses that Amazon's success is not attributed to a single leader's genius, but to a set of clear, repeatable principles and mechanisms. Leadership principles, customer focus, long-term thinking, eagerness to invent, and operational excellence are presented as cultural foundations.",
        "For product work, the central idea is in the title: start from the desired customer experience and work backwards to present decisions. That approach forces a team to clarify the outcome a user should experience before internal constraints dominate the discussion, then plan the path to build it.",
        "Organizational mechanisms also feature prominently in the introduced account, including a quality-guarding role in hiring, clear single-threaded ownership of initiatives, analytical narratives rather than reliance on slides alone, and input metrics alongside final outputs. Examples such as Kindle, Prime, and Amazon Web Services are used by the publisher to show these mechanisms in action.",
        "Our editorial take is that the transferable lesson is not copying Amazon's surface, but choosing a few simple mechanisms, defining them precisely, and applying them consistently. Each organization should test them against its own size, market, and culture."
      ],
      "takeaways": [
        "Start from the desired customer experience and work backwards.",
        "Cultural principles have limited effect without operating mechanisms.",
        "Give each initiative clear, focused ownership.",
        "Measure controllable input metrics alongside final outcomes."
      ]
    },
    "fa": {
      "paragraphs": [
        "درباره پوشش منابع: این متن سنتزی اصیل بر اساس معرفی ناشر و نویسندگان کتاب است، نه حاصل خوانش کامل آن، و هیچ نقل‌قول مستقیمی در آن نیامده است. کتاب Working Backwards نوشته کالین برایر و بیل کار در سال ۲۰۲۱ منتشر شد و تجربه دو مدیر باسابقه آمازون را مبنای توضیح فرهنگ و شیوه کار آن شرکت قرار می‌دهد.",
        "معرفی ناشر بر این نکته تأکید دارد که موفقیت آمازون فقط به نبوغ یک رهبر نسبت داده نمی‌شود، بلکه به مجموعه‌ای از اصول و سازوکارهای روشن و تکرارپذیر پیوند می‌خورد. اصول رهبری، توجه به مشتری، نگاه بلندمدت، میل به نوآوری و تعالی عملیاتی در این معرفی به‌عنوان پایه‌های فرهنگی برجسته می‌شوند.",
        "در حوزه محصول، ایده محوری کتاب از عنوان آن پیداست: حرکت وارونه از تجربه مطلوب مشتری به سوی تصمیم‌های امروز. چنین رویکردی تیم را وادار می‌کند پیش از درگیرشدن با محدودیت‌های داخلی، نتیجه‌ای را که کاربر باید تجربه کند روشن کند و سپس مسیر ساخت را از همان نقطه بچیند.",
        "سازوکارهای سازمانی نیز بخش مهمی از روایت معرفی‌شده‌اند؛ از جمله فرایند استخدام با نقش نگهبان سطح کیفی، مسئولیت روشن و متمرکز برای هر ابتکار، نوشتن روایت‌های تحلیلی به‌جای اتکای صرف به اسلاید و سنجش شاخص‌های ورودی به‌جای تمرکز تنها بر خروجی نهایی. نمونه‌هایی مانند کیندل، پرایم و خدمات ابری آمازون در معرفی ناشر برای نشان‌دادن کاربرد این سازوکارها آمده‌اند.",
        "برداشت تحریریه ما این است که نکته قابل انتقال کتاب، تقلید از ظاهر آمازون نیست؛ انتخاب چند سازوکار ساده، تعریف دقیق آن‌ها و اجرای پیوسته‌شان است. هر سازمانی باید این سازوکارها را با اندازه، بازار و فرهنگ خودش بسنجد و از کپی‌کردن بی‌تغییر پرهیز کند."
      ],
      "takeaways": [
        "از تجربه مطلوب مشتری شروع کنید و به عقب برگردید.",
        "اصول فرهنگی بدون سازوکار اجرایی اثر محدودی دارند.",
        "برای هر ابتکار، مسئولیت روشن و متمرکز تعیین کنید.",
        "شاخص‌های ورودی قابل‌کنترل را کنار نتایج نهایی بسنجید.",
        "سازوکارها را با زمینه سازمان خودتان سازگار کنید."
      ]
    }
  },
  "Growth Loops": {
    "ar": {
      "paragraphs": [
        "في مقال The Universal Growth Loop المنشور على موقعه الشخصي عام 2020، يصف برايان بالفور حلقة تغذية راجعة يراها خلف نمو شركات كثيرة. فنمو المنتج يجذب موارد أكثر وأفضل، من رأس المال إلى الكفاءات، وتسمح تلك الموارد بحل مشكلات جديدة مهمة قد تصنع موجة النمو التالية.",
        "قيمة هذا الإطار تشخيصية؛ فالزخم يضعف لا عند نقص الجهد فقط، بل عند انكسار إحدى حلقات النظام: حين لا يتحول النمو إلى الموارد الصحيحة، أو يوظف الأشخاص غير المناسبين، أو تتوزع الموارد على مشروعات لا تعود إلى النمو.",
        "يدعو بالفور أيضا إلى تخيل الحلقة في دورات مستقبلية والعودة منها إلى قرارات اليوم، لأن التوظيف وجمع رأس المال والرهانات الجديدة تحتاج إلى وقت. كما يحذر من أن النظام ذاته قد ينعكس، فتؤدي إساءة التخصيص إلى تباطؤ النمو وصعوبة جذب الموارد الجيدة.",
        "قراءة تحريرية: السؤال العملي هو ما المورد الذي يصنعه نمو اليوم، وما المشكلة التالية التي سيحلها هذا المورد. إذا غاب الجوابان، فقد يكون النمو زخما لم يتصل بعد بدورته المقبلة."
      ],
      "takeaways": [
        "انظر إلى النمو بوصفه حلقة تغذية راجعة لا تكتيكات منفصلة.",
        "حوّل النمو إلى موارد أفضل، ولا سيما الأشخاص المناسبين.",
        "إساءة تخصيص الموارد قد تعكس الحلقة وتضاعف التراجع.",
        "خطط للدورات المقبلة مبكرا لأن تأمين الموارد يستغرق وقتا."
      ]
    },
    "en": {
      "paragraphs": [
        "In The Universal Growth Loop, published on his own site in 2020, Brian Balfour describes a feedback cycle he sees behind many companies. Product growth attracts more and better resources, from capital to people, and those resources let the company solve new, meaningful problems that can produce the next round of growth.",
        "The value of the frame is diagnostic. Momentum fades not only when effort drops, but when a link in the loop breaks: growth is not converted into the right resources, the wrong people are hired, or resources are spread across projects that do not lead back to growth.",
        "Balfour also argues for playing the loop forward. Because hiring, fundraising, and new bets take time, a team should imagine several future cycles and work backward to what must start now. Planning only for the current quarter can leave a company without options when it most needs them.",
        "The same self-reinforcing system can run in reverse. Misallocated resources flatten growth, flat growth makes strong resources harder to attract, and that scarcity makes both current work and new problem-solving harder. His remedy is a reset: concentrate effort again, even if that means cutting initiatives.",
        "Editorial take: the useful test is concrete. What resource does today's growth create, and which next problem will that resource solve? If neither answer is clear, growth may be momentum that has not yet connected to its next cycle."
      ],
      "takeaways": [
        "Treat growth as a feedback loop, not isolated tactics.",
        "Convert growth into better resources, especially the right people.",
        "Misallocation can reverse the loop and compound decline.",
        "Plan future cycles early because resources take time to secure."
      ]
    },
    "fa": {
      "paragraphs": [
        "برایان بالفور در یادداشت The Universal Growth Loop که در سال ۲۰۲۰ در سایت شخصی او منتشر شد، به حلقه‌ای اشاره می‌کند که به باور او در پس بسیاری از مسیرهای رشد شرکت‌ها حضور دارد. این متن خلاصه‌ای اصیل و کوتاه از همان یادداشت است، نه بازنشر آن.",
        "سازوکار حلقه ساده است: محصول رشد می‌کند، این رشد منابع بیشتری و باکیفیت‌تری، از سرمایه تا نیروی انسانی، جذب می‌کند و آن منابع به شرکت امکان می‌دهند مسئله‌های مهم تازه‌ای را حل کند؛ حل آن مسئله‌ها نیز می‌تواند موج بعدی رشد را بسازد. ارزش این نگاه در دیدن رشد به‌صورت یک نظام بازخوردی است، نه مجموعه‌ای از اقدام‌های جدا از هم.",
        "از همین‌جا می‌توان فهمید چرا بعضی شرکت‌ها شتاب خود را از دست می‌دهند. اگر رشد به جذب منابع مناسب تبدیل نشود، اگر آدم‌های درست به تیم نیایند، یا اگر منابع به پروژه‌هایی بروند که به رشد تازه نمی‌رسند، حلقه ضعیف می‌شود. مسئله فقط کمبود تلاش نیست؛ گسست در یکی از پیوندهای حلقه است.",
        "بالفور همچنین بر جلو بردن ذهنی حلقه تأکید می‌کند: باید چند چرخه آینده را تصور کرد و از آنجا به تصمیم‌های امروز برگشت. چون استخدام و تأمین سرمایه زمان می‌برند و شرط‌بندی‌های تازه نیز یک‌شبه به نتیجه نمی‌رسند، شرکتی که فقط به نیاز همین فصل نگاه کند ممکن است وقتی به منابع و گزینه‌های تازه احتیاج دارد، دست خالی بماند.",
        "نکته هشداردهنده متن این است که نظام‌های خودتقویت‌کننده در جهت عکس هم کار می‌کنند. تخصیص نادرست منابع رشد را کند می‌کند، رشد کند جذب منابع خوب را دشوارتر می‌سازد و این دشواری نگهداشت کارهای جاری و گشودن مسیرهای تازه را هم‌زمان سخت می‌کند. در چنین وضعی، بالفور از بازتنظیم حلقه سخن می‌گوید؛ یعنی تمرکز دوباره نیروها، حتی اگر در کوتاه‌مدت به معنای کنار گذاشتن برخی کارها باشد.",
        "برداشت تحریریه: پرسش عملی برای هر تیم این است که رشد امروز دقیقاً چه منبعی می‌سازد و آن منبع قرار است کدام مسئله بعدی را حل کند. اگر پاسخ این دو پرسش روشن نباشد، عدد رشد به‌تنهایی نشانه سلامت نظام نیست؛ شاید فقط نشانه شتابی باشد که هنوز به چرخه بعدی وصل نشده است."
      ],
      "takeaways": [
        "رشد پایدار را به‌صورت حلقه بازخوردی ببینید، نه اقدام‌های پراکنده.",
        "رشد باید به منابع بهتر، به‌ویژه آدم‌های درست، تبدیل شود.",
        "تخصیص منابع به پروژه‌های بی‌ربط با رشد، حلقه را معکوس می‌کند.",
        "برای چرخه‌های آینده از امروز برنامه بریزید، چون جذب منابع زمان می‌برد.",
        "هنگام افت شتاب، تمرکز دوباره بر چند اولویت می‌تواند بر ادامه همه کارها مقدم باشد."
      ]
    }
  },
  "Radical Candor": {
    "ar": {
      "paragraphs": [
        "هذا توليف موجز يستند إلى تعريف المؤلفة والناشر بكتاب Radical Candor لكيم سكوت، الصادر أول مرة عام 2017. وهو ليس نتيجة قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة، بل خريطة مختصرة للفكرة المقدمة رسميا.",
        "يقوم الإطار المركزي على الجمع بين الاهتمام الشخصي بالناس وتحديهم مباشرة. فالقائد مطالب بأن يهتم بنمو كل فرد وظروفه، وأن يطرح المشكلات بوضوح وفي وقتها حين لا يسير العمل جيدا، ولا يكفي أحد السلوكين وحده.",
        "وتقابل التعريفات الرسمية هذا التوازن بثلاثة إخفاقات مألوفة: اهتمام بلا تحد يتحول إلى صمت لطيف يترك المشكلة، وتحد بلا اهتمام يصبح قسوة تضر بالثقة، وغيابهما معا يجعل التواصل حذرا وسياسيا. كما تشمل التغذية الراجعة الثناء الدقيق وطلب النقد والتوجيه المساعد على النمو.",
        "قراءة تحريرية: القيمة العملية هي التعامل مع الصراحة بوصفها مهارة قابلة للتدريب لا سمة ثابتة. وقبل أي حوار صعب يمكن سؤال النفس هل الاهتمام ظاهر للطرف الآخر، وهل النقطة الأساسية واضحة بما يكفي للتصرف بناء عليها."
      ],
      "takeaways": [
        "الاهتمام الشخصي والتحدي المباشر يجب أن يجتمعا.",
        "الصمت اللطيف يترك المشكلات، والحدة بلا اهتمام تكسر الثقة.",
        "تشمل التغذية الراجعة الثناء الدقيق وطلب النقد.",
        "يستند هذا الملخص إلى التعريفات الرسمية لا إلى قراءة كاملة."
      ]
    },
    "en": {
      "paragraphs": [
        "This is a short synthesis based on the author and publisher introductions to Kim Scott Radical Candor, first published in 2017. It is not based on a full reading of the book and contains no direct quotations, so it should be read as a compact map of the presented idea rather than a substitute for the book.",
        "The central framework joins two behaviors: caring personally about people and challenging them directly. A leader is expected both to care about each person's growth and situation, and to raise problems clearly and promptly when work is not going well. Either behavior on its own is insufficient.",
        "Official introductions contrast that balance with three familiar failures. Care without challenge can become kind silence that leaves problems untouched; challenge without care turns abrasive and damages trust; neither produces guarded, political communication. The framework labels these ruinous empathy, obnoxious aggression, and manipulative insincerity.",
        "Feedback in this view is broader than criticism. It includes specific praise, inviting criticism of one's own leadership, and guidance that helps people grow, within a culture where a cohesive team can achieve results it is proud of without losing its humanity.",
        "Editorial take: the practical value is treating candor as a trainable skill rather than a fixed trait. Before a hard conversation, a team can ask whether care is visible to the other person and whether the main point is clear enough to act on."
      ],
      "takeaways": [
        "Personal care and direct challenge belong together.",
        "Kind silence leaves problems unsolved; careless bluntness breaks trust.",
        "Feedback includes specific praise and inviting criticism.",
        "This summary rests on official introductions, not a full reading."
      ]
    },
    "fa": {
      "paragraphs": [
        "این متن سنتزی کوتاه بر پایه معرفی رسمی نویسنده و ناشر از کتاب Radical Candor اثر کیم اسکات است که نخستین بار در سال ۲۰۱۷ منتشر شد؛ حاصل خوانش کامل کتاب نیست و هیچ نقل‌قول مستقیمی در آن نیامده است. بنابراین آنچه در ادامه می‌آید نقشه‌ای فشرده از ایده مرکزی معرفی‌شده است، نه جایگزین خود کتاب.",
        "ایده مرکزی چارچوب اسکات پیوند دو رفتار است: توجه واقعی به انسان‌ها و چالش مستقیم و روشن. رهبر هم باید برای رشد و وضعیت افرادش اهمیت قائل شود و هم وقتی کاری درست پیش نمی‌رود، آن را بی‌پرده و به‌موقع مطرح کند. هیچ‌کدام از این دو به‌تنهایی کافی نیست.",
        "معرفی‌های رسمی کتاب سه لغزش آشنا را در برابر این نقطه تعادل می‌گذارند. توجه بدون چالش می‌تواند به سکوت مهربانانه‌ای بدل شود که مسئله را حل نمی‌کند؛ چالش بدون توجه به تندی و آسیب به رابطه می‌انجامد؛ و نبود هر دو، گفت‌وگو را به احتیاط و پنهان‌کاری سیاسی نزدیک می‌کند. نام‌های چارچوب برای این وضعیت‌ها به ترتیب همدلی ویرانگر، پرخاشگری زننده و ناصداقتی دست‌کارانه است.",
        "در این نگاه، بازخورد فقط نقد نیست؛ ستایش دقیق، درخواست نقد از دیگران و راهنمایی‌ای که به رشد فرد کمک کند نیز بخشی از آن است. مدیر مسئول ساختن فرهنگی است که در آن گفتن و شنیدن حقیقت کاری عادی شود، تیم منسجم بماند و نتیجه‌ای به دست آید که اعضا به آن افتخار کنند.",
        "نکته مهم دیگر، انسانی ماندن رهبری است. صراحت در این چارچوب مجوز بی‌ملاحظگی نیست؛ برعکس، قرار است اعتماد بسازد تا حرف دشوار شنیده شود و به اصلاح بینجامد. به همین دلیل کیفیت رابطه، زمان‌بندی و وضوح پیام از خود پیام جدا نیستند.",
        "برداشت تحریریه: ارزش عملی این چارچوب در تبدیل صراحت به مهارتی تمرین‌پذیر است، نه ویژگی شخصیتی ثابت. تیم می‌تواند پیش از هر گفت‌وگوی دشوار دو پرسش بپرسد: آیا توجه ما به طرف مقابل برای او محسوس است و آیا نکته اصلی را آن‌قدر روشن گفته‌ایم که قابل اقدام باشد؟"
      ],
      "takeaways": [
        "توجه شخصی و چالش مستقیم باید هم‌زمان حضور داشته باشند.",
        "مهربانیِ بی‌صراحت مسئله را حل نمی‌کند و تندیِ بی‌توجه اعتماد را می‌شکند.",
        "بازخورد شامل ستایش دقیق و درخواست نقد نیز می‌شود.",
        "هدف صراحت ساختن اعتماد و اصلاح است، نه نمایش قدرت.",
        "این خلاصه بر معرفی رسمی نویسنده و ناشر تکیه دارد، نه خوانش کامل کتاب."
      ]
    }
  },
  "How to Think for Yourself": {
    "ar": {
      "paragraphs": [
        "يرى بول غراهام في مقاله الصادر في نوفمبر ٢٠٢٠ أن الصواب وحده لا يكفي في بعض الأعمال؛ إذ يجب أن تكون الفكرة صائبة وجديدة معًا. فمن يكرر ما يعرفه الجميع لا يصنع ميزة، والقيمة تأتي من ملاحظة ما فات الآخرين، وهذا يتطلب تفكيرًا مستقلًا عن المحيط.",
        "ويلاحظ غراهام أن الناس يخطئون عادة في تقدير موقعهم بين الامتثال والاستقلال، فقد يشعر المرء بالاستقلال بينما يختلف في أمور هامشية ويردد رأي بيئته في الأمور الجوهرية. لذلك لا يُقاس الاستقلال بالشعور، بل بالمواضع التي يبتعد فيها الشخص فعلًا عن الجماعة.",
        "ويقترح عادات عملية: تقليل التعرض للآراء السائدة، ومصاحبة المستقلين في تفكيرهم، والفضول تجاه الأفكار التي تبدو غريبة أولًا، مع الفصل بين التفكير والتصريح حتى يبقى للعقل فضاء خاص لاختبار الأفكار الخام.",
        "رأي تحريري: الدرس العملي الأهم اليوم هو سؤال بسيط قبل قبول أي إجماع في العمل: من أين جاء هذا الاعتقاد، وما الدليل الذي سيظهر لو كان عكسه صحيحًا؟ هذا التطبيق منّا وليس ادعاءً من غراهام."
      ],
      "takeaways": [
        "الفكرة القيّمة صائبة وجديدة معًا، لا صائبة فقط.",
        "الشعور بالاستقلال غير موثوق؛ المهم هو الابتعاد الفعلي عن الإجماع.",
        "مصاحبة المستقلين تقوّي التفكير المستقل.",
        "رأي تحريري: تتبّع مصدر الاعتقاد السائد تطبيق عملي لفكرة المقال."
      ]
    },
    "en": {
      "paragraphs": [
        "In his November 2020 essay, Paul Graham argues that in some kinds of work being correct is not enough; an idea must be both correct and new. A scientist, investor, or founder who only repeats what everyone already knows creates no advantage. Value comes from noticing something others have missed, and that requires thinking independently of one's peers.",
        "Graham observes that people usually misjudge where they sit on the spectrum between conformity and independence. Someone may feel independent while differing only on minor topics and echoing their environment on everything central. Self-perception is therefore a poor measure; what matters is where a person actually departs from the crowd.",
        "He suggests practical habits: exposing oneself less to received opinion, spending time with independent-minded people, and staying curious about ideas that initially look odd or wrong. He also separates thinking from speaking, so the mind keeps a private space to test raw ideas without turning each one into a public position.",
        "Editorial take: the essay's most usable lesson today is a simple check before accepting a consensus view at work — ask where the belief came from and what evidence would appear if the opposite were true. That application is ours, not Graham's claim, and it matters most where early consensus can quietly erase an opportunity."
      ],
      "takeaways": [
        "Valuable ideas must be correct and novel, not merely correct.",
        "Feeling independent is unreliable; actual departures from consensus count.",
        "Independent-minded company strengthens independent thought.",
        "Editorial take: tracing where a consensus belief came from is a practical way to apply the essay."
      ]
    },
    "fa": {
      "paragraphs": [
        "پل گراهام در جستار «چطور برای خودمان فکر کنیم» (نوامبر ۲۰۲۰) از این مشاهده شروع می‌کند که در برخی کارها، درست بودن به‌تنهایی کافی نیست؛ ایده باید هم درست باشد و هم تازه. دانشمند، سرمایه‌گذار یا بنیان‌گذاری که همان چیزی را می‌گوید که همه می‌دانند، مزیت خاصی نمی‌سازد. ارزش از جایی می‌آید که کسی چیزی را ببیند که دیگران هنوز ندیده‌اند و آن دیدن، به استقلال فکری نیاز دارد.",
        "نکته مهم گراهام این است که بیشتر آدم‌ها جایگاه خودشان را روی طیف همرنگی و استقلال اشتباه حدس می‌زنند. کسی که خودش را مستقل می‌داند ممکن است فقط در چند موضوع حاشیه‌ای متفاوت باشد، در حالی که در باورهای اصلی دقیقاً همان چیزی را تکرار می‌کند که محیطش به او آموخته است. به همین دلیل، سنجش استقلال با احساس درونی قابل اعتماد نیست؛ باید دید فرد در عمل کجاها از جمع فاصله گرفته است.",
        "گراهام چند عادت عملی پیشنهاد می‌کند: کمتر در معرض باورهای رایج قرار گرفتن، معاشرت با آدم‌های مستقل‌فکر، و کنجکاوی نسبت به ایده‌هایی که در نگاه اول عجیب یا نادرست به نظر می‌رسند. او همچنین بر جدایی میان فکر کردن و گفتن تأکید دارد؛ ذهن باید جایی امن برای آزمودن ایده‌های خام داشته باشد، بدون اینکه هر فکری بلافاصله به موضع‌گیری عمومی تبدیل شود.",
        "از نگاه نویسنده، کنجکاوی موتور اصلی این استقلال است. آدمی که واقعاً می‌خواهد بداند چه چیزی درست است، کمتر نگران آن است که پاسخش با نظر جمع یکی باشد یا نه. در مقابل، کسی که بیشتر دنبال تأیید اجتماعی است، ناخودآگاه پاسخ‌هایی را انتخاب می‌کند که برایش هزینه اجتماعی نداشته باشند.",
        "برداشت تحریریه: ارزش این جستار برای خواننده امروز در یک تمرین ساده است؛ پیش از پذیرفتن هر باور رایج در حوزه کاری خود بپرسیم این باور از کجا آمده و اگر برعکسش درست بود، چه نشانه‌ای می‌دیدیم. این پرسش، ادعای گراهام نیست، بلکه کاربردی است که از ایده او می‌توان ساخت؛ کاربردی که به‌ویژه در تصمیم‌های محصول و سرمایه‌گذاری، جایی که اجماع زودهنگام می‌تواند فرصت را از بین ببرد، معنا پیدا می‌کند."
      ],
      "takeaways": [
        "در کارهای خلاقانه، ایده باید هم درست باشد و هم تازه؛ تکرار دانسته‌های جمع مزیت نمی‌سازد.",
        "احساس استقلال فکری معیار قابل اعتمادی نیست؛ رفتار واقعی در برابر باور رایج مهم است.",
        "محیط و هم‌نشینان مستقل‌فکر، استقلال ذهنی را تقویت می‌کنند.",
        "جدا نگه داشتن فضای فکر از فضای اعلام موضع، امکان آزمودن ایده‌های خام را حفظ می‌کند.",
        "برداشت تحریریه: پرسش از منشأ باورهای رایج، تمرینی عملی برای به‌کارگیری ایده جستار است."
      ]
    }
  },
  "Venture Deals: Reading a Term Sheet Without Illusions": {
    "ar": {
      "paragraphs": [
        "ملاحظة عن المصادر: هذا النص تركيب من تعريف الناشر والمؤلفين بكتاب «Venture Deals»، لا قراءة كاملة له، ولا يتضمن اقتباسات مباشرة. صدر الكتاب أولًا عام ٢٠١١، وصدرت طبعته الرابعة عن دار وايلي عام ٢٠١٩، وموقع المؤلفين الرسمي للمواد الإضافية هو venturedeals.com.",
        "يهدف الكتاب، كما يقدمه براد فيلد وجيسون مندلسون، إلى جعل التمويل المغامر شفافًا للمؤسسين، فيبدأ بالأطراف — المؤسس والمستثمر والمحامي وغيرهم — الذين لا تتطابق حوافزهم دائمًا، ويعتبر فهم هذه الحوافز جزءًا من فهم أي صفقة.",
        "ومحور الكتاب هو ورقة الشروط التي تحدد شروط الاستثمار الرئيسية قبل العقود النهائية، وتنقسم شروطها إلى اقتصادية كالتقييم وتقسيم العوائد عند الخروج، ورقابية كتشكيل مجلس الإدارة وحق النقض على القرارات الكبرى، ما يعني أن رقم التقييم وحده لا يحدد مصير المؤسس.",
        "رأي تحريري: أهم تحول يقدمه الكتاب للمؤسس الجديد هو تغيير السؤال من مقدار التقييم إلى من يحصل على ماذا ومن يقرر في سيناريوهات الخروج المختلفة، وهذا رأينا لا ادعاء مباشر من المؤلفين، ولا يغني هذا الملخص عن المشورة المهنية."
      ],
      "takeaways": [
        "هذا الملخص تركيب من تعريف الناشر والمؤلفين لا قراءة كاملة؛ الطبعة الرابعة ٢٠١٩ والأولى ٢٠١١.",
        "ورقة الشروط قلب الصفقة، وشروطها اقتصادية ورقابية.",
        "التقييم وحده لا يكفي؛ شروط الرقابة وعوائد الخروج لا تقل أهمية.",
        "رأي تحريري: اسأل من يحصل على ماذا ومن يقرر، لا عن رقم التقييم فقط."
      ]
    },
    "en": {
      "paragraphs": [
        "A note on sources: this piece is a synthesis based on the publisher's and authors' descriptions of Venture Deals, not a full reading of the book, and it contains no direct quotations. The book first appeared in 2011; its fourth edition was published by Wiley in 2019, and the authors' official site for supplementary material is venturedeals.com.",
        "As Brad Feld and Jason Mendelson present it, the book aims to make venture financing transparent for founders. It starts with the players — founder, investor, lawyer, and others — whose incentives are not always aligned, and treats understanding those incentives as part of understanding any deal.",
        "The center of the book is the term sheet, the document that sets the main investment terms before final contracts. Its description highlights two families of terms: economic terms, such as valuation and how proceeds are divided at exit, and control terms, such as board composition and veto rights over major decisions. The implication is that the valuation number alone does not determine a founder's outcome.",
        "Other topics in the book's presentation include the capitalization table, convertible debt, crowdfunding, how venture funds work, negotiation tactics, and how financing differs across company stages, along with letters of intent and basic legal matters every founder should know.",
        "Editorial take: for a first-time founder, the book's most useful shift may be changing the question from how high the valuation is to who receives what, and who decides, under different exit scenarios. That is our reading, not a direct claim by the authors, and local legal and financial conditions vary, so this summary is no substitute for professional advice."
      ],
      "takeaways": [
        "This summary synthesizes publisher and author descriptions, not a full reading; fourth edition 2019, first published 2011.",
        "The term sheet is the heart of a venture deal, split into economic and control terms.",
        "Valuation alone is not enough; control terms and exit proceeds matter as much.",
        "Editorial take: ask who gets what and who decides in each scenario, not only what the valuation is."
      ]
    },
    "fa": {
      "paragraphs": [
        "درباره پوشش منابع این نوشته صادق باشیم: این متن سنتزی است بر اساس معرفی ناشر (وایلی) و توضیحات نویسندگان درباره کتاب «Venture Deals»، نه نتیجه خوانش کامل کتاب، و هیچ نقل‌قول مستقیمی از آن ندارد. کتاب نخستین بار در سال ۲۰۱۱ منتشر شد و ویرایش چهارم آن در سال ۲۰۱۹ به چاپ رسید؛ نشانی رسمی نویسندگان برای منابع تکمیلی venturedeals.com است.",
        "ایده مرکزی کتاب، چنان‌که ناشر و نویسندگان معرفی می‌کنند، شفاف کردن زبان و سازوکار تأمین مالی خطرپذیر برای بنیان‌گذاران است. برد فلد و جیسون مندلسون، هر دو از چهره‌های باسابقه سرمایه‌گذاری خطرپذیر، ساختار یک معامله را از بازیگرانش شروع می‌کنند: بنیان‌گذار، سرمایه‌گذار، وکیل و دیگر طرف‌هایی که انگیزه‌هایشان همیشه هم‌جهت نیست و شناخت همین انگیزه‌ها بخشی از فهم معامله است.",
        "محور کتاب ترم‌شیت است؛ سندی که شرایط اصلی سرمایه‌گذاری را پیش از قراردادهای نهایی مشخص می‌کند. معرفی کتاب بر دو دسته شرط تأکید دارد: شروط اقتصادی، مانند ارزش‌گذاری و نحوه تقسیم عواید هنگام خروج، و شروط کنترلی، مانند ترکیب هیئت‌مدیره و حق وتو بر تصمیم‌های مهم. پیام ضمنی این تقسیم‌بندی روشن است: عدد ارزش‌گذاری به‌تنهایی سرنوشت بنیان‌گذار را تعیین نمی‌کند و شروط کنترلی می‌توانند به همان اندازه مهم باشند.",
        "موضوعات دیگری که در معرفی و فهرست کتاب دیده می‌شود شامل جدول سهام‌داران، بدهی قابل تبدیل، تأمین مالی جمعی، نحوه کار صندوق‌های خطرپذیر، تاکتیک‌های مذاکره و تفاوت تأمین مالی در مراحل مختلف رشد شرکت است. کتاب همچنین به نامه‌های قصد و دلیل وجود ترم‌شیت می‌پردازد و نکات حقوقی پایه‌ای را که هر بنیان‌گذار باید بداند مرور می‌کند.",
        "برداشت تحریریه: برای بنیان‌گذاری که نخستین بار با ترم‌شیت روبه‌رو می‌شود، مهم‌ترین کاربرد این کتاب شاید تغییر پرسش باشد؛ به جای تمرکز صرف بر اینکه ارزش‌گذاری چقدر است، بپرسد در سناریوهای مختلف خروج چه کسی چقدر می‌گیرد و چه کسی حق تصمیم‌گیری دارد. این برداشت ماست و نباید به‌عنوان ادعای مستقیم نویسندگان خوانده شود؛ همچنین شرایط حقوقی و مالی هر کشور متفاوت است و این خلاصه جای مشاوره تخصصی را نمی‌گیرد."
      ],
      "takeaways": [
        "این خلاصه سنتزی از معرفی ناشر و نویسندگان است، نه خوانش کامل کتاب؛ ویرایش چهارم در ۲۰۱۹ و چاپ نخست در ۲۰۱۱ منتشر شده است.",
        "ترم‌شیت قلب معامله خطرپذیر است و شروط آن به اقتصادی و کنترلی تقسیم می‌شوند.",
        "ارزش‌گذاری به‌تنهایی کافی نیست؛ شروط کنترلی و نحوه تقسیم عواید خروج سرنوشت‌سازند.",
        "شناخت انگیزه همه بازیگران معامله، بخشی از فهم خود معامله است.",
        "برداشت تحریریه: پرسش درست، سهم و حق تصمیم‌گیری در سناریوهای مختلف است، نه فقط عدد ارزش‌گذاری."
      ]
    }
  },
  "The Mom Test: Questions Customers Cannot Politely Fake": {
    "ar": {
      "paragraphs": [
        "ملاحظة عن المصادر: هذا النص تركيب من التعريف الرسمي بالكتاب والمؤلف في momtestbook.com، لا قراءة كاملة له، ولا يتضمن اقتباسات مباشرة. نُشر كتاب «The Mom Test» لروب فيتزباتريك أولًا عام ٢٠١٣، بينما تسجل بعض الفهارس طبعة عام ٢٠١٤.",
        "المشكلة التي يعالجها الكتاب مألوفة: حين نسأل الناس عن فكرتنا يجيب معظمهم بأدب وإيجابية، وهذه الإجابات ليست بيانات موثوقة، فقد يشجعنا حتى المقربون بما لا يطابق سلوكهم الفعلي عند الشراء، لذا تعتمد جودة الحوار مع العميل على جودة الأسئلة.",
        "ومنهج الكتاب، كما يقدمه تعريفه الرسمي، هو السؤال عن حياة العميل وسلوكه الماضي بدل رأيه في المستقبل: ماذا فعل آخر مرة واجه فيها المشكلة، وكيف يحلها الآن، وكم تكلفه وقتًا أو مالًا، فالسلوك الماضي لا يمكن تزييفه بأدب.",
        "رأي تحريري: تتجاوز هذه الطريقة الشركات الناشئة؛ ففي أي موضع نطلب فيه تغذية راجعة، يكون السؤال عن السلوك الماضي الحقيقي أصدق من السؤال عن النية المستقبلية، وهذا التوسيع رأينا لا ادعاء مباشر من المؤلف."
      ],
      "takeaways": [
        "هذا الملخص تركيب من التعريف الرسمي لا قراءة كاملة؛ نُشر أولًا عام ٢٠١٣ وتسجل بعض الفهارس طبعة ٢٠١٤.",
        "الموافقة المهذبة ليست بيانات؛ السلوك الماضي أصدق من وعود المستقبل.",
        "اسأل عن مشكلة العميل وحلّه الحالي، لا عن رأيه في فكرتك.",
        "رأي تحريري: تخفض الطريقة كلفة الخطأ قبل البناء في أي سياق للتغذية الراجعة."
      ]
    },
    "en": {
      "paragraphs": [
        "A note on sources: this piece is a synthesis based on the official book and author descriptions at momtestbook.com, not a full reading of the book, and it contains no direct quotations. The Mom Test by Rob Fitzpatrick was first published in 2013, while some catalogs list a 2014 edition.",
        "The problem the book addresses is familiar: when we ask people about our idea, most respond politely and positively, and those answers are unreliable data. Even people close to us may encourage us in ways that do not match how they would actually behave as buyers, so the quality of a customer conversation depends on the quality of the questions.",
        "The book's approach, as its official description presents it, is to ask about the customer's life and past behavior instead of opinions about the future. Rather than asking whether someone would buy a product, ask what they did the last time they faced the problem, how they solve it now, and what it costs them in time or money. Past behavior cannot be politely faked.",
        "It also emphasizes talking less and listening more, treating good conversations as a route to both learning and sales, while compliments, vague promises, and cost-free wish lists count as weak data.",
        "Editorial take: the method travels beyond startups; wherever feedback matters, asking about real past behavior is more honest than asking about future intentions. That wider application is our reading, not the author's direct claim, and its value is reducing the cost of being wrong before building."
      ],
      "takeaways": [
        "This summary synthesizes official descriptions, not a full reading; first published 2013, some catalogs list 2014.",
        "Polite approval is not data; past behavior beats future promises.",
        "Ask about the customer's problem and current workaround, not their opinion of your idea.",
        "Editorial take: the method lowers the cost of being wrong before building, in any feedback setting."
      ]
    },
    "fa": {
      "paragraphs": [
        "درباره پوشش منابع این نوشته صادق باشیم: این متن سنتزی است بر اساس معرفی رسمی کتاب و نویسنده در momtestbook.com و توضیحات ناشر، نه نتیجه خوانش کامل کتاب، و هیچ نقل‌قول مستقیمی ندارد. «The Mom Test» اثر راب فیتزپاتریک نخستین بار در سال ۲۰۱۳ منتشر شد و برخی فهرست‌های کتاب نسخه سال ۲۰۱۴ آن را ثبت کرده‌اند.",
        "مسئله‌ای که کتاب به آن می‌پردازد ساده و آشناست: وقتی از آدم‌ها درباره ایده‌مان می‌پرسیم، بیشترشان از روی ادب یا علاقه پاسخ مثبت می‌دهند و این پاسخ‌ها داده قابل اعتمادی نیستند. حتی نزدیک‌ترین آدم‌ها هم ممکن است برای دلگرمی ما چیزی بگویند که با رفتار واقعی‌شان هنگام خرید یکی نیست. پس کیفیت گفت‌وگو با مشتری به کیفیت پرسش‌ها بستگی دارد، نه به تعداد تعریف‌هایی که می‌شنویم.",
        "راه‌حل کتاب، چنان‌که در معرفی رسمی آن آمده، پرسیدن درباره زندگی و رفتار گذشته مشتری به جای نظر او درباره آینده است. به جای اینکه بپرسیم آیا محصول ما را می‌خرد، می‌پرسیم آخرین بار که با این مسئله روبه‌رو شد چه کرد، چطور آن را حل می‌کند و برای حلش چه هزینه‌ای از وقت یا پول می‌پردازد. رفتار گذشته، برخلاف وعده آینده، چیزی است که نمی‌شود مؤدبانه جعلش کرد.",
        "کتاب همچنین بر کم حرف زدن و بیشتر شنیدن تأکید دارد و گفت‌وگوی خوب را ابزاری هم برای یادگیری و هم برای فروش می‌داند؛ چون فهم دقیق مسئله مشتری، هم محصول را بهتر می‌کند و هم نشان می‌دهد چه کسی واقعاً حاضر است قدم بعدی را بردارد. تعریف و تمجید، وعده‌های کلی و فهرست خواسته‌های بدون هزینه، از نگاه این رویکرد داده ضعیف محسوب می‌شوند.",
        "برداشت تحریریه: کاربرد این کتاب فراتر از استارتاپ‌هاست؛ هر جا که از مخاطب بازخورد می‌گیریم، از طراحی محصول تا ارائه یک پیشنهاد کاری، پرسش درباره رفتار واقعی گذشته از پرسش درباره نیت آینده صادقانه‌تر است. این گسترش دامنه برداشت ماست، نه ادعای مستقیم نویسنده، و ارزش روش در این است که پیش از ساختن، هزینه اشتباه را کم می‌کند."
      ],
      "takeaways": [
        "این خلاصه سنتزی از معرفی رسمی کتاب است، نه خوانش کامل؛ نخستین انتشار ۲۰۱۳ و برخی فهرست‌ها نسخه ۲۰۱۴ را ثبت کرده‌اند.",
        "پاسخ مثبت مؤدبانه داده نیست؛ رفتار گذشته مشتری قابل اعتمادتر از وعده آینده است.",
        "درباره مسئله و راه‌حل فعلی مشتری بپرسید، نه درباره نظر او نسبت به ایده شما.",
        "کمتر حرف بزنید و بیشتر بشنوید؛ تعریف و وعده کلی داده ضعیف است.",
        "برداشت تحریریه: این روش در هر بازخوردگیری، هزینه اشتباه پیش از ساختن را کم می‌کند."
      ]
    }
  },
};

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
  const essay = articleEssays[article.title]?.[language] ?? defaultArticleEssay[language] ?? defaultArticleEssay.en;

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
  if (!dailyArticleContainer || !articleListContainer) {
    return;
  }

  const dictionary = translations[language] ?? translations.fa;
  const dailyIndex = getDailyArticleIndex();
  const featuredIndex = selectedArticleIndex ?? dailyIndex;
  const dailyArticle = articleCatalog[featuredIndex];
  const dailySummary = dailyArticle.summary[language] ?? dailyArticle.summary.en;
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
  await loadContentOverrides();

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
