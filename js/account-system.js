(() => {
  "use strict";

  /* The arrow that closes a course link. It is drawn, not typed: the ↗
     character falls back to Apple's emoji font on iOS, which turned it into a
     blue emoji tile on the dashboard. */
  const TICK = '<svg class="tick tick-inline" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const ARROW = '<svg class="arw" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* The interests the site can actually serve. One entry per track the library
     really carries: 23 AI courses, 21 programming, 14 cybersecurity, 2 English.
     Data Science, Web Development and Business used to sit in this list with
     nothing behind them, so they are gone until the library carries them. */
  const TRACKS = [
    ["ai", "Artificial Intelligence", "الذكاء الاصطناعي"],
    ["cybersecurity", "Cybersecurity", "الأمن السيبراني"],
    ["programming", "Programming", "البرمجة"],
    ["english", "English", "الإنجليزية"]
  ];
  /* A track name in the reader's language: [key, English, Arabic]. */
  const trackName = entry => (entry ? (authLang() === "ar" ? entry[2] : entry[1]) : "");
  /* Every word the dashboard, the interests sheet and the toasts show, in both
     languages, so the Arabic screen cannot quietly fall back to English. */
  const UI_COPY = {
    en: {
      greeting: "Your learning journey.",
      ownerFlag: "Official owner of Ardisce",
      bio: "Track your courses, save opportunities for later, and discover learning paths shaped around your interests.",
      statCourses: "Courses", statSaved: "Saved", statCompleted: "Completed", statInterest: "Top interest",
      editProfile: "Edit profile", tabCourses: "Courses", tabSaved: "Saved",
      kickContinue: "CONTINUE LEARNING", myCourses: "My courses",
      kickPicked: "PICKED FOR YOU", recommended: "Recommended courses",
      kickSaved: "SAVED FOR LATER", savedCourses: "Saved courses",
      sheetSave: "Save", sheetEditProfile: "Edit profile", displayName: "Display name",
      namePlaceholder: "Your name", emailLabel: "Email", passwordLabel: "Password",
      interestsLabel: "Interests", signOut: "Sign out",
      crumb: "My Dashboard",
      loading: "Loading your dashboard…", learner: "Learner", unavailable: "Unavailable",
      retryAgain: "Try opening the dashboard again.",
      failedSaved: "Couldn't load your saved courses.",
      failedCourses: "Couldn't load your courses.",
      failedRecs: "Couldn't load your recommendations.",
      courseFallback: "Course", recommendedFallback: "Recommended",
      openCourse: "Open course", remove: "Remove", markCompleted: "Mark completed",
      completed: "Completed", inProgress: "In progress",
      emptySaved: "No saved courses yet. Press “Save” on any course card and it will show up here.",
      emptyCourses: "You haven't started a course yet. Browse the library and press “Add to My Courses”.",
      suggested: "Suggested from your interests", explore: "Explore", exploreFallback: "Explore",
      emptyRecs: "Choose your interests and explore the course library. Recommendations will improve as you interact with courses.",
      interestsKicker: "PERSONALIZE YOUR LEARNING",
      interestsTitle: "What are you interested in?",
      interestsText: "Choose a few topics. Your activity can also influence recommendations over time.",
      saveInterests: "Save interests",
      interestsFailed: "Couldn't load your interests. Try again.",
      interestsSaved: "Your interests have been updated.",
      added: "Course added to My Courses.",
      removedSaved: "Removed from your saved courses.",
      savedToFav: "Saved to your favorites.",
      removedFav: "Removed from your favorites.",
      alreadyAdded: "This course is already in My Courses.",
      completedToast: "Course marked as completed.",
      profileSaved: "Profile updated.",
      nameNeeded: "Please enter your name.",
      signedOut: "Signed out.",
      readFailed: "Could not read this course. Refresh the page and try again.",
      close: "Close",
      resetExpired: "That password reset link has expired or was already used. Enter your email and request a new one.",
      saveFavTitle: "Save to your favorites", removeFavTitle: "Remove from your favorites",
      pwUpdated: "Your password has been updated. You are signed in.",
      emailConfirmed: "Email confirmed. Welcome!",
      welcomeNew: "Welcome! Your account is ready.",
      signedIn: "Signed in successfully.",
      resendIn: n => "Resend the email (" + n + "s)"
    },
    ar: {
      greeting: "رحلتك التعليمية.",
      ownerFlag: "المالك الرسمي لآرديس",
      bio: "تابع كورساتك، واحفظ الفرص لوقت لاحق، واكتشف مسارات تعلم على مقاس اهتماماتك.",
      statCourses: "كورسات", statSaved: "محفوظ", statCompleted: "مكتمل", statInterest: "أهم اهتمام",
      editProfile: "تعديل الملف", tabCourses: "كورسات", tabSaved: "المحفوظ",
      kickContinue: "كمّل تعلّمك", myCourses: "كورساتي",
      kickPicked: "مختارة ليك", recommended: "كورسات مقترحة",
      kickSaved: "محفوظة لوقت لاحق", savedCourses: "الكورسات المحفوظة",
      sheetSave: "حفظ", sheetEditProfile: "تعديل الملف", displayName: "الاسم الظاهر",
      namePlaceholder: "اسمك", emailLabel: "الإيميل", passwordLabel: "الباسورد",
      interestsLabel: "الاهتمامات", signOut: "تسجيل الخروج",
      crumb: "لوحة حسابي",
      loading: "بنجهّز لوحة حسابك…", learner: "متعلّم", unavailable: "غير متاح",
      retryAgain: "جرّب تفتح لوحة حسابك تاني.",
      failedSaved: "معرفناش نحمّل الكورسات المحفوظة.",
      failedCourses: "معرفناش نحمّل كورساتك.",
      failedRecs: "معرفناش نحمّل الترشيحات.",
      courseFallback: "كورس", recommendedFallback: "مقترح",
      openCourse: "افتح الكورس", remove: "شيل", markCompleted: "علّمه كمكتمل",
      completed: "مكتمل", inProgress: "شغال عليه",
      emptySaved: "مفيش كورسات محفوظة لسه. دوس «احفظ» على أي كورس وهتلاقيه هنا.",
      emptyCourses: "لسه مبدأتش كورس. اتفرج على المكتبة ودوس «أضف إلى كورساتي».",
      suggested: "مقترح من اهتماماتك", explore: "اتفرج", exploreFallback: "استكشف",
      emptyRecs: "اختار اهتماماتك واتفرج على المكتبة. الترشيحات هتتحسن كل ما تتفاعل مع الكورسات أكتر.",
      interestsKicker: "خصص تجربة التعلم",
      interestsTitle: "إيه اللي يهمك؟",
      interestsText: "اختار كام موضوع. ونشاطك على الموقع كمان بيأثر على الترشيحات مع الوقت.",
      saveInterests: "حفظ الاهتمامات",
      interestsFailed: "معرفناش نحمّل اهتماماتك. جرّب تاني.",
      interestsSaved: "اتحدّثت اهتماماتك.",
      added: "الكورس اتضاف لكورساتي.",
      removedSaved: "الكورس اتشال من المحفوظات.",
      savedToFav: "الكورس اتحفظ في المفضلة.",
      removedFav: "الكورس اتشال من المفضلة.",
      alreadyAdded: "الكورس ده في كورساتي بالفعل.",
      completedToast: "الكورس اتعلّم كمكتمل.",
      profileSaved: "الملف اتحدّث.",
      nameNeeded: "اكتب اسمك.",
      signedOut: "خرجت من حسابك.",
      readFailed: "معرفناش نقرأ الكورس ده. اعمل تحديث للصفحة وجرّب تاني.",
      close: "إغلاق",
      resetExpired: "لينك تغيير الباسورد ده انتهت صلاحيته أو اتستخدم قبل كده. اكتب إيميلك واطلب واحد جديد.",
      saveFavTitle: "احفظ الكورس في المفضلة", removeFavTitle: "شيل الكورس من المفضلة",
      pwUpdated: "الباسورد اتحدّث، وإنت داخل بحسابك.",
      emailConfirmed: "الإيميل اتأكد. أهلًا بيك!",
      welcomeNew: "أهلًا بيك! حسابك جاهز.",
      signedIn: "تم تسجيل الدخول.",
      resendIn: n => "ابعت الرسالة تاني (" + n + "ث)"
    }
  };
  const ui = () => UI_COPY[authLang()] || UI_COPY.en;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  /* Only http and https may become an href. Every course link the site draws
     comes from its own catalog and the database refuses anything else in
     favorites and enrollments, so this is a second line of defence rather than
     a fix for a known hole: a value that reached the page from anywhere else
     can never turn into a javascript: or data: link. An empty result means
     "not a link"; callers fall back to "#" where they used to. */
  const safeURL = value => {
    const raw = String(value ?? "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, document.baseURI);
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
    } catch (error) {
      return "";
    }
  };
  /* The official owner badge. Who owns the project is kept in the
     public.site_owners table (readable, but only the dashboard can write it),
     so no personal account id is published in this file. */
  let ownerRecord = null;
  const OWNER_BADGE = title => `<span class="owner-badge"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 8.4l4.3 3.5L12 5l4.7 6.9L21 8.4 19.3 18.4H4.7L3 8.4z"/></svg>${escapeHTML(title || "Owner")}</span>`;
  /* A role row may carry its own Arabic and English wording: title_ar and
     title_en for the pill, note_ar and note_en for the line beside it. So the
     same marker speaks the reader's language. A row that sets only `title`
     keeps behaving exactly as it did before. */
  const ownerWord = (record, field) => {
    if (!record) return "";
    const word = record[field + "_" + authLang()];
    if (word) return word;
    return field === "title" ? record.title || "Owner" : "";
  };

  const configReady = () =>
    window.FCU_SUPABASE_URL &&
    window.FCU_SUPABASE_ANON_KEY &&
    !window.FCU_SUPABASE_URL.includes("YOUR_") &&
    !window.FCU_SUPABASE_ANON_KEY.includes("YOUR_");

  let client = null;
  let session = null;
  let profile = null;
  let dashboardPage = null;
  let modal = null;
  let favoriteIds = new Set();
  let enrolledIds = new Set();
  let checkingSession = false;
  let pendingAccountOpen = false;
  let accountLoad = null;
  let identityReady = Promise.resolve();
  let dashboardRender = 0;
  let sessionRead = null;

  function toast(message) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    setTimeout(() => node.classList.remove("show"), 2800);
  }

  /* ---------- Motion ----------
     Every action on the dashboard is answered with a small movement: the pencil
     and the gear pop and their panel drops in, a save flashes, a data change or
     a language switch replays the page, and signing out slides away before the
     page changes. Nothing moves when the system asks for less motion. */
  const prefersReducedMotion = () =>
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MOTION_MS = 200;
  function replayMotion(node, className) {
    if (!node || prefersReducedMotion()) return;
    node.classList.remove(className);
    void node.offsetWidth; // restart the animation even when the class is already there
    node.classList.add(className);
  }
  const afterMotion = () => prefersReducedMotion()
    ? Promise.resolve()
    : new Promise(resolve => setTimeout(resolve, MOTION_MS));

  /* the profile is two pages in one: the courses he is on, and what he saved.
     Instagram's shape, so the tabs are the only navigation on the page. */
  function switchProfileTab(name) {
    const courses = $("#ptab-courses"), saved = $("#ptab-saved");
    if (!courses || !saved) return;
    const isSaved = name === "saved";
    courses.hidden = isSaved;
    saved.hidden = !isSaved;
    document.querySelectorAll("[data-ptab]").forEach(btn => {
      const on = btn.dataset.ptab === (isSaved ? "saved" : "courses");
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function openProfileEditor() {
    const sheet = $("#phModal");
    if (!sheet) return;
    const name = $("#profileName");
    if (name) name.value = profile?.display_name || "";
    const mail = $("#phEmail");
    if (mail) mail.textContent = session?.user?.email || "";
    sheet.hidden = false;
    sheet.classList.add("is-open");
    if (name) name.focus({ preventScroll: true });
  }

  function closeProfileEditor() {
    const sheet = $("#phModal");
    if (!sheet) return;
    sheet.classList.remove("is-open");
    sheet.hidden = true;
  }

  /* Escape closes the edit sheet, the same way the cross in its corner does. */
  function wireProfileEscape() {
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      if ($("#phModal") && !$("#phModal").hidden) cancelProfileEdit();
    });
  }

  function ensureDashboard() {
    const main = $(".main-content");
    if (!main || $("#page-dashboard")) return;
    dashboardPage = document.createElement("section");
    dashboardPage.id = "page-dashboard";
    dashboardPage.className = "page account-page";
    dashboardPage.innerHTML = `
      <div class="profile-head">
        <div class="ph-who">
          <div class="ph-nameline">
            <h1 id="dashGreeting" data-ui="greeting">Your learning journey.</h1>
            <span class="owner-flag" id="dashOwnerFlag" hidden>
              <span id="dashOwnerBadge"></span>
              <span class="owner-flag-text" data-ui="ownerFlag">Official owner of Ardisce</span>
            </span>
          </div>
          <p class="ph-bio" data-ui="bio">Track your courses, save opportunities for later, and discover learning paths shaped around your interests.</p>
          <div class="ph-stats">
            <div class="ph-stat"><b id="statStarted">—</b><span data-ui="statCourses">Courses</span></div>
            <button class="ph-stat is-actionable" type="button" id="savedTile" aria-controls="savedCoursesPanel" aria-expanded="false"><b id="statSaved">—</b><span data-ui="statSaved">Saved</span></button>
            <div class="ph-stat"><b id="statCompleted">—</b><span data-ui="statCompleted">Completed</span></div>
            <div class="ph-stat"><b id="statInterest">—</b><span data-ui="statInterest">Top interest</span></div>
          </div>
        </div>
        <div class="ph-actions">
          <button class="account-button ph-edit" id="phEditBtn" type="button" data-ui="editProfile">Edit profile</button>
        </div>
      </div>
      <div class="profile-tabs" role="tablist">
        <button class="profile-tab is-on" type="button" data-ptab="courses" role="tab" aria-selected="true" data-ui="tabCourses">Courses</button>
        <button class="profile-tab" type="button" data-ptab="saved" role="tab" aria-selected="false" data-ui="tabSaved">Saved</button>
      </div>
      <div class="ptab-panel" id="ptab-courses">
      <div class="account-section-title"><div><div class="account-auth-kicker" data-ui="kickContinue">CONTINUE LEARNING</div><h2 data-ui="myCourses">My courses</h2></div></div>
      <div class="account-panel"><div class="account-list" id="myCoursesList"></div></div>
      <div class="account-section-title"><div><div class="account-auth-kicker" data-ui="kickPicked">PICKED FOR YOU</div><h2 data-ui="recommended">Recommended courses</h2></div></div>
      <div class="account-panel"><div class="account-list" id="recommendationsList"></div></div>
      </div>
      <div class="ptab-panel" id="ptab-saved" hidden>
      <div class="account-section-title" id="savedSectionTitle"><div><div class="account-auth-kicker" data-ui="kickSaved">SAVED FOR LATER</div><h2 data-ui="savedCourses">Saved courses</h2></div></div>
      <div class="account-panel" id="savedCoursesPanel"><div class="account-list" id="savedCoursesList"></div></div>
      </div>
      <div class="ph-modal" id="phModal" hidden>
        <div class="ph-modal-card" role="dialog" aria-modal="true" aria-label="Edit profile" data-ui-aria="editProfile">
          <form id="profileForm" class="ph-form">
            <div class="ph-modal-head">
              <button class="ph-modal-x" id="phModalClose" type="button" aria-label="Close" data-ui-aria="close">&#10005;</button>
              <h2 data-ui="sheetEditProfile">Edit profile</h2>
              <button class="ph-save" id="profileSaveBtn" type="submit" data-ui="sheetSave">Save</button>
            </div>
            <div class="ph-body">
              <div class="ph-fields">
                <label class="ph-field"><span data-ui="displayName">Display name</span><input id="profileName" maxlength="60" autocomplete="name" placeholder="Your name" data-ui-ph="namePlaceholder"></label>
                <div class="ph-field is-static"><span data-ui="emailLabel">Email</span><p id="phEmail"></p></div>
              </div>
              <div class="ph-rows">
                <button class="ph-row" id="changePasswordBtn" type="button"><span data-ui="passwordLabel">Password</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
                <button class="ph-row" id="interestsBtn" type="button"><span data-ui="interestsLabel">Interests</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
                <button class="ph-row danger" id="signOutBtn" type="button"><span class="ph-row-label"><svg class="ph-logout" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span data-ui="signOut">Sign out</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
              </div>
            </div>
          </form>
        </div>
      </div>
`;
    const footer = $(".footer");
    main.insertBefore(dashboardPage, footer || null);
    /* The edit sheet hangs off the body, not off the page: a page that animates
       its transform becomes the anchor for anything "fixed" inside it, and the
       sheet would then open somewhere off screen instead of over the window. */
    const sheetNode = $("#phModal");
    if (sheetNode && sheetNode.parentElement !== document.body) document.body.appendChild(sheetNode);
    $("#phEditBtn")?.addEventListener("click", openProfileEditor);
    $("#phModalClose")?.addEventListener("click", cancelProfileEdit);
    $("#profileCancelBtn")?.addEventListener("click", cancelProfileEdit);
    $("#profileForm")?.addEventListener("submit", saveProfile);
    $("#changePasswordBtn")?.addEventListener("click", () => { closeProfileEditor(); openModal("reset"); });
    $("#interestsBtn")?.addEventListener("click", () => { closeProfileEditor(); openInterests(); });
    $("#signOutBtn")?.addEventListener("click", () => { closeProfileEditor(); signOut(); });
    document.querySelectorAll("[data-ptab]").forEach(btn => {
      btn.addEventListener("click", () => switchProfileTab(btn.dataset.ptab));
    });
    $("#savedTile")?.addEventListener("click", openSavedList);
    paintDashboardCopy();
    /* A language switch repaints the fixed words without re-rendering the
       dashboard, so the marker watches the root element for it. */
    new MutationObserver(paintOwnerFlag).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    wireProfileEscape();
  }

  /* Paints every fixed word of the dashboard in the current language, so a
     language switch repaints the screen instead of leaving half of it behind. */
  function paintDashboardCopy() {
    if (!dashboardPage) return;
    const t = ui();
    /* The edit sheet is moved onto the body, so this looks at the document
       rather than only inside the dashboard section. */
    document.querySelectorAll("[data-ui]").forEach(el => {
      const key = el.dataset.ui;
      if (t[key] != null) el.textContent = t[key];
    });
    document.querySelectorAll("[data-ui-aria]").forEach(el => {
      const key = el.dataset.uiAria;
      if (t[key] != null) el.setAttribute("aria-label", t[key]);
    });
    document.querySelectorAll("[data-ui-ph]").forEach(el => {
      const key = el.dataset.uiPh;
      if (t[key] != null) el.setAttribute("placeholder", t[key]);
    });
  }

  /* ---------- Password strength ----------
     Supabase now refuses anything under 10 characters, so the form says the same
     thing before the request goes out. No character classes are forced: the meter
     only describes what the person typed (weak / medium / strong). */
  const PW_MIN = 10;
  const PW_COPY = {
    en: { weak: "Weak", medium: "Medium", strong: "Strong", aria: "Password strength",
          short: (n) => `${n}/${PW_MIN}`, placeholder: `At least ${PW_MIN} characters`,
          tooShort: `Use a password with at least ${PW_MIN} characters.` },
    ar: { weak: "ضعيف", medium: "متوسط", strong: "قوي", aria: "قوة كلمة المرور",
          short: (n) => `${n}/${PW_MIN}`, placeholder: `${PW_MIN} أحرف على الأقل`,
          tooShort: `استخدم كلمة مرور من ${PW_MIN} أحرف على الأقل.` }
  };
  function pwCopy() {
    const lang = (document.documentElement.lang || "en").toLowerCase();
    return lang.startsWith("ar") ? PW_COPY.ar : PW_COPY.en;
  }
  function scorePassword(value) {
    const pw = String(value || "");
    let classes = 0;
    if (/[a-z]/.test(pw)) classes += 1;
    if (/[A-Z]/.test(pw)) classes += 1;
    if (/[0-9]/.test(pw)) classes += 1;
    if (/[^A-Za-z0-9]/.test(pw)) classes += 1;
    let score = pw.length >= PW_MIN ? 2 : 0;
    if (pw.length >= 14) score += 1;
    if (pw.length >= 18) score += 1;
    if (classes >= 2) score += 1;
    if (classes >= 3) score += 1;
    if (classes >= 4) score += 1;
    if (new Set(pw).size >= 6) score += 1;
    if (/^(.)\1+$/.test(pw)) score = 1;
    if (/^(0123|1234|abcd|qwer|asdf|password|iloveyou|letmein)/i.test(pw)) score = Math.min(score, 2);
    return score;
  }
  function strengthLevel(value) {
    const pw = String(value || "");
    if (!pw) return 0;
    if (pw.length < PW_MIN) return 1;
    const score = scorePassword(pw);
    if (score <= 3) return 1;
    if (score <= 5) return 2;
    return 3;
  }
  function meterMarkup(id, forId) {
    return `<div class="account-pw-meter" id="${id}" data-meter-for="${forId}" hidden>
          <div class="account-pw-track"><span class="account-pw-seg"></span><span class="account-pw-seg"></span><span class="account-pw-seg"></span></div>
          <div class="account-pw-meta"><span class="account-pw-label"></span><span class="account-pw-hint"></span></div>
        </div>`;
  }
  function paintMeter(input, meter) {
    if (!input || !meter) return;
    const copy = pwCopy();
    const pw = input.value || "";
    const level = strengthLevel(pw);
    const show = pw.length > 0;
    meter.hidden = !show;
    meter.classList.toggle("is-on", show);
    if (!show) return;
    meter.dataset.level = String(level);
    meter.setAttribute("aria-label", copy.aria);
    meter.querySelectorAll(".account-pw-seg").forEach((seg, index) => {
      seg.classList.toggle("on", index < level);
    });
    const label = meter.querySelector(".account-pw-label");
    const hint = meter.querySelector(".account-pw-hint");
    if (label) label.textContent = level === 3 ? copy.strong : level === 2 ? copy.medium : copy.weak;
    if (hint) hint.textContent = pw.length < PW_MIN ? copy.short(pw.length) : "";
  }
  function wireMeter(input, meter) {
    if (!input || !meter) return;
    input.addEventListener("input", () => {
      const error = $("#authError");
      if (error && error.textContent) error.textContent = "";
      paintMeter(input, meter);
    });
    paintMeter(input, meter);
  }

  /* ---------- Account card language ----------
     The card speaks the site's language: Arabic copy laid out right to left when the
     page is Arabic, English copy laid out left to right otherwise. Every visible
     string comes from here, so the two versions can never drift apart. */
  const AUTH_COPY = {
    en: {
      kicker: "Ardisce · MEMBER ACCESS",
      close: "Close",
      titleSignin: "Welcome back.",
      titleSignup: "Create your account.",
      titleConfirm: "Confirm your email.",
      titleReset: "Set a new password.",
      subSignin: "Sign in to save your learning progress and get recommendations.",
      subSignup: "Join the learning space. Your account is free.",
      subConfirm: (email) => `We sent a confirmation email to ${email}. Enter the code from that email to finish.`,
      subConfirmLink: (email) => `We sent a confirmation email to ${email}. Open the link in it to confirm, or type the code below if your email shows one.`,
      subReset: (email) => `Choose a new password${email ? ` for ${email}` : ""}. You stay signed in.`,
      labelName: "Your name",
      labelEmail: "Email address",
      labelPassword: "Password",
      labelNewPassword: "New password",
      labelConfirm: "Confirm new password",
      labelCode: "Code from the email",
      phName: "Your name",
      phEmail: "you@example.com",
      phPassword: "Your password",
      phNewPassword: "At least 10 characters",
      phConfirm: "Type it again",
      phCode: "The code in your email",
      btnSignin: "Sign in",
      btnSignup: "Create account",
      btnConfirm: "Verify code",
      btnReset: "Save new password",
      switchNew: "New here?",
      switchHave: "Already have an account?",
      switchCreate: "Create an account",
      switchSignin: "Sign in",
      forgot: "Forgot password?",
      resend: "Resend the email",
      backToSignin: "Back to sign in",
      errEmailPassword: "Enter a valid email and your password.",
      errEmailShortPassword: "Enter a valid email and a password with at least 6 characters.",
      errName: "Please enter your name.",
      errCode: "Enter the number code from the email.",
      errMismatch: "The two passwords do not match.",
      errHaveAccount: "This email already has an account. Sign in with your password, or use \"Forgot password?\".",
      errAuth: "Authentication failed.",
      errEmailSend: "We could not send the email right now. Please try again in a few minutes.",
      errSavePassword: "Could not save the new password.",
      errNeedEmail: "Enter your email address first.",
      sending: "Sending…",
      resetSent: "Password reset email sent. Open the link in it to choose a new password.",
      codeSent: "New code sent. Check your inbox.",
      codeJustSent: "A code was just sent. Wait about a minute before asking for another one.",
      codeSendFailed: "Could not send a new code. Try again in a minute.",
      codeExpired: "That code is not correct, or it has expired. Check the newest email, or press \"Resend the email\" for a fresh code.",
      codeWrong: "That code is not correct. Check the email again, or press \"Resend the email\".",
      codeFailed: "That code did not work. Check it, or resend the email.",
      tooMany: "Too many tries in a short time. Wait about a minute, then try again.",
      verifying: "Checking that you are human…",
      errCaptcha: "The human check could not load. Refresh the page and try again.",
      errCaptchaTick: "The human check above is still waiting: tick the box, then press the button again.",
      setupMissing: "Supabase setup is not complete yet. Follow SETUP.md first."
    },
    ar: {
      kicker: "آرديس · دخول الأعضاء",
      close: "إغلاق",
      titleSignin: "أهلًا بعودتك.",
      titleSignup: "اعمل حسابك.",
      titleConfirm: "أكّد إيميلك.",
      titleReset: "اختار باسورد جديد.",
      subSignin: "سجّل دخولك تحفظ تقدّمك وتلاقي ترشيحات على مقاسك.",
      subSignup: "انضم لمساحة التعلّم. الحساب مجاني.",
      subConfirm: (email) => `بعتنا رسالة تأكيد على ${email}. اكتب الكود اللي فيها علشان تخلّص.`,
      subConfirmLink: (email) => `بعتنا رسالة تأكيد على ${email}. افتح اللينك اللي فيها، أو اكتب الكود اللي تحت لو ظاهر في الرسالة.`,
      subReset: (email) => `اختار باسورد جديد${email ? ` لحساب ${email}` : ""}. هتفضل داخل بحسابك.`,
      labelName: "اسمك",
      labelEmail: "الإيميل",
      labelPassword: "الباسورد",
      labelNewPassword: "الباسورد الجديد",
      labelConfirm: "أكّد الباسورد الجديد",
      labelCode: "الكود اللي في الرسالة",
      phName: "اسمك",
      phEmail: "you@example.com",
      phPassword: "كلمة المرور",
      phNewPassword: "10 حروف على الأقل",
      phConfirm: "اكتبه تاني",
      phCode: "الكود اللي في الإيميل",
      btnSignin: "تسجيل الدخول",
      btnSignup: "إنشاء الحساب",
      btnConfirm: "تأكيد الكود",
      btnReset: "حفظ الباسورد",
      switchNew: "أول مرة هنا؟",
      switchHave: "عندك حساب بالفعل؟",
      switchCreate: "اعمل حساب",
      switchSignin: "تسجيل الدخول",
      forgot: "نسيت الباسورد؟",
      resend: "ابعت الرسالة تاني",
      backToSignin: "رجوع لتسجيل الدخول",
      errEmailPassword: "اكتب إيميل صحيح والباسورد بتاعك.",
      errEmailShortPassword: "اكتب إيميل صحيح وباسورد 6 حروف على الأقل.",
      errName: "اكتب اسمك.",
      errCode: "اكتب الكود الرقمي اللي في الرسالة.",
      errMismatch: "الباسوردين مش متطابقين.",
      errHaveAccount: "الإيميل ده عنده حساب بالفعل. سجّل دخولك بالباسورد، أو استخدم «نسيت الباسورد؟».",
      errAuth: "حصلت مشكلة في تسجيل الدخول.",
      errEmailSend: "معرفناش نبعت الرسالة دلوقتي. جرّب تاني بعد شوية.",
      errSavePassword: "معرفناش نحفظ الباسورد الجديد.",
      errNeedEmail: "اكتب الإيميل الأول.",
      sending: "بيتبعت…",
      resetSent: "بعتنا رسالة استعادة الباسورد. افتح اللينك اللي فيها واختار باسورد جديد.",
      codeSent: "اتبعت كود جديد. بص على الإيميل.",
      codeJustSent: "لسه اتبعت كود. استنى دقيقة قبل ما تطلب واحد تاني.",
      codeSendFailed: "معرفناش نبعت كود جديد. جرّب تاني بعد دقيقة.",
      codeExpired: "الكود مش صح، أو انتهت صلاحيته. بص على أحدث رسالة، أو دوس «ابعت الرسالة تاني».",
      codeWrong: "الكود مش صح. راجع الرسالة، أو دوس «ابعت الرسالة تاني».",
      codeFailed: "الكود مشتغلش. راجعه أو ابعت الرسالة تاني.",
      tooMany: "محاولات كتير في وقت قصير. استنى دقيقة وجرّب تاني.",
      verifying: "بنتأكد إنك مش روبوت…",
      errCaptcha: "التأكد إنك مش روبوت مش راضي يحمّل. اعمل ريفريش للصفحة وجرّب تاني.",
      errCaptchaTick: "التأكد إنك مش روبوت اللي فوق لسه مستني: علّم على المربع، وبعدين دوس الزرار تاني.",
      setupMissing: "إعداد Supabase لسه ناقص. اتبع SETUP.md الأول."
    }
  };
  function authLang() {
    return (document.documentElement.lang || "en").toLowerCase().startsWith("ar") ? "ar" : "en";
  }
  function A(key, ...args) {
    const set = AUTH_COPY[authLang()] || AUTH_COPY.en;
    const value = set[key] !== undefined ? set[key] : AUTH_COPY.en[key];
    return typeof value === "function" ? value(...args) : (value === undefined ? "" : value);
  }

  /* Everything that is fixed markup, repainted whenever the card is opened or the
     site language changes. */
  function paintAuthCopy() {
    if (!modal) return;
    const card = $(".account-auth-card", modal);
    const rtl = authLang() === "ar";
    if (card) { card.setAttribute("dir", rtl ? "rtl" : "ltr"); card.setAttribute("lang", authLang()); }
    const closeBtn = $(".account-auth-close", modal);
    if (closeBtn) closeBtn.setAttribute("aria-label", A("close"));
    const kicker = $(".account-auth-kicker", modal);
    if (kicker) kicker.textContent = A("kicker");
    const labels = { authName: "labelName", authEmail: "labelEmail", authPassword: "labelPassword", authNewPassword: "labelNewPassword", authConfirmPassword: "labelConfirm", authCode: "labelCode" };
    Object.entries(labels).forEach(([id, key]) => {
      const label = $(`label[for="${id}"]`, modal);
      if (label) label.textContent = A(key);
    });
    const ph = { authName: "phName", authEmail: "phEmail", authCode: "phCode", authConfirmPassword: "phConfirm" };
    Object.entries(ph).forEach(([id, key]) => {
      const input = $(`#${id}`, modal);
      if (input) input.placeholder = A(key);
    });
    const forgot = $("#forgotPassword", modal);
    if (forgot) forgot.textContent = A("forgot");
    const resend = $("#resendCode", modal);
    if (resend) resend.textContent = A("resend");
    const back = $("#backToSignin", modal);
    if (back) back.textContent = A("backToSignin");
    const title = $("#authTitle", modal);
    if (title) title.textContent = title.textContent; // set by setAuthMode
  }

  function ensureModal() {
    if ($("#accountModal")) { modal = $("#accountModal"); return; }
    modal = document.createElement("div");
    modal.className = "account-modal";
    modal.id = "accountModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `<div class="account-auth-card">
      <button class="account-auth-close" type="button" aria-label="Close">×</button>
      <div class="account-auth-kicker"></div>
      <h2 id="authTitle"></h2>
      <p id="authSubtitle"></p>
      <div class="account-field" id="nameField" hidden><label for="authName"></label><input id="authName" autocomplete="name" maxlength="60"></div>
      <div class="account-field" id="emailField"><label for="authEmail"></label><input id="authEmail" type="email" autocomplete="email" dir="ltr" required></div>
      <div class="account-field" id="passwordField"><label for="authPassword"></label><input id="authPassword" type="password" autocomplete="current-password" dir="ltr" minlength="10" required></div>
      ${meterMarkup("pwMeter", "authPassword")}
      <div class="account-field" id="codeField" hidden><label for="authCode"></label><input id="authCode" inputmode="numeric" autocomplete="one-time-code" dir="ltr" maxlength="10"></div>
      <div class="account-field" id="newPasswordField" hidden><label for="authNewPassword"></label><input id="authNewPassword" type="password" autocomplete="new-password" dir="ltr" minlength="10"></div>
      ${meterMarkup("pwMeterReset", "authNewPassword")}
      <div class="account-field" id="confirmPasswordField" hidden><label for="authConfirmPassword"></label><input id="authConfirmPassword" type="password" autocomplete="new-password" dir="ltr" minlength="10"></div>
      <div class="account-captcha" id="authCaptcha"></div>
      <div class="account-auth-error" id="authError" aria-live="polite"></div>
      <button class="account-button primary" id="authSubmit" style="width:100%"></button>
      <div class="account-auth-switch" id="authSwitchRow"><span id="authSwitchText"></span> <button id="authSwitch" type="button"></button></div>
      <div class="account-auth-switch" id="forgotRow"><button id="forgotPassword" type="button"></button></div>
      <div class="account-auth-switch" id="resendRow" hidden><button id="resendCode" type="button"></button> <button id="backToSignin" type="button"></button></div>
    </div>`;
    document.body.appendChild(modal);
    $(".account-auth-close", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
    $("#authSwitch", modal).addEventListener("click", () => setAuthMode(mode === "signin" ? "signup" : "signin"));
    $("#authSubmit", modal).addEventListener("click", submitAuth);
    $("#forgotPassword", modal).addEventListener("click", resetPassword);
    $("#resendCode", modal).addEventListener("click", resendSignupCode);
    $("#backToSignin", modal).addEventListener("click", () => setAuthMode("signin"));
    wireMeter($("#authPassword", modal), $("#pwMeter", modal));
    wireMeter($("#authNewPassword", modal), $("#pwMeterReset", modal));
    paintAuthCopy();
    /* Switching the site language while the card is open repaints it in the new one. */
    if (!ensureModal.watching) {
      ensureModal.watching = true;
      new MutationObserver(() => {
        if (modal && modal.classList.contains("open")) setAuthMode(mode);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  /* ---- Human check (Cloudflare Turnstile) ----------------------------------
     Supabase refuses sign-in, sign-up, password reset and resend without a
     Turnstile token once CAPTCHA protection is on. The widget is rendered into
     the card when it opens, the token it hands back is single use and lasts
     five minutes, and the widget is reset after every request so the next
     attempt always has a fresh one. */
  const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  const TURNSTILE_KEY = String(window.FCU_TURNSTILE_SITE_KEY || "");
  let captchaWidget = null;
  let captchaToken = "";
  let captchaScript = null;

  function loadCaptchaScript() {
    if (window.turnstile) return Promise.resolve(true);
    if (captchaScript) return captchaScript;
    captchaScript = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;
      script.onload = () => resolve(!!window.turnstile);
      script.onerror = () => { captchaScript = null; resolve(false); };
      document.head.appendChild(script);
    });
    return captchaScript;
  }

  async function ensureCaptcha() {
    if (!TURNSTILE_KEY) return true;
    const slot = modal && $("#authCaptcha", modal);
    if (!slot) return false;
    if (!(await loadCaptchaScript())) return false;
    if (captchaWidget === null) {
      try {
        captchaWidget = window.turnstile.render(slot, {
          sitekey: TURNSTILE_KEY,
          theme: "auto",
          size: "flexible",
          callback: token => { captchaToken = token; },
          "expired-callback": () => { captchaToken = ""; },
          "timeout-callback": () => { captchaToken = ""; },
          "error-callback": () => { captchaToken = ""; return true; }
        });
      } catch (error) {
        captchaWidget = null;
        return false;
      }
    } else if (!captchaToken) {
      try { window.turnstile.reset(captchaWidget); } catch (error) { }
    }
    return true;
  }

  function resetCaptcha() {
    captchaToken = "";
    if (captchaWidget === null || !window.turnstile) return;
    try { window.turnstile.reset(captchaWidget); } catch (error) { }
  }

  function waitForCaptchaToken(ms) {
    if (captchaToken) return Promise.resolve(true);
    return new Promise(resolve => {
      const started = Date.now();
      const tick = window.setInterval(() => {
        if (captchaToken) { window.clearInterval(tick); resolve(true); return; }
        if (Date.now() - started >= ms) { window.clearInterval(tick); resolve(false); }
      }, 150);
    });
  }

  /* Managed Turnstile usually passes on its own in well under a second, so a
     fast click waits for that instead of being answered with an error. */
  async function captchaReady() {
    if (!TURNSTILE_KEY) return true;
    if (captchaToken) return true;
    if (!(await ensureCaptcha())) { $("#authError").textContent = A("errCaptcha"); return false; }
    $("#authError").textContent = A("verifying");
    if (!(await waitForCaptchaToken(15000))) { $("#authError").textContent = A("errCaptchaTick"); return false; }
    $("#authError").textContent = "";
    return true;
  }

  let mode = "signin";
  let pendingEmail = "";
  const codeFirst = () => window.FCU_SIGNUP_CODE_PRIMARY === true;

  function setAuthMode(next) {
    mode = next;
    const isReset = mode === "reset";
    const isConfirm = mode === "confirm";
    paintAuthCopy();
    const email = pendingEmail || A("phEmail");
    $("#authTitle").textContent =
      mode === "signin" ? A("titleSignin") :
      mode === "signup" ? A("titleSignup") :
      mode === "confirm" ? A("titleConfirm") : A("titleReset");
    $("#authSubtitle").textContent =
      mode === "signin" ? A("subSignin") :
      mode === "signup" ? A("subSignup") :
      mode === "confirm" ? (codeFirst() ? A("subConfirm", email) : A("subConfirmLink", email)) :
      A("subReset", session?.user?.email || "");
    $("#nameField").hidden = mode !== "signup";
    $("#emailField").hidden = isReset || isConfirm;
    $("#passwordField").hidden = isReset || isConfirm;
    $("#codeField").hidden = !isConfirm;
    $("#newPasswordField").hidden = !isReset;
    $("#confirmPasswordField").hidden = !isReset;
    $("#authPassword").autocomplete = mode === "signin" ? "current-password" : "new-password";
    const copy = pwCopy();
    $("#authPassword").placeholder = mode === "signup" ? copy.placeholder : A("phPassword");
    $("#authNewPassword").placeholder = copy.placeholder;
    const pwMeter = $("#pwMeter"), pwMeterReset = $("#pwMeterReset");
    if (pwMeter) { if (mode !== "signup") pwMeter.hidden = true; else paintMeter($("#authPassword"), pwMeter); }
    if (pwMeterReset) { if (mode !== "reset") pwMeterReset.hidden = true; else paintMeter($("#authNewPassword"), pwMeterReset); }
    $("#authSubmit").textContent = mode === "signin" ? A("btnSignin") : mode === "signup" ? A("btnSignup") : mode === "confirm" ? A("btnConfirm") : A("btnReset");
    $("#authSwitchRow").hidden = isReset || isConfirm;
    $("#authSwitchText").textContent = mode === "signin" ? A("switchNew") : A("switchHave");
    $("#authSwitch").textContent = mode === "signin" ? A("switchCreate") : A("switchSignin");
    $("#forgotRow").hidden = mode !== "signin";
    $("#resendRow").hidden = !isConfirm;
    if (!isConfirm) stopResendCooldown();
    $("#authError").textContent = "";
  }

  function openModal(next = "signin") {
    if (!configReady()) {
      toast(A("setupMissing"));
      return;
    }
    if (!client) {
      ensureClient().then(ready => ready ? openModal(next) : toast(A("setupMissing")));
      return;
    }
    ensureModal();
    setAuthMode(next);
    modal.classList.add("open");
    ensureCaptcha();
    $("#authEmail").focus();
  }
  function closeModal() {
    if (!modal || !modal.classList.contains("open")) return;
    if (prefersReducedMotion()) { modal.classList.remove("open"); return; }
    modal.classList.add("is-closing");
    setTimeout(() => modal.classList.remove("open", "is-closing"), 170);
  }

  /* Supabase answers a wrong code and an expired code with the same thing
     ("Token has expired or is invalid"), so the message has to say both. */
  function describeCodeError(error) {
    const code = String(error?.code ?? error?.error_code ?? "").toLowerCase();
    const message = String(error?.message ?? "");
    if (code.includes("otp_expired") || /expired or is invalid|token has expired/i.test(message)) {
      return { invalid: true, text: A("codeExpired") };
    }
    if (code === "429" || /rate limit|too many/i.test(message)) {
      return { invalid: false, text: A("tooMany") };
    }
    if (/invalid|otp|token/i.test(code)) {
      return { invalid: true, text: A("codeWrong") };
    }
    return { invalid: false, text: message || A("codeFailed") };
  }

  /* Supabase's own error strings are not for visitors: a broken mail sender
     showed up on the signup form as "Error sending confirmation email". */
  function describeAuthError(error) {
    const code = String(error?.code ?? error?.error_code ?? "").toLowerCase();
    const message = String(error?.message ?? "");
    if (/captcha/i.test(code + " " + message)) return A("errCaptcha");
    if (/confirmation email|smtp|error sending/i.test(message)) return A("errEmailSend");
    if (code === "429" || /rate limit|too many/i.test(message)) return A("tooMany");
    return message || A("errAuth");
  }

  async function submitAuth() {
    if (!(await requireClient())) return;
    const email = $("#authEmail").value.trim();
    const password = $("#authPassword").value;
    const name = $("#authName").value.trim();
    const code = $("#authCode").value.trim();
    const newPassword = $("#authNewPassword").value;
    const confirmPassword = $("#authConfirmPassword").value;
    const button = $("#authSubmit");
    $("#authError").textContent = "";

    if (mode === "reset") {
      if (newPassword.length < PW_MIN) { $("#authError").textContent = pwCopy().tooShort; return; }
      if (newPassword !== confirmPassword) { $("#authError").textContent = A("errMismatch"); return; }
      button.disabled = true;
      try {
        const { error } = await client.auth.updateUser({ password: newPassword });
        if (error) throw error;
        closeModal();
        await refreshSession();
        toast(ui().pwUpdated);
      } catch (error) {
        $("#authError").textContent = error.message || A("errSavePassword");
      } finally {
        button.disabled = false;
      }
      return;
    }

    if (mode === "confirm") {
      const target = pendingEmail || email;
      if (!/^\d{6,10}$/.test(code)) { $("#authError").textContent = A("errCode"); return; }
      button.disabled = true;
      try {
        let result = await client.auth.verifyOtp({ email: target, token: code, type: "signup" });
        if (result.error) {
          const fallback = await client.auth.verifyOtp({ email: target, token: code, type: "email" });
          if (!fallback.error) result = fallback;
        }
        if (result.error) throw result.error;
        closeModal();
        await refreshSession();
        toast(ui().emailConfirmed);
      } catch (error) {
        const friendly = describeCodeError(error);
        $("#authError").textContent = friendly.text;
        if (friendly.invalid) window.FCU_CODEBOX?.reject();
      } finally {
        button.disabled = false;
      }
      return;
    }

    if (!email || !password) {
      $("#authError").textContent = A("errEmailPassword");
      return;
    }
    if (mode === "signup" && password.length < PW_MIN) {
      $("#authError").textContent = pwCopy().tooShort;
      paintMeter($("#authPassword"), $("#pwMeter"));
      return;
    }
    if (mode === "signin" && password.length < 6) {
      $("#authError").textContent = A("errEmailShortPassword");
      return;
    }
    if (mode === "signup" && !name) {
      $("#authError").textContent = A("errName");
      return;
    }
    button.disabled = true;
    try {
      if (!(await captchaReady())) return;
      let result;
      if (mode === "signup") {
        result = await client.auth.signUp({
          email, password,
          options: { data: { display_name: name }, emailRedirectTo: location.origin + location.pathname, captchaToken }
        });
      } else {
        result = await client.auth.signInWithPassword({ email, password, options: { captchaToken } });
      }
      if (result.error) throw result.error;
      if (mode === "signup" && !result.data.session) {
        /* Signing up with an email that already has an account returns an obfuscated
           user and sends no email, so no code could ever work. Send them to sign in. */
        const identities = result.data?.user?.identities;
        if (Array.isArray(identities) && identities.length === 0) {
          setAuthMode("signin");
          $("#authEmail").value = email;
          $("#authError").textContent = A("errHaveAccount");
          return;
        }
        pendingEmail = email;
        setAuthMode("confirm");
        $("#authCode").focus();
      } else {
        closeModal();
        await refreshSession();
        toast(mode === "signup" ? ui().welcomeNew : ui().signedIn);
      }
    } catch (error) {
      $("#authError").textContent = describeAuthError(error);
    } finally {
      resetCaptcha();
      button.disabled = false;
    }
  }

  async function resetPassword() {
    if (!(await requireClient())) return;
    const email = $("#authEmail").value.trim();
    if (!email) { $("#authError").textContent = A("errNeedEmail"); return; }
    if (!(await captchaReady())) return;
    $("#authError").textContent = A("sending");
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: location.origin + location.pathname,
      captchaToken
    });
    resetCaptcha();
    $("#authError").textContent = error ? describeAuthError(error) : A("resetSent");
  }

  let resendUntil = 0;
  let resendTick = 0;

  function stopResendCooldown() {
    window.clearInterval(resendTick);
    resendUntil = 0;
    const button = $("#resendCode");
    if (button) { button.disabled = false; button.textContent = A("resend"); }
  }

  function startResendCooldown(seconds) {
    const button = $("#resendCode");
    if (!button) return;
    resendUntil = Date.now() + seconds * 1000;
    window.clearInterval(resendTick);
    const paint = () => {
      const left = Math.ceil((resendUntil - Date.now()) / 1000);
      if (left > 0) {
        button.disabled = true;
        button.textContent = ui().resendIn(left);
      } else {
        stopResendCooldown();
      }
    };
    paint();
    resendTick = window.setInterval(paint, 500);
  }

  async function resendSignupCode() {
    if (!(await requireClient())) return;
    const target = pendingEmail || $("#authEmail").value.trim();
    if (!target) { $("#authError").textContent = A("errNeedEmail"); return; }
    const button = $("#resendCode");
    if (button && button.disabled) return;
    /* The old digits must not stay in the box: they are dead once a new code is asked for. */
    $("#authCode").value = "";
    window.FCU_CODEBOX?.reset();
    $("#authError").textContent = A("sending");
    if (!(await captchaReady())) { stopResendCooldown(); return; }
    const { error } = await client.auth.resend({ type: "signup", email: target, options: { captchaToken } });
    resetCaptcha();
    if (error) {
      const code = String(error.code ?? "").toLowerCase();
      $("#authError").textContent = /rate limit|too many/i.test(code + " " + (error.message || ""))
        ? A("codeJustSent")
        : error.message || A("codeSendFailed");
      return;
    }
    $("#authError").textContent = A("codeSent");
    startResendCooldown(60);
  }

  /* Opening the dashboard, a password recovery landing and the first page load
     can all ask for the session within the same second. They now share one
     request instead of firing three. */
  function refreshSession() {
    if (!client) return Promise.resolve();
    if (sessionRead) return sessionRead;
    sessionRead = (async () => {
      const { data, error } = await client.auth.getSession();
      if (error) console.warn("Session read:", error.message);
      const wasOpen = dashboardPage?.classList.contains("active");
      const ready = applySession(data?.session);
      if (wasOpen && session) await renderDashboard();
      await ready;
    })().finally(() => { sessionRead = null; });
    return sessionRead;
  }

  function applySession(nextSession) {
    const previousId = session?.user.id;
    session = nextSession || null;
    checkingSession = false;
    const user = session?.user;
    if (user?.id !== previousId || (user && !accountLoad)) {
      profile = null;
      ownerRecord = null;
      favoriteIds = new Set();
      enrolledIds = new Set();
      if (user) {
        const load = {};
        accountLoad = load;
        identityReady = Promise.all([loadOwnerRecord(user.id), loadProfile(user)]).then(([owner, details]) => {
          if (accountLoad !== load) return;
          ownerRecord = owner;
          profile = details;
          updateAccountButton();
        });
        load.ready = Promise.all([identityReady, loadCourseState(user.id, load)]);
      } else {
        accountLoad = null;
        identityReady = Promise.resolve();
        paintAllCards();
      }
    }
    updateAccountButton();
    if (pendingAccountOpen) {
      pendingAccountOpen = false;
      showDashboard();
    }
    return accountLoad?.ready;
  }

  /* Reads the owner record for this account. A missing table or a failed read
     only means "not the owner", never a broken dashboard. */
  async function loadOwnerRecord(userId) {
    try {
      let { data, error } = await client.from("site_owners").select("user_id, title, title_ar, title_en, note_ar, note_en").eq("user_id", userId).maybeSingle();
      /* A project that has not added the bilingual columns yet answers the wide
         read with an error; the badge still has to show, so the read falls back
         to the two columns the table started with. */
      if (error) ({ data, error } = await client.from("site_owners").select("user_id, title").eq("user_id", userId).maybeSingle());
      if (error) { console.warn("Owner read:", error.message); return null; }
      return data || null;
    } catch (e) {
      console.warn("Owner read:", e?.message || e);
      return null;
    }
  }

  async function loadProfile(user) {
    const fallback = { id: user.id, display_name: user.user_metadata?.display_name || user.email?.split("@")[0] || "" };
    try {
      const { data, error } = await client.from("profiles")
        .select("id, display_name")
        .eq("id", user.id).maybeSingle();
      if (error) throw error;
      if (data) return data;
      if (session?.user.id !== user.id) return fallback;
      const { data: created, error: createError } = await client.from("profiles")
        .upsert({ id: user.id, display_name: fallback.display_name }, { onConflict: "id", ignoreDuplicates: true })
        .select().maybeSingle();
      if (createError) throw createError;
      return created || fallback;
    } catch (error) {
      console.warn("Profile read:", error?.message || error);
      return fallback;
    }
  }

  window.FC_updateAccountButton = () => updateAccountButton();
  /* the label follows the language switch, which re-renders the page around it */
  document.addEventListener("click", event => {
    const target = event.target;
    if (target && target.closest && target.closest("#langBtn, #welcomeLangBtn")) {
      window.setTimeout(() => { try { updateAccountButton(); } catch (error) { } }, 60);
    }
  }, true);
  function updateAccountButton() {
    const label = $("[data-account-label]");
    /* Before the library has arrived there is nothing to check yet, so the
       button keeps its ordinary label instead of saying "Checking…" while it
       waits. */
    const ar = authLang() === "ar";
    if (label) label.textContent = checkingSession && client ? (ar ? "جارٍ التحقق من حسابك…" : "Checking your account…") : session ? (profile?.display_name || (ar ? "لوحة حسابي" : "My dashboard")) : (ar ? "تسجيل الدخول / إنشاء حساب" : "Sign in / Create account");
    const nav = $('[data-account-action="open"]');
    if (nav) nav.classList.toggle("active", !!session && $("#page-dashboard")?.classList.contains("active"));
  }

  function showDashboard() {
    if (checkingSession) { pendingAccountOpen = true; return; }
    if (!session) { openModal("signin"); return; }
    ensureDashboard();
    if (typeof window.showPage === "function") return window.showPage("dashboard");
    dashboardPage.classList.add("active");
    $("#crumb").textContent = ui().crumb;
    updateAccountButton();
    return renderDashboard();
  }

  async function getUserInterests() {
    const { data, error } = await client.from("user_interests")
      .select("interest_key, weight").eq("user_id", session.user.id);
    if (error) throw error;
    return data || [];
  }

  async function openInterests() {
    if (!session) return openModal();
    let existing;
    try { existing = await getUserInterests(); }
    catch (error) {
      console.warn("Interests read:", error?.message || error);
      toast(ui().interestsFailed);
      return;
    }
    const chosen = new Set(existing.map(x => x.interest_key));
    const panel = document.createElement("div");
    panel.className = "account-modal open";
    panel.id = "interestModal";
    panel.innerHTML = `<div class="account-auth-card">
      <button class="account-auth-close" type="button" aria-label="${ui().close}">×</button>
      <div class="account-auth-kicker">${ui().interestsKicker}</div>
      <h2>${ui().interestsTitle}</h2>
      <p>${ui().interestsText}</p>
      <div class="account-interest-list">${TRACKS.map(entry => `<label class="account-interest"><input type="checkbox" value="${entry[0]}" ${chosen.has(entry[0]) ? "checked" : ""}>${trackName(entry)}</label>`).join("")}</div>
      <div class="account-auth-error" id="interestError"></div>
      <button class="account-button primary" id="saveInterests" style="width:100%">${ui().saveInterests}</button>
    </div>`;
    document.body.appendChild(panel);
    const close = () => {
      panel.classList.add("is-closing");
      setTimeout(() => panel.remove(), 170);
    };
    $(".account-auth-close", panel).addEventListener("click", close);
    panel.addEventListener("click", e => { if (e.target === panel) close(); });
    $("#saveInterests", panel).addEventListener("click", async () => {
      const values = $$('input[type="checkbox"]:checked', panel).map(x => x.value);
      const { error: delError } = await client.from("user_interests").delete().eq("user_id", session.user.id);
      if (delError) { $("#interestError").textContent = delError.message; return; }
      if (values.length) {
        const { error } = await client.from("user_interests").insert(values.map(interest_key => ({ user_id: session.user.id, interest_key, weight: 5, source: "manual" })));
        if (error) { $("#interestError").textContent = error.message; return; }
      }
      close();
      await renderDashboard();
      toast(ui().interestsSaved);
    });
  }

  async function logActivity(eventType, course) {
    if (!session || !course?.url) return;
    await client.from("activity_logs").insert({
      user_id: session.user.id,
      event_type: eventType,
      course_id: course.id ?? null,
      course_url: course.url,
      course_title: course.title,
      track: course.track
    });
  }

  function courseDetails(card) {
    const title = $("h3", card)?.textContent?.trim() || ui().courseFallback;
    const link = $(".course-link", card);
    const url = link?.href || "";
    const track = ($("#catalogTitle")?.textContent || "Other").toLowerCase();
    const id = Number(card.dataset.courseId);
    return { id: Number.isFinite(id) && id > 0 ? id : null, title, url, track };
  }

  function paintCard(card) {
    const id = courseDetails(card).id;
    const saveButton = $("[data-save-course]", card);
    if (saveButton) {
      const saved = id !== null && favoriteIds.has(id);
      /* Only the class and the pressed state change. Both labels live in the
         button from the moment it is built, so nothing is torn out and put
         back: the box is identical in every frame of the swap. */
      saveButton.classList.toggle("saved", saved);
      saveButton.setAttribute("aria-pressed", saved ? "true" : "false");
      saveButton.title = saved ? ui().removeFavTitle : ui().saveFavTitle;
    }
    const startButton = $("[data-start-course]", card);
    if (startButton) {
      const enrolled = id !== null && enrolledIds.has(id);
      startButton.classList.toggle("enrolled", enrolled);
      const arStart = authLang() === "ar";
      startButton.innerHTML = enrolled ? (arStart ? TICK + " في كورساتي" : TICK + " In My Courses") : (arStart ? "أضف إلى كورساتي" : "Add to My Courses");
    }
  }

  function paintAllCards() {
    $$(".course-card").forEach(paintCard);
  }

  // The button state always comes from the rows in the database for the
  // signed-in user, so a reload shows the same thing the database holds.
  /* A read that never answers is worse than one that fails: it leaves the
     dashboard saying "Loading" forever. Every read now has a deadline and two
     backed-off retries (about 0.4 s, then 1.2 s, with a little jitter so two
     panels do not retry in lockstep). Only reads go through here - a write is
     never repeated behind the visitor's back. */
  const READ_TIMEOUT = 8000;
  const READ_RETRY = 3;

  function withTimeout(promise, ms, label) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`${label} took too long`)), ms);
      promise.then(
        value => { clearTimeout(timer); resolve(value); },
        error => { clearTimeout(timer); reject(error); }
      );
    });
  }

  const permanentReadError = message =>
    /permission denied|row-level security|does not exist|invalid api key|jwt expired|not found/i.test(message);

  async function readList(table, read) {
    let last = "";
    for (let attempt = 0; attempt < READ_RETRY; attempt++) {
      try {
        const result = await withTimeout(Promise.resolve().then(read), READ_TIMEOUT, table);
        if (result && result.error) throw result.error;
        return { rows: (result && result.data) || [], failed: false };
      } catch (error) {
        last = error?.message || String(error);
        if (attempt === READ_RETRY - 1 || permanentReadError(last)) break;
        await new Promise(done => setTimeout(done, 400 * Math.pow(3, attempt) + Math.random() * 200));
      }
    }
    console.warn(`${table} read:`, last);
    return { rows: [], failed: true };
  }

  async function loadCourseState(userId, load) {
    const [saved, enrolled] = await Promise.all([
      readList("Favorites", () => client.from("favorites").select("course_id").eq("user_id", userId)),
      readList("Enrollments", () => client.from("enrollments").select("course_id").eq("user_id", userId))
    ]);
    if (accountLoad !== load) return;
    saved.rows.forEach(row => { if (row.course_id != null) favoriteIds.add(Number(row.course_id)); });
    enrolled.rows.forEach(row => { if (row.course_id != null) enrolledIds.add(Number(row.course_id)); });
    paintAllCards();
  }

  async function saveCourse(card, favorite = false) {
    if (!session) { openModal("signin"); return; }
    const course = courseDetails(card);
    if (!course.url) return;
    if (!course.id) return toast(ui().readFailed);
    /* Each of these shows the change first and then writes it. If the write
       fails the card goes back to exactly what it showed before, so the button
       never claims something the account does not hold. */
    if (favorite) {
      if (favoriteIds.has(course.id)) {
        favoriteIds.delete(course.id);
        paintAllCards();
        refreshDashboard();
        const { error } = await client.from("favorites").delete()
          .eq("user_id", session.user.id).eq("course_id", course.id);
        if (error) {
          favoriteIds.add(course.id);
          paintAllCards();
          refreshDashboard();
          return toast(error.message);
        }
        toast(ui().removedFav);
        return;
      }
      favoriteIds.add(course.id);
      paintAllCards();
      refreshDashboard();
      const { error } = await client.from("favorites").upsert({
        user_id: session.user.id, course_id: course.id, course_url: course.url,
        course_title: course.title, track: course.track
      }, { onConflict: "user_id,course_id" });
      if (error) {
        favoriteIds.delete(course.id);
        paintAllCards();
        refreshDashboard();
        return toast(error.message);
      }
      await logActivity("favorite", course);
      toast(ui().savedToFav);
      return;
    }
    if (enrolledIds.has(course.id)) { toast(ui().alreadyAdded); return; }
    enrolledIds.add(course.id);
    paintAllCards();
    const { error } = await client.from("enrollments").upsert({
      user_id: session.user.id, course_id: course.id, course_url: course.url,
      course_title: course.title, track: course.track, status: "in_progress"
    }, { onConflict: "user_id,course_id" });
    if (error) {
      enrolledIds.delete(course.id);
      paintAllCards();
      return toast(error.message);
    }
    await logActivity("started", course);
    toast(ui().added);
  }

  /* The saved-courses list is a first-class part of the dashboard: the tile
     above it is a button, and every row can be opened or removed from here. */
  function openSavedList() {
    switchProfileTab("saved");
    const tile = $("#savedTile"), title = $("#savedSectionTitle"), panel = $("#savedCoursesPanel");
    if (tile) tile.setAttribute("aria-expanded", "true");
    const target = title || panel;
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
    [title, panel].forEach(node => {
      if (!node) return;
      node.classList.remove("is-flash");
      void node.offsetWidth;
      node.classList.add("is-flash");
      setTimeout(() => node.classList.remove("is-flash"), 1700);
    });
  }

  function renderSavedList(saved) {
    const list = $("#savedCoursesList");
    if (!list) return;
    list.innerHTML = saved.length ? saved.map(item => `
      <div class="account-course-row">
        <div><strong>${escapeHTML(item.course_title)}</strong><small>${escapeHTML(item.track || ui().courseFallback)}</small></div>
        <div class="account-form-actions">
          <a class="account-button" href="${escapeHTML(safeURL(item.course_url))}" target="_blank" rel="noopener">${ui().openCourse}${ARROW}</a>
          <button class="account-button secondary" type="button" data-unsave="${escapeHTML(item.course_id)}">${ui().remove}</button>
        </div>
      </div>`).join("") : `<div class="account-empty">${ui().emptySaved}</div>`;
    $$("[data-unsave]", list).forEach(button => button.addEventListener("click", () => removeSaved(Number(button.dataset.unsave))));
  }

  async function removeSaved(courseId) {
    if (!session || !Number.isFinite(courseId)) return;
    const { error } = await client.from("favorites").delete()
      .eq("user_id", session.user.id).eq("course_id", courseId);
    if (error) return toast(error.message);
    favoriteIds.delete(courseId);
    paintAllCards();
    await renderDashboard();
    toast(ui().removedSaved);
  }

  /* A save or a removal has to show up in the numbers at once, without a reload. */
  function refreshDashboard() {
    if (dashboardPage && dashboardPage.classList.contains("active")) renderDashboard();
  }

  function setStat(id, value, failed = false) {
    const stat = $(`#${id}`);
    stat.classList.toggle("stat-unavailable", failed);
    stat.textContent = failed ? ui().unavailable : value;
  }

  /* The owner marker: the pill with the role's word, and the line beside it.
     Both follow the reader's language. */
  function paintOwnerFlag() {
    const flag = $("#dashOwnerFlag");
    if (!flag) return;
    flag.hidden = !ownerRecord;
    if (!ownerRecord) return;
    $("#dashOwnerBadge").innerHTML = OWNER_BADGE(ownerWord(ownerRecord, "title"));
    const line = flag.querySelector(".owner-flag-text");
    if (line) line.textContent = ownerWord(ownerRecord, "note") || ui().ownerFlag;
  }

  async function renderDashboard() {
    if (!session) return;
    const userId = session.user.id;
    const render = ++dashboardRender;
    /* The dashboard used to say "Loading…" in four places while it waited.
       It now shows the shape of the rows that are coming, so a slow connection
       reads as "nearly there" instead of "nothing happened". */
    const skeletonRow = '<div class="dash-skeleton" aria-hidden="true"><span class="skeleton-block short"></span><span class="skeleton-block text"></span><span class="skeleton-block text medium"></span></div>';
    paintDashboardCopy();
    const loading = skeletonRow.repeat(2);
    const unavailable = message => `<div class="account-empty">${message} ${ui().retryAgain}</div>`;
    dashboardPage.setAttribute("aria-busy", "true");
    $("#dashGreeting").textContent = ui().loading;
    $("#dashOwnerFlag").hidden = true;
    for (const id of ["statStarted", "statCompleted", "statSaved", "statInterest"]) setStat(id, "—");
    for (const id of ["myCoursesList", "savedCoursesList", "recommendationsList"]) $(`#${id}`).innerHTML = loading;
    const editButton = $("#phEditBtn");
    if (editButton) { editButton.disabled = true; editButton.setAttribute("aria-expanded", "false"); }
    const [enrollments, favorites, interests, activity] = await Promise.all([
      readList("Enrollments", () => client.from("enrollments").select("course_id, course_url, course_title, track, status, updated_at").eq("user_id", userId).order("updated_at", { ascending: false })),
      readList("Favorites", () => client.from("favorites").select("course_id, course_url, course_title, track, created_at").eq("user_id", userId).order("created_at", { ascending: false })),
      readList("Interests", async () => ({ data: await getUserInterests() })),
      readList("Activity", () => client.from("activity_logs").select("event_type, track, course_url, created_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(100)),
      identityReady
    ]);
    if (render !== dashboardRender || session?.user.id !== userId) return;
    const { rows: enrolled } = enrollments, { rows: saved } = favorites;
    const { rows: manual } = interests, { rows: logs } = activity;
    const completed = enrolled.filter(x => x.status === "completed").length;
    $("#dashGreeting").textContent = profile?.display_name || ui().learner;
    paintOwnerFlag();
    setStat("statStarted", enrolled.length, enrollments.failed);
    setStat("statCompleted", completed, enrollments.failed);
    setStat("statSaved", saved.length, favorites.failed);
    const scores = new Map();
    manual.forEach(x => scores.set(x.interest_key, (scores.get(x.interest_key) || 0) + Number(x.weight || 5)));
    logs.forEach(x => {
      if (!x.track) return;
      const key = x.track.includes("artificial") ? "ai" : x.track.includes("cyber") ? "cybersecurity" : x.track.includes("program") ? "programming" : x.track.includes("english") ? "english" : null;
      if (key) scores.set(key, (scores.get(key) || 0) + (x.event_type === "started" || x.event_type === "completed" ? 3 : 1));
    });
    const top = [...scores.entries()].sort((a,b) => b[1]-a[1])[0]?.[0];
    setStat("statInterest", trackName(TRACKS.find(x => x[0] === top)) || ui().exploreFallback, interests.failed || activity.failed);
    if (favorites.failed) $("#savedCoursesList").innerHTML = unavailable(ui().failedSaved);
    else renderSavedList(saved);
    $("#myCoursesList").innerHTML = enrollments.failed ? unavailable(ui().failedCourses) : enrolled.length ? enrolled.map(item => `
      <div class="account-course-row">
        <div><strong>${escapeHTML(item.course_title)}</strong><small>${escapeHTML(item.track || ui().courseFallback)} · ${item.status === "completed" ? ui().completed : ui().inProgress}</small></div>
        <div class="account-form-actions">
          <a class="account-button" href="${escapeHTML(safeURL(item.course_url))}" target="_blank" rel="noopener">${ui().openCourse}${ARROW}</a>
          ${item.status !== "completed" ? `<button class="account-button primary" data-complete="${escapeHTML(item.course_url)}">${ui().markCompleted}</button>` : `<span class="account-chip">${ui().completed}</span>`}
        </div>
      </div>`).join("") : `<div class="account-empty">${ui().emptyCourses}</div>`;
    $("#recommendationsList").innerHTML = [enrollments, favorites, interests, activity].some(result => result.failed)
      ? unavailable(ui().failedRecs)
      : buildRecommendations(enrolled, saved, manual, logs);
    $$("[data-complete]", dashboardPage).forEach(button => button.addEventListener("click", () => markCompleted(button.dataset.complete, button)));
    if (editButton) { editButton.disabled = false; editButton.setAttribute("aria-expanded", "false"); }
    dashboardPage.removeAttribute("aria-busy");
    /* A rebuild means something changed: a save, a new interest, a language
       switch, a completed course. The dashboard moves in again so the change is
       visible instead of silently repainting. */
    replayMotion(dashboardPage, "is-refreshed");
  }

  /* Closing the editor puts the saved name back and leaves the sheet. */
  function cancelProfileEdit() {
    const nameInput = $("#profileName");
    if (nameInput) nameInput.value = profile?.display_name || "";
    closeProfileEditor();
  }

  function buildRecommendations(enrolled, saved, manual, logs) {
    const score = new Map();
    manual.forEach(x => score.set(x.interest_key, (score.get(x.interest_key) || 0) + Number(x.weight || 5)));
    logs.forEach(x => {
      const track = (x.track || "").toLowerCase();
      const key = track.includes("ai") ? "ai" : track.includes("cyber") ? "cybersecurity" : track.includes("program") ? "programming" : track.includes("english") ? "english" : null;
      if (key) score.set(key, (score.get(key) || 0) + (x.event_type === "started" ? 3 : 1));
    });
    const top = [...score.entries()].sort((a,b) => b[1]-a[1]).map(x=>x[0]);
    const existing = new Set([...enrolled, ...saved].map(x=>x.course_url));
    const localCourses = Array.isArray(window.FCU_COURSES) ? window.FCU_COURSES : [];
    const candidates = localCourses.filter(c => !existing.has(c.url) && (!top.length || top.some(t => (c.track || "").toLowerCase().includes(t) || t.includes((c.track || "").toLowerCase()))));
    const trackOf = c => trackName(TRACKS.find(t => t[0] === String(c.track || "").toLowerCase())) || c.track || ui().recommendedFallback;
    return candidates.slice(0,5).map(c=>`<div class="account-course-row"><div><strong>${escapeHTML((window.FCU_courseCopy ? window.FCU_courseCopy(c) : c).title)}</strong><small>${escapeHTML(trackOf(c))} · ${ui().suggested}</small></div><a class="account-button" href="${escapeHTML(safeURL(c.url))}" target="_blank" rel="noopener">${ui().explore}</a></div>`).join("") || `<div class="account-empty">${ui().emptyRecs}</div>`;
  }

  async function markCompleted(url, button) {
    /* The row says "Completed" the moment it is pressed; a failed write rebuilds
       the dashboard from the database, which puts the button back. */
    const row = button?.closest(".account-course-row");
    if (row) row.querySelector(".account-form-actions").innerHTML = `<span class="account-chip">${ui().completed}</span>`;
    const { error } = await client.from("enrollments").update({ status: "completed", completed_at: new Date().toISOString() })
      .eq("user_id", session.user.id).eq("course_url", url);
    if (error) { await renderDashboard(); return toast(error.message); }
    await client.from("activity_logs").insert({ user_id: session.user.id, event_type: "completed", course_url: url });
    await renderDashboard();
    toast(ui().completedToast);
  }

  async function saveProfile(event) {
    event.preventDefault();
    const display_name = $("#profileName").value.trim();
    if (!display_name) return toast(ui().nameNeeded);
    const { data, error } = await client.from("profiles").upsert({
      id: session.user.id, display_name, updated_at: new Date().toISOString()
    }).select().single();
    if (error) return toast(error.message);
    profile = data;
    closeProfileEditor();
    updateAccountButton();
    await renderDashboard();
    toast(ui().profileSaved);
  }

  async function signOut() {
    if (dashboardPage) dashboardPage.classList.add("is-leaving");
    const { error } = await client.auth.signOut();
    if (error) {
      if (dashboardPage) dashboardPage.classList.remove("is-leaving");
      return toast(error.message);
    }
    await afterMotion();
    if (dashboardPage) dashboardPage.classList.remove("is-leaving");
    applySession(null);
    if (typeof window.showPage === "function") window.showPage("home");
    toast(ui().signedOut);
  }

  function installCourseActions() {
    const addButtons = () => {
      $$(".course-card").forEach(card => {
        if ($(".account-favorite-btn", card)) return;
        const link = $(".course-link", card);
        if (!link) return;
        const actions = document.createElement("div");
        actions.className = "course-actions";
        const courseUrl = safeURL(link.getAttribute("href")) || "#";
        const t3 = authLang() === "ar" ? { open: "افتح الكورس", add: "أضف إلى كورساتي", added: TICK + " في كورساتي", save: "احفظ", saved: "محفوظ", saveTitle: "احفظ الكورس في المفضلة" } : { open: "Open course", add: "Add to My Courses", added: TICK + " In My Courses", save: "Save", saved: "Saved", saveTitle: "Save to your favorites" };
        actions.innerHTML = `<a class="account-button primary" data-open-course href="${escapeHTML(courseUrl)}" target="_blank" rel="noopener noreferrer">${t3.open}</a><button type="button" class="account-button secondary" data-start-course>${t3.add}</button><button type="button" class="account-favorite-btn" data-save-course aria-pressed="false" title="${t3.saveTitle}"><span class="fc-heart" aria-hidden="true"><span class="fc-off"><svg class="fc-heart-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.4 4.7 13a4.7 4.7 0 0 1 6.6-6.7l.7.7.7-.7A4.7 4.7 0 0 1 19.3 13z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span><span class="fc-on"><svg class="fc-heart-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.4 4.7 13a4.7 4.7 0 0 1 6.6-6.7l.7.7.7-.7A4.7 4.7 0 0 1 19.3 13z" fill="currentColor"/></svg></span></span><span class="fc-label"><span class="fc-off">${t3.save}</span><span class="fc-on">${t3.saved}</span></span></button>`;
        link.insertAdjacentElement("afterend", actions);
        $("[data-start-course]", actions).addEventListener("click", () => saveCourse(card, false));
        $("[data-save-course]", actions).addEventListener("click", () => saveCourse(card, true));
        paintCard(card);
      });
    };
    const grid = $("#courseGrid");
    if (!grid) return;
    new MutationObserver(addButtons).observe(grid, { childList: true, subtree: true });
    addButtons();
  }

  function installNavigation() {
    const nav = $('[data-account-action="open"]');
    nav?.addEventListener("click", showDashboard);
    const original = window.showPage;
    if (typeof original === "function") {
      window.showPage = function(page, keep) {
        if (page === "dashboard" && !session) { showDashboard(); return; }
        const result = original(page, keep);
        if (page === "dashboard") {
          ensureDashboard();
          dashboardPage.classList.add("active");
          $("#crumb").textContent = ui().crumb;
          updateAccountButton();
          return renderDashboard();
        }
        return result;
      };
    }
  }

  let clientStarted = false;

  function startClient() {
    if (clientStarted) return !!client;
    if (!window.supabase?.createClient) return false;
    clientStarted = true;
    client = window.supabase.createClient(window.FCU_SUPABASE_URL, window.FCU_SUPABASE_ANON_KEY);
    client.auth.onAuthStateChange((event, newSession) => {
      if (event === "INITIAL_SESSION") return; // getSession() handles the first check
      // Supabase may still hold its auth lock inside this callback.
      setTimeout(() => {
        applySession(newSession);
        if (event === "PASSWORD_RECOVERY") {
          pendingEmail = newSession?.user?.email || "";
          openModal("reset");
        }
      }, 0);
    });
    return true;
  }

  /* The Supabase library is fetched on demand (js/sdk.js). Anything that needs
     it - the account button, the modal, a dashboard visit - waits here rather
     than failing because it happened to be pressed early. */
  async function ensureClient() {
    if (client) return client;
    if (window.FCU_sdk) {
      try { await window.FCU_sdk.load(); }
      catch (error) { console.warn("Supabase library:", error.message); return null; }
    }
    if (!startClient()) return null;
    try { await refreshSession(); }
    catch (error) { console.warn("Session read:", error?.message || error); applySession(null); }
    return client;
  }

  async function requireClient() {
    if (client) return true;
    if (await ensureClient()) return true;
    toast(A("setupMissing"));
    return false;
  }

  async function init() {
    ensureDashboard();
    ensureModal();
    // Captured before the Supabase client runs, because it clears the URL fragment.
    const recoveryLanding = /[#&?]type=recovery\b/.test(location.hash + location.search);
    const linkError = /[#&?]error_description=/.test(location.hash);
    if (!configReady()) {
      console.warn("FCU: add Supabase URL and anon key in js/supabase-config.js");
      updateAccountButton();
      installNavigation();
      installCourseActions();
      return;
    }
    checkingSession = true;
    updateAccountButton();
    installNavigation();
    installCourseActions();
    /* Wait for the library. A device that has signed in before gets it at once;
       everyone else gets it on the first tap or after a moment of idle, so the
       catalog is never held up by an account feature nobody asked for yet. */
    const lib = await (window.FCU_sdk ? window.FCU_sdk.ready : Promise.resolve(window.supabase || null));
    if (!lib) {
      checkingSession = false;
      updateAccountButton();
      console.warn("FCU: the Supabase library did not load; accounts are unavailable in this visit.");
      return;
    }
    // An account action that was pressed early has already started the client.
    if (!startClient()) return;
    try { await refreshSession(); }
    catch (error) {
      console.warn("Session read:", error?.message || error);
      applySession(null);
    }
    if (recoveryLanding && session) {
      pendingEmail = session.user?.email || "";
      openModal("reset");
    } else if (recoveryLanding || linkError) {
      openModal("signin");
      $("#authError").textContent = ui().resetExpired;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

/* ===== accessibility pass 2026-12-18: name the sign-in dialog ===== */
(function () {
  function nameAccountDialog() {
    var m = document.getElementById("accountModal");
    if (!m || m.getAttribute("aria-labelledby")) return;
    var h = m.querySelector("h1, h2, h3");
    if (!h) return;
    if (!h.id) h.id = "accountModalTitle";
    m.setAttribute("aria-labelledby", h.id);
  }
  document.addEventListener("DOMContentLoaded", nameAccountDialog);
  window.addEventListener("load", nameAccountDialog);
  setTimeout(nameAccountDialog, 800);
  setTimeout(nameAccountDialog, 3000);
  var m = document.getElementById("accountModal");
  if (m && window.MutationObserver) new MutationObserver(nameAccountDialog).observe(m, { childList: true, subtree: true });
})();
