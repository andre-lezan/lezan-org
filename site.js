// Small enhancements for lezan.org. The site works without this file.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Frosted header once the page scrolls
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal sections, the bridge drawing and number counters as they come into view
  var targets = document.querySelectorAll('.reveal, .bridge, .figures b, .stats b');
  if (!('IntersectionObserver' in window) || reduce) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.matches('.figures b, .stats b')) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  function countUp(el) {
    var m = el.textContent.match(/^([^\d]*)(\d{1,3}(?:[.,]\d{3})+|\d+)(.*)$/);
    if (!m) return;
    var sep = (m[2].match(/[.,]/) || [','])[0];
    var prefix = m[1], target = parseInt(m[2].replace(/[.,]/g, ''), 10), suffix = m[3];
    var start = null, dur = 1400;
    function fmt(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }


  // Flowing light lines behind the hero and page headers (replaces the static image)
  var canvases = document.querySelectorAll('canvas.flow');
  canvases.forEach(function (cv) {
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    var soft = cv.classList.contains('flow-soft');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lines = [];
    var count = soft ? 9 : 16;
    for (var i = 0; i < count; i++) {
      var pink = i % 7 === 3;
      lines.push({
        y: 0.15 + Math.random() * 0.8,          // base height (fraction of canvas)
        tilt: -0.35 - Math.random() * 0.35,     // rises towards the right, like the original streaks
        amp: 18 + Math.random() * 46,
        freq: 0.0012 + Math.random() * 0.0022,
        speed: 0.00012 + Math.random() * 0.00022,
        phase: Math.random() * 6.28,
        width: pink ? 0.8 : 0.8 + Math.random() * 2.2,
        alpha: pink ? 0.32 : 0.10 + Math.random() * 0.30,
        color: pink ? '232,85,138' : (Math.random() < 0.5 ? '92,192,240' : '120,170,235')
      });
    }
    function resize() {
      var r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < lines.length; i++) {
        var L = lines[i];
        ctx.beginPath();
        for (var x = -20; x <= W + 20; x += 16) {
          var y = L.y * H + L.tilt * (x - W / 2) * (H / W) +
                  L.amp * Math.sin(x * L.freq + t * L.speed + L.phase) +
                  L.amp * 0.4 * Math.sin(x * L.freq * 2.3 - t * L.speed * 1.7);
          if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(' + L.color + ',' + (L.alpha * 0.25) + ')';
        ctx.lineWidth = L.width * 5; ctx.stroke();
        ctx.strokeStyle = 'rgba(' + L.color + ',' + L.alpha + ')';
        ctx.lineWidth = L.width; ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    var visible = true, raf = null;
    function loop(t) { draw(t); raf = visible && !document.hidden ? requestAnimationFrame(loop) : null; }
    function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
    resize(); draw(8000);
    if (!reduce) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(cv);
      }
      document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
      start();
    }
    window.addEventListener('resize', function () { resize(); draw(performance.now()); });
  });

  // Gentle parallax on image bands
  var bands = document.querySelectorAll('.band-bg');
  if (bands.length && !reduce) {
    var ticking = false;
    function parallax() {
      bands.forEach(function (bg) {
        var r = bg.parentElement.getBoundingClientRect();
        var shift = Math.max(-80, Math.min(80, (r.top + r.height / 2 - window.innerHeight / 2) * -0.12));
        bg.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    parallax();
  }

  // Portrait photo deterrent: block right-click / long-press menu and dragging on the photo only
  document.querySelectorAll('.hero-portrait, .proof-photo').forEach(function (box) {
    var img = box.querySelector('img');
    if (img) img.setAttribute('draggable', 'false');
    box.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });
})();

/* Photo deterrent: all images */
(function () {
  function protect(img) { img.draggable = false; img.setAttribute('draggable', 'false'); }
  document.querySelectorAll('img').forEach(protect);
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.tagName === 'IMG') protect(n); n.querySelectorAll && n.querySelectorAll('img').forEach(protect); } }); }); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('contextmenu', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
})();

/* Photo deterrent, strongest: capture-phase block on drag/context/select/mousedown
   for any image or portrait container, so click-hold-drag cannot start. */
(function () {
  function protect(img) {
    img.draggable = false;
    img.setAttribute('draggable', 'false');
    img.ondragstart = function () { return false; };
  }
  document.querySelectorAll('img').forEach(protect);
  function isProtected(t) {
    return !!(t && t.closest && t.closest('img, picture, .hero-portrait, .proof-photo'));
  }
  ['dragstart', 'contextmenu', 'selectstart', 'mousedown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (isProtected(e.target)) e.preventDefault();
    }, true);
  });
})();
