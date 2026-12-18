/* A light that crosses his monogram.
   The band is clipped to the drawing in CSS; this only says where the light
   sits while a pointer or a finger is moving. Passive listeners throughout, so
   scrolling and taps are untouched, and nothing runs when the visitor has asked
   for reduced motion. */
(function () {
  var mark = document.querySelector('.fx-mark-shine');
  if (!mark) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce && reduce.matches) return;
  var body = document.body;
  var frame = 0;
  var target = null;

  function write() {
    frame = 0;
    if (target === null) return;
    mark.style.setProperty('--shine', target.toFixed(3));
  }

  function track(event) {
    var point = (event.touches && event.touches[0]) || event;
    if (point.clientX === undefined || point.clientX === null) return;
    var box = mark.getBoundingClientRect();
    if (!box.width) return;
    var ratio = (point.clientX - box.left) / box.width;
    target = ratio < -0.15 ? -0.15 : ratio > 1.15 ? 1.15 : ratio;
    if (body.className.indexOf('mark-live') === -1) body.classList.add('mark-live');
    if (!frame) frame = window.requestAnimationFrame(write);
  }

  function release() {
    if (body.className.indexOf('mark-live') !== -1) body.classList.remove('mark-live');
  }

  window.addEventListener('pointermove', track, { passive: true });
  window.addEventListener('pointerdown', track, { passive: true });
  window.addEventListener('touchmove', track, { passive: true });
  window.addEventListener('touchstart', track, { passive: true });
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('touchend', release, { passive: true });
  window.addEventListener('scroll', release, { passive: true });
})();
