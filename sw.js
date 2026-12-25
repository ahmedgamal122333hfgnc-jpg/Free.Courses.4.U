/* Ardisce — offline app shell.
   The site is a single page: once this worker has cached the shell, an installed
   app or a phone with no connection still opens the interface instead of the
   browser's own error page. Bump VERSION when the shell changes. */
const VERSION = "2026-12-25a";
const CACHE = "fcu-shell-" + VERSION;
const SCOPE = new URL("./", self.location.href).href;
const SHELL = new URL("index.html", SCOPE).href;

/* The fonts are part of the site now (css/fonts.css and assets/fonts), so the
   only other origin worth keeping offline is the Supabase client library.
   Every other cross-origin request goes straight to the network. */
const ASSET_HOSTS = /^(cdn\.jsdelivr\.net|unpkg\.com)$/;

const CORE = [
  "./",
  "index.html",
  "css/fonts.css",
  "assets/fonts/cinzel-latin.woff2",
  "css/app.css",
  "css/paid.css",
  "css/nav-strip.css",
  "css/styles.css",
  "css/learn.css",
  "learn.html",
  "ahmed-gamal.html",
  "css/founder.css",
  "js/founder.js",
  "js/lessons-data.js",
  "js/lessons-index.js",
  "js/quizzes-data.js",
  "js/learn.js",
  "js/boot.js",
  "js/app.js",
  "js/courses-extra.js",
  "js/courses-paid.js",
  "js/tracks.js",
  "js/hero.js",
  "js/mark-shine.js",
  "js/supabase-config.js",
  "js/sdk.js",
  "js/account-system.js",
  "js/password-eye.js",
  "js/code-box.js",
  "js/offline.js",
  "assets/images/default-avatar.svg",
  "assets/fonts/dm-sans-latin.woff2",
  "assets/fonts/fc-display.woff2",
  "assets/fonts/cairo-latin.woff2",
  "assets/fonts/cairo-arabic.woff2",
  "assets/fonts/layla-diwani-arabic.woff2",
  "manifest.webmanifest",
  "assets/images/ardisce-icon-192.png",
  "assets/images/ardisce-icon-512.png",
  "assets/images/ardisce-icon-maskable-512.png",
  "assets/images/ardisce-icon-180.png",
  /* The four ardisce-splash-*.png files stay out of the shell on purpose: they
     are iOS startup images (914 KB together) that nothing on Android ever
     draws, and they used to be downloaded again on every deploy. */
  "assets/images/monogram/monogram.svg",
  "assets/images/monogram/monogram-ink.svg"
].map(path => new URL(path, SCOPE).href);

const FALLBACK = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B0B0B">
<title>Ardisce</title><style>
html,body{margin:0;height:100%;background:#0B0B0B;color:#fff;font-family:"Cairo","DM Sans",system-ui,sans-serif}
.wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:28px;text-align:center}
.mark{display:flex;gap:5px;align-items:flex-end;height:34px}
.mark span{width:7px;border-radius:4px;background:#e15b69;display:block}
.mark span:nth-child(1){height:16px}.mark span:nth-child(2){height:32px}.mark span:nth-child(3){height:22px}
h1{font-size:20px;margin:0;letter-spacing:.02em}
p{margin:0;max-width:34ch;line-height:1.7;color:#c9c2c4;font-size:15px}
.en{direction:ltr;font-family:"DM Sans",system-ui,sans-serif;color:#9b9295;font-size:14px}
button{margin-top:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;
border-radius:12px;padding:12px 22px;font:inherit;font-size:15px;cursor:pointer}
button:active{transform:scale(.98)}
</style></head><body><div class="wrap">
<div class="mark" aria-hidden="true"><span></span><span></span><span></span></div>
<h1>لا يوجد اتصال بالإنترنت</h1>
<p>افتح الموقع مرة واحدة وأنت متصل، وبعد كده هتلاقي الواجهة موجودة حتى لو النت قطع.</p>
<p class="en">No internet connection. Open the site once while online and the interface stays available offline.</p>
<button onclick="location.reload()">إعادة المحاولة · Retry</button>
</div></body></html>`;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(async url => {
      try {
        const response = await fetch(new Request(url, { cache: "reload" }));
        if (response && response.ok) await cache.put(url, response.clone());
      } catch (error) { /* a single missing file must not break the install */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("fcu-shell-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  /* Fonts and the Supabase library come from other origins: keep a copy, but
     never let their failure break the page. */
  if (url.origin !== self.location.origin) {
    /* Anything that answers with the account's own data (the Supabase REST and
       auth API) must always come from the network. A cached copy would keep
       showing an old answer - a saved-courses count of 0, a course that is
       still listed after it was removed - long after the database changed. */
    if (!ASSET_HOSTS.test(url.hostname)) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === "opaque")) cache.put(request, response.clone());
        return response;
      } catch (error) {
        return cached || Response.error();
      }
    })());
    return;
  }

  /* Pages: fresh copy first, cached shell when the network is gone. */
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        /* Only the home shell replaces the offline copy; other pages (learn.html)
           must not overwrite it, or opening the app offline would land there. */
        const path = new URL(request.url).pathname;
        if (response && response.ok && /\/(index\.html)?$/.test(path)) cache.put(SHELL, response.clone());
        return response;
      } catch (error) {
        const cached = await cache.match(SHELL, { ignoreSearch: true });
        return cached || new Response(FALLBACK, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
    })());
    return;
  }

  /* Files: the cached copy answers, and nothing is re-fetched behind it. The
     old handler also started a network request for every asset it had already
     stored, which on a slow phone link meant downloading the whole shell a
     second time while the video was trying to start. A deploy still lands:
     every changed file carries a new ?v= and a new VERSION rebuilds the cache. */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const exact = await cache.match(request);
    if (exact) return exact;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch (error) {
      /* Offline and this exact version was never stored: the copy of the same
         file from an earlier version still works. */
      const older = await cache.match(request, { ignoreSearch: true });
      return older || new Response("", { status: 504, statusText: "Offline" });
    }
  })());
});
