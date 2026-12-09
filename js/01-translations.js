/* ------------------------------------------------------------------
   1. UI translations (fa / en / ar)
   ------------------------------------------------------------------ */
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
      "۱۰۰ استارتاپ پلتفرمی برای سرمایه‌گذاری و همراهی با تیم‌های نوپا در مرحله‌های اولیه شکل‌گیری کسب‌وکار بود.",
    workTwoBody:
      "در ۱۰۰ استارتاپ، همراهی با تیم‌های مرحله اول نشان داد سرمایه فقط پول نیست؛ سرعت بازخورد، کیفیت رابطه و دسترسی به تصمیم‌های درست هم بخشی از ارزش واقعی حمایت‌اند.",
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
    articleNoResultsLabel: "نتیجه‌ای پیدا نشد؛ عبارت یا موضوع دیگری را امتحان کن.",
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
    articleNoResultsLabel: "No results found. Try another phrase or topic.",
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
    articleNoResultsLabel: "لا توجد نتائج. جرّب عبارة أو موضوعا آخر.",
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
