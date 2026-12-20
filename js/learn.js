/* FREE COURSES 4 U — in-site lesson player.
   Videos are the official YouTube uploads, played with the official embed
   (youtube-nocookie). Nothing is downloaded or re-hosted.
   Progress and notes live on the visitor's own device (localStorage). */
(function () {
  "use strict";

  var DATA = window.FC_LESSONS || {};
  var KEY = "fc-learn-v2";
  var params = new URLSearchParams(location.search);

  var lang = params.get("lang");
  if (lang !== "ar" && lang !== "en") {
    try { lang = localStorage.getItem("fc-lang"); } catch (e) { lang = null; }
  }
  if (lang !== "ar" && lang !== "en") lang = "en";

  var T = {
    en: {
      eyebrow: "WATCH INSIDE THE SITE",
      back: "The site",
      lessons: "Lessons",
      markWatched: "Mark as watched",
      watched: "Watched",
      prev: "Previous",
      next: "Next",
      notes: "Your notes for this lesson",
      notesSaved: "Saved",
      notesHint: "Only you can see this. It stays on this browser.",
      syncOn: "Saved to your account — progress and notes follow you to any device.",
      syncOff: "Saved on this device. Sign in on the site to keep it in your account.",
      syncPending: "Saved on this device. Your account is out of reach right now, so this will sync when the connection is back.",
      quizTitle: "Quick check",
      quizIntro: "Two questions on this lesson. It is practice only — it does not change whether the lesson counts as watched.",
      quizCheck: "Check answers",
      quizRetry: "Try again",
      quizRight: "Right",
      quizWrong: "Not quite",
      quizScore: function (s, tot) { return s + " of " + tot + " right"; },
      quizEmpty: "No quick check for this lesson yet.",
      watchNow: "Play video",
      dataOff: "Low data",
      dataOn: "Low data: on",
      dataOffHint: "Hold the video until you press play, to save data",
      dataOnHint: "Low data is on: the video only loads when you press play",
      quality: "Quality",
      qualityHint: "Pick the video quality. Auto lets YouTube choose.",
      qualityMenuTitle: "Video quality",
      qualityNow: function (q) { return "Playing at " + q; },
      backPage: "Back",
      lowDataOn: "Low data: on",
      lowDataOff: "Low data: off",
      lowDataHint: "Low data keeps the video from loading until you press play",
      qualityNote: "YouTube sets the final quality itself, from the player size and your connection.",
      courseDone: "Every lesson is watched, so this course now shows as completed on your profile.",
      openYt: "Open on YouTube",
      videoLoading: "Loading video…",
      videoSlow: "The video is taking longer than expected.",
      provider: "Original course page",
      lessonOf: function (n, t) { return "Lesson " + n + " of " + t; },
      progress: function (d, t) { return d + " of " + t + " watched"; },
      source: function (ch, url) {
        return "The videos are the official uploads from the " + ch + " channel on YouTube, played here with YouTube's own player. The site does not host or download any video, so views, captions and quality still come from YouTube. With the site in Arabic the player asks for Arabic captions first, when the upload has a track for them. Low data keeps the video from loading until you press play. Progress and notes are saved on this device, and in your account when you are signed in.";
      },
      chooserTitle: "Courses you can watch right here",
      chooserSub: "These are the courses on the site whose lectures are published by the provider on YouTube. Pick one and the lessons open inside the site instead of sending you away.",
      chooserNote: "Only the official YouTube player is used, so nothing is copied or re-uploaded. Each course still has its own page on the provider's site, and the certificate rules are theirs, not ours.",
      lessonWord: function (n) { return n + (n === 1 ? " lesson" : " lessons"); },
      empty: "No lessons yet."
    },
    ar: {
      eyebrow: "اتفرج جوه الموقع",
      back: "الموقع",
      lessons: "الدروس",
      markWatched: "علّمه كمشاهد",
      watched: "اتشاهد",
      prev: "اللي قبله",
      next: "اللي بعده",
      notes: "ملاحظاتك على الدرس",
      notesSaved: "اتحفظت",
      notesHint: "محدش بيشوفها غيرك. محفوظة في المتصفح ده بس.",
      syncOn: "محفوظ في حسابك — التقدم والملاحظات معاك على أي جهاز.",
      syncOff: "محفوظ على الجهاز ده. سجّل دخولك على الموقع علشان يتحفظ في حسابك.",
      syncPending: "محفوظ على الجهاز ده. الحساب مش متاح دلوقتي، وهيتزامن أول ما النت يرجع.",
      quizTitle: "اختبار سريع",
      quizIntro: "سؤالين على الدرس ده. ده تدريب بس — مش بيغيّر إن الدرس محسوب كمشاهد.",
      quizCheck: "صحّح الإجابات",
      quizRetry: "جرّب تاني",
      quizRight: "صح",
      quizWrong: "مش للدرجة",
      quizScore: function (s, tot) { return s + " من " + tot + " صح"; },
      quizEmpty: "مفيش اختبار للدرس ده لسه.",
      watchNow: "شغّل الفيديو",
      dataOff: "بيانات أقل",
      dataOn: "بيانات أقل: شغال",
      dataOffHint: "الفيديو مش هيتحمّل غير لما تدوس تشغيل، علشان توفر بيانات",
      dataOnHint: "وضع البيانات الأقل شغال: الفيديو بيتحمّل بس لما تدوس تشغيل",
      quality: "الجودة",
      qualityHint: "اختار جودة الفيديو. تلقائي معناه يوتيوب يختار لوحده.",
      qualityMenuTitle: "جودة الفيديو",
      qualityNow: function (q) { return "بيشتغل دلوقتي: " + q; },
      backPage: "رجوع",
      lowDataOn: "بيانات أقل: شغال",
      lowDataOff: "بيانات أقل: مقفول",
      lowDataHint: "بيانات أقل بتخلي الفيديو يتحمّل بس لما تدوس تشغيل",
      qualityNote: "يوتيوب بيحدد الجودة النهائية لوحده، حسب حجم المشغّل وسرعة النت.",
      courseDone: "كل الدروس اتشافت، فالكورس ده بقى ظاهر كمكتمل في حسابك.",
      openYt: "افتحه على يوتيوب",
      videoLoading: "جاري تحميل الفيديو…",
      videoSlow: "الفيديو بياخد وقت أطول من المتوقع.",
      provider: "صفحة الكورس الأصلية",
      lessonOf: function (n, t) { return "الدرس " + n + " من " + t; },
      progress: function (d, t) { return "خلصت " + d + " من " + t; },
      source: function (ch) {
        return "الفيديوهات دي منشورة رسميًا على قناة " + ch + " على يوتيوب، وبتشتغل هنا بمشغّل يوتيوب نفسه. الموقع مش بيستضيف ولا بينزّل أي فيديو، فالمشاهدات والترجمة والجودة كلها من يوتيوب. ولما الموقع يكون بالعربي، المشغّل بيطلب الترجمة العربية الأول لو الفيديو ليه ترجمة عربية. ووضع البيانات الأقل بيمنع تحميل الفيديو لحد ما تدوس تشغيل. التقدم والملاحظات محفوظين على الجهاز ده، وفي حسابك كمان لما تكون مسجل دخول.";
      },
      chooserTitle: "كورسات تتفرج عليها هنا",
      chooserSub: "دي الكورسات اللي فيديوهاتها منشورة رسميًا على يوتيوب. اختار واحد، والدروس هتفتح جوه الموقع بدل ما تطلع برة.",
      chooserNote: "بنستخدم مشغّل يوتيوب الرسمي بس، فمفيش أي فيديو متنسخ أو مرفوع تاني. وكل كورس ليه صفحته على موقع الجهة اللي عامله، وشروط الشهادة بتاعتهم هم مش بتاعتنا.",
      lessonWord: function (n) { return n + " دروس"; },
      empty: "مفيش دروس."
    }
  };
  var t = T[lang];

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- saved state ----------
     Every change is written to this device first, so the player works with no
     connection and for a visitor who never signs in. When the visitor is signed
     in to the site's own account, the same change is also written to Supabase,
     so progress and notes follow them to another device. */
  function loadState() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    if (!raw) {
      /* first run after the account update: keep what the older key already held */
      try { raw = JSON.parse(localStorage.getItem("fc-learn-v1") || "null"); } catch (e) { raw = null; }
    }
    raw = raw || {};
    return {
      done: raw.done || {},
      notes: raw.notes || {},
      last: raw.last || {},
      stamps: raw.stamps || {},
      lastAt: raw.lastAt || {},
      quiz: raw.quiz || {}
    };
  }
  var state = loadState();
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress just won't stick */ }
  }

  function doneSet(courseId) {
    if (!state.done[courseId]) state.done[courseId] = {};
    return state.done[courseId];
  }
  function noteMap(courseId) {
    if (!state.notes[courseId]) state.notes[courseId] = {};
    return state.notes[courseId];
  }
  function quizMap(courseId) {
    if (!state.quiz[courseId]) state.quiz[courseId] = {};
    return state.quiz[courseId];
  }
  function stampOf(courseId, lessonId) {
    var m = state.stamps[courseId];
    return m && m[lessonId] ? m[lessonId] : "";
  }
  function setStamp(courseId, lessonId, iso) {
    if (!state.stamps[courseId]) state.stamps[courseId] = {};
    if (iso) state.stamps[courseId][lessonId] = iso;
    else delete state.stamps[courseId][lessonId];
  }
  function nowIso() { return new Date().toISOString(); }

  /* ---------- the visitor's account ---------- */
  var client = null;
  var session = null;
  var syncFailed = false;
  var syncing = false;

  function signedIn() { return !!(client && session && session.user); }

  /* One lookup per page, however many times it is asked for, and the library
     itself comes from js/sdk.js (a device that has signed in before gets it at
     once; a first-time visitor gets it on their first tap or after a moment of
     idle). If it never arrives the player still works: progress stays on the
     device exactly as it did before accounts existed. */
  var accountReadyPromise = null;
  function accountReady() {
    if (accountReadyPromise) return accountReadyPromise;
    accountReadyPromise = (function () {
      if (!window.FCU_SUPABASE_URL || !window.FCU_SUPABASE_ANON_KEY) return Promise.resolve(null);
      var lib = window.FCU_sdk
        ? window.FCU_sdk.load().catch(function () { return null; })
        : Promise.resolve(window.supabase || null);
      return lib.then(function (supabaseLib) {
        if (!supabaseLib || !supabaseLib.createClient) return null;
        try {
          client = supabaseLib.createClient(window.FCU_SUPABASE_URL, window.FCU_SUPABASE_ANON_KEY);
        } catch (e) { return null; }
        return client.auth.getSession().then(function (res) {
          session = (res && res.data && res.data.session) || null;
          return session;
        }).catch(function () { return null; });
      });
    })();
    return accountReadyPromise;
  }

  function markSyncFailed() { syncFailed = true; paintSyncStatus(); }

  function lessonRow(courseId, lessonId) {
    var done = doneSet(courseId), notes = noteMap(courseId), quiz = quizMap(courseId);
    return {
      user_id: session.user.id,
      course_id: String(courseId),
      lesson_id: String(lessonId),
      watched: !!done[lessonId],
      note: notes[lessonId] || null,
      quiz_score: quiz[lessonId] ? quiz[lessonId].score : null,
      quiz_total: quiz[lessonId] ? quiz[lessonId].total : null,
      updated_at: stampOf(courseId, lessonId) || nowIso()
    };
  }

  function pushLessonsToServer(rows) {
    return client.from("lesson_progress")
      .upsert(rows, { onConflict: "user_id,course_id,lesson_id" })
      .then(function (res) {
        if (res && res.error) { markSyncFailed(); return false; }
        if (syncFailed) { syncFailed = false; paintSyncStatus(); }
        return true;
      })
      .catch(function () { markSyncFailed(); return false; });
  }

  function pushLesson(courseId, lessonId) {
    if (!signedIn()) return Promise.resolve(false);
    return pushLessonsToServer([lessonRow(courseId, lessonId)]);
  }

  /* One request for every lesson that changed, instead of one request each.
     Coming back online after a few lessons offline used to mean a dozen
     separate round trips; now it is one upsert. */
  function pushLessons(pairs) {
    if (!signedIn() || !pairs || !pairs.length) return Promise.resolve(false);
    return pushLessonsToServer(pairs.map(function (pair) { return lessonRow(pair[0], pair[1]); }));
  }

  function pushCourse(courseId) {
    if (!signedIn()) return Promise.resolve(false);
    var row = {
      user_id: session.user.id,
      course_id: String(courseId),
      last_lesson_id: state.last[courseId] || null,
      updated_at: state.lastAt[courseId] || nowIso()
    };
    return client.from("course_state")
      .upsert(row, { onConflict: "user_id,course_id" })
      .then(function (res) {
        if (res && res.error) { markSyncFailed(); return false; }
        return true;
      })
      .catch(function () { markSyncFailed(); return false; });
  }

  function courseIsComplete(courseId) {
    var entry = DATA[courseId];
    if (!entry || !entry.lessons || !entry.lessons.length) return false;
    var done = doneSet(courseId);
    return entry.lessons.every(function (l) { return !!done[l.id]; });
  }

  /* A course counts as finished on the profile only when every one of its
     lessons has actually been marked watched here. */
  function completionRow(courseId) {
    if (!signedIn() || !courseIsComplete(courseId)) return null;
    var entry = DATA[courseId];
    var meta = (entry && entry.meta) || {};
    var numericId = parseInt(courseId, 10);
    if (!isFinite(numericId) || !/^https?:\/\//.test(meta.url || "")) return null;
    return {
      user_id: session.user.id,
      course_id: numericId,
      course_url: meta.url,
      course_title: meta.title || String(courseId),
      track: meta.track || null,
      status: "completed",
      completed_at: nowIso(),
      updated_at: nowIso()
    };
  }

  function pushEnrollments(rows) {
    return client.from("enrollments")
      .upsert(rows, { onConflict: "user_id,course_id" })
      .then(function (res) {
        if (res && res.error) { markSyncFailed(); return false; }
        return true;
      })
      .catch(function () { markSyncFailed(); return false; });
  }

  function pushCompletion(courseId) {
    var row = completionRow(courseId);
    if (!row) return Promise.resolve(false);
    return pushEnrollments([row]);
  }

  /* Same idea for finished courses: one write for all of them. */
  function pushCompletions(courseIds) {
    var rows = (courseIds || []).map(completionRow).filter(Boolean);
    if (!rows.length) return Promise.resolve(false);
    return pushEnrollments(rows);
  }

  /* Two devices can both have worked offline. Each lesson carries the time of
     its last change, so the newer side wins for that lesson only. */
  function mergeLessonRows(rows) {
    var push = [];
    var seen = {};
    (rows || []).forEach(function (r) {
      if (!r || r.course_id == null || !r.lesson_id) return;
      var cid = String(r.course_id), lid = String(r.lesson_id);
      seen[cid + "/" + lid] = true;
      var local = Date.parse(stampOf(cid, lid) || "") || 0;
      var remote = Date.parse(r.updated_at || "") || 0;
      if (remote > local) {
        if (r.watched) doneSet(cid)[lid] = true; else delete doneSet(cid)[lid];
        if (r.note) noteMap(cid)[lid] = r.note; else delete noteMap(cid)[lid];
        if (r.quiz_total) quizMap(cid)[lid] = { score: r.quiz_score || 0, total: r.quiz_total };
        setStamp(cid, lid, r.updated_at || "");
      } else if (local > remote) {
        push.push([cid, lid]);
      }
    });
    /* work done on this device that the account has never seen */
    var courses = {};
    [state.done, state.notes, state.quiz].forEach(function (group) {
      Object.keys(group).forEach(function (cid) {
        Object.keys(group[cid] || {}).forEach(function (lid) {
          if (!seen[cid + "/" + lid]) courses[cid + "/" + lid] = [cid, lid];
        });
      });
    });
    Object.keys(courses).forEach(function (key) { push.push(courses[key]); });
    return push;
  }

  /* A read that never answers would leave the player saying "syncing" for ever.
     It gets eight seconds, then one retry. */
  function withDeadline(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error("sync timed out")); }, ms);
      promise.then(
        function (value) { clearTimeout(timer); resolve(value); },
        function (error) { clearTimeout(timer); reject(error); }
      );
    });
  }

  function readProgress(uid) {
    return Promise.all([
      client.from("lesson_progress").select("course_id,lesson_id,watched,note,quiz_score,quiz_total,updated_at").eq("user_id", uid),
      client.from("course_state").select("course_id,last_lesson_id,updated_at").eq("user_id", uid)
    ]);
  }

  function readProgressWithRetry(uid) {
    return withDeadline(readProgress(uid), 8000).catch(function () {
      return new Promise(function (done) { setTimeout(done, 700); }).then(function () { return readProgress(uid); });
    });
  }

  function syncNow() {
    if (!signedIn() || syncing) return Promise.resolve();
    syncing = true;
    var uid = session.user.id;
    return readProgressWithRetry(uid).then(function (out) {
      var lessons = out[0], courses = out[1];
      if (lessons.error || courses.error) { markSyncFailed(); return; }
      var toPush = mergeLessonRows(lessons.data || []);
      (courses.data || []).forEach(function (r) {
        if (!r || r.course_id == null) return;
        var cid = String(r.course_id);
        var local = Date.parse(state.lastAt[cid] || "") || 0;
        var remote = Date.parse(r.updated_at || "") || 0;
        if (remote > local) {
          if (r.last_lesson_id) state.last[cid] = r.last_lesson_id;
          state.lastAt[cid] = r.updated_at || "";
        } else if (local > remote) {
          pushCourse(cid);
        }
      });
      persist();
      syncFailed = false;
      paintSyncStatus();
      refreshAfterSync();
      pushLessons(toPush);
      pushCompletions(Object.keys(DATA).filter(courseIsComplete));
    }).catch(function () { markSyncFailed(); }).then(function () { syncing = false; });
  }

  /* ---------- page chrome ---------- */
  function applyChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    var nextLang = lang === "ar" ? "EN" : "ع";
    var langTitle = lang === "ar" ? "Switch to English" : "التبديل إلى العربية";
    $("langBtn").textContent = nextLang;
    $("langBtn").setAttribute("aria-label", langTitle);
    $("langBtn").setAttribute("title", langTitle);
    var backTitle = lang === "ar" ? "رجوع إلى الموقع" : "Back to the site";
    $("backLink").setAttribute("aria-label", backTitle);
    $("backLink").setAttribute("title", backTitle);
    $("brandSub").textContent = t.eyebrow;
    $("headEyebrow").textContent = t.eyebrow;
    $("chooserEyebrow").textContent = t.eyebrow;
    $("listHead").textContent = t.lessons;
    $("prevLabel").textContent = t.prev;
    $("nextLabel").textContent = t.next;
    $("ytLabel").textContent = t.openYt;
    $("playerFallback").textContent = t.openYt;
    paintPlayerStatus();
    $("providerLabel").textContent = t.provider;
    $("pageBackLabel").textContent = t.backPage;
    $("qualityWord").textContent = t.quality;
    paintQualityButton();
    if (!$("qualityMenu").hidden) renderQualityMenu();
    $("notesLabel").textContent = t.notes;
    $("quizHead").textContent = t.quizTitle;
    $("quizIntro").textContent = t.quizIntro;
    paintSyncStatus();
    $("chooserTitle").textContent = t.chooserTitle;
    $("chooserSub").textContent = t.chooserSub;
    $("chooserNote").textContent = t.chooserNote;
    $("backLink").href = "index.html";
  }

  function applyTheme() {
    var light = false;
    try { light = localStorage.getItem("fc-theme") === "light"; } catch (e) { }
    document.body.classList.toggle("light", light);
    $("themeBtn").setAttribute("aria-pressed", String(light));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#eeeae5" : "#0B0B0B";
  }

  $("themeBtn").addEventListener("click", function () {
    var light = !document.body.classList.contains("light");
    /* the same cross-over the home page uses: only the colours move */
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      document.body.classList.add("theme-anim");
      setTimeout(function () { document.body.classList.remove("theme-anim"); }, 620);
    }
    document.body.classList.toggle("light", light);
    $("themeBtn").setAttribute("aria-pressed", String(light));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#eeeae5" : "#0B0B0B";
    try { localStorage.setItem("fc-theme", light ? "light" : "dark"); } catch (e) { }
  });

  $("playerPoster").addEventListener("click", function () {
    if (!current) return;
    $("playerPoster").hidden = true;
    loadPlayer(embedUrl(current.lessonId), current, true);
  });

  $("pageBackBtn").addEventListener("click", goBack);

  $("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    t = T[lang];
    try { localStorage.setItem("fc-lang", lang); } catch (e) { }
    applyChrome();
    if (current) renderCourse(current.id, current.lessonId, false);
    else renderChooser();
  });

  /* ---------- helpers ---------- */
  function courseTitle(entry) {
    var m = entry.meta || {};
    return lang === "ar" && m.titleAr ? m.titleAr : m.title;
  }
  function courseDesc(entry) {
    var m = entry.meta || {};
    return lang === "ar" && m.descAr ? m.descAr : m.desc;
  }
  function lessonLabel(lesson) {
    return lang === "ar" && lesson.ar ? lesson.ar : lesson.en;
  }
  function lessonIndexLabel(lesson, i) {
    return String(i);
  }
  function embedUrl(id) {
    var url = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
      "?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&hl=" + lang;
    if (location.origin && location.origin !== "null") url += "&origin=" + encodeURIComponent(location.origin);
    if (QUALITY_VQ[quality]) url += "&vq=" + QUALITY_VQ[quality];
    /* In the Arabic interface ask YouTube for Arabic captions first. YouTube
       shows the Arabic track when the upload has one (including its own
       auto-translation); otherwise it falls back to whatever the upload has. */
    if (lang === "ar") url += "&cc_load_policy=1&cc_lang_pref=ar";
    return url;
  }
  function watchUrl(id, playlistId) {
    return "https://www.youtube.com/watch?v=" + encodeURIComponent(id) +
      (playlistId ? "&list=" + encodeURIComponent(playlistId) : "");
  }

  /* ---------- chooser ---------- */
  function renderChooser() {
    current = null;
    $("playerView").hidden = true;
    $("chooserView").hidden = false;
    var grid = $("chooserGrid");
    grid.innerHTML = "";
    Object.keys(DATA).forEach(function (id) {
      var entry = DATA[id];
      if (!entry.lessons || !entry.lessons.length) return;
      var done = doneSet(id);
      var watched = entry.lessons.filter(function (l) { return done[l.id]; }).length;
      var pct = Math.round((watched / entry.lessons.length) * 100);
      var a = document.createElement("a");
      a.className = "chooser-card";
      a.href = "learn.html?course=" + encodeURIComponent(id) + "&lang=" + lang;
      a.innerHTML =
        '<span class="provider">' + escapeHtml(entry.meta && entry.meta.provider || "") + "</span>" +
        "<h3>" + escapeHtml(courseTitle(entry)) + "</h3>" +
        "<p>" + escapeHtml(entry.note || "") + "</p>" +
        '<div class="chooser-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
        '<div class="chooser-foot"><span>' + escapeHtml(t.lessonWord(entry.lessons.length)) +
        (watched ? " · " + escapeHtml(t.progress(watched, entry.lessons.length)) : "") +
        '</span><b aria-hidden="true">›</b></div>';
      grid.appendChild(a);
    });
    document.title = (lang === "ar" ? "اتفرج جوه الموقع" : "Watch inside the site") + " — Ardisce";
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- where the progress is being kept ---------- */
  function paintSyncStatus() {
    var el = $("notesHint");
    if (!el) return;
    el.textContent = !signedIn() ? t.syncOff : syncFailed ? t.syncPending : t.syncOn;
    el.classList.toggle("warn", signedIn() && syncFailed);
  }

  /* The account answered: show what it brought without touching the player or
     the note the visitor may already be typing. */
  function refreshAfterSync() {
    if (!current) { renderChooser(); return; }
    renderList();
    setDoneButton(!!doneSet(current.id)[current.lessonId]);
    var quiz = quizMap(current.id)[current.lessonId];
    if (quiz) showQuizScore(quiz);
    if (document.activeElement !== $("notes")) {
      $("notes").value = noteMap(current.id)[current.lessonId] || "";
    }
    updateProgress();
  }

  /* ---------- one course ---------- */
  var current = null; // {id, entry, lessonId}
  var playerState = "ready";
  var playerTimeout;

  function paintPlayerStatus() {
    $("playerOverlay").hidden = playerState === "ready";
    $("playerStatus").textContent = playerState === "loading" ? t.videoLoading : playerState === "slow" ? t.videoSlow : "";
    $("playerFallback").hidden = playerState !== "slow";
  }

  /* ---------- low data ----------
     With low data on, nothing is fetched from YouTube until the visitor presses
     play: the player shows a still frame from the video instead of the embed. */
  var lowData = false;
  try { lowData = localStorage.getItem("fc-lowdata") === "1"; } catch (e) { }

  function showPoster(lesson) {
    if (!lesson) return;
    $("posterImg").src = "https://i.ytimg.com/vi/" + encodeURIComponent(lesson.id) + "/hqdefault.jpg";
    $("posterLabel").textContent = t.watchNow;
    $("playerPoster").hidden = false;
    var frame = $("player");
    if (frame && frame.getAttribute("src") !== "about:blank") {
      var blank = frame.cloneNode(false);
      blank.src = "about:blank";
      frame.replaceWith(blank);
    }
    clearTimeout(playerTimeout);
    playerState = "ready";
    paintPlayerStatus();
  }

  function setLowData(on) {
    lowData = !!on;
    try { localStorage.setItem("fc-lowdata", lowData ? "1" : "0"); } catch (e) { }
    renderQualityMenu();
    if (current) selectLesson(current.lessonId, false);
  }

  /* ---------- back out of the player ----------
     The page carries its own way back, so the app and a phone browser both have
     one in the page itself and not only in the browser's chrome. */
  function goBack() {
    var fromSite = false;
    try { fromSite = !!document.referrer && document.referrer.indexOf(location.origin + "/") === 0; } catch (e) { }
    if (fromSite && history.length > 1) { history.back(); return; }
    location.href = "index.html";
  }

  /* ---------- video quality ----------
     The embed is asked for a level through YouTube's own command channel
     (enablejsapi=1), so picking one never reloads the picture and loses the
     place. Auto hands the choice back to YouTube. The player reports what it is
     really playing, so the menu can say that too. */
  var QUALITY_KEY = "fc-quality";
  var QUALITY_LEVELS = ["auto", "hd1080", "hd720", "large", "medium", "small", "tiny"];
  var QUALITY_VQ = { auto: "", hd1080: "hd1080", hd720: "hd720", large: "large", medium: "medium", small: "small", tiny: "tiny" };
  var QUALITY_WORDS = {
    auto: { en: "Auto", ar: "تلقائي" },
    hd1080: { en: "1080p", ar: "1080p" },
    hd720: { en: "720p", ar: "720p" },
    large: { en: "480p", ar: "480p" },
    medium: { en: "360p", ar: "360p" },
    small: { en: "240p", ar: "240p" },
    tiny: { en: "144p", ar: "144p" }
  };
  var quality = "auto";
  try {
    var savedQuality = localStorage.getItem(QUALITY_KEY);
    if (savedQuality && QUALITY_WORDS[savedQuality]) quality = savedQuality;
  } catch (e) { }
  var liveQuality = "";

  function qualityWord(key) {
    var w = QUALITY_WORDS[key] || QUALITY_WORDS.auto;
    return lang === "ar" ? w.ar : w.en;
  }
  function postToPlayer(msg) {
    var frame = $("player");
    if (!frame || !frame.contentWindow) return;
    var src = frame.getAttribute("src") || "";
    if (!src || src === "about:blank") return;
    try { frame.contentWindow.postMessage(JSON.stringify(msg), "*"); } catch (e) { }
  }
  function applyQualityToPlayer() {
    postToPlayer({ event: "command", func: "setPlaybackQuality", args: [quality === "auto" ? "default" : quality] });
  }
  function paintQualityButton() {
    var btn = $("qualityBtn");
    if (!btn) return;
    $("qualityValue").textContent = qualityWord(quality);
    btn.classList.toggle("is-set", quality !== "auto");
    btn.setAttribute("title", t.qualityHint);
  }
  function renderQualityMenu() {
    var menu = $("qualityMenu");
    if (!menu) return;
    menu.innerHTML = "";
    var head = document.createElement("div");
    head.className = "quality-head";
    head.textContent = liveQuality ? t.qualityNow(liveQuality) : t.qualityMenuTitle;
    menu.appendChild(head);
    var note = document.createElement("div");
    note.className = "quality-note";
    note.textContent = t.qualityNote;
    menu.appendChild(note);
    QUALITY_LEVELS.forEach(function (key) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "quality-item";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(key === quality));
      var name = document.createElement("span");
      name.textContent = qualityWord(key);
      var tick = document.createElement("span");
      tick.className = "q-tick";
      tick.setAttribute("aria-hidden", "true");
      tick.textContent = key === quality ? "\u2713" : "";
      item.appendChild(name);
      item.appendChild(tick);
      item.addEventListener("click", function () { setQuality(key); });
      menu.appendChild(item);
    });
    var sep = document.createElement("div");
    sep.className = "quality-sep";
    menu.appendChild(sep);
    var low = document.createElement("button");
    low.type = "button";
    low.className = "quality-item quality-data";
    low.setAttribute("aria-pressed", String(lowData));
    low.setAttribute("title", t.lowDataHint);
    var lowName = document.createElement("span");
    lowName.textContent = lowData ? t.lowDataOn : t.lowDataOff;
    var lowTick = document.createElement("span");
    lowTick.className = "q-tick";
    lowTick.setAttribute("aria-hidden", "true");
    lowTick.textContent = lowData ? "\u2713" : "";
    low.appendChild(lowName);
    low.appendChild(lowTick);
    low.addEventListener("click", function () { setLowData(!lowData); });
    menu.appendChild(low);
  }
  function openQualityMenu() {
    renderQualityMenu();
    $("qualityMenu").hidden = false;
    $("qualityBtn").setAttribute("aria-expanded", "true");
  }
  function closeQualityMenu() {
    var menu = $("qualityMenu");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    $("qualityBtn").setAttribute("aria-expanded", "false");
  }
  function setQuality(key) {
    quality = QUALITY_WORDS[key] ? key : "auto";
    try { localStorage.setItem(QUALITY_KEY, quality); } catch (e) { }
    paintQualityButton();
    closeQualityMenu();
    applyQualityToPlayer();
  }
  $("qualityBtn").addEventListener("click", function (e) {
    if (e && e.stopPropagation) e.stopPropagation();
    if ($("qualityMenu").hidden) openQualityMenu(); else closeQualityMenu();
  });
  document.addEventListener("click", function (e) {
    var menu = $("qualityMenu");
    if (!menu || menu.hidden) return;
    var node = e.target;
    if (node && node.closest && node.closest(".quality-wrap")) return;
    closeQualityMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeQualityMenu();
  });
  window.addEventListener("message", function (e) {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin || "")) return;
    var data = e.data;
    if (typeof data === "string") { try { data = JSON.parse(data); } catch (err) { return; } }
    if (!data || typeof data !== "object" || data.event !== "infoDelivery") return;
    var q = data.info && data.info.playbackQuality;
    if (!q || q === liveQuality) return;
    liveQuality = q;
    if (!$("qualityMenu").hidden) renderQualityMenu();
  });
  function listenToPlayer() {
    postToPlayer({ event: "listening", id: "ardisce-player" });
    applyQualityToPlayer();
  }

  function loadPlayer(url, lesson, force) {
    if (lowData && !force) { showPoster(lesson); return; }
    var previous = $("player");
    if (previous.src === url) return;
    clearTimeout(playerTimeout);
    // A fresh frame lets us ignore the old lesson's load event on a quick switch.
    var frame = previous.cloneNode(false);
    playerState = "loading";
    paintPlayerStatus();
    frame.addEventListener("load", function () {
      if ($("player") !== frame) return;
      clearTimeout(playerTimeout);
      playerState = "ready";
      paintPlayerStatus();
      listenToPlayer();
    }, { once: true });
    frame.src = url;
    previous.replaceWith(frame);
    playerTimeout = setTimeout(function () {
      if ($("player") !== frame) return;
      playerState = "slow";
      paintPlayerStatus();
    }, 8000);
  }

  function renderCourse(courseId, lessonId, push) {
    var entry = DATA[courseId];
    if (!entry || !entry.lessons || !entry.lessons.length) { renderChooser(); return; }

    $("chooserView").hidden = true;
    $("playerView").hidden = false;

    var lessons = entry.lessons;
    var wanted = lessonId && lessons.some(function (l) { return l.id === lessonId; })
      ? lessonId
      : (state.last[courseId] && lessons.some(function (l) { return l.id === state.last[courseId]; })
        ? state.last[courseId]
        : lessons[0].id);

    current = { id: courseId, entry: entry, lessonId: wanted };

    $("courseTitle").textContent = courseTitle(entry);
    $("courseSub").textContent = courseDesc(entry);
    document.title = courseTitle(entry) + " — Ardisce";

    renderList();
    selectLesson(wanted, push);
  }

  function renderList() {
    var entry = current.entry;
    var done = doneSet(current.id);
    var list = $("lessonList");
    list.innerHTML = "";
    entry.lessons.forEach(function (lesson, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lesson-item";
      btn.dataset.lesson = lesson.id;
      if (lesson.id === current.lessonId) btn.classList.add("active");
      if (done[lesson.id]) btn.classList.add("done");
      btn.innerHTML =
        '<span class="lesson-num">' + escapeHtml(lessonIndexLabel(lesson, i + 1)) + "</span>" +
        '<span class="lesson-title">' + escapeHtml(lessonLabel(lesson)) + "</span>" +
        '<span class="lesson-dur">' + escapeHtml(lesson.dur || "") + "</span>";
      btn.setAttribute("aria-label", t.lessonOf(i + 1, entry.lessons.length) + " — " + lessonLabel(lesson));
      if (lesson.id === current.lessonId) btn.setAttribute("aria-current", "true");
      btn.addEventListener("click", function () { selectLesson(lesson.id, true); });
      li.appendChild(btn);
      list.appendChild(li);
    });
    $("listCount").textContent = entry.lessons.length;
    updateProgress();
  }

  function selectLesson(lessonId, push) {
    var entry = current.entry;
    var lessons = entry.lessons;
    var idx = -1;
    for (var i = 0; i < lessons.length; i++) if (lessons[i].id === lessonId) idx = i;
    if (idx < 0) return;
    var lesson = lessons[idx];

    current.lessonId = lessonId;
    state.last[current.id] = lessonId;
    state.lastAt[current.id] = nowIso();
    persist();
    pushCourse(current.id);

    $("nowIndex").textContent = t.lessonOf(idx + 1, lessons.length);
    $("lessonTitle").textContent = lessonLabel(lesson);
    $("ytLink").href = watchUrl(lesson.id, entry.playlistId);
    $("playerFallback").href = $("ytLink").href;
    loadPlayer(embedUrl(lesson.id), lesson, false);
    $("providerLink").href = (entry.meta && entry.meta.url) || "index.html";

    $("prevBtn").disabled = idx === 0;
    $("nextBtn").disabled = idx === lessons.length - 1;

    var done = doneSet(current.id);
    setDoneButton(!!done[lessonId]);

    var notes = noteMap(current.id);
    $("notes").value = notes[lessonId] || "";
    $("notesStatus").textContent = "";
    $("notesStatus").classList.remove("show");
    renderQuiz();

    Array.prototype.forEach.call($("lessonList").querySelectorAll(".lesson-item"), function (btn) {
      var on = btn.dataset.lesson === lessonId;
      btn.classList.toggle("active", on);
      if (on) btn.setAttribute("aria-current", "true"); else btn.removeAttribute("aria-current");
    });

    var ch = entry.channel || "YouTube";
    $("sourceNote").textContent = t.source(ch);

    if (push) {
      var q = "?course=" + encodeURIComponent(current.id) + "&lesson=" + encodeURIComponent(lessonId) + "&lang=" + lang;
      try { history.replaceState(null, "", "learn.html" + q); } catch (e) { }
    }
    updateProgress();
    /* Keep the current lesson visible inside the list only, so the page itself
       never jumps (on phones the list sits below the player). */
    var list = $("lessonList");
    var active = list.querySelector(".lesson-item.active");
    if (active && list.scrollHeight > list.clientHeight) {
      var top = active.offsetTop - list.offsetTop;
      if (top < list.scrollTop || top + active.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = top - (list.clientHeight - active.offsetHeight) / 2;
      }
    }
  }

  function setDoneButton(isDone) {
    var btn = $("doneBtn");
    btn.classList.toggle("is-done", isDone);
    btn.setAttribute("aria-pressed", String(isDone));
    $("doneLabel").textContent = isDone ? t.watched : t.markWatched;
  }

  /* ---------- quick check at the end of a lesson ---------- */
  function currentQuiz() {
    if (!current) return null;
    var bank = window.FC_QUIZZES || {};
    var list = (bank[current.id] || {})[current.lessonId];
    return list && list.length ? list : null;
  }

  function showQuizScore(quiz) {
    var el = $("quizScore");
    el.textContent = quiz ? t.quizScore(quiz.score, quiz.total) : "";
    el.classList.toggle("good", !!quiz && quiz.score === quiz.total);
  }

  function renderQuiz() {
    var questions = currentQuiz();
    var body = $("quizBody");
    body.innerHTML = "";
    $("quizSubmit").hidden = !questions;
    $("quizRetry").hidden = true;
    if (!questions) {
      $("quizCard").hidden = true;
      showQuizScore(null);
      return;
    }
    $("quizCard").hidden = false;
    questions.forEach(function (item, qi) {
      var block = document.createElement("fieldset");
      block.className = "quiz-q";
      var legend = document.createElement("legend");
      legend.textContent = (qi + 1) + ". " + item.q;
      block.appendChild(legend);
      item.a.forEach(function (answer, ai) {
        var label = document.createElement("label");
        label.className = "quiz-option";
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz-" + qi;
        input.value = String(ai);
        label.appendChild(input);
        var span = document.createElement("span");
        span.textContent = answer;
        label.appendChild(span);
        block.appendChild(label);
      });
      var verdict = document.createElement("p");
      verdict.className = "quiz-verdict";
      block.appendChild(verdict);
      body.appendChild(block);
    });
    var saved = quizMap(current.id)[current.lessonId];
    showQuizScore(saved || null);
    $("quizRetry").hidden = !saved;
  }

  function gradeQuiz() {
    var questions = currentQuiz();
    if (!questions) return;
    var right = 0;
    Array.prototype.forEach.call($("quizBody").querySelectorAll(".quiz-q"), function (block, qi) {
      var picked = block.querySelector("input:checked");
      var verdict = block.querySelector(".quiz-verdict");
      Array.prototype.forEach.call(block.querySelectorAll(".quiz-option"), function (label, ai) {
        label.classList.toggle("is-right", ai === questions[qi].c);
        label.classList.toggle("is-wrong", !!picked && Number(picked.value) === ai && ai !== questions[qi].c);
      });
      var ok = !!picked && Number(picked.value) === questions[qi].c;
      if (ok) right++;
      verdict.textContent = ok ? t.quizRight : t.quizWrong;
      verdict.className = "quiz-verdict " + (ok ? "right" : "wrong");
    });
    var quiz = { score: right, total: questions.length };
    quizMap(current.id)[current.lessonId] = quiz;
    setStamp(current.id, current.lessonId, nowIso());
    persist();
    showQuizScore(quiz);
    $("quizSubmit").hidden = true;
    $("quizRetry").hidden = false;
    pushLesson(current.id, current.lessonId);
  }

  $("quizSubmit").addEventListener("click", gradeQuiz);
  $("quizRetry").addEventListener("click", function () { renderQuiz(); });

  function updateProgress() {
    if (!current) return;
    var lessons = current.entry.lessons;
    var done = doneSet(current.id);
    var n = lessons.filter(function (l) { return done[l.id]; }).length;
    var pct = Math.round((n / lessons.length) * 100);
    $("progressBar").style.width = pct + "%";
    $("progressText").textContent = t.progress(n, lessons.length);
    var track = document.querySelector(".progress-track");
    if (track) track.setAttribute("aria-valuenow", String(pct));
    var note = $("courseDoneNote");
    if (note) note.hidden = !courseIsComplete(current.id);
  }

  $("doneBtn").addEventListener("click", function () {
    if (!current) return;
    var done = doneSet(current.id);
    if (done[current.lessonId]) delete done[current.lessonId];
    else done[current.lessonId] = true;
    setStamp(current.id, current.lessonId, nowIso());
    persist();
    setDoneButton(!!done[current.lessonId]);
    renderList();
    selectLesson(current.lessonId, false);
    pushLesson(current.id, current.lessonId);
    pushCompletion(current.id);
  });

  $("prevBtn").addEventListener("click", function () { step(-1); });
  $("nextBtn").addEventListener("click", function () { step(1); });

  function step(delta) {
    if (!current) return;
    var lessons = current.entry.lessons;
    var idx = -1;
    for (var i = 0; i < lessons.length; i++) if (lessons[i].id === current.lessonId) idx = i;
    var target = idx + delta;
    if (target < 0 || target >= lessons.length) return;
    selectLesson(lessons[target].id, true);
  }

  /* ---------- notes (saved as you type) ---------- */
  var noteTimer = null;
  $("notes").addEventListener("input", function () {
    if (!current) return;
    var value = $("notes").value;
    var courseId = current.id, lessonId = current.lessonId;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () {
      var notes = noteMap(courseId);
      if (value.trim()) notes[lessonId] = value;
      else delete notes[lessonId];
      setStamp(courseId, lessonId, nowIso());
      persist();
      pushLesson(courseId, lessonId);
      var status = $("notesStatus");
      status.textContent = t.notesSaved;
      status.classList.add("show");
      clearTimeout(status._hide);
      status._hide = setTimeout(function () { status.classList.remove("show"); }, 1800);
    }, 450);
  });

  /* ---------- boot ---------- */
  applyChrome();
  applyTheme();
  var startCourse = params.get("course");
  if (startCourse && DATA[startCourse]) renderCourse(startCourse, params.get("lesson"), false);
  else renderChooser();

  /* The player is usable before this answers: local state is already painted.
     When the visitor is signed in, the account's copy is merged in after. */
  accountReady().then(function () {
    paintSyncStatus();
    if (signedIn()) syncNow();
  });
  window.addEventListener("online", function () { if (signedIn()) syncNow(); });
})();

/* ===== accessibility pass 2026-12-18: course titles are h2; the Low data
   button keeps its visible words in its accessible name ===== */
(function () {
  function promoteChooserHeadings() {
    var grid = document.getElementById("chooserGrid");
    if (!grid) return;
    var list = grid.querySelectorAll("h3");
    for (var i = 0; i < list.length; i++) {
      var old = list[i];
      var h2 = document.createElement("h2");
      while (old.firstChild) h2.appendChild(old.firstChild);
      old.parentNode.replaceChild(h2, old);
    }
  }
  function nameDataButton() {
    /* the quality button's own words are its accessible name ("Quality Auto");
       the explanation stays in the title tooltip, so the name never goes stale
       when the language changes */
    var b = document.getElementById("qualityBtn");
    if (b && b.getAttribute("aria-label")) b.removeAttribute("aria-label");
  }
  function applyA11y() { promoteChooserHeadings(); nameDataButton(); }
  document.addEventListener("DOMContentLoaded", applyA11y);
  window.addEventListener("load", applyA11y);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("#langBtn")) setTimeout(applyA11y, 400);
  }, true);
  var grid = document.getElementById("chooserGrid");
  if (grid && window.MutationObserver) new MutationObserver(promoteChooserHeadings).observe(grid, { childList: true });
  setTimeout(applyA11y, 1500);
})();

/* ===== accessibility pass 2026-12-18 (2): the lesson buttons' own text is
   their accessible name, so what a screen reader and a voice-control user get
   matches exactly what is on screen in both languages ===== */
(function () {
  function clearLessonLabels() {
    var list = document.querySelectorAll(".lesson-item[aria-label]");
    for (var i = 0; i < list.length; i++) list[i].removeAttribute("aria-label");
  }
  document.addEventListener("DOMContentLoaded", clearLessonLabels);
  window.addEventListener("load", clearLessonLabels);
  setTimeout(clearLessonLabels, 1200);
  var listEl = document.getElementById("lessonList");
  if (listEl && window.MutationObserver) new MutationObserver(clearLessonLabels).observe(listEl, { childList: true, subtree: true });
})();

/* ===== accessibility pass 2026-12-18: the language button says what it does,
   in the language you are reading, and includes the words you can see ===== */
(function () {
  function syncLangButton() {
    var b = document.getElementById("langBtn");
    if (!b) return;
    var visible = (b.textContent || "").replace(/\s+/g, " ").trim();
    if (!visible) return;
    var arabicUI = document.documentElement.lang === "ar";
    var action = arabicUI ? "\u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629" : "\u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064a\u0629";
    var label = visible + " \u2014 " + action;
    if (b.getAttribute("aria-label") !== label) b.setAttribute("aria-label", label);
  }
  document.addEventListener("DOMContentLoaded", syncLangButton);
  window.addEventListener("load", syncLangButton);
  setTimeout(syncLangButton, 600);
  setTimeout(syncLangButton, 2200);
  var b = document.getElementById("langBtn");
  if (b && window.MutationObserver) new MutationObserver(syncLangButton).observe(b, { childList: true, characterData: true, subtree: true });
})();
