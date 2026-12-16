/* FREE COURSES 4 U - first paint.
   Two jobs, both before the page is drawn.
   1. If this visit already came in through the welcome screen, hide it now, so
      coming back from a lesson page never flashes it. app.js then puts him back
      on the page and scroll he left.
   2. Ask for a fresh copy of the site every time the app opens, and reload once
      when a new version takes over, so he never sees yesterday's pages. */
(function () {
  try {
    if (sessionStorage.getItem("fc-entered") === "1") {
      document.documentElement.className += " fc-entered";
    }
  } catch (e) { /* private mode: the welcome screen simply shows again */ }

  if (!("serviceWorker" in navigator) || window.__fcUpdateWired) return;
  window.__fcUpdateWired = true;
  var hadController = !!navigator.serviceWorker.controller;
  var reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!hadController || reloading) return;
    reloading = true;
    location.reload();
  });
  function check(registration) {
    try { registration.update().catch(function () { }); } catch (e) { }
  }
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(check).catch(function () { });
  var lastCheck = Date.now();
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastCheck < 60000) return;
    lastCheck = Date.now();
    navigator.serviceWorker.getRegistration().then(function (registration) {
      if (registration) check(registration);
    }).catch(function () { });
  });
})();
