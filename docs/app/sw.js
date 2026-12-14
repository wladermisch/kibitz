// Offline shell for the Kibitz web app. Bump VERSION when files change.
const VERSION = "kibitz-app-v30";
const FILES = [
  "./", "index.html", "app.css", "app.js", "web-engine.js", "engines.js", "board.js", "puzzles.js", "lessons.js", "training.js", "training.css", "maia.js", "lib/maia-worker.js", "lib/ort/ort.wasm.min.js", "lib/ort/ort-wasm-simd-threaded.mjs", "core.js", "i18n.js", "locales/de.js", "locales/app-de.js",
  "lib/chess.global.js", "lib/stockfish-19-lite-single.js", "lib/stockfish-19-lite-single.wasm", "lib/stockfish-19-single.js",
  "dash.html", "dashboard.js", "dashboard.css", "desk-shim.js", "desk-boot.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png",
  "../fonts/display.woff2", "../fonts/body.woff2", "../logo.svg", "../favicon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== "kibitz-engines" && k !== "kibitz-pieces").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Same-origin files: cache first, refreshed in the background. Everything else (chess.com API) goes to the network.
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  // piece pictures: kept after the first load, so training works offline
  if (req.method === "GET" && url.href.startsWith("https://images.chesscomfiles.com/chess-themes/pieces/")) {
    e.respondWith(caches.open("kibitz-pieces").then(async (c) => {
      const hit = await c.match(url.href); if (hit) return hit;
      const r = await fetch(url.href, { mode: "cors", credentials: "omit" }).catch(() => null);
      if (r && r.ok) { c.put(url.href, r.clone()); return r; }
      return fetch(req);
    }));
    return;
  }
  if (req.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then((r) => { if (r.ok) c.put(req.mode === "navigate" ? new Request(url.origin + url.pathname) : req, r.clone()); return r; }).catch(() => null);
    // pages and code: network first so a new version shows up right away; fonts, engine and icons: cache first
    const fresh = req.mode === "navigate" || /\.(html|js|css)$/.test(url.pathname) || url.pathname.endsWith("/");
    if (fresh) return (await net) || hit || new Response("Offline", { status: 503 });
    return hit || (await net) || new Response("Offline", { status: 503 });
  }));
});
