// Animaciones (vídeos en bucle): se cargan al acercarse; sin autoplay si se pide menos movimiento.
(function () {
    var videos = document.querySelectorAll('video.animacion__video');
    if (!videos.length) return;
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function cargar(v) {
        if (v.src) return;
        v.src = v.dataset.src;
        if (quieto) { v.controls = true; } else { v.autoplay = true; v.play().catch(function () {}); }
    }
    if (!('IntersectionObserver' in window)) { videos.forEach(cargar); return; }
    var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) { if (e.isIntersecting) { cargar(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '300px' });
    videos.forEach(function (v) { io.observe(v); });
})();
