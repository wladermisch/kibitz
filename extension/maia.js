// Maia 3: predicts which move players of a given rating would choose (human-like, not the "best" move).
// Encoding follows the upstream Maia 3 code: board tokens [64,12] mirrored when Black is to move, 4352 move vocabulary.
(() => {
  const PIECES = "PNBRQKpnbrqk";
  const FILES = "abcdefgh", PROMO = "qrbn";
  let worker = null, ready = null, seq = 0; const waits = new Map();

  function tokens(fen) {
    const [place, side] = fen.split(" ");
    const black = side === "b";
    const t = new Float32Array(64 * 12);
    place.split("/").forEach((row, i) => {
      const rank = 7 - i; let file = 0;
      for (const ch of row) {
        if (ch >= "1" && ch <= "8") { file += +ch; continue; }
        const sq = (black ? 7 - rank : rank) * 8 + file;
        const piece = black ? (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()) : ch; // mirror: swap colours
        t[sq * 12 + PIECES.indexOf(piece)] = 1;
        file++;
      }
    });
    return t;
  }
  const sqIdx = (s, black) => (black ? 8 - +s[1] : +s[1] - 1) * 8 + FILES.indexOf(s[0]);
  function moveIndex(m, black) {
    const mir = (s) => FILES[FILES.indexOf(s[0])] + (black ? 9 - +s[1] : +s[1]);
    if (m.promotion) { const f = mir(m.from), t = mir(m.to); return 4096 + 32 * FILES.indexOf(f[0]) + 4 * FILES.indexOf(t[0]) + PROMO.indexOf(m.promotion); }
    return sqIdx(m.from, black) * 64 + sqIdx(m.to, black);
  }

  function send(msg) {
    return new Promise((res, rej) => { const id = ++seq; waits.set(id, { res, rej }); worker.postMessage({ ...msg, id }); });
  }
  async function start() {
    const [model, wasm] = [await KBEngines.fileUrl("maia", "model"), await KBEngines.fileUrl("maia", "ort")];
    if (!model || !wasm) throw new Error("not installed");
    worker = new Worker("lib/maia-worker.js");
    worker.onerror = () => close("Maia could not be started");
    worker.onmessage = (e) => { const w = waits.get(e.data.id); if (!w) return; waits.delete(e.data.id); e.data.error ? w.rej(new Error(e.data.error)) : w.res(e.data); };
    const base = new URL(".", location.href).href;
    await send({ t: "init", base, model, wasm });
  }
  // -> { moves: [{ uci, san, p }] sorted by probability (legal moves only), win }
  async function predict(fen, eloSelf, eloOppo) {
    if (!ready) ready = start().catch((e) => { ready = null; throw e; });
    await ready;
    const black = fen.split(" ")[1] === "b";
    const r = await send({ t: "run", tokens: tokens(fen), eloSelf, eloOppo });
    const legal = new window.__Chess(fen).moves({ verbose: true });
    const ls = legal.map((m) => r.move[moveIndex(m, black)]);
    const mx = Math.max(...ls); const ex = ls.map((x) => Math.exp(x - mx)); const sum = ex.reduce((a, b) => a + b, 0);
    const v = Array.from(r.value), vm = Math.max(...v), ve = v.map((x) => Math.exp(x - vm)), vs = ve.reduce((a, b) => a + b, 0);
    const moves = legal.map((m, i) => ({ uci: m.from + m.to + (m.promotion || ""), san: m.san, p: ex[i] / sum })).sort((a, b) => b.p - a.p);
    return { moves, win: (ve[2] + 0.5 * ve[1]) / vs };
  }
  function close(why) { if (worker) worker.terminate(); worker = null; ready = null; waits.forEach((w) => w.rej(new Error(why || "closed"))); waits.clear(); }
  window.KBMaia = { predict, close, tokens, moveIndex };
})();
