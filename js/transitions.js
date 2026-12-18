/* Wraps the site's in-page navigation in the View Transitions API.
   app.js switches pages by toggling .page sections, so a transition here is a
   same-document one: the old page fades down, the new one rises in. Browsers
   without the API, and visitors with reduced motion on, keep the plain switch. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function wrap() {
    if (typeof window.showPage !== 'function' || window.showPage.__vtWrapped) return;
    var original = window.showPage;
    function wrapped(page, keep) {
      if (!document.startViewTransition || reduce.matches) return original(page, keep);
      var transition;
      try {
        transition = document.startViewTransition(function () { original(page, keep); });
      } catch (e) {
        return original(page, keep);
      }
      if (transition && transition.finished && transition.finished.catch) {
        transition.finished.catch(function () {});
      }
    }
    wrapped.__vtWrapped = true;
    window.showPage = wrapped;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wrap);
  else wrap();
  // app.js may attach its own listeners after us; wrapping again is harmless.
  window.addEventListener('load', wrap);
})();
