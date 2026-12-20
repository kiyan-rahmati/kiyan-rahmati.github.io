/* =========================================================
   Kiyan Rahmati Portfolio — Project case studies
========================================================= */
(function (D) {
    "use strict";

    D.categories = [
        { id: "all", name: { en: "All work", fa: "همه کارها" } },
        { id: "webapp", name: { en: "Web apps", fa: "وب‌اپ‌ها" } },
        { id: "fullstack", name: { en: "Full-stack", fa: "فول‌استک" } },
        { id: "frontend", name: { en: "Frontend & UI", fa: "فرانت‌اند و رابط" } },
        { id: "game", name: { en: "Games", fa: "بازی‌ها" } },
        { id: "learning", name: { en: "Learning & open source", fa: "یادگیری و متن‌باز" } }
    ];

    D.projectsIntro = {
        label: { en: "Portfolio", fa: "نمونه‌کارها" },
        title: { en: "Eighteen repositories, one habit: build to understand.", fa: "هجده مخزن، یک عادت: برای فهمیدن بساز." },
        lead: { en: "Every public repository on my GitHub has a story here — the problem, the stack, the features and an honest note about what is a demo and what is production-ready. Use the filters to find your way around.", fa: "هر مخزن عمومی گیت‌هابم اینجا یک داستان دارد — مسئله، استک، قابلیت‌ها و نکته‌ای صادقانه درباره اینکه چه چیزی دمو است و چه چیزی آماده استفاده واقعی. با فیلترها راحت‌تر بگرد." }
    };

    D.projects = [
        {
            slug: "proton-exam",
            repo: "Porton-exam",
            name: { en: "Proton Exam", fa: "پروتون آزمون" },
            tagline: { en: "A smart, bilingual assessment platform with role-based dashboards and twelve accent themes.", fa: "پلتفرم هوشمند آزمون دوزبانه با داشبوردهای نقش‌محور و دوازده پوسته رنگی." },
            category: "webapp", featured: true, order: 1, year: "2026", date: "2026-12-18", accent: "#8b5cf6",
            status: { en: "Version 1 · browser-based foundation", fa: "نسخه ۱ · پایه مبتنی بر مرورگر" },
            live: "https://kiyan-rahmati.github.io/Porton-exam/",
            tech: ["TypeScript", "Vite", "HTML5", "CSS3", "Design Tokens", "C#", "ASP.NET Core (starter)"],
            overview: {
                en: "Proton Exam is an examination-management platform designed for schools, institutes and teachers who want to move question banks, exam building and results into one clean web experience. It is built around a complete journey — visitor, demo, registration, role dashboard and subscription plans — with a Persian/English interface that switches RTL and LTR layouts.",
                fa: "پروتون آزمون یک پلتفرم مدیریت آزمون برای مدارس، آموزشگاه‌ها و معلم‌هایی است که می‌خواهند بانک سؤال، ساخت آزمون و نتایج را در یک تجربه وب تمیز یکپارچه کنند. این پروژه حول یک مسیر کامل ساخته شده — بازدیدکننده، دمو، ثبت‌نام، داشبورد نقش‌محور و پلن‌های اشتراک — با رابط فارسی/انگلیسی که چیدمان راست‌به‌چپ و چپ‌به‌راست را جابه‌جا می‌کند."
            },
            idea: {
                en: "Most exam tools are either too heavy for a teacher or too basic for an institution. Proton Exam explores the middle ground: a typed, component-free frontend with design tokens, separate dashboards for admins, teachers and students, and a backend starter waiting in the repository for the day the frontend needs a real API.",
                fa: "بیشتر ابزارهای آزمون یا برای یک معلم زیادی سنگین‌اند یا برای یک مؤسسه زیادی ساده. پروتون آزمون دنبال نقطه میانی است: فرانت‌اند تایپ‌شده و بدون فریمورک با توکن‌های طراحی، داشبوردهای جدا برای مدیر، معلم و دانش‌آموز و یک استارتر بک‌اند در مخزن که منتظر روزی است که فرانت‌اند به API واقعی نیاز پیدا کند."
            },
            role: { en: "Product design, frontend architecture, interface development and documentation", fa: "طراحی محصول، معماری فرانت‌اند، توسعه رابط کاربری و مستندسازی" },
            features: [
                { title: { en: "Question banks & exam builder", fa: "بانک سؤال و سازنده آزمون" }, text: { en: "Organise questions, assemble timed exams and manage them from a focused teacher workspace instead of scattered documents.", fa: "سؤال‌ها را سازمان‌دهی کن، آزمون‌های زمان‌دار بساز و همه را از یک فضای کاری متمرکز معلم مدیریت کن، نه فایل‌های پراکنده." } },
                { title: { en: "Role-based dashboards", fa: "داشبوردهای نقش‌محور" }, text: { en: "Separate experiences for administrators, teachers and students, plus an operations centre for the people running the platform.", fa: "تجربه‌های جدا برای مدیران، معلم‌ها و دانش‌آموزان، به‌همراه مرکز عملیات برای افرادی که پلتفرم را اداره می‌کنند." } },
                { title: { en: "Bilingual & RTL-first", fa: "دوزبانه و راست‌به‌چپ" }, text: { en: "The entire interface is available in Persian and English, with direction-aware components rather than an afterthought translation layer.", fa: "کل رابط به فارسی و انگلیسی در دسترس است، با کامپوننت‌های جهت‌آگاه به‌جای یک لایه ترجمه در لحظه آخر." } },
                { title: { en: "Twelve accent themes", fa: "دوازده پوسته رنگی" }, text: { en: "Design tokens drive twelve accent themes, so the same platform can match a brand, a school colour or simply a mood.", fa: "توکن‌های طراحی دوازده پوسته رنگی را هدایت می‌کنند تا همین پلتفرم با هویت برند، رنگ مدرسه یا حتی حال‌وهوای دلخواه هماهنگ شود." } }
            ],
            architecture: [
                { en: "TypeScript + Vite frontend with a token-based styling system and no Vue or React dependency.", fa: "فرانت‌اند TypeScript + Vite با سیستم استایل مبتنی بر توکن و بدون وابستگی به Vue یا React." },
                { en: "Local demo accounts for admin, teacher and student stored in the browser for exploration.", fa: "حساب‌های دموی محلی برای مدیر، معلم و دانش‌آموز که در مرورگر برای کاوش ذخیره می‌شوند." },
                { en: "A separate apps/api ASP.NET Core starter prepared for a future backend, not connected in V1.", fa: "یک استارتر جداگانه ASP.NET Core در apps/api برای بک‌اند آینده، که در نسخه ۱ متصل نیست." }
            ],
            note: {
                en: "Honest note: Version 1 is a browser-based foundation. Sign-in is a local demo and is not secure, and subscription checkout is a demo flow that processes no real payment. The value here is the product architecture and interface system, not a deployed service yet.",
                fa: "نکته صادقانه: نسخه ۱ یک پایه مبتنی بر مرورگر است. ورود، دموی محلی است و امنیت واقعی ندارد و پرداخت اشتراک هم فقط نمایشی است و پول واقعی جابه‌جا نمی‌کند. ارزش این پروژه در معماری محصول و سیستم رابط کاربری است، نه یک سرویس مستقر و آماده."
            }
        },
        {
            slug: "novadash",
            repo: "novadash",
            name: { en: "NovaDash", fa: "نوا دش" },
            tagline: { en: "A semi-professional admin dashboard powered by a Laravel 12 API and Vue 3.", fa: "داشبورد مدیریت نیمه‌حرفه‌ای با API لاراول ۱۲ و ویو ۳." },
            category: "fullstack", featured: true, order: 2, year: "2026", date: "2026-12-17", accent: "#38bdf8",
            status: { en: "Architecture & dashboard build", fa: "معماری و ساخت داشبورد" },
            live: "https://kiyan-rahmati.github.io/novadash/",
            tech: ["Laravel 12", "PHP 8.2+", "Vue 3", "Vite", "MySQL", "Axios", "REST API"],
            overview: {
                en: "NovaDash is a decoupled admin dashboard: a Laravel 12 JSON API on one side and a Vue 3 single-page application on the other, connected through Axios and backed by MySQL. It is my main playground for learning how real dashboards are structured beyond the UI layer.",
                fa: "نوا دش یک داشبورد مدیریت جدا از هم است: یک API جیسون با Laravel 12 در یک طرف و یک اپلیکیشن تک‌صفحه‌ای Vue 3 در طرف دیگر، متصل با Axios و پشتیبانی‌شده با MySQL. این پروژه زمین بازی اصلی من برای یادگیری ساختار داشبوردهای واقعی فراتر از لایه رابط کاربری است."
            },
            idea: {
                en: "After building many frontend-only interfaces, I wanted to understand how a dashboard really works: authentication, API resources, pagination, filters and state that survives a refresh. NovaDash is designed as a clean starting point for that architecture — overview widgets, user management, orders, revenue and traffic views.",
                fa: "بعد از ساخت کلی رابط کاربری فقط-فرانت‌اند، خواستم بفهمم یک داشبورد واقعاً چطور کار می‌کند: احراز هویت، منابع API، صفحه‌بندی، فیلترها و وضعیتی که بعد از رفرش هم می‌ماند. نوا دش به‌عنوان نقطه شروع تمیزی برای این معماری طراحی شده — ویجت‌های نمای کلی، مدیریت کاربران، سفارش‌ها، درآمد و ترافیک."
            },
            role: { en: "Full-stack architecture, Laravel API, Vue dashboard and UI styling", fa: "معماری فول‌استک، API لاراول، داشبورد Vue و استایل رابط کاربری" },
            features: [
                { title: { en: "Decoupled API + SPA", fa: "API و SPA جدا از هم" }, text: { en: "Laravel handles routing, validation and data access while Vue renders the dashboard and talks to the backend over Axios.", fa: "لاراول مسیریابی، اعتبارسنجی و دسترسی به داده را مدیریت می‌کند و Vue داشبورد را رندر کرده و از طریق Axios با بک‌اند حرف می‌زند." } },
                { title: { en: "Dashboard overview widgets", fa: "ویجت‌های نمای کلی" }, text: { en: "Revenue, traffic, orders and activity cards designed as reusable components that can grow with the product.", fa: "کارت‌های درآمد، ترافیک، سفارش و فعالیت که به‌صورت کامپوننت‌های قابل استفاده مجدد طراحی شده‌اند تا با محصول رشد کنند." } },
                { title: { en: "Search, filters & pagination", fa: "جستجو، فیلتر و صفحه‌بندی" }, text: { en: "Planned around server-driven lists so large datasets stay fast and predictable instead of being loaded entirely in the browser.", fa: "طراحی‌شده حول لیست‌های سرورمحور تا داده‌های حجیم سریع و قابل پیش‌بینی بمانند و یک‌جا در مرورگر بارگذاری نشوند." } },
                { title: { en: "Theme & responsive layout", fa: "پوسته و چیدمان ریسپانسیو" }, text: { en: "Dark and light appearance with a responsive shell that works from a wide monitor down to a phone.", fa: "ظاهر تاریک و روشن با پوسته‌ای ریسپانسیو که از مانیتور عریض تا گوشی موبایل کار می‌کند." } }
            ],
            architecture: [
                { en: "Backend: Laravel 12 on PHP 8.2+, MySQL migrations and REST endpoints.", fa: "بک‌اند: Laravel 12 روی PHP 8.2+، مایگریشن‌های MySQL و اندپوینت‌های REST." },
                { en: "Frontend: Vue 3 with Vite, Axios for HTTP and component-based views.", fa: "فرانت‌اند: Vue 3 با Vite، Axios برای HTTP و ویوهای کامپوننت‌محور." },
                { en: "Local setup: Composer install, .env configuration, php artisan migrate, then npm install in the frontend folder.", fa: "راه‌اندازی محلی: نصب Composer، تنظیم .env، اجرای php artisan migrate و سپس npm install در پوشه فرانت‌اند." }
            ],
            note: {
                en: "Honest note: the repository describes these as planned features and an authentication-ready architecture. The public GitHub Pages link is a frontend preview; the Laravel API runs locally or on a PHP host and is not connected to the static demo.",
                fa: "نکته صادقانه: مخزن این موارد را جزو قابلیت‌های برنامه‌ریزی‌شده و معماری آماده برای احراز هویت معرفی می‌کند. لینک عمومی گیت‌هاب پیجز یک پیش‌نمایش فرانت‌اند است؛ API لاراول به‌صورت محلی یا روی هاست PHP اجرا می‌شود و به دموی استاتیک وصل نیست."
            }
        },
        {
            slug: "cyber-guess",
            repo: "cyber-guess",
            name: { en: "Cyber Guess", fa: "سایبر گس" },
            tagline: { en: "A neon cyberpunk number-guessing game rebuilt as a Laravel + Vue web application.", fa: "بازی حدس عدد سایبرپانکی نئونی که به‌صورت وب‌اپ Laravel + Vue بازسازی شده." },
            category: "fullstack", featured: true, order: 3, year: "2026", date: "2026-12-14", accent: "#f472b6",
            status: { en: "Playable Laravel web game", fa: "بازی وب قابل اجرا با لاراول" },
            live: "https://kiyan-rahmati.github.io/cyber-guess/",
            tech: ["Laravel 12", "PHP 8.2+", "Vue 3", "Vite", "MySQL", "CSS Cyberpunk UI", "Composer"],
            overview: {
                en: "Cyber Guess takes the classic «guess the number» game and turns it into a full-stack web experience with a cyberpunk look, five escalating levels, persistent progress and a player table in MySQL. It is a small game with a surprisingly complete backend.",
                fa: "سایبر گس بازی کلاسیک «عدد را حدس بزن» را برمی‌دارد و به یک تجربه وب فول‌استک با ظاهر سایبرپانک، پنج مرحله escalating، پیشرفت ذخیره‌شده و جدول بازیکنان در MySQL تبدیل می‌کند. بازی کوچکی است با بک‌اندی به‌طور غافلگیرکننده کامل."
            },
            idea: {
                en: "I wanted a project where game logic and backend fundamentals meet. The rules are easy to explain, which lets the interesting parts shine: request validation, database-backed players, unlocking levels, localStorage progress and a UI that feels like a retro-futuristic terminal.",
                fa: "می‌خواستم پروژه‌ای داشته باشم که منطق بازی و مبانی بک‌اند در آن به هم برسند. قوانین بازی ساده‌اند و همین باعث می‌شود بخش‌های جذاب بدرخشند: اعتبارسنجی درخواست‌ها، بازیکنان ذخیره‌شده در دیتابیس، باز کردن مرحله‌ها، پیشرفت در localStorage و رابطی که حس ترمینال رترو-آینده‌گرا بدهد."
            },
            role: { en: "Game design, Laravel backend, Vue frontend and cyberpunk visual identity", fa: "طراحی بازی، بک‌اند لاراول، فرانت‌اند Vue و هویت بصری سایبرپانک" },
            features: [
                { title: { en: "Five escalating levels", fa: "پنج مرحله escalating" }, text: { en: "Each stage widens the range: 1–10, 1–50, 1–100, 1–1000 and finally 1–1,000,000. Unlocking the next level is saved in localStorage.", fa: "هر مرحله بازه را بزرگ‌تر می‌کند: ۱ تا ۱۰، ۱ تا ۵۰، ۱ تا ۱۰۰، ۱ تا ۱۰۰۰ و در نهایت ۱ تا ۱٬۰۰۰٬۰۰۰. باز شدن مرحله بعد در localStorage ذخیره می‌شود." } },
                { title: { en: "Vue-powered game loop", fa: "حلقه بازی با Vue" }, text: { en: "Reactive state keeps guesses, hints and attempts in sync without page reloads, while Laravel handles the server-side logic.", fa: "وضعیت واکنشی، حدس‌ها، راهنمایی‌ها و تلاش‌ها را بدون رفرش صفحه هماهنگ نگه می‌دارد و لاراول منطق سمت سرور را انجام می‌دهد." } },
                { title: { en: "MySQL player table", fa: "جدول بازیکنان در MySQL" }, text: { en: "Player records live in a real database through Laravel migrations and Eloquent models, not only in browser storage.", fa: "رکوردهای بازیکنان از طریق مایگریشن‌های لاراول و مدل‌های Eloquent در یک دیتابیس واقعی ذخیره می‌شوند، نه فقط در حافظه مرورگر." } },
                { title: { en: "Cyberpunk interface", fa: "رابط سایبرپانک" }, text: { en: "Neon glows, monospace accents and high-contrast panels give the game its own personality from the first screen.", fa: "درخشش‌های نئونی، لهجه‌های مونواسپیس و پنل‌های پرکنتراست از همان صفحه اول به بازی شخصیت می‌دهند." } }
            ],
            architecture: [
                { en: "Key files: resources/js/app.js for Vue logic, resources/css/app.css for the cyberpunk design.", fa: "فایل‌های کلیدی: resources/js/app.js برای منطق Vue و resources/css/app.css برای طراحی سایبرپانک." },
                { en: "Backend: routes/web.php, controllers in app/Http/Controllers, Player model and database migrations.", fa: "بک‌اند: routes/web.php، کنترلرها در app/Http/Controllers، مدل Player و مایگریشن‌های دیتابیس." },
                { en: "Run locally with php artisan serve plus npm run dev after configuring MySQL in .env.", fa: "اجرای محلی با php artisan serve و npm run dev پس از تنظیم MySQL در فایل .env." }
            ],
            note: {
                en: "Honest note: the Laravel version needs a local PHP/MySQL environment. The GitHub Pages link is the static playable demo of the game's frontend, so database-backed player features are only active when you run the full stack.",
                fa: "نکته صادقانه: نسخه لاراول به محیط محلی PHP/MySQL نیاز دارد. لینک گیت‌هاب پیجز، دموی استاتیک و قابل بازی فرانت‌اند است؛ بنابراین قابلیت‌های دیتابیسی بازیکنان فقط وقتی کل استک را اجرا کنی فعال می‌شوند."
            }
        },
        {
            slug: "form-pilot",
            repo: "Form-pilot",
            name: { en: "Form Pilot", fa: "فرم پایلوت" },
            tagline: { en: "A bilingual registration form with real validation, province/city autocomplete and a Canvas CAPTCHA.", fa: "فرم ثبت‌نام دوزبانه با اعتبارسنجی واقعی، اتوکمپلیت استان و شهر و کپچای Canvas." },
            category: "fullstack", featured: true, order: 4, year: "2026", date: "2026-12-12", accent: "#34d399",
            status: { en: "Frontend complete · PHP/MySQL backend prepared", fa: "فرانت‌اند کامل · بک‌اند PHP/MySQL آماده" },
            live: "https://kiyan-rahmati.github.io/Form-pilot/",
            tech: ["HTML5", "CSS3", "JavaScript (ES Modules)", "Canvas API", "PHP 8+", "MySQL", "PDO"],
            overview: {
                en: "Form Pilot is what happens when a simple registration form is treated like a real product. It collects ten fields, validates Iranian national IDs and mobile numbers, suggests provinces and cities in two languages, draws its own CAPTCHA on a canvas and ships with a prepared PHP/MySQL backend using PDO prepared statements.",
                fa: "فرم پایلوت نتیجه‌ای است وقتی با یک فرم ثبت‌نام ساده مثل یک محصول واقعی رفتار کنی. ده فیلد را دریافت می‌کند، کد ملی و شماره موبایل ایرانی را اعتبارسنجی می‌کند، استان و شهر را به دو زبان پیشنهاد می‌دهد، کپچای اختصاصی روی کنوس می‌کشد و با بک‌اند آماده PHP/MySQL مبتنی بر PDO ارائه می‌شود."
            },
            idea: {
                en: "Forms are where most users meet a product, and where most projects cut corners. I wanted to build one that handles the messy real-world details properly: RTL/LTR switching, dependent location data, a cooldown on CAPTCHA refresh and error messages that appear while you type instead of after you submit.",
                fa: "فرم‌ها جایی هستند که بیشتر کاربران با محصول روبه‌رو می‌شوند و بیشتر پروژه‌ها همان‌جا کم می‌گذارند. می‌خواستم فرمی بسازم که جزئیات به‌هم‌ریخته دنیای واقعی را درست مدیریت کند: جابه‌جایی راست‌به‌چپ و چپ‌به‌راست، داده وابسته مکان، زمان انتظار برای تازه‌سازی کپچا و پیام‌های خطایی که هنگام تایپ ظاهر می‌شوند نه بعد از ارسال."
            },
            role: { en: "Frontend modules, UX validation, CAPTCHA design and PHP backend structure", fa: "ماژول‌های فرانت‌اند، اعتبارسنجی تجربه کاربری، طراحی کپچا و ساختار بک‌اند PHP" },
            features: [
                { title: { en: "Smart location autocomplete", fa: "اتوکمپلیت هوشمند مکان" }, text: { en: "Provinces and cities load from JSON files; choosing a province enables only its cities, and search works in Persian and English.", fa: "استان‌ها و شهرها از فایل‌های JSON بارگذاری می‌شوند؛ انتخاب استان فقط شهرهای همان استان را فعال می‌کند و جستجو به فارسی و انگلیسی کار می‌کند." } },
                { title: { en: "Custom Canvas CAPTCHA", fa: "کپچای اختصاصی Canvas" }, text: { en: "A five-character code is drawn with noise lines and dots, can be regenerated after a cooldown and is checked before submission.", fa: "کد پنج‌کاراکتری با خطوط و نقطه‌های نویز کشیده می‌شود، پس از زمان انتظار قابل تازه‌سازی است و قبل از ارسال بررسی می‌شود." } },
                { title: { en: "Iranian ID & mobile validation", fa: "اعتبارسنجی کد ملی و موبایل" }, text: { en: "The national ID checksum algorithm and repeated-digit codes are handled, alongside the 09XXXXXXXXX mobile format and email validation.", fa: "الگوریتم رقم کنترل کد ملی و کدهای با ارقام تکراری پوشش داده شده، در کنار فرمت موبایل 09XXXXXXXXX و اعتبارسنجی ایمیل." } },
                { title: { en: "Bilingual, themed, modular", fa: "دوزبانه، پوسته‌پذیر و ماژولار" }, text: { en: "Theme and language preferences persist in localStorage; i18n, validation, CAPTCHA and autocomplete live in separate ES modules.", fa: "تنظیمات پوسته و زبان در localStorage می‌ماند؛ i18n، اعتبارسنجی، کپچا و اتوکمپلیت هر کدام ماژول ES جداگانه دارند." } }
            ],
            architecture: [
                { en: "Frontend modules: app.js, autocomplete.js, captcha.js, i18n.js, theme.js and validation.js.", fa: "ماژول‌های فرانت‌اند: app.js، autocomplete.js، captcha.js، i18n.js، theme.js و validation.js." },
                { en: "Data: data/provinces.json and data/cities.json loaded with fetch.", fa: "داده: data/provinces.json و data/cities.json که با fetch بارگذاری می‌شوند." },
                { en: "Backend: php/config.php, helpers.php and submit.php using PDO prepared statements for MySQL.", fa: "بک‌اند: php/config.php، helpers.php و submit.php با استفاده از PDO و prepared statements برای MySQL." }
            ],
            note: {
                en: "Honest note: client-side validation is great for UX, but it is never a security boundary. The prepared PHP backend is included in the repository; on GitHub Pages only the static frontend runs.",
                fa: "نکته صادقانه: اعتبارسنجی سمت کاربر برای تجربه کاربری عالی است، اما هرگز مرز امنیتی نیست. بک‌اند آماده PHP در مخزن قرار دارد؛ روی گیت‌هاب پیجز فقط فرانت‌اند استاتیک اجرا می‌شود."
            }
        },
        {
            slug: "artax-portfolio",
            repo: "artax-portfolio",
            name: { en: "ARTAX DEV Portfolio", fa: "پورتفولیوی ARTAX DEV" },
            tagline: { en: "A multi-page studio website with live GitHub feeds, five themes, pricing packages and a prepared payment backend.", fa: "وب‌سایت چندصفحه‌ای استودیو با نمایش زنده گیت‌هاب، پنج پوسته، بسته‌های قیمتی و بک‌اند آماده پرداخت." },
            category: "fullstack", featured: true, order: 5, year: "2026", date: "2026-12-10", accent: "#fb923c",
            status: { en: "Live · demo mode on static hosting", fa: "زنده · حالت نمایشی روی هاست استاتیک" },
            live: "https://kiyan-rahmati.github.io/artax-portfolio/",
            tech: ["HTML5", "CSS3", "JavaScript", "PHP 8", "Ruby / Sinatra", "Zarinpal API v4", "REST"],
            overview: {
                en: "ARTAX DEV Portfolio is the public home of the studio I founded. It is a complete multi-page site — home, live projects, pricing, team member pages, contact, order forms and a custom 404 — with a PHP backend (plus an alternative Ruby/Sinatra API) for contact messages, project orders and Zarinpal payments.",
                fa: "پورتفولیوی ARTAX DEV خانه عمومی استودیویی است که بنیان گذاشتم. یک سایت کامل چندصفحه‌ای — خانه، پروژه‌های زنده، نرخ‌نامه، صفحه اعضای تیم، تماس، فرم سفارش و ۴۰۴ اختصاصی — با بک‌اند PHP (به‌همراه API جایگزین Ruby/Sinatra) برای پیام‌های تماس، سفارش پروژه و پرداخت زرین‌پال."
            },
            idea: {
                en: "We wanted a studio site that practices what it sells: live data instead of screenshots, real forms instead of a decorative contact box, transparent pricing and a backend that can be deployed when a client is ready. On GitHub Pages it gracefully falls back to demo mode with generated demo order codes.",
                fa: "می‌خواستیم سایت استودیویی داشته باشیم که همان چیزی را که می‌فروشد، خودش انجام دهد: داده زنده به‌جای اسکرین‌شات، فرم واقعی به‌جای جعبه تماس تزئینی، قیمت‌گذاری شفاف و بک‌اندی که وقتی مشتری آماده بود قابل استقرار باشد. روی گیت‌هاب پیجز هم به‌نرمی به حالت نمایشی با کدهای سفارش آزمایشی برمی‌گردد."
            },
            role: { en: "Co-founder, frontend & backend developer, pricing/order flow and deployment docs", fa: "هم‌بنیان‌گذار، توسعه‌دهنده فرانت‌اند و بک‌اند، جریان قیمت‌گذاری و سفارش و مستندات استقرار" },
            features: [
                { title: { en: "Live GitHub project feed", fa: "نمایش زنده پروژه‌های گیت‌هاب" }, text: { en: "Repositories from both team members load from the GitHub API with cached results, member filters, overall stats and a refresh button.", fa: "مخازن هر دو عضو تیم با کش شدن نتایج، فیلتر عضو، آمار کلی و دکمه بروزرسانی از API گیت‌هاب بارگذاری می‌شوند." } },
                { title: { en: "Five handcrafted themes", fa: "پنج پوسته دست‌ساز" }, text: { en: "Obsidian, Navy and Emerald dark themes plus Ivory and Pearl light themes, fully RTL with Vazirmatn and saved per visitor.", fa: "پوسته‌های تاریک Obsidian، Navy و Emerald به‌همراه روشن Ivory و Pearl، کاملاً راست‌به‌چپ با وزیرمتن و ذخیره‌شده برای هر بازدیدکننده." } },
                { title: { en: "Pricing & order journey", fa: "مسیر قیمت‌گذاری و سفارش" }, text: { en: "Five packages from a landing page to an AI bot, with tabs for project orders and collaboration requests, plus ?package= deep links.", fa: "پنج بسته از تک‌صفحه‌ای تا بات هوش مصنوعی، با تب‌های سفارش پروژه و درخواست همکاری و لینک‌های مستقیم ?package=." } },
                { title: { en: "PHP & Ruby backends", fa: "بک‌اندهای PHP و Ruby" }, text: { en: "Contact, order, payment request and callback endpoints in PHP, with a lightweight Sinatra alternative and JSONL storage protected by .htaccess.", fa: "اندپوینت‌های تماس، سفارش، درخواست پرداخت و کال‌بک در PHP، به‌همراه جایگزین سبک Sinatra و ذخیره‌سازی JSONL محافظت‌شده با .htaccess." } }
            ],
            architecture: [
                { en: "php/: config, shared helpers, contact.php, order.php, payment.php and payment-callback.php.", fa: "php/: تنظیمات، توابع مشترک، contact.php، order.php، payment.php و payment-callback.php." },
                { en: "ruby/: Sinatra app exposing POST /contact, POST /order and GET /health.", fa: "ruby/: اپلیکیشن Sinatra با POST /contact، POST /order و GET /health." },
                { en: "Frontend pages: index, projects, pricing, kiyan, sepanta, 404 — with scroll animations, preloader and mobile menu.", fa: "صفحه‌های فرانت‌اند: index، projects، pricing، kiyan، sepanta و 404 — با انیمیشن اسکرول، پیش‌بارگذار و منوی موبایل." }
            ],
            note: {
                en: "Honest note: on static hosting there is no PHP runtime, so orders show a demo confirmation code and online payment is disabled. Real order storage and Zarinpal checkout activate only on a PHP host (or with the Ruby backend connected).",
                fa: "نکته صادقانه: روی هاست استاتیک PHP اجرا نمی‌شود؛ بنابراین سفارش‌ها کد تأیید نمایشی نشان می‌دهند و پرداخت آنلاین غیرفعال است. ذخیره واقعی سفارش‌ها و پرداخت زرین‌پال فقط روی هاست PHP (یا با اتصال بک‌اند Ruby) فعال می‌شوند."
            }
        },
        {
            slug: "ticketshop",
            repo: "ticketshop",
            name: { en: "TicketShop", fa: "تیکت‌شاپ" },
            tagline: { en: "A cinematic travel-search and ticket-booking demo with an interactive map of 131 Iranian cities.", fa: "دموی سینمایی جستجو و رزرو بلیت با نقشه تعاملی ۱۳۱ شهر ایران." },
            category: "webapp", featured: false, order: 6, year: "2026", date: "2026-12-08", accent: "#a78bfa",
            status: { en: "Static demo · all data simulated", fa: "دموی استاتیک · همه داده‌ها آزمایشی" },
            live: "https://kiyan-rahmati.github.io/ticketshop/",
            tech: ["HTML5", "CSS3", "JavaScript", "Canvas / Interactive Map", "localStorage", "Web Crypto (PBKDF2)"],
            overview: {
                en: "TicketShop is a complete travel booking flow built as a static frontend: route search, animated path preview on a schematic map, filtered and sorted results for buses, trains and planes, a cart, promo code, passenger form, demo payment and order history.",
                fa: "تیکت‌شاپ یک جریان کامل رزرو سفر است که به‌صورت فرانت‌اند استاتیک ساخته شده: جستجوی مسیر، پیش‌نمایش انیمیشنی مسیر روی نقشه شماتیک، نتایج فیلتر و مرتب‌شده برای اتوبوس، قطار و هواپیما، سبد خرید، کد تخفیف، فرم مسافران، پرداخت آزمایشی و تاریخچه سفارش‌ها."
            },
            idea: {
                en: "The goal was to see how far a pure frontend can go when it is treated like a real product. The interactive map includes 131 cities across 31 provinces with mouse-wheel zoom, drag-to-pan, click-to-select origin and destination, and a camera that automatically follows the chosen route.",
                fa: "هدف این بود که ببینیم یک فرانت‌اند خالص وقتی مثل یک محصول واقعی با آن برخورد شود تا کجا می‌تواند پیش برود. نقشه تعاملی ۱۳۱ شهر در ۳۱ استان را با زوم چرخ ماوس، کشیدن برای جابه‌جایی، کلیک برای انتخاب مبدأ و مقصد و دوربینی که خودکار مسیر انتخابی را دنبال می‌کند شامل می‌شود."
            },
            role: { en: "Product concept, interface, map interaction and frontend architecture", fa: "ایده محصول، رابط کاربری، تعامل نقشه و معماری فرانت‌اند" },
            features: [
                { title: { en: "131-city interactive map", fa: "نقشه تعاملی ۱۳۱ شهر" }, text: { en: "A schematic Iran map with province centres, airports, railway flags, zoom controls, drag panning and automatic camera movement along the route.", fa: "نقشه شماتیک ایران با مراکز استان، فرودگاه‌ها، نشانه‌های ریلی، کنترل‌های زوم، جابه‌جایی با کشیدن و حرکت خودکار دوربین روی مسیر." } },
                { title: { en: "Full booking flow", fa: "جریان کامل رزرو" }, text: { en: "Search, compare, add to cart, apply DEMO10, fill validated passenger details, pay in demo mode and review orders stored in localStorage.", fa: "جستجو، مقایسه، افزودن به سبد، اعمال کد DEMO10، تکمیل اطلاعات معتبر مسافران، پرداخت آزمایشی و مرور سفارش‌های ذخیره‌شده در localStorage." } },
                { title: { en: "Local accounts with hashed passwords", fa: "حساب‌های محلی با رمز هش‌شده" }, text: { en: "Sign-up and sign-in stay on the device, with passwords hashed using PBKDF2 through the Web Crypto API.", fa: "ثبت‌نام و ورود روی همان دستگاه می‌مانند و رمزها با PBKDF2 از طریق Web Crypto API هش می‌شوند." } },
                { title: { en: "Cinematic purple atmosphere", fa: "فضای سینمایی بنفش" }, text: { en: "A black-and-violet background that drifts with the mouse while planes, trains, buses and travellers fade in and out across the scene.", fa: "پس‌زمینه مشکی-بنفش که با حرکت موس جابه‌جا می‌شود و هواپیماها، قطارها، اتوبوس‌ها و مسافران در صحنه محو و ظاهر می‌شوند." } }
            ],
            architecture: [
                { en: "js/data.js holds cities (slug, name, province, coordinates, flags), destinations and the promo code.", fa: "js/data.js شامل شهرها (اسلاگ، نام، استان، مختصات، پرچم‌ها)، مقصدها و کد تخفیف است." },
                { en: "js/app.js manages hash routing, views, cart, demo checkout and local authentication.", fa: "js/app.js مسیریابی هش، نماها، سبد خرید، پرداخت آزمایشی و احراز هویت محلی را مدیریت می‌کند." },
                { en: "Optional assets/bg.mp4 and js/iran-outline.js can add video atmosphere and a real Iran border outline.", fa: "فایل‌های اختیاری assets/bg.mp4 و js/iran-outline.js می‌توانند ویدیوی پس‌زمینه و مرز واقعی ایران را اضافه کنند." }
            ],
            note: {
                en: "Honest note: every price, seat and ticket is simulated. Local accounts are for portfolio demonstration only and are not suitable for real payments or sensitive data.",
                fa: "نکته صادقانه: همه قیمت‌ها، صندلی‌ها و بلیت‌ها آزمایشی هستند. حساب‌های محلی فقط برای نمایش نمونه‌کار مناسب‌اند و برای پرداخت واقعی یا داده حساس کافی نیستند."
            }
        },
        {
            slug: "naroon-coffe",
            repo: "naroon_coffe",
            name: { en: "Naroon Cafe", fa: "کافه نارون" },
            tagline: { en: "A five-theme coffee-shop storefront with music, cart, customer dashboard and an admin panel.", fa: "فروشگاه آنلاین کافه با پنج پوسته، موسیقی، سبد خرید، داشبورد مشتری و پنل ادمین." },
            category: "fullstack", featured: false, order: 7, year: "2026", date: "2026-12-05", accent: "#f59e0b",
            status: { en: "Static demo · optional PHP/AJAX backend", fa: "دموی استاتیک · بک‌اند اختیاری PHP/AJAX" },
            live: "https://kiyan-rahmati.github.io/naroon_coffe/",
            tech: ["HTML5", "CSS3", "JavaScript", "PHP (optional backend)", "AJAX", "JSON storage", "localStorage"],
            overview: {
                en: "Naroon Cafe is a full storefront for a real cafe in Rasht: a searchable menu with categories, cart and checkout for dine-in, takeaway or delivery, user accounts, an order dashboard and an admin panel for editing prices and order status. It is designed to run either fully static on GitHub Pages or with an optional PHP/AJAX backend and JSON storage.",
                fa: "کافه نارون یک فروشگاه کامل برای یک کافه واقعی در رشت است: منوی قابل جستجو با دسته‌بندی‌ها، سبد خرید و ثبت سفارش حضوری، بیرون‌بر یا ارسال، حساب‌های کاربری، داشبورد سفارش‌ها و پنل ادمین برای ویرایش قیمت‌ها و وضعیت سفارش‌ها. طوری طراحی شده که یا کاملاً استاتیک روی گیت‌هاب پیجز اجرا شود یا با بک‌اند اختیاری PHP/AJAX و ذخیره‌سازی JSON."
            },
            idea: {
                en: "The most playful part is the five completely different themes — coffeehouse, formal coffee shop, online-ordering app, cyberpunk and poster. Each theme has its own copy, its own short generated music loop and its own mood, and the site even greets visitors differently based on their job (40+ jobs are supported).",
                fa: "بازیگوشانه‌ترین بخش، پنج پوسته کاملاً متفاوت است — قهوه‌خانه‌ای، کافی‌شاپ رسمی، اپ سفارش آنلاین، سایبرپانک و پوستر. هر پوسته متن خودش، لوپ موسیقی کوتاه ساخته‌شده با کد و حال‌وهوای خودش را دارد و سایت حتی بر اساس شغل بازدیدکننده (بیش از ۴۰ شغل) خوش‌آمدگویی متفاوتی نشان می‌دهد."
            },
            role: { en: "Frontend architecture, theme system, store logic, admin panel and PHP API", fa: "معماری فرانت‌اند، سیستم پوسته، منطق فروشگاه، پنل ادمین و API پی‌اچ‌پی" },
            features: [
                { title: { en: "Five themes, five moods", fa: "پنج پوسته، پنج حال‌وهوا" }, text: { en: "Coffeehouse, formal cafe, delivery app, cyberpunk with matrix rain and a poster design — each with its own audio loop and voice.", fa: "قهوه‌خانه‌ای، کافه رسمی، اپ پیک، سایبرپانک با باران ماتریسی و طراحی پوستری — هر کدام با لوپ صوتی و لحن خودش." } },
                { title: { en: "Menu, cart & orders", fa: "منو، سبد و سفارش‌ها" }, text: { en: "Filterable menu with search, cart management and three fulfilment types (dine-in, takeaway, delivery) saved to the customer dashboard.", fa: "منوی قابل فیلتر با جستجو، مدیریت سبد و سه نوع تحویل (حضوری، بیرون‌بر، ارسال) که در داشبورد مشتری ذخیره می‌شود." } },
                { title: { en: "Customer dashboard & admin", fa: "داشبورد مشتری و ادمین" }, text: { en: "Customers can edit their profile, theme, colour and font size; admins can change menu prices and order statuses.", fa: "مشتری‌ها می‌توانند پروفایل، پوسته، رنگ و اندازه فونت را تغییر دهند؛ ادمین‌ها می‌توانند قیمت منو و وضعیت سفارش‌ها را ویرایش کنند." } },
                { title: { en: "Static or PHP mode", fa: "حالت استاتیک یا PHP" }, text: { en: "The app detects whether a backend is available; without PHP everything is stored in localStorage, with PHP accounts and orders are shared through backend/data/*.json.", fa: "اپ تشخیص می‌دهد بک‌اند در دسترس است یا نه؛ بدون PHP همه‌چیز در localStorage ذخیره می‌شود و با PHP حساب‌ها و سفارش‌ها از طریق backend/data/*.json مشترک می‌شوند." } }
            ],
            architecture: [
                { en: "assets/js/: data.js, store.js, app.js, fx.js and music.js handle content, state and effects.", fa: "assets/js/: فایل‌های data.js، store.js، app.js، fx.js و music.js محتوا، وضعیت و جلوه‌ها را مدیریت می‌کنند." },
                { en: "admin/: a dedicated admin interface for menu prices and order statuses.", fa: "admin/: رابط اختصاصی ادمین برای قیمت‌های منو و وضعیت سفارش‌ها." },
                { en: "backend/: PHP API with config, JSON data files, router.php for local development and MIT-licensed code.", fa: "backend/: API پی‌اچ‌پی با تنظیمات، فایل‌های داده JSON، روتر محلی router.php و کد با مجوز MIT." }
            ],
            note: {
                en: "Honest note: the default admin credentials (admin / admin) are for demo use only and must be changed before any real deployment. The static GitHub Pages version has no real security boundary.",
                fa: "نکته صادقانه: اطلاعات ورود پیش‌فرض ادمین (admin / admin) فقط برای دمو است و قبل از هر استقرار واقعی باید عوض شود. نسخه استاتیک گیت‌هاب پیجز مرز امنیتی واقعی ندارد."
            }
        },
        {
            slug: "snake-play-nokia",
            repo: "snake_play_nokia_1",
            name: { en: "Snake Play Nokia", fa: "مار نوکیا" },
            tagline: { en: "A Nokia-style Snake game with five worlds, a Christmas edition, achievements and offline PWA support.", fa: "بازی مار نوکیایی با پنج دنیا، نسخه کریسمسی، دستاوردها و پشتیبانی آفلاین PWA." },
            category: "game", featured: false, order: 8, year: "2026", date: "2026-11-28", accent: "#22c55e",
            status: { en: "v2.1 · MIT licensed", fa: "نسخه ۲.۱ · مجوز MIT" },
            live: "https://kiyan-rahmati.github.io/snake_play_nokia_1/",
            tech: ["HTML5 Canvas", "CSS3", "Vanilla JavaScript", "Web Audio (synthesised)", "Service Worker", "PWA", "Node test runner"],
            overview: {
                en: "Snake Play Nokia is a love letter to the LCD brick phones of the nineties, rebuilt with modern canvas graphics, five unlockable worlds, bonus stars, thirteen achievements and a Christmas edition that adds festive palettes, snowfall and garland lights. It runs with zero dependencies and works offline once installed.",
                fa: "مار نوکیا نامه عاشقانه‌ای به گوشی‌های LCD دهه نود است که با گرافیک مدرن کنوس، پنج دنیای قابل باز شدن، ستاره‌های امتیازی، سیزده دستاورد و نسخه کریسمسی با پالت‌های جشن، بارش برف و چراغ‌های آویز بازسازی شده. بدون هیچ وابستگی اجرا می‌شود و پس از نصب، آفلاین کار می‌کند."
            },
            idea: {
                en: "The game logic lives in a pure engine.js module that knows nothing about the DOM, while the renderer, audio, input and UI are separate modules. That separation made it possible to unit-test every world for reachability and start-area safety with Node's built-in test runner — 32 tests, no installs needed.",
                fa: "منطق بازی در ماژول خالص engine.js زندگی می‌کند که هیچ چیزی از DOM نمی‌داند، در حالی که رندرر، صدا، ورودی و رابط کاربری ماژول‌های جداگانه‌اند. همین جداسازی امکان داد هر دنیا را با تست‌های واحد داخلی Node برای دسترسی‌پذیری و امنیت ناحیه شروع تست کنیم — ۳۲ تست، بدون نیاز به نصب چیزی."
            },
            role: { en: "Game design, engine architecture, canvas renderer, audio synthesis and UX", fa: "طراحی بازی، معماری موتور، رندرر کنوس، سنتز صدا و تجربه کاربری" },
            features: [
                { title: { en: "Five distinct worlds", fa: "پنج دنیای متمایز" }, text: { en: "Nokia Origins, Pixel Rush, Snake Maze, Neon Overdrive and Nokia Legend — each with its own palette, mechanics, maze layout and goal score.", fa: "نوکیا اوریجینز، پیکسل راش، مار مِیز، نئون اوردرایو و نوکیا لجند — هر کدام با پالت، مکانیک، چیدمان هزارتو و امتیاز هدف خودشان." } },
                { title: { en: "Christmas edition v2.1", fa: "نسخه کریسمسی ۲.۱" }, text: { en: "Festive worlds, snowfall, garland lights and a Classic Nokia toggle for players who prefer the original LCD look.", fa: "دنیاهای جشن، بارش برف، چراغ‌های آویز و کلید بازگشت به نوکیای کلاسیک برای کسانی که ظاهر LCD اصلی را ترجیح می‌دهند." } },
                { title: { en: "13 achievements & lifetime stats", fa: "۱۳ دستاورد و آمار همیشگی" }, text: { en: "High scores per world, lifetime statistics, profile, optional grid and vibration — all persisted in localStorage.", fa: "رکورد هر دنیا، آمار کل دوران، پروفایل، شبکه اختیاری و لرزش — همه در localStorage ذخیره می‌شوند." } },
                { title: { en: "Keyboard, swipe & D-pad", fa: "کیبورد، سوایپ و دی‌پد" }, text: { en: "Arrow keys or WASD, space to pause, touch swipes and an on-screen D-pad, plus synthesised sound effects with no audio files.", fa: "کلیدهای جهت یا WASD، فاصله برای توقف، سوایپ لمسی و دی‌پد روی صفحه، به‌همراه جلوه‌های صوتی سنتزشده بدون فایل صوتی." } }
            ],
            architecture: [
                { en: "js/engine.js: pure game logic returning events such as eat, bonus, die and win.", fa: "js/engine.js: منطق خالص بازی که رویدادهایی مثل eat، bonus، die و win برمی‌گرداند." },
                { en: "js/renderer.js, audio.js, input.js, achievements.js, ui.js and app.js: separate browser-facing concerns.", fa: "js/renderer.js، audio.js، input.js، achievements.js، ui.js و app.js: مسئولیت‌های مرورگری جدا از هم." },
                { en: "service-worker.js + manifest.webmanifest: offline cache and installable PWA; tests/ holds 32 unit tests.", fa: "service-worker.js + manifest.webmanifest: کش آفلاین و PWA قابل نصب؛ پوشه tests/ شامل ۳۲ تست واحد است." }
            ],
            note: {
                en: "Honest note: it is a finished, tested game rather than a commercial product. After changing any file you should bump CACHE in service-worker.js so installed copies update.",
                fa: "نکته صادقانه: این یک بازی کامل و تست‌شده است، نه یک محصول تجاری. بعد از تغییر هر فایل باید مقدار CACHE در service-worker.js را بالا ببری تا نسخه‌های نصب‌شده به‌روز شوند."
            }
        },
        {
            slug: "planner-vue",
            repo: "planner-vue.js-",
            name: { en: "Planner Vue.js", fa: "پلنر Vue.js" },
            tagline: { en: "A clean, reactive daily task planner built with Vue 3 and Vite.", fa: "برنامه‌ریز وظایف روزانه، تمیز و واکنشی با Vue 3 و Vite." },
            category: "frontend", featured: false, order: 9, year: "2026", date: "2026-12-16", accent: "#42b883",
            status: { en: "Vue 3 + Vite project", fa: "پروژه Vue 3 + Vite" },
            live: "",
            tech: ["Vue 3", "Vite", "JavaScript", "HTML5", "CSS3", "ESLint"],
            overview: {
                en: "Planner Vue.js is a focused task-management app: create tasks, mark them complete and remove them from a calm, responsive interface. It was built as a practical Vue project to demonstrate reusable components, reactive data handling and modern frontend tooling.",
                fa: "پلنر Vue.js یک اپلیکیشن متمرکز مدیریت کارهاست: کار بساز، انجام‌شده علامتش بزن و از رابطی آرام و ریسپانسیو حذفش کن. این پروژه به‌عنوان یک پروژه عملی Vue برای نمایش کامپوننت‌های قابل استفاده مجدد، مدیریت داده واکنشی و ابزارهای مدرن فرانت‌اند ساخته شده."
            },
            idea: {
                en: "Not every project needs a database. The goal here was to polish the fundamentals of a single-page app: component boundaries, local reactive state, a smooth add-complete-remove loop and a build setup with Vite, ESLint and production bundling.",
                fa: "هر پروژه‌ای به دیتابیس نیاز ندارد. هدف اینجا صیقل دادن پایه‌های یک اپ تک‌صفحه‌ای بود: مرزهای کامپوننت، وضعیت واکنشی محلی، چرخه روان افزودن-انجام-حذف و راه‌اندازی بیلد با Vite، ESLint و بسته‌بندی تولید."
            },
            role: { en: "Vue component design, state logic, styling and tooling", fa: "طراحی کامپوننت Vue، منطق وضعیت، استایل و ابزارها" },
            features: [
                { title: { en: "Create, complete, remove", fa: "ساختن، انجام دادن، حذف کردن" }, text: { en: "The core task loop is immediate and keyboard-friendly, with clear visual states for active and completed items.", fa: "چرخه اصلی کارها فوری و سازگار با کیبورد است، با حالت‌های بصری روشن برای کارهای فعال و انجام‌شده." } },
                { title: { en: "Component-based structure", fa: "ساختار کامپوننت‌محور" }, text: { en: "Reusable Vue components keep the template readable and make it easy to add due dates, filters or local persistence next.", fa: "کامپوننت‌های قابل استفاده مجدد Vue قالب را خوانا نگه می‌دارند و اضافه کردن تاریخ سررسید، فیلتر یا ذخیره محلی را برای بعد راحت می‌کنند." } },
                { title: { en: "Vite + ESLint workflow", fa: "جریان کاری Vite + ESLint" }, text: { en: "Fast dev server, production build, preview command and linting are configured out of the box.", fa: "سرور توسعه سریع، بیلد تولید، دستور پیش‌نمایش و لینت از همان ابتدا تنظیم شده‌اند." } }
            ],
            architecture: [
                { en: "Vue 3 single-file components with Vite as the build tool.", fa: "کامپوننت‌های تک‌فایلی Vue 3 با Vite به‌عنوان ابزار بیلد." },
                { en: "Scripts: npm run dev, npm run build, npm run preview and npm run lint.", fa: "اسکریپت‌ها: npm run dev، npm run build، npm run preview و npm run lint." }
            ],
            note: {
                en: "Honest note: this is a frontend learning project. Tasks live in memory for the session and there is no backend yet — local storage or an API would be the natural next step.",
                fa: "نکته صادقانه: این یک پروژه یادگیری فرانت‌اند است. کارها در حافظه همان نشست می‌مانند و هنوز بک‌اندی وجود ندارد — ذخیره محلی یا API قدم بعدی طبیعی خواهد بود."
            }
        },
        {
            slug: "csharp-learning",
            repo: "CSharp-Learning",
            name: { en: "C# Learning Journey", fa: "سفر یادگیری C#" },
            tagline: { en: "A public 36-day C# and .NET curriculum with theory, examples, exercises and runnable projects.", fa: "برنامه درسی عمومی ۳۶ روزه C# و .NET با تئوری، مثال، تمرین و پروژه‌های قابل اجرا." },
            category: "learning", featured: false, order: 10, year: "2026", date: "2026-11-22", accent: "#8b5cf6",
            status: { en: "36 lessons · complete curriculum", fa: "۳۶ درس · برنامه کامل" },
            live: "",
            tech: ["C#", ".NET", "Console Applications", "LINQ", "Async/Await", "JSON", "NuGet"],
            overview: {
                en: "CSharp-Learning is a structured study repository that documents my C# journey from the very first «Hello, World» to asynchronous programming, LINQ, records, file handling and two mini projects. Every lesson follows the same honest routine: read theory, predict outputs, run examples, solve exercises and debug the edge cases.",
                fa: "CSharp-Learning یک مخزن مطالعه ساخت‌یافته است که سفر C# من را از اولین «سلام دنیا» تا برنامه‌نویسی ناهمگام، LINQ، رکوردها، کار با فایل و دو پروژه کوچک مستند می‌کند. هر درس از همان روتین صادقانه پیروی می‌کند: تئوری را بخوان، خروجی را پیش‌بینی کن، مثال‌ها را اجرا کن، تمرین‌ها را حل کن و حالت‌های مرزی را دیباگ کن."
            },
            idea: {
                en: "I learn best when I can see progress and revisit my own explanations. Publishing the course forced me to write every idea clearly, include eight worked examples per day and leave debugging notes that explain not just what the fix was, but why the bug happened in the first place.",
                fa: "وقتی پیشرفت را ببینم و بتوانم توضیحات خودم را دوباره بخوانم، بهتر یاد می‌گیرم. انتشار این دوره مجبورم کرد هر ایده را شفاف بنویسم، هر روز هشت مثال حل‌شده بیاورم و یادداشت‌های دیباگی بگذارم که نه فقط راه‌حل، بلکه دلیل رخ دادن باگ را هم توضیح دهند."
            },
            role: { en: "Curriculum design, lesson writing, code examples, exercises and solutions", fa: "طراحی برنامه درسی، نوشتن درس‌ها، مثال‌های کد، تمرین‌ها و راه‌حل‌ها" },
            features: [
                { title: { en: "36 progressive days", fa: "۳۶ روز پیش‌رونده" }, text: { en: "From variables and operators to classes, inheritance, polymorphism, interfaces, generics, delegates, async/await and JSON serialization.", fa: "از متغیرها و عملگرها تا کلاس‌ها، ارث‌بری، چندریختی، اینترفیس‌ها، جنریک‌ها، دلیگیت‌ها، async/await و سریال‌سازی JSON." } },
                { title: { en: "A complete daily package", fa: "بسته کامل روزانه" }, text: { en: "Each day contains theory, eight examples, exercises, a challenge, a solution guide, debugging notes, output observations, references and a runnable console project.", fa: "هر روز شامل تئوری، هشت مثال، تمرین، چالش، راهنمای حل، یادداشت دیباگ، مشاهده خروجی، منابع و یک پروژه کنسولی قابل اجراست." } },
                { title: { en: "Two capstone projects", fa: "دو پروژه پایانی" }, text: { en: "Day 35 is an Expense Tracker and Day 36 is a Console Management App that brings collections, file handling, LINQ and clean structure together.", fa: "روز ۳۵ یک Expense Tracker و روز ۳۶ یک Console Management App است که کالکشن‌ها، کار با فایل، LINQ و ساختار تمیز را کنار هم می‌آورد." } }
            ],
            architecture: [
                { en: "One folder per day with theory, examples, practice, solutions and a runnable .NET console project.", fa: "یک پوشه برای هر روز شامل تئوری، مثال‌ها، تمرین، راه‌حل‌ها و یک پروژه کنسولی قابل اجرای .NET." },
                { en: "Run any lesson with dotnet run from its directory.", fa: "هر درس را با dotnet run از پوشه خودش اجرا کن." }
            ],
            note: {
                en: "Honest note: this is a learning-in-public repository, not a published course with videos. The notes are written for my future self first — which makes them refreshingly direct.",
                fa: "نکته صادقانه: این یک مخزن یادگیری علنی است، نه یک دوره منتشرشده با ویدیو. یادداشت‌ها اول برای خودِ آینده‌ام نوشته شده‌اند — و همین باعث می‌شود به‌طور خاصی رودست و مستقیم باشند."
            }
        },
        {
            slug: "neon-tab",
            repo: "firefox_test",
            name: { en: "Neon Tab", fa: "نئون تب" },
            tagline: { en: "A playful neon start page with a quiz gate, quests, XP levels and a tiny PHP verifier.", fa: "صفحه شروع نئونی بازیگوش با دروازه کوییز، مأموریت‌ها، سطح‌های XP و یک تأییدکننده کوچک PHP." },
            category: "frontend", featured: false, order: 11, year: "2026", date: "2026-11-15", accent: "#f472b6",
            status: { en: "Playable demo · offline fallback", fa: "دموی قابل اجرا · جایگزین آفلاین" },
            live: "https://kiyan-rahmati.github.io/firefox_test/",
            tech: ["HTML5", "CSS3", "Bootstrap 5", "Vanilla JavaScript", "PHP", "localStorage"],
            overview: {
                en: "Neon Tab turns the humble browser start page into a tiny game. Before reaching your shortcuts you pick a player name and beat a «Bot Buster» gate — three quiz rounds with three lives. After that there is a Google search box, five shortcut tiles, a live clock, a daily joke or quote and a quest list that rewards XP.",
                fa: "نئون تب صفحه شروع ساده مرورگر را به یک بازی کوچک تبدیل می‌کند. قبل از رسیدن به شورتکات‌ها باید اسم بازیکن را انتخاب کنی و «بات‌باستر» را شکست دهی — سه دور کوییز با سه جان. بعد از آن جعبه جستجوی گوگل، پنج کاشی شورتکات، ساعت زنده، جوک یا نقل‌قول روز و فهرست مأموریت‌هایی که XP می‌دهند در انتظار است."
            },
            idea: {
                en: "The fake «prove you are not a bot» check is deliberately playful: a tiny PHP endpoint checks hard-coded answers and is honest about not being real security. Without PHP, the game falls back to offline demo mode using answers stored in JavaScript, so it still works on GitHub Pages.",
                fa: "بررسی نمایشی «ثابت کن ربات نیستی» عمداً بازیگوشانه است: یک اندپوینت کوچک PHP پاسخ‌های ثابت را بررسی می‌کند و صادقانه می‌گوید امنیت واقعی نیست. بدون PHP، بازی با پاسخ‌های ذخیره‌شده در جاوااسکریپت به حالت دموی آفلاین برمی‌گردد و روی گیت‌هاب پیجز هم کار می‌کند."
            },
            role: { en: "Concept, game logic, UI, Bootstrap styling and PHP endpoint", fa: "ایده، منطق بازی، رابط کاربری، استایل Bootstrap و اندپوینت PHP" },
            features: [
                { title: { en: "Bot Buster quiz gate", fa: "دروازه کوییز بات‌باستر" }, text: { en: "Pick a player name, answer three rounds, protect three lives and unlock the start page.", fa: "اسم بازیکن را انتخاب کن، سه دور جواب بده، از سه جان محافظت کن و صفحه شروع را باز کن." } },
                { title: { en: "Start page essentials", fa: "ضروریات صفحه شروع" }, text: { en: "Google search, five shortcut tiles, live clock, daily joke/quote and a quest list.", fa: "جستجوی گوگل، پنج کاشی شورتکات، ساعت زنده، جوک/نقل‌قول روز و فهرست مأموریت‌ها." } },
                { title: { en: "XP, levels & persistence", fa: "XP، سطح و ذخیره‌سازی" }, text: { en: "Each completed quest gives +10 XP and every 50 XP levels you up; name, quests and XP are saved in localStorage.", fa: "هر مأموریت کامل‌شده ۱۰+ XP می‌دهد و هر ۵۰ XP یک سطح بالاتر می‌روی؛ نام، مأموریت‌ها و XP در localStorage ذخیره می‌شوند." } }
            ],
            architecture: [
                { en: "index.html, assets/css/style.css and assets/js/app.js hold the whole frontend.", fa: "index.html، assets/css/style.css و assets/js/app.js کل فرانت‌اند را در خود دارند." },
                { en: "api/verify.php checks answers server-side when PHP is available; OFFLINE_ANSWERS mirrors them in app.js.", fa: "api/verify.php وقتی PHP در دسترس باشد پاسخ‌ها را سمت سرور بررسی می‌کند؛ OFFLINE_ANSWERS همان‌ها را در app.js تکرار می‌کند." }
            ],
            note: {
                en: "Honest note: the PHP check is a playful demo and absolutely not real bot protection. Bootstrap and fonts are loaded from a CDN, so an internet connection is needed for the full look.",
                fa: "نکته صادقانه: بررسی PHP یک دموی بازیگوش است و اصلاً محافظت واقعی در برابر بات نیست. Bootstrap و فونت‌ها از CDN بارگذاری می‌شوند، پس برای ظاهر کامل به اینترنت نیاز است."
            }
        },
        {
            slug: "iran-search",
            repo: "iran_search",
            name: { en: "IranSearch", fa: "ایران‌سرچ" },
            tagline: { en: "An RTL Persian search dashboard and landing page built from a Figma direction.", fa: "داشبورد و لندینگ جستجوی فارسی راست‌به‌چپ، ساخته‌شده بر اساس یک طرح فیگما." },
            category: "webapp", featured: false, order: 12, year: "2026", date: "2026-11-08", accent: "#14b8a6",
            status: { en: "Frontend project · no build step", fa: "پروژه فرانت‌اند · بدون مرحله بیلد" },
            live: "https://kiyan-rahmati.github.io/iran_search/",
            tech: ["HTML5", "CSS3 (modular)", "Vanilla JavaScript", "RTL Layout", "localStorage"],
            overview: {
                en: "IranSearch is a Persian-first search landing page and dashboard: a responsive RTL interface with search tabs, a results toggle, profile controls, a live Persian clock and date, and persistent theme selection. It was implemented from a supplied Figma direction using modular CSS and JavaScript, with no framework or build step.",
                fa: "ایران‌سرچ یک لندینگ و داشبورد جستجوی فارسی‌محور است: رابطی ریسپانسیو و راست‌به‌چپ با تب‌های جستجو، کلید تغییر نمایش نتایج، کنترل‌های پروفایل، ساعت و تاریخ زنده فارسی و انتخاب پوسته ماندگار. این پروژه بر اساس یک طرح فیگما با CSS و جاوااسکریپت ماژولار و بدون فریمورک یا مرحله بیلد پیاده‌سازی شده."
            },
            idea: {
                en: "A good RTL interface is not just an LTR page flipped horizontally. IranSearch was an exercise in spacing, icon direction, Persian typography and component states that feel natural for Persian-speaking users, while still loading instantly from static files.",
                fa: "رابط راست‌به‌چپ خوب فقط یک صفحه چپ‌به‌راستِ برعکس‌شده نیست. ایران‌سرچ تمرینی در فاصله‌گذاری، جهت آیکون‌ها، تایپوگرافی فارسی و حالت‌های کامپوننتی بود که برای فارسی‌زبان‌ها طبیعی حس شوند و در همان حال از فایل‌های استاتیک فوری بارگذاری شوند."
            },
            role: { en: "Frontend implementation from design direction, RTL polish and interactivity", fa: "پیاده‌سازی فرانت‌اند از طرح، پرداخت راست‌به‌چپ و تعامل‌ها" },
            features: [
                { title: { en: "Search tabs & result toggle", fa: "تب‌های جستجو و تغییر نمایش نتایج" }, text: { en: "Switch between search scopes and flip how results are displayed without leaving the page.", fa: "بین دامنه‌های جستجو جابه‌جا شو و نحوه نمایش نتایج را بدون ترک صفحه عوض کن." } },
                { title: { en: "Live Persian clock & date", fa: "ساعت و تاریخ زنده فارسی" }, text: { en: "A real-time Persian calendar clock and date display keep the dashboard feeling alive.", fa: "ساعت و تاریخ زنده تقویم فارسی، داشبورد را زنده نگه می‌دارد." } },
                { title: { en: "Theme persistence & profile controls", fa: "ذخیره پوسته و کنترل‌های پروفایل" }, text: { en: "User preferences are remembered in the browser, and the layout stays responsive from mobile to desktop.", fa: "تنظیمات کاربر در مرورگر می‌ماند و چیدمان از موبایل تا دسکتاپ ریسپانسیو است." } }
            ],
            architecture: [
                { en: "index.html plus modular CSS and JavaScript files under assets/.", fa: "index.html به‌همراه فایل‌های CSS و JavaScript ماژولار در پوشه assets/." },
                { en: "No build step or framework dependency — open it directly or serve statically.", fa: "بدون مرحله بیلد یا وابستگی فریمورک — مستقیم بازش کن یا استاتیک سرو کن." }
            ],
            note: {
                en: "Honest note: IranSearch is a frontend interface implementation based on a provided Figma direction; search results and profile controls are UI demonstrations rather than a live search engine.",
                fa: "نکته صادقانه: ایران‌سرچ پیاده‌سازی رابط کاربری بر اساس یک طرح فیگما است؛ نتایج جستجو و کنترل‌های پروفایل نمایش رابط هستند، نه یک موتور جستجوی زنده."
            }
        },
        {
            slug: "kiyan-cart",
            repo: "kiyan-cart",
            name: { en: "Kiyan 3D Digital Card", fa: "کارت دیجیتال سه‌بعدی کیان" },
            tagline: { en: "A JSON-driven 3D digital business card with animated background and bilingual UI.", fa: "کارت ویزیت دیجیتال سه‌بعدی مبتنی بر JSON با پس‌زمینه متحرک و رابط دوزبانه." },
            category: "frontend", featured: false, order: 13, year: "2026", date: "2026-10-30", accent: "#60a5fa",
            status: { en: "Pure HTML/CSS/JS · GitHub Pages ready", fa: "HTML/CSS/JS خالص · آماده گیت‌هاب پیجز" },
            live: "https://kiyan-rahmati.github.io/kiyan-cart/",
            tech: ["HTML5", "CSS3 3D Transforms", "Vanilla JavaScript", "JSON", "Canvas background", "i18n JSON"],
            overview: {
                en: "Kiyan Cart is a compact 3D digital business card that anyone can host on GitHub Pages. Profile data lives in JSON files under data/, interface strings in lang/ and the animated background in js/bg.js — so adding another person is as simple as copying one JSON file.",
                fa: "کارت دیجیتال کیان یک کارت ویزیت سه‌بعدی جمع‌وجور است که هر کسی می‌تواند روی گیت‌هاب پیجز میزبانی کند. داده پروفایل در فایل‌های JSON پوشه data/، متن‌های رابط در lang/ و پس‌زمینه متحرک در js/bg.js قرار دارند — بنابراین اضافه کردن یک نفر دیگر فقط کپی کردن یک فایل JSON است."
            },
            idea: {
                en: "Paper business cards get lost; link trees all look the same. This project explores a middle ground: a small, self-contained card with depth, motion, tech chips, project links and social buttons, driven entirely by editable data files.",
                fa: "کارت ویزیت کاغذی گم می‌شود؛ درخت لینک‌ها هم همه شبیه هم‌اند. این پروژه دنبال نقطه میانی است: کارتی کوچک و خودکفا با عمق، حرکت، برچسب‌های تکنولوژی، لینک پروژه‌ها و دکمه‌های شبکه‌های اجتماعی که کاملاً با فایل‌های داده قابل ویرایش اداره می‌شود."
            },
            role: { en: "Design, 3D interaction, data structure and animated background", fa: "طراحی، تعامل سه‌بعدی، ساختار داده و پس‌زمینه متحرک" },
            features: [
                { title: { en: "Data-driven profiles", fa: "پروفایل‌های داده‌محور" }, text: { en: "The default route reads data/kiyan.json; ?p=name loads another profile file without touching the code.", fa: "مسیر پیش‌فرض data/kiyan.json را می‌خواند؛ ?p=name بدون دست زدن به کد، فایل پروفایل دیگری را بارگذاری می‌کند." } },
                { title: { en: "3D card & animated background", fa: "کارت سه‌بعدی و پس‌زمینه متحرک" }, text: { en: "CSS 3D transforms give the card depth while js/bg.js paints a calm animated background behind it.", fa: "ترنسفورم‌های سه‌بعدی CSS به کارت عمق می‌دهند و js/bg.js پس‌زمینه متحرک آرامی پشت آن می‌کشد." } },
                { title: { en: "Bilingual & editable", fa: "دوزبانه و قابل ویرایش" }, text: { en: "UI strings are separated into lang/*.json and empty links are hidden automatically, so the card can be reused for events or teams.", fa: "متن‌های رابط در lang/*.json جدا شده‌اند و لینک‌های خالی خودکار پنهان می‌شوند تا کارت برای رویدادها یا تیم‌ها قابل استفاده مجدد باشد." } }
            ],
            architecture: [
                { en: "data/*.json: profile text, phone, links, tech chips, projects.", fa: "data/*.json: متن پروفایل، تلفن، لینک‌ها، برچسب‌های تکنولوژی و پروژه‌ها." },
                { en: "lang/*.json: interface translations; js/bg.js: animated background; assets/img/kiyan.jpg: optional photo.", fa: "lang/*.json: ترجمه‌های رابط؛ js/bg.js: پس‌زمینه متحرک؛ assets/img/kiyan.jpg: عکس اختیاری." }
            ],
            note: {
                en: "Honest note: because the card loads JSON through AJAX, double-clicking index.html will not work — serve the folder with any static server or GitHub Pages.",
                fa: "نکته صادقانه: چون کارت JSON را با AJAX بارگذاری می‌کند، دابل‌کلیک روی index.html کار نمی‌کند — پوشه را با یک سرور استاتیک یا گیت‌هاب پیجز سرو کن."
            }
        },
        {
            slug: "number-guessing-game",
            repo: "Number_Guessing_Game",
            name: { en: "Number Guessing Game", fa: "بازی حدس عدد" },
            tagline: { en: "A Python command-line game with four difficulty levels, score tracking and pytest tests.", fa: "بازی خط فرمان پایتون با چهار سطح دشواری، امتیازشماری و تست‌های pytest." },
            category: "learning", featured: false, order: 14, year: "2026", date: "2026-10-22", accent: "#facc15",
            status: { en: "Python 3.11 · pytest", fa: "Python 3.11 · pytest" },
            live: "",
            tech: ["Python 3.11", "Random", "CLI", "pytest"],
            overview: {
                en: "A classic beginner game done properly: choose a difficulty, receive five attempts to guess a random number, get «too high / too low» hints, earn points for correct answers, then choose whether to play another round. The code is split into game logic and automated tests.",
                fa: "یک بازی کلاسیک مبتدیانه که درست انجام شده: سطح دشواری را انتخاب کن، پنج تلاش برای حدس یک عدد تصادفی داشته باش، راهنمایی «بزرگ‌تر / کوچک‌تر» بگیر، برای جواب درست امتیاز بگیر و بعد انتخاب کن دور بعدی بازی کنی یا نه. کد به منطق بازی و تست‌های خودکار تقسیم شده."
            },
            idea: {
                en: "The interesting part is not the game — it is the testing habit. Test_Main.py checks that each difficulty generates numbers inside its range, that invalid levels return None, and that is_answer correctly recognises right and wrong guesses.",
                fa: "بخش جالب ماجرا خود بازی نیست — عادت تست کردن است. فایل Test_Main.py بررسی می‌کند هر سطح دشواری عددی در بازه خودش تولید کند، سطح نامعتبر None برگرداند و تابع is_answer حدس درست و غلط را درست تشخیص دهد."
            },
            role: { en: "Game logic, CLI flow and unit tests", fa: "منطق بازی، جریان خط فرمان و تست‌های واحد" },
            features: [
                { title: { en: "Four difficulty levels", fa: "چهار سطح دشواری" }, text: { en: "Easy (0–10), Medium (0–100), Hard (0–1000) and the delightfully chaotic Iran mode (−1000 to 1000).", fa: "آسان (۰ تا ۱۰)، متوسط (۰ تا ۱۰۰)، سخت (۰ تا ۱۰۰۰) و حالت به‌طرز دلپذیری آشفته «ایران» (۱۰۰۰− تا ۱۰۰۰)." } },
                { title: { en: "Five attempts & scoring", fa: "پنج تلاش و امتیاز" }, text: { en: "Each wrong guess narrows the search and reveals the answer after five tries; correct guesses increase the score across rounds.", fa: "هر حدس اشتباه بازه را محدودتر می‌کند و پس از پنج تلاش جواب رو می‌شود؛ حدس‌های درست در طول دورها امتیاز را بالا می‌برند." } },
                { title: { en: "Tested functions", fa: "توابع تست‌شده" }, text: { en: "generate(level), is_answer(rand_num, guess) and main() are separated, with pytest covering ranges, invalid input and comparison logic.", fa: "توابع generate(level)، is_answer(rand_num, guess) و main() جدا شده‌اند و pytest بازه‌ها، ورودی نامعتبر و منطق مقایسه را پوشش می‌دهد." } }
            ],
            architecture: [
                { en: "Main.py: game logic and interactive loop; Test_Main.py: automated tests with pytest.", fa: "Main.py: منطق بازی و حلقه تعاملی؛ Test_Main.py: تست‌های خودکار با pytest." },
                { en: "Run tests with pytest Test_Main.py; requires Python 3.11 and pytest.", fa: "اجرای تست‌ها با pytest Test_Main.py؛ نیازمند Python 3.11 و pytest." }
            ],
            note: {
                en: "Honest note: this repository is a fork used as a Python practice exercise. It is small on purpose — the goal was functions, loops, conditionals, exception handling and a first taste of unit testing.",
                fa: "نکته صادقانه: این مخزن یک فورک است که به‌عنوان تمرین پایتون استفاده شده. عمداً کوچک است — هدف، توابع، حلقه‌ها، شرط‌ها، مدیریت خطا و اولین تجربه تست واحد بود."
            }
        },
        {
            slug: "github-profile",
            repo: "kiyan-rahmati",
            name: { en: "GitHub Profile — Terminal README", fa: "پروفایل گیت‌هاب — ریدمی ترمینالی" },
            tagline: { en: "An animated, hacker-green profile README with custom SVG art and a contribution snake.", fa: "ریدمی پروفایل متحرک با تم سبز هکری، آرت SVG اختصاصی و مار نمودار مشارکت." },
            category: "learning", featured: false, order: 15, year: "2026", date: "2026-12-19", accent: "#00ff9c",
            status: { en: "Live on GitHub · automated assets", fa: "زنده در گیت‌هاب · دارایی‌های خودکار" },
            live: "https://github.com/kiyan-rahmati",
            tech: ["Markdown", "SVG", "GitHub Actions", "Shields.io", "Readme Stats", "YAML"],
            overview: {
                en: "My GitHub profile README is a small front-end project hidden in plain sight. Instead of a plain list of links, visitors land on an animated terminal banner, a custom neofetch-style card, a YAML stack overview, live GitHub statistics and a Snake game that eats my contribution graph.",
                fa: "ریدمی پروفایل گیت‌هابم یک پروژه کوچک فرانت‌اند است که جلوی چشم همه پنهان شده. به‌جای یک فهرست ساده لینک، بازدیدکننده با یک بنر ترمینالی متحرک، کارت نئوفچ اختصاصی، نمای کلی استک به‌صورت YAML، آمار زنده گیت‌هاب و بازی ماری که نمودار مشارکت را می‌خورد روبه‌رو می‌شود."
            },
            idea: {
                en: "The profile is written the way I think: in terminal commands. `$ whoami`, `$ cat /etc/stack`, `$ git status`, `$ ls ~/interests` and `$ connect` tell my story in a format other developers immediately recognise. The neon-green-on-dark palette nods to the hacker aesthetic while staying readable.",
                fa: "پروفایل همان‌طور نوشته شده که فکر می‌کنم: با دستورهای ترمینال. `$ whoami`، `$ cat /etc/stack`، `$ git status`، `$ ls ~/interests` و `$ connect` داستانم را در قالبی تعریف می‌کنند که توسعه‌دهنده‌های دیگر فوراً می‌شناسند. پالت سبز نئونی روی تیره به زیبایی‌شناسی هکری ادای دین می‌کند و در همان حال خوانا می‌ماند."
            },
            role: { en: "Concept, SVG artwork, README copy, workflow automation", fa: "ایده، آرت‌ورک SVG، متن ریدمی و خودکارسازی ورک‌فلو" },
            features: [
                { title: { en: "Custom animated SVG banner", fa: "بنر SVG متحرک اختصاصی" }, text: { en: "assets/hero.svg, divider.svg and neofetch.svg are hand-built to make the profile feel like a tiny terminal window.", fa: "فایل‌های assets/hero.svg، divider.svg و neofetch.svg دست‌ساز هستند تا پروفایل مثل یک پنجره ترمینال کوچک حس شود." } },
                { title: { en: "Live stats & streak cards", fa: "کارت‌های آمار و استریک زنده" }, text: { en: "GitHub Readme Stats, top languages and streak stats are themed to match the neon-green palette.", fa: "کارت‌های GitHub Readme Stats، پرکاربردترین زبان‌ها و آمار استریک با پالت سبز نئونی هماهنگ شده‌اند." } },
                { title: { en: "Contribution snake via Actions", fa: "مار مشارکت با Actions" }, text: { en: "A GitHub Actions workflow regenerates the snake SVG from my contribution graph so the profile updates itself.", fa: "یک ورک‌فلو GitHub Actions نمودار SVG مار را از گراف مشارکتم بازتولید می‌کند تا پروفایل خودش به‌روز شود." } }
            ],
            architecture: [
                { en: "README.md drives the profile; assets/ stores custom SVG artwork; .github/workflows/snake.yml regenerates the snake.", fa: "README.md پروفایل را اداره می‌کند؛ assets/ آرت‌ورک SVG اختصاصی را نگه می‌دارد؛ .github/workflows/snake.yml مار را بازتولید می‌کند." },
                { en: "Third-party cards: github-readme-stats, github-readme-streak-stats and readme-typing-svg.", fa: "کارت‌های شخص ثالث: github-readme-stats، github-readme-streak-stats و readme-typing-svg." }
            ],
            note: {
                en: "Honest note: stats cards depend on public third-party services, so they may occasionally rate-limit or render slowly. The custom SVG assets and snake workflow stay fully under my control.",
                fa: "نکته صادقانه: کارت‌های آمار به سرویس‌های عمومی شخص ثالث وابسته‌اند و ممکن است گاهی محدودیت نرخ یا کندی داشته باشند. دارایی‌های SVG اختصاصی و ورک‌فلوی مار کاملاً در کنترل خودم هستند."
            }
        },
        {
            slug: "music-player",
            repo: "music-player",
            name: { en: "Persian Music Player UI", fa: "رابط موزیک‌پلیر فارسی" },
            tagline: { en: "A Persian-language music player interface experiment with custom fonts and a dedicated theme folder.", fa: "آزمایش رابط موزیک‌پلیر فارسی با فونت‌های اختصاصی و پوشه پوسته جداگانه." },
            category: "frontend", featured: false, order: 16, year: "2026", date: "2026-10-12", accent: "#c084fc",
            status: { en: "HTML/CSS interface experiment", fa: "آزمایش رابط HTML/CSS" },
            live: "",
            tech: ["HTML5", "CSS3", "Persian Web Fonts", "RTL"],
            overview: {
                en: "A compact Persian music-player interface created as a layout and typography exercise. The repository includes a themed CSS folder and several Persian fonts — Bahman, Dana, Kalameh and Vazirmatn — to explore how a right-to-left media player should look and feel.",
                fa: "یک رابط جمع‌وجور موزیک‌پلیر فارسی که به‌عنوان تمرین چیدمان و تایپوگرافی ساخته شده. مخزن شامل یک پوشه CSS پوسته‌بندی‌شده و چند فونت فارسی — بهمن، دانا، کلمه و وزیرمتن — است تا بررسی کنیم یک مدیاپلیر راست‌به‌چپ چطور باید دیده شود و حس شود."
            },
            idea: {
                en: "Album art, track info and playback controls are simple elements, which makes them a perfect canvas for practising spacing, hierarchy, hover states and font pairing in Persian. It is an early experiment rather than a finished player with audio logic — a snapshot of me exploring visual design.",
                fa: "کاور آلبوم، اطلاعات آهنگ و کنترل‌های پخش عناصر ساده‌ای هستند و همین آن‌ها را بوم مناسبی برای تمرین فاصله‌گذاری، سلسله‌مراتب، حالت‌های هاور و جفت‌کردن فونت فارسی می‌کند. این یک آزمایش اولیه است، نه یک پلیر کامل با منطق صدا — تصویری از کاوش من در طراحی بصری."
            },
            role: { en: "Visual design, layout and typography", fa: "طراحی بصری، چیدمان و تایپوگرافی" },
            features: [
                { title: { en: "Persian-first typography", fa: "تایپوگرافی فارسی‌محور" }, text: { en: "Four Persian font families are bundled to compare weights and moods for titles, metadata and controls.", fa: "چهار خانواده فونت فارسی برای مقایسه وزن‌ها و حال‌وهوا در عنوان‌ها، متادیتا و کنترل‌ها همراه پروژه است." } },
                { title: { en: "Theme folder structure", fa: "ساختار پوشه پوسته" }, text: { en: "Styles live under themes/dufaults/css, hinting at a multi-theme setup where a different look can be swapped in.", fa: "استایل‌ها زیر themes/dufaults/css قرار دارند که به یک ساختار چندپوسته اشاره دارد و می‌توان ظاهر دیگری جایگزین کرد." } },
                { title: { en: "RTL media layout", fa: "چیدمان رسانه‌ای راست‌به‌چپ" }, text: { en: "The player explores how artwork, track details and controls arrange themselves naturally for Persian readers.", fa: "پلیر بررسی می‌کند کاور، جزئیات آهنگ و کنترل‌ها چطور برای خواننده فارسی‌زبان به‌طور طبیعی کنار هم قرار بگیرند." } }
            ],
            architecture: [
                { en: "index.html, themes/dufaults/css/style.css, fonts and images inside the Persian-named project folder.", fa: "index.html، themes/dufaults/css/style.css، فونت‌ها و تصاویر در پوشه پروژه با نام فارسی." },
                { en: "Images are stored under موزیک پلیر/images and the fonts under themes/dufaults/fonts.", fa: "تصاویر در موزیک پلیر/images و فونت‌ها در themes/dufaults/fonts نگهداری می‌شوند." }
            ],
            note: {
                en: "Honest note: this is an interface experiment without real audio playback logic. It is included here because small visual studies are part of how I learn — and because every portfolio deserves a little music.",
                fa: "نکته صادقانه: این یک آزمایش رابط بدون منطق واقعی پخش صداست. اینجا آورده شده چون مطالعات بصری کوچک بخشی از مسیر یادگیری من هستند — و چون هر نمونه‌کاری به کمی موسیقی نیاز دارد."
            }
        },
        {
            slug: "support-rocket",
            repo: "support-rocket-",
            name: { en: "Rocket Support Widget", fa: "ویجت پشتیبانی راکت" },
            tagline: { en: "A friendly chat-consultation popup for an educational website, built with pure HTML and CSS.", fa: "پاپ‌آپ دوستانه مشاوره چت برای یک وب‌سایت آموزشی، ساخته‌شده با HTML و CSS خالص." },
            category: "frontend", featured: false, order: 17, year: "2026", date: "2026-10-05", accent: "#fb7185",
            status: { en: "Small UI component", fa: "کامپوننت کوچک رابط کاربری" },
            live: "",
            tech: ["HTML5", "CSS3", "RTL"],
            overview: {
                en: "A small, focused UI exercise: a chat-style consultation popup for the Rocket educational website. It greets visitors, explains that the team is available to help with course questions and offers a clear «Start chat» call to action.",
                fa: "یک تمرین کوچک و متمرکز رابط کاربری: پاپ‌آپ مشاوره به سبک چت برای وب‌سایت آموزشی راکت. به بازدیدکننده سلام می‌کند، توضیح می‌دهد تیم برای پاسخ به سؤال‌های دوره‌ها آماده است و یک دکمه واضح «شروع گفتگو» ارائه می‌دهد."
            },
            idea: {
                en: "Support widgets are often the first human moment on a website. This tiny project was about getting the hierarchy right in a very small space: a warm header, a short useful message and one obvious action — all in RTL and without a single line of JavaScript.",
                fa: "ویجت‌های پشتیبانی اغلب اولین لحظه انسانی یک وب‌سایت هستند. این پروژه کوچک درباره درست کردن سلسله‌مراتب در فضایی بسیار کم بود: یک هدر گرم، یک پیام کوتاه و مفید و یک اقدام واضح — همه راست‌به‌چپ و بدون حتی یک خط جاوااسکریپت."
            },
            role: { en: "UI design and CSS styling", fa: "طراحی رابط و استایل CSS" },
            features: [
                { title: { en: "Chat popup anatomy", fa: "آناتومی پاپ‌آپ چت" }, text: { en: "Header, message body and footer action are clearly separated for quick scanning.", fa: "هدر، بدنه پیام و اکشن پایین برای مرور سریع به‌روشنی از هم جدا شده‌اند." } },
                { title: { en: "Pure CSS, zero dependencies", fa: "CSS خالص، بدون وابستگی" }, text: { en: "Two files — index.html and style.css — are all it takes to drop the widget into a page.", fa: "فقط دو فایل — index.html و style.css — برای قرار دادن ویجت در یک صفحه کافی است." } }
            ],
            architecture: [
                { en: "index.html holds the semantic popup markup; style.css handles all presentation.", fa: "index.html شامل نشانه‌گذاری معنایی پاپ‌آپ و style.css مسئول کل ظاهر است." }
            ],
            note: {
                en: "Honest note: this is a static visual component, not a connected live-chat service. It was an early layout exercise and is kept as a reminder that small things still deserve care.",
                fa: "نکته صادقانه: این یک کامپوننت بصری استاتیک است، نه سرویس چت زنده متصل. یک تمرین اولیه چیدمان بود و نگه داشته شده تا یادآوری باشد که چیزهای کوچک هم ارزش دقت دارند."
            }
        },
        {
            slug: "kiyan-portfolio",
            repo: "kiyan-rahmati.github.io",
            name: { en: "Kiyan Portfolio v2", fa: "پورتفولیوی کیان نسخه ۲" },
            tagline: { en: "This very website: a bilingual, multi-page portfolio with seven themes, four designs and cursor-reactive shadows.", fa: "همین وب‌سایت: پورتفولیوی دوزبانه و چندصفحه‌ای با هفت پوسته، چهار طراحی و سایه‌های متحرک با موس." },
            category: "frontend", featured: false, order: 18, year: "2026", date: "2026-12-20", accent: "#3b82f6",
            status: { en: "Live · vanilla HTML, CSS & JS", fa: "زنده · HTML، CSS و JS خالص" },
            live: "https://kiyan-rahmati.github.io/",
            tech: ["HTML5", "CSS3", "Vanilla JavaScript", "GitHub REST API", "localStorage", "Web Accessibility"],
            overview: {
                en: "The site you are reading is itself one of my projects. It replaces the first single-theme portfolio with a content-rich, bilingual experience: home, about, projects, project case studies, skills, journey, notes, article pages, contact and a design studio — all generated from structured JavaScript data and hosted for free on GitHub Pages.",
                fa: "سایتی که الان می‌خوانی خودش یکی از پروژه‌های من است. این نسخه، پورتفولیوی اولیه تک‌پوسته را با یک تجربه غنی و دوزبانه جایگزین می‌کند: خانه، درباره من، پروژه‌ها، مطالعه موردی پروژه‌ها، مهارت‌ها، مسیر، یادداشت‌ها، صفحه مقاله، تماس و استودیو طراحی — همه تولیدشده از داده ساخت‌یافته جاوااسکریپت و میزبانی‌شده به‌صورت رایگان روی گیت‌هاب پیجز."
            },
            idea: {
                en: "The brief was simple to say and fun to build: make it lively, make it bilingual, give it seven colour themes (four light, three dark), four genuinely different designs and shadows that move with the visitor’s cursor — dark purple in dark themes, blue in light themes. Hover a card and watch its shadow lean toward your pointer.",
                fa: "خواسته ساده بود اما ساختنش لذت‌بخش: شاد و پرانرژی، دوزبانه، با هفت پوسته رنگی (چهار روشن، سه تیره)، چهار طراحی واقعاً متفاوت و سایه‌هایی که با حرکت موس جابه‌جا می‌شوند — بنفش تیره در پوسته‌های تاریک و آبی در پوسته‌های روشن. روی یک کارت هاور کن و ببین سایه‌اش چطور به سمت نشانگر خم می‌شود."
            },
            role: { en: "Content, UX, visual design, frontend development and testing", fa: "محتوا، تجربه کاربری، طراحی بصری، توسعه فرانت‌اند و تست" },
            features: [
                { title: { en: "7 themes × 4 designs", fa: "۷ پوسته × ۴ طراحی" }, text: { en: "Twenty-eight combinations: Aurora Glass, Editorial Ink, Bento Pop and Terminal Mode, each with four white and three dark palettes.", fa: "بیست‌وهشت ترکیب: شیشه‌ای آرورا، مجله ادیتوریال، بنتو پاپ و حالت ترمینال، هر کدام با چهار پالت روشن و سه پالت تیره." } },
                { title: { en: "Cursor-reactive glow & shadows", fa: "درخشش و سایه واکنشی به موس" }, text: { en: "A smoothed spotlight, parallax orbs and per-card directional shadows track the pointer — purple in dark mode, blue in light mode.", fa: "یک نورافکن نرم، گوی‌های پارالاکس و سایه‌های جهت‌دار هر کارت نشانگر را دنبال می‌کنند — بنفش در حالت تاریک، آبی در حالت روشن." } },
                { title: { en: "Bilingual RTL/LTR pages", fa: "صفحه‌های دوزبانه راست‌به‌چپ و چپ‌به‌راست" }, text: { en: "Every page, project and note exists in Persian and English with direction-aware layout, saved language and instant switching.", fa: "هر صفحه، پروژه و یادداشت به فارسی و انگلیسی با چیدمان جهت‌آگاه، زبان ذخیره‌شده و جابه‌جایی فوری موجود است." } },
                { title: { en: "Global search & live GitHub data", fa: "جستجوی سراسری و داده زنده گیت‌هاب" }, text: { en: "Ctrl/⌘+K searches pages, projects, notes and skills; star counts and repository stats sync from the GitHub REST API with an offline fallback.", fa: "Ctrl/⌘+K صفحه‌ها، پروژه‌ها، یادداشت‌ها و مهارت‌ها را جستجو می‌کند؛ تعداد ستاره و آمار مخازن با API گیت‌هاب همگام می‌شود و در نبود اینترنت داده جایگزین دارد." } }
            ],
            architecture: [
                { en: "js/boot.js applies saved language, theme and design before first paint — no flash of the wrong look.", fa: "js/boot.js زبان، پوسته و طراحی ذخیره‌شده را پیش از اولین رنگ‌آمیزی اعمال می‌کند — بدون پرش ظاهر اشتباه." },
                { en: "js/data-core.js, data-projects.js and data-content.js hold bilingual structured content; core.js builds the shell and interactions; pages.js renders each page.", fa: "فایل‌های js/data-core.js، data-projects.js و data-content.js محتوای ساخت‌یافته دوزبانه را نگه می‌دارند؛ core.js پوسته و تعامل‌ها را می‌سازد؛ pages.js هر صفحه را رندر می‌کند." },
                { en: "css/tokens.css defines the themes and designs; base.css, components.css, designs.css and responsive.css handle layout and polish.", fa: "css/tokens.css پوسته‌ها و طراحی‌ها را تعریف می‌کند؛ base.css، components.css، designs.css و responsive.css چیدمان و پرداخت نهایی را انجام می‌دهند." }
            ],
            note: {
                en: "Honest note: the contact form has no server and opens a pre-filled email draft instead. All content is curated from my public GitHub repositories and profiles, and the team studio facts come from the ARTAX DEV repository.",
                fa: "نکته صادقانه: فرم تماس سرور ندارد و به‌جای آن پیش‌نویس ایمیل آماده باز می‌کند. همه محتوا از مخازن عمومی گیت‌هاب و پروفایل‌های من گردآوری شده و اطلاعات استودیوی ARTAX DEV از مخزن همان پروژه آمده است."
            }
        }
    ];

    D.projects.sort(function (a, b) { return a.order - b.order; });

    D.getProject = function (slug) {
        for (var i = 0; i < D.projects.length; i++) {
            if (D.projects[i].slug === slug) return D.projects[i];
        }
        return null;
    };
})(window.KIYAN_DATA);
