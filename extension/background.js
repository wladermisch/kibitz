async function ensureOffscreen() {
  const url = chrome.runtime.getURL("offscreen.html");
  const ctx = await chrome.runtime.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"], documentUrls: [url] });
  if (ctx.length) return;
  await chrome.offscreen.createDocument({
    url: "offscreen.html",
    reasons: ["WORKERS"],
    justification: "Stockfish-Engine (WebAssembly Worker) für die lokale Partieanalyse",
  });
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "ensure-offscreen") {
    ensureOffscreen().then(() => sendResponse({ ok: true }), (e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
  if (msg && msg.type === "fetch-json") {
    fetch(msg.url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status + ""))))
      .then((data) => sendResponse({ ok: true, data }), (e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
});

const openDashboard = () => chrome.tabs.create({ url: chrome.runtime.getURL("dashboard.html") });
chrome.action.onClicked.addListener(openDashboard);
chrome.runtime.onMessage.addListener((msg) => { if (msg && msg.type === "open-dashboard") openDashboard(); });
