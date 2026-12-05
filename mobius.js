(function () {
  var cv = document.getElementById('mobius');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    var r = cv.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  var RAILS = 9, STEPS = 240, TWO = Math.PI * 2;
  function pt(u, v) {
    var r = 1 + (v / 2) * Math.cos(u / 2);
    return [r * Math.cos(u), r * Math.sin(u), (v / 2) * Math.sin(u / 2)];
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var a = t * 0.00025, tilt = 0.7 + 0.25 * Math.sin(t * 0.0005), wob = 0.5 * Math.sin(t * 0.00037);
    var cz = Math.cos(a), sz = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt), cw = Math.cos(wob), sw = Math.sin(wob);
    var S = Math.min(W, H) * 0.27, cx = W / 2, cy = H / 2, D = 4.2;
    function proj(p) {
      var x = p[0] * cz - p[1] * sz, y = p[0] * sz + p[1] * cz, z = p[2];
      var y2 = y * ct - z * st, z2 = y * st + z * ct;
      var x3 = x * cw + z2 * sw, z3 = -x * sw + z2 * cw;
      var f = D / (D - z3);
      return [cx + x3 * S * f, cy + y2 * S * f, z3, f];
    }
    var flow = t * 0.0006;
    for (var k = 0; k < RAILS; k++) {
      var v = -1 + (2 * k) / (RAILS - 1), edge = (k === 0 || k === RAILS - 1);
      for (var i = 0; i < STEPS; i++) {
        var u = (i / STEPS) * TWO;
        var q = proj(pt(u, v));
        var depth = (q[2] + 1.6) / 3.2;
        var alpha = 0.2 + 0.6 * Math.max(0, Math.min(1, depth));
        var d = Math.abs(((i / STEPS) - (flow % 1) + 1.5) % 1 - 0.5);
        var pulse = Math.max(0, 1 - d * 14);
        var r = (edge ? 2.4 : 1.6) * q[3] * (1 + pulse * 1.3);
        ctx.fillStyle = 'rgba(' + (pulse > 0.25 ? '232,145,58' : '180,83,9') + ',' + Math.min(1, alpha + pulse * 0.4) + ')';
        ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TWO); ctx.fill();
      }
    }
  }
  size();
  window.addEventListener('resize', function () { size(); if (reduce) draw(900); });
  if (reduce) { draw(900); return; } // 모션 줄이기: 정지된 한 장면만
  var raf;
  function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
  raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
  });
})();
