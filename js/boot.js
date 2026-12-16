/* FREE COURSES 4 U - first paint.
   This runs before the page is drawn. If this visit already came in through the
   welcome screen, the screen is hidden now instead of after app.js loads, so
   coming back from a lesson page never flashes it. app.js then puts him back on
   the page and scroll he left. */
(function () {
  try {
    if (sessionStorage.getItem("fc-entered") === "1") {
      document.documentElement.className += " fc-entered";
    }
  } catch (e) { /* private mode: the welcome screen simply shows again */ }
})();
