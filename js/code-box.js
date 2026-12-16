/* ============================================================
   FREE COURSES 4 U — animated code box
   Progressive enhancement for the signup confirmation step.

   It does not replace or re-implement any auth logic. The real
   #authCode input stays in the DOM with its id, value, maxlength,
   autocomplete and every handler account-system.js attached to it;
   this file only wraps it in a styled box and mirrors its value into
   animated digit slots. If anything here fails, the plain input stays
   visible and working exactly as before.
   ============================================================ */
(() => {
  "use strict";

  const MAX_DIGITS = 10;   // matches the input's maxlength
  const MIN_SLOTS = 8;     // Supabase MAILER_OTP_LENGTH for this project is 8
  const READY_AT = 8;

  const state = {
    field: null,
    box: null,
    input: null,
    slotsWrap: null,
    count: null,
    slots: [],
    flashTimer: 0,
    verifyTimer: 0,
    enterTimer: 0,
    lastLen: 0,
    lastAuto: ""
  };

  const digitsOf = value => String(value == null ? "" : value).replace(/\D+/g, "").slice(0, MAX_DIGITS);

  function makeSlot(index) {
    const slot = document.createElement("span");
    slot.className = "fcb-slot";
    slot.style.setProperty("--i", String(index));
    const digit = document.createElement("span");
    digit.className = "fcb-digit";
    slot.appendChild(digit);
    return slot;
  }

  function spawnSpark(slot) {
    const spark = document.createElement("span");
    spark.className = "fcb-spark";
    slot.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }

  function spawnDots(box) {
    for (let i = 0; i < 7; i += 1) {
      const dot = document.createElement("span");
      dot.className = "fcb-dot";
      dot.style.left = (6 + Math.random() * 88).toFixed(2) + "%";
      dot.style.top = (18 + Math.random() * 64).toFixed(2) + "%";
      dot.style.setProperty("--dx", (Math.random() * 44 - 22).toFixed(1) + "px");
      dot.style.setProperty("--dy", (-18 - Math.random() * 26).toFixed(1) + "px");
      dot.style.setProperty("--dur", (6 + Math.random() * 6).toFixed(2) + "s");
      dot.style.setProperty("--delay", (-Math.random() * 8).toFixed(2) + "s");
      box.appendChild(dot);
    }
  }

  function ensureSlots(count) {
    while (state.slots.length < count) {
      const slot = makeSlot(state.slots.length);
      state.slotsWrap.appendChild(slot);
      state.slots.push(slot);
    }
  }

  function burstRing() {
    const ring = state.box && state.box.querySelector(".fcb-ring");
    if (!ring) return;
    ring.classList.remove("go");
    void ring.offsetWidth;
    ring.classList.add("go");
  }

  function sync(animate) {
    if (!state.input) return;
    const raw = state.input.value;
    const value = digitsOf(raw);
    if (value !== raw) state.input.value = value;

    const len = value.length;
    ensureSlots(Math.max(MIN_SLOTS, len));

    state.slots.forEach((slot, index) => {
      const char = value[index] || "";
      const digit = slot.firstChild;
      if (digit && digit.textContent !== char) {
        digit.textContent = char;
        if (char && animate) {
          slot.classList.remove("pop");
          void slot.offsetWidth;
          slot.classList.add("pop");
          spawnSpark(slot);
        }
      }
      slot.classList.toggle("filled", Boolean(char));
      slot.classList.toggle("active", index === len);
    });

    if (state.count) {
      const total = Math.max(MIN_SLOTS, len);
      state.count.textContent = len + " / " + total + (total === 1 ? " digit" : " digits");
    }

    if (state.field) {
      state.field.dataset.state = len >= READY_AT ? "ready" : len ? "typing" : "idle";
      if (len >= READY_AT && state.lastLen >= 0 && state.lastLen < READY_AT) burstRing();
    }
    state.lastLen = len;
  }

  function flash(name, ms) {
    if (!state.field) return;
    window.clearTimeout(state.flashTimer);
    state.field.dataset.state = name;
    state.flashTimer = window.setTimeout(() => {
      state.lastLen = state.input ? digitsOf(state.input.value).length : 0;
      sync(false);
    }, ms || 800);
  }

  /* Clears the code (used when a new code is requested, or after a wrong one). */
  function reset() {
    if (!state.input) return;
    window.clearTimeout(state.flashTimer);
    window.clearTimeout(state.verifyTimer);
    state.input.value = "";
    state.lastLen = -1;
    state.lastAuto = "";
    sync(false);
    state.input.focus();
  }

  /* Wrong code: shake the box, then wipe the digits so the next try starts clean. */
  function reject() {
    if (!state.input) return;
    state.lastAuto = "";
    flash("error", 1000);
    window.setTimeout(() => {
      state.input.value = "";
      state.lastLen = -1;
      sync(false);
      state.input.focus();
    }, 520);
  }

  /* Submits on its own the moment the full code is in, without waiting for the button. */
  function maybeAutoSubmit() {
    if (!state.input || !state.field || state.field.hidden) return;
    const value = digitsOf(state.input.value);
    if (value.length !== READY_AT) return;
    if (state.lastAuto === value) return;
    if (state.field.dataset.state === "verifying") return;
    const submit = document.getElementById("authSubmit");
    if (!submit || submit.disabled) return;
    state.lastAuto = value;
    submit.click();
  }

  function build(field) {
    const input = field.querySelector("#authCode");
    if (!input || field.dataset.fcb === "ready") return false;

    const box = document.createElement("div");
    box.className = "fcb-box";
    box.innerHTML =
      '<span class="fcb-aura" aria-hidden="true"></span>' +
      '<span class="fcb-scan" aria-hidden="true"></span>' +
      '<span class="fcb-ring" aria-hidden="true"></span>' +
      '<span class="fcb-slots" aria-hidden="true"></span>';

    field.appendChild(box);
    box.appendChild(input);          // the same element, now inside the box
    input.classList.add("fcb-input");

    const foot = document.createElement("div");
    foot.className = "fcb-foot";
    foot.innerHTML = '<span class="fcb-count" aria-hidden="true">0 / 8 digits</span>' +
                     '<span class="fcb-hint">Type or paste the code from your email</span>';
    field.appendChild(foot);

    state.field = field;
    state.box = box;
    state.input = input;
    state.slotsWrap = box.querySelector(".fcb-slots");
    state.count = foot.querySelector(".fcb-count");
    state.slots = [];
    state.lastLen = -1;

    field.classList.add("code-field");
    field.dataset.state = "idle";
    field.dataset.fcb = "ready";     // switches the input to its invisible style

    ensureSlots(MIN_SLOTS);
    spawnDots(box);
    sync(false);

    input.addEventListener("input", () => {
      window.clearTimeout(state.verifyTimer);
      const error = document.getElementById("authError");
      if (error && error.textContent && !/sending|sent again|new code/i.test(error.textContent)) error.textContent = "";
      sync(true);
      maybeAutoSubmit();
    });
    state.slotsWrap.addEventListener("animationend", event => {
      if (event.animationName === "fcbPop") event.target.classList.remove("pop");
    });
    input.addEventListener("focus", () => field.classList.add("is-focused"));
    input.addEventListener("blur", () => {
      field.classList.remove("is-focused");
      state.slots.forEach(slot => slot.classList.remove("active"));
    });
    const resend = document.getElementById("resendCode");
    if (resend && !resend.dataset.fcbClear) {
      resend.dataset.fcbClear = "1";
      resend.addEventListener("click", () => reset());
    }
    box.addEventListener("mousedown", event => {
      if (event.target !== input) {
        event.preventDefault();
        input.focus();
      }
    });

    // Replay the staggered entrance whenever the confirm step is shown.
    const enterNow = () => {
      if (field.hidden) return;
      field.dataset.enter = "1";
      window.clearTimeout(state.enterTimer);
      state.enterTimer = window.setTimeout(() => { delete field.dataset.enter; }, 1100);
    };
    new MutationObserver(enterNow).observe(field, { attributes: true, attributeFilter: ["hidden"] });
    enterNow();
    return true;
  }

  function watchError(field) {
    const error = document.getElementById("authError");
    if (!error || error.dataset.fcbWatched) return;
    error.dataset.fcbWatched = "1";
    new MutationObserver(() => {
      const text = (error.textContent || "").trim();
      if (!text || field.hidden || /^sending/i.test(text)) return;
      /* A fresh-code note is a success message, not a failure, in either language. */
      if (/sent again|check your inbox|كود جديد|بص على الإيميل/i.test(text)) return;
      flash("error", 900);
    }).observe(error, { childList: true, characterData: true, subtree: true });
  }

  function watchSubmit() {
    const submit = document.getElementById("authSubmit");
    if (!submit || submit.dataset.fcbWatched) return;
    submit.dataset.fcbWatched = "1";
    submit.addEventListener("click", () => {
      if (!state.field || state.field.hidden) return;
      if (digitsOf(state.input.value).length < 6) return;
      state.field.dataset.state = "verifying";
      window.clearTimeout(state.verifyTimer);
      state.verifyTimer = window.setTimeout(() => {
        if (state.field.dataset.state === "verifying") {
          state.lastLen = digitsOf(state.input.value).length;
          sync(false);
        }
      }, 8000);
    });
  }

  function watchModal() {
    const modal = document.getElementById("accountModal");
    if (!modal || modal.dataset.fcbWatched) return;
    modal.dataset.fcbWatched = "1";
    new MutationObserver(() => {
      if (modal.classList.contains("open") || !state.field) return;
      window.clearTimeout(state.verifyTimer);
      state.lastLen = digitsOf(state.input.value).length;
      sync(false);
    }).observe(modal, { attributes: true, attributeFilter: ["class"] });
  }

  let bootObserver = null;

  function boot() {
    const field = document.getElementById("codeField");
    if (!field) return;
    if (field.dataset.fcb !== "ready" && !build(field)) return;
    watchError(field);
    watchSubmit();
    watchModal();
    const done = field.dataset.fcb === "ready" &&
      document.getElementById("accountModal") &&
      document.getElementById("authError") &&
      document.getElementById("authSubmit");
    if (done && bootObserver) {
      bootObserver.disconnect();
      bootObserver = null;
    }
  }

  function start() {
    boot();
    if (bootObserver) return;
    // The account modal is created the first time it is opened, so watch for it.
    bootObserver = new MutationObserver(boot);
    bootObserver.observe(document.body, { childList: true, subtree: true });
  }

  window.FCU_CODEBOX = { reset, reject, focus: () => { if (state.input) state.input.focus(); } };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
