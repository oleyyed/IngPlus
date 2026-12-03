(function () {
  var diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var M = window.Motion || {};
  var animate = M.animate, inView = M.inView, hover = M.hover, stagger = M.stagger;

  /* ===== 1. Lenis: smooth scroll, disambung ke GSAP ===== */
  var lenis = null;
  if (!diam && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }); }
      });
    });
  } else if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ===== 2. GSAP + ScrollTrigger: judul muncul per kata ===== */
  function pecahKata(el) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.textContent = '';
    var unit = [];
    function bungkus(isi) {
      var w = document.createElement('span'); w.className = 'w';
      var i = document.createElement('span'); i.className = 'wi';
      i.appendChild(isi); w.appendChild(i); el.appendChild(w); unit.push(i);
    }
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (bagian) {
          if (!bagian) return;
          if (/^\s+$/.test(bagian)) el.appendChild(document.createTextNode(' '));
          else bungkus(document.createTextNode(bagian));
        });
      } else {
        bungkus(n);
      }
    });
    return unit;
  }

  document.querySelectorAll('[data-split]').forEach(function (h) {
    var label = h.textContent;
    var kata = pecahKata(h);
    h.setAttribute('aria-label', label);
    if (diam || !window.gsap) return;
    gsap.set(kata, { yPercent: 115 });
    gsap.to(kata, {
      yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.12,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true }
    });
  });

  /* ===== 3. Motion: kartu masuk + hover ===== */
  if (animate && inView && !diam) {
    document.querySelectorAll('[data-group]').forEach(function (grup) {
      var kartu = grup.querySelectorAll('[data-kartu]');
      inView(grup, function () {
        animate(kartu, { opacity: [0, 1], y: [48, 0], scale: [0.96, 1] },
          { duration: 0.8, delay: stagger(0.14), ease: [0.22, 1, 0.36, 1] });
      }, { amount: 0.2 });
    });
    document.querySelectorAll('[data-kartu]:not([data-group] > *)').forEach(function (k) {
      inView(k, function () {
        animate(k, { opacity: [0, 1], y: [48, 0] }, { duration: 0.8, ease: [0.22, 1, 0.36, 1] });
      }, { amount: 0.2 });
    });
    if (hover) {
      document.querySelectorAll('[data-kartu]').forEach(function (k) {
        hover(k, function (el) {
          animate(el, { y: -10, scale: 1.025 }, { duration: 0.3, ease: 'easeOut' });
          return function () { animate(el, { y: 0, scale: 1 }, { duration: 0.35, ease: 'easeOut' }); };
        });
      });
    }
  } else {
    document.querySelectorAll('[data-kartu]').forEach(function (k) { k.style.opacity = 1; });
  }

  /* ===== 4. Panah galeri ===== */
  var galeri = document.getElementById('galeri');
  function geser(arah) {
    var lebar = galeri.firstElementChild.offsetWidth + 18;
    galeri.scrollBy({ left: arah * lebar, behavior: 'smooth' });
  }
  document.getElementById('kiri').addEventListener('click', function () { geser(-1); });
  document.getElementById('kanan').addEventListener('click', function () { geser(1); });
})();
