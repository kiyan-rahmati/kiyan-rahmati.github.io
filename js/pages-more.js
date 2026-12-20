/* =========================================================
   Kiyan Rahmati Portfolio — Inner page renderers
   projects, project case study, skills, journey, notes, article, designs
========================================================= */
(function () {
    "use strict";

    var D = window.KIYAN_DATA;
    var P = window.KiyanPages;
    if (!P) return;
    var H = P.helpers;
    var t = H.t, esc = H.esc, icon = H.icon, url = H.url, asset = H.asset, ext = H.ext;
    var projectUrl = H.projectUrl, articleUrl = H.articleUrl, fmtDate = H.fmtDate, fmtDateShort = H.fmtDateShort;
    function K() { return window.Kiyan; }
    function isFa() { return K().state.lang === "fa"; }
    function bi(en, fa) { return isFa() ? fa : en; }

    /* ---------------------------------------------------------
       Shared: GitHub status strip
    --------------------------------------------------------- */
    function ghBanner(extra) {
        return '<div class="gh-banner reveal">' +
            H.githubStatusPill() +
            '<span class="gh-meta"><strong data-gh-count>18</strong> ' + esc(bi("public repositories", "مخزن عمومی")) + " · " +
            '<span data-gh-total-stars>—</span> ' + esc(bi("stars synced", "ستاره همگام‌شده")) + "</span>" +
            (extra || "") +
            '<button class="btn btn-ghost btn-sm gh-refresh" type="button" data-action="github-refresh" data-gh-refresh>' + icon("refresh", "icon-sm") + esc(bi("Refresh", "به‌روزرسانی")) + "</button>" +
        "</div>";
    }

    /* =========================================================
       PROJECTS (filterable index)
    ========================================================= */
    var projState = { q: "", cat: "all", sort: "featured" };
    var ghListenerBound = false;

    function sortProjects(list) {
        var arr = list.slice();
        var s = projState.sort;
        if (s === "newest") arr.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        else if (s === "az") arr.sort(function (a, b) { return t(a.name).localeCompare(t(b.name)); });
        else if (s === "stars") {
            arr.sort(function (a, b) {
                var ga = window.KiyanGithub ? window.KiyanGithub.getRepo(a.repo) : null;
                var gb = window.KiyanGithub ? window.KiyanGithub.getRepo(b.repo) : null;
                return ((gb && gb.stars) || 0) - ((ga && ga.stars) || 0) || a.order - b.order;
            });
        } else {
            arr.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.order - b.order; });
        }
        return arr;
    }

    function renderProjectGrid() {
        var grid = document.getElementById("projects-grid");
        if (!grid) return;
        var q = projState.q.trim().toLowerCase();
        var terms = q.split(/\s+/).filter(Boolean);
        var list = D.projects.filter(function (p) {
            if (projState.cat !== "all" && p.category !== projState.cat) return false;
            if (!terms.length) return true;
            var hay = [p.name.en, p.name.fa, p.tagline.en, p.tagline.fa, p.repo, p.category, p.tech.join(" "), p.overview.en, p.overview.fa].join(" ").toLowerCase();
            return terms.every(function (term) { return hay.indexOf(term) !== -1; });
        });
        list = sortProjects(list);
        var count = document.getElementById("projects-count");
        if (count) count.textContent = String(list.length);
        if (!list.length) {
            grid.innerHTML = '<div class="projects-empty card card-pad"><span class="icon-badge">' + icon("search") + "</span>" +
                "<h3>" + esc(bi("No projects matched that filter.", "هیچ پروژه‌ای با این فیلتر پیدا نشد.")) + "</h3>" +
                "<p>" + esc(bi("Try a different keyword, or clear the filters to see all 18 repositories.", "کلیدواژه دیگری امتحان کن یا فیلترها را پاک کن تا هر ۱۸ مخزن را ببینی.")) + "</p>" +
                '<button class="btn btn-secondary" type="button" data-proj-clear>' + icon("refresh", "icon-sm") + esc(bi("Clear filters", "پاک کردن فیلترها")) + "</button></div>";
        } else {
            grid.innerHTML = list.map(function (p, i) { return H.projectCard(p, i); }).join("");
        }
        var chips = document.querySelectorAll("[data-proj-cat]");
        chips.forEach(function (chip) {
            var active = chip.getAttribute("data-proj-cat") === projState.cat;
            chip.classList.toggle("active", active);
            chip.setAttribute("aria-pressed", String(active));
        });
        if (window.Kiyan && window.Kiyan.afterRender) window.Kiyan.afterRender(true);
    }

    function bindProjects() {
        var toolbar = document.getElementById("proj-toolbar");
        if (!toolbar) return;
        if (toolbar.getAttribute("data-bound") === "1") { renderProjectGrid(); return; }
        toolbar.setAttribute("data-bound", "1");
        var search = document.getElementById("proj-search");
        var sort = document.getElementById("proj-sort");
        if (search) {
            search.value = projState.q;
            search.addEventListener("input", function () { projState.q = search.value; renderProjectGrid(); });
        }
        if (sort) {
            sort.value = projState.sort;
            sort.addEventListener("change", function () { projState.sort = sort.value; renderProjectGrid(); });
        }
        var onProjClick = function (event) {
            var chip = event.target.closest ? event.target.closest("[data-proj-cat]") : null;
            if (chip) { projState.cat = chip.getAttribute("data-proj-cat"); renderProjectGrid(); }
            if (event.target.closest && event.target.closest("[data-proj-clear]")) {
                projState.q = ""; projState.cat = "all"; projState.sort = "featured";
                search.value = ""; sort.value = "featured";
                renderProjectGrid();
            }
        };
        toolbar.addEventListener("click", onProjClick);
        var projGrid = document.getElementById("projects-grid");
        if (projGrid) projGrid.addEventListener("click", onProjClick);
        if (!ghListenerBound) {
            ghListenerBound = true;
            document.addEventListener("kiyan:github-applied", function () {
                if (projState.sort === "stars" && document.getElementById("projects-grid")) renderProjectGrid();
            });
        }
        renderProjectGrid();
    }
    P.binders.projects = bindProjects;

    P.renderers.projects = function () {
        var intro = D.projectsIntro;
        var hero = H.pageHero({
            label: intro.label, title: intro.title, lead: intro.lead,
            aside: {
                quote: bi("Eighteen public repositories, each with a story, a stack and an honest note.", "هجده مخزن عمومی؛ هر کدام با یک داستان، یک استک و یک نکته صادقانه."),
                meta: [bi("18 projects", "۱۸ پروژه"), bi("6 categories", "۶ دسته"), bi("2026", "۲۰۲۶"), "GitHub API"]
            }
        });
        var chips = D.categories.map(function (c) {
            return '<button class="filter-chip' + (c.id === "all" ? " active" : "") + '" type="button" data-proj-cat="' + c.id + '" aria-pressed="' + (c.id === "all") + '">' + esc(t(c.name)) + "</button>";
        }).join("");
        var toolbar =
            '<section class="section-tight" style="padding-top:18px"><div class="container">' +
                ghBanner() +
                '<div class="projects-toolbar card reveal" id="proj-toolbar">' +
                    '<div class="proj-search-wrap">' + icon("search") +
                        '<input id="proj-search" class="proj-search" type="search" autocomplete="off" placeholder="' + esc(bi("Search by name, tech or keyword…", "جستجو با نام، تکنولوژی یا کلیدواژه…")) + '" aria-label="' + esc(bi("Search projects", "جستجوی پروژه‌ها")) + '">' +
                    "</div>" +
                    '<div class="proj-sort-wrap"><label for="proj-sort">' + icon("filter", "icon-sm") + '<span class="sr-only">' + esc(bi("Sort", "مرتب‌سازی")) + '</span></label>' +
                        '<select id="proj-sort" class="proj-sort">' +
                            '<option value="featured">' + esc(bi("Featured first", "برگزیده‌ها اول")) + "</option>" +
                            '<option value="newest">' + esc(bi("Newest first", "جدیدترین اول")) + "</option>" +
                            '<option value="az">' + esc(bi("A → Z", "الف → ی")) + "</option>" +
                            '<option value="stars">' + esc(bi("Most starred", "بیشترین ستاره")) + "</option>" +
                        "</select>" +
                    "</div>" +
                    '<div class="filter-chips" role="group" aria-label="' + esc(bi("Categories", "دسته‌بندی‌ها")) + '">' + chips + "</div>" +
                "</div>" +
                '<p class="projects-count reveal" aria-live="polite"><strong id="projects-count">18</strong> ' + esc(bi("projects shown", "پروژه نمایش داده شده")) + "</p>" +
                '<div class="projects-grid" id="projects-grid"></div>' +
            "</div></section>";
        var note =
            '<section class="section section-alt"><div class="container-narrow">' +
                H.sectionHead({
                    label: { en: "How to read this page", fa: "این صفحه را چطور بخوانیم" },
                    title: { en: "Demos, experiments and production-ready work — labelled honestly.", fa: "دمو، آزمایش و کار آماده استفاده — همه با برچسب صادقانه." },
                    center: true
                }) +
                '<div class="explain-grid">' +
                    '<div class="card card-pad reveal"><span class="icon-badge tone-mint">' + icon("eye") + "</span><strong>" + esc(bi("Live demo", "دموی زنده")) + "</strong><p>" + esc(bi("A badge means there is a public URL you can open right now on GitHub Pages.", "نشان یعنی آدرسی عمومی هست که همین حالا روی گیت‌هاب پیجز می‌توانی بازش کنی.")) + "</p></div>" +
                    '<div class="card card-pad reveal" style="--delay:.08s"><span class="icon-badge tone-violet">' + icon("github") + "</span><strong>" + esc(bi("Source on GitHub", "کد روی گیت‌هاب")) + "</strong><p>" + esc(bi("Every card links to its repository, where the full code, README and commit history live.", "هر کارت به مخزنش لینک دارد؛ جایی که کد کامل، ریدمی و تاریخچه کامیت‌ها هست.")) + "</p></div>" +
                    '<div class="card card-pad reveal" style="--delay:.16s"><span class="icon-badge tone-amber">' + icon("shield") + "</span><strong>" + esc(bi("Honest note inside", "نکته صادقانه درون صفحه")) + "</strong><p>" + esc(bi("Each case study ends with a note explaining what is simulated, what is local-only and what is real.", "هر مطالعه پروژه با نکته‌ای تمام می‌شود که توضیح می‌دهد چه چیزی شبیه‌سازی، چه چیزی محلی و چه چیزی واقعی است.")) + "</p></div>" +
                "</div>" +
            "</div></section>";
        return hero + toolbar + note + H.ctaPanel();
    };

    /* =========================================================
       PROJECT DETAIL
    ========================================================= */
    P.renderers.project = function () {
        var slug = K().qs("slug");
        var p = slug ? D.getProject(slug) : null;
        if (!p) {
            return { html: P.notFoundHtml("project", slug), meta: { title: bi("Project not found", "پروژه پیدا نشد") + " · Kiyan Rahmati", description: bi("That project could not be found.", "این پروژه پیدا نشد.") } };
        }
        var ui = D.ui, list = D.projects, idx = list.indexOf(p);
        var prev = list[(idx - 1 + list.length) % list.length], next = list[(idx + 1) % list.length];
        var glyph = H.glyphFor(p);

        var hero =
            '<section class="proj-hero"><div class="container">' +
                '<nav class="breadcrumbs reveal" aria-label="Breadcrumb">' +
                    '<a href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(ui.nav.projects)) + "</a>" +
                    icon("chevron-right", "icon-sm flip-rtl") + "<span>" + esc(t(p.name)) + "</span>" +
                "</nav>" +
                '<div class="proj-hero-grid">' +
                    '<div class="proj-hero-copy reveal">' +
                        '<div class="chip-row">' +
                            '<span class="chip chip-accent">' + esc(H.categoryName(p.category)) + "</span>" +
                            '<span class="chip">' + esc(p.year) + "</span>" +
                            '<span class="chip">' + esc(t(p.status)) + "</span>" +
                            (p.featured ? '<span class="chip">✦ ' + esc(bi("Featured", "برگزیده")) + "</span>" : "") +
                        "</div>" +
                        '<h1 class="page-hero-title">' + esc(t(p.name)) + "</h1>" +
                        '<p class="page-hero-lead">' + esc(t(p.tagline)) + "</p>" +
                        '<div class="hero-actions" style="margin-top:26px">' +
                            (p.live ? '<a class="btn btn-primary btn-lg" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">' + icon("external", "icon-sm") + esc(t(ui.visitLive)) + "</a>" : "") +
                            '<a class="btn ' + (p.live ? "btn-secondary" : "btn-primary") + ' btn-lg" href="https://github.com/kiyan-rahmati/' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">' + icon("github", "icon-sm") + esc(t(ui.viewCode)) + "</a>" +
                            '<a class="btn btn-ghost btn-lg" href="' + url("pages/contact/") + '">' + icon("mail", "icon-sm") + esc(bi("Ask about it", "درباره‌اش بپرس")) + "</a>" +
                        "</div>" +
                    "</div>" +
                    '<div class="proj-banner tilt-card reveal" style="--card-accent:' + esc(p.accent) + ';--delay:.1s">' +
                        '<span class="proj-banner-tag">' + esc(p.repo) + "</span>" +
                        '<span class="proj-banner-glyph" aria-hidden="true">' + esc(glyph) + "</span>" +
                        '<div class="proj-banner-foot"><span>' + esc(bi("Case study", "مطالعه پروژه")) + "</span><span>" + esc(t(p.status)) + "</span></div>" +
                    "</div>" +
                "</div>" +
            "</div></section>";

        var facts =
            '<aside class="proj-side">' +
                '<div class="card card-pad side-card reveal">' +
                    '<h2 class="mini-title">' + esc(bi("Project facts", "مشخصات پروژه")) + "</h2>" +
                    '<ul class="fact-list compact">' +
                        '<li class="fact-row">' + icon("folder", "icon-sm") + '<span><small>' + esc(bi("Repository", "مخزن")) + '</small><strong><a class="inline-link" href="https://github.com/kiyan-rahmati/' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">' + esc(p.repo) + " ↗</a></strong></span></li>" +
                        '<li class="fact-row">' + icon("layers", "icon-sm") + '<span><small>' + esc(bi("Category", "دسته")) + "</small><strong>" + esc(H.categoryName(p.category)) + "</strong></span></li>" +
                        '<li class="fact-row">' + icon("clock", "icon-sm") + '<span><small>' + esc(bi("Year", "سال")) + "</small><strong>" + esc(p.year) + "</strong></span></li>" +
                        '<li class="fact-row">' + icon("star", "icon-sm") + '<span><small>' + esc(bi("GitHub stars / forks", "ستاره / فورک گیت‌هاب")) + '</small><strong><span data-gh-stars data-repo="' + esc(p.repo) + '" hidden></span> <span class="muted">/</span> <span data-gh-forks data-repo="' + esc(p.repo) + '" hidden>0</span><span class="gh-inline-fallback">' + esc(bi("syncs live when online", "با اتصال همگام می‌شود")) + "</span></strong></span></li>" +
                        '<li class="fact-row">' + icon("refresh", "icon-sm") + '<span><small>' + esc(bi("Last push", "آخرین به‌روزرسانی")) + '</small><strong><span data-gh-updated data-repo="' + esc(p.repo) + '" hidden></span><span class="gh-inline-fallback">' + esc(bi("syncs live when online", "با اتصال همگام می‌شود")) + "</span></strong></span></li>" +
                        '<li class="fact-row">' + icon("briefcase", "icon-sm") + '<span><small>' + esc(bi("My role", "نقش من")) + "</small><strong>" + esc(t(p.role)) + "</strong></span></li>" +
                    "</ul>" +
                "</div>" +
                '<div class="card card-pad side-card reveal" style="--delay:.08s">' +
                    '<h2 class="mini-title">' + esc(bi("Stack", "استک")) + '</h2><div class="chip-row">' + p.tech.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</div>" +
                "</div>" +
                '<div class="card card-pad side-card side-cta reveal" style="--delay:.14s">' +
                    '<h2 class="mini-title">' + esc(bi("Have something similar?", "پروژه مشابهی داری؟")) + "</h2>" +
                    "<p>" + esc(bi("Tell me what you are building and I will reply with a clear plan, a timeline and honest questions.", "بگو چه چیزی می‌سازی تا با یک برنامه روشن، زمان‌بندی و سؤال‌های صادقانه جواب بدهم.")) + "</p>" +
                    '<a class="btn btn-primary btn-block" href="' + url("pages/contact/") + '">' + icon("send", "icon-sm") + esc(bi("Start a conversation", "شروع گفت‌وگو")) + "</a>" +
                "</div>" +
            "</aside>";

        var main =
            '<div class="proj-main">' +
                '<section class="reveal"><span class="section-label">' + esc(bi("Overview", "نمای کلی")) + "</span>" +
                    '<h2 class="section-title proj-h2">' + esc(bi("What it is and why it exists.", "چیست و چرا وجود دارد.")) + "</h2>" +
                    '<div class="prose"><p>' + esc(t(p.overview)) + "</p></div>" +
                "</section>" +
                '<section class="callout reveal"><span class="icon-badge">' + icon("zap") + '</span><div><h3>' + esc(bi("The idea behind it", "ایده پشت آن")) + "</h3><p>" + esc(t(p.idea)) + "</p></div></section>" +
                '<section class="reveal"><span class="section-label">' + esc(bi("Key features", "قابلیت‌های کلیدی")) + "</span>" +
                    '<h2 class="section-title proj-h2">' + esc(bi("What it actually does.", "واقعاً چه کار می‌کند.")) + "</h2>" +
                    '<div class="feature-grid">' +
                        p.features.map(function (f, i) {
                            return '<article class="card feature-card tilt-card reveal" style="--delay:' + (i * 0.06).toFixed(2) + 's"><span class="feature-no">' + ("0" + (i + 1)).slice(-2) + "</span><h3>" + esc(t(f.title)) + "</h3><p>" + esc(t(f.text)) + "</p></article>";
                        }).join("") +
                    "</div>" +
                "</section>" +
                '<section class="reveal"><span class="section-label">' + esc(bi("Architecture & decisions", "معماری و تصمیم‌ها")) + "</span>" +
                    '<h2 class="section-title proj-h2">' + esc(bi("How it is put together.", "چطور سرهم شده.")) + "</h2>" +
                    '<ol class="arch-list">' +
                        p.architecture.map(function (a, i) {
                            return '<li><span class="arch-no">' + ("0" + (i + 1)).slice(-2) + "</span><p>" + esc(t(a)) + "</p></li>";
                        }).join("") +
                    "</ol>" +
                "</section>" +
                '<section class="honest-note reveal"><span class="honest-icon">' + icon("shield") + '</span><div><h3>' + esc(bi("An honest note", "یک نکته صادقانه")) + "</h3><p>" + esc(t(p.note)) + "</p></div></section>" +
            "</div>";

        var nav =
            '<div class="container"><nav class="proj-nav reveal" aria-label="' + esc(bi("More projects", "پروژه‌های بیشتر")) + '">' +
                '<a class="proj-nav-link" href="' + projectUrl(prev.slug) + '"><small>' + icon("arrow-left", "icon-sm flip-rtl") + esc(t(ui.prevProject)) + "</small><strong>" + esc(t(prev.name)) + "</strong></a>" +
                '<a class="proj-nav-link proj-nav-all" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + "<span>" + esc(t(ui.backToProjects)) + "</span></a>" +
                '<a class="proj-nav-link proj-nav-next" href="' + projectUrl(next.slug) + '"><small>' + esc(t(ui.nextProject)) + icon("arrow-right", "icon-sm flip-rtl") + "</small><strong>" + esc(t(next.name)) + "</strong></a>" +
            "</nav></div>";

        var relatedList = D.projects.filter(function (x) { return x.slug !== p.slug && x.category === p.category; });
        D.projects.forEach(function (x) { if (x.slug !== p.slug && relatedList.indexOf(x) === -1 && relatedList.length < 3) relatedList.push(x); });
        relatedList = relatedList.slice(0, 3);
        var related =
            '<section class="section section-alt"><div class="container">' +
                H.sectionHead({ label: { en: "Keep exploring", fa: "ادامه بده" }, title: { en: "More things I have built.", fa: "چیزهای دیگری که ساخته‌ام." } }) +
                '<div class="featured-grid">' + relatedList.map(function (x, i) { return H.projectCard(x, i); }).join("") + "</div>" +
            "</div></section>";

        return {
            html: hero + '<section class="section" style="padding-top:clamp(24px,4vw,44px)"><div class="container proj-layout">' + main + facts + "</div></section>" + '<div style="padding-bottom:clamp(30px,5vw,60px)">' + nav + "</div>" + related + H.ctaPanel(),
            meta: { title: t(p.name) + " · " + t(p.tagline) + " · Kiyan Rahmati", description: t(p.tagline) + " — " + t(p.overview).slice(0, 130) + "…" }
        };
    };

    /* =========================================================
       SKILLS
    ========================================================= */
    P.renderers.skills = function () {
        var s = D.skillsPage, ui = D.ui;
        var legend = '<div class="level-legend">' +
            ["core", "working", "learning"].map(function (lv) {
                return '<span class="level-badge level-' + lv + '">' + esc(t(s.hero.levels[lv])) + "</span>";
            }).join("") +
            '<span class="legend-note">' + esc(bi("Core = daily use · Working = shipped with it · Exploring = actively learning", "مسلط = استفاده روزمره · در حال کار = در پروژه استفاده شده · در حال یادگیری = فعالانه یاد می‌گیرم")) + "</span></div>";
        var hero = H.pageHero({
            label: s.hero.label, title: s.hero.title, lead: s.hero.lead,
            aside: { quote: bi("Understand the tool, not just its name.", "ابزار را بفهم، نه فقط اسمش را."), meta: [bi("5 groups", "۵ گروه"), bi("28 skills", "۲۸ مهارت"), bi("6 learning goals", "۶ هدف یادگیری")] },
            extra: legend
        });

        var groups = s.groups.map(function (g, gi) {
            var items = g.items.map(function (it, i) {
                return '<article class="card skill-card tilt-card reveal" style="--delay:' + ((i % 2) * 0.07).toFixed(2) + 's">' +
                    '<div class="skill-card-head"><h3>' + esc(it.name) + '</h3><span class="level-badge level-' + it.level + '">' + esc(t(s.hero.levels[it.level])) + "</span></div>" +
                    "<p>" + esc(t(it.note)) + "</p>" +
                    '<span class="skill-used">' + icon("briefcase", "icon-sm") + esc(t({ en: "Used in: ", fa: "دیده می‌شود در: " })) + esc(t(it.used)) + "</span>" +
                "</article>";
            }).join("");
            return '<section class="section' + (gi % 2 === 1 ? " section-alt" : "") + '" id="group-' + g.id + '"><div class="container">' +
                '<div class="skills-group-head reveal">' +
                    '<span class="icon-badge tone-' + g.tone + '">' + icon(g.icon, "icon-lg") + "</span>" +
                    '<div><span class="section-label">' + ("0" + (gi + 1)).slice(-2) + " · " + esc(t({ en: "Group", fa: "گروه" })) + '</span><h2 class="section-title">' + esc(t(g.title)) + '</h2><p class="section-lead">' + esc(t(g.text)) + "</p></div>" +
                "</div>" +
                '<div class="skill-grid">' + items + "</div>" +
            "</div></section>";
        }).join("");

        var learning =
            '<section class="section" id="learning"><div class="container">' +
                H.sectionHead({ label: s.learning.label, title: s.learning.title, lead: s.learning.lead, center: true }) +
                '<div class="process-grid">' +
                    s.learning.items.map(function (it, i) {
                        return '<article class="card process-card tilt-card reveal" style="--delay:' + ((i % 3) * 0.07).toFixed(2) + 's">' +
                            '<span class="icon-badge tone-' + (["violet", "blue", "mint", "amber", "rose", "violet"][i] || "violet") + '">' + icon(it.icon) + "</span>" +
                            '<h3 style="margin-top:16px">' + esc(t(it.title)) + "</h3><p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var routine =
            '<section class="section section-alt" id="routine"><div class="container">' +
                H.sectionHead({ label: s.routine.label, title: s.routine.title, center: true }) +
                '<div class="routine-grid">' +
                    s.routine.steps.map(function (st, i) {
                        return '<article class="card routine-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                            '<span class="routine-no">' + esc(st.no) + "</span>" +
                            "<h3>" + esc(t(st.title)) + "</h3><p>" + esc(t(st.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
                '<div class="section-foot"><a class="btn btn-secondary" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(ui.nav.projects)) + "</a>" +
                '<a class="btn btn-primary" href="' + url("pages/journey/") + '">' + icon("map-pin", "icon-sm") + esc(t(ui.nav.journey)) + "</a></div>" +
            "</div></section>";
        return hero + groups + learning + routine + H.ctaPanel();
    };

    /* =========================================================
       JOURNEY
    ========================================================= */
    P.renderers.journey = function () {
        var j = D.journeyPage;
        var hero = H.pageHero({
            label: j.hero.label, title: j.hero.title, lead: j.hero.lead,
            aside: { quote: bi("Started in 2022 with HTML and CSS. Still asking «how does it really work?».", "از ۲۰۲۲ با HTML و CSS شروع کردم. هنوز می‌پرسم «واقعاً چطور کار می‌کند؟»."), meta: ["2022 → 2026", "Rasht · IR", "ARTAX DEV", bi("Open source", "متن‌باز")] }
        });
        var timeline =
            '<section class="section" id="timeline"><div class="container-narrow">' +
                H.sectionHead({ label: bi("Timeline", "خط زمانی"), title: bi("Six chapters, one continuous loop.", "شش فصل، یک چرخه پیوسته."), center: true }) +
                '<div class="timeline">' +
                    j.timeline.map(function (item, i) {
                        return '<article class="timeline-item reveal" style="--delay:' + ((i % 3) * 0.05).toFixed(2) + 's">' +
                            '<div class="timeline-rail" aria-hidden="true"><span class="timeline-dot"></span></div>' +
                            '<div class="timeline-period">' + esc(t(item.period)) + "</div>" +
                            '<div class="timeline-card card card-pad tilt-card">' +
                                '<span class="timeline-kicker">' + esc(t(item.kicker)) + "</span>" +
                                "<h3>" + esc(t(item.title)) + "</h3>" +
                                "<p>" + esc(t(item.text)) + "</p>" +
                                '<div class="chip-row">' + item.tags.map(function (tag) { return '<span class="chip">' + esc(tag) + "</span>"; }).join("") + "</div>" +
                            "</div>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var roles =
            '<section class="section section-alt" id="roles"><div class="container">' +
                H.sectionHead({ label: j.roles.label, title: j.roles.title }) +
                '<div class="edu-grid">' +
                    j.roles.items.map(function (r, i) {
                        return '<article class="card edu-card tilt-card reveal" style="--delay:' + (i * 0.08).toFixed(2) + 's">' +
                            '<span class="chip chip-accent">' + esc(t(r.tag)) + "</span>" +
                            "<h3>" + esc(t(r.role)) + "</h3>" +
                            '<p class="edu-org">' + icon("briefcase", "icon-sm") + esc(t(r.org)) + "</p>" +
                            "<p>" + esc(t(r.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var next =
            '<section class="section" id="next"><div class="container">' +
                H.sectionHead({ label: j.next.label, title: j.next.title, center: true }) +
                '<div class="principles-grid">' +
                    j.next.items.map(function (it, i) {
                        return '<article class="card principle-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                            '<span class="icon-badge">' + icon(it.icon) + "</span>" +
                            "<h3>" + esc(t(it.title)) + "</h3><p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";
        return hero + timeline + roles + next + H.ctaPanel();
    };

    /* =========================================================
       NOTES (articles index)
    ========================================================= */
    P.renderers.articles = function () {
        var intro = D.articlesIntro;
        var hero = H.pageHero({
            label: intro.label, title: intro.title, lead: intro.lead,
            aside: { quote: bi("I write to find out what I think.", "می‌نویسم تا بفهمم چه فکری می‌کنم."), meta: [D.articles.length + " " + bi("notes", "یادداشت"), bi("FA + EN", "فا + EN"), bi("No newsletter", "بدون خبرنامه")] }
        });
        var rows = D.articles.map(function (a, i) {
            return '<article class="card note-row tilt-card reveal" style="--delay:' + ((i % 3) * 0.05).toFixed(2) + 's">' +
                '<div class="note-row-no" aria-hidden="true">' + ("0" + (i + 1)).slice(-2) + "</div>" +
                '<div class="note-row-body">' +
                    '<div class="note-meta"><span class="note-tag">' + esc(t(a.tag)) + "</span><span>" + esc(fmtDate(a.date)) + "</span><span>·</span><span>" + a.reading + " " + esc(t(D.ui.readingTime)) + "</span></div>" +
                    '<h2><a href="' + articleUrl(a.slug) + '">' + esc(t(a.title)) + "</a></h2>" +
                    "<p>" + esc(t(a.excerpt)) + "</p>" +
                    '<span class="project-link">' + esc(t(D.ui.readMore)) + icon("arrow-right", "icon-sm flip-rtl") + "</span>" +
                "</div>" +
                '<div class="note-row-aside"><span class="note-row-dot" style="background:' + esc(a.accent) + '" aria-hidden="true"></span><span class="chip">' + esc(t(a.tag)) + "</span></div>" +
            "</article>";
        }).join("");
        var list =
            '<section class="section" style="padding-top:24px"><div class="container"><div class="notes-list">' + rows + "</div>" +
                '<div class="gh-banner reveal" style="margin-top:34px">' + icon("info", "icon-sm") + '<span class="gh-meta">' + esc(bi("No newsletter and no pop-ups. If you want new notes, follow the repositories on GitHub.", "بدون خبرنامه و بدون پنجره تبلیغاتی. اگر یادداشت‌های تازه می‌خواهی، مخزن‌ها را در گیت‌هاب دنبال کن.")) + "</span>" +
                '<a class="btn btn-secondary btn-sm" href="https://github.com/kiyan-rahmati" target="_blank" rel="noopener noreferrer">' + icon("github", "icon-sm") + "GitHub</a></div>" +
            "</div></section>";
        return hero + list + H.ctaPanel();
    };

    P.renderers.article = function () {
        var slug = K().qs("slug");
        var a = slug ? D.getArticle(slug) : null;
        if (!a) {
            return { html: P.notFoundHtml("article", slug), meta: { title: bi("Note not found", "یادداشت پیدا نشد") + " · Kiyan Rahmati", description: bi("That note could not be found.", "این یادداشت پیدا نشد.") } };
        }
        var ui = D.ui, list = D.articles, idx = list.indexOf(a);
        var newer = list[(idx - 1 + list.length) % list.length], older = list[(idx + 1) % list.length];
        var others = list.filter(function (x) { return x.slug !== a.slug; }).slice(0, 3);
        var shareUrl = "https://kiyan-rahmati.github.io/pages/article/?slug=" + a.slug;

        var hero =
            '<section class="page-hero article-hero"><div class="container-narrow">' +
                '<nav class="breadcrumbs reveal" aria-label="Breadcrumb"><a href="' + url("pages/articles/") + '">' + icon("pen", "icon-sm") + esc(t(ui.nav.articles)) + "</a>" + icon("chevron-right", "icon-sm flip-rtl") + "<span>" + esc(t(a.tag)) + "</span></nav>" +
                '<div class="reveal">' +
                    '<div class="note-meta" style="margin-bottom:14px"><span class="note-tag" style="color:' + esc(a.accent) + '">' + esc(t(a.tag)) + "</span><span>" + esc(fmtDate(a.date)) + "</span><span>·</span><span>" + a.reading + " " + esc(t(ui.readingTime)) + "</span></div>" +
                    '<h1 class="page-hero-title article-title">' + esc(t(a.title)) + "</h1>" +
                    '<p class="page-hero-lead">' + esc(t(a.excerpt)) + "</p>" +
                    '<div class="article-byline">' +
                        '<img src="' + asset(D.profile.avatar) + '" alt="" width="44" height="44">' +
                        "<div><strong>" + esc(t(D.profile.name)) + "</strong><small>" + esc(t(D.profile.shortRole)) + " · " + esc(t(D.profile.location)) + "</small></div>" +
                        '<button class="btn btn-secondary btn-sm" type="button" data-action="copy-text" data-copy="' + esc(shareUrl) + '">' + icon("copy", "icon-sm") + esc(bi("Copy link", "کپی لینک")) + "</button>" +
                    "</div>" +
                "</div>" +
            "</div></section>";

        var body =
            '<section class="section" style="padding-top:24px"><div class="container article-layout">' +
                '<article class="article-main">' +
                    '<div class="prose article-prose reveal">' + a.body.map(function (para) { return "<p>" + esc(t(para)) + "</p>"; }).join("") + "</div>" +
                    '<section class="takeaways card card-pad reveal" id="takeaways"><span class="section-label">' + esc(bi("Three things to remember", "سه چیزی که به یاد می‌ماند")) + "</span>" +
                        "<h2>" + esc(bi("If you only take three ideas…", "اگر فقط سه ایده را برداری…")) + "</h2>" +
                        "<ol>" + a.takeaways.map(function (x, i) { return '<li><span>' + ("0" + (i + 1)).slice(-2) + "</span><p>" + esc(t(x)) + "</p></li>"; }).join("") + "</ol>" +
                    "</section>" +
                    '<div class="article-foot reveal">' +
                        '<a class="btn btn-ghost" href="' + url("pages/articles/") + '">' + icon("arrow-left", "icon-sm flip-rtl") + esc(t(ui.backToNotes)) + "</a>" +
                        '<button class="btn btn-secondary" type="button" data-action="copy-text" data-copy="' + esc(shareUrl) + '">' + icon("copy", "icon-sm") + esc(bi("Copy link to this note", "کپی لینک این یادداشت")) + "</button>" +
                    "</div>" +
                "</article>" +
                '<aside class="article-side">' +
                    '<div class="card card-pad side-card reveal"><h2 class="mini-title">' + esc(bi("In this note", "در این یادداشت")) + "</h2>" +
                        '<ul class="toc-list"><li><a href="#article-top" class="is-active">' + esc(bi("The note", "متن یادداشت")) + '</a></li><li><a href="#takeaways">' + esc(bi("Three takeaways", "سه درس اصلی")) + '</a></li><li><a href="#related">' + esc(bi("Related notes", "یادداشت‌های مرتبط")) + "</a></li></ul>" +
                        '<div class="side-note"><span class="chip">' + esc(t(a.tag)) + '</span><span class="chip">' + a.reading + " " + esc(t(ui.readingTime)) + "</span></div>" +
                    "</div>" +
                    '<div class="card card-pad side-card reveal" style="--delay:.08s" id="related"><h2 class="mini-title">' + esc(bi("More notes", "یادداشت‌های بیشتر")) + "</h2>" +
                        '<div class="side-notes">' + others.map(function (o) {
                            return '<a class="side-note-link" href="' + articleUrl(o.slug) + '"><small>' + esc(t(o.tag)) + " · " + esc(fmtDateShort(o.date)) + "</small><strong>" + esc(t(o.title)) + "</strong></a>";
                        }).join("") + "</div>" +
                    "</div>" +
                    '<div class="card card-pad side-card side-cta reveal" style="--delay:.14s"><h2 class="mini-title">' + esc(bi("Disagree or want to dig deeper?", "مخالفتی یا دوست داری عمیق‌تر برویم؟")) + "</h2><p>" + esc(bi("My inbox is open for questions, corrections and good arguments.", "صندوق پیامم برای سؤال، اصلاح و بحث‌های خوب باز است.")) + "</p>" +
                        '<a class="btn btn-primary btn-block" href="' + url("pages/contact/") + '">' + icon("send", "icon-sm") + esc(t(ui.nav.contact)) + "</a></div>" +
                "</aside>" +
            "</div></section>";

        var nav =
            '<div class="container-narrow"><nav class="proj-nav reveal">' +
                '<a class="proj-nav-link" href="' + articleUrl(older.slug) + '"><small>' + icon("arrow-left", "icon-sm flip-rtl") + esc(bi("Older note", "یادداشت قدیمی‌تر")) + "</small><strong>" + esc(t(older.title)) + "</strong></a>" +
                '<a class="proj-nav-link proj-nav-next" href="' + articleUrl(newer.slug) + '"><small>' + esc(bi("Newer note", "یادداشت جدیدتر")) + icon("arrow-right", "icon-sm flip-rtl") + "</small><strong>" + esc(t(newer.title)) + "</strong></a>" +
            "</nav></div>";

        return {
            html: '<span id="article-top"></span>' + hero + body + '<div style="padding-bottom:clamp(30px,5vw,60px)">' + nav + "</div>" + H.ctaPanel(),
            meta: { title: t(a.title) + " · Kiyan Rahmati", description: t(a.excerpt) }
        };
    };

    /* =========================================================
       DESIGN STUDIO PAGE
    ========================================================= */
    function pickerHtml() {
        var ui = D.ui;
        var designs = D.designs.map(function (d) {
            var active = d.id === K().state.design;
            return '<button class="design-option' + (active ? " active" : "") + '" type="button" data-action="set-design" data-value="' + d.id + '" aria-pressed="' + active + '">' +
                '<span class="design-glyph" aria-hidden="true">' + esc(d.glyph) + "</span>" +
                "<span><strong>" + esc(t(d.name)) + "</strong><small>" + esc(t(d.tag)) + "</small><p>" + esc(t(d.desc)) + "</p></span>" +
                '<span class="option-check" aria-hidden="true">' + icon("check") + "</span></button>";
        }).join("");
        function th(tm) {
            var active = tm.id === K().state.theme;
            return '<button class="theme-option' + (active ? " active" : "") + '" type="button" data-action="set-theme" data-value="' + tm.id + '" aria-pressed="' + active + '">' +
                '<span class="theme-swatch" aria-hidden="true">' + tm.swatch.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + "</span>" +
                "<strong>" + esc(t(tm.name)) + "</strong><small>" + esc(t(tm.desc)) + "</small>" +
                '<span class="theme-mode-badge">' + bi(tm.mode === "dark" ? "Dark" : "Light", tm.mode === "dark" ? "تاریک" : "روشن") + " · " + bi(tm.mode === "dark" ? "purple shadow" : "blue shadow", tm.mode === "dark" ? "سایه بنفش" : "سایه آبی") + "</span>" +
                '<span class="option-check" aria-hidden="true">' + icon("check") + "</span></button>";
        }
        return '<section><h3 class="studio-section-title">' + icon("palette", "icon-sm") + esc(t(ui.designLabel)) + '</h3><div class="design-grid">' + designs + "</div></section>" +
            '<section><h3 class="studio-section-title">' + icon("sun", "icon-sm") + esc(t(ui.lightLabel)) + '</h3><div class="theme-grid light-grid">' + D.themes.filter(function (x) { return x.mode === "light"; }).map(th).join("") + "</div></section>" +
            '<section><h3 class="studio-section-title">' + icon("moon", "icon-sm") + esc(t(ui.darkLabel)) + '</h3><div class="theme-grid dark-grid">' + D.themes.filter(function (x) { return x.mode === "dark"; }).map(th).join("") + "</div></section>";
    }

    function previewLabel() {
        var d = D.designs.filter(function (x) { return x.id === K().state.design; })[0];
        var th = D.themes.filter(function (x) { return x.id === K().state.theme; })[0];
        return (d ? t(d.name) : "") + " · " + (th ? t(th.name) : "");
    }

    function matrixHtml() {
        var modeName = { en: "Light", fa: "روشن" }, modeDark = { en: "Dark", fa: "تاریک" };
        var designs = D.designs.map(function (d) {
            var cells = D.themes.map(function (th) {
                var on = th.mode === "dark", ink = on ? "#ffffff" : "#0d1b36";
                return '<button class="matrix-cell" type="button" data-action="apply-look" data-design="' + d.id + '" data-theme="' + th.id + '" data-matrix-design="' + d.id + '" data-matrix-theme="' + th.id + '" style="background:linear-gradient(140deg,' + th.swatch[0] + ',' + th.swatch[1] + ');color:' + ink + ';border-color:' + th.swatch[2] + '" aria-label="' + esc(t(d.name) + " + " + t(th.name)) + '">' +
                    '<span class="matrix-glyph" style="font-family:' + (d.id === "editorial" ? "Georgia,serif" : d.id === "terminal" ? "monospace" : "inherit") + '">' + esc(d.glyph) + "</span>" +
                    '<span class="matrix-name">' + esc(t(th.name)) + "</span>" +
                    '<span class="matrix-dot" style="background:' + th.swatch[2] + '"></span>' +
                    '<span class="matrix-dot" style="background:' + th.swatch[3] + '"></span>' +
                "</button>";
            }).join("");
            return '<div class="matrix-row reveal">' +
                '<div class="matrix-row-label"><span class="design-glyph" aria-hidden="true">' + esc(d.glyph) + '</span><div><strong>' + esc(t(d.name)) + "</strong><small>" + esc(t(d.tag)) + "</small></div></div>" +
                '<div class="matrix-cells">' + cells + "</div>" +
            "</div>";
        }).join("");
        return '<div class="look-matrix">' + designs + "</div>";
    }

    var lookListenerBound = false;
    function bindDesigns() {
        if (lookListenerBound) return;
        lookListenerBound = true;
        document.addEventListener("kiyan:look-changed", function () {
            var s = K().state;
            document.querySelectorAll(".look-matrix .matrix-cell").forEach(function (cell) {
                var on = cell.getAttribute("data-matrix-design") === s.design && cell.getAttribute("data-matrix-theme") === s.theme;
                cell.classList.toggle("is-active", on);
            });
            var label = document.getElementById("preview-label");
            if (label) label.textContent = previewLabel();
            document.querySelectorAll("#designs-picker [data-action='set-design']").forEach(function (b) {
                var on = b.getAttribute("data-value") === s.design;
                b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
            });
            document.querySelectorAll("#designs-picker [data-action='set-theme']").forEach(function (b) {
                var on = b.getAttribute("data-value") === s.theme;
                b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
            });
        });
    }
    P.binders.designs = bindDesigns;

    P.renderers.designs = function () {
        var ui = D.ui;
        var hero = H.pageHero({
            label: { en: "Design studio", fa: "استودیو طراحی" },
            title: { en: "One portfolio, twenty-eight looks. Make it yours.", fa: "یک نمونه‌کار، بیست‌وهشت ظاهر. مال خودت کن." },
            lead: { en: "This site is a small playground for CSS architecture and JavaScript state. Four layout personalities can be mixed freely with seven colour themes — every combination is remembered on your device. Pick one below and watch the whole page change.", fa: "این سایت زمین بازی کوچکی برای معماری CSS و مدیریت وضعیت با جاوااسکریپت است. چهار شخصیت طراحی را می‌توانی آزادانه با هفت پوسته رنگی ترکیب کنی — هر ترکیبی روی دستگاه خودت ذخیره می‌شود. یکی را پایین انتخاب کن و تغییر کل صفحه را تماشا کن." },
            aside: { quote: bi("Design is not decoration. It is how the product explains itself.", "طراحی تزئین نیست؛ راهی است که محصول خودش را توضیح می‌دهد."), meta: [bi("4 designs", "۴ طراحی"), bi("7 themes", "۷ پوسته"), bi("28 combos", "۲۸ ترکیب"), bi("Cursor-reactive", "واکنش‌گرا به موس")] }
        });

        var picker =
            '<section class="section" style="padding-top:20px"><div class="container">' +
                '<div class="card card-pad studio-card reveal">' +
                    '<div class="studio-body studio-body-static" id="designs-picker">' + pickerHtml() + "</div>" +
                    '<div class="studio-note">' + icon("sparkles") + "<div><strong>" + esc(t(ui.glowNoteTitle)) + "</strong><p>" + esc(t(ui.glowNote)) + "</p></div></div>" +
                "</div>" +
            "</div></section>";

        var preview =
            '<section class="section" style="padding-top:0"><div class="container">' +
                '<div class="section-head reveal"><span class="section-label">' + esc(bi("Live preview", "پیش‌نمایش زنده")) + '</span><h2 class="section-title">' + esc(bi("A mini page using the current look.", "یک صفحه کوچک با ظاهر فعلی.")) + "</h2></div>" +
                '<div class="preview-frame reveal">' +
                    '<div class="preview-bar"><span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="preview-url">kiyan.dev / preview</span><span class="chip chip-accent" id="preview-label">' + esc(previewLabel()) + "</span></div>" +
                    '<div class="preview-body">' +
                        '<div class="pv-nav"><span class="pv-logo">' + esc(D.profile.initials) + '</span><span class="pv-links"><span>' + esc(t(ui.nav.home)) + "</span><span>" + esc(t(ui.nav.projects)) + "</span><span>" + esc(t(ui.nav.articles)) + '</span></span><span class="pv-pill">' + esc(t(ui.studioShort)) + "</span></div>" +
                        '<div class="pv-hero">' +
                            "<div>" +
                                '<span class="status-pill"><span class="status-dot"></span>' + esc(t(D.profile.availability)) + "</span>" +
                                '<h3 class="pv-title">' + esc(t(D.home.hero.greeting)) + " <span class=\"text-gradient\">" + esc(t(D.profile.firstName)) + "</span></h3>" +
                                '<p class="pv-lead">' + esc(t(D.home.hero.leadShort)) + "</p>" +
                                '<div class="hero-actions"><span class="btn btn-primary btn-sm">' + esc(t(D.home.hero.primaryCta)) + '</span><span class="btn btn-secondary btn-sm">' + esc(t(D.home.hero.secondaryCta)) + "</span></div>" +
                            "</div>" +
                            '<div class="pv-card tilt-card"><span class="icon-badge">' + icon("code") + "</span><strong>" + esc(bi("Currently building", "در حال ساختن")) + "</strong><p>" + esc(t(D.home.now.items[0].text)) + '</p><div class="chip-row"><span class="chip">Laravel</span><span class="chip">Vue</span><span class="chip">MySQL</span></div><span class="pv-shadowlabel">' + esc(bi("↳ this card casts a moving shadow", "↳ این کارت سایه متحرک دارد")) + "</span></div>" +
                        "</div>" +
                    "</div>" +
                "</div>" +
            "</div></section>";

        var matrix =
            '<section class="section section-alt" id="matrix"><div class="container">' +
                H.sectionHead({ label: { en: "The full matrix", fa: "ماتریس کامل" }, title: { en: "28 combinations. One click each.", fa: "۲۸ ترکیب. هر کدام با یک کلیک." }, lead: { en: "Rows are the four designs, columns are the seven themes. Click any cell to apply that exact pair instantly.", fa: "ردیف‌ها چهار طراحی و ستون‌ها هفت پوسته هستند. روی هر خانه کلیک کن تا همان ترکیب فوراً اعمال شود." } }) +
                matrixHtml() +
            "</div></section>";

        var how =
            '<section class="section" id="how"><div class="container">' +
                H.sectionHead({ label: { en: "Under the hood", fa: "زیر پوستش" }, title: { en: "Design decisions you can feel.", fa: "تصمیم‌های طراحی که حسشان می‌کنی." }, center: true }) +
                '<div class="explain-grid explain-grid-4">' +
                    '<div class="card card-pad reveal"><span class="icon-badge tone-violet">' + icon("palette") + "</span><strong>" + esc(bi("Tokens, not overrides", "توکن، نه بازنویسی")) + "</strong><p>" + esc(bi("Seven themes are just sets of CSS custom properties on <html>. Every component reads the same tokens, so a theme switch repaints the whole site in one frame.", "هفت پوسته فقط مجموعه‌ای از متغیرهای CSS روی <html> هستند. هر کامپوننت از همان توکن‌ها می‌خواند، پس تغییر پوسته کل سایت را در یک فریم رنگ می‌زند.")) + "</p></div>" +
                    '<div class="card card-pad reveal" style="--delay:.07s"><span class="icon-badge tone-blue">' + icon("layers") + "</span><strong>" + esc(bi("Four layout personalities", "چهار شخصیت چیدمان")) + "</strong><p>" + esc(bi("Each design changes the hero structure, typography, radii, borders and shadow style — not just a colour swap. Editorial uses serif type and rules; Bento uses thick outlines and offset shadows.", "هر طراحی ساختار هیرو، تایپوگرافی، گردی گوشه‌ها، دورخط‌ها و سبک سایه را عوض می‌کند — نه فقط رنگ. ادیتوریال از سریف و خط استفاده می‌کند؛ بنتو از دورخط ضخیم و سایه آفست.")) + "</p></div>" +
                    '<div class="card card-pad reveal" style="--delay:.14s"><span class="icon-badge tone-mint">' + icon("sparkles") + "</span><strong>" + esc(bi("Shadows that follow you", "سایه‌هایی که همراهت می‌آیند")) + "</strong><p>" + esc(bi("A requestAnimationFrame loop lerps your pointer position into CSS variables. The ambient spotlight, floating orbs and tilting card shadows all read those variables — no library involved.", "یک حلقه requestAnimationFrame موقعیت موس را نرم به متغیرهای CSS تبدیل می‌کند. نور پس‌زمینه، گوی‌های شناور و سایه کارت‌های کج همه از همان متغیرها می‌خوانند — بدون کتابخانه.")) + "</p></div>" +
                    '<div class="card card-pad reveal" style="--delay:.21s"><span class="icon-badge tone-amber">' + icon("shield") + "</span><strong>" + esc(bi("Purple in dark, blue in light", "بنفش در تاریک، آبی در روشن")) + "</strong><p>" + esc(bi("Every shadow and glow is written as rgb(var(--shadow-rgb) / alpha). Dark themes define that channel as a deep purple; light themes define it as blue. The rule is enforced in tokens, not by hand.", "هر سایه و درخشش به شکل rgb(var(--shadow-rgb) / alpha) نوشته شده. پوسته‌های تاریک این کانال را بنفش تیره و پوسته‌های روشن آن را آبی تعریف می‌کنند. این قانون در توکن‌ها اجرا می‌شود، نه دستی.")) + "</p></div>" +
                "</div>" +
                '<div class="section-foot"><button class="btn btn-ghost" type="button" data-action="reset-look">' + icon("refresh", "icon-sm") + esc(t(ui.resetLook)) + "</button></div>" +
            "</div></section>";

        return hero + picker + preview + matrix + how + H.ctaPanel();
    };
})();
