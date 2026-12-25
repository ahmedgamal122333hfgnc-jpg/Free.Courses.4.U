/* Ardisce — the founder page's own script (24 Dec 2026).

   Two controls, the same two the rest of the site carries: the language button
   and the day/night button. Both read and write the keys the other pages
   already use (fc-lang, fc-theme), so a visitor who reads the site in Arabic
   finds this page in Arabic too, and the choice made here carries back.

   The words on the page are written in both languages in the HTML itself; this
   file only moves the document between them, plus the tab title and the two
   button labels, which cannot be written twice in the same element. */
(function () {
  var html = document.documentElement;
  var body = document.body;
  var langBtn = document.getElementById("langBtn");
  var themeBtn = document.getElementById("themeBtn");
  var meta = document.querySelector('meta[name="theme-color"]');

  var COPY = {
    en: {
      title: "Ahmed Gamal El-Kassar — Founder of Ardisce · أحمد جمال القصار",
      langBtn: "ع",
      langTitle: "التبديل إلى العربية",
      theme: "Toggle theme"
    },
    ar: {
      title: "أحمد جمال القصار — مؤسس آرديس | Ahmed Gamal El-Kassar",
      langBtn: "EN",
      langTitle: "Switch to English",
      theme: "تبديل الوضع"
    }
  };

  var lang = "en";

  /* the language the reader picked on the site, or the one asked for in the
     address (?lang=ar), which is how the previews are taken */
  try {
    var stored = localStorage.getItem("fc-lang");
    if (stored === "ar" || stored === "en") lang = stored;
  } catch (e) { /* private mode: English */ }
  try {
    var asked = new URLSearchParams(location.search).get("lang");
    if (asked === "ar" || asked === "en") lang = asked;
  } catch (e) { }

  function applyChrome() {
    var c = COPY[lang];
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    body.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = c.title;
    langBtn.textContent = c.langBtn;
    langBtn.setAttribute("aria-label", c.langTitle);
    langBtn.setAttribute("title", c.langTitle);
    themeBtn.setAttribute("aria-label", c.theme);
    themeBtn.setAttribute("title", c.theme);
  }

  function applyTheme(light) {
    body.classList.toggle("light", light);
    themeBtn.setAttribute("aria-pressed", String(light));
    if (meta) meta.content = light ? "#eeeae5" : "#0B0B0B";
  }

  var light = false;
  try { light = localStorage.getItem("fc-theme") === "light"; } catch (e) { }
  applyTheme(light);
  applyChrome();

  langBtn.addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("fc-lang", lang); } catch (e) { }
    applyChrome();
  });

  themeBtn.addEventListener("click", function () {
    light = !body.classList.contains("light");
    applyTheme(light);
    try { localStorage.setItem("fc-theme", light ? "light" : "dark"); } catch (e) { }
  });
})();
