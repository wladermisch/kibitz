// Runs the engines for the content script and the dashboard: they connect with a port, the work happens here.

// Stockfish. Messages: { t: "config", … }, then { t: "analyse", id, fen, depth } -> { id, lines } or { id, error }
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== "engine") return;
  let pool = null, gone = false;
  const post = (m) => { if (!gone) try { port.postMessage(m); } catch {} };
  const shut = (p) => p && p.then((e) => e.close()).catch(() => {});
  port.onMessage.addListener((m) => {
    if (m.t === "config") { shut(pool); pool = KBPool.open(m); pool.catch(() => {}); } else if (m.t === "analyse") {
      if (!pool) pool = KBPool.open();
      pool.then((e) => e.analyse(m.fen, m.depth)).then((lines) => post({ id: m.id, lines }), (e) => post({ id: m.id, error: String((e && e.message) || e) }));
    }
  });
  // also closes a pool that is still starting, otherwise its workers would run on forever
  port.onDisconnect.addListener(() => { gone = true; shut(pool); pool = null; });
});

// Maia 3 (human-like move predictions) for the review panel on chess.com; only used if the user downloaded it.
let maiaUsers = 0;
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== "maia") return;
  maiaUsers++;
  port.onMessage.addListener(async (m) => {
    try {
      if (m.t === "status") port.postMessage({ id: m.id, installed: await KBEngines.installed("maia") });
      else if (m.t === "predict") port.postMessage({ id: m.id, ...(await KBMaia.predict(m.fen, m.eloSelf, m.eloOppo)) });
    } catch (e) { try { port.postMessage({ id: m.id, error: String((e && e.message) || e) }); } catch {} }
  });
  // several tabs share one network: free it only when the last one is gone
  port.onDisconnect.addListener(() => { if (--maiaUsers <= 0) { maiaUsers = 0; KBMaia.close(); } });
});
