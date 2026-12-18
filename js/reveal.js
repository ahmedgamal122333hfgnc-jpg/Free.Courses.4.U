/* The Explore courses button is handled by js/hero.js, which brings the four
   cards up into view without moving the page. This file only keeps the legacy
   .reveal-tracks class on the home page so any CSS that keys off it still
   matches; it must not scroll or move focus. */
(function () {
  var btn = document.getElementById('revealTracks');
  var page = document.getElementById('page-home');
  if (!btn || !page) return;
  btn.addEventListener('click', function () {
    page.classList.toggle('reveal-tracks');
  });
})();
