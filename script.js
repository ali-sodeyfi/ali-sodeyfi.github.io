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
  {
    "author": "Eric Ries",
    "bookTitle": "The Lean Startup: How Today's Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب الشركة الناشئة الرشيقة | إريك ريس",
      "en": "The Lean Startup by Eric Ries: Book Summary",
      "fa": "خلاصه کتاب استارتاپ ناب | اریک ریس"
    },
    "source": "Crown Currency / Penguin Random House (publisher)",
    "summary": {
      "ar": "خلاصة أصلية قصيرة لكتاب إريك ريس حول اختبار الفرضيات بتجارب صغيرة وقياس سلوك العملاء الفعلي واتخاذ قرار الاستمرار أو تغيير الاتجاه، استنادا إلى تعريف الناشر لا إلى قراءة كاملة.",
      "en": "A short, original synthesis of Eric Ries's book on testing assumptions with small experiments, measuring real customer behaviour, and deciding whether to persevere or change direction, based on the publisher's introduction rather than a full reading.",
      "fa": "خلاصه‌ای اصیل و کوتاه از کتاب اریک ریس درباره آزمودن فرضیه‌ها با آزمایش‌های کوچک، سنجش رفتار واقعی مشتری و تصمیم‌گیری میان ادامه مسیر و تغییر جهت؛ بر پایه معرفی ناشر، نه خوانش کامل کتاب."
    },
    "tags": {
      "ar": [
        "الشركات الناشئة الرشيقة",
        "التحقق",
        "بناء الأعمال"
      ],
      "en": [
        "lean startup",
        "validated learning",
        "building"
      ],
      "fa": [
        "استارتاپ ناب",
        "اعتبارسنجی",
        "ساختن کسب‌وکار"
      ]
    },
    "title": "The Lean Startup: Learning Before Scaling",
    "url": "https://www.penguinrandomhouse.com/books/210088/the-lean-startup-by-eric-ries/",
    "year": "2011"
  },
  {
    "author": "Marty Cagan",
    "bookTitle": "Inspired: How to Create Tech Products Customers Love",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Inspired | مارتي كاغان",
      "en": "Inspired by Marty Cagan: Book Summary",
      "fa": "خلاصه کتاب Inspired | مارتی کاگن"
    },
    "source": "Wiley; Silicon Valley Product Group (SVPG)",
    "summary": {
      "ar": "خلاصة أصلية قصيرة للطبعة الثانية من كتاب مارتي كاغان حول فرق المنتجات واكتشاف المنتج المناسب قبل التسليم واختبار القيمة وسهولة الاستخدام والجدوى التقنية والتجارية، استنادا إلى تعريف الناشر وSVPG لا إلى قراءة كاملة.",
      "en": "A short, original synthesis of the second edition of Marty Cagan's book on product teams, discovering the right product before delivery, and testing value, usability, feasibility, and business viability, based on the publisher and SVPG introductions rather than a full reading.",
      "fa": "خلاصه‌ای اصیل و کوتاه از ویرایش دوم کتاب مارتی کاگن درباره تیم‌های محصول، کشف محصول پیش از تحویل و سنجش ریسک‌های ارزش، کاربردپذیری، امکان‌پذیری و توجیه کسب‌وکاری؛ بر پایه معرفی ناشر و SVPG، نه خوانش کامل کتاب."
    },
    "tags": {
      "ar": [
        "إدارة المنتجات",
        "اكتشاف المنتج",
        "فرق المنتجات"
      ],
      "en": [
        "product management",
        "product discovery",
        "product teams"
      ],
      "fa": [
        "مدیریت محصول",
        "کشف محصول",
        "تیم محصول"
      ]
    },
    "title": "Inspired: Discovering Products Customers Love",
    "url": "https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/",
    "year": "2017"
  },
  {
    "author": "Gabriel Weinberg and Justin Mares",
    "bookTitle": "Traction: How Any Startup Can Achieve Explosive Customer Growth",
    "category": "growth",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Traction لغابرييل واينبرغ وجاستن مارس",
      "en": "Traction by Gabriel Weinberg and Justin Mares: A Short Summary",
      "fa": "خلاصه کتاب Traction از گابریل واینبرگ و جاستین مارس"
    },
    "source": "Penguin Random House / Portfolio (official publisher page)",
    "summary": {
      "ar": "توليف موجز يستند إلى تعريف الناشر بكتاب Traction لغابرييل واينبرغ وجاستن مارس (طبعة Portfolio عام 2015)، وليس قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة، حول تسع عشرة قناة لاكتساب العملاء واختيار القناة المناسبة لكل مرحلة.",
      "en": "A short synthesis based on the publisher introduction to Traction by Gabriel Weinberg and Justin Mares (Portfolio edition, 2015), not a full reading of the book and with no direct quotations, on nineteen customer-acquisition channels and choosing the right ones for each stage.",
      "fa": "سنتزی کوتاه بر پایه معرفی رسمی ناشر از کتاب Traction اثر گابریل واینبرگ و جاستین مارس (نسخه Portfolio در سال ۲۰۱۵)، نه حاصل خوانش کامل کتاب و بدون نقل‌قول مستقیم؛ درباره نوزده کانال جذب مشتری و انتخاب آگاهانه کانال مناسب هر مرحله."
    },
    "tags": {
      "ar": [
        "نمو الشركات الناشئة",
        "اكتساب العملاء",
        "قنوات النمو"
      ],
      "en": [
        "startup growth",
        "customer acquisition",
        "growth channels"
      ],
      "fa": [
        "رشد استارتاپ",
        "جذب مشتری",
        "کانال‌های رشد"
      ]
    },
    "title": "Traction",
    "url": "https://www.penguinrandomhouse.com/books/319121/traction-by-gabriel-weinberg-and-justin-mares/9781591848363/",
    "year": "2015"
  },
  {
    "author": "Andrew S. Grove",
    "bookTitle": "High Output Management",
    "category": "leadership",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب High Output Management لأندرو س. غروف",
      "en": "High Output Management by Andrew S. Grove: A Short Summary",
      "fa": "خلاصه کتاب High Output Management از اندرو اس. گروو"
    },
    "source": "Penguin Random House / Vintage (official publisher page)",
    "summary": {
      "ar": "توليف موجز يستند إلى تعريف الناشر بكتاب High Output Management لأندرو س. غروف (نشر أول مرة عام 1983؛ وطبعة Vintage عام 1995)، وليس قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة، حول بناء فرق عالية الإنتاجية ودور المدير في مخرجات المنظمة.",
      "en": "A short synthesis based on the publisher introduction to High Output Management by Andrew S. Grove (first published in 1983; Vintage edition 1995), not a full reading of the book and with no direct quotations, on building productive teams and the manager role in organizational output.",
      "fa": "سنتزی کوتاه بر پایه معرفی رسمی ناشر از کتاب High Output Management اثر اندرو اس. گروو (نخستین انتشار ۱۹۸۳؛ نسخه Vintage در ۱۹۹۵)، نه حاصل خوانش کامل کتاب و بدون نقل‌قول مستقیم؛ درباره ساختن تیم‌های پربازده و نقش مدیر در خروجی سازمان."
    },
    "tags": {
      "ar": [
        "الإدارة",
        "قيادة الفرق",
        "إنتاجية المنظمة"
      ],
      "en": [
        "management",
        "team leadership",
        "organizational output"
      ],
      "fa": [
        "مدیریت",
        "رهبری تیم",
        "بهره‌وری سازمانی"
      ]
    },
    "title": "High Output Management",
    "url": "https://www.penguinrandomhouse.com/books/72467/high-output-management-by-andrew-s-grove-former-chairman-and-ceo-of-intel/",
    "year": "1983"
  },
  {
    "author": "Paul Graham",
    "category": "ideas",
    "seoTitle": {
      "ar": "المدن والطموح: ملخص مقال بول غراهام",
      "en": "Cities and Ambition: A Summary of Paul Graham's Essay",
      "fa": "شهرها و جاه‌طلبی؛ خلاصه جستار پل گراهام"
    },
    "source": "paulgraham.com",
    "summary": {
      "ar": "ملخص أصيل لمقال بول غراهام (مايو ٢٠٠٨) عن الرسائل المختلفة التي ترسلها المدن الكبرى حول النجاح، وأثر المكان والأقران في توجيه الطموح.",
      "en": "An original summary of Paul Graham's May 2008 essay on the different messages great cities send about success, and how place and peers steer ambition.",
      "fa": "خلاصه‌ای اصیل از جستار پل گراهام (مه ۲۰۰۸) درباره پیام‌های متفاوتی که شهرهای بزرگ درباره موفقیت می‌فرستند و اثری که محیط و همتایان بر جهت جاه‌طلبی می‌گذارند."
    },
    "tags": {
      "ar": [
        "المدن",
        "الطموح",
        "البيئة"
      ],
      "en": [
        "cities",
        "ambition",
        "environment"
      ],
      "fa": [
        "شهر",
        "جاه‌طلبی",
        "محیط"
      ]
    },
    "title": "Cities and Ambition",
    "url": "https://www.paulgraham.com/cities.html",
    "year": "2008"
  },
  {
    "author": "Scott Kupor",
    "bookTitle": "Secrets of Sand Hill Road: Venture Capital and How to Get It",
    "category": "funding",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Secrets of Sand Hill Road: رأس المال المغامر من الداخل",
      "en": "Secrets of Sand Hill Road Book Summary: Venture Capital from Inside",
      "fa": "خلاصه کتاب Secrets of Sand Hill Road؛ سرمایه خطرپذیر از درون"
    },
    "source": "Portfolio / Penguin Random House",
    "summary": {
      "ar": "تركيب يستند إلى تقديم الناشر والمؤلف لكتاب سكوت كوبر (٢٠١٩) حول منطق قرارات المستثمرين المغامرين وعلاقة المؤسسين بهم؛ وليس نتيجة قراءة كاملة للكتاب ولا يتضمن اقتباسات مباشرة.",
      "en": "A synthesis based on publisher and author introductions to Scott Kupor's 2019 book on how venture capitalists decide and how founders relate to them; it is not based on a full reading and contains no direct quotations.",
      "fa": "سنتزی بر اساس معرفی ناشر و نویسنده از کتاب اسکات کوپر (۲۰۱۹) درباره منطق تصمیم‌گیری سرمایه‌گذاران خطرپذیر و رابطه بنیان‌گذار با آنان؛ این متن حاصل خوانش کامل کتاب نیست و نقل‌قول مستقیم ندارد."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "رأس المال المغامر",
        "جمع التمويل"
      ],
      "en": [
        "book summary",
        "venture capital",
        "fundraising"
      ],
      "fa": [
        "خلاصه کتاب",
        "سرمایه خطرپذیر",
        "جذب سرمایه"
      ]
    },
    "title": "Secrets of Sand Hill Road",
    "url": "https://www.penguinrandomhouse.com/books/607128/secrets-of-sand-hill-road-by-scott-kupor-foreword-by-eric-ries/",
    "year": "2019"
  },
  {
    "author": "Richard Rumelt",
    "bookTitle": "Good Strategy Bad Strategy: The Difference and Why It Matters",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Good Strategy Bad Strategy: ما الاستراتيجية الجيدة؟",
      "en": "Good Strategy Bad Strategy Book Summary: What Makes Strategy Good?",
      "fa": "خلاصه کتاب Good Strategy Bad Strategy؛ استراتژی خوب چیست؟"
    },
    "source": "Crown Currency / Penguin Random House",
    "summary": {
      "ar": "تركيب يستند إلى تقديم الناشر والمؤلف لكتاب ريتشارد روملت (٢٠١١) حول الفرق بين الاستراتيجية الحقيقية والأهداف والشعارات، والأجزاء الثلاثة لنواة الاستراتيجية؛ وليس نتيجة قراءة كاملة ولا يتضمن اقتباسات مباشرة.",
      "en": "A synthesis based on publisher and author introductions to Richard Rumelt's 2011 book on real strategy versus goals and slogans, and the three parts of the strategy kernel; it is not based on a full reading and contains no direct quotations.",
      "fa": "سنتزی بر اساس معرفی ناشر و نویسنده از کتاب ریچارد راملت (۲۰۱۱) درباره تفاوت استراتژی واقعی با هدف و شعار و سه بخش هسته استراتژی؛ این متن حاصل خوانش کامل کتاب نیست و نقل‌قول مستقیم ندارد."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "الاستراتيجية",
        "صنع القرار"
      ],
      "en": [
        "book summary",
        "strategy",
        "decision-making"
      ],
      "fa": [
        "خلاصه کتاب",
        "استراتژی",
        "تصمیم‌گیری"
      ]
    },
    "title": "Good Strategy Bad Strategy",
    "url": "https://www.penguinrandomhouse.com/books/208668/good-strategy-bad-strategy-by-richard-rumelt/",
    "year": "2011"
  },
  {
    "author": "Peter Thiel with Blake Masters",
    "bookTitle": "Zero to One: Notes on Startups, or How to Build the Future",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Zero to One: ما معنى الانتقال من صفر إلى واحد؟",
      "en": "Zero to One Book Summary: What Going from Zero to One Means",
      "fa": "خلاصه کتاب Zero to One؛ از صفر تا یک یعنی چه؟"
    },
    "source": "Crown Business / Penguin Random House",
    "summary": {
      "ar": "تركيب يستند إلى تقديم الناشر والمؤلف لكتاب بيتر ثيل وبليك ماسترز (٢٠١٤) حول صنع شيء جديد بدل نسخ الموجود والبحث عن القيمة في أماكن غير متوقعة؛ وليس نتيجة قراءة كاملة ولا يتضمن اقتباسات مباشرة.",
      "en": "A synthesis based on publisher and author introductions to Peter Thiel and Blake Masters' 2014 book on creating something new rather than copying what exists, and on looking for value in unexpected places; it is not based on a full reading and contains no direct quotations.",
      "fa": "سنتزی بر اساس معرفی ناشر و نویسنده از کتاب پیتر تیل و بلیک مسترز (۲۰۱۴) درباره تفاوت ساختن چیزی تازه با تکثیر الگوهای موجود و جست‌وجوی ارزش در جاهای کمتر دیده‌شده؛ این متن حاصل خوانش کامل کتاب نیست و نقل‌قول مستقیم ندارد."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "الشركات الناشئة",
        "الابتكار"
      ],
      "en": [
        "book summary",
        "startups",
        "innovation"
      ],
      "fa": [
        "خلاصه کتاب",
        "استارتاپ",
        "نوآوری"
      ]
    },
    "title": "Zero to One",
    "url": "https://www.penguinrandomhouse.com/books/234730/zero-to-one-by-peter-thiel-with-blake-masters/",
    "year": "2014"
  },
  {
    "author": "Teresa Torres",
    "bookTitle": "Continuous Discovery Habits: Discover Products that Create Customer Value and Business Value",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Continuous Discovery Habits: اكتشاف مستمر للمنتج",
      "en": "Continuous Discovery Habits Book Summary: Ongoing Product Discovery",
      "fa": "خلاصه کتاب Continuous Discovery Habits؛ کشف پیوسته محصول"
    },
    "source": "Product Talk LLC",
    "summary": {
      "ar": "تركيب يستند إلى تقديم الناشر والمؤلف لكتاب تيريزا توريس (٢٠٢١) حول التواصل الأسبوعي لفريق المنتج مع العملاء والبدء من النتيجة المرغوبة وشجرة الفرص والحلول واختبار الافتراضات؛ وليس نتيجة قراءة كاملة ولا يتضمن اقتباسات مباشرة.",
      "en": "A synthesis based on publisher and author introductions to Teresa Torres' 2021 book on weekly customer contact by the product team, starting from a desired outcome, the opportunity solution tree, and assumption testing; it is not based on a full reading and contains no direct quotations.",
      "fa": "سنتزی بر اساس معرفی ناشر و نویسنده از کتاب ترزا تورس (۲۰۲۱) درباره تماس هفتگی تیم محصول با مشتری، شروع از نتیجه مطلوب، درخت فرصت و راه‌حل و آزمون فرضیه‌ها؛ این متن حاصل خوانش کامل کتاب نیست و نقل‌قول مستقیم ندارد."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "اكتشاف المنتج",
        "مقابلات العملاء"
      ],
      "en": [
        "book summary",
        "product discovery",
        "customer interviews"
      ],
      "fa": [
        "خلاصه کتاب",
        "کشف محصول",
        "مصاحبه با مشتری"
      ]
    },
    "title": "Continuous Discovery Habits",
    "url": "https://www.producttalk.org/continuous-discovery-habits/",
    "year": "2021"
  },
  {
    "title": "Hacking Growth",
    "contentType": "book-summary",
    "bookTitle": "Hacking Growth: How Today's Fastest-Growing Companies Drive Breakout Success",
    "category": "growth",
    "author": "Sean Ellis and Morgan Brown",
    "source": "Crown Currency / Penguin Random House",
    "year": "2017",
    "url": "https://www.penguinrandomhouse.com/books/545936/hacking-growth-by-sean-ellis-founder-of-growthhackerscom-and-morgan-brown/",
    "tags": {
      "fa": [
        "خلاصه کتاب",
        "رشد محصول",
        "آزمایش"
      ],
      "en": [
        "book summary",
        "product growth",
        "experimentation"
      ],
      "ar": [
        "ملخص كتاب",
        "نمو المنتج",
        "التجريب"
      ]
    },
    "summary": {
      "fa": "سنتزی اصیل و کوتاه بر اساس معرفی ناشر و نویسندگان از کتاب Hacking Growth درباره رشد به‌مثابه فرایندی تیمی و آزمایش‌محور؛ این متن حاصل خوانش کامل کتاب نیست.",
      "en": "A short, original synthesis based on publisher and author introductions to Hacking Growth on growth as a team-based, experiment-driven process; it is not based on a full reading of the book.",
      "ar": "تركيب أصيل وموجز مبني على تقديم الناشر والمؤلفين لكتاب Hacking Growth حول النمو بوصفه عملية جماعية قائمة على التجريب، وليس نتيجة قراءة كاملة للكتاب."
    },
    "seoTitle": {
      "fa": "خلاصه کتاب Hacking Growth؛ رشد با تیم و آزمایش پیوسته",
      "en": "Hacking Growth Book Summary: Team-Based, Experiment-Driven Growth",
      "ar": "ملخص كتاب Hacking Growth: النمو بالفريق والتجريب المستمر"
    }
  },
  {
    "title": "The Making of a Manager",
    "contentType": "book-summary",
    "bookTitle": "The Making of a Manager: What to Do When Everyone Looks to You",
    "category": "leadership",
    "author": "Julie Zhuo",
    "source": "Portfolio / Penguin Random House",
    "year": "2019",
    "url": "https://www.penguinrandomhouse.com/books/558155/the-making-of-a-manager-by-julie-zhuo/?ref=PRH04B4C054C430&aid=5020&linkid=PRH04B4C054C430",
    "tags": {
      "fa": [
        "خلاصه کتاب",
        "رهبری",
        "مدیر تازه‌کار"
      ],
      "en": [
        "book summary",
        "leadership",
        "new manager"
      ],
      "ar": [
        "ملخص كتاب",
        "القيادة",
        "المدير الجديد"
      ]
    },
    "summary": {
      "fa": "سنتزی اصیل و کوتاه بر اساس معرفی ناشر و نویسنده از کتاب The Making of a Manager درباره گذار به مدیریت و ساختن اعتماد و بازخورد؛ این متن حاصل خوانش کامل کتاب نیست.",
      "en": "A short, original synthesis based on publisher and author introductions to The Making of a Manager on moving into management and building trust and feedback; it is not based on a full reading of the book.",
      "ar": "تركيب أصيل وموجز مبني على تقديم الناشر والمؤلفة لكتاب The Making of a Manager حول الانتقال إلى الإدارة وبناء الثقة والتغذية الراجعة، وليس نتيجة قراءة كاملة للكتاب."
    },
    "seoTitle": {
      "fa": "خلاصه کتاب The Making of a Manager؛ آغاز مدیریت با اعتماد و بازخورد",
      "en": "The Making of a Manager Book Summary: Trust and Feedback for New Managers",
      "ar": "ملخص كتاب The Making of a Manager: الثقة والتغذية الراجعة للمدير الجديد"
    }
  },
  {
    "author": "Paul Graham",
    "category": "ideas",
    "seoTitle": {
      "ar": "الحياة قصيرة: بول غراهام عن الوقت والأولويات",
      "en": "Life is Short: Paul Graham on Time and Priorities",
      "fa": "زندگی کوتاه است؛ خوانشی از جستار پل گراهام درباره زمان و اولویت"
    },
    "source": "paulgraham.com",
    "summary": {
      "ar": "قراءة أصلية موجزة في مقال بول غراهام عن محدودية الوقت فعلًا وضرورة حذف الالتزامات قليلة القيمة وعدم تأجيل ما يهم.",
      "en": "A short original reading of Paul Graham's essay on the real finiteness of time and the need to cut low-value obligations and stop postponing what matters.",
      "fa": "خوانشی اصیل و کوتاه از جستار پل گراهام درباره محدود بودن واقعی زمان و ضرورت کنار گذاشتن کارهای کم‌ارزش و به‌تعویق‌نینداختن امور مهم."
    },
    "tags": {
      "ar": [
        "الوقت",
        "الأولويات",
        "الحياة"
      ],
      "en": [
        "time",
        "priorities",
        "life"
      ],
      "fa": [
        "زمان",
        "اولویت‌بندی",
        "زندگی"
      ]
    },
    "title": "Life is Short",
    "url": "https://paulgraham.com/vb.html",
    "year": "2016"
  },
  {
    "author": "Jason Calacanis",
    "bookTitle": "Angel: How to Invest in Technology Startups",
    "category": "funding",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Angel لجيسون كالاكانيس: الاستثمار الملائكي في الشركات الناشئة",
      "en": "Angel by Jason Calacanis: A Book Summary on Angel Investing",
      "fa": "خلاصه کتاب Angel جیسون کالاکانیس؛ سرمایه‌گذاری فرشته در استارتاپ‌های فناوری"
    },
    "source": "Harper Business / HarperCollins",
    "summary": {
      "ar": "تركيب مبني على تقديم الناشر لكتاب Angel لجيسون كالاكانيس حول تقييم الشركات الناشئة التقنية والوصول إلى الصفقات وتقييم مرحلة البذرة، وليس نتيجة قراءة كاملة للكتاب.",
      "en": "A synthesis based on the publisher's introduction to Jason Calacanis's Angel, covering evaluation of technology startups, access to deals, and seed-stage valuation; it is not based on a full reading of the book.",
      "fa": "سنتزی بر اساس معرفی ناشر از کتاب Angel جیسون کالاکانیس درباره ارزیابی استارتاپ‌های فناوری، دسترسی به فرصت‌های سرمایه‌گذاری و ارزش‌گذاری مرحله بذری؛ این متن حاصل خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "الاستثمار الملائكي",
        "تمويل الشركات الناشئة"
      ],
      "en": [
        "book summary",
        "angel investing",
        "startup funding"
      ],
      "fa": [
        "خلاصه کتاب",
        "سرمایه‌گذاری فرشته",
        "تأمین مالی استارتاپ"
      ]
    },
    "title": "Angel",
    "url": "https://www.harpercollins.com/products/angel-jason-calacanis",
    "year": "2017"
  },
  {
    "author": "Donella H. Meadows",
    "bookTitle": "Thinking in Systems: A Primer",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Thinking in Systems لدونيلا ميدوز: التفكير المنظومي",
      "en": "Thinking in Systems by Donella Meadows: A Book Summary",
      "fa": "خلاصه کتاب Thinking in Systems دونلا مدوز؛ تفکر سیستمی برای ساختن بهتر"
    },
    "source": "Chelsea Green Publishing",
    "summary": {
      "ar": "تركيب مبني على تقديم الناشر لكتاب Thinking in Systems لدونيلا إتش. ميدوز حول رؤية المشكلات منظومات مترابطة من النطاق الشخصي إلى العالمي، وليس نتيجة قراءة كاملة للكتاب.",
      "en": "A synthesis based on the publisher's introduction to Donella H. Meadows's Thinking in Systems, on seeing problems as interconnected systems from personal to global scale; it is not based on a full reading of the book.",
      "fa": "سنتزی بر اساس معرفی ناشر از کتاب Thinking in Systems دونلا اچ. مدوز درباره دیدن مسئله‌ها در قالب سیستم‌های به‌هم‌پیوسته، از مقیاس شخصی تا جهانی؛ این متن حاصل خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "التفكير المنظومي",
        "بناء المنظمات"
      ],
      "en": [
        "book summary",
        "systems thinking",
        "building organizations"
      ],
      "fa": [
        "خلاصه کتاب",
        "تفکر سیستمی",
        "ساختن سازمان"
      ]
    },
    "title": "Thinking in Systems",
    "url": "https://www.penguinrandomhouse.com/books/801035/thinking-in-systems-by-donella-meadows/",
    "year": "2008"
  },
  {
    "author": "Ben Horowitz",
    "bookTitle": "The Hard Thing About Hard Things: Building a Business When There Are No Easy Answers",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب The Hard Thing About Hard Things | القيادة في القرارات الصعبة",
      "en": "The Hard Thing About Hard Things Summary | Leading Through Difficult Decisions",
      "fa": "خلاصه کتاب The Hard Thing About Hard Things | رهبری در تصمیم‌های دشوار"
    },
    "source": "Harper Business (HarperCollins)",
    "summary": {
      "ar": "موجز أصيل قصير يستند إلى تقديم الناشر والمؤلف، لا إلى قراءة كاملة، حول قيادة العمل حين لا يوجد جواب جاهز بلا كلفة.",
      "en": "A short original synthesis, based on the publisher and author presentation rather than a full reading, about leading a business when no ready-made or costless answer exists.",
      "fa": "سنتزی کوتاه و اصیل بر پایه معرفی ناشر و توضیحات نویسنده درباره رهبری کسب‌وکار در موقعیت‌هایی که پاسخ آماده و بی‌هزینه وجود ندارد؛ این متن گزارش خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "القيادة",
        "ريادة الأعمال",
        "اتخاذ القرار"
      ],
      "en": [
        "leadership",
        "entrepreneurship",
        "decision-making"
      ],
      "fa": [
        "رهبری",
        "کارآفرینی",
        "تصمیم‌گیری"
      ]
    },
    "title": "The Hard Thing About Hard Things",
    "url": "https://www.harpercollins.com/products/the-hard-thing-about-hard-things-ben-horowitz",
    "year": "2014"
  },
  {
    "author": "Ryan Singer",
    "bookTitle": "Shape Up: Stop Running in Circles and Ship Work that Matters",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Shape Up | تشكيل العمل ودورات تطوير المنتج",
      "en": "Shape Up Summary | Shaping Work and Product Development Cycles",
      "fa": "خلاصه کتاب Shape Up | شکل‌دادن به کار و چرخه‌های توسعه محصول"
    },
    "source": "Basecamp (37signals)",
    "summary": {
      "ar": "موجز أصيل قصير يستند إلى تقديم المؤلف وبيسكامب، لا إلى قراءة كاملة، حول تشكيل العمل وتحديد شهية الوقت والبناء في دورات محددة.",
      "en": "A short original synthesis, based on the author and Basecamp presentation rather than a full reading, of shaping work, setting a time appetite, and building in defined cycles.",
      "fa": "سنتزی کوتاه و اصیل بر پایه معرفی نویسنده و بیس‌کمپ از روش شکل‌دادن به مسئله، تعیین اشتها برای زمان و ساخت در چرخه‌های مشخص؛ این متن گزارش خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "تطوير المنتج",
        "إدارة المشاريع",
        "بيسكامب"
      ],
      "en": [
        "product development",
        "project management",
        "Basecamp"
      ],
      "fa": [
        "توسعه محصول",
        "مدیریت پروژه",
        "بیس‌کمپ"
      ]
    },
    "title": "Shape Up",
    "url": "https://basecamp.com/shapeup",
    "year": "2019"
  },
  {
    "author": "Andrew Chen",
    "bookTitle": "The Cold Start Problem",
    "category": "growth",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب مشكلة البداية الباردة لأندرو تشين",
      "en": "The Cold Start Problem by Andrew Chen: Book Summary",
      "fa": "خلاصه کتاب مسئله شروع سرد اندرو چن | اثر شبکه‌ای و رشد"
    },
    "source": "HarperCollins",
    "summary": {
      "ar": "خلاصة تركيبية قصيرة تستند إلى وصف الناشر لكتاب أندرو تشين عن إطلاق المنتجات الشبكية والانتقال من المستخدمين الأوائل إلى نمو مستدام؛ وليست قراءة كاملة للكتاب.",
      "en": "A short synthesis, based on the publisher description of Andrew Chen book on launching networked products and moving from early users to durable growth; this is not a full reading of the book.",
      "fa": "سنتزی کوتاه بر پایه معرفی ناشر از کتاب اندرو چن درباره دشواری راه‌اندازی محصول‌های شبکه‌ای و گذار از کاربران نخستین به رشد پایدار؛ این متن خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "تأثيرات الشبكة",
        "نمو المنتج",
        "البداية الباردة"
      ],
      "en": [
        "network effects",
        "product growth",
        "cold start"
      ],
      "fa": [
        "اثر شبکه‌ای",
        "رشد محصول",
        "شروع سرد"
      ]
    },
    "title": "The Cold Start Problem",
    "url": "https://www.harpercollins.com/products/the-cold-start-problem-andrew-chen?variant=33007723642914",
    "year": "2021"
  },
  {
    "author": "Will Larson",
    "bookTitle": "An Elegant Puzzle",
    "category": "leadership",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب لغز أنيق لويل لارسون",
      "en": "An Elegant Puzzle by Will Larson: Book Summary",
      "fa": "خلاصه کتاب معمای ظریف ویل لارسون | مدیریت مهندسی"
    },
    "source": "Stripe Press",
    "summary": {
      "ar": "خلاصة تركيبية قصيرة تستند إلى وصف الناشر لكتاب ويل لارسون عن أنظمة إدارة الهندسة، من حجم الفرق والدين التقني إلى نمو الأفراد والخلافة؛ وليست قراءة كاملة.",
      "en": "A short synthesis, based on the publisher description of Will Larson book on engineering management systems, from team sizing and technical debt to growth and succession; this is not a full reading.",
      "fa": "سنتزی کوتاه بر پایه معرفی ناشر از کتاب ویل لارسون درباره نظام‌های مدیریت مهندسی، از اندازه تیم و بدهی فنی تا رشد افراد و جانشینی؛ این متن خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "إدارة الهندسة",
        "قيادة الفرق",
        "تصميم المنظمات"
      ],
      "en": [
        "engineering management",
        "team leadership",
        "organization design"
      ],
      "fa": [
        "مدیریت مهندسی",
        "رهبری تیم",
        "طراحی سازمان"
      ]
    },
    "title": "An Elegant Puzzle",
    "url": "https://press.stripe.com/an-elegant-puzzle?ref=codydjango.com",
    "year": "2019"
  },
  {
    "author": "Paul Graham",
    "category": "ideas",
    "seoTitle": {
      "ar": "كيف نمارس الفلسفة؟ ملخص مقال بول غراهام",
      "en": "How to Do Philosophy: A Summary of Paul Graham's Essay",
      "fa": "چگونه فلسفه بورزیم؟ خلاصه جستار پل گراهام"
    },
    "source": "Paul Graham",
    "summary": {
      "ar": "يتساءل بول غراهام عن سبب تعثر كثير من النقاشات الفلسفية، ويقترح السعي إلى أعم الأقوال النافعة بدل التجريد لذاته.",
      "en": "Paul Graham asks why many philosophical debates stall and proposes pursuing the most general useful claims rather than abstract generalities for their own sake.",
      "fa": "پل گراهام در این جستار می‌پرسد چرا بسیاری از بحث‌های فلسفی به نتیجه نمی‌رسند و پیشنهاد می‌کند به‌جای تعقیب کلی‌ترین حقیقت‌های انتزاعی، کلی‌ترین گزاره‌های مفید را دنبال کنیم."
    },
    "tags": {
      "ar": [
        "الفلسفة",
        "وضوح المفاهيم",
        "التفكير النقدي"
      ],
      "en": [
        "philosophy",
        "conceptual clarity",
        "critical thinking"
      ],
      "fa": [
        "فلسفه",
        "وضوح مفهومی",
        "تفکر انتقادی"
      ]
    },
    "title": "How to Do Philosophy",
    "url": "https://www.paulgraham.com/philosophy.html",
    "year": "2007"
  },
  {
    "author": "Sebastian Mallaby",
    "bookTitle": "The Power Law",
    "category": "funding",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب قانون القوة لسباستيان مالابي",
      "en": "The Power Law by Sebastian Mallaby: Book Summary",
      "fa": "خلاصه کتاب قانون توان؛ سرمایه‌گذاری خطرپذیر چگونه کار می‌کند؟"
    },
    "source": "Penguin Press",
    "summary": {
      "ar": "يروي سباستيان مالابي تاريخ رأس المال المغامر ويبين كيف تعوض نجاحات قليلة ضخمة إخفاقات كثيرة في هذه الصناعة.",
      "en": "Sebastian Mallaby traces the history of venture capital and shows how a very small number of outsized successes offset the industry's many failures.",
      "fa": "سباستین مالابی تاریخ سرمایه‌گذاری خطرپذیر را روایت می‌کند و نشان می‌دهد چگونه موفقیت‌های انگشت‌شمار و بسیار بزرگ، شکست‌های فراوان این صنعت را جبران می‌کنند."
    },
    "tags": {
      "ar": [
        "رأس المال المغامر",
        "قانون القوة",
        "وادي السيليكون"
      ],
      "en": [
        "venture capital",
        "power law",
        "Silicon Valley"
      ],
      "fa": [
        "سرمایه‌گذاری خطرپذیر",
        "قانون توان",
        "سیلیکون‌ولی"
      ]
    },
    "title": "The Power Law",
    "url": "https://www.penguinrandomhouse.com/books/580120/the-power-law-by-sebastian-mallaby/?ref=philomaths.tech",
    "year": "2022"
  },
  {
    "author": "Tony Fadell",
    "bookTitle": "Build",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Build لتوني فادل",
      "en": "Build by Tony Fadell: Book Summary",
      "fa": "خلاصه کتاب Build تونی فادل؛ ساختن چیزهای ارزشمند"
    },
    "source": "Harper Business",
    "summary": {
      "ar": "يجمع توني فادل خبرة عقود في بناء المنتجات وقيادة الفرق في إرشاد عملي لمراحل مختلفة من الحياة المهنية.",
      "en": "Tony Fadell distills decades of product building and team leadership into practical guidance for different stages of a working life.",
      "fa": "تونی فادل تجربه چند دهه ساختن محصول و رهبری تیم را در راهنمایی عملی برای مراحل گوناگون مسیر حرفه‌ای گرد آورده است."
    },
    "tags": {
      "ar": [
        "بناء المنتجات",
        "القيادة",
        "الإرشاد"
      ],
      "en": [
        "product building",
        "leadership",
        "mentorship"
      ],
      "fa": [
        "ساختن محصول",
        "رهبری",
        "منتورینگ"
      ]
    },
    "title": "Build",
    "url": "https://www.harpercollins.com/products/build-tony-fadell?variant=39741204856866",
    "year": "2022"
  },
  {
    "author": "Clayton M. Christensen",
    "bookTitle": "The Innovator's Dilemma: When New Technologies Cause Great Firms to Fail",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب معضلة المبتكر | شرح الابتكار المزعزع",
      "en": "The Innovator's Dilemma Summary | Disruptive Innovation Explained",
      "fa": "خلاصه کتاب معمای نوآور | نوآوری مخرب و شکست شرکت‌های موفق"
    },
    "source": "Harvard Business Review Press",
    "summary": {
      "ar": "يشرح كريستنسن لماذا قد تتجاهل الشركات الناجحة، بسبب إصغائها لعملائها الحاليين وتركيزها على منتجاتها الأكثر ربحية، تقنيات ناشئة تبدو صغيرة ومنخفضة الهامش في البداية ثم تعيد تشكيل السوق.",
      "en": "Christensen explains why successful firms, by listening closely to current customers and favouring their most profitable products, can overlook emerging technologies that first look small and low-margin but later reshape the market.",
      "fa": "کریستنسن توضیح می‌دهد چرا شرکت‌های موفق، با گوش دادن به مشتریان فعلی و تمرکز بر سودآورترین محصولات، ممکن است فناوری‌های نوظهوری را نادیده بگیرند که ابتدا کوچک و کم‌سود به نظر می‌رسند اما بعد بازار را تغییر می‌دهند."
    },
    "tags": {
      "ar": [
        "الابتكار المزعزع",
        "الاستراتيجية",
        "بناء الشركات"
      ],
      "en": [
        "disruptive innovation",
        "strategy",
        "building companies"
      ],
      "fa": [
        "نوآوری مخرب",
        "استراتژی",
        "ساختن شرکت"
      ]
    },
    "title": "The Innovator's Dilemma: Why Good Management Can Miss Disruption",
    "url": "https://store.hbr.org/product/the-innovator-s-dilemma-with-a-new-foreword-when-new-technologies-cause-great-firms-to-fail/10706",
    "year": "1997"
  },
  {
    "author": "Melissa Perri",
    "bookTitle": "Escaping the Build Trap: How Effective Product Management Creates Real Value",
    "category": "product",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب الهروب من فخ البناء | إدارة المنتج والقيمة الحقيقية",
      "en": "Escaping the Build Trap Summary | Product Management and Real Value",
      "fa": "خلاصه کتاب گریز از دام ساختن | مدیریت محصول و ارزش واقعی"
    },
    "source": "O'Reilly Media",
    "summary": {
      "ar": "توضح ميليسا بيري كيف تقع المنظمات في فخ البناء حين تقيس النجاح بعدد المزايا المُطلقة، وكيف تخلق إدارة المنتج الفعالة قيمة حقيقية بالتركيز على مشكلات العملاء ونتائج العمل.",
      "en": "Melissa Perri shows how organisations fall into the build trap when they measure success by features shipped, and how effective product management creates real value by focusing on customer problems and business outcomes.",
      "fa": "ملیسا پری نشان می‌دهد سازمان‌ها چگونه با سنجش موفقیت بر اساس تعداد قابلیت‌های عرضه‌شده در دام ساختن می‌افتند و چگونه مدیریت محصول مؤثر، با تمرکز بر مسئله مشتری و پیامدهای کسب‌وکار، ارزش واقعی ایجاد می‌کند."
    },
    "tags": {
      "ar": [
        "إدارة المنتج",
        "النتائج بدل المخرجات",
        "استراتيجية المنتج"
      ],
      "en": [
        "product management",
        "outcomes over outputs",
        "product strategy"
      ],
      "fa": [
        "مدیریت محصول",
        "پیامد به جای خروجی",
        "استراتژی محصول"
      ]
    },
    "title": "Escaping the Build Trap: From Shipping Features to Creating Value",
    "url": "https://www.oreilly.com/library/view/escaping-the-build/9781491973783/",
    "year": "2018"
  },
  {
    "author": "April Dunford",
    "bookTitle": "Obviously Awesome: How to Nail Product Positioning so Customers Get It, Buy It, Love It",
    "category": "growth",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "Obviously Awesome: أبريل دانفورد وتموضع المنتج",
      "en": "Obviously Awesome: April Dunford on Product Positioning",
      "fa": "Obviously Awesome؛ جایگاه‌یابی محصول از نگاه اپریل دانفورد"
    },
    "source": "Ambient Press",
    "summary": {
      "ar": "ملخص أصيل وموجز لكتاب أبريل دانفورد عن التموضع بوصفه السياق الذي يوضح قيمة المنتج للعملاء المناسبين؛ وهو تركيب مبني على تقديم المؤلفة والناشر، لا تقرير عن قراءة كاملة.",
      "en": "A short original summary of April Dunford's book on positioning as the context that makes a product's value clear to the right customers; a synthesis based on the author and publisher presentation, not a report of a full reading.",
      "fa": "خلاصه‌ای اصیل و کوتاه از کتاب اپریل دانفورد درباره اینکه جایگاه‌یابی، زمینه‌ای است که ارزش محصول را برای مشتری مناسب روشن می‌کند؛ این متن سنتزی بر اساس معرفی نویسنده و ناشر است، نه گزارش خوانش کامل کتاب."
    },
    "tags": {
      "ar": [
        "تموضع المنتج",
        "التسويق",
        "النمو"
      ],
      "en": [
        "product positioning",
        "marketing",
        "growth"
      ],
      "fa": [
        "جایگاه‌یابی محصول",
        "بازاریابی",
        "رشد"
      ]
    },
    "title": "Obviously Awesome and the Discipline of Positioning",
    "url": "https://www.aprildunford.com/books",
    "year": "2019"
  },
  {
    "author": "Camille Fournier",
    "bookTitle": "The Manager's Path: A Guide for Tech Leaders Navigating Growth and Change",
    "category": "leadership",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "The Manager's Path: كاميل فورنييه والقيادة التقنية",
      "en": "The Manager's Path: Camille Fournier on Technical Leadership",
      "fa": "The Manager's Path؛ مسیر رهبری فنی از نگاه کامیل فورنیه"
    },
    "source": "O'Reilly Media",
    "summary": {
      "ar": "ملخص أصيل وموجز لكتاب كاميل فورنييه عن النمو من مهندس وقائد تقني إلى مدير للمديرين وقائد تقني رفيع؛ وهو تركيب مبني على تقديم الناشر، لا تقرير عن قراءة كاملة.",
      "en": "A short original summary of Camille Fournier's book on growing from engineer and tech lead to manager of managers and senior technology leader; a synthesis based on the publisher presentation, not a report of a full reading.",
      "fa": "خلاصه‌ای اصیل و کوتاه از کتاب کامیل فورنیه درباره مسیر رشد از مهندس و راهبر فنی تا مدیر مدیران و رهبر ارشد فناوری؛ این متن سنتزی بر اساس معرفی ناشر است، نه گزارش خوانش کامل کتاب."
    },
    "tags": {
      "ar": [
        "القيادة التقنية",
        "إدارة الهندسة",
        "النمو المهني"
      ],
      "en": [
        "technical leadership",
        "engineering management",
        "career growth"
      ],
      "fa": [
        "رهبری فنی",
        "مدیریت مهندسی",
        "رشد حرفه‌ای"
      ]
    },
    "title": "The Manager's Path and Growing Into Technical Leadership",
    "url": "https://www.oreilly.com/library/view/the-managers-path/9781491973882",
    "year": "2017"
  },
  {
    "author": "Paul Graham",
    "category": "ideas",
    "seoTitle": {
      "ar": "كيف تبدأ شركة بحجم غوغل؟ قراءة في مقال بول غراهام",
      "en": "How to Start Google: Paul Graham on Projects, Ideas, and Cofounders",
      "fa": "چگونه گوگل بعدی ساخته می‌شود؟ خوانش مقاله پل گراهام"
    },
    "source": "paulgraham.com",
    "summary": {
      "ar": "قراءة موجزة لحديث بول غراهام إلى المراهقين عن الاستعداد لبناء شركة كبرى: المهارة التقنية والأفكار والمؤسسون المشاركون تخرج من مشاريع حقيقية، لا من تخمين المستقبل.",
      "en": "A short reading of Paul Graham's talk to teenagers on preparing to build a major company: technical skill, ideas, and cofounders emerge from real projects rather than from guessing the future.",
      "fa": "خوانشی کوتاه از سخنرانی پل گراهام برای نوجوانان درباره آماده‌شدن برای ساخت شرکتی بزرگ: مهارت فناورانه، ایده و هم‌بنیان‌گذار از دل پروژه‌های واقعی بیرون می‌آیند، نه از حدس‌زدن آینده."
    },
    "tags": {
      "ar": [
        "أفكار الشركات الناشئة",
        "المشاريع الشخصية",
        "المؤسسون المشاركون"
      ],
      "en": [
        "startup ideas",
        "side projects",
        "cofounders"
      ],
      "fa": [
        "ایده استارتاپی",
        "پروژه شخصی",
        "هم‌بنیان‌گذار"
      ]
    },
    "title": "How to Start Google",
    "url": "https://www.paulgraham.com/google.html",
    "year": "2024"
  },
  {
    "author": "Tarang Shah and Sheetal Shah",
    "bookTitle": "Venture Capitalists at Work: How VCs Identify and Build Billion-Dollar Successes",
    "category": "funding",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Venture Capitalists at Work: كيف يختار المستثمرون الشركات الرابحة",
      "en": "Venture Capitalists at Work Book Summary: How VCs Pick and Build Winners",
      "fa": "خلاصه کتاب Venture Capitalists at Work؛ سرمایه‌گذاران خطرپذیر چطور انتخاب می‌کنند"
    },
    "source": "Apress / Springer",
    "summary": {
      "ar": "تركيب مبني على تقديم الناشر لكتاب Venture Capitalists at Work، وهو مجموعة مقابلات مع مستثمرين في رأس المال المخاطر ورواد أعمال، وليس نتيجة قراءة كاملة للكتاب.",
      "en": "A synthesis based on the publisher's introduction to Venture Capitalists at Work, a collection of interviews with venture capitalists and entrepreneurs; it is not based on a full reading of the book.",
      "fa": "سنتزی بر اساس معرفی ناشر از کتاب Venture Capitalists at Work درباره گفت‌وگو با سرمایه‌گذاران خطرپذیر و کارآفرینان؛ این متن حاصل خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "رأس المال المخاطر",
        "جمع التمويل"
      ],
      "en": [
        "book summary",
        "venture capital",
        "fundraising"
      ],
      "fa": [
        "خلاصه کتاب",
        "سرمایه‌گذاری خطرپذیر",
        "جذب سرمایه"
      ]
    },
    "title": "Venture Capitalists at Work",
    "url": "https://link.springer.com/book/10.1007/978-1-4302-3838-6",
    "year": "2011"
  },
  {
    "author": "Jason Fried and David Heinemeier Hansson",
    "bookTitle": "Rework",
    "category": "building",
    "contentType": "book-summary",
    "seoTitle": {
      "ar": "ملخص كتاب Rework: طريقة أبسط وأخف لبناء الأعمال",
      "en": "Rework Book Summary: A Simpler, Leaner Way to Build a Business",
      "fa": "خلاصه کتاب Rework؛ کسب‌وکار ساده‌تر و کم‌هزینه‌تر"
    },
    "source": "Crown Currency / Penguin Random House",
    "summary": {
      "ar": "تركيب مبني على تقديم الناشر لكتاب Rework عن مقاربة أبسط وأخف لبناء الأعمال، وليس نتيجة قراءة كاملة للكتاب.",
      "en": "A synthesis based on the publisher's introduction to Rework, on a simpler and leaner approach to building a business; it is not based on a full reading of the book.",
      "fa": "سنتزی بر اساس معرفی ناشر از کتاب Rework درباره رویکرد ساده‌تر و کم‌هزینه‌تر به ساختن کسب‌وکار؛ این متن حاصل خوانش کامل کتاب نیست."
    },
    "tags": {
      "ar": [
        "ملخص كتاب",
        "بناء الشركة",
        "بساطة الأعمال"
      ],
      "en": [
        "book summary",
        "building a company",
        "business simplicity"
      ],
      "fa": [
        "خلاصه کتاب",
        "ساختن شرکت",
        "سادگی در کسب‌وکار"
      ]
    },
    "title": "Rework",
    "url": "https://www.penguinrandomhouse.com/books/56502/rework-by-jason-fried-and-david-heinemeier-hansson/",
    "year": "2010"
  },
];

// Article essays live in data/article-essays.json so the homepage script stays
// small; they are fetched lazily when the reader first renders an article.
const articleEssaysUrl = new URL("data/article-essays.json", document.currentScript?.src || liveSiteUrl);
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
  if (!dailyArticleContainer || !articleListContainer) {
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
