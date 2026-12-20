/* =========================================================
   Kiyan Rahmati Portfolio — Page renderers (shell, home, about, contact)
   Route-specific renderers live in js/pages-more.js
========================================================= */
(function () {
    "use strict";

    var D = window.KIYAN_DATA;
    var P = window.KiyanPages = window.KiyanPages || { renderers: {}, binders: {} };
    var currentPage = "home";
    var currentBinder = null;

    /* ---------- shorthand helpers ---------- */
    function K() { return window.Kiyan; }
    function esc(v) { return K().esc(v); }
    function t(v) { return K().t(v); }
    function icon(n, c) { return K().icon(n, c); }
    function url(p) { return K().url(p); }
    function asset(p) { return K().asset(p); }
    function projectUrl(s) { return K().projectUrl(s); }
    function articleUrl(s) { return K().articleUrl(s); }
    function fmtDate(d) { return K().fmtDate(d); }
    function fmtDateShort(d) { return K().fmtDateShort(d); }

    function ext(urlStr, label, cls, iconName) {
        if (!urlStr) return "";
        return '<a class="' + (cls || "text-link") + '" href="' + esc(urlStr) + '" target="_blank" rel="noopener noreferrer">' +
            (iconName ? icon(iconName, "icon-sm") : "") + "<span>" + esc(label) + "</span>" + icon("arrow-up-right", "icon-sm flip-rtl") + "</a>";
    }
    function categoryName(id) {
        var c = D.categories.filter(function (x) { return x.id === id; })[0];
        return c ? t(c.name) : id;
    }
    function glyphFor(p) {
        var words = p.name.en.split(/\s+/).filter(Boolean);
        if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
        return (words[0][0] + words[1][0]).toUpperCase();
    }
    function firstNameOf() { return t(D.profile.firstName); }
    function lastNameOf() {
        var full = t(D.profile.name), first = t(D.profile.firstName);
        return full.replace(first, "").trim() || full;
    }

    function sectionHead(o) {
        return '<div class="section-head' + (o.center ? " center" : "") + ' reveal">' +
            '<span class="section-label">' + esc(t(o.label)) + "</span>" +
            '<h2 class="section-title">' + esc(t(o.title)) + "</h2>" +
            (o.lead ? '<p class="section-lead">' + esc(t(o.lead)) + "</p>" : "") +
        "</div>";
    }

    /* =========================================================
       Shared cards
    ========================================================= */
    function projectCard(p, i, opts) {
        opts = opts || {};
        var ui = D.ui;
        var idx = typeof i === "number" ? i : 0;
        var tech = p.tech.slice(0, 4).map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("");
        var more = p.tech.length > 4 ? '<span class="chip">+' + (p.tech.length - 4) + "</span>" : "";
        var liveBtn = p.live
            ? '<a class="project-live" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">' + icon("external", "icon-sm") + "<span>" + esc(t(ui.visitLive)) + "</span></a>"
            : '<span class="project-live project-live-muted">' + icon("github", "icon-sm") + "<span>" + esc(p.repo) + "</span></span>";
        return '<article class="card project-card tilt-card reveal' + (opts.wide ? " is-wide" : "") + '" style="--card-accent:' + esc(p.accent) + ';--delay:' + ((idx % 3) * 0.08).toFixed(2) + 's">' +
            '<div class="project-visual">' +
                '<div class="project-visual-top">' +
                    '<span class="project-badge">' + esc(categoryName(p.category)) + "</span>" +
                    (p.live ? '<span class="project-badge live">' + esc(t(ui.liveBadge)) + "</span>" : "") +
                    (p.featured ? '<span class="project-badge">✦ ' + esc(t({ en: "Featured", fa: "برگزیده" })) + "</span>" : "") +
                "</div>" +
                '<span class="project-year">' + esc(p.year) + "</span>" +
                '<span class="project-glyph" aria-hidden="true">' + esc(glyphFor(p)) + "</span>" +
            "</div>" +
            '<div class="project-body">' +
                '<h3 class="project-title"><a href="' + projectUrl(p.slug) + '">' + esc(t(p.name)) + "</a></h3>" +
                '<p class="project-tagline">' + esc(t(p.tagline)) + "</p>" +
                '<div class="chip-row">' + tech + more + "</div>" +
                '<div class="project-actions">' +
                    '<span class="project-link">' + esc(t(ui.viewProject)) + icon("arrow-right", "icon-sm flip-rtl") + "</span>" +
                    '<span class="project-actions-right">' +
                        '<span class="project-stars" data-gh-stars data-repo="' + esc(p.repo) + '" hidden></span>' +
                        liveBtn +
                    "</span>" +
                "</div>" +
            "</div>" +
        "</article>";
    }

    function noteCard(a, i) {
        var idx = typeof i === "number" ? i : 0;
        return '<article class="card note-preview-card tilt-card reveal" style="--delay:' + ((idx % 3) * 0.08).toFixed(2) + 's">' +
            '<div class="note-meta"><span class="note-tag" style="color:var(--accent)">' + esc(t(a.tag)) + "</span><span>" + esc(fmtDateShort(a.date)) + "</span><span>·</span><span>" + a.reading + " " + esc(t(D.ui.readingTime)) + "</span></div>" +
            '<h3><a href="' + articleUrl(a.slug) + '">' + esc(t(a.title)) + "</a></h3>" +
            "<p>" + esc(t(a.excerpt)) + "</p>" +
            '<span class="project-link">' + esc(t(D.ui.readMore)) + icon("arrow-right", "icon-sm flip-rtl") + "</span>" +
        "</article>";
    }

    function ctaPanel() {
        var c = D.home.cta, ui = D.ui;
        return '<section class="section cta-section"><div class="container">' +
            '<div class="cta-panel reveal reveal-scale">' +
                '<div class="cta-inner">' +
                    '<span class="section-label">' + esc(t(c.label)) + "</span>" +
                    '<h2 class="cta-title">' + esc(t(c.title)) + "</h2>" +
                    '<p class="cta-text">' + esc(t(c.text)) + "</p>" +
                    '<div class="cta-actions">' +
                        '<a class="btn btn-primary btn-lg" href="' + url("pages/contact/") + '">' + icon("send", "icon-sm") + esc(t(c.primary)) + "</a>" +
                        '<button class="btn btn-secondary btn-lg" type="button" data-action="open-studio">' + icon("palette", "icon-sm") + esc(t(ui.studio)) + "</button>" +
                    "</div>" +
                    '<p class="cta-note">' + esc(t(c.note)) + "</p>" +
                "</div>" +
            "</div>" +
        "</div></section>";
    }

    function pageHero(o) {
        return '<section class="page-hero"><div class="container page-hero-inner">' +
            '<div class="reveal">' +
                '<span class="eyebrow">' + esc(t(o.label)) + "</span>" +
                '<h1 class="page-hero-title">' + esc(t(o.title)) + "</h1>" +
                '<p class="page-hero-lead">' + esc(t(o.lead)) + "</p>" +
                (o.extra || "") +
            "</div>" +
            (o.aside ? '<aside class="page-hero-aside card reveal" style="--delay:.1s">' +
                (o.aside.quote ? '<p class="aside-quote">“' + esc(t(o.aside.quote)) + '”</p>' : "") +
                (o.aside.text ? '<p class="aside-text">' + esc(t(o.aside.text)) + "</p>" : "") +
                (o.aside.meta && o.aside.meta.length ? '<div class="aside-meta">' + o.aside.meta.map(function (m) { return '<span class="aside-tag">' + esc(m) + "</span>"; }).join("") + "</div>" : "") +
            "</aside>" : "") +
        "</div></section>";
    }

    function githubStatusPill() {
        return '<span class="gh-status"><span class="gh-dot" data-gh-status-dot></span><span data-gh-status="label">' + esc(t(D.ui.githubFallback)) + "</span></span>";
    }

    /* =========================================================
       HOME
    ========================================================= */
    function homeHero() {
        var p = D.profile, hero = D.home.hero, ui = D.ui;
        var first = firstNameOf(), last = lastNameOf();
        var photo = asset(p.avatar);
        var alt = t({ en: "Portrait of Kiyan Rahmati", fa: "تصویر کیان رحمتی" });
        var primary = '<a class="btn btn-primary btn-lg" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(hero.primaryCta)) + "</a>";
        var secondary = '<a class="btn btn-secondary btn-lg" href="' + url("pages/contact/") + '">' + icon("send", "icon-sm") + esc(t(hero.secondaryCta)) + "</a>";
        var tertiary = '<a class="btn btn-ghost btn-lg" href="' + url("pages/about/") + '">' + esc(t(hero.tertiaryCta)) + icon("arrow-right", "icon-sm flip-rtl") + "</a>";

        /* --- Aurora --- */
        var aurora =
            '<div class="container hero-variant hero-aurora">' +
                '<div class="hero-copy">' +
                    '<span class="status-pill"><span class="status-dot"></span>' + esc(t(hero.badge)) + "</span>" +
                    '<p class="hero-hello">' + esc(t(hero.greeting)) + "</p>" +
                    '<h1 class="hero-name">' + esc(first) + ' <span class="text-gradient">' + esc(last) + "</span></h1>" +
                    '<p class="hero-role">' + esc(t(hero.role)) + "</p>" +
                    '<p class="hero-lead">' + esc(t(hero.lead)) + "</p>" +
                    '<div class="hero-actions">' + primary + secondary + "</div>" +
                    '<div class="hero-meta">' +
                        '<span class="meta-link">' + icon("map-pin", "icon-sm") + esc(t(p.location)) + "</span>" +
                        '<span class="meta-dot"></span>' +
                        '<a class="meta-link" href="' + url("pages/about/") + '">' + icon("graduation", "icon-sm") + esc(t(p.shortRole)) + "</a>" +
                        '<span class="meta-dot"></span>' +
                        '<a class="meta-link" href="' + url("pages/designs/") + '">' + icon("palette", "icon-sm") + (K().state.lang === "fa" ? "۷ پوسته × ۴ طراحی" : "7 themes × 4 designs") + "</a>" +
                    "</div>" +
                "</div>" +
                '<div class="hero-visual">' +
                    '<div class="portrait-glow" aria-hidden="true"></div>' +
                    '<span class="hero-ring ring-1" aria-hidden="true"></span>' +
                    '<span class="hero-ring ring-2" aria-hidden="true"></span>' +
                    '<div class="portrait-card tilt-card">' +
                        '<div class="portrait-frame"><img src="' + photo + '" alt="' + esc(alt) + '" width="1080" height="1440" fetchpriority="high"></div>' +
                        '<div class="portrait-caption"><div><strong>' + esc(t(p.name)) + "</strong><span>" + esc(t(hero.photoCaption)) + "</span></div>" +
                            '<span class="chip chip-accent">' + esc(t({ en: "Open to work", fa: "آماده کار" })) + "</span></div>" +
                    "</div>" +
                    '<span class="float-chip chip-1">' + icon("sparkles", "icon-sm") + esc(t(hero.bentoSticker2)) + "</span>" +
                    '<span class="float-chip chip-2">' + icon("code", "icon-sm") + "Laravel + Vue</span>" +
                    '<span class="float-chip chip-3">' + icon("briefcase", "icon-sm") + "ARTAX DEV</span>" +
                "</div>" +
            "</div>";

        /* --- Editorial --- */
        var editorial =
            '<div class="container hero-variant hero-editorial">' +
                '<div class="ed-topline">' +
                    "<span>" + esc(t(hero.editorialKicker)) + "</span>" +
                    "<span>" + esc(t(p.location)) + "</span>" +
                    '<span class="ed-status">' + esc(t(p.availability)) + "</span>" +
                "</div>" +
                '<div class="ed-body">' +
                    "<div>" +
                        '<p class="ed-greeting">' + esc(t(hero.greeting)) + "</p>" +
                        '<h1 class="ed-name"><span>' + esc(first) + '</span><span class="ed-last">' + esc(last) + "</span></h1>" +
                        '<p class="ed-role">' + esc(t(hero.role)) + "</p>" +
                        '<div class="ed-columns">' +
                            '<p class="ed-lead">' + esc(t(hero.lead)) + "</p>" +
                            '<p class="ed-quote">' + esc(t(hero.editorialQuote)) + "</p>" +
                        "</div>" +
                        '<div class="hero-actions">' + primary + '<a class="btn btn-outline btn-lg" href="' + url("pages/contact/") + '">' + esc(t(hero.secondaryCta)) + "</a></div>" +
                    "</div>" +
                    '<aside class="ed-aside">' +
                        '<figure class="ed-portrait">' +
                            '<img src="' + photo + '" alt="' + esc(alt) + '" width="1080" height="1440">' +
                            "<figcaption><span>" + esc(t(p.name)) + "</span><span>Rasht · IR</span></figcaption>" +
                        "</figure>" +
                        '<div class="ed-aside-meta"><span>' + esc(t(hero.editorialKicker)) + "</span><span>2022 → 2026</span></div>" +
                        '<div class="chip-row">' +
                            ["Laravel", "Vue", "PHP", "MySQL", "TypeScript", "React"].map(function (x) { return '<span class="chip">' + x + "</span>"; }).join("") +
                        "</div>" +
                        '<a class="text-link" href="' + url("pages/journey/") + '">' + esc(t(hero.tertiaryCta)) + icon("arrow-right", "icon-sm flip-rtl") + "</a>" +
                    "</aside>" +
                "</div>" +
                '<div class="ed-bottomline">' +
                    '<div class="ed-tags"><span>' + esc(t({ en: "Web development", fa: "توسعه وب" })) + "</span><span>" + esc(t({ en: "Backend & APIs", fa: "بک‌اند و API" })) + "</span><span>" + esc(t({ en: "ARTAX DEV", fa: "ARTAX DEV" })) + "</span><span>" + esc(t({ en: "Open source", fa: "متن‌باز" })) + "</span></div>" +
                    "<span>" + esc(t(D.ui.lastUpdated)) + "</span>" +
                "</div>" +
            "</div>";

        /* --- Bento --- */
        var bento =
            '<div class="container hero-variant hero-bento">' +
                '<div class="bento-hero-grid">' +
                    '<div class="bento-tile bento-name tilt-card">' +
                        '<span class="bento-sticker">' + esc(t(hero.bentoSticker1)) + "</span>" +
                        '<div><p class="bento-hello">' + esc(t(hero.bentoHello)) + "</p>" +
                        "<h1>" + esc(first) + "<span>" + esc(last) + "</span></h1>" +
                        '<p class="bento-role">' + esc(t(hero.role)) + "</p></div>" +
                    "</div>" +
                    '<div class="bento-tile bento-photo">' +
                        '<img src="' + photo + '" alt="' + esc(alt) + '" width="1080" height="1440">' +
                        '<span class="bento-badge">' + esc(t(hero.bentoSticker2)) + "</span>" +
                    "</div>" +
                    '<div class="bento-tile bento-copy tilt-card">' +
                        "<p>" + esc(t(hero.leadShort)) + "</p>" +
                    "</div>" +
                    '<div class="bento-tile bento-stat bento-stat-1"><strong>2022</strong><span>' + esc(t({ en: "Coding since", fa: "از سال" })) + "</span></div>" +
                    '<div class="bento-tile bento-stat bento-stat-2"><strong>18</strong><span>' + esc(t({ en: "Public repos", fa: "مخزن عمومی" })) + "</span></div>" +
                    '<div class="bento-tile bento-actions">' +
                        '<a class="btn btn-primary" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(hero.primaryCta)) + "</a>" +
                        '<a class="btn btn-secondary" href="' + url("pages/about/") + '">' + esc(t(hero.tertiaryCta)) + "</a>" +
                        '<button class="btn btn-ghost" type="button" data-action="open-studio">' + icon("palette", "icon-sm") + esc(t(D.ui.studioShort)) + "</button>" +
                    "</div>" +
                    '<div class="bento-tile bento-now"><span class="bento-dot"></span><span>' + esc(t(p.availability)) + "</span></div>" +
                "</div>" +
            "</div>";

        /* --- Terminal --- */
        var lines = (hero.terminalLines || []).map(function (line) {
            if (line.indexOf("$ ") === 0) {
                var hot = line.indexOf("say-hello") !== -1 ? " hot" : "";
                return '<div class="term-line term-cmd' + hot + '"><span class="prompt">$</span><span>' + esc(line.slice(2)) + "</span></div>";
            }
            var cls = /frontend|backend|tools/.test(line) ? " term-out dim" : (line.indexOf("next:") === 0 ? " hot" : "");
            return '<div class="term-line term-out' + cls + '">' + esc(line) + "</div>";
        }).join("");
        var terminal =
            '<div class="container hero-variant hero-terminal">' +
                '<div class="term-window">' +
                    '<div class="term-bar">' +
                        '<span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
                        '<span class="term-title">kiyan@portfolio: ~/about</span>' +
                        '<span class="term-tag">zsh</span>' +
                    "</div>" +
                    '<div class="term-body">' +
                        '<div class="term-main">' +
                            '<div class="term-lines" aria-label="Terminal introduction">' +
                                lines +
                                '<div class="term-line term-cmd"><span class="prompt">$</span><span class="term-caret" aria-hidden="true"></span></div>' +
                            "</div>" +
                            '<div class="term-cta">' + primary + '<a class="btn btn-secondary" href="' + url("pages/about/") + '">' + esc(t(hero.tertiaryCta)) + "</a></div>" +
                        "</div>" +
                        '<aside class="term-side">' +
                            '<div class="term-id">' +
                                '<img src="' + photo + '" alt="' + esc(alt) + '" width="62" height="62">' +
                                "<div><strong>" + esc(t(p.name)) + "</strong><span>" + esc(t(hero.role)) + '</span><span class="term-status"><i></i>' + esc(t(p.availability)) + "</span></div>" +
                            "</div>" +
                            '<ul class="term-facts">' +
                                '<li><span>location</span><b>' + esc(t(p.location)) + "</b></li>" +
                                '<li><span>education</span><b>' + esc(t(p.shortRole)) + "</b></li>" +
                                '<li><span>studio</span><b>ARTAX DEV</b></li>' +
                                '<li><span>repos</span><b data-gh-count>18</b></li>' +
                                '<li><span>theme</span><b>' + K().state.design + " / " + K().state.theme + "</b></li>" +
                            "</ul>" +
                        "</aside>" +
                    "</div>" +
                "</div>" +
            "</div>";

        return '<section class="hero" id="top">' + aurora + editorial + bento + terminal + "</section>";
    }

    function homeTicker() {
        var items = D.home.ticker.map(function (item) {
            return '<span class="ticker-item"><span class="spark" aria-hidden="true">✦</span>' + esc(t(item)) + "</span>";
        }).join("");
        return '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + items + items + "</div></div>";
    }

    function homeStats() {
        var cards = D.home.stats.map(function (s, i) {
            var value = s.value;
            if (value === "18") value = '<span data-count="18">18</span>';
            else if (value === "12") value = '<span data-count="12" data-suffix="+">12+</span>';
            return '<div class="stat-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                '<span class="stat-value">' + value + "</span>" +
                '<span class="stat-label">' + esc(t(s.label)) + "</span>" +
                '<span class="stat-note">' + esc(t(s.note)) + "</span>" +
            "</div>";
        }).join("");
        return '<section class="stats-section"><div class="container"><div class="stats-grid">' + cards + "</div></div></section>";
    }

    function homeIntro() {
        var intro = D.home.intro;
        return '<section class="section" id="intro"><div class="container intro-grid">' +
            '<div class="intro-copy reveal">' +
                '<span class="section-label">' + esc(t(intro.label)) + "</span>" +
                '<h2 class="section-title">' + esc(t(intro.title)) + "</h2>" +
                '<div class="prose">' + intro.paragraphs.map(function (x) { return "<p>" + esc(t(x)) + "</p>"; }).join("") + "</div>" +
                '<p class="intro-signature">' + icon("pen", "icon-sm") + esc(t(intro.signature)) + "</p>" +
            "</div>" +
            '<div class="intro-cards">' +
                intro.cards.map(function (c, i) {
                    return '<div class="card intro-card tilt-card reveal" style="--delay:' + (i * 0.08).toFixed(2) + 's">' +
                        '<span class="icon-badge">' + icon(c.icon) + "</span>" +
                        "<div><h3>" + esc(t(c.title)) + "</h3><p>" + esc(t(c.text)) + "</p></div>" +
                    "</div>";
                }).join("") +
            "</div>" +
        "</div></section>";
    }

    function homeServices() {
        var s = D.home.services;
        return '<section class="section section-alt" id="services"><div class="container">' +
            sectionHead({ label: s.label, title: s.title, lead: s.lead }) +
            '<div class="services-grid">' +
                s.items.map(function (it, i) {
                    return '<article class="card service-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                        '<span class="icon-badge tone-' + it.tone + '">' + icon(it.icon) + "</span>" +
                        "<h3>" + esc(t(it.title)) + "</h3>" +
                        "<p>" + esc(t(it.text)) + "</p>" +
                        '<div class="chip-row">' + it.tags.map(function (tag) { return '<span class="chip">' + esc(tag) + "</span>"; }).join("") + "</div>" +
                    "</article>";
                }).join("") +
            "</div>" +
        "</div></section>";
    }

    function homeFeatured() {
        var f = D.home.featured, ui = D.ui;
        var featured = D.projects.filter(function (p) { return p.featured; });
        var rest = D.projects.filter(function (p) { return !p.featured; });
        var picks = featured.concat(rest).slice(0, 6);
        return '<section class="section" id="work"><div class="container">' +
            '<div class="section-head-row reveal">' +
                '<div class="section-head">' +
                    '<span class="section-label">' + esc(t(f.label)) + "</span>" +
                    '<h2 class="section-title">' + esc(t(f.title)) + "</h2>" +
                    '<p class="section-lead">' + esc(t(f.lead)) + "</p>" +
                "</div>" +
                '<a class="btn btn-secondary hide-mobile" href="' + url("pages/projects/") + '">' + esc(t(ui.allProjects)) + icon("arrow-right", "icon-sm flip-rtl") + "</a>" +
            "</div>" +
            '<div class="featured-grid" style="margin-top:36px">' +
                picks.map(function (p, i) { return projectCard(p, i, { wide: i === 0 || i === 3 }); }).join("") +
            "</div>" +
            '<div class="section-foot"><a class="btn btn-primary" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(ui.allProjects)) + " · 18</a></div>" +
        "</div></section>";
    }

    function homeSkills() {
        var s = D.home.skillsPreview;
        return '<section class="section section-alt" id="toolbox"><div class="container">' +
            sectionHead({ label: s.label, title: s.title, lead: s.lead }) +
            '<div class="skills-preview-grid">' +
                s.groups.map(function (g, i) {
                    return '<article class="card skill-preview-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                        '<span class="icon-badge tone-' + (["violet", "blue", "mint", "amber"][i] || "violet") + '">' + icon(g.icon) + "</span>" +
                        "<h3>" + esc(t(g.title)) + "</h3>" +
                        "<p>" + esc(t(g.text)) + "</p>" +
                        '<div class="chip-row">' + g.items.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</div>" +
                    "</article>";
                }).join("") +
            "</div>" +
            '<div class="section-foot"><a class="btn btn-secondary" href="' + url("pages/skills/") + '">' + icon("cpu", "icon-sm") + esc(t(s.cta)) + "</a></div>" +
        "</div></section>";
    }

    function homeProcess() {
        var p = D.home.process;
        return '<section class="section" id="process"><div class="container">' +
            sectionHead({ label: p.label, title: p.title, lead: p.lead, center: true }) +
            '<div class="process-grid">' +
                p.steps.map(function (st, i) {
                    return '<article class="card process-card tilt-card reveal" style="--delay:' + ((i % 3) * 0.08).toFixed(2) + 's">' +
                        '<span class="process-no" aria-hidden="true">' + esc(st.no) + "</span>" +
                        "<h3>" + esc(t(st.title)) + "</h3>" +
                        "<p>" + esc(t(st.text)) + "</p>" +
                    "</article>";
                }).join("") +
            "</div>" +
        "</div></section>";
    }

    function homeJourney() {
        var j = D.home.journeyPreview;
        return '<section class="section section-alt" id="journey"><div class="container">' +
            sectionHead({ label: j.label, title: j.title, lead: j.lead }) +
            '<div class="journey-preview-grid">' +
                D.journeyPreview.map(function (x, i) {
                    return '<article class="card journey-preview-card tilt-card reveal" style="--delay:' + (i * 0.08).toFixed(2) + 's">' +
                        '<span class="period">' + esc(t(x.period)) + "</span>" +
                        "<h3>" + esc(t(x.title)) + "</h3>" +
                        "<p>" + esc(t(x.text)) + "</p>" +
                    "</article>";
                }).join("") +
            "</div>" +
            '<div class="section-foot"><a class="btn btn-secondary" href="' + url("pages/journey/") + '">' + icon("map-pin", "icon-sm") + esc(t(j.cta)) + "</a></div>" +
        "</div></section>";
    }

    function homeNotes() {
        var n = D.home.notesPreview;
        return '<section class="section" id="notes"><div class="container">' +
            '<div class="section-head-row reveal">' +
                '<div class="section-head">' +
                    '<span class="section-label">' + esc(t(n.label)) + "</span>" +
                    '<h2 class="section-title">' + esc(t(n.title)) + "</h2>" +
                    '<p class="section-lead">' + esc(t(n.lead)) + "</p>" +
                "</div>" +
                '<a class="btn btn-secondary hide-mobile" href="' + url("pages/articles/") + '">' + esc(t(D.ui.allNotes)) + icon("arrow-right", "icon-sm flip-rtl") + "</a>" +
            "</div>" +
            '<div class="notes-preview-grid" style="margin-top:36px">' +
                D.articles.slice(0, 3).map(function (a, i) { return noteCard(a, i); }).join("") +
            "</div>" +
            '<div class="section-foot"><a class="btn btn-secondary" href="' + url("pages/articles/") + '">' + icon("pen", "icon-sm") + esc(t(n.cta)) + " · " + D.articles.length + "</a></div>" +
        "</div></section>";
    }

    function homeNow() {
        var n = D.home.now;
        return '<section class="section section-alt" id="now"><div class="container">' +
            sectionHead({ label: n.label, title: n.title, lead: n.lead }) +
            '<div class="now-grid">' +
                '<div class="now-items">' +
                    n.items.map(function (it, i) {
                        return '<article class="card now-card tilt-card reveal" style="--delay:' + (i * 0.06).toFixed(2) + 's">' +
                            '<span class="icon-badge">' + icon(it.icon) + "</span>" +
                            "<h3>" + esc(t(it.title)) + "</h3>" +
                            "<p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
                '<aside class="now-quote reveal" style="--delay:.15s">' +
                    "<blockquote>" + esc(t(n.quote)) + "</blockquote>" +
                    "<cite>— " + esc(t(D.profile.name)) + " · " + esc(t(D.profile.role)) + "</cite>" +
                "</aside>" +
            "</div>" +
        "</div></section>";
    }

    function homePrinciples() {
        var pr = D.home.principles;
        return '<section class="section" id="principles"><div class="container">' +
            sectionHead({ label: pr.label, title: pr.title, lead: pr.lead, center: true }) +
            '<div class="principles-grid">' +
                pr.items.map(function (it, i) {
                    return '<article class="card principle-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                        '<span class="icon-badge">' + icon(it.icon) + "</span>" +
                        "<h3>" + esc(t(it.title)) + "</h3>" +
                        "<p>" + esc(t(it.text)) + "</p>" +
                    "</article>";
                }).join("") +
            "</div>" +
        "</div></section>";
    }

    P.renderers.home = function () {
        return homeHero() + homeTicker() + homeStats() + homeIntro() + homeServices() + homeFeatured() +
            homeSkills() + homeProcess() + homeJourney() + homeNotes() + homeNow() + homePrinciples() + ctaPanel();
    };

    /* =========================================================
       ABOUT
    ========================================================= */
    P.renderers.about = function () {
        var a = D.about, p = D.profile, ui = D.ui;
        var story =
            '<section class="section" id="story"><div class="container intro-grid">' +
                '<div class="intro-copy reveal">' +
                    '<span class="section-label">' + esc(t(a.story.label)) + "</span>" +
                    '<h2 class="section-title">' + esc(t(a.story.title)) + "</h2>" +
                    '<div class="prose">' + a.story.paragraphs.map(function (x) { return "<p>" + esc(t(x)) + "</p>"; }).join("") + "</div>" +
                "</div>" +
                '<aside class="intro-cards">' +
                    '<div class="card card-pad reveal">' +
                        '<h3 class="mini-title">' + esc(t({ en: "Quick facts", fa: "در یک نگاه" })) + "</h3>" +
                        '<ul class="fact-list">' +
                            p.facts.map(function (f) {
                                return '<li class="fact-row">' + icon(f.icon, "icon-sm") + '<span><small>' + esc(t(f.label)) + "</small><strong>" + esc(t(f.value)) + "</strong></span></li>";
                            }).join("") +
                        "</ul>" +
                    "</div>" +
                    '<div class="card card-pad reveal" style="--delay:.1s">' +
                        '<h3 class="mini-title">' + esc(t({ en: "Elsewhere", fa: "جاهای دیگر" })) + "</h3>" +
                        '<div class="profile-links">' +
                            p.links.filter(function (l) { return l.id !== "email"; }).map(function (l) {
                                return '<a class="profile-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
                                    '<span class="profile-link-icon tone-' + (l.tone === "ink" ? "violet" : l.tone) + '">' + icon(l.icon, "icon-sm") + "</span>" +
                                    '<span class="profile-link-body"><strong>' + esc(l.label) + '</strong><small>' + esc(l.handle) + "</small></span>" +
                                    icon("arrow-up-right", "icon-sm flip-rtl") +
                                "</a>";
                            }).join("") +
                        "</div>" +
                    "</div>" +
                "</aside>" +
            "</div></section>";

        var pillars =
            '<section class="section section-alt" id="pillars"><div class="container">' +
                sectionHead({ label: a.pillars.label, title: a.pillars.title, center: true }) +
                '<div class="principles-grid">' +
                    a.pillars.items.map(function (it, i) {
                        return '<article class="card principle-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                            '<span class="icon-badge">' + icon(it.icon) + "</span>" +
                            "<h3>" + esc(t(it.title)) + "</h3>" +
                            "<p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var education =
            '<section class="section" id="education"><div class="container">' +
                sectionHead({ label: a.education.label, title: a.education.title }) +
                '<div class="edu-grid">' +
                    a.education.items.map(function (it, i) {
                        return '<article class="card edu-card tilt-card reveal" style="--delay:' + (i * 0.08).toFixed(2) + 's">' +
                            '<span class="chip chip-accent">' + esc(t(it.tag)) + "</span>" +
                            "<h3>" + esc(t(it.title)) + "</h3>" +
                            '<p class="edu-org">' + icon("map-pin", "icon-sm") + esc(t(it.org)) + "</p>" +
                            "<p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var artax =
            '<section class="section" id="artax" style="padding-top:0"><div class="container">' +
                '<div class="artax-panel reveal reveal-scale">' +
                    '<div class="artax-copy">' +
                        '<span class="section-label">' + esc(t(a.artax.label)) + "</span>" +
                        '<h2 class="section-title">' + esc(t(a.artax.title)) + "</h2>" +
                        '<div class="prose">' + a.artax.paragraphs.map(function (x) { return "<p>" + esc(t(x)) + "</p>"; }).join("") + "</div>" +
                        '<div class="hero-actions" style="margin-top:26px">' +
                            ext(a.artax.url, t(a.artax.cta), "btn btn-primary", "external") +
                            '<a class="btn btn-secondary" href="' + url("pages/projects/") + '">' + icon("layers", "icon-sm") + esc(t(ui.nav.projects)) + "</a>" +
                        "</div>" +
                    "</div>" +
                    '<div class="artax-facts">' +
                        '<div class="artax-stat"><strong>2</strong><span>' + esc(t({ en: "people, one shared standard", fa: "نفر، یک استاندارد مشترک" })) + "</span></div>" +
                        '<div class="artax-stat"><strong>5</strong><span>' + esc(t({ en: "themes on the studio site", fa: "پوسته در سایت استودیو" })) + "</span></div>" +
                        '<div class="artax-stat"><strong>PHP + Ruby</strong><span>' + esc(t({ en: "dual backend options", fa: "دو گزینه بک‌اند" })) + "</span></div>" +
                        '<div class="artax-stat"><strong>Zarinpal</strong><span>' + esc(t({ en: "demo checkout flow", fa: "جریان پرداخت نمایشی" })) + "</span></div>" +
                    "</div>" +
                "</div>" +
            "</div></section>";

        var beyond =
            '<section class="section section-alt" id="beyond"><div class="container">' +
                sectionHead({ label: a.beyond.label, title: a.beyond.title, center: true }) +
                '<div class="services-grid">' +
                    a.beyond.items.map(function (it, i) {
                        return '<article class="card service-card tilt-card reveal" style="--delay:' + (i * 0.07).toFixed(2) + 's">' +
                            '<span class="icon-badge tone-' + (["rose", "violet", "amber", "blue"][i] || "violet") + '">' + icon(it.icon) + "</span>" +
                            "<h3>" + esc(t(it.title)) + "</h3>" +
                            "<p>" + esc(t(it.text)) + "</p>" +
                        "</article>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        var hero = pageHero({
            label: a.hero.label, title: a.hero.title, lead: a.hero.lead,
            aside: { quote: a.hero.quote, meta: [t(p.location), t(p.shortRole), "ARTAX DEV", "2022 → 2026"] }
        });
        return hero + story + pillars + education + artax + beyond + ctaPanel();
    };

    /* =========================================================
       CONTACT
    ========================================================= */
    function contactHref() { return "mailto:" + D.profile.email; }

    P.copyMessage = function () {
        var f = D.contact.form;
        var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
        var name = get("contact-name"), email = get("contact-email"), subject = get("contact-subject"), message = get("contact-message");
        if (!name && !email && !subject && !message) {
            K().toast(t(f.required));
            return;
        }
        var body = (K().state.lang === "fa" ? "سلام کیان،\n\n" : "Hi Kiyan,\n\n") + message + "\n\n—\n" + name + (email ? "\n" + email : "");
        K().copyText(body).then(function () { K().toast(t(f.copied)); });
    };

    P.renderers.contact = function () {
        var c = D.contact, f = c.form, p = D.profile, ui = D.ui;
        var hero = pageHero({
            label: c.hero.label, title: c.hero.title, lead: c.hero.lead,
            aside: { quote: c.hero.note, meta: [p.email, t(p.location), "FA / EN"] }
        });

        var options =
            '<section class="section-tight"><div class="container"><div class="services-grid">' +
                c.options.map(function (o, i) {
                    return '<article class="card service-card tilt-card reveal" style="--delay:' + (i * 0.06).toFixed(2) + 's">' +
                        '<span class="icon-badge tone-' + o.tone + '">' + icon(o.icon) + "</span>" +
                        "<h3>" + esc(t(o.title)) + "</h3>" +
                        "<p>" + esc(t(o.text)) + "</p>" +
                    "</article>";
                }).join("") +
            "</div></div></section>";

        var formHtml =
            '<section class="section" id="write" style="padding-top:24px"><div class="container contact-layout">' +
                '<div class="card contact-form-card reveal">' +
                    '<span class="section-label">' + esc(t(f.label)) + "</span>" +
                    '<h2 class="section-title form-title">' + esc(t(f.title)) + "</h2>" +
                    '<p class="form-lead">' + esc(t(f.lead)) + "</p>" +
                    '<form id="contact-form" novalidate>' +
                        '<div class="form-row">' +
                            '<div class="field"><label for="contact-name">' + esc(t(f.name)) + ' <span aria-hidden="true">*</span></label><input id="contact-name" name="name" type="text" autocomplete="name" placeholder="' + esc(t(f.namePh)) + '" required></div>' +
                            '<div class="field"><label for="contact-email">' + esc(t(f.email)) + ' <span aria-hidden="true">*</span></label><input id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t(f.emailPh)) + '" required></div>' +
                        "</div>" +
                        '<div class="form-row">' +
                            '<div class="field"><label for="contact-topic">' + esc(t(f.topic)) + '</label><select id="contact-topic" name="topic">' +
                                f.topics.map(function (tp) { return '<option value="' + esc(tp.value) + '">' + esc(t(tp.label)) + "</option>"; }).join("") +
                            "</select></div>" +
                            '<div class="field"><label for="contact-subject">' + esc(t(f.subject)) + ' <span aria-hidden="true">*</span></label><input id="contact-subject" name="subject" type="text" placeholder="' + esc(t(f.subjectPh)) + '" required></div>' +
                        "</div>" +
                        '<div class="field"><label for="contact-message">' + esc(t(f.message)) + ' <span aria-hidden="true">*</span></label><textarea id="contact-message" name="message" rows="7" placeholder="' + esc(t(f.messagePh)) + '" required></textarea></div>' +
                        '<div class="contact-status" id="contact-status" role="status" aria-live="polite"></div>' +
                        '<div class="form-actions">' +
                            '<button class="btn btn-primary btn-lg" type="submit">' + icon("send", "icon-sm") + esc(t(f.submit)) + "</button>" +
                            '<button class="btn btn-secondary btn-lg" type="button" data-action="copy-message">' + icon("copy", "icon-sm") + esc(t(f.copy)) + "</button>" +
                        "</div>" +
                        '<p class="form-note">' + icon("shield", "icon-sm") + "<span>" + esc(t({ en: "No server, no tracking: the form only prepares an email in your own mail app.", fa: "بدون سرور، بدون ردیابی: فرم فقط یک ایمیل در برنامه ایمیل خودت آماده می‌کند." })) + "</span></p>" +
                    "</form>" +
                "</div>" +
                '<aside class="contact-aside">' +
                    '<div class="card card-pad reveal" style="--delay:.08s">' +
                        '<h3 class="mini-title">' + esc(t(f.direct)) + "</h3>" +
                        '<a class="contact-email-big" href="' + contactHref() + '">' + icon("mail", "icon-sm") + "<span>" + esc(f.directEmail) + "</span></a>" +
                        '<div class="hero-actions" style="margin-top:16px">' +
                            '<button class="btn btn-secondary btn-sm" type="button" data-action="copy-text" data-copy="' + esc(f.directEmail) + '">' + icon("copy", "icon-sm") + esc(t({ en: "Copy email", fa: "کپی ایمیل" })) + "</button>" +
                            '<a class="btn btn-primary btn-sm" href="' + contactHref() + '">' + icon("send", "icon-sm") + esc(t({ en: "Email me", fa: "ایمیل بزن" })) + "</a>" +
                        "</div>" +
                    "</div>" +
                    '<div class="card card-pad reveal" style="--delay:.14s">' +
                        '<h3 class="mini-title">' + esc(t(ui.footerProfiles)) + "</h3>" +
                        '<div class="profile-links">' +
                            p.links.filter(function (l) { return l.id !== "email"; }).map(function (l) {
                                return '<a class="profile-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
                                    '<span class="profile-link-icon tone-' + (l.tone === "ink" ? "violet" : l.tone) + '">' + icon(l.icon, "icon-sm") + "</span>" +
                                    '<span class="profile-link-body"><strong>' + esc(l.label) + '</strong><small>' + esc(l.handle) + "</small></span>" +
                                    icon("arrow-up-right", "icon-sm flip-rtl") +
                                "</a>";
                            }).join("") +
                        "</div>" +
                    "</div>" +
                    '<div class="card card-pad contact-avail reveal" style="--delay:.2s">' +
                        '<span class="status-pill"><span class="status-dot"></span>' + esc(t(p.availability)) + "</span>" +
                        '<ul class="fact-list compact">' +
                            '<li class="fact-row">' + icon("map-pin", "icon-sm") + '<span><small>' + esc(t(p.facts[0].label)) + "</small><strong>" + esc(t(p.facts[0].value)) + "</strong></span></li>" +
                            '<li class="fact-row">' + icon("clock", "icon-sm") + '<span><small>' + esc(t({ en: "Time zone", fa: "منطقه زمانی" })) + "</small><strong>" + esc(t(p.timezone)) + "</strong></span></li>" +
                            '<li class="fact-row">' + icon("globe", "icon-sm") + '<span><small>' + esc(t({ en: "Languages", fa: "زبان‌ها" })) + "</small><strong>" + (K().state.lang === "fa" ? "فارسی (مادری) · انگلیسی (حرفه‌ای)" : "Persian (native) · English (professional)") + "</strong></span></li>" +
                        "</ul>" +
                    "</div>" +
                "</aside>" +
            "</div></section>";

        var faq =
            '<section class="section section-alt" id="faq"><div class="container-narrow">' +
                sectionHead({ label: c.faq.label, title: c.faq.title, center: true }) +
                '<div class="faq-list">' +
                    c.faq.items.map(function (item, i) {
                        return '<details class="faq-item card reveal" style="--delay:' + (i * 0.05).toFixed(2) + 's"' + (i === 0 ? " open" : "") + ">" +
                            "<summary><span>" + esc(t(item.q)) + "</span>" + icon("chevron-down", "icon-sm") + "</summary>" +
                            '<div class="faq-answer"><p>' + esc(t(item.a)) + "</p></div>" +
                        "</details>";
                    }).join("") +
                "</div>" +
            "</div></section>";

        return hero + options + formHtml + faq + ctaPanel();
    };

    /* =========================================================
       NOT FOUND
    ========================================================= */
    P.notFoundHtml = function (kind, slug) {
        var ui = D.ui;
        var isItem = kind === "project" || kind === "article";
        var title, lead, primaryHref, primaryLabel;
        if (kind === "project") {
            title = K().state.lang === "fa" ? "این پروژه پیدا نشد." : "That project could not be found.";
            lead = K().state.lang === "fa"
                ? "آدرس «" + (slug || "") + "» با هیچ‌کدام از ۱۸ پروژه هم‌خوانی نداشت. شاید نام مخزن تغییر کرده؛ از فهرست کامل یکی را انتخاب کن."
                : "The address “" + (slug || "") + "” does not match any of the 18 projects. The repository name may have changed — pick one from the full list.";
            primaryHref = url("pages/projects/"); primaryLabel = t(ui.allProjects);
        } else {
            title = t(ui.pageNotFound);
            lead = t(ui.notFoundLead);
            primaryHref = url(""); primaryLabel = t(ui.notFoundCta);
        }
        var picks = D.projects.slice(0, 3).map(function (p, i) { return projectCard(p, i); }).join("");
        return '<section class="section notfound"><div class="container">' +
            '<div class="notfound-head reveal">' +
                '<p class="notfound-code" aria-hidden="true">404</p>' +
                '<span class="eyebrow">' + esc(K().state.lang === "fa" ? "خطای ۴۰۴" : "Error 404") + "</span>" +
                '<h1 class="page-hero-title">' + esc(title) + "</h1>" +
                '<p class="page-hero-lead">' + esc(lead) + "</p>" +
                '<div class="hero-actions" style="justify-content:center">' +
                    '<a class="btn btn-primary btn-lg" href="' + primaryHref + '">' + icon(isItem ? "layers" : "home", "icon-sm") + esc(primaryLabel) + "</a>" +
                    '<button class="btn btn-secondary btn-lg" type="button" data-action="open-search">' + icon("search", "icon-sm") + esc(t(ui.search)) + "</button>" +
                    (isItem ? '<a class="btn btn-ghost btn-lg" href="' + url("") + '">' + esc(t(ui.notFoundCta)) + "</a>" : '<a class="btn btn-ghost btn-lg" href="' + url("pages/projects/") + '">' + esc(t(ui.allProjects)) + "</a>") +
                "</div>" +
            "</div>" +
            (isItem ? '<div class="notfound-picks"><h2 class="mini-title" style="text-align:center;margin-bottom:22px">' + esc(K().state.lang === "fa" ? "شاید دنبال یکی از این‌ها بودی" : "Maybe you were looking for one of these") + '</h2><div class="featured-grid">' + picks + "</div></div>" : "") +
        "</div></section>";
    };

    /* =========================================================
       Router
    ========================================================= */
    var SITE_BASE = "https://kiyan-rahmati.github.io/";
    var PAGE_META = {
        home: {
            canonical: "",
            title: { en: "Kiyan Rahmati · Software Developer & Founder of ARTAX DEV", fa: "کیان رحمتی · توسعه‌دهنده نرم‌افزار و بنیان‌گذار ARTAX DEV" },
            description: { en: "Portfolio of Kiyan Rahmati — Software Developer, founder of ARTAX DEV and Computer Engineering student at the University of Guilan. Laravel, Vue, React, PHP, MySQL and 18 public repositories on GitHub.", fa: "نمونه‌کار کیان رحمتی — توسعه‌دهنده نرم‌افزار، بنیان‌گذار ARTAX DEV و دانشجوی مهندسی کامپیوتر دانشگاه گیلان. لاراول، ویو، ری‌اکت، PHP، MySQL و ۱۸ مخزن عمومی در گیت‌هاب." }
        },
        about: {
            canonical: "pages/about/",
            title: { en: "About Kiyan Rahmati · Developer, Student & Founder of ARTAX DEV", fa: "درباره کیان رحمتی · توسعه‌دهنده، دانشجو و بنیان‌گذار ARTAX DEV" },
            description: { en: "The story of Kiyan Rahmati: Computer Engineering student at the University of Guilan, founder of ARTAX DEV, and web developer building practical, human-friendly software since 2022.", fa: "داستان کیان رحمتی: دانشجوی مهندسی کامپیوتر دانشگاه گیلان، بنیان‌گذار ARTAX DEV و توسعه‌دهنده وب که از ۲۰۲۲ نرم‌افزارهای کاربردی و انسان‌محور می‌سازد." }
        },
        projects: {
            canonical: "pages/projects/",
            title: { en: "Projects · 18 Public Repositories · Kiyan Rahmati", fa: "پروژه‌ها · ۱۸ مخزن عمومی · کیان رحمتی" },
            description: { en: "Explore 18 projects by Kiyan Rahmati — Laravel and Vue web apps, C# console games, browser tools and learning experiments, with live demos where available.", fa: "۱۸ پروژه کیان رحمتی را ببین — اپ‌های وب لاراول و ویو، بازی‌های کنسولی C#، ابزارهای مرورگر و آزمایش‌های یادگیری، همراه با دموی زنده در دسترس." }
        },
        project: {
            canonical: "pages/project/",
            title: { en: "Project Case Study · Kiyan Rahmati", fa: "مطالعه پروژه · کیان رحمتی" },
            description: { en: "A detailed case study of a project by Kiyan Rahmati: overview, features, architecture, stack and an honest note about what is real and what is simulated.", fa: "مطالعه کامل یکی از پروژه‌های کیان رحمتی: نمای کلی، قابلیت‌ها، معماری، استک و نکته‌ای صادقانه درباره آنچه واقعی و آنچه شبیه‌سازی‌شده است." }
        },
        skills: {
            canonical: "pages/skills/",
            title: { en: "Skills & Tech Stack · Kiyan Rahmati", fa: "مهارت‌ها و استک فناوری · کیان رحمتی" },
            description: { en: "The toolbox of Kiyan Rahmati: frontend (HTML, CSS, JavaScript, Vue, React), backend (PHP, Laravel, Node), databases (MySQL), C#, Python and everyday developer tools.", fa: "جعبه‌ابزار کیان رحمتی: فرانت‌اند (HTML، CSS، JavaScript، Vue، React)، بک‌اند (PHP، Laravel، Node)، پایگاه داده (MySQL)، C#، پایتون و ابزارهای روزمره توسعه." }
        },
        journey: {
            canonical: "pages/journey/",
            title: { en: "Journey & Timeline · Kiyan Rahmati", fa: "مسیر و خط زمانی · کیان رحمتی" },
            description: { en: "From the first HTML page in 2022 to Laravel/Vue projects, the ARTAX DEV studio and open-source learning — the timeline, roles and next goals of Kiyan Rahmati.", fa: "از اولین صفحه HTML در ۲۰۲۲ تا پروژه‌های لاراول و ویو، استودیو ARTAX DEV و یادگیری متن‌باز — خط زمانی، نقش‌ها و هدف‌های بعدی کیان رحمتی." }
        },
        articles: {
            canonical: "pages/articles/",
            title: { en: "Notes & Articles · Kiyan Rahmati", fa: "یادداشت‌ها و مقالات · کیان رحمتی" },
            description: { en: "Seven honest notes about learning to code, building full-stack projects with Laravel and Vue, debugging habits, components and backend fundamentals — in English and Persian.", fa: "هفت یادداشت صادقانه درباره یادگیری کدنویسی، ساخت پروژه‌های فول‌استک با لاراول و ویو، عادت‌های دیباگ، کامپوننت‌ها و مبانی بک‌اند — به انگلیسی و فارسی." }
        },
        article: {
            canonical: "pages/article/",
            title: { en: "Note · Kiyan Rahmati", fa: "یادداشت · کیان رحمتی" },
            description: { en: "A bilingual note by Kiyan Rahmati about web development, learning and building software.", fa: "یادداشتی دوزبانه از کیان رحمتی درباره توسعه وب، یادگیری و ساختن نرم‌افزار." }
        },
        contact: {
            canonical: "pages/contact/",
            title: { en: "Contact Kiyan Rahmati · Work, Collaboration & Questions", fa: "تماس با کیان رحمتی · همکاری، کار و پرسش‌ها" },
            description: { en: "Get in touch with Kiyan Rahmati for remote junior roles, freelance web projects, open-source collaboration or a simple hello. Direct email and a no-server message form.", fa: "برای همکاری دورکاری، پروژه‌های فریلنسری وب، همکاری متن‌باز یا یک سلام ساده با کیان رحمتی در تماس باش. ایمیل مستقیم و فرم پیام بدون سرور." }
        },
        designs: {
            canonical: "pages/designs/",
            title: { en: "Design Studio · 7 Themes × 4 Designs · Kiyan Rahmati", fa: "استودیو طراحی · ۷ پوسته × ۴ طراحی · کیان رحمتی" },
            description: { en: "A live playground: mix four design personalities (Aurora Glass, Editorial Ink, Bento Pop, Terminal Mode) with seven colour themes (4 light, 3 dark) and see cursor-reactive purple/blue shadows.", fa: "یک زمین بازی زنده: چهار شخصیت طراحی (Aurora Glass، Editorial Ink، Bento Pop، Terminal Mode) را با هفت پوسته رنگی (۴ روشن، ۳ تاریک) ترکیب کن و سایه‌های واکنش‌گرای بنفش/آبی را ببین." }
        },
        notfound: {
            canonical: false,
            title: { en: "Page not found · Kiyan Rahmati", fa: "صفحه پیدا نشد · کیان رحمتی" },
            description: { en: "The page you were looking for does not exist. Explore the projects, notes and design studio of Kiyan Rahmati instead.", fa: "صفحه‌ای که دنبالش بودی وجود ندارد. به‌جایش پروژه‌ها، یادداشت‌ها و استودیو طراحی کیان رحمتی را ببین." }
        }
    };

    function setMeta(title, description, canonicalPath) {
        if (title) document.title = title;
        var desc = document.querySelector('meta[name="description"]');
        if (desc && description) desc.setAttribute("content", description);
        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && title) ogTitle.setAttribute("content", title);
        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc && description) ogDesc.setAttribute("content", description);
        var twTitle = document.querySelector('meta[name="twitter:title"]');
        if (twTitle && title) twTitle.setAttribute("content", title);
        var twDesc = document.querySelector('meta[name="twitter:description"]');
        if (twDesc && description) twDesc.setAttribute("content", description);
        if (canonicalPath !== false && typeof canonicalPath === "string") {
            var full = SITE_BASE + canonicalPath.replace(/^\/+/, "");
            var link = document.querySelector('link[rel="canonical"]');
            if (link) link.setAttribute("href", full);
            var ogUrl = document.querySelector('meta[property="og:url"]');
            if (ogUrl) ogUrl.setAttribute("content", full);
        }
    }

    function defaultMeta() {
        var def = PAGE_META[currentPage] || PAGE_META.notfound;
        var title = t(def.title), description = t(def.description);
        var canonical = def.canonical;
        if (currentPage === "project") {
            var slug = K().qs("slug");
            if (slug && D.getProject(slug)) canonical = "pages/project/?slug=" + encodeURIComponent(slug);
        } else if (currentPage === "article") {
            var aslug = K().qs("slug");
            if (aslug && D.getArticle(aslug)) canonical = "pages/article/?slug=" + encodeURIComponent(aslug);
        }
        return { title: title, description: description, canonical: canonical };
    }

    function render() {
        var main = document.getElementById("main");
        if (!main) return;
        currentPage = main.getAttribute("data-page") || "home";
        var fn = P.renderers[currentPage] || P.renderers.notfound;
        var meta = null;
        try {
            var result = currentPage === "notfound" ? { html: P.notFoundHtml("page"), meta: null } : fn(main);
            if (typeof result === "string") {
                main.innerHTML = result;
            } else {
                main.innerHTML = result.html;
                meta = result.meta;
            }
        } catch (err) {
            main.innerHTML = P.notFoundHtml("page");
            meta = null;
            if (window.console) console.error(err);
        }
        var base = defaultMeta();
        setMeta(
            meta && meta.title ? meta.title : base.title,
            meta && meta.description ? meta.description : base.description,
            base.canonical
        );
        main.classList.remove("page-enter");
        void main.offsetWidth;
        main.classList.add("page-enter");
        currentBinder = P.binders[currentPage] || null;
        if (window.Kiyan) window.Kiyan.afterRender();
    }

    function bind() {
        if (typeof currentBinder === "function") currentBinder();
    }

    P.render = render;
    P.bind = bind;
    P.helpers = {
        esc: esc, t: t, icon: icon, url: url, asset: asset, projectUrl: projectUrl, articleUrl: articleUrl,
        fmtDate: fmtDate, fmtDateShort: fmtDateShort, ext: ext, categoryName: categoryName, glyphFor: glyphFor,
        sectionHead: sectionHead, projectCard: projectCard, noteCard: noteCard, ctaPanel: ctaPanel, pageHero: pageHero,
        githubStatusPill: githubStatusPill, setMeta: setMeta
    };

    /* =========================================================
       Binders (contact form, FAQ smoothness, etc.)
    ========================================================= */
    P.binders.contact = function () {
        var form = document.getElementById("contact-form");
        if (!form || form.getAttribute("data-bound") === "1") return;
        form.setAttribute("data-bound", "1");
        var status = document.getElementById("contact-status");
        var f = D.contact.form;
        function show(msg, type) {
            if (!status) return;
            status.textContent = msg;
            status.className = "contact-status show " + (type || "info");
        }
        function invalid(el) {
            el.classList.add("is-invalid");
            el.setAttribute("aria-invalid", "true");
        }
        form.addEventListener("input", function (event) {
            var el = event.target;
            if (el && el.classList) { el.classList.remove("is-invalid"); el.removeAttribute("aria-invalid"); }
        });
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var name = document.getElementById("contact-name");
            var email = document.getElementById("contact-email");
            var topic = document.getElementById("contact-topic");
            var subject = document.getElementById("contact-subject");
            var message = document.getElementById("contact-message");
            [name, email, subject, message].forEach(function (el) { el.classList.remove("is-invalid"); el.removeAttribute("aria-invalid"); });
            var missing = [name, email, subject, message].filter(function (el) { return !el.value.trim(); });
            if (missing.length) {
                missing.forEach(invalid);
                show(t(f.required), "error");
                missing[0].focus();
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
                invalid(email);
                show(t(f.invalidEmail), "error");
                email.focus();
                return;
            }
            var topicLabel = topic && topic.options[topic.selectedIndex] ? topic.options[topic.selectedIndex].text : "";
            var body = (K().state.lang === "fa" ? "سلام کیان،\n\n" : "Hi Kiyan,\n\n") +
                message.value.trim() + "\n\n—\n" + name.value.trim() + "\n" + email.value.trim() +
                (topicLabel ? "\n" + (K().state.lang === "fa" ? "موضوع: " : "Topic: ") + topicLabel : "");
            var subjectLine = "[" + topicLabel + "] " + subject.value.trim();
            var href = "mailto:" + D.profile.email + "?subject=" + encodeURIComponent(subjectLine) + "&body=" + encodeURIComponent(body);
            show(t(f.ready), "success");
            window.location.href = href;
        });
    };

    /* Smooth anchor scrolling for in-page focus links after re-render */
    P.scrollToHash = function () {
        if (!location.hash) return;
        var el = document.getElementById(location.hash.slice(1));
        if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 120);
    };
})();
