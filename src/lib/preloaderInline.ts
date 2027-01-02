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
  function getStatus(p){
    if (p >= 100) return 'SYSTEM READY';
    if (p < 25) return 'INITIALISING CORE SYSTEMS';
    if (p < 55) return 'LOADING DIGITAL ENVIRONMENT';
    if (p < 82) return 'SYNCHRONISING INTERFACE';
    return 'FINALISING EXPERIENCE';
  }
  function tick(now){
    if (done) return;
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
