// Training: daily puzzle, weaknesses (own mistakes), openings and endgames, plus the full-screen trainer.
// Shared by the dashboard (extension and web) and the phone layout of the web app. The page passes what differs:
//   cls       move classes { name, sym, col }
//   user()    chess.com name            moments()  own key moments [{ p, cls, san, fen, uci, best, loss, color, opp, ts, id }]
//   engine()  { model, depth }          open(cfg)  opens an engine { analyse(fen, depth), close() }
//   storage   { get(), set(value) }     go(sub)    shows a part of the training page
//   noMistakes() HTML shown when nothing is analysed yet, bindNoMistakes(root) optional
//   toast(text)
//   background  optional, analyses more of the user's games while they train:
//               { pending() -> number, start() -> Promise, next(onProgress(p, label), isCancelled) -> Promise<{ label } | null>, stop() }
window.KBTraining = (() => {
  const Chess = window.__Chess, BAD = ["blunder", "mistake", "miss"], SUBS = ["daily", "weaknesses", "openings", "endgames"];
  const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const asMove = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  const uciOf = (m) => m.from + m.to + (m.promotion || "");
  const dayKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };

  // ---------- Moves in plain words (not everyone reads notation) ----------
  const NAME = { p: "Pawn", n: "Knight", b: "Bishop", r: "Rook", q: "Queen", k: "King" };
  const A = { p: "a pawn", n: "a knight", b: "a bishop", r: "a rook", q: "a queen" };
  const THE = { n: "the knight", b: "the bishop", r: "the rook", q: "the queen" };
  function say(mv) {
    if (mv.flags.includes("k")) return t("Castle kingside");
    if (mv.flags.includes("q")) return t("Castle queenside");
    const s = t(mv.captured ? "{p} takes on {sq}" : "{p} to {sq}", { p: t(NAME[mv.piece]), sq: mv.to });
    return mv.promotion ? s + ", " + t("becomes a queen") : s;
  }
  const sayFull = (mv) => (mv.san === mv.to ? say(mv) : `${say(mv)} (${mv.san})`);
  function tryMove(fen, uci) { try { const g = new Chess(fen); return { mv: g.move(asMove(uci)), g }; } catch { return null; } }
  const evS = (l, sign) => (!l ? "–" : l.mate !== undefined ? (sign * l.mate > 0 ? "+" : "−") + "M" + Math.abs(l.mate) : (sign * l.cp >= 0 ? "+" : "−") + (Math.abs(l.cp) / 100).toFixed(1));
  // What a move achieves, in one sentence. `line`: engine line for the side that moves, if known
  function whyMove(fen, uci, line) {
    const r = tryMove(fen, uci); if (!r || !r.mv) return "";
    const { mv, g } = r, before = new Chess(fen), foe = mv.color === "w" ? "b" : "w";
    if (g.isCheckmate()) return t("That is checkmate.");
    if (line && line.mate !== undefined && line.mate > 0) return t("This forces checkmate in {n} moves.", { n: line.mate });
    if (mv.captured) return t(g.attackers(mv.to, foe).length ? "Captures {piece}." : "Wins {piece} for free.", { piece: t(A[mv.captured]) });
    if (g.inCheck()) return t("Gives check, so your opponent has to react.");
    if (THE[mv.piece] && before.attackers(mv.from, foe).length) return t("Brings {piece} out of danger.", { piece: t(THE[mv.piece]) });
    return t("A good move that keeps your position healthy.");
  }
  function replyText(fen, line) {
    if (!line || !line.uci) return "";
    const r = tryMove(fen, line.uci); if (!r || !r.mv) return "";
    const { mv, g } = r, m = sayFull(mv);
    // this is the opponent's answer to your move, not a hint for you: say so plainly
    if (g.isCheckmate()) return t("Your opponent answers {m}: checkmate.", { m });
    if (line.mate !== undefined && line.mate > 0) return t("Your opponent answers {m} and mates you in {n} moves.", { m, n: line.mate });
    if (mv.captured && !g.attackers(mv.to, mv.color === "w" ? "b" : "w").length) return t("Your opponent answers {m} and wins {piece}.", { m, piece: t(A[mv.captured]) });
    return t("Your opponent answers {m}.", { m });
  }

  function create(env) {
    const CLS = env.cls, boardSvg = KBBoard.svg;
    const badge = (c) => `<span class="trn-badge" style="background:${CLS[c].col}">${CLS[c].sym}</span>`;

    // ---------- Progress: streak, solved puzzles, finished lessons ----------
    const EMPTY = () => ({ days: {}, solved: {}, total: { done: 0, first: 0 }, dailies: {}, lessons: {} });
    let P = EMPTY();
    const load = async () => {
      const v = await env.storage.get().catch(() => null);
      P = { ...EMPTY(), ...(v && typeof v === "object" ? v : {}) };
      const d = EMPTY(); Object.keys(d).forEach((k) => { if (!P[k] || typeof P[k] !== "object") P[k] = d[k]; });
    };
    const has = (k) => !!(P.days[k] && P.days[k].done > 0);
    function streak() {
      const at = (n) => dayKey(ago(n));
      let off = has(at(0)) ? 0 : 1, cur = 0;
      while (has(at(off))) { cur++; off++; }
      let best = 0, run = 0, prev = null;
      Object.keys(P.days).filter(has).sort().forEach((k) => { const d = new Date(k + "T12:00:00"); run = prev && Math.round((d - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
      return { cur, best, today: has(at(0)), last: Array.from({ length: 14 }, (_, i) => has(at(13 - i))) };
    }
    const nDays = (n) => t(n === 1 ? "{n} day" : "{n} days", { n });
    const flame = (s) => `<span class="trn-flame${s.today ? " on" : ""}" aria-hidden="true">🔥</span>`;
    const dots = (s) => `<div class="trn-dots" aria-hidden="true">${s.last.map((on, i) => `<i class="${on ? "on" : ""}${i === 13 ? " now" : ""}"></i>`).join("")}</div>`;
    function record(job, first) {
      const today = dayKey(new Date()), before = streak().cur, d = (P.days[today] = P.days[today] || { done: 0, first: 0 });
      d.done++; P.total.done++; if (first) { d.first++; P.total.first++; }
      P.solved[job.key] = today;
      if (job.type === "opening" || job.type === "endgame") P.lessons[job.key] = { at: today, n: ((P.lessons[job.key] || {}).n || 0) + 1 };
      if (job.day) P.dailies[job.day] = today;
      env.storage.set(P);
      const now = streak().cur;
      if (now > before) env.toast(t("Streak: {n}", { n: nDays(now) }));
    }

    // ---------- Jobs: everything the trainer can run ----------
    const keyOf = (m) => m.id + ":" + m.p;
    const mistakes = () => env.moments().filter((m) => BAD.includes(m.cls)).sort((a, b) => b.loss - a.loss || b.ts - a.ts);
    const mistakeJob = (m) => ({ type: "mistake", key: keyOf(m), side: m.color, fen: m.fen, m });
    function puzzleJob(line, extra) {
      const [id, fen, moves, rating, themes] = line.split("|"), mv = moves.split(" ");
      return { type: "puzzle", key: "li:" + id, id, fen, side: fen.split(" ")[1] === "w" ? "b" : "w", moves: mv, rating: +rating, themes: themes ? themes.split(",") : [], ...extra };
    }
    // Same calendar date, same puzzle, for everyone
    function dailyJob(d = new Date()) {
      const L = KBPuzzles.daily, n = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5);
      return puzzleJob(L[((n % L.length) + L.length) % L.length], { day: dayKey(d) });
    }
    const dailyDone = (d = new Date()) => !!P.dailies[dayKey(d)];
    const startFen = new Chess().fen();
    const openingJob = (o, recall) => ({ type: "opening", key: "op:" + o.id, side: o.side, fen: startFen, o, recall });
    const endgameJob = (e) => ({ type: "endgame", key: "eg:" + e.id, side: e.fen.split(" ")[1], fen: e.fen, e });
    const afterFirst = (j) => tryMove(j.fen, j.moves[0]).g.fen();
    const level = (r) => t(r < 850 ? "Easy" : r < 1100 ? "Medium" : "Hard");
    const sideText = (c) => t(c === "w" ? "White to move" : "Black to move");

    // ---------- Pages ----------
    let sub = "daily", sort = "loss", shown = 24;
    const SUB = { daily: "Daily puzzle", weaknesses: "Weaknesses", openings: "Openings", endgames: "Endgames" };
    function view(want) {
      if (SUBS.includes(want)) sub = want;
      const s = streak();
      return `<div class="trn">
        <div class="trn-streak">${flame(s)}<div><b>${s.cur ? t("{n} in a row", { n: nDays(s.cur) }) : t("No streak yet")}</b>
          <span>${s.today ? t("Trained today.") : s.cur ? t("Train today to keep your streak.") : t("Finish any exercise to start one.")} ${s.best > 1 ? t("Best: {n}", { n: nDays(s.best) }) : ""}</span></div>${dots(s)}</div>
        <div class="trn-tabs" role="tablist">${SUBS.map((k) => `<button role="tab" aria-selected="${k === sub}" class="${k === sub ? "on" : ""}" data-sub="${k}">${t(SUB[k])}</button>`).join("")}</div>
        <div class="trn-page">${{ daily: pageDaily, weaknesses: pageWeak, openings: pageOpenings, endgames: pageEndgames }[sub]()}</div></div>`;
    }
    function pageDaily() {
      const j = dailyJob(), done = dailyDone();
      return `<div class="trn-hero"><div class="trn-mini">${boardSvg(afterFirst(j), j.side === "b", j.moves[0].match(/../g).slice(0, 2))}</div>
        <div><h2>${new Date().toLocaleDateString(KB_I18N.locale(), { weekday: "long", day: "numeric", month: "long" })}</h2>
          <p>${sideText(j.side)} · ${level(j.rating)}</p>
          <p>${done ? t("Solved. The next one comes tomorrow.") : t("Everyone gets the same puzzle today. Find the best moves.")}</p>
          <button class="trn-btn primary" data-daily="0">${done ? t("Play again") : t("Solve puzzle")}</button></div></div>
        <h3>${t("Earlier days")}</h3>
        <div class="trn-grid small">${[1, 2, 3, 4, 5, 6].map((n) => { const d = ago(n), x = dailyJob(d); return card({ attr: `data-daily="${n}"`, fen: afterFirst(x), flip: x.side === "b", title: d.toLocaleDateString(KB_I18N.locale(), { weekday: "short", day: "numeric", month: "short" }), sub: level(x.rating), done: dailyDone(d) }); }).join("")}</div>`;
    }
    const card = (c) => `<button class="trn-card" ${c.attr}>${boardSvg(c.fen, c.flip)}<span class="trn-cap"><b>${c.lead || ""}${esc(c.title)}</b>${c.done ? `<i class="trn-ok" title="${t("Solved")}">✓</i>` : ""}</span><span class="trn-sub">${esc(c.sub)}</span></button>`;
    function pageWeak() {
      const L = mistakes();
      if (!L.length) return `${bgBox()}<div class="trn-empty"><h2>${t("No puzzles yet")}</h2><p>${t("Your blunders, mistakes and misses become puzzles once games are analysed.")}</p>${env.background ? "" : env.noMistakes ? env.noMistakes() : ""}</div>`;
      const open = L.filter((m) => !P.solved[keyOf(m)]).length;
      return `${bgBox()}<p class="trn-lead">${t("Positions from your own games where a better move was possible.")}</p>
        <div class="trn-row"><button class="trn-btn primary" data-weak="next">${open ? t(open === 1 ? "Train {n} open mistake" : "Train {n} open mistakes", { n: open }) : t("Train again")}</button>
          <label class="trn-sort">${t("Sort")} <select data-sort><option value="loss" ${sort === "loss" ? "selected" : ""}>${t("Biggest loss")}</option><option value="recent" ${sort === "recent" ? "selected" : ""}>${t("Newest")}</option></select></label></div>
        <div class="trn-grid">${sorted(L).slice(0, shown).map((m) => card({ attr: `data-weak="${esc(keyOf(m))}"`, fen: m.fen, flip: m.color === "b", lead: badge(m.cls), title: CLS[m.cls].name, sub: `${t("vs {opp}", { opp: m.opp || "?" })} · ${t("Move {n}", { n: Math.ceil(m.p / 2) })} · −${m.loss} %`, done: P.solved[keyOf(m)] })).join("")}</div>
        ${L.length > shown ? `<button class="trn-btn" data-more>${t("Show more")}</button>` : ""}`;
    }
    const sorted = (L) => (sort === "recent" ? L.slice().sort((a, b) => b.ts - a.ts || a.p - b.p) : L);
    function pageOpenings() {
      const end = (o) => { const g = new Chess(); o.moves.forEach((m) => g.move(Array.isArray(m) ? m[0] : m)); return g.fen(); };
      const list = (side) => KBLessons.openings.filter((o) => o.side === side).map((o) => card({ attr: `data-op="${o.id}"`, fen: end(o), flip: side === "b", title: t(o.name), sub: t(o.about), done: P.lessons["op:" + o.id] })).join("");
      return `<p class="trn-lead">${t("First you play the moves with arrows and a short explanation, then once more from memory.")}</p>
        <h3>${t("With White")}</h3><div class="trn-grid">${list("w")}</div><h3>${t("With Black")}</h3><div class="trn-grid">${list("b")}</div>`;
    }
    const goalText = (e) => t(e.goal === "win" ? "Checkmate the king" : e.goal === "promote" ? "Get a queen" : "Hold the draw");
    function pageEndgames() {
      const n = KBPuzzles.endgame.filter((l) => P.solved["li:" + l.split("|")[0]]).length;
      return `<p class="trn-lead">${t("Play these positions against the engine until you reach the goal.")}</p>
        <div class="trn-grid">${KBLessons.endgames.map((e) => card({ attr: `data-eg="${e.id}"`, fen: e.fen, flip: e.fen.split(" ")[1] === "b", title: t(e.name), sub: goalText(e), done: P.lessons["eg:" + e.id] })).join("")}</div>
        <h3>${t("Endgame puzzles")}</h3><p class="trn-lead">${t("{a} of {b} solved. They get harder as you go.", { a: n, b: KBPuzzles.endgame.length })}</p>
        <button class="trn-btn primary" data-egp>${t("Solve puzzles")}</button>`;
    }
    function bind(root) {
      const on = (sel, f) => root.querySelectorAll(sel).forEach((b) => (b.onclick = () => f(b)));
      on("[data-sub]", (b) => env.go(b.dataset.sub));
      on("[data-daily]", (b) => openDaily(+b.dataset.daily));
      on("[data-weak]", (b) => (b.dataset.weak === "next" ? openMistakes() : openMistake(b.dataset.weak)));
      on("[data-more]", () => { shown += 24; env.go(sub); });
      on("[data-op]", (b) => start([openingJob(KBLessons.openings.find((o) => o.id === b.dataset.op))], 0, t("Openings")));
      on("[data-eg]", (b) => { const L = KBLessons.endgames; start(L.map(endgameJob), L.findIndex((e) => e.id === b.dataset.eg), t("Endgames")); });
      on("[data-egp]", () => {
        const L = KBPuzzles.endgame.map((l) => puzzleJob(l)), open = L.filter((j) => !P.solved[j.key]);
        start(open.length ? open : L, 0, t("Endgame puzzles"));
      });
      const s = root.querySelector("[data-sort]"); if (s) s.onchange = () => { sort = s.value; env.go(sub); };
      bgBind(root);
      bgRun(); // whoever is in Training gets more puzzles in the background
      if (env.bindNoMistakes) env.bindNoMistakes(root);
    }
    // ----- more puzzles in the background: while Training is open, the next unanalysed game is analysed -----
    const BG = { on: false, label: "", p: 0, extra: 0, found: 0, err: "" };
    const openCount = () => mistakes().filter((m) => !P.solved[keyOf(m)]).length;
    const wanted = () => BG.extra > 0 || openCount() < 5; // keeps a small stock of open mistakes, the button asks for more
    function bgBox() {
      if (!env.background) return "";
      const left = env.background.pending();
      const txt = BG.on && BG.label ? t("Analysing your game vs {opp} … {n}%", { opp: BG.label, n: Math.round(BG.p * 100) })
        : BG.err ? BG.err : left ? (BG.found ? t("{n} new mistakes found. {m} games are not analysed yet.", { n: BG.found, m: left }) : t("{m} of your games are not analysed yet.", { m: left }))
        : t("All your loaded games are analysed.");
      return `<div class="trn-bg" id="trnBg"><span class="trn-bgtxt">${esc(txt)}</span>${BG.on ? `<i class="trn-bgbar"><i style="width:${(BG.p * 100).toFixed(0)}%"></i></i>` : ""}
        ${left ? `<button class="trn-btn" data-bgmore>${t("Analyse 3 more games")}</button>` : ""}</div>`;
    }
    function bgPaint() {
      const el = document.getElementById("trnBg"); if (!el) return;
      const tmp = document.createElement("div"); tmp.innerHTML = bgBox(); el.replaceWith(tmp.firstElementChild || ""); bgBind(document);
      if (T) $("#trStreak").title = BG.on && BG.label ? t("Analysing your game vs {opp} … {n}%", { opp: BG.label, n: Math.round(BG.p * 100) }) : "";
    }
    function bgBind(root) { const b = root.querySelector("[data-bgmore]"); if (b) b.onclick = () => { BG.extra += 3; BG.err = ""; bgRun(); bgPaint(); }; }
    async function bgRun() {
      const B = env.background;
      if (!B || BG.on || !B.pending() || !wanted()) return;
      BG.on = true; BG.err = ""; bgPaint();
      try {
        await B.start();
        while (BG.on && B.pending() && wanted()) {
          if (document.hidden) { await sleep(1500); continue; } // nothing happens in a background tab
          const before = mistakes().length;
          const r = await B.next((p, label) => { BG.p = p; BG.label = label; bgPaint(); }, () => !BG.on);
          if (!r) break;
          BG.p = 0; BG.label = ""; if (BG.extra > 0) BG.extra--;
          const fresh = Math.max(0, mistakes().length - before);
          BG.found += fresh;
          if (fresh && !T && sub === "weaknesses" && document.getElementById("trnBg")) env.go(sub); // the new puzzles show up in the list
        }
      } catch (e) { if (BG.on) BG.err = t("The background analysis stopped: {msg}", { msg: (e && e.message) || e }); }
      BG.on = false; BG.label = ""; B.stop(); bgPaint();
    }
    // the page calls this when the user leaves Training
    const stopBackground = () => { if (!BG.on) return; BG.on = false; BG.extra = 0; env.background.stop(); }; // closing the engine ends the running game at once

    const openDaily = (n = 0) => { sub = "daily"; start([dailyJob(ago(n))], 0, t("Daily puzzle")); };
    function openMistakes() { sub = "weaknesses"; const L = mistakes(), open = L.filter((m) => !P.solved[keyOf(m)]); start((open.length ? open : L).map(mistakeJob), 0, t("Weaknesses")); }
    function openMistake(key) { sub = "weaknesses"; const L = sorted(mistakes()), i = L.findIndex((m) => keyOf(m) === key); if (i >= 0) start(L.map(mistakeJob), i, t("Weaknesses")); }
    // Small tile for the overview / home page; the button gets [data-daily-tile]
    function dailyTile() {
      const j = dailyJob(), s = streak(), done = dailyDone();
      return `<div class="trn trn-tile"><div class="trn-mini">${boardSvg(afterFirst(j), j.side === "b", j.moves[0].match(/../g).slice(0, 2))}</div>
        <div><p>${done ? t("Solved. The next one comes tomorrow.") : `${sideText(j.side)} · ${level(j.rating)}`}</p><p class="trn-tile-s">${flame(s)} ${nDays(s.cur)}</p>
        <button class="trn-btn primary" data-daily-tile>${done ? t("Go to training") : t("Solve puzzle")}</button></div></div>`;
    }

    // ---------- Full-screen trainer ----------
    let T = null, board = null, engineP = null;
    const cache = {};
    function dom() {
      if ($("#trfull")) return;
      const d = document.createElement("div");
      d.id = "trfull"; d.className = "trn trn-full"; d.hidden = true;
      d.innerHTML = `<header class="trn-bar"><button class="trn-btn" id="trBack"></button><b id="trHead"></b><span class="trn-barend"><span id="trStreak"></span><button class="trn-btn icon" id="trSnd"></button></span></header>
        <div class="trn-stage"><div class="trn-left"><div class="trn-player" id="trTop"></div><div id="trBoard"></div><div class="trn-player" id="trBot"></div></div>
        <aside class="trn-side"><div class="trn-task" id="trTask"></div><div class="trn-steps" id="trSteps"></div><div id="trRes" class="trn-res" aria-live="polite"></div>
          <div class="trn-btns" id="trBtns"></div><div class="trn-help" id="trHelp"></div></aside></div>`;
      document.body.appendChild(d);
      $("#trBack").onclick = close;
      $("#trSnd").onclick = () => { KBBoard.setSound(!KBBoard.soundOn()); soundBtn(); if (KBBoard.soundOn()) KBBoard.sound("move"); };
      document.addEventListener("keydown", (e) => {
        if (!T || e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key.toLowerCase(), hit = (id) => { const b = $(id); if (b) { e.preventDefault(); b.click(); } };
        if (k === "escape") close(); else if (k === "h") hit("#trHint"); else if (k === "r") { hit("#trRetry"); hit("#trLook"); } else if (k === "n") hit("#trNext");
      });
    }
    const soundBtn = () => { const b = $("#trSnd"); b.textContent = KBBoard.soundOn() ? "🔊" : "🔇"; b.title = KBBoard.soundOn() ? t("Sound on") : t("Sound off"); b.setAttribute("aria-label", b.title); };
    function start(jobs, i, head) {
      if (!jobs.length) return;
      dom();
      T = { jobs, i };
      $("#trfull").hidden = false; document.body.classList.add("trn-open");
      $("#trBack").textContent = "← " + t("Training"); $("#trHead").textContent = head;
      $("#trHelp").textContent = t("Right-click and drag draws arrows, right-click a square marks it. Keys: H hint, R retry, N next.");
      soundBtn();
      if (board) board.destroy();
      board = KBBoard.create($("#trBoard"), {
        enabled: () => !!T && T.state === "play",
        canSelect: (q) => { const p = T.ch.get(q); return !!p && p.color === T.ch.turn(); },
        legal: (q) => T.ch.moves({ square: q, verbose: true }).map((x) => x.to),
        onBlocked: () => env.toast(T.ch.inCheck() ? t("You are in check: only moves that stop the check are allowed.") : t("This piece cannot move right now: it is blocked or pinned to the king.")),
        onMove: (f, to, dropped) => userMove(f, to, dropped),
      });
      loadJob();
    }
    function close(silent) {
      if (!T) return;
      T = null; $("#trfull").hidden = true; document.body.classList.remove("trn-open");
      if (board) { board.destroy(); board = null; }
      if (engineP) { engineP.then((e) => e.close()).catch(() => {}); engineP = null; }
      if (silent !== true) env.go(sub);
    }
    // `run` changes with every position that is loaded: anything async checks it before touching the board
    let run = 0;
    const alive = (id) => !!T && run === id;
    const play = (mv, animate = true) => { board.applyMove(mv, animate); KBBoard.sound(KBBoard.sndFor(mv, T.ch.inCheck())); };

    async function loadJob() {
      const job = T.jobs[T.i], id = ++run;
      Object.assign(T, { job, ch: new Chess(job.fen), lastReply: "", state: "intro", fails: 0, hints: 0, log: [], fail: null, offer: null, asked: new Set(), note: "", ply: 0, showSol: false, own: 0 });
      T.max = job.type === "puzzle" ? job.moves.length >> 1 : job.type === "opening" ? job.o.moves.filter(Array.isArray).length : job.type === "mistake" ? 3 : 0;
      board.setFlipped(job.side === "b"); board.setPosition(job.fen); board.clearMarks();
      const who = (el, name, side) => { $(el).innerHTML = `<span class="trn-pc ${side}"></span><b>${esc(name)}</b>`; };
      who("#trTop", job.m ? job.m.opp || "?" : t("Opponent"), job.side === "w" ? "b" : "w"); who("#trBot", env.user() || t("You"), job.side);
      const s = streak(); $("#trStreak").innerHTML = `${flame(s)} ${nDays(s.cur)}`;
      if (job.type === "mistake") await showOwnMove(id);
      else if (job.type === "puzzle") {
        panel(); await sleep(600); if (!alive(id)) return;
        play(T.ch.move(asMove(job.moves[0]))); T.ply = 1;
        await sleep(250); if (alive(id)) ready();
      } else if (job.type === "opening") await openingStep(id);
      else ready();
    }
    // Shows what was played in the game, then takes it back
    async function showOwnMove(id) {
      const { job } = T, m = job.m, r = tryMove(job.fen, m.uci);
      T.state = "intro"; T.fail = null; panel();
      if (!r || !r.mv) return ready();
      await sleep(600); if (!alive(id)) return;
      board.applyMove(r.mv, true); KBBoard.sound(KBBoard.sndFor(r.mv, r.g.inCheck())); board.setBadge(r.mv.to, CLS[m.cls].sym, CLS[m.cls].col); panel();
      await sleep(1900); if (!alive(id)) return;
      await board.undoMove(r.mv); if (!alive(id)) return;
      ready();
    }
    function ready() { T.state = "play"; panel(); }

    // ----- engine -----
    async function analyse(fen) {
      const k = FGRCore.fenKey(fen);
      if (cache[k]) return cache[k];
      const cfg = env.engine();
      if (!engineP) engineP = env.open({ workers: 1, model: cfg.model, quick: false, quickDepth: 8, decisive: 3000 });
      let lines;
      try { lines = await (await engineP).analyse(fen, Math.min(cfg.depth || 14, 14)); } catch (e) { engineP = null; throw e; } // the next move starts a fresh engine
      if (!lines || !lines.length) throw new Error("no line");
      return (cache[k] = lines);
    }
    const winOf = (l) => FGRCore.wp(FGRCore.effCp(l));
    const clsOf = (l) => (l <= 0.02 ? "excellent" : l <= 0.05 ? "good" : l <= 0.1 ? "inaccuracy" : l <= 0.2 ? "mistake" : "blunder");

    // ----- your move -----
    async function userMove(from, to, dropped) {
      const { ch, job } = T, id = run, pc = ch.get(from), fen = ch.fen();
      let mv; try { mv = ch.move({ from, to, promotion: pc && pc.type === "p" && /[18]$/.test(to) ? "q" : undefined }); } catch { return; }
      const uci = uciOf(mv), e = { mv, uci, fen, title: sayFull(mv) };
      play(mv, !dropped); T.state = "check"; T.hintShown = false;
      if (job.type === "opening") return openingMove(id, e);
      if (job.type === "puzzle") return puzzleMove(id, e);
      panel();
      try {
        const before = await analyse(fen), over = ch.isGameOver();
        const after = over ? null : await analyse(ch.fen());
        if (!alive(id)) return;
        e.before = before; e.after = after;
        e.win = ch.isCheckmate() ? 1 : over ? 0.5 : 1 - winOf(after[0]); e.over = over;
        e.loss = Math.max(0, winOf(before[0]) - e.win);
        // the engine's own second choice: compare both lines of the same search, two separate searches differ by a few % of noise
        if (before[1] && before[1].uci === uci) e.loss = Math.max(0, winOf(before[0]) - winOf(before[1]));
      } catch {
        if (!alive(id)) return;
        env.toast(t("The engine could not check this move."));
        ch.undo(); await board.undoMove(mv); return alive(id) && ready();
      }
      if (job.type === "mistake") mistakeMove(id, e); else endgameMove(id, e);
    }
    function good(e, text) { e.ok = true; e.text = text; T.log.push(e); board.setBadge(e.mv.to, CLS[e.cls].sym, CLS[e.cls].col); }
    function wrong(e, text) { T.fails++; T.state = "fail"; T.fail = { ...e, text }; T.showSol = false; board.setBadge(e.mv.to, CLS[e.cls].sym, CLS[e.cls].col); KBBoard.sound("wrong"); panel(); }
    async function opponent(id, uci, wait = 600) {
      T.state = "wait"; panel(); await sleep(wait); if (!alive(id)) return false;
      const mv = T.ch.move(asMove(uci)); T.lastReply = sayFull(mv); play(mv); return true;
    }
    function finish() {
      T.state = "solved"; KBBoard.sound("done");
      record(T.job, T.fails === 0 && T.hints === 0);
      const s = streak(); $("#trStreak").innerHTML = `${flame(s)} ${nDays(s.cur)}`;
      panel();
    }
    const evalText = (e) => t("Evaluation for you: {b} before, {a} now.", { a: evS(e.after && e.after[0], -1), b: evS(e.before[0], 1) });

    async function mistakeMove(id, e) {
      const { m } = T.job, first = !T.log.length, same = first && e.uci === m.uci, isBest = !same && (e.uci === e.before[0].uci || (first && e.uci === m.best));
      e.cls = same ? m.cls : isBest ? "best" : clsOf(e.loss);
      if (same || !["best", "excellent", "good"].includes(e.cls)) {
        return wrong(e, `${same ? t("That is the move from your game.") : t("This costs {n}% win chance.", { n: Math.round(e.loss * 100) })} ${e.after ? replyText(T.ch.fen(), e.after[0]) : ""} ${e.after ? evalText(e) : ""}`);
      }
      // a decent move, but a clearly better one exists: say so once and let the player decide
      if (!isBest && betterExists(e) && !T.asked.has(e.fen)) {
        T.asked.add(e.fen); T.offer = e; T.state = "better"; board.setBadge(e.mv.to, CLS[e.cls].sym, CLS[e.cls].col); KBBoard.sound("correct");
        return panel();
      }
      accept(id, e);
    }
    // Worth another look: at least 3% win chance more, or a forced mate that was missed. Tiny differences are only engine noise.
    function betterExists(e) {
      const top = e.before[0], mine = e.after && e.after[0];
      if (e.over) return false;
      return e.loss >= 0.03 || (top.mate > 0 && top.mate <= 4 && !(mine && mine.mate < 0));
    }
    async function accept(id, e) {
      good(e, whyMove(e.fen, e.uci, e.uci === e.before[0].uci ? e.before[0] : null));
      if (e.over || T.log.length >= T.max || e.win >= 0.93) return finish();
      if (T.state !== "better") KBBoard.sound("correct");
      T.offer = null;
      if (await opponent(id, e.after[0].uci)) { if (T.ch.isGameOver()) finish(); else ready(); }
    }
    async function lookAgain() {
      const e = T && T.offer, id = run; if (!e) return;
      T.state = "wait"; T.offer = null; T.hintShown = false; T.ch.undo();
      await board.undoMove(e.mv); if (alive(id)) ready();
    }
    const takeIt = () => { if (T && T.offer) accept(run, T.offer); };
    async function puzzleMove(id, e) {
      const { job, ch } = T, want = job.moves[T.ply];
      if (e.uci === want || ch.isCheckmate()) {
        e.cls = "best"; good(e, whyMove(e.fen, e.uci)); T.ply++;
        if (ch.isCheckmate() || T.ply >= job.moves.length) return finish();
        KBBoard.sound("correct");
        if (await opponent(id, job.moves[T.ply])) { T.ply++; ready(); }
        return;
      }
      e.cls = "mistake"; e.best = want; wrong(e, t("There is something better."));
      // explain why, as soon as the engine has looked at it
      const f = T.fail, fen = ch.fen();
      if (!ch.isGameOver()) Promise.all([analyse(e.fen), analyse(fen)]).then(([b, a]) => {
        if (!alive(id) || T.fail !== f) return;
        const loss = winOf(b[0]) - (1 - winOf(a[0]));
        if (loss <= 0.05) { // not the solution, but no mistake either
          T.fails--; f.cls = "good"; f.ok = true; f.text = t("A good move. The puzzle is looking for an even better one."); board.setBadge(e.mv.to, CLS.good.sym, CLS.good.col);
        } else f.text = `${t("There is something better.")} ${replyText(fen, a[0])}`;
        panel();
      }).catch(() => {});
    }

    // ----- openings: guided first, then from memory -----
    async function openingStep(id) {
      const { job } = T, L = job.o.moves;
      while (T.ply < L.length && !Array.isArray(L[T.ply])) {
        T.state = "wait"; panel(); await sleep(T.ply ? 650 : 500); if (!alive(id)) return;
        play(T.ch.move(L[T.ply])); T.ply++;
      }
      if (T.ply >= L.length) {
        if (job.recall) return finish();
        T.state = "learned"; KBBoard.sound("done"); return panel();
      }
      T.next = new Chess(T.ch.fen()).move(L[T.ply][0]); T.note = t(L[T.ply][1]);
      ready();
      if (!job.recall) board.setHint(uciOf(T.next));
    }
    function openingMove(id, e) {
      const { job } = T;
      if (e.uci !== uciOf(T.next)) { e.cls = "inaccuracy"; e.best = uciOf(T.next); return wrong(e, t("Not part of this line. Here you play {m}.", { m: sayFull(T.next) })); }
      e.cls = "book"; good(e, T.note); T.ply++;
      if (job.recall) KBBoard.sound("correct");
      panel(); openingStep(id);
    }

    // ----- endgames against the engine -----
    async function endgameMove(id, e) {
      const { job, ch } = T, g = job.e, win = g.goal !== "draw";
      e.cls = e.uci === e.before[0].uci ? "best" : clsOf(e.loss);
      const bad = win ? !ch.isCheckmate() && (e.over || e.win < 0.7) : e.win < 0.3;
      if (bad) {
        if (["best", "excellent", "good"].includes(e.cls)) e.cls = "mistake";
        return wrong(e, ch.isStalemate() ? t("Stalemate: your opponent has no move, so it is a draw.") : `${win ? t("Now the win is gone.") : t("Now the position is lost.")} ${e.after ? replyText(ch.fen(), e.after[0]) : ""}`);
      }
      if (!["best", "excellent", "good"].includes(e.cls)) e.cls = "good"; // still reaches the goal
      T.own++; good(e, whyMove(e.fen, e.uci, win && e.uci === e.before[0].uci ? e.before[0] : null));
      if (ch.isCheckmate() || (g.goal === "promote" && e.mv.promotion) || (!win && (e.over || T.own >= g.moves))) return finish();
      if (!(await opponent(id, e.after[0].uci, 450))) return;
      if (ch.isGameOver()) { // draw by repetition, 50 moves …
        if (!win) return finish();
        T.fails++; T.state = "fail"; T.fail = null; KBBoard.sound("wrong"); return panel();
      }
      ready();
    }

    // ----- buttons -----
    async function hint() {
      if (!T || T.state !== "play") return;
      const id = run, { job } = T;
      let best = job.type === "puzzle" ? job.moves[T.ply] : job.type === "opening" ? uciOf(T.next) : job.type === "mistake" && !T.log.length ? job.m.best : null;
      if (!best) { try { best = (await analyse(T.ch.fen()))[0].uci; } catch { return; } }
      if (!alive(id) || T.state !== "play") return;
      T.hints++;
      if (T.hintShown) board.setHint(best); else board.setHintSquare(best.slice(0, 2)); // first the piece, then the whole move
      T.hintShown = true;
    }
    async function retry() {
      if (!T || T.state !== "fail") return;
      const f = T.fail, id = run;
      if (!f) return loadJob();
      T.state = "wait"; T.fail = null; T.showSol = false; T.hintShown = false;
      T.ch.undo(); board.setHint(null); await board.undoMove(f.mv);
      if (!alive(id)) return;
      ready();
      if (T.job.type === "opening" && !T.job.recall) board.setHint(uciOf(T.next));
    }
    async function solution() {
      const f = T && T.fail, id = run; if (!f) return;
      const best = f.best || f.before[0].uci, r = tryMove(f.fen, best); if (!r || !r.mv) return;
      T.hints++; T.showSol = true; T.state = "wait"; panel();
      T.ch.undo(); await board.undoMove(f.mv); if (!alive(id)) return;
      board.applyMove(r.mv, true); KBBoard.sound(KBBoard.sndFor(r.mv, r.g.inCheck())); board.setBadge(r.mv.to, CLS.best.sym, CLS.best.col);
      f.sol = { title: sayFull(r.mv), text: whyMove(f.fen, best, f.before ? f.before[0] : null), mv: r.mv };
      T.state = "shown"; panel();
    }
    async function afterSolution() {
      const f = T.fail, id = run; if (!f) return;
      T.state = "wait"; T.fail = null; T.showSol = false;
      await board.undoMove(f.sol.mv); if (alive(id)) ready();
    }
    function replay() { const id = ++run; T.ch = new Chess(T.job.fen); T.log = []; board.setPosition(T.job.fen); showOwnMove(id); }
    const next = () => { T.i++; loadJob(); };

    // ----- side panel -----
    const row = (cls, title, text, kind) => `<div class="trn-verdict ${kind}">${badge(cls)}<div><b>${esc(title)}</b><div>${esc(text)}</div></div></div>`;
    function task() {
      const { job, state } = T;
      if (job.type === "mistake") {
        const r = tryMove(job.fen, job.m.uci), mv = r && r.mv;
        const when = `${t("vs {opp}", { opp: job.m.opp || "?" })} · ${new Date(job.m.ts * 1000).toLocaleDateString(KB_I18N.locale())} · ${t("Move {n}", { n: Math.ceil(job.m.p / 2) })}`;
        // after the first good move the game's mistake is history: the task is now the next move
        if (T.log.length && T.lastReply) return `<h2>${t("Find the next move")}</h2><p class="trn-played">${t("Your opponent played {m}.", { m: esc(T.lastReply) })}</p><p class="trn-extra">${esc(when)}</p>`;
        return `<h2>${state === "intro" ? t("This is what you played") : t("Find a better move")}</h2><p class="trn-played">${badge(job.m.cls)} ${mv ? esc(sayFull(mv)) : esc(job.m.san)}</p><p class="trn-extra">${esc(when)}</p>`;
      }
      if (job.type === "puzzle") return `<h2>${sideText(job.side)}</h2><p>${job.day ? new Date(job.day + "T12:00:00").toLocaleDateString(KB_I18N.locale(), { day: "numeric", month: "long" }) + " · " : ""}${level(job.rating)} (${job.rating})</p>`;
      if (job.type === "opening") return `<h2>${esc(t(job.o.name))}</h2><p>${job.recall ? t("Now from memory, without arrows.") : `<span class="trn-tip">${esc(t(job.o.about))}</span>`}</p>`;
      return `<h2>${esc(t(job.e.name))}</h2><p><b>${goalText(job.e)}${job.e.moves ? " · " + t("{a} of {b} moves", { a: T.own, b: job.e.moves }) : ""}</b></p><p class="trn-tip">${esc(t(job.e.tip))}</p>`;
    }
    function panel() {
      const { job, state } = T, more = T.i + 1 < T.jobs.length, B = [];
      Object.assign($("#trfull").dataset, { state, moves: T.log.length ? "some" : "none" }); // phones show less in some states, see training.css
      $("#trTask").innerHTML = task();
      $("#trSteps").innerHTML = T.max > 1 ? Array.from({ length: T.max }, (_, i) => `<i class="${i < T.log.length ? "done" : i === T.log.length && !["solved", "learned"].includes(state) ? "cur" : ""}"></i>`).join("") : "";
      const L = job.type === "opening" || job.type === "endgame" ? T.log.slice(-1) : T.log;
      let h = state === "play" && job.type === "opening" ? "" : L.map((e) => row(e.cls, e.title, e.text, "ok")).join("");
      const say1 = (x) => (h += `<p class="trn-prompt">${esc(x)}</p>`), btn = (id, label, primary) => B.push(`<button class="trn-btn${primary ? " primary" : ""}" id="${id}">${label}</button>`);
      if (state === "play") {
        if (job.type === "opening") {
          if (!job.recall) h += `<div class="trn-note"><b>${esc(sayFull(T.next))}</b><p>${esc(T.note)}</p></div>`; else say1(t("What do you play here?"));
        } else say1(T.log.length ? t("Good. Now find the next move.") : t("Move a piece to answer."));
        if (job.type !== "opening" || job.recall) btn("trHint", t("Hint"));
        if (job.type === "mistake" && !T.log.length) btn("trReplay", `<span class="trn-long">${t("Show my move again")}</span><span class="trn-short">${t("My move")}</span>`);
        if (more) btn("trNext", t("Skip"));
      } else if (state === "better") {
        const e = T.offer, n = Math.round(e.loss * 100);
        h += row(e.cls, e.title, `${t("A good move. But there is an even better one here.")} ${n >= 1 ? t("It would bring {n}% more win chance.", { n }) : t("There is a forced checkmate.")}`, "ok");
        btn("trLook", t("Look for it"), true); btn("trTake", t("Keep my move"));
      } else if (state === "check") say1(t("Checking your move …"));
      else if (state === "fail") {
        if (T.fail) h += row(T.fail.cls, T.fail.title, T.fail.text, T.fail.ok ? "ok" : "no"); else say1(t("The game is drawn, so the win is gone."));
        btn("trRetry", t("Retry"), true); if (T.fail && job.type !== "opening") btn("trSol", t("Show solution")); if (more) btn("trNext", t("Skip"));
      } else if (state === "shown") {
        h += row("best", T.fail.sol.title, T.fail.sol.text, "ok"); btn("trAgain", t("Play it yourself"), true); if (more) btn("trNext", t("Skip"));
      } else if (state === "learned") { say1(t("That is the whole line. Now try it without help.")); btn("trRecall", t("Play from memory"), true); btn("trOver", t("Once more with arrows")); }
      else if (state === "solved") {
        h += `<p class="trn-done">${T.fails || T.hints ? t("Solved.") : t("Solved without help!")}</p>`;
        if (more) btn("trNext", t("Next"), true); btn("trDone", t("Back to training"), !more); if (job.type === "opening" || job.type === "endgame") btn("trOver", t("Play again"));
      }
      $("#trRes").innerHTML = h; $("#trBtns").innerHTML = B.join("");
      const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
      on("#trHint", hint); on("#trReplay", replay); on("#trNext", next); on("#trRetry", retry); on("#trSol", solution); on("#trAgain", afterSolution); on("#trDone", close); on("#trOver", loadJob); on("#trLook", lookAgain); on("#trTake", takeIt);
      on("#trRecall", () => { T.jobs[T.i] = openingJob(job.o, true); loadJob(); });
      const last = [...$("#trRes").querySelectorAll(".trn-verdict")].pop(); // start of the newest card, not its end
      $("#trRes").scrollTop = last ? last.offsetTop - $("#trRes").offsetTop : 0;
    }

    return { load, view, bind, dailyTile, dailyDone, openDaily, openMistake, close, isOpen: () => !!T, mistakes, keyOf, stopBackground };
  }
  return { create, SUBS };
})();
