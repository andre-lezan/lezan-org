// "AI from the start" animation for lezan.org: messy inputs flow into a node and leave sorted into clean lanes.
(function () {
  var cv = document.querySelector('canvas.ai-flow');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var LANES = [
    { c: '92,192,240' }, { c: '150,200,245' }, { c: '210,235,255' }, { c: '232,85,138' }
  ];
  var parts = [], lastSpawn = 0, pulse = 0;
  function resize() {
    var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn(t) {
    parts.push({
      born: t, y0: 0.08 + Math.random() * 0.84, wob: 6 + Math.random() * 18, ph: Math.random() * 6.28,
      speed: 0.07 + Math.random() * 0.05, size: 2 + Math.random() * 3.5, rot: Math.random() * 3.14,
      lane: Math.floor(Math.random() * LANES.length), absorbed: false
    });
  }
  function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function laneY(k) { return H * (0.2 + 0.2 * k); }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var cx = W * 0.46, cy = H * 0.5, R = Math.min(W, H) * 0.09;
    // lanes on the right
    for (var k = 0; k < LANES.length; k++) {
      var y = laneY(k), g = ctx.createLinearGradient(cx + R, 0, W, 0);
      g.addColorStop(0, 'rgba(' + LANES[k].c + ',0)'); g.addColorStop(0.25, 'rgba(' + LANES[k].c + ',0.18)'); g.addColorStop(1, 'rgba(' + LANES[k].c + ',0.05)');
      ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx + R * 2.2, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // particles
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i], s = (t - p.born) / 1000 * p.speed; // progress 0..1 across the canvas
      var x, y, a = 1, col, sz = p.size, sq = false;
      if (s < 0.46) {
        // incoming: wobbling, converging on the node
        var k1 = s / 0.46, e = ease(k1);
        x = s * W;
        y = (p.y0 * H) * (1 - e) + cy * e + Math.sin(t / 380 + p.ph) * p.wob * (1 - e);
        col = '150,175,205'; a = 0.25 + 0.55 * k1; sq = true;
      } else {
        if (!p.absorbed) { p.absorbed = true; pulse = 1; }
        var k2 = Math.min(1, (s - 0.46) / 0.18), e2 = ease(k2);
        x = s * W;
        y = cy * (1 - e2) + laneY(p.lane) * e2;
        col = LANES[p.lane].c; sz = 2.4; a = 0.9;
      }
      if (x > W + 10) { parts.splice(i, 1); continue; }
      a *= Math.max(0, Math.min(1, (W - x) / (W * 0.14), x / (W * 0.08)));
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')';
      if (sq) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot + t / 900); ctx.fillRect(-sz / 2, -sz / 2, sz, sz); ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(x, y, sz, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(' + col + ',0.18)'; ctx.beginPath(); ctx.arc(x, y, sz * 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    // node
    pulse *= 0.94;
    var gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (2.6 + pulse * 0.6));
    gl.addColorStop(0, 'rgba(92,192,240,' + (0.35 + pulse * 0.25).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(92,192,240,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, cy, R * 3.2, 0, Math.PI * 2); ctx.fill();
    var body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    body.addColorStop(0, 'rgba(40,110,175,1)'); body.addColorStop(1, 'rgba(12,40,78,1)');
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(92,192,240,0.8)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t / 2200);
    ctx.setLineDash([4, 7]); ctx.strokeStyle = 'rgba(160,210,245,0.55)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, R * 1.55, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.setLineDash([]);
    // small core
    ctx.fillStyle = 'rgba(230,246,255,0.95)'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.18 + pulse * 2, 0, Math.PI * 2); ctx.fill();
  }
  var visible = true, raf = null;
  function loop(t) {
    if (t - lastSpawn > 140) { spawn(t); lastSpawn = t; }
    draw(t);
    raf = (visible && !document.hidden) ? requestAnimationFrame(loop) : null;
  }
  function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
  resize();
  // pre-fill so the first frame already looks alive
  var t0 = performance.now();
  for (var j = 0; j < 70; j++) spawn(t0 - j * 140);
  draw(t0);
  window.addEventListener('resize', function () { resize(); draw(performance.now()); });
  if (!reduce) {
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(cv);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
    start();
  }
})();
