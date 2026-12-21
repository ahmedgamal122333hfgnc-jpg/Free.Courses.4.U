/* Desktop navigation: the language and theme buttons ride in the top bar,
   at the right end, beside the Sign in pill. On a phone they stay in the
   small header, because there the bar is a drawer.
   (The old hero depth, hero video and hero reveal lived here too; the new
   hero is a photograph with live type, so they are gone.) */
(function () {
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

/* The section names, 21 Dec 2026.
   On one line the names do not all fit, so the row is a strip that scrolls
   inside itself (css/nav-strip.css). Three small jobs here, nothing else:
   - mark the edges that hide something, so only those edges fade;
   - keep the active name in view, on load and when the section changes;
   - bring a name into view when it takes keyboard focus;
   - let a mouse drag the row, the way a finger drags it on a phone.
   Everything is measured from the real geometry, so it behaves the same in
   Arabic (a mirrored row that begins at the right edge) and in English. */
(function () {
  var nav = document.querySelector('.sidebar .side-nav');
  if (!nav) return;
  var wide = window.matchMedia('(min-width: 901px)');
  var EDGE = 8;   /* breathing room kept beside a name we scroll to */

  /* scroll position as a distance from the inline start (0 = first name),
     whatever the browser reports for scrollLeft in a right-to-left row */
  function maxScroll() { return Math.max(0, nav.scrollWidth - nav.clientWidth); }
  function rtl() { return getComputedStyle(nav).direction === 'rtl'; }
  function position() {
    var max = maxScroll();
    if (!max) return 0;
    var s = nav.scrollLeft;
    if (!rtl()) return s;
    return s <= 0 ? -s : max - s;
  }
  function physical(p) {
    var max = maxScroll();
    if (!rtl()) return p;
    return nav.scrollLeft <= 0 ? -p : max - p;
  }
  function moveTo(p, smooth) {
    p = Math.max(0, Math.min(maxScroll(), p));
    if (smooth && nav.scrollTo) nav.scrollTo({ left: physical(p), behavior: 'smooth' });
    else nav.scrollLeft = physical(p);
  }

  function paint() {
    if (!wide.matches) {
      nav.classList.remove('is-cut-left', 'is-cut-right', 'is-cut-both', 'is-fit');
      return;
    }
    var kids = nav.children;
    if (!kids.length) return;
    var box = nav.getBoundingClientRect();
    var first = kids[0].getBoundingClientRect();
    var last = kids[kids.length - 1].getBoundingClientRect();
    var cutLeft = Math.min(first.left, last.left) < box.left - 1;
    var cutRight = Math.max(first.right, last.right) > box.right + 1;
    nav.classList.toggle('is-fit', !cutLeft && !cutRight);
    nav.classList.toggle('is-cut-left', cutLeft && !cutRight);
    nav.classList.toggle('is-cut-right', cutRight && !cutLeft);
    nav.classList.toggle('is-cut-both', cutLeft && cutRight);
  }

  function reveal(link, smooth) {
    if (!link || !wide.matches || !maxScroll()) return;
    var box = nav.getBoundingClientRect();
    var r = link.getBoundingClientRect();
    var cutLeft = box.left + EDGE - r.left;        /* > 0: hidden past the left edge */
    var cutRight = r.right - (box.right - EDGE);   /* > 0: hidden past the right edge */
    /* the row begins at the left edge in English and at the right edge in
       Arabic, so the same physical cut needs the opposite step in the two
       directions: a name hidden past the right edge is hidden at the END in
       English but at the START in Arabic. */
    var delta = rtl()
      ? (cutLeft > 0 ? cutLeft : (cutRight > 0 ? -cutRight : 0))
      : (cutLeft > 0 ? -cutLeft : (cutRight > 0 ? cutRight : 0));
    if (!delta) return;
    moveTo(position() + delta, smooth);
  }
  function revealActive(smooth) { reveal(nav.querySelector('.nav-link.active'), smooth); }

  /* the edges */
  nav.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', paint);
  if (window.ResizeObserver) new ResizeObserver(paint).observe(nav);

  /* labels change with the language, and the widths change with them */
  if (window.MutationObserver) {
    new MutationObserver(paint).observe(nav, { childList: true, subtree: true, characterData: true });
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var target = records[i].target;
        if (target !== nav && records[i].attributeName === 'class' && target.classList.contains('nav-link')) {
          revealActive(true);
          break;
        }
      }
    }).observe(nav, { attributes: true, attributeFilter: ['class'], subtree: true });
    new MutationObserver(function () {
      paint();
      revealActive(false);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }

  /* keyboard: the name that takes focus comes into view */
  nav.addEventListener('focusin', function (event) {
    var link = event.target.closest && event.target.closest('.nav-link');
    if (link) reveal(link, true);
  });

  /* mouse drag, for a desktop with no sideways wheel */
  var drag = null;
  nav.addEventListener('pointerdown', function (event) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !wide.matches) return;
    drag = { x: event.clientX, start: position(), moved: false, id: event.pointerId };
  });
  window.addEventListener('pointermove', function (event) {
    if (!drag) return;
    var dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 5) return;
      drag.moved = true;
      nav.classList.add('is-dragging');
      try { nav.setPointerCapture(drag.id); } catch (error) { /* no capture: the row still drags */ }
    }
    /* the content follows the pointer: a step forward always moves the row
       leftwards, in Arabic and in English alike */
    moveTo(drag.start - dx, false);
  });
  function endDrag() {
    if (!drag) return;
    var moved = drag.moved;
    drag = null;
    nav.classList.remove('is-dragging');
    if (moved) {
      /* a drag is not a click on the name it started on */
      nav.addEventListener('click', function stop(event) {
        event.preventDefault();
        event.stopPropagation();
        nav.removeEventListener('click', stop, true);
      }, true);
    }
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* first paint, and again once the fonts are in (they change every width) */
  paint();
  revealActive(false);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { paint(); revealActive(false); });
})();
