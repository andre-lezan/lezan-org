// Globe for lezan.org: land as dots, slowly turning, with connections forming between cities around the world.
(function () {
  var cv = document.querySelector('canvas.globe');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raw = atob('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yABTAMgAbwDIAIoAyACmAMgAwgDIAN4AyAD5AMgAFQHIADEByABMAcgAaAHIAJ8ByAC7AcgA1wHIAPIByAAOAsgAKgLIAOwCyAAHA8gAIwPIAD8DyABaA8gArgPIAMkDyADlA8gAAQTIABwEyABUBOIA7/viAAz84gAo/OIA0PziAHP/4gCQ/+IArP/iAMj/4gDk/+IAAADiABwA4gA4AOIAVADiAHAA4gCNAOIAqQDiAMUA4gDhAOIA/QDiABkB4gA1AeIAUgHiAIoB4gCmAeIAwgHiAN4B4gD6AeIAFgLiADIC4gBPAuIAvwLiANsC4gD3AuIAFAPiADAD4gBMA+IAaAPiAIQD4gCgA+IAvAPiANgD4gD0A+IAEQTiAC0E4gBJBOIAZQTiALkE/ADI+/wA5fv8AAL8/AAe/PwAfv/8AJv//AC4//wA1f/8APL//AAOAPwAKwD8AEgA/ABlAPwAggD8AJ4A/AC7APwA2AD8APUA/AASAfwALgH8AEsB/ACFAfwAogH8AL4B/ADbAfwA+AH8ADIC/ABrAvwApQL8AMIC/ADeAvwA+wL8ABgD/AA1A/wAUgP8AG4D/ACLA/wAqAP8AMUD/ADiA/wA/gP8ABsE/AA4BPwAVQT8AHIE/ACOBPwAqwQWAbz7FgHa+xYB9/sWARX8FgHG/BYBiv8WAaf/FgHF/xYB4v8WAQAAFgEeABYBOwAWAVkAFgF2ABYBlAAWAbEAFgHPABYB7AAWAQoBFgEnARYBRQEWAWIBFgGAARYBnQEWAbsBFgHYARYBEwIWATECFgFOAhYBbAIWAYkCFgGnAhYBxAIWAeICFgH/AhYBHQMWAToDFgFYAxYBdQMWAZMDFgGwAxYBzgMWAesDFgEJBBYBJgQWAUQEFgFhBBYBfwQWAZwEMAGw+zABzvswAez7MAEL/DABKfwwAUf8MAFl/DABhPwwAaL8MAHA/DABtP8wAdP/MAHx/zABDwAwAS0AMAFMADABagAwAYgAMAGmADABxQAwAeMAMAEBATABHwEwAT4BMAFcATABegEwAZgBMAG3ATAB1QEwAfMBMAERAjABMAIwAU4CMAFsAjABigIwAakCMAHHAjAB5QIwAQMDMAEiAzABQAMwAV4DMAF8AzABmwMwAbkDMAHXAzAB9QMwARQEMAEyBDABUAQwAW4EMAGNBDABqwRKAYT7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'), n = raw.length / 2, LAND = [];
  for (var i = 0; i < n; i += 2) {
    var a = (raw.charCodeAt(i * 2) | (raw.charCodeAt(i * 2 + 1) << 8)); if (a > 32767) a -= 65536;
    var b = (raw.charCodeAt(i * 2 + 2) | (raw.charCodeAt(i * 2 + 3) << 8)); if (b > 32767) b -= 65536;
    LAND.push([a / 10, b / 10]);
  }
  var R2D = Math.PI / 180;
  var CITIES = [
    { lat: 40.71, lon: -74.0 }, { lat: 37.77, lon: -122.42 }, { lat: 43.65, lon: -79.38 }, { lat: 19.43, lon: -99.13 },
    { lat: -23.55, lon: -46.63 }, { lat: -25.43, lon: -49.27 }, { lat: -34.6, lon: -58.38 }, { lat: 4.71, lon: -74.07 },
    { lat: 51.5, lon: -0.12 }, { lat: 38.72, lon: -9.14 }, { lat: 49.61, lon: 6.13 }, { lat: 50.11, lon: 8.68 },
    { lat: 47.37, lon: 8.54 }, { lat: 59.44, lon: 24.75 }, { lat: 52.23, lon: 21.01 }, { lat: 25.2, lon: 55.27 },
    { lat: 6.52, lon: 3.38 }, { lat: -26.2, lon: 28.05 }, { lat: -1.29, lon: 36.82 }, { lat: 19.08, lon: 72.88 },
    { lat: 1.35, lon: 103.82 }, { lat: 22.32, lon: 114.17 }, { lat: 35.68, lon: 139.69 }, { lat: 37.57, lon: 126.98 },
    { lat: -33.87, lon: 151.21 }, { lat: 36.14, lon: -5.35 }, { lat: 35.9, lon: 14.51 }, { lat: 41.01, lon: 28.98 }
  ];
  var COLORS = ['92,192,240', '92,192,240', '120,170,235', '232,85,138'];
  var ARCS = [], MAX_ARCS = 9, LIFE = 5200;
  function newArc(now) {
    var a, b, tries = 0, d;
    do {
      a = Math.floor(Math.random() * CITIES.length); b = Math.floor(Math.random() * CITIES.length);
      var A = CITIES[a].v, B = CITIES[b].v; d = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
      tries++;
    } while ((a === b || d > 0.92 || d < -0.55) && tries < 30);
    return { a: a, b: b, born: now, color: COLORS[Math.floor(Math.random() * COLORS.length)] };
  }
  function vec(lat, lon) { var p = lat * R2D, l = lon * R2D; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; }
  CITIES.forEach(function (c) { c.v = vec(c.lat, c.lon); });
  var LV = LAND.map(function (p) { return vec(p[0], p[1]); });
  var W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var tilt = 10 * R2D, rot = 22 * R2D;
  function resize() {
    var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.min(W, H) * 0.4; cx = W / 2; cy = H / 2;
  }
  function proj(v, s) {
    s = s || 1;
    var x = v[0] * Math.cos(rot) + v[2] * Math.sin(rot);
    var z = -v[0] * Math.sin(rot) + v[2] * Math.cos(rot);
    var y = v[1];
    var y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
    var z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
    return { x: cx + R * s * x, y: cy - R * s * y2, z: z2 * s, d: Math.sqrt(x * x + y2 * y2) * s };
  }
  function slerp(a, b, t) {
    var d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
    var s = Math.sin(d) || 1, k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s;
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
  }
  function visible(p) { return p.z > 0 || p.d > R * 1.0 / R; }
  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    // sphere body and rim glow
    var g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    g.addColorStop(0, 'rgba(22,64,112,0.95)'); g.addColorStop(1, 'rgba(8,28,54,0.95)');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(92,192,240,0.35)'; ctx.stroke();
    var halo = ctx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.22);
    halo.addColorStop(0, 'rgba(92,192,240,0.18)'); halo.addColorStop(1, 'rgba(92,192,240,0)');
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.fillStyle = halo; ctx.fill();
    // graticule
    ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(160,200,235,0.10)';
    for (var lat = -60; lat <= 60; lat += 30) { line(function (t) { return vec(lat, -180 + 360 * t); }); }
    for (var lon = -180; lon < 180; lon += 30) { line(function (t) { return vec(-90 + 180 * t, lon); }); }
    // land dots
    for (var i = 0; i < LV.length; i++) {
      var p = proj(LV[i]); if (p.z <= 0) continue;
      ctx.fillStyle = 'rgba(170,215,245,' + (0.25 + 0.6 * p.z).toFixed(3) + ')';
      var r = 0.6 + 1.3 * p.z; ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
    }
    // arcs appear, carry a pulse across, then fade; new ones keep forming around the world
    while (ARCS.length < MAX_ARCS) ARCS.push(newArc(time - Math.random() * LIFE));
    for (var k = ARCS.length - 1; k >= 0; k--) {
      var arc = ARCS[k], age = (time - arc.born) / LIFE;
      if (age >= 1) { ARCS[k] = newArc(time); continue; }
      if (age < 0) continue;
      var A = CITIES[arc.a].v, B = CITIES[arc.b].v, col = arc.color;
      var grow = Math.min(1, age / 0.35), fade = age > 0.75 ? (1 - age) / 0.25 : 1;
      var steps = 48, prev = null;
      ctx.lineWidth = 1.1;
      for (var s2 = 0; s2 <= steps; s2++) {
        var t = (s2 / steps) * grow, v = slerp(A, B, t), h = 1 + 0.14 * Math.sin(Math.PI * t), p = proj(v, h);
        var show = p.z > 0 || p.d > R;
        if (prev && show && prev.show) {
          ctx.strokeStyle = 'rgba(' + col + ',' + (0.5 * fade).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        }
        p.show = show; prev = p;
      }
      if (age > 0.3 && age < 0.9) {
        var tt = (age - 0.3) / 0.6, v2 = slerp(A, B, tt), p2 = proj(v2, 1 + 0.14 * Math.sin(Math.PI * tt));
        if (p2.z > 0 || p2.d > R) {
          var gl = ctx.createRadialGradient(p2.x, p2.y, 0, p2.x, p2.y, 8);
          gl.addColorStop(0, 'rgba(' + col + ',' + fade + ')'); gl.addColorStop(1, 'rgba(' + col + ',0)');
          ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(p2.x, p2.y, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,' + fade + ')'; ctx.beginPath(); ctx.arc(p2.x, p2.y, 1.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    // cities
    CITIES.forEach(function (c, k) {
      var p = proj(c.v); if (p.z <= 0) return;
      var ph = ((time / 2600) + k * 0.37) % 1;
      ctx.strokeStyle = 'rgba(92,192,240,' + (0.7 * (1 - ph)).toFixed(3) + ')'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2 + 7 * ph, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(232,246,255,' + (0.5 + 0.5 * p.z).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2); ctx.fill();
    });
  }
  function line(f) {
    ctx.beginPath(); var on = false;
    for (var s = 0; s <= 72; s++) {
      var p = proj(f(s / 72));
      if (p.z > 0) { if (on) ctx.lineTo(p.x, p.y); else { ctx.moveTo(p.x, p.y); on = true; } } else on = false;
    }
    ctx.stroke();
  }
  var visibleNow = true, raf = null, last = 0;
  function loop(t) {
    if (last) rot += (t - last) * 0.00006;
    last = t; draw(t);
    raf = (visibleNow && !document.hidden) ? requestAnimationFrame(loop) : (last = 0, null);
  }
  function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
  resize(); draw(0);
  window.addEventListener('resize', function () { resize(); draw(performance.now()); });
  if (!reduce) {
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visibleNow = es[0].isIntersecting; if (visibleNow) start(); }).observe(cv);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
    start();
  }
})();
