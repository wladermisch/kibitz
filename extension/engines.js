// Engine models. "Lite" is bundled; bigger ones are downloaded on request, checked against a SHA-256
// and kept in the browser's Cache Storage. The small worker script is bundled, only the .wasm is downloaded.
(() => {
  const CACHE = "kibitz-engines";
  const MODELS = {
    lite: { name: "Stockfish 19 Lite", size: 1845971, bundled: true, js: "lib/stockfish-19-lite-single.js" },
    full: {
      name: "Stockfish 19 Full", size: 99169054, js: "lib/stockfish-19-single.js", maxWorkers: 3,
      url: "https://unpkg.com/stockfish@19.0.2/bin/stockfish-19-single.wasm",
      sha256: "mRvt4vJT67CP8B/MSCcPS5yOZrEtW9X41vUus+Ozp0A=",
    },
  };
  const key = (id) => "https://kibitz.invalid/engine/" + id;
  const urls = {};

  async function open() { return caches.open(CACHE); }
  async function installed(id) {
    const m = MODELS[id]; if (!m) return false;
    if (m.bundled) return true;
    try { return !!(await (await open()).match(key(id))); } catch { return false; }
  }
  async function install(id, onProgress, signal) {
    const m = MODELS[id];
    if (!m || m.bundled) return;
    const res = await fetch(m.url, { signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const total = +res.headers.get("content-length") || m.size;
    const parts = []; let got = 0;
    const rd = res.body.getReader();
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value); got += value.byteLength;
      onProgress && onProgress(got, total);
    }
    const blob = new Blob(parts, { type: "application/wasm" });
    const sum = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest("SHA-256", await blob.arrayBuffer()))));
    if (sum !== m.sha256) throw new Error("checksum");
    await (await open()).put(key(id), new Response(blob, { headers: { "content-type": "application/wasm" } }));
    try { navigator.storage.persist && navigator.storage.persist(); } catch {}
  }
  async function remove(id) { delete urls[id]; try { await (await open()).delete(key(id)); } catch {} }
  // -> { id, js, maxWorkers }: the worker script to start (with the downloaded wasm in the URL hash if needed)
  async function resolve(id) {
    const m = MODELS[id];
    if (!m || m.bundled || !(await installed(id))) return { id: "lite", js: MODELS.lite.js, maxWorkers: 16 };
    if (!urls[id]) {
      const r = await (await open()).match(key(id));
      urls[id] = URL.createObjectURL(await r.blob());
    }
    return { id, js: m.js + "#" + encodeURIComponent(urls[id]) + ",worker", maxWorkers: m.maxWorkers || 16 };
  }
  const fmt = (n) => (n >= 1e6 ? Math.round(n / 1048576) + " MB" : (n / 1048576).toFixed(1) + " MB");
  window.KBEngines = { MODELS, installed, install, remove, resolve, fmt };
})();
