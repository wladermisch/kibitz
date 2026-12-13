// Stockfish worker pool for the web app. Same idea as extension/offscreen.js:
// positions of a game are independent, so each worker takes different positions.
(() => {
  class Engine {
    constructor(o) {
      this.o = o;
      this.w = new Worker(o.js);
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
        if (!top || top.mate !== undefined || Math.abs(top.cp) >= decisive) return q;
      }
      return this.search(fen, depth);
    }
    stop() { this.w.terminate(); }
  }

  // Same interface as the extension's FGRCore.openEngine
  window.openWebEngine = async function (cfg) {
    const r = await KBEngines.resolve(cfg.model || "lite"); // Lite unless a downloaded model was chosen
    const opts = { js: r.js, quick: cfg.quick !== false, quickDepth: cfg.quickDepth || 8, decisive: cfg.decisive || 900 };
    const n = Math.max(1, Math.min(cfg.workers | 0 || 1, 8, r.maxWorkers));
    const pool = Array.from({ length: n }, () => new Engine(opts));
    const queue = [];
    const pump = () => pool.forEach((eng) => {
      if (eng.busy || !queue.length) return;
      const job = queue.shift(); eng.busy = true;
      eng.analyse(job.fen, job.depth).then((lines) => { eng.busy = false; job.res(lines); pump(); });
    });
    return {
      analyse: (fen, depth) => new Promise((res) => { queue.push({ fen, depth, res }); pump(); }),
      close: () => { pool.forEach((e) => e.stop()); queue.length = 0; },
    };
  };
})();
