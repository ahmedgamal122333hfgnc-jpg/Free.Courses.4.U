/* FREE COURSES 4 U — the Supabase library, loaded only when it is needed.
   The library is about 100 KB and used to be a plain <script> on both pages, so
   every visitor downloaded and parsed it before the site finished loading, even
   the ones who never sign in.

   Now:
   - a visitor who already has a session on this device (or arrives from a
     password-reset link) loads it straight away, so nothing about signing in
     changes for them;
   - everyone else loads it on the first sign of interest: a tap or a key press,
     or two and a half seconds of an idle page, whichever comes first.
   Either way it is fetched once, with a hard timeout so a slow or blocked CDN
   can never hold the page up. If it never arrives, the site still works: the
   catalog, the player and the offline shell do not depend on it. */
(function () {
  "use strict";
  var SRC = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js";
  var INTEGRITY = "sha384-FwcSWLQVADltHPNUvAcFYVAWQOxfo21+ooyn1d4/w2k41CctUzs4Fn9o3nO11RE7";
  var LOAD_TIMEOUT = 9000;
  var IDLE_DELAY = 2500;

  var inflight = null;

  function projectRef() {
    return String(window.FCU_SUPABASE_URL || "").replace(/^https?:\/\//, "").split(".")[0];
  }

  /* Has this device signed in before? Supabase keeps its session in
     localStorage under "sb-<project>-auth-token", so the answer is available
     before the library is. */
  function hasStoredSession() {
    try {
      var ref = projectRef();
      if (ref) {
        for (var i = 0; i < localStorage.length; i++) {
          var key = localStorage.key(i);
          if (key && key.indexOf("sb-") === 0 && key.indexOf(ref) !== -1) return true;
        }
      }
    } catch (e) { /* private mode: fall through to the URL check */ }
    return /[#&?](type=recovery|access_token=|error_description=)/.test(location.hash + location.search);
  }

  function ready() {
    return !!(window.supabase && window.supabase.createClient);
  }

  function load() {
    if (ready()) return Promise.resolve(window.supabase);
    if (inflight) return inflight;
    inflight = new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error("Supabase library did not arrive in time"));
      }, LOAD_TIMEOUT);
      var script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.integrity = INTEGRITY;
      script.onload = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (ready()) resolve(window.supabase);
        else reject(new Error("Supabase library loaded but is not usable"));
      };
      script.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(new Error("Supabase library could not be fetched"));
      };
      document.head.appendChild(script);
    }).catch(function (error) {
      inflight = null; // a later attempt may still succeed
      throw error;
    });
    return inflight;
  }

  /* Never rejects: it resolves with the library, or with null when it could not
     be loaded, so a page can carry on either way. */
  var whenReady = (function () {
    if (ready()) return Promise.resolve(window.supabase);
    if (hasStoredSession()) return load().catch(function () { return null; });
    return new Promise(function (resolve) {
      var started = false;
      function start() {
        if (started) return;
        started = true;
        clearTimeout(timer);
        load().then(resolve, function () { resolve(null); });
      }
      var timer = setTimeout(start, IDLE_DELAY);
      ["pointerdown", "keydown", "touchstart"].forEach(function (type) {
        window.addEventListener(type, start, { once: true, passive: true });
      });
    });
  })();

  window.FCU_sdk = {
    load: load,
    ready: whenReady,
    loaded: ready,
    hasStoredSession: hasStoredSession
  };
})();
