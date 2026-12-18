/* Track ring / phone track grid live in css/tracks.css.
   This file adds the single heart pulse when a save is confirmed. */
(function () {
  "use strict";
  function reducedMotion() {
    try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-save-course]");
    if (!button || button.classList.contains("saved")) return;
    var settled = false;
    var observer = new MutationObserver(function () {
      if (settled || !button.classList.contains("saved")) return;
      settled = true;
      observer.disconnect();
      clearTimeout(guard);
      if (reducedMotion()) return;
      button.classList.remove("fc-heart-pop");
      void button.offsetWidth;
      button.classList.add("fc-heart-pop");
      setTimeout(function () { button.classList.remove("fc-heart-pop"); }, 620);
    });
    observer.observe(button, { attributes: true, attributeFilter: ["class"] });
    var guard = setTimeout(function () { settled = true; observer.disconnect(); }, 6000);
  }, true);
})();
