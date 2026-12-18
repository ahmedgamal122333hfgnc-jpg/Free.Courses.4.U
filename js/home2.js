/* Home hero depth: pointer tilt, scroll parallax, and the two glass pills.
   Everything here is transform/opacity only, capped small, and switched off for
   reduced motion or a coarse pointer (a phone keeps the still hero). */
(function () {
  var art = document.querySelector('.hx-art');
  if (!art) return;
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(pointer: fine)');
  var px = 0, py = 0, targetX = 0, targetY = 0, frame = 0, scrollY = 0;

  function write() {
    frame = 0;
    px += (targetX - px) * 0.08;
    py += (targetY - py) * 0.08;
    art.style.setProperty('--hx-px', px.toFixed(3));
    art.style.setProperty('--hx-py', py.toFixed(3));
    if (Math.abs(targetX - px) > 0.002 || Math.abs(targetY - py) > 0.002) schedule();
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(write); }

  function onPointer(e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    schedule();
  }
  function onScroll() {
    if (document.hidden) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(y - scrollY) < 2) return;
    scrollY = y;
    art.style.setProperty('--hx-sy', Math.min(y, 600).toFixed(1));
  }
  function start() {
    if (reduce.matches) { stop(); return; }
    if (fine.matches) window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  function stop() {
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('scroll', onScroll);
    art.style.setProperty('--hx-px', '0');
    art.style.setProperty('--hx-py', '0');
    art.style.setProperty('--hx-sy', '0');
  }
  start();
  if (reduce.addEventListener) reduce.addEventListener('change', start);
  if (fine.addEventListener) fine.addEventListener('change', start);

  /* the two pills speak the site's current language */
  var copy = {
    en: { one: 'Certificate checked', oneSmall: 'Free, or the terms stated', two: 'Links straight to the provider', twoSmall: 'No paywall in between' },
    ar: { one: 'الشهادة متحقق منها', oneSmall: 'مجانية أو بشروط مكتوبة', two: 'الرابط مباشر للمصدر', twoSmall: 'بدون أي وسيط' }
  };
  function paint() {
    var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    var a = document.querySelector('.hx-pill .p1-text');
    var b = document.querySelector('.hx-pill .p2-text');
    if (a) a.innerHTML = copy[lang].one + '<small>' + copy[lang].oneSmall + '</small>';
    if (b) b.innerHTML = copy[lang].two + '<small>' + copy[lang].twoSmall + '</small>';
  }
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  paint();

  /* on desktop the language and theme buttons ride in the top bar, not a second row */
  var sidebar = document.querySelector('.sidebar');
  var actions = document.querySelector('.topbar .top-actions');
  var topbar = document.querySelector('.topbar');
  var wide = window.matchMedia('(min-width: 901px)');
  function placeActions() {
    if (!sidebar || !actions || !topbar) return;
    var target = wide.matches ? sidebar : topbar;
    if (actions.parentNode !== target) target.appendChild(actions);
  }
  placeActions();
  if (wide.addEventListener) wide.addEventListener('change', placeActions);
})();

/* ---- hero loop video: dark theme only, motion only ---- */
(function(){
  var art = document.querySelector('.hx-art');
  if (!art) return;
  var v = art.querySelector('video.hx-video');
  var still = art.querySelector('picture.hx-still');
  if (!v || !still) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var small = window.matchMedia('(max-width: 700px)');
  var conn = navigator.connection || {};
  var started = false;

  function showStill(){
    try { v.pause(); } catch (e) {}
    v.classList.remove('on');
    if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); }
    still.classList.remove('off');
    started = false;
  }
  function showVideo(){
    if (document.body.classList.contains('light')) { showStill(); return; }
    var base = small.matches ? 'assets/images/hero-loop-sm' : 'assets/images/hero-loop';
    var url = base + (v.canPlayType('video/webm; codecs="vp9"') ? '.webm' : '.mp4');
    if (v.getAttribute('src') !== url) { v.setAttribute('src', url); }
    v.classList.add('on');
    still.classList.add('off');
    started = true;
    var p = v.play();
    if (p && p.catch) p.catch(function(){ showStill(); });
  }
  function sync(){
    if (reduce.matches || conn.saveData) { showStill(); return; }
    if (!started || !v.classList.contains('on')) { showVideo(); return; }
    var want = (small.matches ? 'hero-loop-sm' : 'hero-loop');
    if (v.currentSrc.indexOf(want) === -1) { showVideo(); }
  }
  sync();
  if (reduce.addEventListener) { reduce.addEventListener('change', sync); small.addEventListener('change', sync); }
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

/* hero CTA -> reveal the track cards in place */
(function(){
  var btn = document.getElementById('revealTracks');
  var page = document.getElementById('page-home');
  var grid = document.getElementById('homeTracks');
  if (!btn || !page || !grid) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  btn.addEventListener('click', function(){
    page.classList.add('reveal-tracks');
    btn.setAttribute('aria-expanded', 'true');
    var target = grid.offsetParent ? grid : (document.querySelector('.mobile-tracks') || grid);
    var first = target.querySelector('.track-card, .mt-card');
    if (first) { first.focus({ preventScroll: true }); }
    var top = target.getBoundingClientRect().top + window.pageYOffset - 92;
    window.scrollTo({ top: top, behavior: reduce.matches ? 'auto' : 'smooth' });
  });
})();
