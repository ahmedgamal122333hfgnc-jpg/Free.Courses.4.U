/* ============================================================
   FREE COURSES 4 U — offline shell
   1. Registers the service worker that keeps the site's files.
   2. Shows a "no connection" bar in the site's own look, in the
      language the visitor is using, with a retry button.

   It never blocks the page: if anything here fails, the site
   works exactly as before.
   ============================================================ */
(() => {
  "use strict";

  const COPY = {
    ar: { text: "لا يوجد اتصال بالإنترنت — بتشوف النسخة المحفوظة.", retry: "إعادة المحاولة" },
    en: { text: "No internet connection — showing the saved copy.", retry: "Retry" }
  };

  let bar = null;
  let textNode = null;
  let retryButton = null;

  const currentLanguage = () => {
    const lang = (document.documentElement.lang || "en").toLowerCase();
    return lang.indexOf("ar") === 0 ? "ar" : "en";
  };

  function paint() {
    if (!bar) return;
    const copy = COPY[currentLanguage()];
    textNode.textContent = copy.text;
    retryButton.textContent = copy.retry;
    bar.setAttribute("dir", currentLanguage() === "ar" ? "rtl" : "ltr");
  }

  function build() {
    if (bar || !document.body) return;
    bar = document.createElement("div");
    bar.id = "fcuOfflineBar";
    bar.className = "fcu-offline-bar";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-live", "polite");
    bar.hidden = true;
    bar.innerHTML =
      '<span class="fcu-offline-dot" aria-hidden="true"></span>' +
      '<span class="fcu-offline-text"></span>' +
      '<button type="button" class="fcu-offline-retry"></button>';
    textNode = bar.querySelector(".fcu-offline-text");
    retryButton = bar.querySelector(".fcu-offline-retry");
    retryButton.addEventListener("click", () => {
      if (navigator.onLine === false) return;
      bar.hidden = true;
      window.location.reload();
    });
    document.body.appendChild(bar);
    paint();
  }

  function show() {
    build();
    if (!bar) return;
    paint();
    bar.hidden = false;
    document.documentElement.classList.add("fcu-offline-on");
  }

  function hide() {
    if (bar) bar.hidden = true;
    document.documentElement.classList.remove("fcu-offline-on");
  }

  function check() {
    if (navigator.onLine === false) show();
    else hide();
  }

  window.addEventListener("online", check);
  window.addEventListener("offline", check);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check);
  else check();

  /* The language button rewrites <html lang>, so follow it. */
  try {
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  } catch (error) { /* older browsers: the bar just keeps its first language */ }

  /* Every time the app opens, ask the site for a fresh copy. If a new worker
     takes over, reload once so he never sees yesterday's version. */
  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });
    const checkForUpdate = (registration) => {
      try { registration.update().catch(() => {}); } catch (error) { }
    };
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then(checkForUpdate)
        .catch(() => {});
    });
    let lastCheck = 0;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastCheck < 60000) return;
      lastCheck = Date.now();
      navigator.serviceWorker.getRegistration()
        .then(registration => { if (registration) checkForUpdate(registration); })
        .catch(() => {});
    });
  }

  window.FCU_OFFLINE = { show, hide, check };
})();
