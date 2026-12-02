(function () {
    "use strict";

    var root = document.documentElement;
    var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    function applyTheme() {
        root.dataset.theme = systemTheme.matches ? "dark" : "light";
    }

    applyTheme();
    systemTheme.addEventListener("change", applyTheme);
}());
