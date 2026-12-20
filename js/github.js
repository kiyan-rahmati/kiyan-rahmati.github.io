/* =========================================================
   Kiyan Rahmati Portfolio — Live GitHub enrichment
   Fetches public repo stats (stars, last update, live homepage) and
   gracefully falls back to the curated data bundled with the site.
========================================================= */
(function () {
    "use strict";

    var API = "https://api.github.com/users/kiyan-rahmati/repos?per_page=100&sort=updated";
    var CACHE_KEY = "kiyan-gh-v1";
    var MAX_AGE = 10 * 60 * 1000;      // 10 minutes fresh
    var RETRY_AFTER = 60 * 1000;       // don't hammer the API after a failure

    var state = {
        status: "idle",       // idle | loading | live | offline
        repos: {},
        list: [],
        totalStars: 0,
        fetchedAt: 0,
        lastError: ""
    };
    var started = false;
    var inFlight = null;

    function readCache() {
        try {
            var raw = sessionStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            if (!parsed || !parsed.repos || !parsed.ts) return null;
            return parsed;
        } catch (e) { return null; }
    }
    function writeCache() {
        try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: state.fetchedAt, repos: state.repos, list: state.list, totalStars: state.totalStars }));
        } catch (e) { /* storage full or disabled */ }
    }

    function ingest(repos, fromCache) {
        var map = {}, list = [], total = 0;
        if (Array.isArray(repos)) (repos || []).forEach(function (r) {
            if (!r || !r.name) return;
            var slim = {
                name: r.name, full_name: r.full_name, html_url: r.html_url || ("https://github.com/kiyan-rahmati/" + r.name),
                description: r.description || "", homepage: r.homepage || "",
                stars: r.stargazers_count || 0, forks: r.forks_count || 0,
                language: r.language || "", archived: !!r.archived,
                pushed_at: r.pushed_at || "", updated_at: r.updated_at || "", created_at: r.created_at || ""
            };
            map[slim.name.toLowerCase()] = slim;
            list.push(slim);
            total += slim.stars;
        });
        state.repos = map;
        state.list = list;
        state.totalStars = total;
        state.status = "live";
        state.lastError = fromCache ? "cache" : "";
        state.fetchedAt = Date.now();
    }

    function fmt(iso) {
        if (!iso) return "";
        if (window.Kiyan && window.Kiyan.fmtDateShort) return window.Kiyan.fmtDateShort(iso.slice(0, 10));
        var d = new Date(iso);
        return isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
    }

    function apply() {
        if (typeof document === "undefined") return;
        var K = window.Kiyan;
        var lang = K ? K.state.lang : "en";
        var live = state.status === "live";
        var loading = state.status === "loading";

        document.querySelectorAll("[data-gh-status]").forEach(function (el) {
            if (el.getAttribute("data-gh-status") === "label") {
                var ui = window.KIYAN_DATA ? window.KIYAN_DATA.ui : null;
                var text;
                if (live) text = ui ? (lang === "fa" ? ui.githubLive.fa : ui.githubLive.en) : "Live from GitHub";
                else if (loading) text = ui ? (lang === "fa" ? ui.loadingGithub.fa : ui.loadingGithub.en) : "Syncing…";
                else text = ui ? (lang === "fa" ? ui.githubFallback.fa : ui.githubFallback.en) : "Curated data";
                el.textContent = text;
            }
            el.classList.toggle("is-loading", loading);
            el.classList.toggle("is-live", live);
        });
        document.querySelectorAll("[data-gh-status-dot]").forEach(function (el) {
            el.classList.toggle("is-live", live);
            el.classList.toggle("is-loading", loading);
        });

        var countEls = document.querySelectorAll("[data-gh-count]");
        countEls.forEach(function (el) {
            if (live && state.list.length) {
                el.textContent = String(state.list.length);
                el.classList.add("is-live");
            }
        });
        document.querySelectorAll("[data-gh-total-stars]").forEach(function (el) {
            if (live) el.textContent = String(state.totalStars);
        });
        document.querySelectorAll("[data-gh-stars]").forEach(function (el) {
            var repo = (el.getAttribute("data-repo") || "").toLowerCase();
            var r = state.repos[repo];
            if (!live || !r) { el.hidden = true; return; }
            el.hidden = false;
            var starIcon = K ? K.icon("star", "icon-sm") : "";
            el.innerHTML = starIcon + "<span>" + r.stars + "</span>";
            el.setAttribute("title", r.stars + (lang === "fa" ? " ستاره در گیت‌هاب" : " stars on GitHub"));
        });
        document.querySelectorAll("[data-gh-updated]").forEach(function (el) {
            var repo = (el.getAttribute("data-repo") || "").toLowerCase();
            var r = state.repos[repo];
            if (!live || !r) { el.hidden = true; return; }
            el.hidden = false;
            var text = fmt(r.pushed_at || r.updated_at);
            el.textContent = text;
            el.setAttribute("title", (lang === "fa" ? "آخرین به‌روزرسانی مخزن: " : "Last push: ") + (r.pushed_at || r.updated_at || "").slice(0, 10));
        });
        document.querySelectorAll("[data-gh-forks]").forEach(function (el) {
            var repo = (el.getAttribute("data-repo") || "").toLowerCase();
            var r = state.repos[repo];
            if (!live || !r) { el.hidden = true; return; }
            el.hidden = false;
            el.textContent = String(r.forks || 0);
        });
        document.querySelectorAll("[data-gh-refresh]").forEach(function (btn) {
            btn.disabled = loading;
            btn.classList.toggle("is-spinning", loading);
        });
        document.querySelectorAll(".gh-inline-fallback").forEach(function (el) { el.hidden = live; });

        document.dispatchEvent(new CustomEvent("kiyan:github-applied", { detail: { status: state.status, count: state.list.length } }));
    }

    function fetchRepos(force) {
        if (inFlight) return inFlight;
        state.status = "loading";
        apply();
        inFlight = fetch(API, { headers: { "Accept": "application/vnd.github+json" }, cache: "no-store" })
            .then(function (res) {
                if (!res.ok) throw new Error("GitHub API responded " + res.status);
                return res.json();
            })
            .then(function (data) {
                if (!Array.isArray(data)) throw new Error("Unexpected GitHub payload");
                ingest(data, false);
                writeCache();
                if (window.Kiyan && window.Kiyan.toast && force) {
                    window.Kiyan.toast(window.Kiyan.state.lang === "fa" ? "داده‌های زنده گیت‌هاب به‌روز شد." : "Live GitHub data updated.");
                }
            })
            .catch(function (err) {
                var cached = readCache();
                if (cached) {
                    ingest(Array.isArray(cached.repos) ? cached.repos : cached.list, true);
                    state.status = "live";
                } else {
                    state.status = "offline";
                }
                state.lastError = String(err && err.message ? err.message : err);
            })
            .then(function () {
                inFlight = null;
                apply();
                return state.status;
            });
        return inFlight;
    }

    function ensure() {
        if (started) { apply(); return; }
        started = true;
        var cached = readCache();
        if (cached) {
            ingest(Array.isArray(cached.repos) ? cached.repos : cached.list, true);
            state.fetchedAt = cached.ts;
            apply();
            if (Date.now() - cached.ts > MAX_AGE) fetchRepos(false);
        } else {
            fetchRepos(false);
        }
    }

    function refresh() {
        started = true;
        if (state.status === "offline" && Date.now() - state.fetchedAt < RETRY_AFTER) {
            apply();
            return Promise.resolve(state.status);
        }
        return fetchRepos(true);
    }

    window.KiyanGithub = {
        ensure: ensure,
        refresh: refresh,
        apply: apply,
        state: state,
        getRepo: function (name) { return state.repos[String(name || "").toLowerCase()] || null; },
        isLive: function () { return state.status === "live" && !state.lastError; }
    };
})();
