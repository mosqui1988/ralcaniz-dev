// Scripts del pie de PaperMod (menú, enlaces internos, «volver arriba» y botón de tema), sacados de footer.html.
(function () {
    var menu = document.getElementById('menu');
    if (menu) {
        var scrollPosition = localStorage.getItem("menu-scroll-position");
        if (scrollPosition) {
            menu.scrollLeft = parseInt(scrollPosition, 10);
        }
        menu.onscroll = function () {
            localStorage.setItem("menu-scroll-position", menu.scrollLeft);
        };
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            var id = this.getAttribute("href").substr(1);
            var destino = document.querySelector("[id='" + decodeURIComponent(id) + "']");
            if (destino) {
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    destino.scrollIntoView({ behavior: "smooth" });
                } else {
                    destino.scrollIntoView();
                }
            }
            if (id === "top") {
                history.replaceState(null, null, " ");
            } else {
                history.pushState(null, null, "#" + id);
            }
        });
    });

    var toplink = document.getElementById("top-link");
    if (toplink) {
        window.onscroll = function () {
            var scrollThreshold = window.innerHeight;
            if (document.body.scrollTop > scrollThreshold || document.documentElement.scrollTop > scrollThreshold) {
                toplink.classList.remove("hidden");
            } else {
                toplink.classList.add("hidden");
            }
        };
    }

    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            var html = document.querySelector("html");
            if (html.dataset.theme === "dark") {
                html.dataset.theme = 'light';
                localStorage.setItem("pref-theme", 'light');
            } else {
                html.dataset.theme = 'dark';
                localStorage.setItem("pref-theme", 'dark');
            }
        });
    }
})();
