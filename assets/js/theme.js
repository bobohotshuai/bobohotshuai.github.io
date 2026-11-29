(function () {
    "use strict";

    var root = document.documentElement;
    var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    var preference = null;
    var button;

    function readPreference() {
        try {
            var value = window.localStorage.getItem("color-theme");
            return value === "dark" || value === "light" ? value : null;
        } catch (error) {
            return null;
        }
    }

    function applyTheme() {
        var theme = preference || (systemTheme.matches ? "dark" : "light");
        root.dataset.theme = theme;
        if (button) {
            button.setAttribute("aria-pressed", String(theme === "dark"));
            button.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
        }
    }

    preference = readPreference();
    applyTheme();
    systemTheme.addEventListener("change", applyTheme);
    window.addEventListener("storage", function (event) {
        if (event.key === "color-theme" || event.key === null) {
            preference = readPreference();
            applyTheme();
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        button = document.querySelector(".theme-toggle");
        if (!button) return;
        button.hidden = false;
        applyTheme();
        button.addEventListener("click", function () {
            preference = root.dataset.theme === "dark" ? "light" : "dark";
            try {
                window.localStorage.setItem("color-theme", preference);
            } catch (error) {
                // The toggle still works when browser storage is unavailable.
            }
            applyTheme();
        });
    });
}());
