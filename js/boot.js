/* Applied before first paint so the chosen theme, design and language never flash. */
(function () {
    "use strict";
    try {
        var root = document.documentElement;
        var storage = window.localStorage;
        var themes = ["midnight", "obsidian", "abyss", "porcelain", "cream", "mint", "lavender"];
        var designs = ["aurora", "editorial", "bento", "terminal"];

        var theme = storage.getItem("kiyan-theme-v2");
        if (themes.indexOf(theme) === -1) {
            theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
                ? "porcelain"
                : "midnight";
        }
        root.dataset.theme = theme;

        var design = storage.getItem("kiyan-design-v2");
        if (designs.indexOf(design) === -1) design = "aurora";
        root.dataset.design = design;

        var lang = storage.getItem("kiyan-lang-v2");
        if (lang !== "fa" && lang !== "en") {
            var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
            lang = nav.indexOf("fa") === 0 ? "fa" : "en";
        }
        root.lang = lang;
        root.dir = lang === "fa" ? "rtl" : "ltr";
        root.dataset.language = lang;
    } catch (error) {
        /* localStorage can be disabled; defaults in the markup still work. */
    }
})();
