/* =========================================================
   Kiyan Rahmati Portfolio — Core content (profile, UI, home, about, contact)
   Every text value is bilingual: { en: "...", fa: "..." }
========================================================= */
window.KIYAN_DATA = window.KIYAN_DATA || {};

(function (D) {
    "use strict";

    D.profile = {
        name: { en: "Kiyan Rahmati", fa: "کیان رحمتی" },
        firstName: { en: "Kiyan", fa: "کیان" },
        handle: "kiyan-rahmati",
        initials: "KR",
        email: "kiyan.rahmati.ss@gmail.com",
        location: { en: "Rasht, Guilan, Iran", fa: "رشت، گیلان، ایران" },
        timezone: { en: "Iran Standard Time · UTC+03:30", fa: "وقت ایران · UTC+03:30" },
        role: { en: "Software Developer & Founder of ARTAX DEV", fa: "توسعه‌دهنده نرم‌افزار و بنیان‌گذار ARTAX DEV" },
        shortRole: { en: "Full-Stack Web Developer", fa: "توسعه‌دهنده وب فول‌استک" },
        education: { en: "Computer Engineering Student · University of Guilan", fa: "دانشجوی مهندسی کامپیوتر · دانشگاه گیلان" },
        bio: {
            en: "I am Kiyan Rahmati, a Computer Engineering student, founder of ARTAX DEV and a web developer who enjoys building useful things for the browser. I started coding in 2022 and have been learning ever since — from clean HTML and CSS to PHP, Laravel, Vue, React, SQL and everything that turns an idea into a working product.",
            fa: "من کیان رحمتی هستم؛ دانشجوی مهندسی کامپیوتر، بنیان‌گذار ARTAX DEV و توسعه‌دهنده وب که از ساختن چیزهای کاربردی برای مرورگر لذت می‌برد. از سال ۲۰۲۲ کدنویسی را شروع کردم و از آن روز تا حالا در حال یادگیری بوده‌ام؛ از HTML و CSS تمیز تا PHP، Laravel، Vue، React، SQL و هر چیزی که یک ایده را به محصولی واقعی تبدیل می‌کند."
        },
        shortBio: {
            en: "Computer Engineering student, founder of ARTAX DEV and a web developer focused on practical, clean and human-friendly applications.",
            fa: "دانشجوی مهندسی کامپیوتر، بنیان‌گذار ARTAX DEV و توسعه‌دهنده وب با تمرکز بر ساخت اپلیکیشن‌های کاربردی، تمیز و انسان‌محور."
        },
        avatar: "assets/images/profile/profile.jpg",
        availability: { en: "Open to remote junior roles, freelance & open source", fa: "آماده همکاری دورکاری، فریلنسری و متن‌باز" },
        links: [
            { id: "github", label: "GitHub", handle: "@kiyan-rahmati", url: "https://github.com/kiyan-rahmati", icon: "github", tone: "ink", desc: { en: "18 public repositories, experiments and open-source learning.", fa: "۱۸ مخزن عمومی، آزمایش‌ها و یادگیری متن‌باز." } },
            { id: "linkedin", label: "LinkedIn", handle: "in/kiyan-rahmati", url: "https://www.linkedin.com/in/kiyan-rahmati/", icon: "linkedin", tone: "blue", desc: { en: "Professional profile, education and career updates.", fa: "پروفایل حرفه‌ای، تحصیلات و تازه‌های مسیر شغلی." } },
            { id: "himalayas", label: "Himalayas", handle: "@kiyan_rahmati", url: "https://himalayas.app/@kiyan_rahmati", icon: "globe", tone: "mint", desc: { en: "Remote-work profile for people building distributed teams.", fa: "پروفایل کار دورکاری برای تیم‌هایی که از راه دور کار می‌کنند." } },
            { id: "lounge", label: "AI Lounge", handle: "@kiyan-rahmati", url: "https://ai.lounge.ai/r/@kiyan-rahmati", icon: "sparkles", tone: "violet", desc: { en: "A profile in an AI-focused community of builders and learners.", fa: "پروفایلی در جامعه‌ای از سازندگان و علاقه‌مندان هوش مصنوعی." } },
            { id: "coffee", label: "CoffeeTe", handle: "kiyan_rahmati", url: "https://www.coffeete.ir/kiyan_rahmati", icon: "heart", tone: "rose", desc: { en: "Support the learning journey with a virtual coffee.", fa: "اگر دوست داشتی از مسیر یادگیری با یک قهوه مجازی حمایت کن." } },
            { id: "email", label: "Email", handle: "kiyan.rahmati.ss@gmail.com", url: "mailto:kiyan.rahmati.ss@gmail.com", icon: "mail", tone: "amber", desc: { en: "The fastest way to reach me for work or collaboration.", fa: "سریع‌ترین راه ارتباط برای کار یا همکاری." } }
        ],
        facts: [
            { icon: "map-pin", label: { en: "Based in", fa: "موقعیت" }, value: { en: "Rasht, Guilan, Iran", fa: "رشت، گیلان، ایران" } },
            { icon: "graduation", label: { en: "Education", fa: "تحصیلات" }, value: { en: "Computer Engineering, University of Guilan", fa: "مهندسی کامپیوتر، دانشگاه گیلان" } },
            { icon: "briefcase", label: { en: "Role", fa: "نقش" }, value: { en: "Founder & Software Developer at ARTAX DEV", fa: "بنیان‌گذار و توسعه‌دهنده نرم‌افزار در ARTAX DEV" } },
            { icon: "code", label: { en: "Coding since", fa: "از سال" }, value: { en: "2022", fa: "۲۰۲۲" } },
            { icon: "sparkles", label: { en: "Focus", fa: "تمرکز" }, value: { en: "Web development · Backend · AI", fa: "توسعه وب · بک‌اند · هوش مصنوعی" } },
            { icon: "globe", label: { en: "Work style", fa: "سبک کار" }, value: { en: "Remote-friendly · Bilingual (FA / EN)", fa: "دورکاری · دوزبانه (فارسی / انگلیسی)" } }
        ]
    };

    /* ---------------------------------------------------------
       UI strings
    --------------------------------------------------------- */
    D.ui = {
        siteName: "kiyan.dev",
        skip: { en: "Skip to content", fa: "رفتن به محتوای اصلی" },
        nav: {
            home: { en: "Home", fa: "خانه", href: "" },
            about: { en: "About", fa: "درباره من", href: "pages/about/" },
            projects: { en: "Projects", fa: "پروژه‌ها", href: "pages/projects/" },
            skills: { en: "Skills", fa: "مهارت‌ها", href: "pages/skills/" },
            journey: { en: "Journey", fa: "مسیر", href: "pages/journey/" },
            articles: { en: "Notes", fa: "یادداشت‌ها", href: "pages/articles/" },
            contact: { en: "Contact", fa: "تماس", href: "pages/contact/" }
        },
        more: { en: "More", fa: "بیشتر" },
        menu: { en: "Menu", fa: "منو" },
        openMenu: { en: "Open menu", fa: "باز کردن منو" },
        closeMenu: { en: "Close menu", fa: "بستن منو" },
        search: { en: "Search", fa: "جستجو" },
        searchTitle: { en: "Search the portfolio", fa: "جستجو در نمونه‌کار" },
        searchHint: { en: "Search pages, projects, notes and skills…", fa: "صفحه‌ها، پروژه‌ها، یادداشت‌ها و مهارت‌ها را جستجو کن…" },
        searchEmpty: { en: "Type something to explore.", fa: "چیزی بنویس تا بگردیم." },
        searchNoResult: { en: "Nothing matched that search. Try “Laravel”, “Vue” or “game”.", fa: "چیزی پیدا نشد. «لاراول»، «ویو» یا «بازی» را امتحان کن." },
        searchShortcut: { en: "Ctrl / ⌘ + K", fa: "Ctrl / ⌘ + K" },
        studio: { en: "Design studio", fa: "استودیو طراحی" },
        studioShort: { en: "Studio", fa: "استودیو" },
        studioTitle: { en: "Make yourself at home", fa: "اینجا را مثل خانه خودت کن" },
        studioLead: {
            en: "Four design personalities, seven colour themes. Pick any combination — your choice is remembered on this device.",
            fa: "چهار شخصیت طراحی و هفت پوسته رنگی. هر ترکیبی را انتخاب کن؛ انتخاب تو در همین دستگاه ذخیره می‌شود."
        },
        designLabel: { en: "1 · Choose a design", fa: "۱ · یک طراحی انتخاب کن" },
        lightLabel: { en: "2 · Light themes (4)", fa: "۲ · پوسته‌های روشن (۴)" },
        darkLabel: { en: "3 · Dark themes (3)", fa: "۳ · پوسته‌های تاریک (۳)" },
        glowNoteTitle: { en: "The shadow follows your cursor", fa: "سایه با حرکت موس همراه می‌شود" },
        glowNote: {
            en: "Move your pointer across the page: the ambient glow, floating shapes and card shadows drift with you. In dark themes every shadow stays in the deep-purple family; in light themes shadows glow blue.",
            fa: "موس را روی صفحه حرکت بده: نور پس‌زمینه، شکل‌های شناور و سایه کارت‌ها همراه تو جابه‌جا می‌شوند. در پوسته‌های تاریک همه سایه‌ها در خانواده بنفش تیره می‌مانند و در پوسته‌های روشن، سایه‌ها آبی می‌درخشند."
        },
        resetLook: { en: "Reset look", fa: "بازگشت به حالت اول" },
        close: { en: "Close", fa: "بستن" },
        current: { en: "Current", fa: "فعلی" },
        language: { en: "فارسی", fa: "English" },
        languageTitle: { en: "Switch to Persian", fa: "Switch to English" },
        backTop: { en: "Back to top", fa: "بازگشت به بالا" },
        copied: { en: "Copied!", fa: "کپی شد!" },
        viewProject: { en: "View case study", fa: "مطالعه پروژه" },
        visitLive: { en: "Open live site", fa: "مشاهده نسخه زنده" },
        viewCode: { en: "View code", fa: "مشاهده کد" },
        readMore: { en: "Read note", fa: "خواندن یادداشت" },
        allProjects: { en: "All projects", fa: "همه پروژه‌ها" },
        allNotes: { en: "All notes", fa: "همه یادداشت‌ها" },
        footerExplore: { en: "Explore", fa: "بگرد" },
        footerProfiles: { en: "Profiles", fa: "پروفایل‌ها" },
        footerSayHi: { en: "Say hello", fa: "سلام کن" },
        footerText: {
            en: "A small corner of the internet where I keep what I build, what I learn and what I am curious about next.",
            fa: "گوشه‌ای کوچک از اینترنت که هر چیزی را می‌سازم، یاد می‌گیرم و کنجکاوش هستم، همین‌جا نگه می‌دارم."
        },
        footerBuilt: {
            en: "Hand-built with vanilla HTML, CSS and JavaScript — no frameworks, just fundamentals.",
            fa: "دستی با HTML، CSS و JavaScript خالص ساخته شده — بدون فریمورک، فقط پایه‌ها."
        },
        footerRights: { en: "All rights reserved.", fa: "همه حقوق محفوظ است." },
        lastUpdated: { en: "Last updated · December 2026", fa: "آخرین به‌روزرسانی · آذر ۱۴۰۵" },
        prevProject: { en: "Previous project", fa: "پروژه قبلی" },
        nextProject: { en: "Next project", fa: "پروژه بعدی" },
        backToProjects: { en: "Back to all projects", fa: "بازگشت به همه پروژه‌ها" },
        backToNotes: { en: "Back to all notes", fa: "بازگشت به همه یادداشت‌ها" },
        liveBadge: { en: "Live demo", fa: "دموی زنده" },
        repoBadge: { en: "Source code", fa: "کد منبع" },
        noLive: { en: "Code repository", fa: "مخزن کد" },
        readingTime: { en: "min read", fa: "دقیقه مطالعه" },
        pageNotFound: { en: "Lost in the void", fa: "در فضای خالی گم شدی" },
        notFoundLead: {
            en: "This page does not exist — or it moved somewhere more interesting. Let’s get you back to familiar ground.",
            fa: "این صفحه وجود ندارد — یا شاید به جای جذاب‌تری نقل مکان کرده. بیا برگردیم به زمین آشنا."
        },
        notFoundCta: { en: "Take me home", fa: "برو به خانه" },
        loadingGithub: { en: "Syncing live GitHub data…", fa: "در حال همگام‌سازی با گیت‌هاب…" },
        githubLive: { en: "Live from GitHub", fa: "زنده از گیت‌هاب" },
        githubFallback: { en: "Curated offline data", fa: "داده‌های آفلاین" }
    };

    /* ---------------------------------------------------------
       Themes — 4 white/light + 3 dark. Shadows: blue in light, dark purple in dark.
    --------------------------------------------------------- */
    D.themes = [
        {
            id: "midnight", mode: "dark", swatch: ["#0c0719", "#1a1033", "#a97bff", "#ff7ad9"],
            name: { en: "Midnight Violet", fa: "بنفش نیمه‌شب" },
            desc: { en: "Deep aubergine night with electric violet and pink sparks.", fa: "شب بنفش تیره با جرقه‌های بنفش برقی و صورتی." }
        },
        {
            id: "obsidian", mode: "dark", swatch: ["#140a12", "#2a1322", "#ff8a5c", "#d08bff"],
            name: { en: "Plum Obsidian", fa: "اُبسیدین آلوئی" },
            desc: { en: "Warm plum-black, tangerine highlights and a velvet-purple shadow.", fa: "مشکی-آلوئی گرم، هایلایت نارنجی و سایه مخملی بنفش." }
        },
        {
            id: "abyss", mode: "dark", swatch: ["#070b1f", "#121944", "#7dd3fc", "#a78bfa"],
            name: { en: "Royal Abyss", fa: "ژرفای سلطنتی" },
            desc: { en: "Inky indigo depth with sky-blue and lavender light.", fa: "ژرفای نیلیِ مرکب با نور آبی آسمانی و یاسی." }
        },
        {
            id: "porcelain", mode: "light", swatch: ["#f8fbff", "#ffffff", "#2563eb", "#0ea5e9"],
            name: { en: "Porcelain Sky", fa: "چینی آسمانی" },
            desc: { en: "Crisp porcelain white, cobalt blue and a clean sky-blue glow.", fa: "سفید چینیِ تمیز، آبی کبالت و درخشش آبی آسمانی." }
        },
        {
            id: "cream", mode: "light", swatch: ["#fffaf0", "#ffffff", "#1d4ed8", "#f59e0b"],
            name: { en: "Cream Canvas", fa: "بوم کرم" },
            desc: { en: "Warm paper white with royal blue ink and amber confetti.", fa: "سفید کاغذی گرم با مرکب آبی سلطنتی و کاغذرنگی کهربایی." }
        },
        {
            id: "mint", mode: "light", swatch: ["#f2fdf9", "#ffffff", "#0369a1", "#14b8a6"],
            name: { en: "Frosted Mint", fa: "نعنای یخ‌زده" },
            desc: { en: "Airy mint-white with ocean blue and a fresh teal pop.", fa: "سفید نعناییِ سبک با آبی اقیانوسی و ته‌رنگ فیروزه‌ای." }
        },
        {
            id: "lavender", mode: "light", swatch: ["#faf7ff", "#ffffff", "#4338ca", "#db2777"],
            name: { en: "Lilac Cloud", fa: "ابر یاسی" },
            desc: { en: "Soft lilac-white with indigo type and a raspberry accent.", fa: "سفید یاسیِ ملایم با نوشته نیلی و لهجه تمشکی." }
        }
    ];

    /* ---------------------------------------------------------
       Four designs
    --------------------------------------------------------- */
    D.designs = [
        {
            id: "aurora", glyph: "◐",
            name: { en: "Aurora Glass", fa: "شیشه‌ای آرورا" },
            tag: { en: "Soft · glowing · modern", fa: "نرم · درخشان · مدرن" },
            desc: { en: "Frosted glass cards, floating gradient orbs, pill buttons and a calm split hero. The default crowd-pleaser.", fa: "کارت‌های شیشه‌ای مات، گوی‌های گرادیانی شناور، دکمه‌های قرصی و هیروی دوستونی آرام. انتخاب اول و محبوب." }
        },
        {
            id: "editorial", glyph: "¶",
            name: { en: "Editorial Ink", fa: "مجله ادیتوریال" },
            tag: { en: "Serif · graphic · magazine", fa: "سریف · گرافیکی · مجله‌ای" },
            desc: { en: "Oversized serif headlines, numbered chapters, fine rules and asymmetric grids — like a design magazine that happens to be a portfolio.", fa: "تیترهای سریف بزرگ، فصل‌های شماره‌دار، خط‌های نازک و شبکه‌های نامتقارن — مثل یک مجله طراحی که اتفاقاً نمونه‌کار است." }
        },
        {
            id: "bento", glyph: "▦",
            name: { en: "Bento Pop", fa: "بنتو پاپ" },
            tag: { en: "Bold · chunky · playful", fa: "جسور · خوش‌تیکه · بازیگوش" },
            desc: { en: "A mosaic of chunky rounded tiles, thick outlines, sticker badges and offset shadows that refuse to be boring.", fa: "موزاییکی از کاشی‌های گرد و خوش‌تیکه، دورخط‌های ضخیم، برچسب‌های استیکری و سایه‌های کج که حاضر نیستند خسته‌کننده باشند." }
        },
        {
            id: "terminal", glyph: ">_",
            name: { en: "Terminal Mode", fa: "حالت ترمینال" },
            tag: { en: "Monospace · developer · retro", fa: "مونواسپیس · دولوپر · رترو" },
            desc: { en: "A developer’s playground: window chrome, command prompts, monospace rhythm and a subtle grid — a nod to the terminal README.", fa: "زمین بازی یک توسعه‌دهنده: پنجره‌های ترمینال، خط فرمان، ریتم مونواسپیس و شبکه ظریف — ادای دینی به ریدمی ترمینالی." }
        }
    ];

    /* ---------------------------------------------------------
       Home page
    --------------------------------------------------------- */
    D.home = {
        hero: {
            badge: { en: "Available for work & collaboration", fa: "آماده همکاری و پروژه جدید" },
            greeting: { en: "Hello, I’m", fa: "سلام، من" },
            titleLine1: { en: "Kiyan", fa: "کیان" },
            titleLine2: { en: "Rahmati", fa: "رحمتی" },
            role: { en: "Web Developer & Computer Engineering Student", fa: "توسعه‌دهنده وب و دانشجوی مهندسی کامپیوتر" },
            lead: {
                en: "I turn ideas into fast, friendly web experiences — from pixel-level interfaces to Laravel APIs and MySQL databases. Founder of ARTAX DEV, lifelong learner, and a firm believer that good code should be understandable.",
                fa: "ایده‌ها را به تجربه‌های وب سریع و دوست‌داشتنی تبدیل می‌کنم — از رابط کاربری دقیق تا APIهای Laravel و دیتابیس‌های MySQL. بنیان‌گذار ARTAX DEV، یادگیرنده همیشگی و معتقد به اینکه کد خوب باید قابل فهم باشد."
            },
            leadShort: {
                en: "I build clean, practical web applications with HTML, CSS, JavaScript, PHP, Laravel, Vue and SQL. I have been coding since 2022, learning in public ever since.",
                fa: "اپلیکیشن‌های وب تمیز و کاربردی با HTML، CSS، JavaScript، PHP، Laravel، Vue و SQL می‌سازم. از ۲۰۲۲ کدنویسی می‌کنم و از همان روز تا حالا علنی یاد می‌گیرم."
            },
            primaryCta: { en: "Explore my work", fa: "پروژه‌هایم را ببین" },
            secondaryCta: { en: "Work with me", fa: "با من همکاری کن" },
            tertiaryCta: { en: "Read my story", fa: "داستانم را بخوان" },
            scroll: { en: "Scroll to wander", fa: "اسکرول کن و بگرد" },
            photoCaption: { en: "Kiyan Rahmati · Rasht, Iran", fa: "کیان رحمتی · رشت، ایران" },
            photoSticker: { en: "Building since 2022", fa: "از ۲۰۲۲ در حال ساختن" },
            editorialQuote: {
                en: "Good development is not just making something work. It is knowing why it works, keeping it understandable, and improving it over time.",
                fa: "توسعه خوب فقط کار کردن چیزی نیست؛ دانستن این است که چرا کار می‌کند، قابل فهم ماندن و هر بار بهتر شدن."
            },
            editorialKicker: { en: "Portfolio · Vol. 2026", fa: "نمونه‌کار · دوره ۲۰۲۶" },
            bentoSticker1: { en: "Hello!", fa: "سلام!" },
            bentoSticker2: { en: "Open to work", fa: "آماده کار" },
            bentoHello: { en: "I make the web feel friendly.", fa: "وب را دوست‌داشتنی می‌سازم." },
            terminalLines: [
                "$ whoami",
                "kiyan-rahmati · computer engineering student",
                "$ cat /etc/stack",
                "frontend: html, css, js, vue, react",
                "backend:  php, laravel, rest api, mysql",
                "tools:    linux, git, github, vscode, docker (learning)",
                "$ git status",
                "current: building + learning",
                "next:    stronger backend fundamentals",
                "$ ./say-hello --open-to-work"
            ]
        },
        ticker: [
            { en: "Open to remote junior roles", fa: "آماده همکاری دورکاری" },
            { en: "Freelance web projects", fa: "پروژه‌های فریلنسری وب" },
            { en: "Laravel + Vue", fa: "Laravel + Vue" },
            { en: "Clean interfaces", fa: "رابط‌های تمیز" },
            { en: "Open-source collaboration", fa: "همکاری متن‌باز" },
            { en: "Rasht → Worldwide", fa: "رشت → سراسر دنیا" },
            { en: "Always learning", fa: "همیشه در حال یادگیری" },
            { en: "AI curious", fa: "کنجکاو درباره هوش مصنوعی" }
        ],
        stats: [
            { value: "2022", label: { en: "Started coding", fa: "شروع کدنویسی" }, note: { en: "First lines of HTML, CSS and JavaScript", fa: "اولین خط‌های HTML، CSS و JavaScript" } },
            { value: "18", key: "repos", suffix: "", label: { en: "Public repositories", fa: "مخزن عمومی" }, note: { en: "Apps, games, experiments and learning notes", fa: "اپلیکیشن، بازی، آزمایش و یادداشت یادگیری" } },
            { value: "12", suffix: "+", label: { en: "Technologies in daily use", fa: "تکنولوژی در استفاده روزمره" }, note: { en: "From HTML5 to Laravel and MySQL", fa: "از HTML5 تا Laravel و MySQL" } },
            { value: "7×4", label: { en: "Themes × designs", fa: "پوسته × طراحی" }, note: { en: "Seven colour moods, four layout personalities", fa: "هفت حال‌وهوای رنگی، چهار شخصیت طراحی" } }
        ],
        intro: {
            label: { en: "A quick hello", fa: "یک سلام کوتاه" },
            title: { en: "A student developer who likes to understand how things work.", fa: "دانشجوی توسعه‌دهنده‌ای که دوست دارد بفهمد چیزها چطور کار می‌کنند." },
            paragraphs: [
                {
                    en: "I started coding in 2022 because I wanted to know how the websites I used every day were made. That curiosity quickly turned into a habit: build something small, break it, understand why it broke, and rebuild it a little better.",
                    fa: "از سال ۲۰۲۲ کدنویسی را شروع کردم چون می‌خواستم بدانم سایت‌هایی که هر روز استفاده می‌کنم چطور ساخته می‌شوند. آن کنجکاوی خیلی زود به یک عادت تبدیل شد: چیز کوچکی بساز، خرابش کن، بفهم چرا خراب شد و کمی بهتر از قبل بسازش."
                },
                {
                    en: "Today I study Computer Engineering at the University of Guilan and work as a full-stack web developer. Through ARTAX DEV, the studio I founded, I build real products: exam platforms, dashboards, booking flows, storefronts and tools that people actually use.",
                    fa: "امروز مهندسی کامپیوتر را در دانشگاه گیلان می‌خوانم و به‌عنوان توسعه‌دهنده وب فول‌استک کار می‌کنم. از طریق ARTAX DEV، استودیویی که بنیان گذاشتم، محصولات واقعی می‌سازم: پلتفرم‌های آزمون، داشبورد، فرایند رزرو، فروشگاه و ابزارهایی که واقعاً استفاده می‌شوند."
                },
                {
                    en: "I prefer understanding the tools I use over collecting technology names. That is why my projects usually go one layer deeper than the tutorial: validation rules for Iranian national IDs, a Canvas CAPTCHA, a PBKDF2 login flow, a five-world Snake game or a 36-day C# curriculum. The stack changes; the habit of asking «how does this really work?» stays.",
                    fa: "ترجیح می‌دهم ابزارهایی را که استفاده می‌کنم واقعاً بفهمم تا اینکه فقط اسم تکنولوژی‌ها را جمع کنم. برای همین پروژه‌هایم معمولاً یک لایه عمیق‌تر از آموزش‌های معمولی می‌روند: قوانین اعتبارسنجی کد ملی، کپچای Canvas، ورود امن با PBKDF2، بازی مار پنج‌دنیایی یا دوره ۳۶ روزه C#. استک عوض می‌شود، اما عادت پرسیدن «این واقعاً چطور کار می‌کند؟» می‌ماند."
                }
            ],
            signature: { en: "— Kiyan, from Rasht with a lot of tabs open", fa: "— کیان، از رشت با کلی تب باز در مرورگر" },
            cards: [
                { icon: "map-pin", title: { en: "Rasht, Guilan", fa: "رشت، گیلان" }, text: { en: "North of Iran, close to the Caspian Sea. Working with teams anywhere.", fa: "شمال ایران، نزدیک دریای خزر. با تیم‌ها در هر کجای دنیا کار می‌کنم." } },
                { icon: "graduation", title: { en: "Computer Engineering", fa: "مهندسی کامپیوتر" }, text: { en: "Studying at the University of Guilan while shipping real projects.", fa: "دانشجوی دانشگاه گیلان، هم‌زمان با ساخت پروژه‌های واقعی." } },
                { icon: "briefcase", title: { en: "Founder @ ARTAX DEV", fa: "بنیان‌گذار ARTAX DEV" }, text: { en: "A small studio building web products, from idea and UI to deployment.", fa: "استودیویی کوچک برای ساخت محصولات وب، از ایده و رابط کاربری تا انتشار." } }
            ]
        },
        services: {
            label: { en: "What I do", fa: "چه کاری انجام می‌دهم" },
            title: { en: "From the first sketch to the final query.", fa: "از اولین طرح تا آخرین کوئری." },
            lead: { en: "I like owning the whole path of a feature: the layout someone sees, the API behind it, and the data that makes it useful.", fa: "دوست دارم کل مسیر یک قابلیت را در دست بگیرم: چیدمانی که کاربر می‌بیند، API پشت آن و داده‌ای که آن را کاربردی می‌کند." },
            items: [
                {
                    icon: "layout", tone: "violet",
                    title: { en: "Frontend interfaces", fa: "رابط‌های کاربری فرانت‌اند" },
                    text: { en: "Responsive, accessible layouts with HTML5, CSS3 and modern JavaScript. I care about typography, RTL support, micro-interactions and the small details that make an interface feel calm and fast.", fa: "چیدمان‌های ریسپانسیو و دسترس‌پذیر با HTML5، CSS3 و جاوااسکریپت مدرن. به تایپوگرافی، پشتیبانی راست‌به‌چپ، میکروتعامل‌ها و جزئیاتی که رابط را آرام و سریع نشان می‌دهند اهمیت می‌دهم." },
                    tags: ["HTML5", "CSS3", "JavaScript", "Vue.js", "React", "Bootstrap"]
                },
                {
                    icon: "server", tone: "blue",
                    title: { en: "Backend & REST APIs", fa: "بک‌اند و APIهای REST" },
                    text: { en: "Server-side logic with PHP 8 and Laravel: clean routes, validation, authentication-ready structure, AJAX flows and APIs that the frontend can rely on.", fa: "منطق سمت سرور با PHP 8 و Laravel: مسیرهای تمیز، اعتبارسنجی، ساختار آماده برای احراز هویت، جریان‌های AJAX و APIهایی که فرانت‌اند بتواند روی آن‌ها حساب کند." },
                    tags: ["PHP", "Laravel", "REST API", "AJAX", "PDO", "Composer"]
                },
                {
                    icon: "database", tone: "mint",
                    title: { en: "Databases & data modelling", fa: "دیتابیس و مدل‌سازی داده" },
                    text: { en: "Designing practical schemas, writing SQL, using migrations and CRUD operations in MySQL — and knowing when a JSON file or localStorage is the right tool for a small project.", fa: "طراحی شمای کاربردی، نوشتن SQL، استفاده از مایگریشن و عملیات CRUD در MySQL — و دانستن اینکه برای یک پروژه کوچک، کی یک فایل JSON یا localStorage ابزار درست است." },
                    tags: ["SQL", "MySQL", "Migrations", "CRUD", "JSON", "localStorage"]
                },
                {
                    icon: "cpu", tone: "amber",
                    title: { en: "AI-curious product thinking", fa: "تفکر محصولی با نگاه به هوش مصنوعی" },
                    text: { en: "As an AI enthusiast, I explore how intelligent features and bots can sit on top of solid web fundamentals — always useful, never gimmicky. Currently going deeper into Python, Django and AI-assisted workflows.", fa: "به‌عنوان علاقه‌مند به هوش مصنوعی، بررسی می‌کنم چطور قابلیت‌های هوشمند و بات‌ها می‌توانند روی پایه‌های محکم وب بنشینند — همیشه کاربردی، نه تزئینی. این روزها عمیق‌تر در Python، Django و جریان‌های کاری مبتنی بر هوش مصنوعی پیش می‌روم." },
                    tags: ["Python", "Django (learning)", "Automation", "Bot ideas", "AI Lounge"]
                }
            ]
        },
        featured: {
            label: { en: "Selected work", fa: "کارهای برگزیده" },
            title: { en: "Things I have built, broken and shipped.", fa: "چیزهایی که ساختم، خراب کردم و تحویل دادم." },
            lead: { en: "A mix of client-ready products, experiments and learning projects. Open any card for the full story, the stack and the honest notes.", fa: "ترکیبی از محصولات واقعی، آزمایش‌ها و پروژه‌های یادگیری. هر کارت را باز کن تا داستان کامل، استک و نکته‌های صادقانه‌اش را بخوانی." }
        },
        skillsPreview: {
            label: { en: "Toolbox", fa: "جعبه‌ابزار" },
            title: { en: "The stack I reach for.", fa: "استکی که سراغش می‌روم." },
            lead: { en: "I am not done learning — not even close — but these are the tools I can already use to turn an idea into a working product.", fa: "یادگیری‌ام تمام نشده — حتی نزدیک هم نشده — اما این‌ها ابزارهایی هستند که همین حالا می‌توانم با آن‌ها ایده را به محصولی کارا تبدیل کنم." },
            cta: { en: "See the full skill map", fa: "نقشه کامل مهارت‌ها" },
            groups: [
                { icon: "layout", title: { en: "Frontend", fa: "فرانت‌اند" }, text: { en: "Clean, responsive, RTL-ready interfaces and interactive components.", fa: "رابط‌های تمیز، ریسپانسیو و آماده راست‌به‌چپ با کامپوننت‌های تعاملی." }, items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Vue.js", "React", "Bootstrap"] },
                { icon: "server", title: { en: "Backend", fa: "بک‌اند" }, text: { en: "Structured server-side applications, REST endpoints and AJAX flows.", fa: "اپلیکیشن‌های ساخت‌یافته سمت سرور، اندپوینت‌های REST و جریان‌های AJAX." }, items: ["PHP 8", "Laravel 12", "REST API", "AJAX", "Composer", "Ruby (basic Sinatra)"] },
                { icon: "database", title: { en: "Data & languages", fa: "داده و زبان‌ها" }, text: { en: "Relational data, migrations and general-purpose programming.", fa: "داده رابطه‌ای، مایگریشن و برنامه‌نویسی عمومی." }, items: ["SQL", "MySQL", "Python", "C#", "TypeScript", "JSON"] },
                { icon: "terminal", title: { en: "Tools & workflow", fa: "ابزار و روند کار" }, text: { en: "A Linux-friendly workflow with Git at the centre.", fa: "جریان کاری سازگار با لینوکس که Git در مرکز آن است." }, items: ["Linux / Ubuntu", "Git & GitHub", "VS Code", "XAMPP", "Vite", "Docker (learning)"] }
            ]
        },
        process: {
            label: { en: "How I build", fa: "چطور می‌سازم" },
            title: { en: "Explore. Break. Understand. Ship better.", fa: "کشف کن. خراب کن. بفهم. بهتر تحویل بده." },
            lead: { en: "This six-step loop comes straight from my GitHub README — and it is honestly how most of my projects happen.", fa: "این چرخه شش‌مرحله‌ای مستقیم از ریدمی گیت‌هابم آمده — و راستش بیشتر پروژه‌هایم دقیقاً همین‌طور شکل می‌گیرند." },
            steps: [
                { no: "01", title: { en: "Explore the problem", fa: "مسئله را کشف کن" }, text: { en: "Before writing code, I ask who it is for, what «done» looks like and which constraint matters most.", fa: "قبل از نوشتن کد می‌پرسم این برای چه کسی است، «تمام‌شده» چه شکلی دارد و کدام محدودیت مهم‌تر است." } },
                { no: "02", title: { en: "Learn the fundamentals", fa: "پایه‌ها را یاد بگیر" }, text: { en: "I read the docs, inspect how the platform really behaves and avoid copying patterns I cannot explain.", fa: "مستندات را می‌خوانم، می‌بینم پلتفرم واقعاً چطور رفتار می‌کند و از کپی کردن الگوهایی که نمی‌توانم توضیح دهم پرهیز می‌کنم." } },
                { no: "03", title: { en: "Write the code", fa: "کد را بنویس" }, text: { en: "Small pieces, clear names and a structure that another developer — or future me — can follow.", fa: "تکه‌های کوچک، نام‌های روشن و ساختاری که توسعه‌دهنده بعدی — یا خودِ آینده‌ام — بتواند دنبال کند." } },
                { no: "04", title: { en: "Break something", fa: "چیزی را خراب کن" }, text: { en: "Test the weird input, the slow network and the button everyone forgets. Bugs are just questions in disguise.", fa: "ورودی عجیب، شبکه کند و دکمه‌ای که همه فراموش می‌کنند را تست کن. باگ فقط سؤالی است که لباس مبدل پوشیده." } },
                { no: "05", title: { en: "Debug & understand why", fa: "دیباگ کن و دلیلش را بفهم" }, text: { en: "A fix is only finished when I can explain the cause. Console logs, reading source and reproducing slowly are my daily tools.", fa: "یک اصلاح وقتی تمام است که بتوانم علتش را توضیح دهم. لاگ کنسول، خواندن سورس و بازسازی آرام خطا، ابزار روزانه من هستند." } },
                { no: "06", title: { en: "Ship a better version", fa: "نسخه بهتری تحویل بده" }, text: { en: "Document it, simplify it, make it accessible and leave the next version easier to build than this one was.", fa: "مستندش کن، ساده‌اش کن، دسترس‌پذیرش کن و نسخه بعدی را از این نسخه راحت‌تر بساز." } }
            ]
        },
        journeyPreview: {
            label: { en: "The road so far", fa: "مسیری که آمده‌ام" },
            title: { en: "A short timeline of a long curiosity.", fa: "خط زمانی کوتاه از یک کنجکاوی طولانی." },
            lead: { en: "From the first HTML file in 2022 to a small studio and a growing open-source footprint in 2026.", fa: "از اولین فایل HTML در ۲۰۲۲ تا یک استودیوی کوچک و ردپای رو به رشد متن‌باز در ۲۰۲۶." },
            cta: { en: "Walk the full journey", fa: "کل مسیر را ببین" }
        },
        notesPreview: {
            label: { en: "Notes & thinking", fa: "یادداشت‌ها و فکرها" },
            title: { en: "Writing to understand things better.", fa: "می‌نویسم تا چیزها را بهتر بفهمم." },
            lead: { en: "Short essays about what I am building, the bugs that taught me something and the tools I am learning.", fa: "جستارهای کوتاه درباره آنچه می‌سازم، باگ‌هایی که چیزی یادم دادند و ابزارهایی که یاد می‌گیرم." },
            cta: { en: "Browse all notes", fa: "همه یادداشت‌ها" }
        },
        now: {
            label: { en: "Right now", fa: "همین حالا" },
            title: { en: "What is on my desk this season.", fa: "این فصل چه چیزی روی میزم است." },
            lead: { en: "A snapshot of my current focus, learning list and the things that keep me curious outside the editor.", fa: "تصویری از تمرکز فعلی، فهرست یادگیری و چیزهایی که بیرون از ادیتور کنجکاوم نگه می‌دارند." },
            items: [
                { icon: "rocket", title: { en: "Building", fa: "در حال ساختن" }, text: { en: "Full-stack Laravel + Vue products and polishing the ARTAX DEV portfolio and client flows.", fa: "محصولات فول‌استک Laravel + Vue و پرداخت‌وتنظیم پورتفولیوی ARTAX DEV و جریان‌های مشتری." } },
                { icon: "book", title: { en: "Learning", fa: "در حال یادگیری" }, text: { en: "Deeper React patterns, Python & Django, Docker basics and stronger backend fundamentals.", fa: "الگوهای عمیق‌تر React، Python و Django، مبانی Docker و پایه‌های قوی‌تر بک‌اند." } },
                { icon: "terminal", title: { en: "Practising", fa: "در حال تمرین" }, text: { en: "Linux command line, Git workflows, writing clearer SQL and testing the edge cases first.", fa: "خط فرمان لینوکس، جریان‌های Git، نوشتن SQL خواناتر و تست کردن حالت‌های مرزی." } },
                { icon: "sparkles", title: { en: "Exploring", fa: "در حال کاوش" }, text: { en: "How AI tools and bots can make everyday web apps more helpful without getting in the way.", fa: "اینکه ابزارهای هوش مصنوعی و بات‌ها چطور می‌توانند اپ‌های وب روزمره را مفیدتر کنند بدون اینکه مزاحم باشند." } }
            ],
            quote: { en: "I prefer understanding the tools I use over collecting technology names.", fa: "ترجیح می‌دهم ابزارهایی را که استفاده می‌کنم بفهمم تا اینکه فقط اسم تکنولوژی‌ها را جمع کنم." }
        },
        principles: {
            label: { en: "Working together", fa: "همکاری با هم" },
            title: { en: "What you can expect from me.", fa: "چه چیزی از من انتظار داشته باشی." },
            lead: { en: "Skills can be taught and stacks can be learned. These are the habits I bring to every project and team.", fa: "مهارت‌ها آموختنی‌اند و استک‌ها یادگرفتنی. این‌ها عادت‌هایی هستند که به هر پروژه و تیم می‌آورم." },
            items: [
                { icon: "message", title: { en: "Clear communication", fa: "ارتباط روشن" }, text: { en: "I ask questions early, share progress before it is perfect and write notes that others can actually follow.", fa: "سؤال‌ها را زود می‌پرسم، پیش از کامل شدن از پیشرفت می‌گویم و یادداشت‌هایی می‌نویسم که واقعاً قابل دنبال کردن باشند." } },
                { icon: "layers", title: { en: "Small, shippable steps", fa: "قدم‌های کوچک و قابل تحویل" }, text: { en: "I break big ideas into manageable pieces so there is always something working to review and improve.", fa: "ایده‌های بزرگ را به تکه‌های مدیریت‌پذیر تقسیم می‌کنم تا همیشه چیزی برای بررسی و بهتر شدن وجود داشته باشد." } },
                { icon: "heart", title: { en: "Curiosity over ego", fa: "کنجکاوی به‌جای غرور" }, text: { en: "«I don’t know yet» is a perfectly good starting point. I enjoy feedback that makes the product clearer.", fa: "«هنوز نمی‌دانم» نقطه شروع کاملاً خوبی است. از بازخوردی که محصول را شفاف‌تر می‌کند لذت می‌برم." } },
                { icon: "shield", title: { en: "Honest about limits", fa: "صادق درباره محدودیت‌ها" }, text: { en: "If something is a demo, I say so. If I have not worked with a tool yet, I will not pretend otherwise.", fa: "اگر چیزی دمو است، صریح می‌گویم. اگر با ابزاری کار نکرده‌ام، ادعا نمی‌کنم که کرده‌ام." } }
            ]
        },
        cta: {
            label: { en: "Let’s make something", fa: "بیا چیزی بسازیم" },
            title: { en: "Have a project, a role or a wild idea?", fa: "پروژه‌ای، موقعیتی یا ایده‌ای داری؟" },
            text: { en: "I am open to junior-friendly remote opportunities, freelance web projects, open-source collaboration and simply interesting conversations with people who build things.", fa: "برای فرصت‌های دورکاری مناسب، پروژه‌های فریلنسری وب، همکاری متن‌باز و حتی گفت‌وگوهای جالب با آدم‌هایی که چیزی می‌سازند آماده‌ام." },
            primary: { en: "Start a conversation", fa: "شروع گفت‌وگو" },
            secondary: { en: "See my profiles", fa: "پروفایل‌هایم را ببین" },
            note: { en: "Usually replies within 24–48 hours · English or Persian", fa: "معمولاً ظرف ۲۴ تا ۴۸ ساعت پاسخ می‌دهم · انگلیسی یا فارسی" }
        }
    };

    /* ---------------------------------------------------------
       About page
    --------------------------------------------------------- */
    D.about = {
        hero: {
            label: { en: "About me", fa: "درباره من" },
            title: { en: "A developer’s story, told properly.", fa: "داستان یک توسعه‌دهنده، این بار کامل." },
            lead: { en: "I’m Kiyan — a Computer Engineering student from Rasht, the founder of a small studio called ARTAX DEV, and someone who genuinely enjoys the process of figuring things out.", fa: "من کیان هستم — دانشجوی مهندسی کامپیوتر از رشت، بنیان‌گذار استودیوی کوچکی به نام ARTAX DEV و کسی که واقعاً از فرایند کشف کردن و فهمیدن لذت می‌برد." },
            quote: { en: "Still learning. Still experimenting. Always trying to make the next version better.", fa: "هنوز در حال یادگیری. هنوز در حال آزمایش. همیشه در تلاش برای بهتر کردن نسخه بعدی." }
        },
        story: {
            label: { en: "The longer version", fa: "روایت بلندتر" },
            title: { en: "How curiosity turned into a craft.", fa: "چطور کنجکاوی به یک حرفه تبدیل شد." },
            paragraphs: [
                { en: "My first encounter with code was not a computer science class or a grand career plan. It was the simple itch to know how a webpage works. In 2022 I opened a code editor, wrote a few lines of HTML and CSS, refreshed the browser and saw my own words appear on the screen. That tiny loop — write, refresh, see — was enough to get me hooked.", fa: "اولین برخورد من با کد نه یک کلاس علوم کامپیوتر بود و نه یک نقشه بزرگ شغلی. فقط یک کنجکاوی ساده بود: اینکه یک صفحه وب چطور کار می‌کند. در سال ۲۰۲۲ یک ادیتور کد باز کردم، چند خط HTML و CSS نوشتم، مرورگر را رفرش کردم و دیدم کلمات خودم روی صفحه ظاهر شدند. همین چرخه کوچک — بنویس، رفرش کن، ببین — کافی بود تا گرفتارش شوم." },
                { en: "From there I went through the usual (and useful) rabbit holes: layouts with Flexbox and Grid, responsive design, JavaScript DOM manipulation, then Bootstrap and component-based thinking with Vue and React. Each new tool made the next idea feel possible. Later I moved to the other side of the request: PHP, Laravel, AJAX, SQL and MySQL. Learning backend development changed how I look at interfaces — every button now has a question attached: what happens after the click?", fa: "از آنجا وارد همان چاله‌های خرگوش آشنا و مفید شدم: چیدمان با Flexbox و Grid، طراحی ریسپانسیو، کار با DOM در جاوااسکریپت و بعد Bootstrap و تفکر کامپوننت‌محور با Vue و React. هر ابزار جدید ایده بعدی را ممکن‌تر می‌کرد. بعدتر به سمت دیگر درخواست رفتم: PHP، Laravel، AJAX، SQL و MySQL. یادگیری بک‌اند نگاهم به رابط کاربری را عوض کرد — حالا هر دکمه یک سؤال همراه دارد: بعد از کلیک چه اتفاقی می‌افتد؟" },
                { en: "In 2026 I founded ARTAX DEV, a small development studio, together with a teammate who focuses on AI and engineering applications. We build real products for real people: a bilingual exam platform, an admin dashboard, a cyberpunk guessing game, a registration form with serious validation and a multi-page studio portfolio. Running a studio as a student is chaotic, educational and honestly a lot of fun.", fa: "در سال ۲۰۲۶ استودیوی کوچک ARTAX DEV را همراه هم‌تیمی‌ام که روی هوش مصنوعی و کاربردهای مهندسی تمرکز دارد، بنیان گذاشتم. ما محصولات واقعی برای آدم‌های واقعی می‌سازیم: یک پلتفرم آزمون دوزبانه، یک داشبورد مدیریت، یک بازی حدس سایبرپانکی، یک فرم ثبت‌نام با اعتبارسنجی جدی و یک پورتفولیوی چندصفحه‌ای برای استودیو. اداره یک استودیو در کنار تحصیل شاید کمی شلوغ باشد، اما آموزنده و راستش خیلی هم لذت‌بخش است." },
                { en: "Alongside web development, I am deepening my knowledge of C# and .NET, Python, Linux and computer science fundamentals. I do not want to be someone who only connects libraries. I want to understand memory, data structures, HTTP, databases and architecture well enough to make good decisions — and to know which decisions matter.", fa: "در کنار توسعه وب، دانشم را در C# و .NET، Python، لینوکس و مبانی علوم کامپیوتر عمیق‌تر می‌کنم. نمی‌خواهم کسی باشم که فقط کتابخانه‌ها را به هم وصل می‌کند. می‌خواهم حافظه، ساختار داده، HTTP، دیتابیس و معماری را به‌اندازه‌ای بفهمم که بتوانم تصمیم‌های خوب بگیرم — و بدانم کدام تصمیم‌ها مهم‌اند." }
            ]
        },
        pillars: {
            label: { en: "What shapes my work", fa: "چه چیزی کارم را شکل می‌دهد" },
            title: { en: "Four ideas I keep coming back to.", fa: "چهار ایده که مدام به آن‌ها برمی‌گردم." },
            items: [
                { icon: "book", title: { en: "Fundamentals first", fa: "اول پایه‌ها" }, text: { en: "Frameworks come and go; the web platform, HTTP, databases and problem-solving stay. I try to learn the layer underneath the tool.", fa: "فریمورک‌ها می‌آیند و می‌روند؛ اما پلتفرم وب، HTTP، دیتابیس و حل مسئله می‌مانند. تلاش می‌کنم لایه زیرین ابزار را یاد بگیرم." } },
                { icon: "users", title: { en: "People before pixels", fa: "آدم‌ها قبل از پیکسل‌ها" }, text: { en: "A beautiful interface that confuses people is just decoration. I design flows around what someone is trying to get done.", fa: "رابط زیبایی که کاربر را گیج کند فقط یک تزئین است. جریان‌ها را حول کاری که کاربر می‌خواهد انجام دهد طراحی می‌کنم." } },
                { icon: "shield", title: { en: "Clarity is kindness", fa: "شفافیت یعنی مهربانی" }, text: { en: "Readable code, sensible names and honest documentation respect the next developer — especially when that developer is future me.", fa: "کد خوانا، نام‌های منطقی و مستندسازی صادقانه به توسعه‌دهنده بعدی احترام می‌گذارد — خصوصاً وقتی آن توسعه‌دهنده خودِ آینده من باشد." } },
                { icon: "sparkles", title: { en: "Stay a beginner", fa: "مبتدی بمان" }, text: { en: "The moment I think I know everything is the moment I stop growing. I ask questions, try new stacks and celebrate small «aha» moments.", fa: "لحظه‌ای که فکر کنم همه‌چیز را می‌دانم، همان لحظه‌ای است که از رشد می‌ایستم. سؤال می‌پرسم، استک‌های جدید را امتحان می‌کنم و لحظه‌های کوچک «آها!» را جشن می‌گیرم." } }
            ]
        },
        education: {
            label: { en: "Education & self-learning", fa: "تحصیلات و یادگیری خودمحور" },
            title: { en: "A degree in progress and a curriculum I build myself.", fa: "یک مدرک در حال تکمیل و برنامه درسی که خودم می‌سازم." },
            items: [
                { tag: { en: "University", fa: "دانشگاه" }, title: { en: "B.Sc. Computer Engineering", fa: "کارشناسی مهندسی کامپیوتر" }, org: { en: "University of Guilan · Rasht, Iran", fa: "دانشگاه گیلان · رشت، ایران" }, text: { en: "Building a strong foundation in programming, data structures, algorithms, computer architecture, discrete mathematics and software engineering — and connecting theory to the projects I ship.", fa: "ساختن پایه‌ای محکم در برنامه‌نویسی، ساختار داده، الگوریتم، معماری کامپیوتر، ریاضیات گسسته و مهندسی نرم‌افزار — و وصل کردن تئوری به پروژه‌هایی که تحویل می‌دهم." } },
                { tag: { en: "Self-study", fa: "خودآموزی" }, title: { en: "36-Day C# & .NET Course", fa: "دوره ۳۶ روزه C# و .NET" }, org: { en: "CSharp-Learning repository", fa: "مخزن CSharp-Learning" }, text: { en: "A structured public curriculum: theory, eight examples, exercises, a challenge, solutions, debugging notes and a runnable console project for every single day — ending with an Expense Tracker and a Console Management App.", fa: "یک برنامه درسی عمومی و ساخت‌یافته: تئوری، هشت مثال، تمرین، چالش، راه‌حل، یادداشت دیباگ و یک پروژه کنسولی قابل اجرا برای هر روز — با پایان‌بندی Expense Tracker و یک Console Management App." } },
                { tag: { en: "Practice", fa: "تمرین" }, title: { en: "Web development, continuously", fa: "توسعه وب، به‌صورت پیوسته" }, org: { en: "2022 → today", fa: "۲۰۲۲ → امروز" }, text: { en: "HTML, CSS, JavaScript, Bootstrap, Vue, React, PHP, Laravel, SQL, MySQL, Python, Git, Linux and more — learned by building projects that solve small, real problems and publishing them on GitHub.", fa: "HTML، CSS، JavaScript، Bootstrap، Vue، React، PHP، Laravel، SQL، MySQL، Python، Git، Linux و بیشتر — با ساختن پروژه‌هایی که مسائل کوچک و واقعی را حل می‌کنند و انتشارشان در گیت‌هاب." } }
            ]
        },
        artax: {
            label: { en: "ARTAX DEV", fa: "ARTAX DEV" },
            title: { en: "A small studio with a simple belief: engineering should feel human.", fa: "استودیویی کوچک با یک باور ساده: مهندسی باید انسان‌محور باشد." },
            paragraphs: [
                { en: "ARTAX DEV is the studio I founded as a Computer Engineering student. What started as a shared ambition to build useful software grew into a team of two with complementary strengths: web development and full-stack engineering on my side, AI and engineering applications on my teammate’s side.", fa: "ARTAX DEV استودیویی است که به‌عنوان یک دانشجوی مهندسی کامپیوتر بنیان گذاشتم. چیزی که با یک آرزوی مشترک برای ساخت نرم‌افزار کاربردی شروع شد، به تیمی دو نفره با توانایی‌های مکمل تبدیل شد: توسعه وب و مهندسی فول‌استک از سمت من، و هوش مصنوعی و کاربردهای مهندسی از سمت هم‌تیمی‌ام." },
                { en: "We work across the product lifecycle: discovery, interface design, frontend, backend APIs, databases, payments and deployment. Our public portfolio shows the range — five themes, live GitHub project feeds, pricing packages, a PHP backend (with a Ruby alternative) and a demo checkout flow built around Zarinpal’s API.", fa: "ما در کل چرخه محصول کار می‌کنیم: کشف نیاز، طراحی رابط، فرانت‌اند، APIهای بک‌اند، دیتابیس، پرداخت و انتشار. پورتفولیوی عمومی‌مان وسعت کار را نشان می‌دهد — پنج پوسته، نمایش زنده پروژه‌های گیت‌هاب، بسته‌های قیمتی، بک‌اند PHP (با جایگزین Ruby) و جریان پرداخت نمایشی مبتنی بر API زرین‌پال." },
                { en: "The studio also taught me lessons no tutorial could: how to explain a technical decision to a client, how to price work fairly, how to write code that someone else will maintain, and how to say «this is a demo» honestly when a payment gateway is not connected yet.", fa: "استودیو درس‌هایی به من داد که هیچ آموزشی نمی‌توانست: چطور یک تصمیم فنی را برای مشتری توضیح بدهم، چطور منصفانه قیمت‌گذاری کنم، چطور کدی بنویسم که شخص دیگری نگهداری‌اش کند و چطور صادقانه بگویم «این یک دمو است» وقتی درگاه پرداخت هنوز وصل نیست." }
            ],
            cta: { en: "Visit ARTAX DEV portfolio", fa: "دیدن پورتفولیوی ARTAX DEV" },
            url: "https://kiyan-rahmati.github.io/artax-portfolio/"
        },
        beyond: {
            label: { en: "Beyond the editor", fa: "بیرون از ادیتور" },
            title: { en: "The human behind the commits.", fa: "آدمِ پشت کامیت‌ها." },
            items: [
                { icon: "coffee", title: { en: "Tea, rain and long refactors", fa: "چای، باران و ریفکتورهای طولانی" }, text: { en: "Rasht is famous for its rain and tea. I am convinced both are valid debugging tools.", fa: "رشت به باران و چایش معروف است. من مطمئنم هر دو ابزارهای معتبر دیباگ هستند." } },
                { icon: "music", title: { en: "Music while coding", fa: "موسیقی هنگام کدنویسی" }, text: { en: "I once built a Persian music player UI just to have the right vibe around my projects — it is on GitHub.", fa: "یک بار فقط برای اینکه حال‌وهوای درستی دور پروژه‌هایم باشد، رابط یک موزیک‌پلیر فارسی ساختم — روی گیت‌هاب است." } },
                { icon: "gamepad", title: { en: "Small games, big nostalgia", fa: "بازی‌های کوچک، نوستالژی بزرگ" }, text: { en: "A Nokia-style Snake with five worlds and a Christmas edition is my idea of a good weekend.", fa: "یک مار نوکیایی با پنج دنیا و نسخه کریسمسی، تعریف من از یک آخر هفته خوب است." } },
                { icon: "globe", title: { en: "Languages & cultures", fa: "زبان‌ها و فرهنگ‌ها" }, text: { en: "I write and build in both Persian and English, and I enjoy making interfaces that feel native in either direction.", fa: "به فارسی و انگلیسی می‌نویسم و می‌سازم، و از ساختن رابط‌هایی که در هر دو جهت طبیعی حس شوند لذت می‌برم." } }
            ]
        }
    };

    /* ---------------------------------------------------------
       Contact page
    --------------------------------------------------------- */
    D.contact = {
        hero: {
            label: { en: "Contact", fa: "تماس" },
            title: { en: "Let’s build something worth clicking.", fa: "بیا چیزی بسازیم که ارزش کلیک کردن داشته باشد." },
            lead: { en: "Whether you have a project idea, a role to fill, a bug to squash together or just want to say hello — my inbox is open.", fa: "چه ایده پروژه‌ای داشته باشی، چه موقعیت شغلی، چه بخواهی با هم باگی را له کنیم یا فقط سلام کنی — صندوق پیامم باز است." },
            note: { en: "Based in Rasht, Iran · Working remotely worldwide · Persian & English", fa: "ساکن رشت، ایران · همکاری دورکاری با سراسر دنیا · فارسی و انگلیسی" }
        },
        options: [
            { icon: "briefcase", tone: "violet", title: { en: "Hire me / freelance", fa: "استخدام یا پروژه فریلنسری" }, text: { en: "Landing pages, multi-page websites, dashboards, Laravel backends, forms and small web apps. Tell me the problem and the deadline.", fa: "لندینگ، وب‌سایت چندصفحه‌ای، داشبورد، بک‌اند Laravel، فرم و وب‌اپ‌های کوچک. مسئله و مهلت را بگو." } },
            { icon: "globe", tone: "blue", title: { en: "Remote junior role", fa: "موقعیت دورکاری" }, text: { en: "I am looking for junior-friendly remote opportunities where I can contribute to a real product and learn from a senior team.", fa: "به دنبال فرصت‌های دورکاری مناسب هستم که بتوانم به یک محصول واقعی کمک کنم و از یک تیم باتجربه یاد بگیرم." } },
            { icon: "users", tone: "mint", title: { en: "Open-source collaboration", fa: "همکاری متن‌باز" }, text: { en: "Interested in contributing to web tools, educational projects and beginner-friendly open-source repositories.", fa: "علاقه‌مند به مشارکت در ابزارهای وب، پروژه‌های آموزشی و مخازن متن‌باز مناسب تازه‌کارها." } },
            { icon: "message", tone: "amber", title: { en: "Just say hello", fa: "فقط سلام" }, text: { en: "Feedback on a project, a question about how something was built or a book/tool recommendation — all welcome.", fa: "بازخورد درباره یک پروژه، سؤال درباره نحوه ساخت چیزی یا معرفی یک کتاب یا ابزار — همه خوش‌آمدند." } }
        ],
        form: {
            label: { en: "Send a message", fa: "ارسال پیام" },
            title: { en: "Tell me a little about it.", fa: "کمی درباره‌اش برایم بنویس." },
            lead: { en: "This static site has no server, so the form opens your email app with everything pre-filled — no data is stored or sent anywhere else.", fa: "این سایت استاتیک سروری ندارد؛ بنابراین فرم، برنامه ایمیل تو را با متن آماده باز می‌کند — هیچ داده‌ای ذخیره یا به جای دیگری ارسال نمی‌شود." },
            name: { en: "Your name", fa: "نام تو" },
            namePh: { en: "e.g. Sara Ahmadi", fa: "مثلاً سارا احمدی" },
            email: { en: "Your email", fa: "ایمیل تو" },
            emailPh: { en: "you@example.com", fa: "you@example.com" },
            topic: { en: "What is it about?", fa: "درباره چیست؟" },
            topics: [
                { value: "project", label: { en: "A freelance project", fa: "یک پروژه فریلنسری" } },
                { value: "role", label: { en: "A remote role / internship", fa: "موقعیت دورکاری / کارآموزی" } },
                { value: "collab", label: { en: "Open-source collaboration", fa: "همکاری متن‌باز" } },
                { value: "hello", label: { en: "Just saying hello", fa: "فقط سلام" } }
            ],
            subject: { en: "Subject", fa: "موضوع" },
            subjectPh: { en: "A short title for your message", fa: "یک عنوان کوتاه برای پیامت" },
            message: { en: "Message", fa: "پیام" },
            messagePh: { en: "Tell me about the idea, timeline, budget range or anything helpful…", fa: "درباره ایده، زمان‌بندی، محدوده بودجه یا هر چیز مفیدی بنویس…" },
            submit: { en: "Open email draft", fa: "باز کردن پیش‌نویس ایمیل" },
            copy: { en: "Copy message", fa: "کپی پیام" },
            direct: { en: "Prefer to write directly?", fa: "ترجیح می‌دهی مستقیم بنویسی؟" },
            directEmail: "kiyan.rahmati.ss@gmail.com",
            required: { en: "Please fill in your name, email, subject and message.", fa: "لطفاً نام، ایمیل، موضوع و پیام را کامل کن." },
            invalidEmail: { en: "That email address looks a little off.", fa: "به نظر می‌رسد ایمیل درست نیست." },
            ready: { en: "Your email app should open now. If nothing happened, copy the message or email me directly.", fa: "برنامه ایمیلت باید باز شود. اگر چیزی باز نشد، پیام را کپی کن یا مستقیم ایمیل بزن." },
            copied: { en: "Message copied — paste it anywhere you like!", fa: "پیام کپی شد — هر جا دوست داشتی بچسبانش!" }
        },
        faq: {
            label: { en: "Before you write", fa: "قبل از نوشتن" },
            title: { en: "Small questions, quick answers.", fa: "سؤال‌های کوچک، جواب‌های سریع." },
            items: [
                { q: { en: "Are you available for full-time work?", fa: "برای کار تمام‌وقت در دسترس هستی؟" }, a: { en: "I am a student, so remote part-time, freelance and internship-style roles fit best right now. If a role is junior-friendly and remote, I would still love to hear about it.", fa: "من دانشجو هستم، پس در حال حاضر دورکاری پاره‌وقت، فریلنسری و کارآموزی بیشترین تناسب را دارند. اگر موقعیتی مناسب و دورکاری است، با کمال میل درباره‌اش می‌شنوم." } },
                { q: { en: "Which technologies do you enjoy working with most?", fa: "بیشتر از همه با چه تکنولوژی‌هایی کار می‌کنی؟" }, a: { en: "On the frontend: HTML, CSS, JavaScript and Vue or React. On the backend: PHP, Laravel and MySQL. I am also practising Python/Django, C# and Docker.", fa: "در فرانت‌اند: HTML، CSS، JavaScript و Vue یا React. در بک‌اند: PHP، Laravel و MySQL. هم‌چنین Python/Django، C# و Docker را تمرین می‌کنم." } },
                { q: { en: "Do you work with clients outside Iran?", fa: "با مشتری‌های خارج از ایران هم کار می‌کنی؟" }, a: { en: "Yes. I work remotely in both Persian and English and am comfortable coordinating across time zones, especially within ±5 hours of Iran Standard Time.", fa: "بله. به فارسی و انگلیسی دورکاری می‌کنم و هماهنگی بین مناطق زمانی برایم راحت است، خصوصاً در محدوده ±۵ ساعت از وقت ایران." } },
                { q: { en: "Can I see the code of these projects?", fa: "می‌توانم کد این پروژه‌ها را ببینم؟" }, a: { en: "Almost everything is public on GitHub. Each project page links to its repository and, when available, a live demo.", fa: "تقریباً همه‌چیز روی گیت‌هاب عمومی است. صفحه هر پروژه به مخزنش و در صورت وجود، به دموی زنده لینک دارد." } },
                { q: { en: "Why does this website look different every time?", fa: "چرا این سایت هر بار متفاوت به نظر می‌رسد؟" }, a: { en: "Because you can choose! Open the Design Studio and combine one of four designs with one of seven themes. It is a small playground for the CSS and JavaScript I enjoy writing.", fa: "چون خودت انتخاب می‌کنی! استودیو طراحی را باز کن و یکی از چهار طراحی را با یکی از هفت پوسته ترکیب کن. این یک زمین بازی کوچک برای CSS و JavaScript است که از نوشتنش لذت می‌برم." } }
            ]
        }
    };
})(window.KIYAN_DATA);
