/* Voces de casa — web pública. Lo justo: aparecer al hacer scroll y preguntas que rotan.
   Sin analítica, sin cookies, sin peticiones a ningún sitio. Si no hay JS, todo se ve igual. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Aparecer al hacer scroll
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // 2. Preguntas que rotan (con botón de pausa; quieto si se pide menos movimiento)
  document.querySelectorAll('[data-rotator]').forEach(function (box) {
    var items = box.querySelectorAll('.rotator-list > li');
    if (!items.length) return;
    var i = 0;
    var timer = null;
    var btnPause = box.querySelector('[data-rot="pause"]');
    var btnNext = box.querySelector('[data-rot="next"]');
    var labels = btnPause ? { pause: btnPause.getAttribute('data-pause'), play: btnPause.getAttribute('data-play') } : null;

    function show(n) {
      items[i].classList.remove('is-current');
      i = (n + items.length) % items.length;
      items[i].classList.add('is-current');
    }
    function start() {
      stop();
      timer = window.setInterval(function () { show(i + 1); }, 6500);
      if (btnPause) { btnPause.textContent = labels.pause; btnPause.setAttribute('aria-pressed', 'false'); }
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
      if (btnPause) { btnPause.textContent = labels.play; btnPause.setAttribute('aria-pressed', 'true'); }
    }

    // Empieza por una al azar: cada visita, una pregunta distinta.
    i = Math.floor(Math.random() * items.length);
    items[i].classList.add('is-current');

    if (btnNext) btnNext.addEventListener('click', function () { show(i + 1); });
    if (btnPause) btnPause.addEventListener('click', function () { if (timer) stop(); else start(); });

    // Que no cambie mientras alguien la está leyendo con el ratón encima o con el foco dentro.
    var userPaused = false;
    if (btnPause) btnPause.addEventListener('click', function () { userPaused = !timer; });
    box.addEventListener('mouseenter', function () { if (timer) { window.clearInterval(timer); timer = null; } });
    box.addEventListener('mouseleave', function () { if (!userPaused && !reduce && !timer) start(); });

    if (reduce) stop(); else start();
  });
})();
