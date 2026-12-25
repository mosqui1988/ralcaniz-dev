// Tema claro/oscuro antes de pintar (evita el parpadeo). Antes iba en línea en head.html.
(function () {
    var pref = localStorage.getItem("pref-theme");
    var html = document.querySelector("html");
    if (pref === "dark" || pref === "light") {
        html.dataset.theme = pref;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        html.dataset.theme = 'dark';
    } else {
        html.dataset.theme = 'light';
    }
})();
