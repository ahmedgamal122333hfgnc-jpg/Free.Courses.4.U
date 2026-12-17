/* FREE COURSES 4 U — in-site lesson player.
   Videos are the official YouTube uploads, played with the official embed
   (youtube-nocookie). Nothing is downloaded or re-hosted.
   Progress and notes live on the visitor's own device (localStorage). */
(function () {
  "use strict";

  var DATA = window.FC_LESSONS || {};
  var KEY = "fc-learn-v1";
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
      notesSaved: "Saved on this device",
      notesHint: "Only you can see this. It stays on this browser.",
      openYt: "Open on YouTube",
      videoLoading: "Loading video…",
      videoSlow: "The video is taking longer than expected.",
      provider: "Original course page",
      lessonOf: function (n, t) { return "Lesson " + n + " of " + t; },
      progress: function (d, t) { return d + " of " + t + " watched"; },
      source: function (ch, url) {
        return "The videos are the official uploads from the " + ch + " channel on YouTube, played here with YouTube's own player. The site does not host or download any video, so views, captions and quality still come from YouTube. Progress and notes are saved in this browser only.";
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
      notesSaved: "اتحفظت على جهازك",
      notesHint: "محدش بيشوفها غيرك. محفوظة في المتصفح ده بس.",
      openYt: "افتحه على يوتيوب",
      videoLoading: "جاري تحميل الفيديو…",
      videoSlow: "الفيديو بياخد وقت أطول من المتوقع.",
      provider: "صفحة الكورس الأصلية",
      lessonOf: function (n, t) { return "الدرس " + n + " من " + t; },
      progress: function (d, t) { return "خلصت " + d + " من " + t; },
      source: function (ch) {
        return "الفيديوهات دي منشورة رسميًا على قناة " + ch + " على يوتيوب، وبتشتغل هنا بمشغّل يوتيوب نفسه. الموقع مش بيستضيف ولا بينزّل أي فيديو، فالمشاهدات والترجمة والجودة كلها من يوتيوب. التقدم والملاحظات محفوظين في المتصفح ده بس.";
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

  /* ---------- saved state (this browser only) ---------- */
  function loadState() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        done: raw.done || {},
        notes: raw.notes || {},
        last: raw.last || {}
      };
    } catch (e) { return { done: {}, notes: {}, last: {} }; }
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
    $("notesLabel").textContent = t.notes;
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
    document.body.classList.toggle("light", light);
    $("themeBtn").setAttribute("aria-pressed", String(light));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#eeeae5" : "#0B0B0B";
    try { localStorage.setItem("fc-theme", light ? "light" : "dark"); } catch (e) { }
  });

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
    return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
      "?rel=0&modestbranding=1&playsinline=1&hl=" + lang;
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
    document.title = (lang === "ar" ? "اتفرج جوه الموقع" : "Watch inside the site") + " — FREE COURSES 4 U";
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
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

  function loadPlayer(url) {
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
    document.title = courseTitle(entry) + " — FREE COURSES 4 U";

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
    persist();

    $("nowIndex").textContent = t.lessonOf(idx + 1, lessons.length);
    $("lessonTitle").textContent = lessonLabel(lesson);
    $("ytLink").href = watchUrl(lesson.id, entry.playlistId);
    $("playerFallback").href = $("ytLink").href;
    loadPlayer(embedUrl(lesson.id));
    $("providerLink").href = (entry.meta && entry.meta.url) || "index.html";

    $("prevBtn").disabled = idx === 0;
    $("nextBtn").disabled = idx === lessons.length - 1;

    var done = doneSet(current.id);
    setDoneButton(!!done[lessonId]);

    var notes = noteMap(current.id);
    $("notes").value = notes[lessonId] || "";
    $("notesStatus").textContent = "";
    $("notesStatus").classList.remove("show");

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
  }

  $("doneBtn").addEventListener("click", function () {
    if (!current) return;
    var done = doneSet(current.id);
    if (done[current.lessonId]) delete done[current.lessonId];
    else done[current.lessonId] = true;
    persist();
    setDoneButton(!!done[current.lessonId]);
    renderList();
    selectLesson(current.lessonId, false);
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
      persist();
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
})();
