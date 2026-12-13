// Gemeinsamer Analyse-Kern (Content-Script und Dashboard): Bewertung, Klassifizierung, Genauigkeit.
(() => {
  const Chess = window.__Chess;
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const effCp = (l) => (l.mate !== undefined ? (l.mate > 0 ? 10000 - l.mate : -10000 - l.mate) : l.cp);
  const wp = (cp) => 1 / (1 + Math.exp(-0.00368208 * cp)); // Gewinnerwartung 0..1 der Zugpartei
  const stm = (fen) => fen.split(" ")[1];

  // Gewinnerwartung der Seite am Zug in Position i
  function wpStm(pos, i) {
    const p = pos[i];
    if (p.terminal) return p.mate ? 0 : 0.5;
    return wp(effCp(p.lines[0]));
  }
  const wpWhite = (fens, pos, i) => (stm(fens[i]) === "w" ? wpStm(pos, i) : 1 - wpStm(pos, i));

  function sacrifice(m, wpB) {
    if (m.piece === "p" || m.piece === "k" || wpB > 0.85) return false;
    const gain = m.captured ? VAL[m.captured] : 0;
    if (VAL[m.piece] - gain < 2) return false;
    const g = new Chess(m.after);
    const opp = g.turn();
    const atk = g.attackers(m.to, opp);
    if (!atk.length) return false;
    const low = atk.some((sq) => VAL[g.get(sq).type] < VAL[m.piece]);
    const def = g.attackers(m.to, opp === "w" ? "b" : "w").length > 0;
    return low || !def;
  }

  // moves: chess.js-Züge (verbose), pos: [{fen, terminal, mate, lines}] je Stellung (n+1)
  function classify(moves, pos) {
    const out = [];
    let book = true;
    moves.forEach((m, i) => {
      const before = pos[i];
      const wpB = wpStm(pos, i), wpA = 1 - wpStm(pos, i + 1);
      const played = m.from + m.to + (m.promotion || "");
      const best = before.lines[0] && before.lines[0].uci;
      const isBest = played === best;
      const loss = isBest ? 0 : Math.max(0, wpB - wpA);
      let c;
      if (isBest || loss <= 0.02) {
        c = isBest ? "best" : "excellent";
        const second = before.lines[1];
        if (sacrifice(m, wpB) && wpA >= 0.5) c = "brilliant";
        else if (isBest && second && wpB - wp(effCp(second)) >= 0.15 && wpB < 0.9 && wpA >= 0.4) c = "great";
      } else if (loss <= 0.05) c = "good";
      else if (loss <= 0.1) c = "inaccuracy";
      else if (loss <= 0.2) c = "mistake";
      else c = "blunder";
      if (["inaccuracy", "mistake"].includes(c) && loss >= 0.1 && i > 0 && ["mistake", "blunder"].includes(out[i - 1])) c = "miss";
      if (book && i < 10 && ["best", "excellent"].includes(c) && Math.abs(effCp(before.lines[0] || { cp: 0 })) < 80) c = "book";
      else book = false;
      out.push(c);
      // Kalibriert an 29 echten chess.com-Auswertungen (hohe und niedrige Genauigkeit):
      // mittlere Abweichung ~5 Punkte. Die Lichess-Formel lag bei schwächeren Partien ~13 Punkte zu hoch.
      const d = Math.max(0, (wpB - wpA) * 100);
      m._acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.1112 * Math.pow(d, 0.8)) - 3.1669));
    });
    const acc = {};
    for (const col of ["w", "b"]) {
      const a = moves.filter((m) => m.color === col).map((m) => m._acc);
      // Mittelwert aus arithmetischem und harmonischem Mittel (bestraft einzelne Patzer stärker)
      acc[col] = a.length ? (a.reduce((x, y) => x + y, 0) / a.length + a.length / a.reduce((s, x) => s + 1 / Math.max(x, 1), 0)) / 2 : null;
    }
    return { cls: out, acc };
  }

  // Schlüsselmomente (Patzer, Brillante …) mit Stellung vor dem Zug – fürs Dashboard
  const MOMENT_CLS = ["brilliant", "great", "blunder", "mistake", "miss"];
  function sanOfUci(fen, uci) {
    try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san; } catch { return uci; }
  }
  function moments(moves, pos, cls) {
    const out = [];
    moves.forEach((m, i) => {
      if (!MOMENT_CLS.includes(cls[i])) return;
      const wpB = wpStm(pos, i), wpA = 1 - wpStm(pos, i + 1);
      const best = pos[i].lines[0] && pos[i].lines[0].uci;
      out.push({
        p: i + 1, c: m.color, cls: cls[i], san: m.san, fen: pos[i].fen, uci: m.from + m.to + (m.promotion || ""),
        best: best || null, bestSan: best ? sanOfUci(pos[i].fen, best) : null, loss: Math.round((wpB - wpA) * 100),
      });
    });
    // höchstens 24 pro Partie, wichtigste zuerst
    out.sort((x, y) => (MOMENT_CLS.indexOf(x.cls) < 2 ? -1 : 0) - (MOMENT_CLS.indexOf(y.cls) < 2 ? -1 : 0) || y.loss - x.loss);
    return out.slice(0, 24).sort((x, y) => x.p - y.p);
  }

  // Genauigkeit je Spielphase (Eröffnung ≤ 20 Halbzüge, Endspiel = wenig Material)
  function phases(moves, fens) {
    const res = { w: { o: [], m: [], e: [] }, b: { o: [], m: [], e: [] } };
    moves.forEach((m, i) => {
      const board = fens[i].split(" ")[0];
      let mat = 0;
      for (const ch of board) { const l = ch.toLowerCase(); if ("nbrq".includes(l)) mat += VAL[l]; }
      const ph = i < 20 ? "o" : mat <= 24 ? "e" : "m";
      res[m.color][ph].push(m._acc);
    });
    const avg = (a) => (a.length >= 3 ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : null);
    const out = {};
    for (const col of ["w", "b"]) out[col] = { o: avg(res[col].o), m: avg(res[col].m), e: avg(res[col].e) };
    return out;
  }

  function counts(moves, cls) {
    const cnt = { w: {}, b: {} };
    moves.forEach((m, i) => (cnt[m.color][cls[i]] = (cnt[m.color][cls[i]] || 0) + 1));
    return cnt;
  }

  // --- Engine-Zugriff über das Offscreen-Dokument (für das Dashboard) ---
  const sendBg = (msg) => new Promise((res) => chrome.runtime.sendMessage(msg, res));
  async function openEngine(cfg) {
    await sendBg({ type: "ensure-offscreen" });
    const port = chrome.runtime.connect({ name: "engine" });
    const pending = new Map();
    let n = 0;
    port.onMessage.addListener((m) => { const r = pending.get(m.id); if (r) { pending.delete(m.id); r(m.lines); } });
    port.postMessage({ t: "config", ...cfg });
    return {
      analyse: (fen, depth) => new Promise((res) => { const id = ++n; pending.set(id, res); port.postMessage({ t: "analyse", id, fen, depth }); }),
      close: () => { try { port.disconnect(); } catch {} },
    };
  }

  const fenKey = (fen) => fen.split(" ").slice(0, 4).join(" ");

  // Komplette Partie analysieren. cache: Objekt (wird ergänzt), cfg: Engine-Konfiguration.
  async function analyseGame({ pgn, engine, depth, cache, onProgress, isCancelled }) {
    const c = new Chess();
    c.loadPgn(pgn);
    const headers = c.getHeaders();
    const moves = c.history({ verbose: true });
    if (!moves.length) throw new Error(typeof t === "function" ? t("No moves") : "No moves");
    const fens = [moves[0].before, ...moves.map((m) => m.after)];
    const pos = fens.map((fen) => {
      const g = new Chess(fen);
      return { fen, terminal: g.isGameOver(), mate: g.isCheckmate(), lines: [] };
    });
    const todo = [];
    pos.forEach((p, i) => {
      if (p.terminal) return;
      const hit = cache[fenKey(p.fen)];
      if (hit && hit.d >= depth) p.lines = hit.l; else todo.push(i);
    });
    let done = pos.length - todo.length;
    onProgress && onProgress(done / pos.length);
    await Promise.all(todo.map(async (i) => {
      const p = pos[i];
      const forced = new Chess(p.fen).moves().length === 1;
      const d = forced ? 6 : depth;
      const lines = await engine.analyse(p.fen, d);
      if (isCancelled && isCancelled()) return;
      p.lines = lines;
      cache[fenKey(p.fen)] = { d, l: lines };
      done++;
      onProgress && onProgress(done / pos.length);
    }));
    if (isCancelled && isCancelled()) throw new Error("abgebrochen");
    const { cls, acc } = classify(moves, pos);
    return {
      headers, plies: moves.length, acc, cnt: counts(moves, cls), moments: moments(moves, pos, cls), phase: phases(moves, fens),
      graph: pos.map((_, i) => Math.round(wpWhite(fens, pos, i) * 100)),
      // Für die Web-App: komplette Daten zum erneuten Öffnen ohne Neuberechnung
      cls, fens,
      moves: moves.map((m) => ({ san: m.san, from: m.from, to: m.to, promotion: m.promotion || "", color: m.color })),
      pos: pos.map((p) => ({ terminal: p.terminal, mate: p.mate, lines: p.lines.map((l) => ({ uci: l.uci, cp: l.cp, mate: l.mate })) })),
    };
  }

  // Compact copy of everything needed to re-open a review (used by the web app sync)
  function packReview({ headers, moves, fens, cls, pos }) {
    return {
      headers, cls, fens,
      moves: moves.map((m) => ({ san: m.san, from: m.from, to: m.to, promotion: m.promotion || "", color: m.color })),
      pos: pos.map((p) => ({ terminal: p.terminal, mate: p.mate, lines: (p.lines || []).map((l) => ({ uci: l.uci, cp: l.cp, mate: l.mate })) })),
    };
  }

  window.FGRCore = { classify, packReview, counts, moments, phases, wp, effCp, wpStm, wpWhite, openEngine, analyseGame, fenKey };
})();
