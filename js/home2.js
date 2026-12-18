/* Desktop navigation: the language and theme buttons ride in the top bar,
   at the right end, beside the Sign in pill. On a phone they stay in the
   small header, because there the bar is a drawer.
   (The old hero depth, hero video and hero reveal lived here too; the new
   hero is a photograph with live type, so they are gone.) */
(function () {
  var sidebar = document.querySelector('.sidebar');
  var actions = document.querySelector('.topbar .top-actions');
  var topbar = document.querySelector('.topbar');
  var wide = window.matchMedia('(min-width: 901px)');

  function placeActions() {
    if (!sidebar || !actions || !topbar) return;
    var target = wide.matches ? sidebar : topbar;
    if (actions.parentNode !== target) target.appendChild(actions);
  }

  placeActions();
  if (wide.addEventListener) wide.addEventListener('change', placeActions);
})();
