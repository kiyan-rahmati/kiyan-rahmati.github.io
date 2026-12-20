/* =========================================================
   Kiyan Rahmati Portfolio — Skills, journey and notes
========================================================= */
(function (D) {
    "use strict";

    /* ---------------------------------------------------------
       Skills page
    --------------------------------------------------------- */
    D.skillsPage = {
        hero: {
            label: { en: "Skills & toolbox", fa: "مهارت‌ها و جعبه‌ابزار" },
            title: { en: "Tools I can use, tools I am learning, and why it matters.", fa: "ابزارهایی که می‌توانم استفاده کنم، ابزارهایی که یاد می‌گیرم و چرا مهم است." },
            lead: { en: "This is not a wall of logos. For every technology below I tried to be honest about how I use it, where it appears in my work and what I am still practising. Levels are about confidence, not certificates.", fa: "این دیوار لوگوها نیست. برای هر تکنولوژی پایین تلاش کرده‌ام صادق باشم: چطور استفاده‌اش می‌کنم، کجای کارم دیده می‌شود و چه چیزی را هنوز تمرین می‌کنم. سطح‌ها درباره میزان تسلط‌اند، نه مدرک." },
            levels: {
                core: { en: "Core", fa: "مسلط" },
                working: { en: "Working", fa: "در حال کار" },
                learning: { en: "Exploring", fa: "در حال یادگیری" }
            }
        },
        groups: [
            {
                id: "frontend", icon: "layout", tone: "violet",
                title: { en: "Frontend & interface", fa: "فرانت‌اند و رابط کاربری" },
                text: { en: "My home turf. I enjoy the craft of interfaces: semantic HTML, CSS architecture, responsive layouts, RTL typography and interactions that feel smooth without a heavy framework.", fa: "زمین خانگی من. از صنعتگری رابط لذت می‌برم: HTML معنایی، معماری CSS، چیدمان ریسپانسیو، تایپوگرافی راست‌به‌چپ و تعامل‌هایی که بدون فریمورک سنگین روان حس شوند." },
                items: [
                    { name: "HTML5", level: "core", note: { en: "Semantic structure, accessible forms, headings, metadata and SEO basics.", fa: "ساختار معنایی، فرم‌های دسترس‌پذیر، سرتیترها، متادیتا و مبانی سئو." }, used: { en: "Every project", fa: "همه پروژه‌ها" } },
                    { name: "CSS3", level: "core", note: { en: "Flexbox, Grid, custom properties, animations, design tokens and RTL layouts.", fa: "Flexbox، Grid، متغیرهای CSS، انیمیشن، توکن‌های طراحی و چیدمان راست‌به‌چپ." }, used: { en: "Naroon, ARTAX, this site", fa: "نارون، ARTAX، همین سایت" } },
                    { name: "JavaScript (ES6+)", level: "working", note: { en: "DOM, modules, fetch, events, Canvas API, localStorage, Web Crypto and clean state handling.", fa: "DOM، ماژول‌ها، fetch، رویدادها، Canvas API، localStorage، Web Crypto و مدیریت تمیز وضعیت." }, used: { en: "Form Pilot, TicketShop, Snake, this site", fa: "فرم پایلوت، تیکت‌شاپ، مار، همین سایت" } },
                    { name: "Bootstrap 5", level: "working", note: { en: "Fast responsive layouts and utility classes when a project needs to move quickly.", fa: "چیدمان‌های سریع ریسپانسیو و کلاس‌های ابزاری وقتی پروژه باید سریع پیش برود." }, used: { en: "Neon Tab", fa: "نئون تب" } },
                    { name: "Vue.js", level: "working", note: { en: "Component-based SPAs, reactive state, props/events and Vite-powered builds.", fa: "SPAهای کامپوننت‌محور، وضعیت واکنشی، props/events و بیلد با Vite." }, used: { en: "NovaDash, Cyber Guess, Planner", fa: "نوا دش، سایبر گس، پلنر" } },
                    { name: "React", level: "learning", note: { en: "Reinforcing component patterns, hooks and modern frontend workflows; not yet my default choice.", fa: "تقویت الگوهای کامپوننت، هوک‌ها و جریان‌های مدرن فرانت‌اند؛ هنوز انتخاب پیش‌فرض من نیست." }, used: { en: "Ongoing practice", fa: "تمرین مستمر" } }
                ]
            },
            {
                id: "backend", icon: "server", tone: "blue",
                title: { en: "Backend & APIs", fa: "بک‌اند و APIها" },
                text: { en: "I moved to the server side because interfaces are only half the story. I like building the invisible part: routes, validation, authentication-ready structure, database queries and APIs that behave predictably.", fa: "به سمت سرور رفتم چون رابط کاربری فقط نصف ماجراست. ساختن بخش نامرئی را دوست دارم: مسیرها، اعتبارسنجی، ساختار آماده احراز هویت، کوئری‌های دیتابیس و APIهایی که قابل پیش‌بینی رفتار کنند." },
                items: [
                    { name: "PHP 8+", level: "working", note: { en: "Server-side logic, form handling, sessions, PDO and clean file organisation.", fa: "منطق سمت سرور، پردازش فرم، نشست‌ها، PDO و سازمان‌دهی تمیز فایل‌ها." }, used: { en: "Form Pilot, ARTAX, Naroon, Neon Tab", fa: "فرم پایلوت، ARTAX، نارون، نئون تب" } },
                    { name: "Laravel 12", level: "working", note: { en: "Routing, controllers, Eloquent models, migrations, validation and JSON APIs.", fa: "مسیریابی، کنترلرها، مدل‌های Eloquent، مایگریشن‌ها، اعتبارسنجی و APIهای JSON." }, used: { en: "NovaDash, Cyber Guess", fa: "نوا دش، سایبر گس" } },
                    { name: "REST API & Axios", level: "working", note: { en: "Decoupled frontends talking to JSON endpoints with predictable error handling.", fa: "فرانت‌اندهای جدا از هم که با اندپوینت‌های JSON و مدیریت خطای قابل پیش‌بینی صحبت می‌کنند." }, used: { en: "NovaDash", fa: "نوا دش" } },
                    { name: "AJAX", level: "working", note: { en: "Asynchronous requests for forms, live project feeds and dashboard data.", fa: "درخواست‌های ناهمگام برای فرم‌ها، فید زنده پروژه‌ها و داده داشبورد." }, used: { en: "ARTAX, Naroon, this site", fa: "ARTAX، نارون، همین سایت" } },
                    { name: "PDO & prepared statements", level: "working", note: { en: "Parameterised queries and safe database access instead of string concatenation.", fa: "کوئری‌های پارامتری و دسترسی امن به دیتابیس به‌جای الحاق رشته‌ها." }, used: { en: "Form Pilot", fa: "فرم پایلوت" } },
                    { name: "Ruby / Sinatra", level: "learning", note: { en: "A lightweight alternative backend for the ARTAX portfolio contact and order endpoints.", fa: "بک‌اند جایگزین سبک برای اندپوینت‌های تماس و سفارش پورتفولیوی ARTAX." }, used: { en: "ARTAX DEV portfolio", fa: "پورتفولیوی ARTAX DEV" } }
                ]
            },
            {
                id: "data", icon: "database", tone: "mint",
                title: { en: "Databases & data", fa: "دیتابیس و داده" },
                text: { en: "Data is where a feature becomes a product. I am comfortable designing small relational schemas, writing joins and CRUD operations, and using JSON or browser storage when a project genuinely calls for it.", fa: "داده جایی است که یک قابلیت به محصول تبدیل می‌شود. طراحی شمای رابطه‌ای کوچک، نوشتن join و عملیات CRUD را راحت انجام می‌دهم و وقتی پروژه واقعاً اقتضا کند از JSON یا حافظه مرورگر استفاده می‌کنم." },
                items: [
                    { name: "SQL", level: "working", note: { en: "SELECT, JOIN, filtering, grouping and writing readable queries for real features.", fa: "SELECT، JOIN، فیلتر، گروه‌بندی و نوشتن کوئری‌های خوانا برای قابلیت‌های واقعی." }, used: { en: "NovaDash, Cyber Guess, Form Pilot", fa: "نوا دش، سایبر گس، فرم پایلوت" } },
                    { name: "MySQL", level: "working", note: { en: "Relational schema design, CRUD, foreign keys and Laravel migrations.", fa: "طراحی شمای رابطه‌ای، CRUD، کلیدهای خارجی و مایگریشن‌های Laravel." }, used: { en: "Laravel projects, Form Pilot", fa: "پروژه‌های Laravel، فرم پایلوت" } },
                    { name: "JSON & localStorage", level: "working", note: { en: "Pragmatic persistence for static demos: progress, preferences, carts, accounts and cached API data.", fa: "ذخیره‌سازی عمل‌گرایانه برای دموهای استاتیک: پیشرفت، تنظیمات، سبد خرید، حساب‌ها و داده کش‌شده API." }, used: { en: "TicketShop, Naroon, Snake, this site", fa: "تیکت‌شاپ، نارون، مار، همین سایت" } }
                ]
            },
            {
                id: "languages", icon: "code", tone: "amber",
                title: { en: "Programming languages", fa: "زبان‌های برنامه‌نویسی" },
                text: { en: "Web development pays the bills, but computer engineering asks for breadth. I practise Python and C# to strengthen my general programming, typing and problem-solving muscles.", fa: "توسعه وب نان می‌دهد، اما مهندسی کامپیوتر وسعت می‌خواهد. Python و C# را تمرین می‌کنم تا عضله‌های برنامه‌نویسی عمومی، تایپ و حل مسئله‌ام قوی‌تر شوند." },
                items: [
                    { name: "Python", level: "working", note: { en: "Scripts, CLI games, clean functions and pytest unit tests.", fa: "اسکریپت‌ها، بازی‌های خط فرمان، توابع تمیز و تست‌های واحد pytest." }, used: { en: "Number Guessing Game", fa: "بازی حدس عدد" } },
                    { name: "C# & .NET", level: "working", note: { en: "Console apps, OOP, collections, LINQ, async/await and JSON serialization via a 36-day curriculum.", fa: "اپ‌های کنسولی، شیءگرایی، کالکشن‌ها، LINQ، async/await و سریال‌سازی JSON در یک برنامه ۳۶ روزه." }, used: { en: "CSharp-Learning, Proton Exam starter", fa: "CSharp-Learning، استارتر پروتون آزمون" } },
                    { name: "TypeScript", level: "working", note: { en: "Typed frontend architecture, interfaces and safer refactoring in larger codebases.", fa: "معماری فرانت‌اند تایپ‌شده، اینترفیس‌ها و ریفکتور امن‌تر در کدبیس‌های بزرگ‌تر." }, used: { en: "Proton Exam", fa: "پروتون آزمون" } },
                    { name: "Bash & Linux", level: "learning", note: { en: "Everyday terminal commands, file navigation and development setup on Ubuntu.", fa: "دستورهای روزمره ترمینال، پیمایش فایل‌ها و راه‌اندازی توسعه روی اوبونتو." }, used: { en: "Daily workflow", fa: "جریان کاری روزانه" } }
                ]
            },
            {
                id: "tools", icon: "terminal", tone: "rose",
                title: { en: "Tools & workflow", fa: "ابزارها و روند کار" },
                text: { en: "The unglamorous things that make everything else possible: version control, an editor I know well, a terminal that does not scare me and build tools that stay out of the way.", fa: "چیزهای نه‌چندان پرزرق‌وبرق که بقیه کارها را ممکن می‌کنند: کنترل نسخه، ادیتوری که خوب می‌شناسمش، ترمینالی که از آن نمی‌ترسم و ابزارهای بیلدی که سر راه نمی‌مانند." },
                items: [
                    { name: "Git & GitHub", level: "core", note: { en: "Commits, branches, remotes, GitHub Pages, Actions and README-driven profiles.", fa: "کامیت، برنچ، ریموت، گیت‌هاب پیجز، اکشن‌ها و پروفایل‌های ریدمی‌محور." }, used: { en: "18 public repos", fa: "۱۸ مخزن عمومی" } },
                    { name: "Linux / Ubuntu", level: "working", note: { en: "Comfortable working in a Linux environment for development and daily tasks.", fa: "راحت در محیط لینوکس برای توسعه و کارهای روزمره کار می‌کنم." }, used: { en: "Daily driver", fa: "محیط اصلی" } },
                    { name: "VS Code", level: "core", note: { en: "Extensions, integrated terminal, formatting and debugging.", fa: "اکستنشن‌ها، ترمینال یکپارچه، فرمت‌بندی و دیباگ." }, used: { en: "Every day", fa: "هر روز" } },
                    { name: "Vite & npm", level: "working", note: { en: "Modern frontend builds, dev servers and ESLint workflows.", fa: "بیلدهای مدرن فرانت‌اند، سرور توسعه و جریان‌های ESLint." }, used: { en: "Vue & TypeScript projects", fa: "پروژه‌های Vue و TypeScript" } },
                    { name: "XAMPP & Composer", level: "working", note: { en: "Local PHP/MySQL environments and PHP dependency management.", fa: "محیط محلی PHP/MySQL و مدیریت وابستگی‌های PHP." }, used: { en: "Laravel & PHP projects", fa: "پروژه‌های Laravel و PHP" } },
                    { name: "Docker", level: "learning", note: { en: "Learning images, containers and reproducible development environments.", fa: "یادگیری ایمیج‌ها، کانتینرها و محیط‌های توسعه بازتولیدپذیر." }, used: { en: "Exploring", fa: "در حال کاوش" } },
                    { name: "Django", level: "learning", note: { en: "Exploring Python's batteries-included web framework to broaden backend thinking.", fa: "کاوش فریمورک وب باتری‌همراه پایتون برای گسترده‌تر کردن تفکر بک‌اند." }, used: { en: "Exploring", fa: "در حال کاوش" } }
                ]
            }
        ],
        learning: {
            label: { en: "Currently learning", fa: "این روزها یاد می‌گیرم" },
            title: { en: "The next version of my toolbox.", fa: "نسخه بعدی جعبه‌ابزارم." },
            lead: { en: "A public learning list keeps me honest. These are the topics I am actively studying in late 2026.", fa: "فهرست عمومی یادگیری کمک می‌کند صادق بمانم. این‌ها موضوعاتی هستند که در اواخر ۲۰۲۶ فعالانه مطالعه می‌کنم." },
            items: [
                { icon: "layout", title: { en: "Deeper React", fa: "React عمیق‌تر" }, text: { en: "Hooks, component composition and state patterns — moving from «I can build it» to «I can structure it well».", fa: "هوک‌ها، ترکیب کامپوننت و الگوهای وضعیت — حرکت از «می‌توانم بسازمش» به «می‌توانم خوب ساختارش بدهم»." } },
                { icon: "server", title: { en: "Backend fundamentals", fa: "مبانی بک‌اند" }, text: { en: "Stronger Laravel architecture, authentication, testing, API design and database performance.", fa: "معماری قوی‌تر Laravel، احراز هویت، تست، طراحی API و کارایی دیتابیس." } },
                { icon: "cpu", title: { en: "Python & Django", fa: "Python و Django" }, text: { en: "Applying Python beyond scripts and small games — building real web backends with Django.", fa: "استفاده از Python فراتر از اسکریپت و بازی‌های کوچک — ساخت بک‌اندهای واقعی وب با Django." } },
                { icon: "terminal", title: { en: "Docker & Linux ops", fa: "Docker و عملیات لینوکس" }, text: { en: "Containers, reproducible environments and deploying apps with fewer «it works on my machine» moments.", fa: "کانتینرها، محیط‌های بازتولیدپذیر و استقرار اپ‌ها با لحظه‌های کمتر «روی سیستم من کار می‌کند»." } },
                { icon: "sparkles", title: { en: "AI-assisted workflows", fa: "جریان‌های کاری با کمک هوش مصنوعی" }, text: { en: "How AI tools and bots can improve real products — usefully, transparently and without hype.", fa: "اینکه ابزارهای هوش مصنوعی و بات‌ها چطور می‌توانند محصولات واقعی را بهتر کنند — به‌طور کاربردی، شفاف و بدون هایپ." } },
                { icon: "book", title: { en: "CS fundamentals", fa: "مبانی علوم کامپیوتر" }, text: { en: "Data structures, algorithms, computer architecture and discrete mathematics — the long game of an engineering degree.", fa: "ساختار داده، الگوریتم، معماری کامپیوتر و ریاضیات گسسته — بازی بلندمدت یک مدرک مهندسی." } }
            ]
        },
        routine: {
            label: { en: "Learning routine", fa: "روتین یادگیری" },
            title: { en: "How I teach myself a new tool.", fa: "چطور یک ابزار جدید را به خودم یاد می‌دهم." },
            steps: [
                { no: "01", title: { en: "Read the docs first", fa: "اول مستندات را بخوان" }, text: { en: "Before tutorials, I skim official documentation to learn the vocabulary and the intended mental model.", fa: "قبل از آموزش‌ها، مستندات رسمی را مرور می‌کنم تا واژگان و مدل ذهنی موردنظر را یاد بگیرم." } },
                { no: "02", title: { en: "Build a tiny real thing", fa: "یک چیز واقعی کوچک بساز" }, text: { en: "Not another to-do clone — something I actually want to use, even if it is tiny.", fa: "نه یک کلون دیگر از لیست کارها — چیزی که واقعاً می‌خواهم استفاده کنم، حتی اگر کوچک باشد." } },
                { no: "03", title: { en: "Break it on purpose", fa: "عمداً خرابش کن" }, text: { en: "Weird inputs, empty states, slow networks and tiny screens teach more than the happy path.", fa: "ورودی‌های عجیب، حالت‌های خالی، شبکه کند و صفحه‌های کوچک بیشتر از مسیر خوش‌بینانه یاد می‌دهند." } },
                { no: "04", title: { en: "Write it down in public", fa: "علنی بنویسش" }, text: { en: "A README, a note or a repository forces me to turn vague familiarity into real understanding.", fa: "یک ریدمی، یادداشت یا مخزن مجبورم می‌کند آشنایی مبهم را به فهم واقعی تبدیل کنم." } }
            ]
        }
    };

    /* ---------------------------------------------------------
       Journey page
    --------------------------------------------------------- */
    D.journeyPage = {
        hero: {
            label: { en: "Journey & experience", fa: "مسیر و تجربه" },
            title: { en: "From a single HTML file to products people can use.", fa: "از یک فایل HTML تا محصولاتی که آدم‌ها استفاده می‌کنند." },
            lead: { en: "I started coding in 2022 with no roadmap, just curiosity. This page is the closest thing to a roadmap looking back: the phases, the roles, the lessons and what I am aiming for next.", fa: "در سال ۲۰۲۲ بدون نقشه راه شروع به کدنویسی کردم، فقط با کنجکاوی. این صفحه وقتی به عقب نگاه می‌کنم نزدیک‌ترین چیز به یک نقشه راه است: مرحله‌ها، نقش‌ها، درس‌ها و هدف بعدی." }
        },
        timeline: [
            {
                period: { en: "2022", fa: "۲۰۲۲" },
                kicker: { en: "Chapter 01 · The spark", fa: "فصل ۰۱ · جرقه" },
                title: { en: "Write, refresh, see.", fa: "بنویس، رفرش کن، ببین." },
                text: { en: "It started with a simple question: how are websites made? I opened an editor, wrote HTML and CSS, refreshed the browser and discovered that I could make a rectangle appear — then make it move. Coding became the thing I did when I had free time.", fa: "با یک سؤال ساده شروع شد: وب‌سایت‌ها چطور ساخته می‌شوند؟ یک ادیتور باز کردم، HTML و CSS نوشتم، مرورگر را رفرش کردم و کشف کردم که می‌توانم یک مستطیل بسازم — و بعد حرکتش بدهم. کدنویسی تبدیل شد به کاری که در وقت‌های آزادم انجام می‌دادم." },
                tags: ["HTML5", "CSS3", "JavaScript"]
            },
            {
                period: { en: "Foundations", fa: "پایه‌ها" },
                kicker: { en: "Chapter 02 · Learning the craft", fa: "فصل ۰۲ · یادگیری حرفه" },
                title: { en: "From «it looks okay» to «how does it work?»", fa: "از «خب، قیافه‌اش اوکی است» تا «چطور کار می‌کند؟»" },
                text: { en: "I went deeper into JavaScript, responsive design and Bootstrap, then crossed to the server with PHP and MySQL. Python and C# followed as a way to strengthen general programming. The 36-day C# curriculum I later published captures this phase well: theory, examples, exercises and a lot of debugging.", fa: "در JavaScript، طراحی ریسپانسیو و Bootstrap عمیق‌تر شدم و بعد با PHP و MySQL به سمت سرور رفتم. Python و C# هم به‌عنوان راهی برای قوی‌تر کردن برنامه‌نویسی عمومی اضافه شدند. دوره ۳۶ روزه C# که بعدها منتشر کردم این مرحله را خوب نشان می‌دهد: تئوری، مثال، تمرین و کلی دیباگ." },
                tags: ["JavaScript", "Bootstrap", "PHP", "MySQL", "Python", "C#"]
            },
            {
                period: { en: "2026 · August", fa: "۲۰۲۶ · اوت" },
                kicker: { en: "Chapter 03 · Going public", fa: "فصل ۰۳ · علنی شدن" },
                title: { en: "GitHub became my public notebook.", fa: "گیت‌هاب دفترچه عمومی من شد." },
                text: { en: "I created my GitHub account and started treating repositories as part of the learning process. Instead of hiding unfinished experiments, I documented them: an animated terminal README, a contribution snake, a 36-day C# course and smaller UI studies. The profile grew into a portfolio of its own.", fa: "حساب گیت‌هابی‌ام را ساختم و شروع کردم به دیدن مخزن‌ها به‌عنوان بخشی از فرایند یادگیری. به‌جای پنهان کردن آزمایش‌های ناتمام، مستندشان کردم: یک ریدمی ترمینالی متحرک، مار نمودار مشارکت، دوره ۳۶ روزه C# و مطالعات کوچک‌تر رابط کاربری. پروفایل خودش تبدیل به یک نمونه‌کار شد." },
                tags: ["Git", "GitHub Actions", "SVG", "Markdown"]
            },
            {
                period: { en: "2026", fa: "۲۰۲۶" },
                kicker: { en: "Chapter 04 · From pages to products", fa: "فصل ۰۴ · از صفحه به محصول" },
                title: { en: "Real features, real constraints, real bugs.", fa: "قابلیت‌های واقعی، محدودیت‌های واقعی، باگ‌های واقعی." },
                text: { en: "The projects got bigger and more opinionated. TicketShop mapped 131 Iranian cities and simulated a complete booking flow. Form Pilot tackled national-ID validation and a Canvas CAPTCHA. Naroon Cafe shipped five themes and an admin panel. Cyber Guess and NovaDash brought Laravel 12, Vue 3 and MySQL together. Proton Exam explored a typed, framework-free product architecture.", fa: "پروژه‌ها بزرگ‌تر و جدی‌تر شدند. تیکت‌شاپ ۱۳۱ شهر ایران را روی نقشه آورد و یک جریان کامل رزرو را شبیه‌سازی کرد. فرم پایلوت به اعتبارسنجی کد ملی و کپچای Canvas پرداخت. کافه نارون پنج پوسته و پنل ادمین داشت. سایبر گس و نوا دش لاراول ۱۲، Vue 3 و MySQL را کنار هم آوردند. پروتون آزمون معماری یک محصول تایپ‌شده و بدون فریمورک را بررسی کرد." },
                tags: ["Laravel 12", "Vue 3", "TypeScript", "Vite", "UX"]
            },
            {
                period: { en: "2026", fa: "۲۰۲۶" },
                kicker: { en: "Chapter 05 · ARTAX DEV", fa: "فصل ۰۵ · ARTAX DEV" },
                title: { en: "Building a tiny studio, one honest deliverable at a time.", fa: "ساختن یک استودیوی کوچک، با هر تحویل صادقانه." },
                text: { en: "I founded ARTAX DEV with a teammate whose focus is AI and engineering applications. We built the studio’s public portfolio with live GitHub feeds, five themes, pricing packages, a PHP backend, a Ruby alternative and a Zarinpal-powered demo checkout. Running it taught me that communication and clarity matter as much as code.", fa: "ARTAX DEV را با هم‌تیمی‌ای بنیان گذاشتم که تمرکزش روی هوش مصنوعی و کاربردهای مهندسی است. پورتفولیوی عمومی استودیو را با فید زنده گیت‌هاب، پنج پوسته، بسته‌های قیمتی، بک‌اند PHP، جایگزین Ruby و پرداخت نمایشی زرین‌پال ساختیم. اداره آن به من یاد داد که ارتباط و شفافیت به‌اندازه کد مهم‌اند." },
                tags: ["ARTAX DEV", "PHP", "Ruby / Sinatra", "Product"]
            },
            {
                period: { en: "Today", fa: "امروز" },
                kicker: { en: "Chapter 06 · Building + learning", fa: "فصل ۰۶ · ساختن + یادگیری" },
                title: { en: "A student, a developer, a work in progress.", fa: "یک دانشجو، یک توسعه‌دهنده، یک پروژه در حال تکمیل." },
                text: { en: "I am studying Computer Engineering at the University of Guilan while building projects that solve small, real problems. My current focus is improving JavaScript and modern frontend workflows, practising PHP, Laravel, SQL and database-driven apps, exploring Python and Django, and getting comfortable with Linux and developer tools.", fa: "در دانشگاه گیلان مهندسی کامپیوتر می‌خوانم و هم‌زمان پروژه‌هایی می‌سازم که مسائل کوچک و واقعی را حل می‌کنند. تمرکز فعلی‌ام تقویت JavaScript و جریان‌های مدرن فرانت‌اند، تمرین PHP، Laravel، SQL و اپ‌های دیتابیس‌محور، کاوش Python و Django و راحت شدن با لینوکس و ابزارهای توسعه است." },
                tags: ["React", "Django", "Docker", "Linux", "AI"]
            }
        ],
        next: {
            label: { en: "What’s next", fa: "قدم بعدی" },
            title: { en: "The roadmap from here.", fa: "نقشه راه از اینجا به بعد." },
            items: [
                { icon: "server", title: { en: "Stronger backend fundamentals", fa: "پایه‌های قوی‌تر بک‌اند" }, text: { en: "Go deeper with Laravel architecture, authentication, testing, queues and clean API design.", fa: "عمیق‌تر در معماری Laravel، احراز هویت، تست، صف‌ها و طراحی تمیز API." } },
                { icon: "globe", title: { en: "A remote junior role", fa: "یک موقعیت دورکاری" }, text: { en: "Join a team where I can contribute to a real product, learn from code review and grow as an engineer.", fa: "پیوستن به تیمی که بتوانم به محصولی واقعی کمک کنم، از بازبینی کد یاد بگیرم و به‌عنوان مهندس رشد کنم." } },
                { icon: "git", title: { en: "Open-source contributions", fa: "مشارکت متن‌باز" }, text: { en: "Contribute to web tools and educational repositories, not only publish my own projects.", fa: "مشارکت در ابزارهای وب و مخازن آموزشی، نه فقط انتشار پروژه‌های خودم." } },
                { icon: "sparkles", title: { en: "Useful AI features", fa: "قابلیت‌های کاربردی هوش مصنوعی" }, text: { en: "Blend solid web engineering with practical AI and automation — thoughtfully, with real user value.", fa: "ترکیب مهندسی محکم وب با هوش مصنوعی و خودکارسازی کاربردی — با فکر و ارزش واقعی برای کاربر." } }
            ]
        },
        roles: {
            label: { en: "Roles & responsibilities", fa: "نقش‌ها و مسئولیت‌ها" },
            title: { en: "What I actually do.", fa: "واقعاً چه کار می‌کنم." },
            items: [
                { tag: { en: "Current", fa: "فعلی" }, role: { en: "Founder & Software Developer", fa: "بنیان‌گذار و توسعه‌دهنده نرم‌افزار" }, org: { en: "ARTAX DEV · Remote / Rasht", fa: "ARTAX DEV · دورکاری / رشت" }, text: { en: "Leading web projects end to end: understanding the requirement, shaping the UX, building frontend and backend, wiring forms and checkout flows, documenting and deploying.", fa: "هدایت پروژه‌های وب از ابتدا تا انتها: فهم نیاز، شکل‌دادن به تجربه کاربری، ساخت فرانت‌اند و بک‌اند، اتصال فرم‌ها و جریان‌های پرداخت، مستندسازی و انتشار." } },
                { tag: { en: "Ongoing", fa: "مستمر" }, role: { en: "Freelance Web Developer", fa: "توسعه‌دهنده وب فریلنسر" }, org: { en: "Independent · Remote", fa: "مستقل · دورکاری" }, text: { en: "Building focused websites and web apps for small businesses, creators and fellow students: landing pages, storefronts, booking flows, dashboards and Laravel APIs.", fa: "ساخت وب‌سایت‌ها و وب‌اپ‌های متمرکز برای کسب‌وکارهای کوچک، سازندگان و هم‌دانشگاهی‌ها: لندینگ، فروشگاه، جریان رزرو، داشبورد و APIهای Laravel." } },
                { tag: { en: "2022 → now", fa: "۲۰۲۲ → امروز" }, role: { en: "Computer Engineering Student", fa: "دانشجوی مهندسی کامپیوتر" }, org: { en: "University of Guilan · Rasht", fa: "دانشگاه گیلان · رشت" }, text: { en: "Balancing university coursework with real projects, self-study and open-source work — and connecting what I learn in class to what I build in the editor.", fa: "ایجاد تعادل بین درس‌های دانشگاه با پروژه‌های واقعی، خودآموزی و کار متن‌باز — و وصل کردن آنچه در کلاس یاد می‌گیرم به آنچه در ادیتور می‌سازم." } }
            ]
        }
    };

    D.journeyPreview = [
        { period: { en: "2022", fa: "۲۰۲۲" }, title: { en: "The first refresh", fa: "اولین رفرش" }, text: { en: "Wrote my first HTML and CSS, refreshed the browser and got hooked on making things appear on screen.", fa: "اولین HTML و CSS را نوشتم، مرورگر را رفرش کردم و ساختن چیزها روی صفحه گرفتارم کرد." } },
        { period: { en: "Foundations", fa: "پایه‌ها" }, title: { en: "From frontend to full-stack", fa: "از فرانت‌اند تا فول‌استک" }, text: { en: "JavaScript, Bootstrap, PHP, MySQL, Python and C# — learning by building small, honest projects.", fa: "JavaScript، Bootstrap، PHP، MySQL، Python و C# — یادگیری با ساختن پروژه‌های کوچک و واقعی." } },
        { period: { en: "2026", fa: "۲۰۲۶" }, title: { en: "Products, studio, open source", fa: "محصول، استودیو، متن‌باز" }, text: { en: "Laravel + Vue products, a small studio called ARTAX DEV, 18 public repositories and this new portfolio.", fa: "محصولات Laravel + Vue، استودیوی کوچک ARTAX DEV، ۱۸ مخزن عمومی و این پورتفولیوی جدید." } }
    ];

    /* ---------------------------------------------------------
       Notes / articles
    --------------------------------------------------------- */
    D.articles = [
        {
            slug: "small-studio-lessons",
            date: "2026-12-19",
            reading: 5,
            tag: { en: "Studio & career", fa: "استودیو و مسیر شغلی" },
            accent: "#fb923c",
            title: { en: "What running a tiny studio taught me about software", fa: "استودیوی کوچک چه چیزهایی درباره نرم‌افزار به من یاد داد" },
            excerpt: { en: "ARTAX DEV is only two people, but it has already taught me lessons that no tutorial covers: scoping, pricing, demo modes and the courage to say «not connected yet».", fa: "ARTAX DEV فقط دو نفر است، اما تا همین حالا درس‌هایی به من داده که هیچ آموزشی پوشش نمی‌دهد: تعیین محدوده، قیمت‌گذاری، حالت نمایشی و جسارت گفتن «هنوز وصل نیست»." },
            body: [
                { en: "When my teammate and I started ARTAX DEV, we had a simple goal: build useful web products and learn how a real studio works. Two people is not a company — it is a conversation that has to end in working software. That constraint turned out to be a wonderful teacher.", fa: "وقتی من و هم‌تیمی‌ام ARTAX DEV را شروع کردیم، یک هدف ساده داشتیم: محصولات وب کاربردی بسازیم و یاد بگیریم یک استودیوی واقعی چطور کار می‌کند. دو نفر یک شرکت نیست — یک گفت‌وگوست که باید به نرم‌افزار کارکننده ختم شود. همین محدودیت معلم فوق‌العاده‌ای از آب درآمد." },
                { en: "The first lesson was about scope. In a personal project you can always add one more feature. For a client — even an imaginary one — every feature has a cost in time, testing and maintenance. Writing the ARTAX pricing page forced us to define what a «single-page site» or an «AI bot package» actually includes. Once the scope was written down, estimating stopped being guesswork and became a checklist.", fa: "اولین درس درباره محدوده کار بود. در پروژه شخصی همیشه می‌توانی یک قابلیت دیگر اضافه کنی. برای یک مشتری — حتی مشتری خیالی — هر قابلیت هزینه‌ای در زمان، تست و نگهداری دارد. نوشتن صفحه نرخ‌نامه ARTAX ما را مجبور کرد مشخص کنیم «سایت تک‌صفحه‌ای» یا «بسته بات هوش مصنوعی» واقعاً شامل چه چیزهایی است. وقتی محدوده نوشته شد، تخمین زدن از حدس و گمان به یک چک‌لیست تبدیل شد." },
                { en: "The second lesson was honesty about demo modes. Our studio site is hosted on GitHub Pages, where PHP does not run. Instead of hiding that, we made the fallback explicit: orders receive a demo code like ARX-DEMO-…, payment is clearly disabled and the README explains exactly how to switch to a PHP host and connect Zarinpal. Users forgive limitations; they do not forgive being misled.", fa: "درس دوم، صداقت درباره حالت‌های نمایشی بود. سایت استودیو روی گیت‌هاب پیجز میزبانی می‌شود که PHP در آن اجرا نمی‌شود. به‌جای پنهان کردن این موضوع، جایگزین را شفاف کردیم: سفارش‌ها کد نمایشی مثل ARX-DEMO-… می‌گیرند، پرداخت واضحاً غیرفعال است و ریدمی دقیقاً توضیح می‌دهد چطور به هاست PHP سوییچ و زرین‌پال را وصل کنیم. کاربران محدودیت را می‌بخشند؛ اما گمراه شدن را نه." },
                { en: "The third lesson was communication. Writing a README for a Ruby alternative backend, a payment callback flow and a pricing page made me realise that documentation is not the boring part after the code. It is the product. If I cannot explain how to run a project in five steps, I probably do not understand its setup well enough myself.", fa: "درس سوم ارتباط بود. نوشتن ریدمی برای بک‌اند جایگزین Ruby، جریان کال‌بک پرداخت و صفحه نرخ‌نامه باعث شد بفهمم مستندسازی بخش خسته‌کننده بعد از کد نیست؛ خودِ محصول است. اگر نتوانم در پنج قدم توضیح دهم یک پروژه چطور اجرا می‌شود، احتمالاً خودم هم راه‌اندازی‌اش را به‌قدر کافی نمی‌فهمم." },
                { en: "Finally, running a studio as a student taught me to be comfortable with being small. We do not need to look like a fifty-person agency. We need to ship carefully, answer messages promptly, admit what we do not know and make the next project a little better than the last. That is a surprisingly solid business plan.", fa: "در نهایت، اداره یک استودیو در دوران دانشجویی یادم داد با کوچک بودن راحت باشم. لازم نیست شبیه آژانس پنجاه‌نفره به نظر برسیم. باید با دقت تحویل بدهیم، سریع جواب پیام‌ها را بدهیم، بپذیریم چیزی را نمی‌دانیم و پروژه بعدی را کمی بهتر از قبلی بسازیم. این برنامه کسب‌وکار به‌طرز غافلگیرکننده‌ای محکم است." }
            ],
            takeaways: [
                { en: "Write the scope down before you estimate anything.", fa: "قبل از تخمین زدن، محدوده را بنویس." },
                { en: "A clearly explained demo mode builds more trust than a fake «success» message.", fa: "حالت نمایشی که شفاف توضیح داده شود بیشتر از پیام موفقیت جعلی اعتماد می‌سازد." },
                { en: "If you cannot document how to run it, you do not understand it yet.", fa: "اگر نمی‌توانی مستند کنی چطور اجرا می‌شود، هنوز درست نمی‌فهمی‌اش." }
            ]
        },
        {
            slug: "from-first-line-to-full-stack",
            date: "2026-12-16",
            reading: 6,
            tag: { en: "Journey & web", fa: "مسیر و وب" },
            accent: "#8b5cf6",
            title: { en: "From first refresh to full-stack: my web journey since 2022", fa: "از اولین رفرش تا فول‌استک: مسیر وب من از ۲۰۲۲" },
            excerpt: { en: "A honest look at how I learned web development: the order I explored things, the detours that helped and the mindset that kept me going.", fa: "نگاهی صادقانه به اینکه چطور توسعه وب یاد گرفتم: ترتیب کاوش موضوعات، میان‌برها و انحراف‌هایی که کمک کردند و طرز فکری که باعث ادامه دادن شد." },
            body: [
                { en: "I did not start with a curriculum. In 2022, I started with a webpage and a stubborn need to know why it looked the way it did. My first weeks were pure HTML and CSS: boxes, margins, colours, a button that did nothing. It sounds trivial, but learning to enjoy that stage is a superpower. Everything later is built on being comfortable with small visible progress.", fa: "من با برنامه درسی شروع نکردم. در سال ۲۰۲۲ با یک صفحه وب شروع کردم و یک نیاز سرسختانه به اینکه بدانم چرا این‌طور به نظر می‌رسد. هفته‌های اولم صرفاً HTML و CSS بود: جعبه‌ها، حاشیه‌ها، رنگ‌ها، یک دکمه که هیچ کاری نمی‌کرد. ساده به نظر می‌رسد، اما یاد گرفتن لذت بردن از آن مرحله یک ابرقدرت است. همه چیزهای بعدی روی راحت بودن با پیشرفت‌های کوچک و قابل دیدن ساخته می‌شود." },
                { en: "The next layer was JavaScript, and it was humbling. CSS let me describe; JavaScript asked me to think in state and events. Then Bootstrap taught me to ship layouts faster, and component thinking — first in Vue, later in React — changed how I split a page into pieces. The big shift was realising that frameworks are mostly opinions about structure, and that I still needed to understand the DOM, the browser and HTTP underneath them.", fa: "لایه بعدی JavaScript بود و فروتن‌کننده. CSS اجازه می‌داد توصیف کنم؛ JavaScript می‌خواست با وضعیت و رویدادها فکر کنم. بعد Bootstrap یادم داد چیدمان‌ها را سریع‌تر تحویل بدهم و تفکر کامپوننت‌محور — اول در Vue و بعد React — نحوه تقسیم یک صفحه به تکه‌ها را عوض کرد. تغییر بزرگ این بود که بفهمم فریمورک‌ها بیشتر نظرهایی درباره ساختارند و من هنوز باید DOM، مرورگر و HTTP زیرشان را بفهمم." },
                { en: "Going to the backend was the step that made everything click. PHP felt approachable, Laravel felt like a set of good conventions, and SQL taught me to think in relationships instead of arrays. Suddenly features I had only imagined became concrete: a form that saves a user, a login that checks a hashed password, a dashboard that reads paginated data from MySQL. Backend development also made me a better frontend developer, because I started designing interfaces around the data they actually need.", fa: "رفتن به بک‌اند قدمی بود که همه چیز را جفت‌وجور کرد. PHP قابل دسترس حس می‌شد، Laravel مثل مجموعه‌ای از قراردادهای خوب بود و SQL یادم داد به‌جای آرایه‌ها در روابط فکر کنم. ناگهان قابلیت‌هایی که فقط تصورشان می‌کردم واقعی شدند: فرمی که کاربر را ذخیره می‌کند، ورودی که رمز هش‌شده را بررسی می‌کند، داشبوردی که داده صفحه‌بندی‌شده را از MySQL می‌خواند. توسعه بک‌اند مرا فرانت‌اند‌کار بهتری هم کرد، چون شروع کردم رابط‌ها را حول داده‌هایی که واقعاً لازم دارند طراحی کنم." },
                { en: "If I could give one piece of advice to someone starting today, it would be: pick projects that are slightly too big for you, but finish them. TicketShop had an interactive map with 131 cities and local accounts. Form Pilot had a Canvas CAPTCHA and national-ID checksum validation. Each one forced me to read documentation, debug patiently and make decisions I could not copy from a tutorial.", fa: "اگر می‌توانستم یک نصیحت به کسی که امروز شروع می‌کند بکنم، این بود: پروژه‌هایی انتخاب کن که کمی بزرگ‌تر از توانت باشند، اما تمامشان کن. تیکت‌شاپ نقشه تعاملی با ۱۳۱ شهر و حساب‌های محلی داشت. فرم پایلوت کپچای Canvas و اعتبارسنجی رقم کنترل کد ملی داشت. هر کدام مجبورم کردند مستندات بخوانم، صبورانه دیباگ کنم و تصمیم‌هایی بگیرم که از آموزش کپی نمی‌شدند." },
                { en: "Today I care less about collecting technology names and more about understanding tools deeply. I still have a long list of things to learn — React patterns, Django, Docker, stronger backend architecture — and that is the point. The journey from that first refreshed page to a full-stack developer is not finished; it just has better questions now.", fa: "امروز کمتر به جمع کردن اسم تکنولوژی‌ها اهمیت می‌دهم و بیشتر به فهم عمیق ابزارها. هنوز فهرست بلندی از چیزها برای یادگیری دارم — الگوهای React، Django، Docker، معماری قوی‌تر بک‌اند — و نکته همین است. مسیر از آن اولین صفحه رفرش‌شده تا یک توسعه‌دهنده فول‌استک تمام نشده؛ فقط حالا سؤال‌های بهتری دارد." }
            ],
            takeaways: [
                { en: "Stay comfortable with small visible progress.", fa: "با پیشرفت‌های کوچک و قابل دیدن راحت باش." },
                { en: "Learn the platform underneath the framework.", fa: "پلتفرم زیرین فریمورک را یاد بگیر." },
                { en: "Choose projects slightly bigger than you — then finish them.", fa: "پروژه‌هایی کمی بزرگ‌تر از خودت انتخاب کن — و بعد تمامشان کن." }
            ]
        },
        {
            slug: "what-form-pilot-taught-me",
            date: "2026-12-08",
            reading: 5,
            tag: { en: "Frontend & UX", fa: "فرانت‌اند و تجربه کاربری" },
            accent: "#34d399",
            title: { en: "What building Form Pilot taught me about validation and UX", fa: "ساختن فرم پایلوت درباره اعتبارسنجی و تجربه کاربری چه به من آموخت" },
            excerpt: { en: "A registration form is a tiny product. Here is what I learned about error messages, dependent inputs, CAPTCHA cooldowns and respecting the person on the other side.", fa: "فرم ثبت‌نام یک محصول کوچک است. اینجا نوشته‌ام درباره پیام‌های خطا، ورودی‌های وابسته، زمان انتظار کپچا و احترام به آدم آن طرف صفحه." },
            body: [
                { en: "Form Pilot began as a challenge to myself: build a registration form that does not feel like a punishment. You know the type — ten fields, a CAPTCHA you can barely read and an error summary that appears only after you press submit, making you hunt for the one field you missed.", fa: "فرم پایلوت به‌عنوان چالشی برای خودم شروع شد: فرم ثبت‌نامی بساز که مثل مجازات حس نشود. آن فرم‌های آشنا را می‌شناسید — ده فیلد، کپچایی که به‌زور خوانده می‌شود و خلاصه خطایی که فقط بعد از زدن دکمه ارسال ظاهر می‌شود و باید فیلد جامانده را پیدا کنید." },
                { en: "The first decision was to validate as the user types, but not aggressively. Showing an error while someone is halfway through typing an email address is annoying; showing it when they leave the field is helpful. So each input has its own timing, its own message and a clear visual state. The national-ID check was especially fun: it is not enough to check ten digits — the checksum algorithm and repeated-digit codes like 1111111111 must be rejected too.", fa: "اولین تصمیم این بود که هم‌زمان با تایپ اعتبارسنجی کنیم، اما نه تهاجمی. نشان دادن خطا وقتی کسی وسط تایپ ایمیل است آزاردهنده است؛ نشان دادنش وقتی از فیلد خارج می‌شود مفید است. پس هر ورودی زمان‌بندی، پیام و حالت بصری روشن خودش را دارد. بررسی کد ملی مخصوصاً جذاب بود: کافی نیست ده رقم را بشماریم — الگوریتم رقم کنترل و کدهای با ارقام تکراری مثل ۱۱۱۱۱۱۱۱۱۱ هم باید رد شوند." },
                { en: "Dependent inputs are another place where forms usually fall apart. Province and city live in two separate JSON files; a city field stays disabled until its province is chosen, and typing a few letters searches both Persian and English names. Keeping that data outside the JavaScript modules made the code simpler and the datasets easier to update.", fa: "ورودی‌های وابسته جای دیگری است که فرم‌ها معمولاً در آن خراب می‌شوند. استان و شهر در دو فایل JSON جدا زندگی می‌کنند؛ فیلد شهر تا انتخاب استان غیرفعال می‌ماند و با تایپ چند حرف، نام‌های فارسی و انگلیسی هر دو جستجو می‌شوند. نگه داشتن این داده بیرون از ماژول‌های جاوااسکریپت کد را ساده‌تر و به‌روزرسانی داده‌ها را راحت‌تر کرد." },
                { en: "The CAPTCHA was the most revealing piece. Drawing five characters on a canvas with noise lines is not hard; designing the experience around it is. Users need a visible refresh button, feedback when it is on cooldown and an error state that does not wipe the rest of their work. Those small kindnesses are what separate a form that people tolerate from one they trust.", fa: "کپچا افشاگرترین بخش بود. کشیدن پنج کاراکتر روی کنوس با خطوط نویز سخت نیست؛ طراحی تجربه اطرافش سخت است. کاربر به دکمه تازه‌سازی قابل دیدن، بازخورد هنگام زمان انتظار و حالت خطایی نیاز دارد که بقیه کارش را پاک نکند. همین مهربانی‌های کوچک تفاوت فرمی است که مردم تحملش می‌کنند با فرمی که به آن اعتماد می‌کنند." },
                { en: "Finally, I added a PHP/MySQL backend structure with PDO prepared statements — and reminded myself that client-side validation is for UX, never for security. The browser helps people fill a form correctly; the server is what decides whether the data is allowed in. Form Pilot now feels like a small reference for every form I build next.", fa: "در نهایت یک ساختار بک‌اند PHP/MySQL با PDO و prepared statements اضافه کردم — و به خودم یادآوری کردم اعتبارسنجی سمت کاربر برای تجربه کاربری است، هرگز برای امنیت. مرورگر به مردم کمک می‌کند فرم را درست پر کنند؛ این سرور است که تصمیم می‌گیرد داده اجازه ورود دارد یا نه. فرم پایلوت حالا برای من مرجع کوچکی برای هر فرم بعدی است." }
            ],
            takeaways: [
                { en: "Validate on blur, not on every keystroke.", fa: "هنگام خروج از فیلد اعتبارسنجی کن، نه با هر کلید." },
                { en: "Disable dependent fields instead of letting users fill them wrongly.", fa: "فیلدهای وابسته را غیرفعال کن تا کاربر اشتباه پرشان نکند." },
                { en: "Client-side validation is UX; server-side validation is security.", fa: "اعتبارسنجی سمت کاربر تجربه کاربری است؛ اعتبارسنجی سمت سرور امنیت." }
            ]
        },
        {
            slug: "debugging-is-a-habit",
            date: "2026-12-01",
            reading: 4,
            tag: { en: "Craft", fa: "حرفه" },
            accent: "#f472b6",
            title: { en: "Debugging is a habit, not a talent", fa: "دیباگ کردن یک عادت است، نه استعداد" },
            excerpt: { en: "The most useful skill I have developed is not writing code quickly — it is staying calm when it breaks and having a repeatable way to find out why.", fa: "مفیدترین مهارتی که پرورش داده‌ام سریع کد نوشتن نیست — آرام ماندن وقتی خراب می‌شود و داشتن روشی تکرارپذیر برای فهمیدن دلیلش است." },
            body: [
                { en: "For a long time I thought good developers just «saw» bugs. They looked at a screen and magically knew which line was wrong. Then I watched experienced people debug and realised the secret was almost embarrassingly simple: they had a routine, and they did not panic.", fa: "مدت زیادی فکر می‌کردم توسعه‌دهنده‌های خوب فقط باگ‌ها را «می‌بینند». به صفحه نگاه می‌کنند و جادویی می‌فهمند کدام خط اشتباه است. بعد دیباگ کردن آدم‌های باتجربه را تماشا کردم و فهمیدم راز تقریباً به‌طور خجالت‌آوری ساده است: آن‌ها یک روتین دارند و هول نمی‌کنند." },
                { en: "My routine starts with reproducing the bug reliably. If I cannot make it happen twice, I am not fixing it — I am guessing. Next I shrink the problem: comment things out, log the actual values instead of the values I expect, check the network tab, read the error message properly. Half of debugging is just slowing down enough to notice what the code is really saying.", fa: "روتین من با بازتولید مطمئن باگ شروع می‌شود. اگر نتوانم دو بار تکرارش کنم، در حال تعمیرش نیستم — در حال حدس زدنم. بعد مسئله را کوچک می‌کنم: بخش‌ها را کامنت می‌کنم، مقادیر واقعی را لاگ می‌گیرم نه مقادیری که انتظار دارم، تب شبکه را چک می‌کنم، پیام خطا را درست می‌خوانم. نصف دیباگ کردن فقط این است که به‌قدر کافی آرام شوی تا ببینی کد واقعاً چه می‌گوید." },
                { en: "I also learned to write down what I have already tried. It stops me from going in circles and, when I ask for help, it turns «it doesn't work» into a precise question that respects the other person's time. Some of my best notes in the C# repository started as debugging logs that I cleaned up and kept for future me.", fa: "همچنین یاد گرفتم بنویسم چه چیزهایی را قبلاً امتحان کرده‌ام. جلوی دور زدن‌های بی‌پایان را می‌گیرد و وقتی از کسی کمک می‌خواهم، «کار نمی‌کند» را به سؤال دقیقی تبدیل می‌کند که وقت طرف مقابل را محترم می‌شمارد. بعضی از بهترین یادداشت‌هایم در مخزن C# از همان لاگ‌های دیباگ شروع شدند که تمیزشان کردم و برای خود آینده‌ام نگه داشتم." },
                { en: "The last part is the most important: after fixing the bug, ask what would have caught it earlier. Sometimes the answer is a test, sometimes a validation rule, sometimes a clearer name. A bug you have truly understood should leave behind a small change that makes the next one less likely. That is how debugging slowly turns into better design.", fa: "آخرین بخش مهم‌ترین است: بعد از رفع باگ بپرس چه چیزی می‌توانست زودتر جلویش را بگیرد. گاهی جواب یک تست است، گاهی یک قانون اعتبارسنجی و گاهی یک نام واضح‌تر. باگی که واقعاً فهمیده‌ای باید تغییری کوچک به جا بگذارد که باگ بعدی را کمتر محتمل کند. این‌طور است که دیباگ کردن آرام‌آرام به طراحی بهتر تبدیل می‌شود." }
            ],
            takeaways: [
                { en: "Reproduce first. If you cannot repeat it, you are guessing.", fa: "اول بازتولید کن. اگر نمی‌توانی تکرارش کنی، در حال حدس زدنی." },
                { en: "Log actual values, not expected ones.", fa: "مقادیر واقعی را لاگ بگیر، نه مقادیر مورد انتظار." },
                { en: "Every understood bug should make the next one less likely.", fa: "هر باگ فهمیده‌شده باید احتمال باگ بعدی را کمتر کند." }
            ]
        },
        {
            slug: "thinking-in-components",
            date: "2026-11-29",
            reading: 5,
            tag: { en: "Frontend", fa: "فرانت‌اند" },
            accent: "#42b883",
            title: { en: "Thinking in components: notes from Vue 3 and React", fa: "تفکر کامپوننت‌محور: یادداشت‌هایی از Vue 3 و React" },
            excerpt: { en: "What building a planner in Vue, a dashboard in Vue and a Laravel API taught me about props, state, boundaries and the joy of small reusable pieces.", fa: "ساختن یک پلنر با Vue، یک داشبورد با Vue و یک API لاراولی چه چیزی درباره props، وضعیت، مرزها و لذت تکه‌های کوچک قابل استفاده مجدد به من یاد داد." },
            body: [
                { en: "The first time I used a frontend framework, I treated components like functions that return HTML. It worked, but everything still lived in one giant parent. The real shift happened when I started asking a different question: what does this piece own?", fa: "اولین بار که از یک فریمورک فرانت‌اند استفاده کردم، با کامپوننت‌ها مثل توابعی رفتار کردم که HTML برمی‌گردانند. کار می‌کرد، اما همه‌چیز هنوز در یک والد غول‌پیکر زندگی می‌کرد. تغییر واقعی وقتی رخ داد که شروع کردم سؤال دیگری بپرسم: این تکه مالک چه چیزی است؟" },
                { en: "In Planner Vue.js that meant a task item owns its own completed look, a form owns the draft input and the parent owns the list. In NovaDash, it meant widgets receive exactly the data they display and emit events instead of reaching into global state. Good component boundaries are mostly about ownership: if two components both change the same piece of state in different ways, the boundary is probably in the wrong place.", fa: "در پلنر Vue.js این یعنی یک آیتم کار مالک ظاهر انجام‌شده خودش است، فرم مالک ورودی پیش‌نویس است و والد مالک لیست. در نوا دش یعنی ویجت‌ها دقیقاً همان داده‌ای را می‌گیرند که نمایش می‌دهند و رویداد می‌فرستند به‌جای دست بردن در وضعیت جهانی. مرزهای خوب کامپوننت بیشتر درباره مالکیت‌اند: اگر دو کامپوننت وضعیت یکسانی را به دو شکل متفاوت تغییر می‌دهند، احتمالاً مرز جای اشتباهی است." },
                { en: "Vue and React feel different in the details — template directives versus JSX, reactivity versus explicit state updates — but the mental model overlaps more than beginners expect. Both reward small components with clear props, both punish deeply nested state mutations and both become pleasant when data flows in one direction. Learning the second one after the first was much easier because I was really learning patterns, not syntax.", fa: "Vue و React در جزئیات متفاوت حس می‌شوند — دایرکتیوهای قالب در برابر JSX، واکنش‌گری در برابر به‌روزرسانی‌های صریح وضعیت — اما مدل ذهنی‌شان بیشتر از آنچه تازه‌کارها فکر می‌کنند هم‌پوشانی دارد. هر دو کامپوننت‌های کوچک با props روشن را پاداش می‌دهند، هر دو تغییر وضعیت‌های عمیقاً تودرتو را تنبیه می‌کنند و هر دو وقتی داده یک‌طرفه جریان دارد دلپذیر می‌شوند. یادگیری دومی بعد از اولی خیلی راحت‌تر بود چون در واقع الگوها را یاد می‌گرفتم، نه نحو را." },
                { en: "The backend matters here too. Designing the Laravel API for NovaDash made me realise that a clean JSON shape is a gift to the frontend: consistent field names, predictable pagination and errors that carry useful messages. Components are easier to keep small when the data they receive is already well-shaped.", fa: "بک‌اند هم اینجا مهم است. طراحی API لاراولی نوا دش باعث شد بفهمم یک ساختار JSON تمیز هدیه‌ای به فرانت‌اند است: نام فیلدهای یکدست، صفحه‌بندی قابل پیش‌بینی و خطاهایی که پیام مفید دارند. وقتی داده‌ای که کامپوننت دریافت می‌کند از قبل خوش‌فرم است، کوچک نگه داشتن کامپوننت‌ها راحت‌تر می‌شود." },
                { en: "I am still learning React more deeply, and I expect my opinions to change. But the core lesson from both frameworks is stable: components are not about filing code into folders. They are about making change safe — so that adding a new feature feels like adding a tile, not rebuilding the wall.", fa: "هنوز React را عمیق‌تر یاد می‌گیرم و انتظار دارم نظرم تغییر کند. اما درس اصلی هر دو فریمورک ثابت است: کامپوننت‌ها درباره دسته‌بندی کد در پوشه‌ها نیستند. درباره امن کردن تغییرند — تا اضافه کردن قابلیت جدید مثل اضافه کردن یک کاشی باشد، نه ساختن دوباره دیوار." }
            ],
            takeaways: [
                { en: "Ask «what does this component own?» before splitting it.", fa: "قبل از تقسیم کامپوننت بپرس «این کامپوننت مالک چه چیزی است؟»" },
                { en: "One-way data flow keeps components small and predictable.", fa: "جریان یک‌طرفه داده کامپوننت‌ها را کوچک و قابل پیش‌بینی نگه می‌دارد." },
                { en: "Well-shaped API data makes frontend architecture simpler.", fa: "داده خوش‌فرم API معماری فرانت‌اند را ساده‌تر می‌کند." }
            ]
        },
        {
            slug: "why-backend-fundamentals-matter",
            date: "2026-11-19",
            reading: 6,
            tag: { en: "Backend", fa: "بک‌اند" },
            accent: "#38bdf8",
            title: { en: "Why I am learning Laravel, SQL and backend fundamentals", fa: "چرا Laravel، SQL و مبانی بک‌اند را یاد می‌گیرم" },
            excerpt: { en: "Frontend gave me a voice; backend gave me a memory. Notes on moving from static pages to APIs, databases and server-side thinking.", fa: "فرانت‌اند به من صدا داد؛ بک‌اند حافظه داد. یادداشت‌هایی درباره رفتن از صفحه‌های استاتیک به APIها، دیتابیس‌ها و تفکر سمت سرور." },
            body: [
                { en: "There is a comfortable stage in frontend development where everything lives in the browser. Arrays hold the data, localStorage remembers it and every feature feels instant. I still love that stage, but it has a ceiling: the moment two people need to see the same data, or a password needs to be checked, or an order must survive a refresh, the browser is no longer enough.", fa: "یک مرحله راحت در توسعه فرانت‌اند وجود دارد که همه‌چیز در مرورگر زندگی می‌کند. آرایه‌ها داده را نگه می‌دارند، localStorage به یاد می‌سپارد و هر قابلیت فوری حس می‌شود. هنوز آن مرحله را دوست دارم، اما سقفی دارد: لحظه‌ای که دو نفر باید داده یکسانی را ببینند، یا رمزی باید بررسی شود، یا سفارشی باید بعد از رفرش بماند، مرورگر دیگر کافی نیست." },
                { en: "Laravel was my way over that ceiling. It gave me a vocabulary for the server: routes that map requests to actions, controllers that coordinate, models that represent tables, migrations that version the database and validation that never trusts the client. I liked that it nudged me toward conventions without hiding what was happening — when something broke, I could follow the request from route to controller to query and back.", fa: "Laravel راه من از روی آن سقف بود. واژگانی برای سرور به من داد: مسیرهایی که درخواست را به عمل نگاشت می‌کنند، کنترلرهایی که هماهنگ می‌کنند، مدل‌هایی که جدول‌ها را نمایندگی می‌کنند، مایگریشن‌هایی که دیتابیس را نسخه‌بندی می‌کنند و اعتبارسنجی‌ای که هرگز به کلاینت اعتماد نمی‌کند. دوست داشتم که مرا به سمت قراردادها سوق می‌داد بدون پنهان کردن آنچه اتفاق می‌افتاد — وقتی چیزی خراب می‌شد، می‌توانستم درخواست را از مسیر تا کنترلر تا کوئری و برگشت دنبال کنم." },
                { en: "SQL taught me a different kind of thinking. At first I treated MySQL as a place to dump arrays. Then I started designing tables before writing screens: what is an entity, what belongs to it, how do two things relate, which query will this page need? The moment I wrote my first proper JOIN for a dashboard, relationships stopped being an abstract idea and became something I could feel in the shape of a response.", fa: "SQL نوع متفاوتی از تفکر را یادم داد. اول با MySQL مثل جایی رفتار کردم که آرایه‌ها را در آن می‌ریزم. بعد شروع کردم قبل از نوشتن صفحه‌ها جدول‌ها را طراحی کنم: موجودیت چیست، چه چیزی به آن تعلق دارد، دو چیز چطور به هم مربوط‌اند، این صفحه به چه کوئری‌ای نیاز دارد؟ لحظه‌ای که اولین JOIN درست‌وحسابی‌ام را برای یک داشبورد نوشتم، روابط از یک ایده انتزاعی به چیزی تبدیل شدند که در شکل پاسخ حسش می‌کردم." },
                { en: "NovaDash and Cyber Guess are where this clicked together: a Vue frontend consuming a Laravel API, MySQL storing the state, AJAX/Axios moving data asynchronously and validation protecting the boundary. Even simple things like pagination or «loading / empty / error» states become design decisions when data comes from the network instead of an array.", fa: "نوا دش و سایبر گس جایی هستند که این‌ها کنار هم جا افتادند: فرانت‌اند Vue مصرف‌کننده API لاراولی، MySQL ذخیره‌کننده وضعیت، AJAX/Axios جابه‌جاکننده ناهمگام داده و اعتبارسنجی محافظ مرز. حتی چیزهای ساده‌ای مثل صفحه‌بندی یا حالت‌های «بارگذاری / خالی / خطا» وقتی داده از شبکه می‌آید نه از آرایه، به تصمیم طراحی تبدیل می‌شوند." },
                { en: "My next steps are predictable and exciting: deeper authentication and authorization, automated tests for APIs, better query design and exploring Django to see how another ecosystem solves the same problems. I do not want to be a frontend developer who is scared of the server. I want to be comfortable on both sides of the request.", fa: "قدم‌های بعدی‌ام قابل پیش‌بینی و هیجان‌انگیزند: احراز هویت و مجوزدهی عمیق‌تر، تست‌های خودکار برای APIها، طراحی بهتر کوئری و کاوش Django برای دیدن اینکه اکوسیستم دیگری همین مسائل را چطور حل می‌کند. نمی‌خواهم توسعه‌دهنده فرانت‌اندی باشم که از سرور می‌ترسد. می‌خواهم در هر دو طرف درخواست راحت باشم." }
            ],
            takeaways: [
                { en: "Design the data before you design the screen.", fa: "قبل از طراحی صفحه، داده را طراحی کن." },
                { en: "Never trust the client; validate again on the server.", fa: "هرگز به کلاینت اعتماد نکن؛ در سرور دوباره اعتبارسنجی کن." },
                { en: "Learn one backend ecosystem deeply, then compare with another.", fa: "یک اکوسیستم بک‌اند را عمیق یاد بگیر، بعد با دیگری مقایسه کن." }
            ]
        },
        {
            slug: "36-days-of-csharp",
            date: "2026-11-10",
            reading: 5,
            tag: { en: "Learning", fa: "یادگیری" },
            accent: "#a78bfa",
            title: { en: "Five lessons from 36 days of learning C# in public", fa: "پنج درس از ۳۶ روز یادگیری علنی C#" },
            excerpt: { en: "What a self-written curriculum of theory, eight examples, exercises and a console project per day taught me about consistency and understanding.", fa: "برنامه درسی خودنوشته‌ای با تئوری، هشت مثال، تمرین و یک پروژه کنسولی در هر روز، درباره استمرار و فهم چه چیزی به من آموخت." },
            body: [
                { en: "The CSharp-Learning repository started because I wanted to learn C# properly, not just watch a series of videos and nod along. I designed a 36-day path: Day 01 introduction to C# and .NET, then variables, operators, strings, conditionals, loops, arrays, methods, classes, inheritance, interfaces, collections, generics, LINQ, async/await, JSON and finally two projects. Six weeks later, the repository was a strange, detailed diary of my own understanding.", fa: "مخزن CSharp-Learning از اینجا شروع شد که می‌خواستم C# را درست یاد بگیرم، نه فقط یک سری ویدیو ببینم و سرم را تکان بدهم. یک مسیر ۳۶ روزه طراحی کردم: روز ۰۱ معرفی C# و .NET، بعد متغیرها، عملگرها، رشته‌ها، شرط‌ها، حلقه‌ها، آرایه‌ها، متدها، کلاس‌ها، ارث‌بری، اینترفیس‌ها، کالکشن‌ها، جنریک‌ها، LINQ، async/await، JSON و در نهایت دو پروژه. شش هفته بعد، مخزن به دفتر خاطرات عجیب و مفصل فهم خودم تبدیل شده بود." },
                { en: "Lesson one: writing an explanation is a completely different skill from recognising one. I could read about polymorphism and think «sure, that makes sense». Writing a lesson that a future beginner could follow forced me to find the gaps in my own understanding — usually in the examples, not the definitions.", fa: "درس اول: نوشتن یک توضیح مهارتی کاملاً متفاوت از شناختن آن است. می‌توانستم درباره چندریختی بخوانم و فکر کنم «خب، منطقی است». نوشتن درسی که یک تازه‌کار آینده بتواند دنبالش کند مجبورم کرد شکاف‌های فهم خودم را پیدا کنم — معمولاً در مثال‌ها، نه تعریف‌ها." },
                { en: "Lesson two: eight small examples beat one big one. Every day includes a set of runnable examples, and typing each of them — even the boring ones — built a kind of muscle memory that reading alone never gives. Lesson three: debugging notes are more valuable than perfect code. Recording what went wrong, what the console actually printed and why the fix worked turned each mistake into a reusable reference.", fa: "درس دوم: هشت مثال کوچک از یک مثال بزرگ بهتر است. هر روز شامل مجموعه‌ای از مثال‌های قابل اجراست و تایپ کردن تک‌تکشان — حتی خسته‌کننده‌ها — نوعی حافظه عضلانی ساخت که فقط خواندن هرگز نمی‌دهد. درس سوم: یادداشت‌های دیباگ از کد بی‌عیب ارزشمندترند. ثبت اینکه چه چیزی اشتباه شد، کنسول واقعاً چه چاپ کرد و چرا راه‌حل کار کرد، هر اشتباه را به مرجعی قابل استفاده مجدد تبدیل کرد." },
                { en: "Lesson four: consistency beats intensity. Some days the lesson was thirty minutes, some days two hours. What mattered was showing up and leaving a runnable project behind. Lesson five: finish with a project that scares you a little. Day 35 was an Expense Tracker; Day 36 was a Console Management App. Bringing collections, file handling, LINQ and clean structure together was the moment the individual features became a language I could think in.", fa: "درس چهارم: استمرار از شدت بهتر است. بعضی روزها درس سی دقیقه بود، بعضی روزها دو ساعت. چیزی که مهم بود حاضر شدن و جا گذاشتن یک پروژه قابل اجرا بود. درس پنجم: با پروژه‌ای تمام کن که کمی می‌ترساندت. روز ۳۵ یک Expense Tracker بود؛ روز ۳۶ یک Console Management App. کنار هم آوردن کالکشن‌ها، کار با فایل، LINQ و ساختار تمیز همان لحظه‌ای بود که قابلیت‌های جدا به زبانی تبدیل شدند که می‌توانستم با آن فکر کنم." },
                { en: "I do not use C# every day in my web work, and that is fine. The curriculum gave me something more portable than syntax: a repeatable method for learning any technology in public. I can already see myself applying it to React, Django and Docker next — shorter perhaps, but with the same rule: theory, examples, break it, explain it, ship something small.", fa: "من هر روز در کار وب از C# استفاده نمی‌کنم و این اشکالی ندارد. این برنامه درسی چیزی قابل حمل‌تر از نحو به من داد: روشی تکرارپذیر برای یادگیری علنی هر تکنولوژی. همین حالا می‌توانم ببینم که آن را برای React، Django و Docker هم به کار می‌برم — شاید کوتاه‌تر، اما با همان قانون: تئوری، مثال، خرابش کن، توضیحش بده، یک چیز کوچک تحویل بده." }
            ],
            takeaways: [
                { en: "If you cannot explain it simply, you have not understood it yet.", fa: "اگر نمی‌توانی ساده توضیحش بدهی، هنوز نفهمیده‌ای." },
                { en: "Type the examples by hand; do not just read them.", fa: "مثال‌ها را با دست تایپ کن؛ فقط نخوانشان." },
                { en: "Consistency beats intensity — thirty minutes still counts.", fa: "استمرار از شدت بهتر است — سی دقیقه هم حساب می‌شود." }
            ]
        }
    ];

    D.articles.sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    D.getArticle = function (slug) {
        for (var i = 0; i < D.articles.length; i++) {
            if (D.articles[i].slug === slug) return D.articles[i];
        }
        return null;
    };

    D.articlesIntro = {
        label: { en: "Notes & essays", fa: "یادداشت‌ها و جستارها" },
        title: { en: "I write to find out what I think.", fa: "می‌نویسم تا بفهمم چه فکری می‌کنم." },
        lead: { en: "Longer notes about the projects, the bugs, the tools and the small lessons that do not fit in a commit message. Seven notes, written in both Persian and English.", fa: "یادداشت‌های بلندتر درباره پروژه‌ها، باگ‌ها، ابزارها و درس‌های کوچکی که در پیام کامیت جا نمی‌شوند. هفت یادداشت، به فارسی و انگلیسی." }
    };
})(window.KIYAN_DATA);
