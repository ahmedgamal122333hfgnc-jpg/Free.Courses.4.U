/* Home hero: the Explore courses button opens the four tracks as a layer over
   the page instead of scrolling down to them.
   The tracks are in the page from the start and only hidden while html.fx-js is
   set, so if this file ever fails to load the panel simply stays visible instead
   of vanishing. The photograph behind the page is shown only while the home page
   is the active one; that is watched here because the page switch lives in app.js. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("revealTracks");
  var panel = document.getElementById("homeTracksPanel");
  if (!btn || !panel) { root.classList.remove("fx-js"); return; }

  var closeBtn = document.getElementById("closeTracks");
  var lastFocus = null;

  function isOpen() { return panel.classList.contains("is-open"); }

  function open() {
    if (isOpen()) return;
    lastFocus = document.activeElement;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    root.classList.add("fx-lock");
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    if (!isOpen()) return;
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    root.classList.remove("fx-lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  btn.addEventListener("click", function () { isOpen() ? close() : open(); });
  if (closeBtn) closeBtn.addEventListener("click", close);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.key === "Esc") close();
  });

  /* a tap on the dimmed field closes; a tap inside the panel does not */
  panel.addEventListener("click", function (e) {
    if (e.target === panel) close();
  });

  /* the backdrop belongs to the home page only */
  var home = document.getElementById("page-home");
  var backdrop = document.getElementById("fxBackdrop");
  if (home && backdrop) {
    var sync = function () {
      document.body.classList.toggle("fx-home", home.classList.contains("active"));
    };
    sync();
    if (window.MutationObserver) {
      new MutationObserver(sync).observe(home, { attributes: true, attributeFilter: ["class"] });
    }
  }
})();
