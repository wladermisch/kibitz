// Hostet einen Pool von Stockfish-Workern. Jeder Worker analysiert andere Stellungen
// (Stellungen einer Partie sind unabhängig -> nahezu linearer Speedup, kein SharedArrayBuffer nötig).

class Engine {
  constructor(opts) {
    this.o = opts;
    this.w = new Worker(opts.js);
    this.listeners = new Set();
    this.w.onmessage = (e) => this.listeners.forEach((l) => l(String(e.data)));
    this.ready = this.init();
  }
  send(c) { this.w.postMessage(c); }
  waitFor(prefix) {
    return new Promise((res) => {
      const l = (line) => { if (line.startsWith(prefix)) { this.listeners.delete(l); res(line); } };
      this.listeners.add(l);
    });
  }
  async init() {
    this.send("uci"); await this.waitFor("uciok");
    this.send("setoption name MultiPV value 2");
    this.send("setoption name Hash value 16");
    this.send("isready"); await this.waitFor("readyok");
  }
  search(fen, depth) {
    return new Promise((res) => {
      const lines = [];
      const l = (line) => {
        if (line.startsWith("info") && line.includes(" pv ") && line.includes(" score ")) {
          const mpv = +(/multipv (\d+)/.exec(line) || [0, 1])[1];
          const d = +(/depth (\d+)/.exec(line) || [0, 0])[1];
          const sc = /score (cp|mate) (-?\d+)/.exec(line);
          if (!sc) return;
          const pv = line.split(" pv ")[1].trim().split(" ").slice(0, 4);
          const o = { depth: d, pv, uci: pv[0] };
          if (sc[1] === "cp") o.cp = +sc[2]; else o.mate = +sc[2];
          if (!lines[mpv - 1] || d >= lines[mpv - 1].depth) lines[mpv - 1] = o;
        } else if (line.startsWith("bestmove")) {
          this.listeners.delete(l);
          res(lines.filter(Boolean));
        }
      };
      this.listeners.add(l);
      this.send("position fen " + fen);
      this.send("go depth " + depth);
    });
  }
  async analyse(fen, depth) {
    await this.ready;
    const { quick, quickDepth, decisive } = this.o;
    if (quick && depth > quickDepth + 2) {
      const q = await this.search(fen, quickDepth);
      const top = q[0];
      const sure = top && (top.mate !== undefined || Math.abs(top.cp) >= decisive);
      if (!top || sure) return q; // keine Züge bzw. entschieden: Vorab-Ergebnis reicht
    }
    return this.search(fen, depth);
  }
  stop() { this.w.terminate(); }
}

chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== "engine") return;
  let pool = [];
  let opts = { model: "lite", js: "lib/stockfish-19-lite-single.js", quick: true, quickDepth: 8, decisive: 1500 };
  let ready = Promise.resolve();
  const queue = [];

  const pump = () => {
    pool.forEach((eng) => {
      if (eng.busy || !queue.length) return;
      const job = queue.shift();
      eng.busy = true;
      eng.analyse(job.fen, job.depth).then((lines) => {
        eng.busy = false;
        try { port.postMessage({ id: job.id, lines }); } catch {}
        pump();
      });
    });
  };

  port.onMessage.addListener((m) => {
    if (m.t === "config") {
      pool.forEach((e) => e.stop()); pool = [];
      ready = (async () => {
        const r = await KBEngines.resolve(m.model || "lite"); // falls back to Lite if the model is not downloaded
        const n = Math.max(1, Math.min(m.workers | 0 || 1, r.maxWorkers));
        opts = { model: r.id, js: r.js, quick: m.quick !== false, quickDepth: m.quickDepth || 8, decisive: m.decisive || 1500 };
        pool = Array.from({ length: n }, () => new Engine(opts));
      })();
    } else if (m.t === "analyse") {
      ready.then(() => {
        if (!pool.length) pool = [new Engine(opts)];
        queue.push(m);
        pump();
      });
    }
  });
  port.onDisconnect.addListener(() => { pool.forEach((e) => e.stop()); pool = []; queue.length = 0; });
});

// Maia 3 (human-like move predictions) for the review panel on chess.com; only used if the user downloaded it.
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== "maia") return;
  port.onMessage.addListener(async (m) => {
    try {
      if (m.t === "status") port.postMessage({ id: m.id, installed: await KBEngines.installed("maia") });
      else if (m.t === "predict") port.postMessage({ id: m.id, ...(await KBMaia.predict(m.fen, m.eloSelf, m.eloOppo)) });
    } catch (e) { try { port.postMessage({ id: m.id, error: String((e && e.message) || e) }); } catch {} }
  });
  port.onDisconnect.addListener(() => KBMaia.close());
});
