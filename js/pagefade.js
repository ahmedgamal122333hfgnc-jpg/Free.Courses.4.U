/* Page changes on this site are in-page section switches (app.js showPage), so
   every navigation here is same-document. The transition is deliberately NOT
   conditional on the View Transitions API: a short fade runs on every switch, in
   every browser, and a page change is never a hard cut.
   - 200ms fade-and-rise on the content column, on nav links, track cards and the
     logo alike, because they all end up calling showPage.
   - off entirely under prefers-reduced-motion.
   Moving between index.html and learn.html is a real page load; that cross-
   document case is opted into in css/transitions.css where a browser supports it. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function fadeIn() {
    if (reduce.matches) return;
    /* the fade goes on the content column, not on .page: showPage rewrites the
       page element's classes as it switches, which would wipe ours */
    var host = document.querySelector('.main-content') || document.querySelector('.page.active');
    if (!host) return;
    host.classList.remove('vt-fade');
    void host.offsetWidth;              /* restart the animation */
    host.classList.add('vt-fade');
    var done = function () { host.classList.remove('vt-fade'); host.removeEventListener('animationend', done); };
    host.addEventListener('animationend', done);
    setTimeout(done, 260);              /* in case animationend is missed */
  }

  function wrap() {
    if (typeof window.showPage !== 'function' || window.showPage.__vtWrapped) return;
    var original = window.showPage;
    function wrapped(page, keep) {
      try {
        original(page, keep);
      } finally {
        /* the fade must run even if showPage throws part-way: a page change
           should never be silent because of an unrelated error in the site */
        fadeIn();
      }
    }
    wrapped.__vtWrapped = true;
    window.showPage = wrapped;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wrap);
  else wrap();
  window.addEventListener('load', wrap);
})();
