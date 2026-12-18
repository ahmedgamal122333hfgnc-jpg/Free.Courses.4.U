/* hero CTA -> reveal the track cards in place */
(function(){
  var btn = document.getElementById('revealTracks');
  var page = document.getElementById('page-home');
  var grid = document.getElementById('homeTracks');
  if (!btn || !page || !grid) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  btn.addEventListener('click', function(){
    page.classList.add('reveal-tracks');
    btn.setAttribute('aria-expanded', 'true');
    var target = grid.offsetParent ? grid : (document.querySelector('.mobile-tracks') || grid);
    var first = target.querySelector('.track-card, .mt-card');
    if (first) { first.focus({ preventScroll: true }); }
    var top = target.getBoundingClientRect().top + window.pageYOffset - 92;
    window.scrollTo({ top: top, behavior: reduce.matches ? 'auto' : 'smooth' });
  });
})();
