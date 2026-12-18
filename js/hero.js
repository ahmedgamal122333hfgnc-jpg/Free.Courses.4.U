/* Home hero: the Explore courses button opens the four tracks.
   The tracks are in the page from the start and only hidden while
   html.fx-js is set, so if this file ever fails to load the panel simply
   stays visible instead of vanishing. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("revealTracks");
  var panel = document.getElementById("homeTracksPanel");
  if (!btn || !panel) { root.classList.remove("fx-js"); return; }

  function open(next) {
    panel.classList.toggle("is-open", next);
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    if (!next) return;
    var top = panel.getBoundingClientRect().top + (window.pageYOffset || 0) - 88;
    try { window.scrollTo({ top: top, behavior: "smooth" }); }
    catch (e) { window.scrollTo(0, top); }
  }

  btn.addEventListener("click", function () {
    open(!panel.classList.contains("is-open"));
  });
})();
