/* Home hero: the Explore courses button brings the four tracks up into view.
   The tracks live in the page, below the hero; before the button they wait a
   little lower and unseen (only while html.fx-js is set), and the button lets
   them rise together, a beat apart. Nothing scrolls and nothing is locked, and
   if this file never loads the cards simply stay visible.
   The photograph behind the page is shown only while the home page is the active
   one; that is watched here because the page switch lives in app.js. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("revealTracks");
  var panel = document.getElementById("homeTracksPanel");
  if (!btn || !panel) { root.classList.remove("fx-js"); return; }

  function isOpen() { return panel.classList.contains("is-open"); }

  function set(open) {
    panel.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  btn.addEventListener("click", function () { set(!isOpen()); });

  /* the home page is one screen: the footer line belongs to the other pages */
  var footer = document.querySelector(".footer");
  if (footer) footer.style.display = "none";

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
