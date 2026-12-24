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
    fa: "نسیم نیکلاس طالب مقاله‌نویس و آماردان لبنانی‌ـ‌آمریکایی و معامله‌گر پیشین است که سال‌ها در بازارهای مالی روی رویدادهای نادر و دنباله‌های توزیع کار کرد. مجموعه «Incerto» او — «فریب‌خورده تصادف»، «قوی سیاه»، «پادشکننده» و «پوست در بازی» — چارچوبی برای تصمیم‌گیری زیر عدم قطعیت می‌سازد. ایده‌های محوری‌اش پادشکنندگی، راه منفی (بهبود از راه حذف) و پوست در بازی است: اینکه تصمیم‌گیرنده باید در پیامد تصمیمش شریک باشد.",
    en: "Nassim Nicholas Taleb is a Lebanese-American essayist and statistician and a former trader who spent years in financial markets working on rare events and fat tails. His Incerto series — Fooled by Randomness, The Black Swan, Antifragile and Skin in the Game — builds a framework for deciding under uncertainty. His central ideas are antifragility, via negativa (improvement by removal) and skin in the game: decision-makers should share in the consequences of their decisions.",
    ar: "نسيم نيكولاس طالب كاتب مقالات وإحصائي لبناني أمريكي ومتداول سابق عمل سنوات في الأسواق المالية على الأحداث النادرة والذيول السمينة. تبني سلسلته «Incerto» — «مخدوع بالعشوائية» و«البجعة السوداء» و«ضد الهشاشة» و«الجلد في اللعبة» — إطاراً لاتخاذ القرار في ظل عدم اليقين. وأفكاره المحورية هي ضد الهشاشة والطريق السلبي (التحسن بالإزالة) والجلد في اللعبة: أن يشارك صاحب القرار في عواقب قراره.",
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
  "Kim Scott": {
    fa: "کیم اسکات نویسنده و مربی مدیران است؛ در گوگل تیم‌های AdSense، یوتیوب و DoubleClick را رهبری کرد و در Apple University مدیریت تدریس کرد. کتاب «Radical Candor» او (۲۰۱۷) چارچوب بازخورد صریح و هم‌زمان انسانی را معرفی کرد و کتاب «Just Work» و هم‌بنیان‌گذاری شرکت Radical Candor ادامه همین مسیرند.",
    en: "Kim Scott is an author and executive coach who led the AdSense, YouTube and DoubleClick teams at Google and taught management at Apple University. Her book Radical Candor (2017) introduced a framework for feedback that is both direct and humane; she later wrote Just Work and co-founded the Radical Candor company.",
    ar: "كيم سكوت كاتبة ومدربة تنفيذية قادت فرق AdSense ويوتيوب وDoubleClick في غوغل ودرّست الإدارة في Apple University. قدّم كتابها «Radical Candor» (2017) إطاراً لتغذية راجعة مباشرة وإنسانية في آن، ثم كتبت «Just Work» وشاركت في تأسيس شركة Radical Candor.",
  },
  "Brian Balfour": {
    fa: "برایان بالفور کارآفرین و متخصص رشد محصول است؛ معاون رشد HubSpot بود و Reforge، پلتفرم آموزش حرفه‌ای حوزه محصول و رشد، را بنیان گذاشت. چارچوب‌های او درباره حلقه‌های رشد و تناسب‌های چهارگانه شناخته شده‌اند.",
    en: "Brian Balfour is an entrepreneur and product-growth specialist who was VP of Growth at HubSpot and founded Reforge, the professional education platform for product and growth. He is known for his frameworks on growth loops and the four fits.",
    ar: "براين بالفور رائد أعمال ومتخصص في نمو المنتجات؛ كان نائب رئيس النمو في HubSpot وأسس Reforge، منصة التعليم المهني في المنتج والنمو. ويُعرف بأطره عن حلقات النمو والملاءمات الأربع.",
  },
  "Colin Bryar and Bill Carr": {
    fa: "کالین برایر و بیل کار از مدیران ارشد پیشین آمازون‌اند؛ برایر دو سال رئیس دفتر جف بزوس بود و کار کسب‌وکارهای موسیقی و ویدیوی آمازون را راه انداخت. کتاب مشترک آن‌ها «Working Backwards» سازوکارهای مدیریت و نوآوری آمازون را از درون روایت می‌کند.",
    en: "Colin Bryar and Bill Carr are former senior Amazon executives; Bryar spent two years as Jeff Bezos's chief of staff and Carr launched Amazon's digital music and video businesses. Their joint book Working Backwards tells how Amazon's management and innovation mechanisms work from the inside.",
    ar: "كولين براير وبيل كار من كبار مديري أمازون السابقين؛ كان براير رئيس مكتب جيف بيزوس لعامين، وأطلق كار أعمال الموسيقى والفيديو الرقمية في أمازون. وكتابهما المشترك «Working Backwards» يروي من الداخل كيف تعمل آليات الإدارة والابتكار في أمازون.",
  },
  "David Booth": {
    fa: "دیوید بوث هم‌بنیان‌گذار و مدیرعامل پیشین On Deck، جامعه کارآفرینان، است و اکنون شریک و رئیس اکوسیستم در Andreessen Horowitz است؛ تمرکزش ساختن شبکه‌هایی است که بنیان‌گذاران، سرمایه‌گذاران و مدیران را به هم وصل می‌کنند.",
    en: "David Booth co-founded and led On Deck, the entrepreneur community, and is now a partner and head of ecosystem at Andreessen Horowitz, focused on building networks that connect founders, investors and operators.",
    ar: "ديفيد بوث شارك في تأسيس وقيادة On Deck، مجتمع رواد الأعمال، وهو الآن شريك ورئيس المنظومة في Andreessen Horowitz، ويركز على بناء شبكات تصل المؤسسين والمستثمرين والمشغّلين.",
  },
  "Harj Taggar": {
    fa: "هارج تاگار کارآفرین و سرمایه‌گذار و از مدیران Y Combinator است؛ نخستین شریک غیربنیان‌گذار YC بود، Initialized Capital را هم‌بنیان گذاشت و مدیرعامل Triplebyte، پلتفرم ارزیابی و استخدام مهندسان، شد.",
    en: "Harj Taggar is an entrepreneur, investor and managing partner at Y Combinator; he was YC's first non-founding partner, co-founded Initialized Capital and served as CEO of Triplebyte, the technical hiring platform.",
    ar: "هارج تاغار رائد أعمال ومستثمر وشريك إداري في Y Combinator؛ كان أول شريك غير مؤسس فيها، وشارك في تأسيس Initialized Capital، وتولى إدارة Triplebyte، منصة التوظيف التقني.",
  },
  "Jon Xu": {
    fa: "جان شو از مدیران Y Combinator و هم‌بنیان‌گذار و مدیر فناوری پیشین FutureAdvisor، از نخستین مشاوران سرمایه‌گذاری خودکار، است که BlackRock آن را خرید.",
    en: "Jon Xu is a general partner at Y Combinator and co-founder and former CTO of FutureAdvisor, one of the first robo-advisors, which BlackRock acquired.",
    ar: "جون شو شريك عام في Y Combinator وشريك مؤسس والمدير التقني السابق في FutureAdvisor، من أوائل المستشارين الآليين للاستثمار، التي استحوذت عليها BlackRock.",
  },
  "Rahul Vohra": {
    fa: "راهول وهرا کارآفرین و بنیان‌گذار Superhuman، کلاینت ایمیل سریع، است؛ پیش از آن Rapportive را ساخت که LinkedIn خرید. روش او برای سنجش و رساندن محصول به تناسب محصول و بازار شناخته شده است.",
    en: "Rahul Vohra is an entrepreneur and the founder of Superhuman, the fast email client; before that he built Rapportive, which LinkedIn acquired. He is known for his method of measuring and reaching product-market fit.",
    ar: "راهول فوهرا رائد أعمال ومؤسس Superhuman، عميل البريد السريع؛ وقبلها بنى Rapportive التي استحوذت عليها LinkedIn. ويُعرف بطريقته في قياس ملاءمة المنتج للسوق والوصول إليها.",
  },
  "Tom Blomfield": {
    fa: "تام بلومفیلد کارآفرین فین‌تک بریتانیایی و هم‌بنیان‌گذار GoCardless و بانک دیجیتال Monzo است و با Y Combinator نیز به‌عنوان شریک همکاری کرده است.",
    en: "Tom Blomfield is a British fintech entrepreneur, co-founder of GoCardless and the digital bank Monzo, and has also worked with Y Combinator as a partner.",
    ar: "توم بلومفيلد رائد أعمال بريطاني في التقنية المالية، شارك في تأسيس GoCardless وبنك Monzo الرقمي، وعمل أيضاً شريكاً مع Y Combinator.",
  },

  "Brad Feld and Jason Mendelson": {
    fa: "برد فلد و جیسون مندلسون سرمایه‌گذاران خطرپذیر و هم‌بنیان‌گذاران Foundry Group هستند؛ کتاب «Venture Deals» آن‌ها راهنمای عملی بنیان‌گذاران برای فهم ترم‌شیت و مذاکره با سرمایه‌گذار است.",
    en: "Brad Feld and Jason Mendelson are venture capitalists and co-founders of Foundry Group; their book Venture Deals is a practical guide for founders on term sheets and negotiating with investors.",
    ar: "براد فيلد وجيسون مندلسون مستثمران في رأس المال الجريء وشريكان مؤسسان في Foundry Group؛ وكتابهما Venture Deals دليل عملي للمؤسسين لفهم أوراق الشروط والتفاوض مع المستثمرين.",
  },
  "Rob Fitzpatrick": {
    fa: "راب فیتزپاتریک کارآفرین و نویسنده «The Mom Test» است؛ کتابی درباره اینکه چطور با مشتری حرف بزنیم تا به‌جای تعارف و تأیید کاذب، حقیقتِ نیاز او را بشنویم.",
    en: "Rob Fitzpatrick is an entrepreneur and author of The Mom Test, a book on how to talk to customers so you hear the truth about their needs instead of polite false validation.",
    ar: "روب فيتزباتريك رائد أعمال ومؤلف The Mom Test، كتاب عن كيفية الحديث مع العملاء لسماع حقيقة احتياجاتهم بدلاً من المجاملة والتأكيد الزائف.",
  },
  "Marty Cagan": {
    fa: "مارتی کیگن بنیان‌گذار Silicon Valley Product Group و نویسنده «Inspired» و «Empowered» است و سال‌ها درباره ساخت تیم‌های محصول توانمند و کشف محصولی که مشتری دوستش دارد آموزش داده است.",
    en: "Marty Cagan is the founder of Silicon Valley Product Group and author of Inspired and Empowered, known for teaching how empowered product teams discover products customers love.",
    ar: "مارتي كاغان مؤسس Silicon Valley Product Group ومؤلف Inspired وEmpowered، ويُعرف بتعليم كيفية اكتشاف فرق المنتج الممكّنة لمنتجات يحبها العملاء.",
  },
  "Gabriel Weinberg and Justin Mares": {
    fa: "گابریل واینبرگ بنیان‌گذار موتور جست‌وجوی DuckDuckGo و جاستین مارز کارآفرین است؛ کتاب مشترکشان «Traction» کانال‌های جذب مشتری و رسیدن استارتاپ به کشش بازار را چارچوب‌بندی می‌کند.",
    en: "Gabriel Weinberg founded the DuckDuckGo search engine and Justin Mares is an entrepreneur; their book Traction frames the customer-acquisition channels startups use to gain market traction.",
    ar: "غابرييل واينبرغ أسس محرك بحث DuckDuckGo وجاستين مارز رائد أعمال؛ وكتابهما Traction يضع إطاراً لقنوات اكتساب العملاء التي تستخدمها الشركات الناشئة لتحقيق الجذب في السوق.",
  },
  "Andrew S. Grove": {
    fa: "اندرو گروو هم‌بنیان‌گذار و مدیرعامل پیشین ⁦Intel⁩ بود؛ کتاب ⁦«High Output Management»⁩ او از متن‌های کلاسیک مدیریت، با تمرکز بر خروجی تیم و اهرم تصمیم‌های مدیر، است.",
    en: "Andrew S. Grove was co-founder and former CEO of Intel; his book High Output Management is a management classic focused on team output and the leverage of a manager's decisions.",
    ar: "أندرو غروف شريك مؤسس والرئيس التنفيذي السابق لشركة ⁦Intel⁩؛ وكتابه ⁦High Output Management⁩ من كلاسيكيات الإدارة ويركز على إنتاجية الفريق وأثر قرارات المدير.",
  },
  "Scott Kupor": {
    fa: "اسکات کوپور شریک مدیریتی Andreessen Horowitz است؛ کتاب «Secrets of Sand Hill Road» او دنیای سرمایه خطرپذیر را از نگاه سرمایه‌گذار برای بنیان‌گذاران توضیح می‌دهد.",
    en: "Scott Kupor is a managing partner at Andreessen Horowitz; his book Secrets of Sand Hill Road explains the venture capital world to founders from the investor's side.",
    ar: "سكوت كوبور شريك إداري في Andreessen Horowitz؛ وكتابه Secrets of Sand Hill Road يشرح عالم رأس المال الجريء للمؤسسين من جانب المستثمر.",
  },
  "Richard Rumelt": {
    fa: "ریچارد روملت استاد استراتژی در UCLA Anderson و نویسنده «Good Strategy Bad Strategy» است؛ تمایز او میان استراتژی خوبِ مبتنی بر تشخیص مسئله و شعارهای توخالی شناخته شده است.",
    en: "Richard Rumelt is a strategy professor at UCLA Anderson and author of Good Strategy Bad Strategy, known for distinguishing real strategy grounded in diagnosis from empty slogans.",
    ar: "ريتشارد روملت أستاذ الاستراتيجية في UCLA Anderson ومؤلف Good Strategy Bad Strategy، ويُعرف بتمييزه بين الاستراتيجية الحقيقية القائمة على التشخيص والشعارات الفارغة.",
  },
  "Peter Thiel with Blake Masters": {
    fa: "پیتر تیل هم‌بنیان‌گذار PayPal و Palantir و بنیان‌گذار Founders Fund است؛ «Zero to One» با همکاری بلیک مسترز از درس‌های او در استنفورد درباره ساختن شرکت‌های نو و انحصار خلاق شکل گرفت.",
    en: "Peter Thiel co-founded PayPal and Palantir and founded Founders Fund; Zero to One, written with Blake Masters, grew out of his Stanford lectures on building new companies and creative monopoly.",
    ar: "بيتر ثيل شارك في تأسيس PayPal وPalantir وأسس Founders Fund؛ وكتاب Zero to One مع بليك ماسترز نشأ من محاضراته في ستانفورد عن بناء شركات جديدة والاحتكار الإبداعي.",
  },
  "Teresa Torres": {
    fa: "ترزا تورس مربی کشف محصول و نویسنده «Continuous Discovery Habits» است؛ روش او گفت‌وگوی هفتگی و مستمر تیم محصول با مشتری برای تصمیم‌های بهتر است.",
    en: "Teresa Torres is a product discovery coach and author of Continuous Discovery Habits; her method is weekly, continuous customer conversations by the product team for better decisions.",
    ar: "تيريزا توريس مدربة اكتشاف منتجات ومؤلفة Continuous Discovery Habits؛ وطريقتها هي محادثات أسبوعية مستمرة لفريق المنتج مع العملاء لاتخاذ قرارات أفضل.",
  },
  "Sean Ellis and Morgan Brown": {
    fa: "شان الیس از پیشگامان رشد استارتاپی و مبدع اصطلاح «هک رشد» و مورگان براون متخصص رشد است؛ کتاب «Hacking Growth» آن‌ها فرایند آزمایش سریع برای رشد پایدار را توضیح می‌دهد.",
    en: "Sean Ellis is a startup growth pioneer who coined the term growth hacking, and Morgan Brown is a growth specialist; their book Hacking Growth explains rapid experimentation for sustainable growth.",
    ar: "شون إليس من رواد نمو الشركات الناشئة وصاحب مصطلح اختراق النمو، ومورغان براون متخصص في النمو؛ وكتابهما Hacking Growth يشرح التجريب السريع من أجل نمو مستدام.",
  },
  "Julie Zhuo": {
    fa: "جولی ژو مدیر طراحی محصول پیشین فیس‌بوک و نویسنده «The Making of a Manager» است؛ کتابی عملی برای کسانی که تازه مدیر شده‌اند و باید از انجام‌دهنده به رهبر تیم تبدیل شوند.",
    en: "Julie Zhuo is a former VP of product design at Facebook and author of The Making of a Manager, a practical book for new managers moving from maker to team leader.",
    ar: "جولي تشو نائبة رئيس تصميم المنتجات سابقاً في فيسبوك ومؤلفة The Making of a Manager، كتاب عملي للمديرين الجدد في انتقالهم من منفّذ إلى قائد فريق.",
  },
  "Nathan Furr and Kate O'Keeffe": {
    fa: "نیتن فر استاد استراتژی و نوآوری در INSEAD و نویسنده کتاب‌هایی چون «The Innovator's Method» و «Innovation Capital» است؛ کیت اوکیف هم‌بنیان‌گذار و مدیرعامل Heatseeker است و پیش‌تر شریک BCG Digital Ventures و مدیر نوآوری سیسکو بود و برنامه نوآوری مشترک CHILL را در سیسکو هم‌بنیان گذاشت. مقاله مشترکشان در Harvard Business Review مدل «استارتاپ هیبریدی» را معرفی می‌کند.",
    en: "Nathan Furr is a professor of strategy and innovation at INSEAD and author of books including The Innovator's Method and Innovation Capital; Kate O'Keeffe is co-founder and CEO of Heatseeker, previously a partner at BCG Digital Ventures and head of innovation at Cisco, where she co-founded the CHILL co-innovation programme. Their joint Harvard Business Review article introduces the hybrid start-up model.",
    ar: "نيثن فر أستاذ الاستراتيجية والابتكار في INSEAD ومؤلف كتب منها The Innovator's Method وInnovation Capital؛ وكيت أوكيف شريكة مؤسسة ورئيسة تنفيذية في Heatseeker، وكانت شريكة في BCG Digital Ventures ومديرة الابتكار في Cisco حيث شاركت في تأسيس برنامج الابتكار المشترك CHILL. ومقالهما المشترك في Harvard Business Review يقدّم نموذج الشركة الناشئة الهجينة.",
  },
  "Constanze Coelsch-Foisner and Fiona E. Murray": {
    fa: "کنستانتسه کولش‌ـ‌فویسنر پژوهشگر پسادکتری در MIT Sloan است و رساله دکترایش در ETH زوریخ درباره استودیوهای ونچر و نقش آن‌ها در ساختن چند استارتاپ به‌صورت موازی بود؛ فیونا موری استاد کارآفرینی در MIT Sloan و از چهره‌های شناخته‌شده تبدیل پژوهش علمی به شرکت‌های فناورانه است. مقاله مشترکشان در MIT Sloan Management Review شرط‌های موفقیت استودیوی ونچر شرکتی را بررسی می‌کند.",
    en: "Constanze Coelsch-Foisner is a postdoctoral researcher at MIT Sloan whose ETH Zurich doctorate studied venture studios and how they build several start-ups in parallel; Fiona E. Murray is a professor of entrepreneurship at MIT Sloan known for turning scientific research into technology ventures. Their joint MIT Sloan Management Review article examines the conditions under which a corporate venture studio works.",
    ar: "كونستانتسه كولش-فويسنر باحثة ما بعد الدكتوراه في MIT Sloan، ودرست في دكتوراهها في ETH زيورخ استوديوهات المشاريع وكيف تبني عدة شركات ناشئة بالتوازي؛ وفيونا موري أستاذة ريادة الأعمال في MIT Sloan ومعروفة بتحويل البحث العلمي إلى شركات تقنية. ومقالهما المشترك في MIT Sloan Management Review يبحث شروط نجاح استوديو المشاريع المؤسسي.",
  },
  "Tomas Beerthuis, Ralf Dreischmeier, Tomas Laboutka and Nimal Manuel": {
    fa: "چهار نویسنده این مقاله از مشاوران و شرکای McKinsey & Company و از تیم ساختن کسب‌وکارهای جدید آن‌اند: توماس بیرتهاوس مشاور دفتر تل‌آویو، رالف درایش‌مایر شریک ارشد دفتر لندن، توماس لابوتکا شریک همکار دفتر سنگاپور و نیمال مانوئل شریک ارشد دفتر کوالالامپور و رهبر این حوزه در آسیا. کارشان کمک به گروه‌های بزرگ برای ساختن و مقیاس‌دادن کسب‌وکارهای جدید است.",
    en: "The four authors are McKinsey & Company consultants and partners working on new-business building: Tomas Beerthuis, a consultant in the Tel Aviv office; Ralf Dreischmeier, a senior partner in London; Tomas Laboutka, an associate partner in Singapore; and Nimal Manuel, a senior partner in Kuala Lumpur who leads this work in Asia. They help large groups build and scale new businesses.",
    ar: "مؤلفو هذا المقال الأربعة مستشارون وشركاء في McKinsey & Company يعملون في بناء الأعمال الجديدة: توماس بيرتهاوس مستشار في مكتب تل أبيب، ورالف درايشماير شريك أول في لندن، وتوماس لابوتكا شريك مشارك في سنغافورة، ونيمال مانويل شريك أول في كوالالمبور وقائد هذا العمل في آسيا. ويساعدون المجموعات الكبيرة على بناء أعمال جديدة وتوسيعها.",
  },
};

// Display names in fa/ar for authors with a known localised name; the
// fa/ar profile heading uses it, with the English name secondary.
const localizedNames = {
  "Paul Graham": { fa: "پل گراهام", ar: "بول غراهام" },
  "Steve Blank": { fa: "استیو بلنک", ar: "ستيف بلانك" },
  "Sam Altman": { fa: "سم آلتمن", ar: "سام ألتمان" },
  "Andrew Chen": { fa: "اندرو چن", ar: "أندرو تشين" },
  "Ben Horowitz": { fa: "بن هوروویتز", ar: "بن هورويتز" },
  "Gustaf Alstromer": { fa: "گوستاف آلسترومر", ar: "غوستاف ألسترومر" },
  "Michael Seibel": { fa: "مایکل سیبل", ar: "مايكل سايبل" },
  "Kevin Kelly": { fa: "کوین کلی", ar: "كيفن كيلي" },
  "Marc Andreessen": { fa: "مارک اندریسن", ar: "مارك أندريسن" },
  "Reid Hoffman and Chris Yeh": { fa: "رید هافمن و کریس یه", ar: "ريد هوفمان وكريس يه" },
  "Chip Heath and Dan Heath": { fa: "چیپ هیث و دن هیث", ar: "تشيب هيث ودان هيث" },
  "Cal Newport": { fa: "کال نیوپورت", ar: "كال نيوبورت" },
  "Seth Godin": { fa: "ست گادین", ar: "سيث غودين" },
  "Nassim Nicholas Taleb": { fa: "نسیم نیکلاس طالب", ar: "نسيم نيكولاس طالب" },
  "Malcolm Gladwell": { fa: "مالکوم گلدول", ar: "مالكوم غلادويل" },
  "Walter Isaacson": { fa: "والتر آیزاکسون", ar: "والتر إيزاكسون" },
  "Michael Lewis": { fa: "مایکل لوئیس", ar: "مايكل لويس" },
  "Simon Sinek": { fa: "سایمون سینک", ar: "سايمون سينك" },
  "Adam Grant": { fa: "آدام گرانت", ar: "آدم غرانت" },
  "Yuval Noah Harari": { fa: "یووال نوح هراری", ar: "يوفال نوح هراري" },
  "Eric Ries": { fa: "اریک ریس", ar: "إريك ريس" },
  "Peter F. Drucker": { fa: "پیتر دراکر", ar: "بيتر دراكر" },
  "Lenny Rachitsky": { fa: "لنی راچیتسکی", ar: "ليني راتشيتسكي" },
  "Kim Scott": { fa: "کیم اسکات", ar: "كيم سكوت" },
  "Brian Balfour": { fa: "برایان بالفور", ar: "براين بالفور" },
  "Colin Bryar and Bill Carr": { fa: "کالین برایر و بیل کار", ar: "كولين براير وبيل كار" },
  "David Booth": { fa: "دیوید بوث", ar: "ديفيد بوث" },
  "Harj Taggar": { fa: "هارج تاگار", ar: "هارج تاغار" },
  "Jon Xu": { fa: "جان شو", ar: "جون شو" },
  "Rahul Vohra": { fa: "راهول وهرا", ar: "راهول فوهرا" },
  "Tom Blomfield": { fa: "تام بلومفیلد", ar: "توم بلومفيلد" },
  "Brad Feld and Jason Mendelson": { fa: "برد فلد و جیسون مندلسون", ar: "براد فيلد وجيسون مندلسون" },
  "Rob Fitzpatrick": { fa: "راب فیتزپاتریک", ar: "روب فيتزباتريك" },
  "Marty Cagan": { fa: "مارتی کیگن", ar: "مارتي كاغان" },
  "Gabriel Weinberg and Justin Mares": { fa: "گابریل واینبرگ و جاستین مارز", ar: "غابرييل واينبرغ وجاستين مارز" },
  "Andrew S. Grove": { fa: "اندرو گروو", ar: "أندرو غروف" },
  "Scott Kupor": { fa: "اسکات کوپور", ar: "سكوت كوبور" },
  "Richard Rumelt": { fa: "ریچارد روملت", ar: "ريتشارد روملت" },
  "Peter Thiel with Blake Masters": { fa: "پیتر تیل و بلیک مسترز", ar: "بيتر ثيل وبليك ماسترز" },
  "Teresa Torres": { fa: "ترزا تورس", ar: "تيريزا توريس" },
  "Sean Ellis and Morgan Brown": { fa: "شان الیس و مورگان براون", ar: "شون إليس ومورغان براون" },
  "Julie Zhuo": { fa: "جولی ژو", ar: "جولي تشو" },
  "Nathan Furr and Kate O'Keeffe": { fa: "نیتن فر و کیت اوکیف", ar: "نيثن فر وكيت أوكيف" },
  "Constanze Coelsch-Foisner and Fiona E. Murray": { fa: "کنستانتسه کولش‌ـ‌فویسنر و فیونا موری", ar: "كونستانتسه كولش-فويسنر وفيونا موري" },
  "Tomas Beerthuis, Ralf Dreischmeier, Tomas Laboutka and Nimal Manuel": { fa: "توماس بیرتهاوس، رالف درایش‌مایر، توماس لابوتکا و نیمال مانوئل", ar: "توماس بيرتهاوس ورالف درايشماير وتوماس لابوتكا ونيمال مانويل" },
};

export function getAuthorDisplayName(name, language) {
  return localizedNames[name]?.[language] ?? name;
}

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
    return `نوشته‌های ${author.name} با تمرکز بر ${topics} است؛ خلاصه‌ها و برداشت‌های منتشرشده از آثار او در ادامه آمده است.`;
  }
  if (language === "ar") {
    return `تتركز كتابات ${author.name} على ${topics}؛ وفيما يلي الملخصات والملاحظات المنشورة من أعماله.`;
  }
  return `${author.name} writes with a focus on ${topics}; summaries and notes from their work follow below.`;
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
    articles: "مقاله‌های این نویسنده",
    books: "کتاب‌های این نویسنده",
    countBooks: (n) => `${n.toLocaleString("fa-IR")} کتاب منتشرشده`,
    topics: "موضوع‌ها",
    empty: "هنوز مقاله منتشرشده‌ای از این نویسنده نیست.",
    count: (n) => `${n.toLocaleString("fa-IR")} مقاله منتشرشده`,
    home: "بازگشت به همه مقاله‌ها",
    profileOf: (name) => `پروفایل ${name}`,
  },
  en: {
    articles: "Articles by this author",
    books: "Books by this author",
    countBooks: (n) => `${n} published book${n === 1 ? "" : "s"}`,
    topics: "Topics",
    empty: "No published articles by this author yet.",
    count: (n) => `${n} published article${n === 1 ? "" : "s"}`,
    home: "Back to all articles",
    profileOf: (name) => `${name} profile`,
  },
  ar: {
    articles: "مقالات هذا الكاتب",
    books: "كتب هذا الكاتب",
    countBooks: (n) => `${n.toLocaleString("ar-EG")} كتاب منشور`,
    topics: "الموضوعات",
    empty: "لا توجد بعد مقالات منشورة لهذا الكاتب.",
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
  const displayName = getAuthorDisplayName(author.name, language);
  const title = `${displayName} | ${{ fa: "علی سدیفی", en: "Ali Sodeyfi", ar: "علي صديفي" }[language]}`;
  const description = truncate(`${displayName}: ${bio}`);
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
  const isBookEntry = (article) => Boolean(article.bookTitle) || article.contentType === "book-summary";
  const publishedBooks = author.published.filter(isBookEntry);
  const publishedArticles = author.published.filter((article) => !isBookEntry(article));
  const renderItems = (entries, urlFor) => entries.map((article) => `          <li>
            <a href="${escapeHtml(urlFor(article))}">${escapeHtml(article.seoTitle?.[language] ?? article.title)}</a>
            <p>${escapeHtml(article.summary?.[language] ?? "")}</p>
            <small>${escapeHtml(article.source)} · ${escapeHtml(article.year)}</small>
          </li>`).join("\n");
  const bookItems = renderItems(publishedBooks,
    (article) => `/books/${data.getArticleSlug(article)}/${language}/`);
  const items = renderItems(publishedArticles,
    (article) => getArticleUrl(data.getArticleSlug(article), language));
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
            <h1 id="author-profile-name"${displayName === author.name ? ' dir="ltr"' : ""}>${escapeHtml(displayName)}</h1>
${displayName !== author.name ? `            <p class="author-profile-alt-name" dir="ltr">${escapeHtml(author.name)}</p>
` : ""}            <p class="author-profile-bio">${escapeHtml(bio)}</p>
            <div class="author-profile-stats">
${publishedBooks.length ? `              <span class="author-profile-count">${escapeHtml(label.countBooks(publishedBooks.length))}</span>
` : ""}${publishedArticles.length || !publishedBooks.length ? `              <span class="author-profile-count">${escapeHtml(label.count(publishedArticles.length))}</span>` : ""}
              ${topicLabels.length ? `<span class="author-profile-topics" aria-label="${escapeHtml(label.topics)}">${topicLabels.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}</span>` : ""}
            </div>
          </div>
        </div>
${publishedBooks.length ? `        <section class="author-profile-articles" aria-labelledby="author-books-title">
          <h2 id="author-books-title">${escapeHtml(label.books)}</h2>
          <ul>\n${bookItems}\n          </ul>
        </section>` : ""}${publishedBooks.length && publishedArticles.length ? "\n" : ""}${publishedArticles.length ? `        <section class="author-profile-articles" aria-labelledby="author-articles-title">
          <h2 id="author-articles-title">${escapeHtml(label.articles)}</h2>
          <ul>\n${items}\n          </ul>
        </section>` : ""}${author.published.length ? "" : `        <section class="author-profile-articles" aria-labelledby="author-articles-title">
          <h2 id="author-articles-title">${escapeHtml(label.articles)}</h2>
          <p>${escapeHtml(label.empty)}</p>
        </section>`}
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
