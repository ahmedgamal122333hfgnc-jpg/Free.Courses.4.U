(() => {
  "use strict";

  const TRACKS = [
    ["ai", "Artificial Intelligence"],
    ["cybersecurity", "Cybersecurity"],
    ["programming", "Programming"],
    ["english", "English"],
    ["data-science", "Data Science"],
    ["web-development", "Web Development"],
    ["business", "Business"]
  ];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  /* The official owner badge. Who owns the project is kept in the
     public.site_owners table (readable, but only the dashboard can write it),
     so no personal account id is published in this file. */
  let ownerRecord = null;
  const OWNER_BADGE = title => `<span class="owner-badge"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 8.4l4.3 3.5L12 5l4.7 6.9L21 8.4 19.3 18.4H4.7L3 8.4z"/></svg>${escapeHTML(title || "Owner")}</span>`;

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
  let savedFlash = false;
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

  /* ---------- The photo: its framing, its editor, and opening it ----------
     The photo is not a framed picture on the card, it is a window onto one. The
     window keeps the soft feathered edge; inside it the photo can be moved and
     zoomed, and the framing he picks is kept on this device with the profile. */
  const CROP_DEFAULT = { x: 50, y: 50, z: 1 };
  let avatarCrop = { ...CROP_DEFAULT };
  const clampCrop = (value, low, high) => Math.min(high, Math.max(low, value));

  function cropStorageKey() {
    return session?.user?.id ? `fc-avatar-crop:${session.user.id}` : null;
  }

  /* The framing is kept on the account, in the user's own metadata, so it follows
     him from the phone to the laptop. The browser keeps a copy so the photo does
     not jump while the account is still loading. */
  function cropFromRecord(value) {
    if (!value || !Number.isFinite(Number(value.x)) || !Number.isFinite(Number(value.y))) return null;
    return {
      x: clampCrop(Number(value.x), 0, 100),
      y: clampCrop(Number(value.y), 0, 100),
      z: clampCrop(Number(value.z) || 1, 1, 2.6)
    };
  }

  function readLocalCrop() {
    const key = cropStorageKey();
    if (!key) return null;
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (error) { return null; }
  }

  function loadAvatarCrop() {
    avatarCrop = cropFromRecord(session?.user?.user_metadata?.avatar_framing)
      || cropFromRecord(readLocalCrop())
      || { ...CROP_DEFAULT };
  }

  async function storeAvatarCrop() {
    const framing = { x: avatarCrop.x, y: avatarCrop.y, z: avatarCrop.z };
    const key = cropStorageKey();
    if (key) { try { localStorage.setItem(key, JSON.stringify(framing)); } catch (error) { /* private mode */ } }
    if (!session || !client) return true;
    try {
      const { data, error } = await client.auth.updateUser({ data: { avatar_framing: framing } });
      if (error) throw error;
      if (data && data.user) session.user = data.user;
      else if (session.user) session.user.user_metadata = { ...(session.user.user_metadata || {}), avatar_framing: framing };
      return true;
    } catch (error) {
      toast("The photo framing is saved on this device only.");
      return false;
    }
  }

  function applyAvatarCrop() {
    const { x, y, z } = avatarCrop;
    $$(".ph-img, .ph-bloom").forEach(image => {
      image.style.objectPosition = `${x}% ${y}%`;
      image.style.transform = `scale(${z})`;
    });
    const crop = $("#phCropImg");
    if (crop) {
      crop.style.objectPosition = `${x}% ${y}%`;
      crop.style.transform = `scale(${z})`;
    }
    const zoom = $("#phZoom");
    if (zoom && Math.abs(Number(zoom.value) - z) > 0.001) zoom.value = String(z);
  }

  function openProfilePhoto() {
    const lightbox = $("#phLightbox"), image = $("#phLightImg");
    if (!lightbox || !image) return;
    image.src = profile?.avatar_url || AVATAR_FALLBACK;
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
  }

  function closeProfilePhoto() {
    const lightbox = $("#phLightbox");
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
  }

  function openProfileEditor() {
    const sheet = $("#phModal");
    if (!sheet) return;
    if (pendingAvatar && pendingAvatar.url) URL.revokeObjectURL(pendingAvatar.url);
    pendingAvatar = null;
    loadAvatarCrop();
    const photo = profile?.avatar_url || AVATAR_FALLBACK;
    $$("[data-avatar-preview]").forEach(preview => { preview.src = photo; preview.classList.remove("is-pending"); });
    const crop = $("#phCropImg");
    if (crop) crop.src = photo;
    const name = $("#profileName");
    if (name) name.value = profile?.display_name || "";
    const mail = $("#phEmail");
    if (mail) mail.textContent = session?.user?.email || "";
    const remove = $("#profilePhotoRemove");
    if (remove) remove.hidden = !profile?.avatar_url;
    setAvatarNote(AVATAR_HINT);
    applyAvatarCrop();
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

  /* Drag the photo inside its window, or pull the zoom. Nothing is saved until
     he presses Save, so Cancel puts the framing he had back. */
  function wireCropDrag() {
    const stage = $("#phCropStage");
    if (!stage) return;
    let dragging = false, startX = 0, startY = 0, fromX = 0, fromY = 0;
    stage.addEventListener("pointerdown", event => {
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      fromX = avatarCrop.x;
      fromY = avatarCrop.y;
      if (stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
      event.preventDefault();
    });
    stage.addEventListener("pointermove", event => {
      if (!dragging) return;
      const box = stage.getBoundingClientRect();
      if (!box.width || !box.height) return;
      avatarCrop.x = clampCrop(fromX - ((event.clientX - startX) / box.width) * 100, 0, 100);
      avatarCrop.y = clampCrop(fromY - ((event.clientY - startY) / box.height) * 100, 0, 100);
      applyAvatarCrop();
      event.preventDefault();
    });
    const stop = () => { dragging = false; stage.classList.remove("is-dragging"); };
    stage.addEventListener("pointerup", stop);
    stage.addEventListener("pointercancel", stop);
    stage.addEventListener("pointerleave", stop);
    $("#phZoom")?.addEventListener("input", event => {
      avatarCrop.z = clampCrop(Number(event.target.value) || 1, 1, 2.6);
      applyAvatarCrop();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      closeProfilePhoto();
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
        <button class="ph-photo" id="phPhotoBtn" type="button" aria-label="Open your profile photo">
          <img class="ph-bloom" data-avatar-preview src="${AVATAR_FALLBACK}" alt="" aria-hidden="true">
          <span class="ph-frame"><img class="ph-img" data-avatar-preview src="${AVATAR_FALLBACK}" alt="Your profile photo"></span>
        </button>
        <div class="ph-who">
          <div class="ph-nameline">
            <h1 id="dashGreeting">Your learning journey.</h1>
            <span class="owner-flag" id="dashOwnerFlag" hidden>
              <span id="dashOwnerBadge"></span>
              <span class="owner-flag-text">Official owner of Ardisce</span>
            </span>
          </div>
          <p class="ph-bio">Track your courses, save opportunities for later, and discover learning paths shaped around your interests.</p>
          <div class="ph-stats">
            <div class="ph-stat"><b id="statStarted">—</b><span>Courses</span></div>
            <button class="ph-stat is-actionable" type="button" id="savedTile" aria-controls="savedCoursesPanel" aria-expanded="false"><b id="statSaved">—</b><span>Saved</span></button>
            <div class="ph-stat"><b id="statCompleted">—</b><span>Completed</span></div>
            <div class="ph-stat"><b id="statInterest">—</b><span>Top interest</span></div>
          </div>
        </div>
        <div class="ph-actions">
          <button class="account-button ph-edit" id="phEditBtn" type="button">Edit profile</button>
        </div>
      </div>
      <div class="profile-tabs" role="tablist">
        <button class="profile-tab is-on" type="button" data-ptab="courses" role="tab" aria-selected="true">Courses</button>
        <button class="profile-tab" type="button" data-ptab="saved" role="tab" aria-selected="false">Saved</button>
      </div>
      <div class="ptab-panel" id="ptab-courses">
      <div class="account-section-title"><div><div class="account-auth-kicker">CONTINUE LEARNING</div><h2>My courses</h2></div></div>
      <div class="account-panel"><div class="account-list" id="myCoursesList"></div></div>
      <div class="account-section-title"><div><div class="account-auth-kicker">PICKED FOR YOU</div><h2>Recommended courses</h2></div></div>
      <div class="account-panel"><div class="account-list" id="recommendationsList"></div></div>
      </div>
      <div class="ptab-panel" id="ptab-saved" hidden>
      <div class="account-section-title" id="savedSectionTitle"><div><div class="account-auth-kicker">SAVED FOR LATER</div><h2>Saved courses</h2></div></div>
      <div class="account-panel" id="savedCoursesPanel"><div class="account-list" id="savedCoursesList"></div></div>
      </div>
      <div class="ph-modal" id="phModal" hidden>
        <div class="ph-modal-card" role="dialog" aria-modal="true" aria-label="Edit profile">
          <form id="profileForm" class="ph-form">
            <div class="ph-modal-head">
              <button class="ph-modal-x" id="phModalClose" type="button" aria-label="Close">&#10005;</button>
              <h2>Edit profile</h2>
              <button class="ph-save" id="profileSaveBtn" type="submit">Save</button>
            </div>
            <div class="ph-body">
              <div class="ph-photo-block" id="profilePhotoRow">
                <div class="ph-crop-stage" id="phCropStage">
                  <img class="ph-crop-img" id="phCropImg" src="${AVATAR_FALLBACK}" alt="Your profile photo">
                </div>
                <div class="ph-photo-actions">
                  <input id="profilePhotoInput" type="file" accept="image/*" hidden>
                  <button class="ph-textbtn" id="profilePhotoPick" type="button">Change photo</button>
                  <span class="ph-sep" aria-hidden="true">&#183;</span>
                  <button class="ph-textbtn" id="profilePhotoRemove" type="button" hidden>Remove</button>
                </div>
                <label class="ph-range"><span>Framing</span><input type="range" id="phZoom" min="1" max="2.6" step="0.01" value="1"></label>
                <small class="profile-photo-hint" id="profilePhotoHint" role="status">${AVATAR_HINT}</small>
              </div>
              <div class="ph-fields">
                <label class="ph-field"><span>Display name</span><input id="profileName" maxlength="60" autocomplete="name" placeholder="Your name"></label>
                <div class="ph-field is-static"><span>Email</span><p id="phEmail"></p></div>
              </div>
              <div class="ph-rows">
                <button class="ph-row" id="changePasswordBtn" type="button"><span>Password</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
                <button class="ph-row" id="interestsBtn" type="button"><span>Interests</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
                <button class="ph-row danger" id="signOutBtn" type="button"><span>Sign out</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div class="ph-lightbox" id="phLightbox" hidden><img id="phLightImg" alt="Your profile photo"></div>`;
    const footer = $(".footer");
    main.insertBefore(dashboardPage, footer || null);
    $("#phEditBtn")?.addEventListener("click", openProfileEditor);
    $("#phPhotoBtn")?.addEventListener("click", openProfilePhoto);
    $("#phModalClose")?.addEventListener("click", cancelProfileEdit);
    $("#profileCancelBtn")?.addEventListener("click", cancelProfileEdit);
    $("#phLightbox")?.addEventListener("click", closeProfilePhoto);
    $("#profileForm")?.addEventListener("submit", saveProfile);
    $("#changePasswordBtn")?.addEventListener("click", () => { closeProfileEditor(); openModal("reset"); });
    $("#interestsBtn")?.addEventListener("click", () => { closeProfileEditor(); openInterests(); });
    $("#signOutBtn")?.addEventListener("click", () => { closeProfileEditor(); signOut(); });
    document.querySelectorAll("[data-ptab]").forEach(btn => {
      btn.addEventListener("click", () => switchProfileTab(btn.dataset.ptab));
    });
    $("#savedTile")?.addEventListener("click", openSavedList);
    wireProfilePhoto();
    wireCropDrag();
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
      setupMissing: "Supabase setup is not complete yet. Follow SETUP.md first."
    },
    ar: {
      kicker: "فري كورسز ٤ يو · دخول الأعضاء",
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
      phPassword: "الباسورد بتاعك",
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
        toast("Your password has been updated. You are signed in.");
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
        toast("Email confirmed. Welcome!");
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
      let result;
      if (mode === "signup") {
        result = await client.auth.signUp({
          email, password,
          options: { data: { display_name: name }, emailRedirectTo: location.origin + location.pathname }
        });
      } else {
        result = await client.auth.signInWithPassword({ email, password });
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
        toast(mode === "signup" ? "Welcome! Your account is ready." : "Signed in successfully.");
      }
    } catch (error) {
      $("#authError").textContent = describeAuthError(error);
    } finally {
      button.disabled = false;
    }
  }

  async function resetPassword() {
    if (!(await requireClient())) return;
    const email = $("#authEmail").value.trim();
    if (!email) { $("#authError").textContent = A("errNeedEmail"); return; }
    $("#authError").textContent = A("sending");
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: location.origin + location.pathname
    });
    $("#authError").textContent = error ? error.message : A("resetSent");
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
        button.textContent = "Resend the email (" + left + "s)";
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
    const { error } = await client.auth.resend({ type: "signup", email: target });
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
      const { data, error } = await client.from("site_owners").select("user_id, title").eq("user_id", userId).maybeSingle();
      if (error) { console.warn("Owner read:", error.message); return null; }
      return data || null;
    } catch (e) {
      console.warn("Owner read:", e?.message || e);
      return null;
    }
  }

  async function loadProfile(user) {
    const fallback = { id: user.id, display_name: user.user_metadata?.display_name || user.email?.split("@")[0] || "Learner", avatar_url: null };
    try {
      const { data, error } = await client.from("profiles")
        .select("id, display_name, avatar_url")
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

  function updateAccountButton() {
    const label = $("[data-account-label]");
    /* Before the library has arrived there is nothing to check yet, so the
       button keeps its ordinary label instead of saying "Checking…" while it
       waits. */
    if (label) label.textContent = checkingSession && client ? "Checking your account…" : session ? (profile?.display_name || "My dashboard") : "Sign in / Create account";
    const nav = $('[data-account-action="open"]');
    if (nav) nav.classList.toggle("active", !!session && $("#page-dashboard")?.classList.contains("active"));
  }

  function showDashboard() {
    if (checkingSession) { pendingAccountOpen = true; return; }
    if (!session) { openModal("signin"); return; }
    ensureDashboard();
    if (typeof window.showPage === "function") return window.showPage("dashboard");
    dashboardPage.classList.add("active");
    $("#crumb").textContent = "My Dashboard";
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
      toast("Couldn't load your interests. Try again.");
      return;
    }
    const chosen = new Set(existing.map(x => x.interest_key));
    const panel = document.createElement("div");
    panel.className = "account-modal open";
    panel.id = "interestModal";
    panel.innerHTML = `<div class="account-auth-card">
      <button class="account-auth-close" type="button" aria-label="Close">×</button>
      <div class="account-auth-kicker">PERSONALIZE YOUR LEARNING</div>
      <h2>What are you interested in?</h2>
      <p>Choose a few topics. Your activity can also influence recommendations over time.</p>
      <div class="account-interest-list">${TRACKS.map(([key,label]) => `<label class="account-interest"><input type="checkbox" value="${key}" ${chosen.has(key) ? "checked" : ""}>${label}</label>`).join("")}</div>
      <div class="account-auth-error" id="interestError"></div>
      <button class="account-button primary" id="saveInterests" style="width:100%">Save interests</button>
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
      toast("Your interests have been updated.");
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
    const title = $("h3", card)?.textContent?.trim() || "Course";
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
      saveButton.title = saved ? "Remove from your favorites" : "Save to your favorites";
    }
    const startButton = $("[data-start-course]", card);
    if (startButton) {
      const enrolled = id !== null && enrolledIds.has(id);
      startButton.classList.toggle("enrolled", enrolled);
      startButton.textContent = enrolled ? "\u2713 In My Courses" : "Add to My Courses";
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
    if (!course.id) return toast("Could not read this course. Refresh the page and try again.");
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
        toast("Removed from your favorites.");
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
      toast("Saved to your favorites.");
      return;
    }
    if (enrolledIds.has(course.id)) { toast("This course is already in My Courses."); return; }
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
    toast("Course added to My Courses.");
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
        <div><strong>${escapeHTML(item.course_title)}</strong><small>${escapeHTML(item.track || "Course")}</small></div>
        <div class="account-form-actions">
          <a class="account-button" href="${escapeHTML(item.course_url)}" target="_blank" rel="noopener">Open course ↗</a>
          <button class="account-button secondary" type="button" data-unsave="${escapeHTML(item.course_id)}">Remove</button>
        </div>
      </div>`).join("") : `<div class="account-empty">No saved courses yet. Press “Save” on any course card and it will show up here.</div>`;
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
    toast("Removed from your saved courses.");
  }

  /* A save or a removal has to show up in the numbers at once, without a reload. */
  function refreshDashboard() {
    if (dashboardPage && dashboardPage.classList.contains("active")) renderDashboard();
  }

  function setStat(id, value, failed = false) {
    const stat = $(`#${id}`);
    stat.classList.toggle("stat-unavailable", failed);
    stat.textContent = failed ? "Unavailable" : value;
  }

  async function renderDashboard() {
    if (!session) return;
    if (pendingAvatar && pendingAvatar.url) URL.revokeObjectURL(pendingAvatar.url);
    pendingAvatar = null; // an unsaved photo is dropped when the panel is rebuilt
    const userId = session.user.id;
    const render = ++dashboardRender;
    /* The dashboard used to say "Loading…" in four places while it waited.
       It now shows the shape of the rows that are coming, so a slow connection
       reads as "nearly there" instead of "nothing happened". */
    const skeletonRow = '<div class="dash-skeleton" aria-hidden="true"><span class="skeleton-block short"></span><span class="skeleton-block text"></span><span class="skeleton-block text medium"></span></div>';
    const loading = skeletonRow.repeat(2);
    const unavailable = message => `<div class="account-empty">${message} Try opening the dashboard again.</div>`;
    dashboardPage.setAttribute("aria-busy", "true");
    $("#dashGreeting").textContent = "Loading your dashboard…";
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
    $("#dashGreeting").textContent = profile?.display_name || "Learner";
    const ownerFlag = $("#dashOwnerFlag");
    if (ownerFlag) {
      ownerFlag.hidden = !ownerRecord;
      if (ownerRecord) $("#dashOwnerBadge").innerHTML = OWNER_BADGE(ownerRecord.title);
    }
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
    setStat("statInterest", TRACKS.find(x => x[0] === top)?.[1] || "Explore", interests.failed || activity.failed);
    if (favorites.failed) $("#savedCoursesList").innerHTML = unavailable("Couldn't load your saved courses.");
    else renderSavedList(saved);
    $("#myCoursesList").innerHTML = enrollments.failed ? unavailable("Couldn't load your courses.") : enrolled.length ? enrolled.map(item => `
      <div class="account-course-row">
        <div><strong>${escapeHTML(item.course_title)}</strong><small>${escapeHTML(item.track || "Course")} · ${item.status === "completed" ? "Completed" : "In progress"}</small></div>
        <div class="account-form-actions">
          <a class="account-button" href="${escapeHTML(item.course_url)}" target="_blank" rel="noopener">Open course ↗</a>
          ${item.status !== "completed" ? `<button class="account-button primary" data-complete="${escapeHTML(item.course_url)}">Mark completed</button>` : `<span class="account-chip">Completed</span>`}
        </div>
      </div>`).join("") : `<div class="account-empty">You haven't started a course yet. Browse the library and press “Add to My Courses”.</div>`;
    $("#recommendationsList").innerHTML = [enrollments, favorites, interests, activity].some(result => result.failed)
      ? unavailable("Couldn't load your recommendations.")
      : buildRecommendations(enrolled, saved, manual, logs);
    $$("[data-complete]", dashboardPage).forEach(button => button.addEventListener("click", () => markCompleted(button.dataset.complete, button)));
    const photo = profile?.avatar_url || AVATAR_FALLBACK;
    $$(".ph-img, .ph-bloom").forEach(image => { image.src = photo; });
    loadAvatarCrop();
    applyAvatarCrop();
    if (editButton) { editButton.disabled = false; editButton.setAttribute("aria-expanded", "false"); }
    dashboardPage.removeAttribute("aria-busy");
    /* A rebuild means something changed: a save, a new interest, a language
       switch, a completed course. The dashboard moves in again so the change is
       visible instead of silently repainting. */
    replayMotion(dashboardPage, "is-refreshed");
    if (savedFlash) { savedFlash = false; replayMotion($("#phPhotoBtn"), "is-saved"); }
  }

  /* Closing the editor drops an unsaved photo and puts the saved details back. */
  function cancelProfileEdit() {
    if (pendingAvatar && pendingAvatar.url) URL.revokeObjectURL(pendingAvatar.url);
    pendingAvatar = null;
    const saved = profile?.avatar_url || AVATAR_FALLBACK;
    $$("[data-avatar-preview]").forEach(preview => { preview.src = saved; preview.classList.remove("is-pending"); });
    const removeButton = $("#profilePhotoRemove");
    if (removeButton) removeButton.hidden = !profile?.avatar_url;
    const nameInput = $("#profileName");
    if (nameInput) nameInput.value = profile?.display_name || "";
    setAvatarNote(AVATAR_HINT);
    loadAvatarCrop();
    applyAvatarCrop();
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
    return candidates.slice(0,5).map(c=>`<div class="account-course-row"><div><strong>${escapeHTML((window.FCU_courseCopy ? window.FCU_courseCopy(c) : c).title)}</strong><small>${escapeHTML(c.track || "Recommended")} · Suggested from your interests</small></div><a class="account-button" href="${escapeHTML(c.url)}" target="_blank" rel="noopener">Explore ↗</a></div>`).join("") || `<div class="account-empty">Choose your interests and explore the course library. Recommendations will improve as you interact with courses.</div>`;
  }

  async function markCompleted(url, button) {
    /* The row says "Completed" the moment it is pressed; a failed write rebuilds
       the dashboard from the database, which puts the button back. */
    const row = button?.closest(".account-course-row");
    if (row) row.querySelector(".account-form-actions").innerHTML = '<span class="account-chip">Completed</span>';
    const { error } = await client.from("enrollments").update({ status: "completed", completed_at: new Date().toISOString() })
      .eq("user_id", session.user.id).eq("course_url", url);
    if (error) { await renderDashboard(); return toast(error.message); }
    await client.from("activity_logs").insert({ user_id: session.user.id, event_type: "completed", course_url: url });
    await renderDashboard();
    toast("Course marked as completed.");
  }

  async function saveProfile(event) {
    event.preventDefault();
    const display_name = $("#profileName").value.trim();
    if (!display_name) return toast("Please enter your name.");
    const saveButton = $("#profileSaveBtn");
    const previousAvatar = profile?.avatar_url || null;
    let avatar_url = previousAvatar;
    if (pendingAvatar) {
      if (pendingAvatar.removed) {
        avatar_url = null;
      } else {
        if (saveButton) { saveButton.disabled = true; saveButton.textContent = "Uploading…"; }
        setAvatarNote("Uploading your photo…", "busy");
        try {
          avatar_url = await uploadAvatar(pendingAvatar.blob);
        } catch (error) {
          setAvatarNote(error.message || "The photo could not be uploaded. Try again.", "error");
          toast("Photo upload failed. Your profile was not changed.");
          return;
        } finally {
          if (saveButton) { saveButton.disabled = false; saveButton.textContent = "Save"; }
        }
      }
    }
    const { data, error } = await client.from("profiles").upsert({
      id: session.user.id, display_name, avatar_url, updated_at: new Date().toISOString()
    }).select().single();
    if (error) {
      setAvatarNote(error.message, "error");
      return toast(error.message);
    }
    if (previousAvatar && previousAvatar !== avatar_url) removeStoredAvatar(previousAvatar);
    if (pendingAvatar?.url) URL.revokeObjectURL(pendingAvatar.url);
    profile = data;
    pendingAvatar = null;
    if (!avatar_url) avatarCrop = { ...CROP_DEFAULT };
    await storeAvatarCrop();
    closeProfileEditor();
    updateAccountButton();
    savedFlash = true;
    await renderDashboard();
    toast("Profile updated.");
  }

  /* ---------- Profile photo: pick from device, preview, upload with the profile ----------
     The browser centre-crops the photo to a square, scales it to 512 px and compresses it.
     The result is uploaded to the public "avatars" bucket inside the user's own folder, and
     only the public address of that file is saved in profiles.avatar_url. */
  const AVATAR_FALLBACK = "assets/images/default-avatar.svg";
  const AVATAR_BUCKET = "avatars";
  const AVATAR_MAX_FILE = 8 * 1024 * 1024;
  const AVATAR_MAX_UPLOAD = 600 * 1024;
  const AVATAR_HINT = "Pick a photo from your device. It is cropped square and shrunk before it is saved.";
  let pendingAvatar = null; // { blob, url } once a photo is picked, or { removed: true }

  function humanSize(bytes) {
    return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function setAvatarNote(message, kind) {
    const hint = $("#profilePhotoHint");
    if (!hint) return;
    hint.textContent = message;
    hint.className = `profile-photo-hint${kind ? ` is-${kind}` : ""}`;
  }

  function decodeImageElement(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
      image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That image could not be read. Try a different file.")); };
      image.src = url;
    });
  }

  function decodeImage(file) {
    if (typeof createImageBitmap === "function") {
      return createImageBitmap(file).catch(() => decodeImageElement(file));
    }
    return decodeImageElement(file);
  }

  function avatarMimeType() {
    const probe = document.createElement("canvas");
    probe.width = probe.height = 1;
    return probe.toDataURL("image/webp").startsWith("data:image/webp") ? "image/webp" : "image/jpeg";
  }

  // Centre-crop to a square the way the round avatar shows it, then scale down.
  function squareCanvas(source, maxSide, type) {
    const width = source.width || source.naturalWidth || 0;
    const height = source.height || source.naturalHeight || 0;
    const side = Math.min(width, height);
    if (!side) throw new Error("That image looks empty. Try a different file.");
    const out = Math.min(maxSide, side);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = out;
    const ctx = canvas.getContext("2d");
    if (type === "image/jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, out, out); }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, (width - side) / 2, (height - side) / 2, side, side, 0, 0, out, out);
    return canvas;
  }

  function dataUrlToBlob(url) {
    const parts = url.split(",");
    const type = (parts[0].match(/data:([^;]+)/) || [])[1] || "image/webp";
    const binary = atob(parts[1] || "");
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type });
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(resolve => {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(blob => resolve(blob), type, quality);
      } else {
        resolve(dataUrlToBlob(canvas.toDataURL(type, quality)));
      }
    });
  }

  async function compressAvatar(source) {
    const type = avatarMimeType();
    for (const side of [512, 384, 256]) {
      const canvas = squareCanvas(source, side, type);
      for (const quality of [0.9, 0.82, 0.72, 0.6]) {
        const blob = await canvasToBlob(canvas, type, quality);
        if (blob && blob.size <= AVATAR_MAX_UPLOAD) return blob;
      }
    }
    throw new Error("That photo is too detailed to save. Try a smaller or simpler one.");
  }

  function avatarUploadError(error) {
    const message = String((error && error.message) || "");
    if (/bucket not found/i.test(message)) return "Photo uploads are not set up on this site yet. Please tell the site owner.";
    if (/row-level security|not allowed|permission/i.test(message)) return "That photo could not be uploaded. Sign out and back in, then try again.";
    if (/too large|maximum allowed size/i.test(message)) return "That photo is too large. Choose a smaller one.";
    return message || "The photo could not be uploaded. Try again.";
  }

  async function uploadAvatar(blob) {
    const extension = blob.type === "image/png" ? "png" : blob.type === "image/jpeg" ? "jpg" : "webp";
    const path = `${session.user.id}/avatar-${Date.now()}.${extension}`;
    const { error } = await client.storage.from(AVATAR_BUCKET).upload(path, blob, {
      contentType: blob.type || "image/webp",
      cacheControl: "3600",
      upsert: false
    });
    if (error) throw new Error(avatarUploadError(error));
    const { data } = client.storage.from(AVATAR_BUCKET).getPublicUrl(path);
    if (!data || !data.publicUrl) throw new Error("The photo uploaded but its address could not be read. Try again.");
    return data.publicUrl;
  }

  // Replacing a photo leaves the old file behind; removing it is best effort only.
  function removeStoredAvatar(url) {
    try {
      const base = client.storage.from(AVATAR_BUCKET).getPublicUrl("").data?.publicUrl || "";
      if (!base || !url || !url.startsWith(base)) return;
      const path = decodeURIComponent(url.slice(base.length).split("?")[0]);
      if (!path) return;
      client.storage.from(AVATAR_BUCKET).remove([path]).catch(() => {});
    } catch (error) {
      /* the old file is only a leftover, nothing to report */
    }
  }

  async function handleAvatarFile(file) {
    if (!file) return;
    const button = $("#profilePhotoBtn");
    const input = $("#profilePhotoInput");
    if (!file.type || !file.type.startsWith("image/")) {
      setAvatarNote("That file is not an image. Choose a JPG, PNG, WebP or GIF.", "error");
      if (input) input.value = "";
      return;
    }
    if (file.size > AVATAR_MAX_FILE) {
      setAvatarNote(`That image is ${humanSize(file.size)}. Please choose one under 8 MB.`, "error");
      if (input) input.value = "";
      return;
    }
    button?.classList.add("is-busy");
    setAvatarNote("Preparing your photo…", "busy");
    try {
      const source = await decodeImage(file);
      const blob = await compressAvatar(source);
      if (pendingAvatar && pendingAvatar.url) URL.revokeObjectURL(pendingAvatar.url);
      pendingAvatar = { blob, url: URL.createObjectURL(blob) };
      $$("[data-avatar-preview]").forEach(preview => {
        preview.src = pendingAvatar.url;
        preview.classList.remove("is-pending");
        void preview.offsetWidth;
        preview.classList.add("is-pending");
      });
      const removeButton = $("#profilePhotoRemove");
      if (removeButton) removeButton.hidden = false;
      setAvatarNote(`Photo ready (${humanSize(blob.size)}). Press “Save profile” to keep it.`, "ok");
    } catch (error) {
      setAvatarNote(error.message || "That photo could not be used.", "error");
    } finally {
      button?.classList.remove("is-busy");
      if (input) input.value = "";
    }
  }

  function wireProfilePhoto() {
    const row = $("#profilePhotoRow");
    const input = $("#profilePhotoInput");
    if (!row || !input) return;
    const open = () => input.click();
    $("#profilePhotoPick")?.addEventListener("click", open);
    $("#profilePhotoBtn")?.addEventListener("click", open);
    input.addEventListener("change", event => handleAvatarFile(event.target.files && event.target.files[0]));
    $("#profilePhotoRemove")?.addEventListener("click", () => {
      if (pendingAvatar && pendingAvatar.url) URL.revokeObjectURL(pendingAvatar.url);
      pendingAvatar = { removed: true };
      $$("[data-avatar-preview]").forEach(preview => { preview.src = AVATAR_FALLBACK; preview.classList.remove("is-pending"); });
      const removeButton = $("#profilePhotoRemove");
      if (removeButton) removeButton.hidden = true;
      setAvatarNote("Photo removed. Press “Save profile” to confirm.", "busy");
    });
    ["dragenter", "dragover"].forEach(type => row.addEventListener(type, event => {
      event.preventDefault();
      row.classList.add("is-dragging");
    }));
    ["dragleave", "dragend"].forEach(type => row.addEventListener(type, event => {
      event.preventDefault();
      row.classList.remove("is-dragging");
    }));
    row.addEventListener("drop", event => {
      event.preventDefault();
      row.classList.remove("is-dragging");
      handleAvatarFile(event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]);
    });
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
    toast("Signed out.");
  }

  function installCourseActions() {
    const addButtons = () => {
      $$(".course-card").forEach(card => {
        if ($(".account-favorite-btn", card)) return;
        const link = $(".course-link", card);
        if (!link) return;
        const actions = document.createElement("div");
        actions.className = "course-actions";
        const courseUrl = link.getAttribute("href") || "#";
        actions.innerHTML = `<a class="account-button primary" data-open-course href="${courseUrl}" target="_blank" rel="noopener noreferrer">Open course</a><button type="button" class="account-button secondary" data-start-course>Add to My Courses</button><button type="button" class="account-favorite-btn" data-save-course aria-pressed="false" title="Save to your favorites"><span class="fc-heart" aria-hidden="true"><span class="fc-off">\u2661</span><span class="fc-on">\u2665</span></span><span class="fc-label"><span class="fc-off">Save</span><span class="fc-on">Saved</span></span></button>`;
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
          $("#crumb").textContent = "My Dashboard";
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
      $("#authError").textContent = "That password reset link has expired or was already used. Enter your email and request a new one.";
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
