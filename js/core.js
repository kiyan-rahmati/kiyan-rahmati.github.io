/* =========================================================
   Kiyan Rahmati Portfolio — Core runtime
   State (language / theme / design), chrome, overlays, cursor FX
========================================================= */
(function () {
    "use strict";

    var D = window.KIYAN_DATA;
    var root = document.documentElement;
    var STORE = { theme: "kiyan-theme-v2", design: "kiyan-design-v2", lang: "kiyan-lang-v2" };
    var THEME_IDS = ["midnight", "obsidian", "abyss", "porcelain", "cream", "mint", "lavender"];
    var DESIGN_IDS = ["aurora", "editorial", "bento", "terminal"];
    var PAGE_KEY = { home: "home", about: "about", projects: "projects", project: "projects", skills: "skills", journey: "journey", articles: "articles", article: "articles", contact: "contact", designs: "designs", notfound: "home" };

    /* ---------------------------------------------------------
       Icons (24x24, stroke-based unless marked brand)
    --------------------------------------------------------- */
    var ICONS = {
        "globe": '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
        "sparkles": '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
        "heart": '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
        "mail": '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
        "layout": '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
        "server": '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
        "database": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        "code": '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
        "terminal": '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
        "cpu": '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
        "map-pin": '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
        "graduation": '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
        "briefcase": '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
        "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        "rocket": '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
        "message": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        "layers": '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
        "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        "users": '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        "coffee": '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
        "music": '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
        "gamepad": '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="11" x2="15.01" y2="11"/><line x1="18" y1="13" x2="18.01" y2="13"/>',
        "search": '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
        "palette": '<path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-1a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4c0-6-4.5-11-10-11z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11.5" r="1"/>',
        "menu": '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
        "x": '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
        "sun": '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
        "moon": '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
        "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
        "arrow-left": '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
        "arrow-up": '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
        "arrow-up-right": '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
        "check": '<polyline points="20 6 9 17 4 12"/>',
        "copy": '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
        "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
        "external": '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
        "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        "send": '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
        "filter": '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
        "chevron-down": '<polyline points="6 9 12 15 18 9"/>',
        "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
        "plus": '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
        "refresh": '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
        "zap": '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
        "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
        "home": '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
        "alert": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
        "info": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
        "monitor": '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
        "git": '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
        "pen": '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        "eye": '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
        "command": '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
        "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
        "folder": '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
        "github": '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>',
        "linkedin": '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'
    };

    function icon(name, cls) {
        var body = ICONS[name] || ICONS["sparkles"];
        return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + "</svg>";
    }

    /* ---------------------------------------------------------
       Tiny helpers
    --------------------------------------------------------- */
    function esc(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function t(value) {
        if (value == null) return "";
        if (typeof value === "string") return value;
        return value[state.lang] || value.en || value.fa || "";
    }
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    function fmtDate(iso) {
        var d = new Date(iso + "T12:00:00");
        if (isNaN(d.getTime())) return iso;
        try {
            return d.toLocaleDateString(state.lang === "fa" ? "fa-IR-u-ca-persian" : "en-US", { year: "numeric", month: "long", day: "numeric" });
        } catch (e) { return iso; }
    }
    function fmtDateShort(iso) {
        var d = new Date(iso + "T12:00:00");
        if (isNaN(d.getTime())) return iso;
        try {
            return d.toLocaleDateString(state.lang === "fa" ? "fa-IR-u-ca-persian" : "en-US", { year: "numeric", month: "short", day: "numeric" });
        } catch (e) { return iso; }
    }
    function computeRoot() {
        var explicit = root.getAttribute("data-root");
        if (explicit) return explicit;
        var path = location.pathname;
        var marker = path.indexOf("/pages/");
        if (marker !== -1) return path.slice(0, marker + 1) || "/";
        var repo = path.indexOf("/kiyan-rahmati.github.io");
        if (repo !== -1 && repo > 0) return path.slice(0, repo + "/kiyan-rahmati.github.io/".length);
        if (path.charAt(path.length - 1) === "/") return "./";
        return path.replace(/[^/]*$/, "") || "./";
    }
    var ROOT = computeRoot();
    function url(path) {
        if (!path) return ROOT;
        if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
        return ROOT + path.replace(/^\.?\//, "");
    }
    function projectUrl(slug) { return url("pages/project/?slug=" + encodeURIComponent(slug)); }
    function articleUrl(slug) { return url("pages/article/?slug=" + encodeURIComponent(slug)); }
    function asset(path) { return url(path); }
    function qs(name) {
        try { return new URLSearchParams(location.search).get(name) || ""; } catch (e) { return ""; }
    }
    function lsGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function lsSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }

    /* ---------------------------------------------------------
       State
    --------------------------------------------------------- */
    var state = {
        lang: root.lang === "fa" ? "fa" : "en",
        theme: root.dataset.theme || "midnight",
        design: root.dataset.design || "aurora"
    };
    var els = {};
    var currentPage = "home";

    function pageKey() {
        var main = document.getElementById("main");
        var name = (main && main.getAttribute("data-page")) || "home";
        return { name: name, key: PAGE_KEY[name] || "home" };
    }

    function updateMeta() {
        root.dataset.ready = "true";
    }

    /* ---------------------------------------------------------
       Rendering chrome
    --------------------------------------------------------- */
    function navHtml(klass) {
        var key = pageKey().key;
        var html = "";
        Object.keys(D.ui.nav).forEach(function (id) {
            var item = D.ui.nav[id];
            var active = id === key;
            html += '<a class="' + klass + (active ? " active" : "") + '" href="' + url(item.href) + '"' + (active ? ' aria-current="page"' : "") + ">" + esc(t(item)) + "</a>";
        });
        return html;
    }

    function renderHeader() {
        if (!els.header) return;
        var ui = D.ui;
        var targetLang = state.lang === "en" ? "FA" : "EN";
        els.header.innerHTML =
            '<div class="container header-inner">' +
                '<a class="logo" href="' + url("") + '" aria-label="' + esc(D.profile.name.en) + ' — ' + esc(t(ui.nav.home)) + '">' +
                    '<span class="logo-mark">' + esc(D.profile.initials) + "</span>" +
                    '<span class="logo-text">kiyan<span>.dev</span></span>' +
                "</a>" +
                '<nav class="main-nav" aria-label="' + esc(t(ui.menu)) + '">' + navHtml("nav-link") + "</nav>" +
                '<div class="header-actions">' +
                    '<button class="icon-btn" type="button" data-action="open-search" aria-label="' + esc(t(ui.search)) + '" title="' + esc(t(ui.search)) + ' (' + esc(t(ui.searchShortcut)) + ')">' + icon("search") + "</button>" +
                    '<button class="studio-trigger" type="button" data-action="open-studio">' +
                        '<span class="palette-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
                        "<span>" + esc(t(ui.studioShort)) + "</span>" +
                    "</button>" +
                    '<button class="lang-btn" type="button" data-action="lang-toggle" aria-label="' + esc(t(ui.languageTitle)) + '" title="' + esc(t(ui.languageTitle)) + '">' + targetLang + "</button>" +
                    '<button class="icon-btn menu-btn" type="button" data-action="menu-toggle" aria-label="' + esc(t(ui.openMenu)) + '" aria-expanded="false" aria-controls="mobile-menu">' + icon("menu") + "</button>" +
                "</div>" +
            "</div>" +
            '<div class="mobile-menu" id="mobile-menu">' +
                '<nav class="mobile-nav" aria-label="' + esc(t(ui.menu)) + '">' +
                    Object.keys(D.ui.nav).map(function (id) {
                        var item = D.ui.nav[id];
                        var active = id === pageKey().key;
                        return '<a href="' + url(item.href) + '" class="' + (active ? "active" : "") + '">' + esc(t(item)) + icon("chevron-right", "icon-sm flip-rtl") + "</a>";
                    }).join("") +
                "</nav>" +
                '<div class="mobile-actions">' +
                    '<button class="btn btn-secondary btn-sm" type="button" data-action="open-search">' + icon("search") + esc(t(ui.search)) + "</button>" +
                    '<button class="btn btn-secondary btn-sm" type="button" data-action="open-studio">' + icon("palette") + esc(t(ui.studio)) + "</button>" +
                    '<button class="btn btn-primary btn-sm" type="button" data-action="lang-toggle">' + icon("globe") + esc(t(ui.language)) + "</button>" +
                "</div>" +
            "</div>";
    }

    function renderFooter() {
        if (!els.footer) return;
        var ui = D.ui, p = D.profile;
        var year = new Date().getFullYear();
        var pages = [
            { name: ui.nav.home, href: url("") },
            { name: ui.nav.about, href: url("pages/about/") },
            { name: ui.nav.projects, href: url("pages/projects/") },
            { name: ui.nav.skills, href: url("pages/skills/") },
            { name: ui.nav.journey, href: url("pages/journey/") },
            { name: ui.nav.articles, href: url("pages/articles/") },
            { name: ui.nav.contact, href: url("pages/contact/") },
            { name: { en: "Design Studio", fa: "استودیو طراحی" }, href: url("pages/designs/") }
        ];
        var profiles = p.links.filter(function (l) { return l.id !== "email" && l.id !== "coffee"; });
        els.footer.innerHTML =
            '<div class="container">' +
                '<div class="footer-grid">' +
                    '<div class="footer-brand">' +
                        '<a class="logo" href="' + url("") + '"><span class="logo-mark">' + esc(p.initials) + '</span><span class="logo-text">kiyan<span>.dev</span></span></a>' +
                        "<p>" + esc(t(ui.footerText)) + "</p>" +
                        '<div class="footer-socials">' +
                            p.links.map(function (l) {
                                var ext = /^https?:/.test(l.url);
                                return '<a class="social-btn" href="' + esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ' aria-label="' + esc(l.label) + '" title="' + esc(l.label) + '">' + icon(l.icon) + "</a>";
                            }).join("") +
                        "</div>" +
                    "</div>" +
                    '<div class="footer-col"><h4>' + esc(t(ui.footerExplore)) + "</h4><ul>" +
                        pages.map(function (pg) { return '<li><a href="' + pg.href + '">' + esc(t(pg.name)) + "</a></li>"; }).join("") +
                    "</ul></div>" +
                    '<div class="footer-col"><h4>' + esc(t(ui.footerProfiles)) + "</h4><ul>" +
                        profiles.map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + " ↗</a></li>"; }).join("") +
                    "</ul></div>" +
                    '<div class="footer-col"><h4>' + esc(t(ui.footerSayHi)) + '</h4><p class="footer-note">' + esc(t(p.availability)) + '</p><a class="footer-email" href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a></div>" +
                "</div>" +
                '<div class="footer-bottom">' +
                    "<span>© " + year + " " + esc(t(p.name)) + " · " + esc(t(ui.footerRights)) + "</span>" +
                    '<span class="footer-built">' + esc(t(ui.footerBuilt)) + " · " + esc(t(ui.lastUpdated)) + "</span>" +
                "</div>" +
            "</div>";
    }

    function renderOverlays() {
        if (!els.overlays) return;
        var ui = D.ui;
        els.overlays.innerHTML =
            '<div class="overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="' + esc(t(ui.searchTitle)) + '">' +
                '<div class="modal search-modal">' +
                    '<div class="search-head">' + icon("search") +
                        '<input class="search-input" id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(t(ui.searchHint)) + '" aria-label="' + esc(t(ui.search)) + '">' +
                        '<button class="modal-close" type="button" data-action="close-overlay" aria-label="' + esc(t(ui.close)) + '">' + icon("x") + "</button>" +
                    "</div>" +
                    '<div class="search-results" id="search-results"></div>' +
                    '<div class="search-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> ' + (state.lang === "fa" ? "جابه‌جایی" : "to navigate") + ' · <kbd>Esc</kbd> ' + (state.lang === "fa" ? "بستن" : "to close") + '</span><span>' + esc(t(ui.searchShortcut)) + "</span></div>" +
                "</div>" +
            "</div>" +
            '<div class="overlay" id="studio-overlay" role="dialog" aria-modal="true" aria-label="' + esc(t(ui.studio)) + '">' +
                '<div class="modal studio-modal">' +
                    '<div class="studio-head">' +
                        "<div><h2>" + esc(t(ui.studioTitle)) + "</h2><p>" + esc(t(ui.studioLead)) + "</p></div>" +
                        '<button class="modal-close" type="button" data-action="close-overlay" aria-label="' + esc(t(ui.close)) + '">' + icon("x") + "</button>" +
                    "</div>" +
                    '<div class="studio-body" id="studio-body"></div>' +
                    '<div class="studio-foot">' +
                        '<span class="studio-current" id="studio-current"></span>' +
                        '<div class="studio-foot-actions">' +
                            '<button class="btn btn-ghost btn-sm" type="button" data-action="reset-look">' + icon("refresh") + esc(t(ui.resetLook)) + "</button>" +
                            '<button class="btn btn-primary btn-sm" type="button" data-action="close-overlay">' + esc(t(ui.close)) + "</button>" +
                        "</div>" +
                    "</div>" +
                "</div>" +
            "</div>" +
            '<button class="to-top" type="button" data-action="to-top" aria-label="' + esc(t(ui.backTop)) + '" title="' + esc(t(ui.backTop)) + '">' + icon("arrow-up") + "</button>" +
            '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
        renderStudio();
        bindSearch();
    }

    function renderStudio() {
        var body = document.getElementById("studio-body");
        if (!body) return;
        var ui = D.ui;
        var designs = D.designs.map(function (d) {
            var active = d.id === state.design;
            return '<button class="design-option' + (active ? " active" : "") + '" type="button" data-action="set-design" data-value="' + d.id + '" aria-pressed="' + active + '">' +
                '<span class="design-glyph" aria-hidden="true">' + esc(d.glyph) + "</span>" +
                "<span><strong>" + esc(t(d.name)) + "</strong><small>" + esc(t(d.tag)) + "</small><p>" + esc(t(d.desc)) + "</p></span>" +
                '<span class="option-check" aria-hidden="true">' + icon("check") + "</span>" +
            "</button>";
        }).join("");
        function themeOption(th) {
            var active = th.id === state.theme;
            return '<button class="theme-option' + (active ? " active" : "") + '" type="button" data-action="set-theme" data-value="' + th.id + '" aria-pressed="' + active + '">' +
                '<span class="theme-swatch" aria-hidden="true">' + th.swatch.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + "</span>" +
                "<strong>" + esc(t(th.name)) + "</strong>" +
                "<small>" + esc(t(th.desc)) + "</small>" +
                '<span class="theme-mode-badge">' + (th.mode === "dark" ? (state.lang === "fa" ? "تاریک" : "Dark") : (state.lang === "fa" ? "روشن" : "Light")) + " · " + (th.mode === "dark" ? "purple shadow" : "blue shadow") + "</span>" +
                '<span class="option-check" aria-hidden="true">' + icon("check") + "</span>" +
            "</button>";
        }
        var lightThemes = D.themes.filter(function (th) { return th.mode === "light"; }).map(themeOption).join("");
        var darkThemes = D.themes.filter(function (th) { return th.mode === "dark"; }).map(themeOption).join("");
        body.innerHTML =
            '<section><h3 class="studio-section-title">' + icon("palette", "icon-sm") + esc(t(ui.designLabel)) + '</h3><div class="design-grid">' + designs + "</div></section>" +
            '<section><h3 class="studio-section-title">' + icon("sun", "icon-sm") + esc(t(ui.lightLabel)) + '</h3><div class="theme-grid light-grid">' + lightThemes + "</div></section>" +
            '<section><h3 class="studio-section-title">' + icon("moon", "icon-sm") + esc(t(ui.darkLabel)) + '</h3><div class="theme-grid dark-grid">' + darkThemes + "</div></section>" +
            '<div class="studio-note">' + icon("sparkles") + "<div><strong>" + esc(t(ui.glowNoteTitle)) + "</strong><p>" + esc(t(ui.glowNote)) + "</p></div></div>";
        var current = document.getElementById("studio-current");
        if (current) {
            var d = D.designs.filter(function (x) { return x.id === state.design; })[0];
            var th = D.themes.filter(function (x) { return x.id === state.theme; })[0];
            current.innerHTML = '<span class="chip chip-accent">' + esc(t(d.name)) + "</span> " + '<span class="chip">' + esc(t(th.name)) + "</span>";
        }
    }

    /* ---------------------------------------------------------
       Search
    --------------------------------------------------------- */
    var searchItems = null, searchActive = 0, searchMatches = [];

    function buildSearchIndex() {
        if (searchItems) return searchItems;
        var items = [];
        var pages = [
            { id: "home", icon: "home", name: D.ui.nav.home, desc: D.home.hero.leadShort, href: url("") },
            { id: "about", icon: "heart", name: D.ui.nav.about, desc: D.about.hero.lead, href: url("pages/about/") },
            { id: "projects", icon: "layers", name: D.ui.nav.projects, desc: D.projectsIntro.lead, href: url("pages/projects/") },
            { id: "skills", icon: "cpu", name: D.ui.nav.skills, desc: D.skillsPage.hero.lead, href: url("pages/skills/") },
            { id: "journey", icon: "map-pin", name: D.ui.nav.journey, desc: D.journeyPage.hero.lead, href: url("pages/journey/") },
            { id: "articles", icon: "pen", name: D.ui.nav.articles, desc: D.articlesIntro.lead, href: url("pages/articles/") },
            { id: "contact", icon: "mail", name: D.ui.nav.contact, desc: D.contact.hero.lead, href: url("pages/contact/") },
            { id: "designs", icon: "palette", name: { en: "Design Studio", fa: "استودیو طراحی" }, desc: D.ui.studioLead, href: url("pages/designs/") }
        ];
        var typePage = { en: "Page", fa: "صفحه" }, typeProject = { en: "Project", fa: "پروژه" }, typeNote = { en: "Note", fa: "یادداشت" }, typeSkill = { en: "Skill", fa: "مهارت" };
        pages.forEach(function (pg) {
            var full = D.ui.nav[pg.id];
            items.push({
                type: typePage, icon: pg.icon, title: t(pg.name), desc: t(pg.desc), href: pg.href,
                hay: [pg.name, pg.desc, full ? full.name : "", full ? full.fa : ""].map(t).join(" ").toLowerCase() + " " + (full ? (full.en + " " + full.fa) : "").toLowerCase()
            });
        });
        D.projects.forEach(function (p) {
            items.push({
                type: typeProject, icon: "folder", title: t(p.name), desc: t(p.tagline), href: projectUrl(p.slug),
                hay: [p.name, p.tagline, p.repo, p.category, p.tech.join(" "), t(p.overview)].join(" ").toLowerCase() + " " + [p.name.en, p.name.fa, p.tagline.fa, p.tagline.en].join(" ").toLowerCase()
            });
        });
        D.articles.forEach(function (a) {
            items.push({
                type: typeNote, icon: "pen", title: t(a.title), desc: t(a.excerpt), href: articleUrl(a.slug),
                hay: [a.title, a.excerpt, a.tag, a.body.map(function (b) { return b.en + " " + b.fa; }).join(" ")].join(" ").toLowerCase()
            });
        });
        D.skillsPage.groups.forEach(function (g) {
            items.push({
                type: typeSkill, icon: g.icon, title: t(g.title), desc: t(g.text), href: url("pages/skills/") + "#group-" + g.id,
                hay: [g.title, t(g.text), g.items.map(function (it) { return it.name + " " + t(it.note); }).join(" ")].join(" ").toLowerCase() + " " + (t(g.title) + " " + g.items.map(function (it) { return it.name; }).join(" ")).toLowerCase()
            });
            g.items.forEach(function (it) {
                items.push({
                    type: typeSkill, icon: "zap", title: it.name, desc: t(it.note), href: url("pages/skills/") + "#group-" + g.id,
                    hay: (it.name + " " + t(it.note) + " " + t(it.used) + " " + t(g.title)).toLowerCase() + " " + it.name.toLowerCase()
                });
            });
        });
        searchItems = items;
        return items;
    }

    function searchIcon(type) {
        // localised type name -> icon is stored on item; return icon by type label
        var map = { "Page": "file-text", "صفحه": "file-text", "Project": "folder", "پروژه": "folder", "Note": "pen", "یادداشت": "pen", "Skill": "zap", "مهارت": "zap" };
        return map[type] || "sparkles";
    }

    function renderSearchResults(query) {
        var wrap = document.getElementById("search-results");
        if (!wrap) return;
        var q = (query || "").trim().toLowerCase();
        searchActive = 0;
        if (!q) {
            searchMatches = [];
            wrap.innerHTML = '<div class="search-empty">' + esc(t(D.ui.searchEmpty)) + "</div>";
            return;
        }
        var terms = q.split(/\s+/).filter(Boolean);
        var matches = buildSearchIndex().filter(function (item) {
            return terms.every(function (term) { return item.hay.indexOf(term) !== -1; });
        });
        // rank: title hits first
        matches.sort(function (a, b) {
            var at = a.title.toLowerCase().indexOf(terms[0]) !== -1 ? 0 : 1;
            var bt = b.title.toLowerCase().indexOf(terms[0]) !== -1 ? 0 : 1;
            return at - bt;
        });
        searchMatches = matches.slice(0, 14);
        if (!searchMatches.length) {
            wrap.innerHTML = '<div class="search-empty">' + esc(t(D.ui.searchNoResult)) + "</div>";
            return;
        }
        wrap.innerHTML = searchMatches.map(function (item, i) {
            return '<a class="search-result" data-index="' + i + '" href="' + item.href + '">' +
                '<span class="search-result-icon">' + icon(searchIcon(item.type)) + "</span>" +
                '<span class="search-result-body"><span class="search-result-title">' + esc(item.title) + '</span><span class="search-result-desc">' + esc(item.desc) + "</span></span>" +
                '<span class="search-result-type">' + esc(item.type) + "</span>" +
            "</a>";
        }).join("");
    }

    function bindSearch() {
        var input = document.getElementById("search-input");
        if (!input) return;
        input.addEventListener("input", function () { renderSearchResults(input.value); });
        input.addEventListener("keydown", function (event) {
            var links = Array.prototype.slice.call(document.querySelectorAll("#search-results .search-result"));
            if (!links.length) return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                searchActive = (searchActive + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
                links.forEach(function (l, i) { l.style.background = i === searchActive ? "var(--surface-2)" : ""; });
                links[searchActive].scrollIntoView({ block: "nearest" });
            } else if (event.key === "Enter") {
                event.preventDefault();
                links[searchActive].click();
            }
        });
    }

    /* ---------------------------------------------------------
       Overlays / modal helpers
    --------------------------------------------------------- */
    function anyOverlayOpen() {
        return !!document.querySelector(".overlay.open");
    }
    function openOverlay(id, focusSelector) {
        var overlay = document.getElementById(id);
        if (!overlay) return;
        document.querySelectorAll(".overlay.open").forEach(function (o) { if (o !== overlay) o.classList.remove("open"); });
        overlay.classList.add("open");
        document.body.classList.add("modal-open");
        closeMobileMenu();
        var target = focusSelector && overlay.querySelector(focusSelector);
        if (target) setTimeout(function () { target.focus(); }, 60);
    }
    function closeOverlays() {
        document.querySelectorAll(".overlay.open").forEach(function (o) { o.classList.remove("open"); });
        document.body.classList.remove("modal-open");
    }
    function openSearch() {
        openOverlay("search-overlay", "#search-input");
        renderSearchResults(document.getElementById("search-input") ? document.getElementById("search-input").value : "");
    }
    function openStudio() {
        renderStudio();
        openOverlay("studio-overlay", '[data-action="close-overlay"]');
    }
    function closeMobileMenu() {
        var menu = document.getElementById("mobile-menu");
        if (menu) menu.classList.remove("open");
        var btn = document.querySelector(".menu-btn");
        if (btn) { btn.setAttribute("aria-expanded", "false"); btn.innerHTML = icon("menu"); btn.setAttribute("aria-label", t(D.ui.openMenu)); }
    }
    function toggleMobileMenu() {
        var menu = document.getElementById("mobile-menu");
        var btn = document.querySelector(".menu-btn");
        if (!menu) return;
        var isOpen = menu.classList.toggle("open");
        if (btn) { btn.setAttribute("aria-expanded", String(isOpen)); btn.innerHTML = icon(isOpen ? "x" : "menu"); btn.setAttribute("aria-label", t(isOpen ? D.ui.closeMenu : D.ui.openMenu)); }
    }

    /* ---------------------------------------------------------
       Toast
    --------------------------------------------------------- */
    var toastTimer = null;
    function toast(message) {
        var el = document.getElementById("toast");
        if (!el) return;
        el.textContent = message;
        el.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
    }
    function legacyCopy(text) {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
    }

    /* ---------------------------------------------------------
       Setting changes
    --------------------------------------------------------- */
    function setTheme(id) {
        if (THEME_IDS.indexOf(id) === -1) return;
        state.theme = id;
        root.dataset.theme = id;
        lsSet(STORE.theme, id);
        if (anyOverlayOpen()) renderStudio();
        document.dispatchEvent(new CustomEvent("kiyan:look-changed"));
    }
    function setDesign(id) {
        if (DESIGN_IDS.indexOf(id) === -1) return;
        state.design = id;
        root.dataset.design = id;
        lsSet(STORE.design, id);
        if (anyOverlayOpen()) renderStudio();
        document.dispatchEvent(new CustomEvent("kiyan:look-changed"));
    }
    function setLang(lang) {
        if (lang !== "fa" && lang !== "en") return;
        state.lang = lang;
        root.lang = lang;
        root.dir = lang === "fa" ? "rtl" : "ltr";
        root.dataset.language = lang;
        lsSet(STORE.lang, lang);
        renderHeader();
        renderFooter();
        renderOverlays();
        if (window.KiyanPages) window.KiyanPages.render();
        if (anyOverlayOpen()) closeOverlays();
    }
    function resetLook() {
        setDesign("aurora");
        setTheme("midnight");
        if (state.lang !== "en") { setLang("en"); renderStudio(); } else { renderStudio(); }
        toast(state.lang === "fa" ? "ظاهر به حالت اولیه برگشت." : "Look reset to Aurora Glass · Midnight Violet.");
    }

    /* ---------------------------------------------------------
       Cursor FX: aura, parallax, halo, ripple, tilt
    --------------------------------------------------------- */
    var fx = { enabled: false, tx: 0, ty: 0, x: 0, y: 0, nx: 0, ny: 0, tnx: 0, tny: 0, running: false, halo: null, tiltEl: null };

    function initCursor() {
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
        fx.enabled = !reduced && fine;
        fx.halo = document.createElement("div");
        fx.halo.className = "cursor-halo";
        fx.halo.setAttribute("aria-hidden", "true");
        document.body.appendChild(fx.halo);

        document.addEventListener("pointermove", function (event) {
            if (!fx.enabled || event.pointerType === "touch") return;
            fx.tx = event.clientX; fx.ty = event.clientY;
            fx.tnx = (event.clientX / window.innerWidth - 0.5) * 2;
            fx.tny = (event.clientY / window.innerHeight - 0.5) * 2;
            if (fx.halo) {
                fx.halo.classList.add("is-visible");
                fx.halo.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0) translate(-50%,-50%)";
            }
            if (!fx.running) { fx.running = true; requestAnimationFrame(stepCursor); }
            updateTilt(event);
        }, { passive: true });

        document.addEventListener("pointerdown", function (event) {
            if (!fx.enabled || event.pointerType === "touch") return;
            if (fx.halo) fx.halo.classList.add("is-active");
            var ripple = document.createElement("span");
            ripple.className = "click-ripple";
            ripple.style.left = event.clientX + "px";
            ripple.style.top = event.clientY + "px";
            document.body.appendChild(ripple);
            setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 700);
        }, { passive: true });
        document.addEventListener("pointerup", function () {
            if (fx.halo) fx.halo.classList.remove("is-active");
        }, { passive: true });
        document.documentElement.addEventListener("pointerleave", function () {
            if (fx.halo) fx.halo.classList.remove("is-visible");
            clearTilt();
        });
        window.addEventListener("blur", clearTilt);
        // First paint position so the aura is not stuck in the corner
        fx.x = fx.tx = window.innerWidth * 0.62;
        fx.y = fx.ty = window.innerHeight * 0.34;
        applyFxVars();
    }

    function stepCursor() {
        fx.x += (fx.tx - fx.x) * 0.11;
        fx.y += (fx.ty - fx.y) * 0.11;
        fx.nx += (fx.tnx - fx.nx) * 0.07;
        fx.ny += (fx.tny - fx.ny) * 0.07;
        applyFxVars();
        var dx = Math.abs(fx.tx - fx.x), dy = Math.abs(fx.ty - fx.y);
        var dn = Math.abs(fx.tnx - fx.nx) + Math.abs(fx.tny - fx.ny);
        if (dx > 0.3 || dy > 0.3 || dn > 0.002) {
            requestAnimationFrame(stepCursor);
        } else {
            fx.running = false;
        }
    }
    function applyFxVars() {
        root.style.setProperty("--mx", fx.x.toFixed(1) + "px");
        root.style.setProperty("--my", fx.y.toFixed(1) + "px");
        root.style.setProperty("--mx-n", fx.nx.toFixed(4));
        root.style.setProperty("--my-n", fx.ny.toFixed(4));
    }
    function updateTilt(event) {
        var card = event.target && event.target.closest ? event.target.closest(".tilt-card") : null;
        if (fx.tiltEl && fx.tiltEl !== card) clearTilt();
        if (!card) return;
        var rect = card.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tx", px.toFixed(3));
        card.style.setProperty("--ty", py.toFixed(3));
        card.classList.add("is-tilting");
        fx.tiltEl = card;
    }
    function clearTilt() {
        if (!fx.tiltEl) return;
        fx.tiltEl.classList.remove("is-tilting");
        fx.tiltEl.style.removeProperty("--tx");
        fx.tiltEl.style.removeProperty("--ty");
        fx.tiltEl = null;
    }

    /* ---------------------------------------------------------
       Scroll: header state, progress bar, back-to-top
    --------------------------------------------------------- */
    function onScroll() {
        var y = window.scrollY || window.pageYOffset || 0;
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        root.style.setProperty("--progress", Math.min(1, y / max).toFixed(4));
        if (els.header) els.header.classList.toggle("is-scrolled", y > 12);
        var top = document.getElementById("to-top");
        if (top) top.classList.toggle("show", y > 520);
    }

    /* ---------------------------------------------------------
       Reveal + counters
    --------------------------------------------------------- */
    var revealObserver = null;
    function afterRender(skipBind) {
        var nodes = document.querySelectorAll(".reveal:not(.in)");
        if (revealObserver) revealObserver.disconnect();
        if ("IntersectionObserver" in window) {
            revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
            nodes.forEach(function (n) { revealObserver.observe(n); });
        } else {
            nodes.forEach(function (n) { n.classList.add("in"); });
        }
        runCounters();
        onScroll();
        if (window.KiyanGithub && window.KiyanGithub.ensure) window.KiyanGithub.ensure();
        if (!skipBind && window.KiyanPages && window.KiyanPages.bind) window.KiyanPages.bind();
        if (skipBind !== "no-hash" && window.KiyanPages && window.KiyanPages.scrollToHash) window.KiyanPages.scrollToHash();
    }

    function runCounters() {
        var nodes = document.querySelectorAll("[data-count]:not([data-counted])");
        nodes.forEach(function (node) {
            node.setAttribute("data-counted", "1");
            if (fx.enabled === false && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            var target = parseInt(node.getAttribute("data-count"), 10);
            if (isNaN(target)) return;
            var start = null, dur = 1100;
            var raw = node.textContent;
            var suffix = node.getAttribute("data-suffix") || "";
            function tick(ts) {
                if (!start) start = ts;
                var p = Math.min(1, (ts - start) / dur);
                var eased = 1 - Math.pow(1 - p, 3);
                node.textContent = Math.round(target * eased) + suffix;
                if (p < 1) requestAnimationFrame(tick); else node.textContent = raw;
            }
            requestAnimationFrame(tick);
        });
    }

    /* ---------------------------------------------------------
       Global event delegation
    --------------------------------------------------------- */
    function bindGlobalEvents() {
        document.addEventListener("click", function (event) {
            var overlay = event.target.classList && event.target.classList.contains("overlay") ? event.target : null;
            if (overlay) { closeOverlays(); return; }
            var trigger = event.target.closest ? event.target.closest("[data-action]") : null;
            if (!trigger) return;
            var action = trigger.getAttribute("data-action");
            switch (action) {
                case "open-search": event.preventDefault(); openSearch(); break;
                case "close-search": event.preventDefault(); closeOverlays(); break;
                case "open-studio": event.preventDefault(); openStudio(); break;
                case "close-overlay": event.preventDefault(); closeOverlays(); break;
                case "set-theme": setTheme(trigger.getAttribute("data-value")); break;
                case "set-design": setDesign(trigger.getAttribute("data-value")); break;
                case "apply-look":
                    setDesign(trigger.getAttribute("data-design"));
                    setTheme(trigger.getAttribute("data-theme"));
                    break;
                case "reset-look": resetLook(); break;
                case "lang-toggle": setLang(state.lang === "en" ? "fa" : "en"); break;
                case "menu-toggle": toggleMobileMenu(); break;
                case "to-top": window.scrollTo({ top: 0, behavior: "smooth" }); break;
                case "github-refresh": if (window.KiyanGithub) window.KiyanGithub.refresh(); break;
                case "copy-text":
                    var text = trigger.getAttribute("data-copy") || "";
                    copyText(text).then(function () { toast(t(D.ui.copied)); });
                    break;
                case "copy-message":
                    if (window.KiyanPages && window.KiyanPages.copyMessage) window.KiyanPages.copyMessage();
                    break;
                default: break;
            }
        });

        document.addEventListener("keydown", function (event) {
            var key = event.key ? event.key.toLowerCase() : "";
            if ((event.ctrlKey || event.metaKey) && key === "k") {
                event.preventDefault();
                if (document.getElementById("search-overlay") && document.getElementById("search-overlay").classList.contains("open")) closeOverlays(); else openSearch();
            } else if (key === "escape") {
                if (anyOverlayOpen()) closeOverlays(); else closeMobileMenu();
            } else if (key === "/" && !anyOverlayOpen()) {
                var tag = (event.target.tagName || "").toLowerCase();
                if (tag !== "input" && tag !== "textarea" && tag !== "select" && !event.target.isContentEditable) { event.preventDefault(); openSearch(); }
            }
        });

        document.addEventListener("click", function (event) {
            var link = event.target.closest ? event.target.closest(".mobile-menu a") : null;
            if (link) closeMobileMenu();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 1080) closeMobileMenu();
        });

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("kiyan:github", function () {
            if (window.KiyanGithub && window.KiyanGithub.apply) window.KiyanGithub.apply();
        });
        window.addEventListener("kiyan:rendered", function () { /* pages handles its own hooks */ });
    }

    /* ---------------------------------------------------------
       Init
    --------------------------------------------------------- */
    function init() {
        els.header = document.getElementById("site-header");
        els.footer = document.getElementById("site-footer");
        els.overlays = document.getElementById("site-overlays");
        var progress = document.createElement("div");
        progress.className = "scroll-progress";
        progress.setAttribute("aria-hidden", "true");
        document.body.insertBefore(progress, document.body.firstChild);

        renderHeader();
        renderFooter();
        renderOverlays();
        bindGlobalEvents();
        initCursor();
        onScroll();

        if (window.KiyanPages && window.KiyanPages.render) window.KiyanPages.render();
        else afterRender();
        updateMeta();
    }

    window.Kiyan = {
        state: state,
        t: t, esc: esc, icon: icon, url: url, asset: asset, projectUrl: projectUrl, articleUrl: articleUrl,
        qs: qs, fmtDate: fmtDate, fmtDateShort: fmtDateShort,
        setTheme: setTheme, setDesign: setDesign, setLang: setLang,
        afterRender: afterRender, toast: toast, copyText: copyText,
        openSearch: openSearch, openStudio: openStudio, closeOverlays: closeOverlays,
        rerenderStudio: renderStudio,
        getPageKey: function () { return pageKey().key; },
        getPageName: function () { return pageKey().name; }
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
