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

  /* Pressing the button brings the four cards up and then carries the page
     down to them, so they are not left half below the fold. The glide is
     skipped for anyone who asked their device for reduced motion. */
  function reduceMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  function glide(node) {
    if (!node) return;
    window.setTimeout(function () {
      try { node.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" }); }
      catch (e) { node.scrollIntoView(); }
    }, reduceMotion() ? 0 : 240);
  }

  btn.addEventListener("click", function () {
    var open = !isOpen();
    set(open);
    if (open) glide(panel);
  });

  /* The theme switch animates with a view transition, which photographs the
     whole page and clips a circle over it. On the one-screen home the page is
     a full-bleed photograph under four glass cards, so that snapshot is the
     most expensive thing the toggle can do. On this page the class swap is
     enough: the photograph changes with it. Every other page keeps the
     animated switch. */
  try {
    var nativeVT = document.startViewTransition && document.startViewTransition.bind(document);
    if (nativeVT) {
      Object.defineProperty(document, "startViewTransition", {
        configurable: true,
        get: function () {
          var page = document.getElementById("page-home");
          return (page && page.classList.contains("active")) ? undefined : nativeVT;
        }
      });
    }
  } catch (e) {}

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
