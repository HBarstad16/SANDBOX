/* =========================================================
   TYPOS — showreel.js
   Kodet, ambient "showreel" til hero-en: drivende blekk i
   aksentfarge, et blinkende rødt korrektur-caret som hopper
   rundt, og et svakt rutenett. Leser fargene fra CSS-temaet,
   så den følger lys/mørk automatisk. Respekterer redusert
   bevegelse (da tegnes ingenting – den statiske bakgrunnen vises).
   ========================================================= */
(function () {
  'use strict';

  var canvas = document.getElementById('reel');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var root = document.documentElement;
  var W = 0, H = 0, DPR = 1;
  var t = 0, raf = null, running = true;

  /* ---- farger fra temaet ---- */
  function cssVar(name) {
    return getComputedStyle(root).getPropertyValue(name).trim();
  }
  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  var C = {};
  function readColors() {
    C.paper = hexToRgb(cssVar('--surface') || '#e4e2db');
    C.ink   = hexToRgb((cssVar('--ink') || '#15140f').slice(0, 7));
    C.accent= hexToRgb((cssVar('--accent') || '#2233ff').slice(0, 7));
    C.mark  = hexToRgb((cssVar('--mark') || '#ff3a1e').slice(0, 7));
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  readColors();
  new MutationObserver(readColors)
    .observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---- størrelse ---- */
  function resize() {
    var r = canvas.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resize);

  /* ---- blekk-bobler ---- */
  var blobs = [];
  function seedBlobs() {
    blobs = [
      { col: 'accent', x: .26, y: .34, r: .55, sx: .00006, sy: .00009, a: .42 },
      { col: 'accent', x: .74, y: .60, r: .48, sx: -.00007, sy: .00005, a: .30 },
      { col: 'mark',   x: .60, y: .22, r: .26, sx: .00008, sy: -.00006, a: .20 },
      { col: 'ink',    x: .42, y: .78, r: .30, sx: -.00005, sy: -.00007, a: .10 }
    ];
  }
  seedBlobs();

  /* ---- geometriske strøk ---- */
  var shapes = [];
  (function seedShapes() {
    for (var i = 0; i < 5; i++) {
      shapes.push({
        x: Math.random(), y: Math.random(),
        len: 0.06 + Math.random() * 0.14,
        ang: Math.random() * Math.PI,
        rot: (Math.random() - 0.5) * 0.00022,
        drift: (Math.random() - 0.5) * 0.00004,
        kind: Math.random() > 0.55 ? 'line' : (Math.random() > 0.5 ? 'rect' : 'circle')
      });
    }
  })();

  /* ---- korrektur-caret som hopper ---- */
  var caret = { x: .5, y: .5, tx: .5, ty: .5, last: 0, hop: 2600 };
  function hopCaret(now) {
    caret.last = now;
    caret.x = caret.tx; caret.y = caret.ty;
    caret.tx = 0.18 + Math.random() * 0.64;
    caret.ty = 0.22 + Math.random() * 0.56;
  }

  function grid() {
    var step = 66, off = (t * 0.006) % step;
    ctx.strokeStyle = rgba(C.ink, root.getAttribute('data-theme') === 'dark' ? 0.05 : 0.045);
    ctx.lineWidth = 1;
    for (var x = -off; x < W; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (var y = -off; y < H; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  function draw(now) {
    if (!running) return;
    t = now || 0;

    // gjennomsiktig bunn – den statiske fallbacken skinner gjennom,
    // så den animerte showreelen legger seg synlig oppå den
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);

    grid();

    // blekk-bobler
    blobs.forEach(function (b) {
      var cx = (b.x + Math.sin(t * b.sx) * 0.06) * W;
      var cy = (b.y + Math.cos(t * b.sy) * 0.06) * H;
      var rad = b.r * Math.max(W, H);
      var col = C[b.col];
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, rgba(col, b.a));
      g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    // geometriske strøk
    ctx.strokeStyle = rgba(C.ink, root.getAttribute('data-theme') === 'dark' ? 0.5 : 0.6);
    shapes.forEach(function (s) {
      s.ang += s.rot; s.x += s.drift;
      if (s.x < -0.1) s.x = 1.1; if (s.x > 1.1) s.x = -0.1;
      var px = s.x * W, py = s.y * H, L = s.len * Math.min(W, H);
      ctx.save(); ctx.translate(px, py); ctx.rotate(s.ang);
      ctx.lineWidth = 1.5;
      if (s.kind === 'line') {
        ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(L / 2, 0); ctx.stroke();
      } else if (s.kind === 'rect') {
        ctx.strokeRect(-L / 2, -L / 2, L, L);
      } else {
        ctx.beginPath(); ctx.arc(0, 0, L / 2, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    });

    // caret-hopp
    if (now - caret.last > caret.hop) hopCaret(now);
    var prog = Math.min((now - caret.last) / 520, 1);
    var ease = 1 - Math.pow(1 - prog, 3);
    var ccx = (caret.x + (caret.tx - caret.x) * ease) * W;
    var ccy = (caret.y + (caret.ty - caret.y) * ease) * H;
    var blink = (Math.floor(now / 520) % 2 === 0) ? 1 : 0.15;
    var ch = Math.min(W, H) * 0.07;
    ctx.fillStyle = rgba(C.mark, blink);
    ctx.fillRect(ccx - 2, ccy - ch / 2, 4, ch);

    raf = requestAnimationFrame(draw);
  }

  /* pause når fanen ikke er synlig */
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) raf = requestAnimationFrame(draw);
    else if (raf) cancelAnimationFrame(raf);
  });

  resize();
  hopCaret(0);
  raf = requestAnimationFrame(draw);
})();
