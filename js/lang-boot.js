/* Ardisce — start-up guard for the language section (22 Dec 2026).

   The language section adds three tracks (german, italian, french) that the
   older part of js/app.js does not know about. app.js opens the page the reader
   was last on from sessionStorage as soon as it runs, and for one of those three
   it would look for a page element that does not exist and stop early, before
   the language code at the end of app.js has installed itself.

   So: if the stored page is a language, park it on "home" for that one start-up
   call, then open the language again once the site is up. Loaded before app.js
   on purpose. */
(function () {
  /* A link that names a page - https://ardisce.me/#about, from another app or a
     message - has to win over the page stored from last time, or this guard
     would put the reader back on a language track instead. So it steps aside
     for any hash and lets js/app.js open the page the link names. */
  if (location.hash && location.hash.length > 1) return;
  var LANGS = ["languages", "english", "german", "italian", "french"];
  var last = null;
  try { last = sessionStorage.getItem("fc-page"); } catch (e) {}
  if (!last || LANGS.indexOf(last) === -1) return;
  try { sessionStorage.setItem("fc-page", "home"); } catch (e) {}
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      try { if (typeof showPage === "function") showPage(last); } catch (e) {}
    }, 0);
  });
})();
