/* Desktop only: one scroll gesture moves to the next tab, and scrolling back
   up returns to the one before it. The page always scrolls normally first, so
   a tab whose content is taller than the window keeps its own scrolling and
   only hands over once it has nothing left to show. A gesture is deliberate:
   it has to travel a little, and after a tab change the next one waits. */
(function () {
  var MIN_WIDTH = 901;   /* the same line the top bar appears at */
  var COOLDOWN = 900;    /* ms of quiet after a tab change, so a trackpad flick moves one tab, not three */
  var TRAVEL = 24;       /* px a gesture must cover before it counts */
  var lastJump = 0;
  var pinUntil = 0;      /* a new tab starts at its top, whatever the wheel still has in flight */
  var travel = 0;
  var travelDir = 0;
  var travelAt = 0;

  function wide() {
    return window.matchMedia("(min-width: " + MIN_WIDTH + "px)").matches;
  }

  function tabs() {
    return Array.prototype.slice
      .call(document.querySelectorAll(".side-nav .nav-link[data-page]"))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function currentTab(list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].classList.contains("active")) return i;
    }
    return -1;
  }

  /* the window itself still has somewhere to go in this direction */
  function pageCanScroll(dir) {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 2) return false;
    return dir > 0 ? window.scrollY < max - 2 : window.scrollY > 2;
  }

  /* a box inside the page (a code block, a list) keeps its own scrolling */
  function innerScrollerCanScroll(el, dir) {
    while (el && el !== document.body && el !== document.documentElement) {
      var style = window.getComputedStyle(el);
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 2) {
        var max = el.scrollHeight - el.clientHeight;
        if (dir > 0 ? el.scrollTop < max - 2 : el.scrollTop > 2) return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function overlayOpen() {
    if (document.body.classList.contains("account-open")) return true;
    return !!document.querySelector(
      ".account-card.open, .account-card.active, #accountCard.open, #accountCard.active"
    );
  }

  function go(index, list) {
    var link = list[index];
    if (!link) return;
    var page = link.getAttribute("data-page");
    if (typeof window.showPage === "function") window.showPage(page);
    else link.click();
    window.scrollTo(0, 0);
  }

  function onWheel(e) {
    if (!wide() || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    var dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
    if (!dir) return;
    if (overlayOpen()) return;
    if (innerScrollerCanScroll(e.target, dir)) return;
    if (pageCanScroll(dir)) return;   /* the page has room: let it scroll */

    var now = Date.now();
    /* the rest of a trackpad flick belongs to the tab we just left: swallow it
       so the new tab does not arrive already scrolled */
    if (now - lastJump < COOLDOWN) {
      travel = 0;
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (now - travelAt > 320 || travelDir !== dir) { travel = 0; travelDir = dir; }
    travelAt = now;
    travel += Math.abs(e.deltaY);
    if (travel < TRAVEL) return;
    travel = 0;

    var list = tabs();
    var i = currentTab(list);
    if (i < 0) return;
    var next = i + dir;
    if (next < 0 || next >= list.length) return;
    lastJump = now;
    if (e.cancelable) e.preventDefault();
    pinUntil = now + 500;
    go(next, list);
  }

  function pinTop() {
    if (Date.now() < pinUntil && window.scrollY > 0) window.scrollTo(0, 0);
  }

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", pinTop, { passive: true });
})();
