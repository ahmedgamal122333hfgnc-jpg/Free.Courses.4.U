/* The phone's welcome screen and its home page.
   On a phone the cream welcome panel is gone: the hero itself is the welcome,
   with only the language and the theme control on it. Pressing Explore courses
   brings the home page, the old Free Courses 4 U layout with his seal where the
   4U circle used to be, and that page carries the bar, so the side menu is one
   tap away from there. The desktop keeps the panel and the fold exactly as they
   were. */
(function () {
  var phone = window.matchMedia("(max-width: 900px)");
  var shell = document.getElementById("siteContent");
  var welcome = document.getElementById("welcomeScreen");
  var hero = document.getElementById("page-home");
  var main = document.getElementById("page-main");
  var explore = document.getElementById("revealTracks");

  function isPhone() { return phone.matches; }

  /* The hero button carries two labels, one for each layout, and only one of
     them may ever show. The stylesheet picks one by width; this sets it in the
     markup too, so a browser holding an older stylesheet still shows a single
     label instead of both. */
  function syncCtaLabels() {
    if (!explore) return;
    var phoneLabel = explore.querySelector(".fx-cta-phone");
    var deskLabel = explore.querySelector(".fx-cta-desk");
    if (!phoneLabel || !deskLabel) return;
    var onPhone = isPhone();
    phoneLabel.hidden = !onPhone;
    phoneLabel.style.display = onPhone ? "inline" : "none";
    deskLabel.style.display = onPhone ? "none" : "inline";
  }

  function syncBar() {
    var onWelcome = !!(hero && hero.classList.contains("active"));
    document.body.classList.toggle("phone-home", !onWelcome);
    document.body.classList.toggle("main-home", !!(main && main.classList.contains("active")));
  }

  function boot() {
    if (!isPhone()) {
      document.body.classList.remove("phone-ready");
      return;
    }
    /* the welcome panel never appears on a phone, so the site is never locked */
    if (welcome) {
      welcome.hidden = true;
      welcome.setAttribute("aria-hidden", "true");
    }
    if (shell) shell.removeAttribute("inert");
    document.body.classList.add("phone-ready");
    syncBar();
    syncCtaLabels();
  }

  /* After the switch the visitor is at the top of the phone home; carry them
     down to the four track cards instead of leaving them above the fold. The
     glide is skipped for anyone who asked their device for reduced motion. */
  function reduceMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }

  function glideToTracks() {
    var target = document.querySelector("#page-main .ring-stage") || document.querySelector("#page-main .ring-track");
    if (!target) return;
    window.setTimeout(function () {
      try { target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" }); }
      catch (e) { target.scrollIntoView(); }
    }, reduceMotion() ? 0 : 260);
  }

  /* the button opens the home page on a phone; on the desktop it still brings
     the four tracks up, which is hero.js's job, so the phone handles it first
     and stops there */
  if (explore) {
    explore.addEventListener("click", function (e) {
      if (!isPhone()) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.showPage === "function") window.showPage("main");
      syncBar();
      glideToTracks();
    }, true);
  }

  syncCtaLabels();
  if (phone.addEventListener) phone.addEventListener("change", syncCtaLabels);
  else if (phone.addListener) phone.addListener(syncCtaLabels);

  /* every page change decides again whether the bar belongs on the screen */
  if (typeof window.showPage === "function" && !window.showPage.__phoneWrapped) {
    var original = window.showPage;
    window.showPage = function () {
      var out = original.apply(this, arguments);
      syncBar();
      return out;
    };
    window.showPage.__phoneWrapped = true;
  }

  boot();
  if (phone.addEventListener) phone.addEventListener("change", boot);
  else if (phone.addListener) phone.addListener(boot);
  if (window.MutationObserver) {
    [hero, main].forEach(function (el) {
      if (!el) return;
      new MutationObserver(syncBar).observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }
})();
