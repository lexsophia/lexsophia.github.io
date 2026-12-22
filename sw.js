/* LexSophia PWA Service Worker — Network-First with Accurate Offline Fallbacks */
const CACHE_NAME = 'lexsophia-shell-v51';
const CORE_ASSETS = [
  '/',
  '/assets/score-chart.css?v=1',
  '/assets/score-chart.js?v=1',
  '/assets/reading-details.json?v=82e6f3d74082',
  '/assets/home-bank.js?v=2b866e884415',
  '/assets/lexsophia-progress.js',
  '/assets/lexsophia-toeic-raw.js?v=2',
  '/assets/min/lexsophia-home.css?v=55bd39677953',
  '/study-planner/model.js?v=2',
  '/study-planner/log.js?v=2',
  '/study-planner/home.js?v=4',
  '/assets/tool-flow.js?v=2',
  '/assets/toeic-insights.js?v=1',
  '/assets/min/lexsophia-home.js?v=f91d77d8eb6d',
  '/assets/lexsophia-shell.css?v=32',
  '/assets/lexsophia-shell.js?v=15',
  '/favicon.svg',
  '/favicon.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/manifest.json',
  '/vocab/records.js?v=2',
  '/assets/study-records.js?v=1',
  '/img/lexsophia-owls-hero-sm.png',
  '/img/lexsophia-owls-hero.png',
  '/img/owl-amber.png',
  '/img/owl-pink.png',
  '/img/owl-pink-oops.png',
  '/img/owl-pink-sleepy.png',
  '/img/owl-blue.png',
  '/img/owl-violet.png'
];

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildUncachedNavigationResponse(pathname) {
  const safePath = escHtml(pathname || '');
  const html = [
    '<!doctype html><html lang="ja"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="robots" content="noindex">',
    '<title>オフラインです | LexSophia</title>',
    '<style>',
    'body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#f8fafc;color:#1e293b;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans JP",sans-serif;box-sizing:border-box}',
    '.card{max-width:460px;width:100%;background:#fff;border-radius:24px;padding:28px 24px;box-shadow:0 12px 32px rgba(15,23,42,.08);text-align:center}',
    'h1{margin:0 0 12px;font-size:20px;line-height:1.45;color:#0f172a}',
    'p{margin:0 0 20px;font-size:14px;line-height:1.7;color:#475569}',
    '.path{display:inline-block;margin-bottom:14px;padding:4px 10px;border-radius:999px;background:#f1f5f9;font-size:12px;font-weight:700;color:#334155;word-break:break-all}',
    '.btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}',
    '.btn{display:inline-flex;align-items:center;justify-content:center;padding:11px 18px;border-radius:999px;border:0;background:#0176f0;color:#fff;font-size:14px;font-weight:700;text-decoration:none;cursor:pointer}',
    '.btn.alt{background:#f1f5f9;color:#1e293b}',
    '</style></head><body>',
    '<main class="card">',
    (safePath ? '<span class="path">' + safePath + '</span>' : ''),
    '<h1>この演習はオンラインで一度開いてください</h1>',
    '<p>現在オフラインのため、まだこの端末に保存されていない演習ページを表示できません。通信できる状態で一度開くと、次回以降はオフラインでも利用できます。</p>',
    '<div class="btns">',
    '<button type="button" class="btn" onclick="location.reload()">再試行する</button>',
    '<a class="btn alt" href="/">保存済みのホームへ戻る</a>',
    '</div>',
    '</main></body></html>'
  ].join('');
  return new Response(html, {
    status: 503,
    statusText: 'Offline Uncached Page',
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

function shouldCacheResponse(req, url, res) {
  if (!res || res.status !== 200) return false;
  if (req.mode === 'navigate') return !['score','current','goal','seed'].some(k => url.searchParams.has(k));
  const p = url.pathname;
  if (
    p.endsWith('.js') ||
    p.endsWith('.css') ||
    p.startsWith('/img/') ||
    p.startsWith('/assets/') ||
    p.startsWith('/seo-assets/') ||
    CORE_ASSETS.includes(p)
  ) {
    return true;
  }
  return false;
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS.map(url =>
        // Reuse versioned assets already downloaded by the first navigation.
        url.includes('?v=') ? new Request(url, { cache: 'force-cache' }) : url
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('lexsophia-shell-') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never intercept cross-origin requests (Supabase Auth/DB, Google Fonts, Feedback Apps Script, CDN)
  if (url.origin !== self.location.origin) return;

  const isNavigation = req.mode === 'navigate' || req.destination === 'document';
  const isVersionedAsset = url.pathname.startsWith('/assets/') && /^\?v=[a-f0-9]{8,}$/.test(url.search);

  // Content-hashed /assets/*?v=<hash> files are immutable: serve cache-first so
  // repeat visits stay instant even after GitHub Pages' 10-minute max-age expires.
  if (isVersionedAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(req).then(cached => {
          if (cached) return cached;
          return fetch(req).then(res => {
            if (shouldCacheResponse(req, url, res)) cache.put(req, res.clone()).catch(() => {});
            return res;
          });
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then(res => {
        if (shouldCacheResponse(req, url, res)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        if (isNavigation) {
          const exact = await caches.match(req);
          if (exact) return exact;
          const byPath = await caches.match(url.pathname) || await caches.match(req, { ignoreSearch: true });
          if (byPath) return byPath;
          if (url.pathname === '/' || url.pathname === '/index.html') {
            const home = await caches.match('/');
            if (home) return home;
          }
          // Unvisited exercise/page while offline: show explicit offline notice rather than serving '/'
          return buildUncachedNavigationResponse(url.pathname);
        }

        // Subresources (audio, images, scripts, styles): never return HTML on miss; let caller handle retry/fallback
        const cachedSub = await caches.match(req);
        if (cachedSub) return cachedSub;
        if (!url.search && (url.pathname.endsWith('.js') || url.pathname.endsWith('.css'))) {
          const ignoreQs = await caches.match(req, { ignoreSearch: true });
          if (ignoreQs) return ignoreQs;
        }
        return Response.error();
      })
  );
});
