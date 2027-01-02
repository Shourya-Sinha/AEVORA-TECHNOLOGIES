/**
 * Preloader markup + driver script rendered as raw HTML via dangerouslySetInnerHTML.
 *
 * The progress bar + number are driven by an inline script that runs the moment
 * the HTML is parsed — BEFORE React hydrates. This makes the 0→100 counter
 * completely independent of React re-render or hydration timing, eliminating
 * the recurring "stuck at 0%" stall in real browsers (dev mode + StrictMode).
 *
 * React never owns this DOM (it is set via dangerouslySetInnerHTML), so React
 * hydration cannot patch or reset the values the script writes.
 */

export const PRELOADER_HTML = `
<div class="aevora-preloader" role="status" aria-label="Loading AEVORA Technologies">
  <canvas class="preloader-particle-canvas" aria-hidden="true"></canvas>
  <div class="preloader-noise"></div>
  <div class="preloader-coordinate coordinate-left">AEV / SYS<br>IND · 001</div>
  <div class="preloader-coordinate coordinate-right">INITIALISING<br>DIGITAL SYSTEMS</div>
  <div class="preloader-center">
    <div class="preloader-symbol">
      <span class="symbol-orbit orbit-a"></span>
      <span class="symbol-orbit orbit-b"></span>
      <img src="/aevora-mark.png" alt="" />
    </div>
    <div class="preloader-word" aria-label="AEVORA">
      <span style="animation-delay:0ms">A</span>
      <span style="animation-delay:95ms">E</span>
      <span style="animation-delay:190ms">V</span>
      <span style="animation-delay:285ms">O</span>
      <span style="animation-delay:380ms">R</span>
      <span style="animation-delay:475ms">A</span>
    </div>
    <div class="preloader-tagline">TECHNOLOGIES <i></i> ENGINEERING WHAT'S NEXT</div>
    <div class="preloader-energy" role="progressbar" aria-label="Loading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span></span>
    </div>
    <div class="preloader-status">
      <span>INITIALISING CORE SYSTEMS</span>
      <output>0%</output>
    </div>
  </div>
  <div class="preloader-bottom"><span>ANANTA INFRATECH SOLUTIONS</span><span>DESIGN · ENGINEERING · TECHNOLOGY</span></div>
</div>`;

export const PRELOADER_SCRIPT = `(function(){
  var root = document.querySelector('.aevora-preloader');
  if (!root) return;
  var bar = root.querySelector('.preloader-energy span');
  var track = root.querySelector('.preloader-energy');
  var out = root.querySelector('.preloader-status output');
  var statusEl = root.querySelector('.preloader-status span');
  var DURATION = 5200;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var duration = reduced ? 900 : DURATION;
  var start = performance.now();
  var raf = 0;
  var exitTimer = 0;
  var done = false;

  // --- Dim structured-grid particle field with cursor-wave hover effect ---
  // Mirrors the main-site interaction: cursor movement spawns expanding wave
  // rings that push/brighten particles, plus a cursor energy core and a
  // connecting network in the cursor field. Overall stays dim (preloader).
  var canvas = root.querySelector('.preloader-particle-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var pts = [];
  var pwaves = [];
  var ptr = { x: -2000, y: -2000, active: false, speed: 0 };
  var pw = 0, ph = 0, pdpr = 1, ptime = 0, plast = 0;
  var MAXW = 320;
  function pSpacing(){ return window.innerWidth < 640 ? 46 : 56; }
  function pBuild(){
    pts = [];
    var gap = pSpacing();
    for (var y = -gap; y < ph + gap; y += gap) {
      for (var x = -gap; x < pw + gap; x += gap) {
        pts.push({ x: x, y: y, ox: x, oy: y, vx: 0, vy: 0, phase: Math.random() * 6.28, size: 1.0 + Math.random() * 0.5 });
      }
    }
  }
  function pResize(){
    if (!canvas || !ctx) return;
    pw = window.innerWidth; ph = window.innerHeight;
    pdpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(pw * pdpr); canvas.height = Math.round(ph * pdpr);
    canvas.style.width = pw + 'px'; canvas.style.height = ph + 'px';
    ctx.setTransform(pdpr, 0, 0, pdpr, 0, 0);
    pBuild();
  }
  function pDraw(now){
    if (!ctx) return;
    var dt = Math.min((now - (plast || now)) / 16.67, 2); plast = now; ptime += dt * 0.016;
    ctx.clearRect(0, 0, pw, ph);

    // Expanding wave rings (cursor hover effect).
    for (var i = pwaves.length - 1; i >= 0; i--) {
      var wv = pwaves[i];
      var age = now - wv.born;
      if (age > 1300) { pwaves.splice(i, 1); continue; }
      var prog = age / 1300;
      var rad = wv.r + prog * MAXW;
      var op = Math.max(0, 1 - prog) * 0.3;
      ctx.strokeStyle = 'rgba(255,48,72,' + op + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(wv.x, wv.y, rad, 0, Math.PI * 2); ctx.stroke();
      if (rad > 10) {
        ctx.strokeStyle = 'rgba(237,16,44,' + (op * 0.5) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(wv.x, wv.y, Math.max(1, rad - 8), 0, Math.PI * 2); ctx.stroke();
      }
    }

    // Particles: tethered, pushed by waves + cursor, dim overall.
    for (var k = 0; k < pts.length; k++) {
      var p = pts[k];
      var pushX = 0, pushY = 0, glow = 0;
      for (var wi = 0; wi < pwaves.length; wi++) {
        var w2 = pwaves[wi];
        var ddx = p.x - w2.x, ddy = p.y - w2.y;
        var dd = Math.hypot(ddx, ddy) || 1;
        var wprog = (now - w2.born) / 1300;
        var front = w2.r + wprog * MAXW;
        var band = 44;
        var df = Math.abs(dd - front);
        if (df < band) {
          var st = (1 - df / band) * (1 - wprog) * 0.5;
          pushX += (ddx / dd) * st;
          pushY += (ddy / dd) * st;
          glow = Math.max(glow, st);
        }
      }
      var cdx = p.x - ptr.x, cdy = p.y - ptr.y;
      var cdist = Math.hypot(cdx, cdy) || 1;
      var cforce = ptr.active ? Math.max(0, 1 - cdist / 200) : 0;
      p.vx += (p.ox - p.x) * 0.0011 * dt + pushX * dt + (cdx / cdist) * cforce * 0.18 * dt;
      p.vy += (p.oy - p.y) * 0.0011 * dt + pushY * dt + (cdy / cdist) * cforce * 0.18 * dt;
      p.vx *= Math.pow(0.93, dt); p.vy *= Math.pow(0.93, dt);
      p.x += p.vx * dt; p.y += p.vy * dt;

      var cn = ptr.active ? Math.max(0, 1 - cdist / 200) : 0;
      var g = Math.max(glow, cn * 0.6);
      var a = 0.18 + Math.sin(ptime * 0.6 + p.phase) * 0.05 + g * 0.24;
      var r = p.size + g * 1.5;
      var energ = g > 0.14;
      ctx.beginPath();
      ctx.fillStyle = energ ? 'rgba(255,48,72,' + Math.min(a, 0.55) + ')' : 'rgba(255,255,255,' + Math.min(a, 0.22) + ')';
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      if (g > 0.3) {
        ctx.beginPath(); ctx.fillStyle = 'rgba(237,16,44,' + (g * 0.05) + ')';
        ctx.arc(p.x, p.y, r * 5.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Connecting network + cursor energy core (cursor style from main site).
    if (ptr.active) {
      var fieldR = 200;
      ctx.lineWidth = 1;
      for (var a1 = 0; a1 < pts.length; a1++) {
        var pa = pts[a1];
        var da = Math.hypot(pa.x - ptr.x, pa.y - ptr.y);
        if (da > fieldR) continue;
        for (var b1 = a1 + 1; b1 < pts.length; b1++) {
          var pb = pts[b1];
          var db = Math.hypot(pb.x - ptr.x, pb.y - ptr.y);
          if (db > fieldR) continue;
          var dd2 = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          if (dd2 < 88) {
            var fld = Math.max(0, 1 - Math.max(da, db) / fieldR);
            ctx.strokeStyle = 'rgba(255,42,66,' + ((1 - dd2 / 88) * fld * 0.22) + ')';
            ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
          }
        }
      }
      var pulse = (Math.sin(ptime * 2.2) + 1) * 0.5;
      var halo = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 200);
      halo.addColorStop(0, 'rgba(237,16,44,0.10)');
      halo.addColorStop(0.34, 'rgba(237,16,44,0.04)');
      halo.addColorStop(1, 'rgba(237,16,44,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 200, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,48,72,' + (0.34 + pulse * 0.2) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 16 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,48,72,0.14)';
      ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 28 + pulse * 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,80,96,0.85)';
      ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  function pMove(e){
    if (e.pointerType === 'touch') return;
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.active = true;
    ptr.speed = Math.hypot(ptr.x - (ptr.px || ptr.x), ptr.y - (ptr.py || ptr.y));
    ptr.px = ptr.x; ptr.py = ptr.y;
    if (ptr.speed > 2) {
      pwaves.push({ x: ptr.x, y: ptr.y, born: performance.now(), r: 10 });
      if (pwaves.length > 6) pwaves.splice(0, pwaves.length - 6);
    }
  }
  function pLeave(){ ptr.active = false; ptr.x = -2000; ptr.y = -2000; }
  pResize();
  window.addEventListener('resize', pResize, { passive: true });
  window.addEventListener('pointermove', pMove, { passive: true });
  window.addEventListener('blur', pLeave);
  window.addEventListener('pointerleave', pLeave);

  function getStatus(p){
    if (p >= 100) return 'SYSTEM READY';
    if (p < 25) return 'INITIALISING CORE SYSTEMS';
    if (p < 55) return 'LOADING DIGITAL ENVIRONMENT';
    if (p < 82) return 'SYNCHRONISING INTERFACE';
    return 'FINALISING EXPERIENCE';
  }
  function tick(now){
    if (done) return;
    pDraw(now);
    var v = Math.min(100, Math.round(((now - start) / duration) * 100));
    if (bar) bar.style.width = v + '%';
    if (track) track.setAttribute('aria-valuenow', String(v));
    if (out) out.textContent = v + '%';
    if (statusEl) statusEl.textContent = getStatus(v);
    if (v >= 100){
      done = true;
      root.classList.add('is-leaving');
      exitTimer = window.setTimeout(function(){
        root.style.display = 'none';
      }, reduced ? 80 : 700);
      return;
    }
    raf = window.requestAnimationFrame(tick);
  }
  raf = window.requestAnimationFrame(tick);
})();`;
