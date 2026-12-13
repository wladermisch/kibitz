// Lets the Kibitz web app (https://wladermisch.github.io/kibitz/app/) share analyses and the username with this extension.
// Only runs on that page. The page talks to us with window.postMessage; nothing leaves the browser.
(() => {
  const V = chrome.runtime.getManifest().version;
  document.documentElement.dataset.kibitzExt = V;
  const reply = (id, payload) => window.postMessage({ kb: "ext", id, ok: true, version: V, ...payload }, location.origin);
  const okId = (k) => /^\d{5,}$/.test(k);

  window.addEventListener("message", async (e) => {
    const m = e.data;
    if (e.source !== window || !m || m.kb !== "app") return;
    try {
      if (m.op === "hello") return reply(m.id, {});
      if (m.op === "pull") {
        const all = await chrome.storage.local.get(null);
        const reviews = {};
        Object.keys(all).forEach((k) => { if (k.startsWith("rv:")) reviews[k.slice(3)] = all[k]; });
        return reply(m.id, {
          username: ((all.settings && all.settings.username) || (all.account && all.account.username) || "").trim(),
          games: all.games || {}, reviews,
        });
      }
      if (m.op === "push") {
        const { games = {} } = await chrome.storage.local.get("games");
        const add = {};
        for (const [id, rec] of Object.entries(m.games || {})) {
          if (!okId(id) || !rec || typeof rec !== "object" || games[id]) continue;
          games[id] = rec;
          if (m.reviews && m.reviews[id]) add["rv:" + id] = m.reviews[id];
        }
        await chrome.storage.local.set({ games, ...add });
        return reply(m.id, { added: Object.keys(add).length });
      }
    } catch (err) {
      window.postMessage({ kb: "ext", id: m.id, ok: false, error: String(err) }, location.origin);
    }
  });
})();
