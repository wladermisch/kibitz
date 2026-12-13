// Kibitz web app: load games from chess.com's public data, analyse them with Stockfish in the browser, review them.
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const Chess = window.__Chess;

  // ---------- Move classes (same colours as the extension) ----------
  const cls = (name, sym, col) => ({ get name() { return t(name); }, sym, col });
  const CLS = {
    brilliant: cls("Brilliant", "!!", "#26c2a3"), great: cls("Great", "!", "#749bbf"),
    best: cls("Best", "★", "#81b64c"), excellent: cls("Excellent", "👍", "#a3c96b"),
    good: cls("Good", "✓", "#95b776"), book: cls("Theory", "📖", "#a88865"),
    inaccuracy: cls("Inaccuracy", "?!", "#f7c631"), mistake: cls("Mistake", "?", "#ffa459"),
    miss: cls("Miss", "✕", "#ff7769"), blunder: cls("Blunder", "??", "#fa412d"),
  };
  const ORDER = Object.keys(CLS);
  const BADGE = ["brilliant", "great", "inaccuracy", "mistake", "miss", "blunder"];
  const BAD = ["inaccuracy", "mistake", "miss", "blunder"];
  const GLYPH = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const DRAWS = ["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"];

  // ---------- Storage ----------
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
  let SET = { depth: 12, speed: "balanced", ...LS.get("kb-settings", {}) };
  let USER = LS.get("kb-user", "");
  const saveSet = () => LS.set("kb-settings", SET);

  // Saved analyses live in IndexedDB; falls back to memory when it is unavailable (private mode)
  const MEM = new Map();
  const dbP = new Promise((res) => {
    try {
      const r = indexedDB.open("kibitz", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("games", { keyPath: "id" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch { res(null); }
  });
  async function store(mode, fn) {
    const d = await dbP;
    if (!d) return null;
    return new Promise((res) => {
      let out;
      const trx = d.transaction("games", mode);
      out = fn(trx.objectStore("games"));
      trx.oncomplete = () => res(out && "result" in out ? out.result : null);
      trx.onerror = () => res(null);
    });
  }
  const dbPut = async (rec) => { MEM.set(rec.id, rec); await store("readwrite", (s) => s.put(rec)); };
  const dbGet = async (id) => (await store("readonly", (s) => s.get(id))) || MEM.get(id) || null;
  const dbDel = async (id) => { MEM.delete(id); await store("readwrite", (s) => s.delete(id)); };
  const dbAll = async () => {
    const rows = (await store("readonly", (s) => s.getAll())) || [...MEM.values()];
    return rows.sort((a, b) => b.ts - a.ts);
  };
  const dbClear = async () => { MEM.clear(); await store("readwrite", (s) => s.clear()); };

  // ---------- Small helpers ----------
  let toastTimer;
  function toast(text) {
    const e = $("#toast"); e.textContent = text; e.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (e.hidden = true), 2400);
  }
  const f1 = (v) => (v == null ? "–" : v.toFixed(1));
  const fmtDate = (ts) => new Date(ts).toLocaleDateString(KB_I18N.locale(), { day: "numeric", month: "short", year: "numeric" });
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  async function getJson(url) {
    const r = await fetch(url);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("chess.com: HTTP " + r.status);
    return r.json();
  }
  const apiUser = () => encodeURIComponent(USER.toLowerCase());

  // ---------- Views ----------
  let current = "home";
  function show(name) {
    current = name;
    ["home", "view", "settings"].forEach((v) => ($("#v-" + v).hidden = v !== name));
    window.scrollTo(0, 0);
  }
  function route() {
    const h = location.hash;
    if (h === "#/settings") { stopRun(); show("settings"); renderSettings(); return; }
    const m = /^#\/game\/(.+)$/.exec(h);
    if (m) {
      const id = decodeURIComponent(m[1]);
      if (run && run.id === id) { show("view"); return; }
      dbGet(id).then((rec) => { if (rec) openRecord(rec); else { history.replaceState(null, "", "#/"); route(); } });
      return;
    }
    stopRun(); show("home"); renderHome();
  }

  // ---------- Home: games of an account ----------
  let ARCH = [], AIDX = 0, LIST = [], loadingGames = false, shown = 30;
  function toItem(g) {
    if (!g || !g.white || !g.black || g.rules !== "chess" || !g.pgn) return null;
    const u = USER.toLowerCase();
    const isW = (g.white.username || "").toLowerCase() === u;
    const me = isW ? g.white : g.black, opp = isW ? g.black : g.white;
    if (me.result === "aborted" || opp.result === "aborted") return null;
    const url = String(g.url);
    return {
      id: url.split("/").pop(), kind: url.includes("/daily/") ? "daily" : "live", pgn: g.pgn, ts: g.end_time * 1000, tc: g.time_class,
      color: isW ? "w" : "b", opp: opp.username, oR: opp.rating, me: me.rating,
      res: me.result === "win" ? "w" : DRAWS.includes(me.result) ? "d" : "l",
      acc: g.accuracies ? (isW ? g.accuracies.white : g.accuracies.black) : null,
    };
  }
  async function loadGames(reset) {
    if (loadingGames || !USER) return;
    loadingGames = true;
    const status = $("#gamesStatus");
    $("#gamesWrap").hidden = false;
    try {
      if (reset) {
        LIST = []; AIDX = 0; shown = 30; $("#games").innerHTML = ""; $("#moreBtn").hidden = true;
        status.textContent = t("Loading games …");
        const a = await getJson(`https://api.chess.com/pub/player/${apiUser()}/games/archives`);
        if (!a) throw new Error(t("Account “{u}” not found", { u: USER }));
        ARCH = (a.archives || []).slice().reverse();
      }
      let added = 0, months = 0;
      while (AIDX < ARCH.length && added < 12 && months < 4) {
        const data = await getJson(ARCH[AIDX++]);
        months++;
        const items = ((data && data.games) || []).map(toItem).filter(Boolean).sort((x, y) => y.ts - x.ts);
        LIST.push(...items); added += items.length;
      }
      status.textContent = LIST.length ? "" : t("No games found for this account.");
      renderGames();
    } catch (e) {
      status.textContent = e.message || t("Could not load games. Check your connection.");
    }
    loadingGames = false;
  }
  async function renderGames() {
    const saved = new Set((await dbAll()).map((r) => r.id));
    $("#games").innerHTML = LIST.slice(0, shown).map((g, i) => {
      const done = saved.has(g.id);
      return `<li><button class="item" data-i="${i}"><span class="res ${g.res}">${{ w: t("Win"), l: t("Loss"), d: t("Draw") }[g.res]}</span>
        <span class="main"><b>${esc(g.opp)}</b> <small>(${g.oR || "?"})</small><small class="sub">${esc(g.tc)} · ${fmtDate(g.ts)} · ${g.color === "w" ? t("White") : t("Black")}${g.acc != null ? " · " + t("chess.com accuracy {n}", { n: f1(g.acc) }) : ""}</small></span>
        <span class="go${done ? " done" : ""}">${done ? t("View") : t("Analyse")}</span></button></li>`;
    }).join("");
    $("#games").querySelectorAll(".item").forEach((b) => (b.onclick = () => startGame(LIST[+b.dataset.i])));
    $("#moreBtn").hidden = !LIST.length || (shown >= LIST.length && AIDX >= ARCH.length);
  }
  async function renderSaved() {
    const rows = await dbAll();
    $("#savedWrap").hidden = !rows.length;
    $("#saved").innerHTML = rows.map((r) => {
      const H = r.headers || {};
      return `<li class="saved-row"><button class="item" data-id="${esc(r.id)}"><span class="main"><b>${esc(H.White || "?")} – ${esc(H.Black || "?")}</b>
        <small class="sub">${esc(H.Date ? H.Date.replace(/\./g, "-") : fmtDate(r.ts))} · ${t("Accuracy")} ${f1(r.acc.w)} / ${f1(r.acc.b)}</small></span><span class="go done">${t("View")}</span></button>
        <button class="x" data-del="${esc(r.id)}" aria-label="${t("Delete")}">×</button></li>`;
    }).join("");
    $("#saved").querySelectorAll(".item").forEach((b) => (b.onclick = () => { history.pushState(null, "", "#/game/" + encodeURIComponent(b.dataset.id)); route(); }));
    $("#saved").querySelectorAll("[data-del]").forEach((b) => (b.onclick = async () => { await dbDel(b.dataset.del); renderSaved(); renderGames(); toast(t("Deleted")); }));
  }
  function renderHome() {
    $("#user").value = USER;
    $("#userHint").textContent = USER ? "" : t("Only public data is loaded. No password needed.");
    renderSaved();
    if (LIST.length) renderGames();
  }

  // ---------- Import (PGN or link) ----------
  function validPgn(pgn) {
    try { const c = new Chess(); c.loadPgn(pgn); return c.history().length > 0; } catch { return false; }
  }
  async function findById(id) {
    if (!USER) throw new Error(t("Enter your username above first."));
    if (!ARCH.length) {
      const a = await getJson(`https://api.chess.com/pub/player/${apiUser()}/games/archives`);
      if (!a) throw new Error(t("Account “{u}” not found", { u: USER }));
      ARCH = (a.archives || []).slice().reverse();
    }
    for (let i = 0; i < Math.min(ARCH.length, 36); i++) {
      $("#importErr").textContent = t("Searching your archive … {n}", { n: ARCH[i].split("/").slice(-2).join("/") });
      const data = await getJson(ARCH[i]);
      const g = ((data && data.games) || []).find((x) => String(x.url).endsWith("/" + id));
      if (g) { $("#importErr").textContent = ""; return toItem(g) || { id, kind: String(g.url).includes("/daily/") ? "daily" : "live", pgn: g.pgn, ts: g.end_time * 1000 }; }
    }
    throw new Error(t("Game not found in your last 36 months. Check the username."));
  }
  async function runImport() {
    const err = $("#importErr"), text = $("#importText").value.trim();
    err.textContent = "";
    if (!text) { err.textContent = t("Paste a PGN or a game link first."); return; }
    try {
      if (/^\s*\[|\b1\.\s*\S/.test(text) && !/^https?:\/\//i.test(text)) {
        if (!validPgn(text)) throw new Error(t("This PGN could not be read."));
        startGame({ id: "pgn-" + hash(text), pgn: text, ts: Date.now() });
        return;
      }
      const m = /chess\.com\/.*?(?:game\/)?(?:live|daily)\/(\d+)/i.exec(text) || /(\d{7,})/.exec(text);
      if (!m) throw new Error(t("This is neither a PGN nor a chess.com game link."));
      const item = await findById(m[1]);
      startGame(item);
    } catch (e) { err.textContent = e.message; }
  }

  // ---------- Analysis ----------
  const CACHE = {};
  let run = null;
  function engineCfg() {
    const c = navigator.hardwareConcurrency || 4;
    const workers = SET.speed === "light" ? 1 : SET.speed === "fast" ? Math.max(1, Math.min(8, c - 1)) : Math.max(1, Math.min(4, Math.ceil(c / 2)));
    return { workers, quick: true, quickDepth: 8, decisive: 900 };
  }
  function stopRun() { if (run) { run.cancel = true; run.abort && run.abort(); run = null; } }
  async function startGame(g) {
    const have = await dbGet(g.id);
    if (have) { history.pushState(null, "", "#/game/" + encodeURIComponent(g.id)); route(); return; }
    stopRun();
    const my = (run = { id: g.id, cancel: false });
    history.pushState(null, "", "#/game/" + encodeURIComponent(g.id));
    show("view");
    $("#review").hidden = true; $("#viewErr").textContent = "";
    $("#vTitle").textContent = g.opp ? t("vs {opp}", { opp: g.opp }) : t("Your game");
    $("#vSub").textContent = t("Depth {n}", { n: SET.depth });
    $("#progress").hidden = false; setProgress(0);
    let engine;
    try {
      engine = await openWebEngine(engineCfg());
      const cancelled = new Promise((_, rej) => (my.abort = () => rej(new Error("cancel"))));
      const r = await Promise.race([
        FGRCore.analyseGame({ pgn: g.pgn, engine, depth: SET.depth, cache: CACHE, isCancelled: () => my.cancel, onProgress: (p) => !my.cancel && setProgress(p) }),
        cancelled,
      ]);
      const rec = { id: g.id, kind: g.kind || "live", ts: Date.now(), depth: SET.depth, ...r };
      await dbPut(rec);
      if (EXT && numericId(rec.id)) ask("push", { games: { [rec.id]: toExt(rec) }, reviews: { [rec.id]: packRec(rec) } });
      if (run === my) { run = null; $("#progress").hidden = true; openRecord(rec); }
    } catch (e) {
      if (my.cancel) return;
      run = null; $("#progress").hidden = true;
      $("#viewErr").textContent = (e && e.message) || t("The analysis failed.");
    } finally { if (engine) engine.close(); }
  }
  function setProgress(p) {
    $("#progBar").style.width = (p * 100).toFixed(1) + "%";
    $("#progText").textContent = t("Analysing … {n}%", { n: Math.round(p * 100) });
  }

  // ---------- Review ----------
  let V = null; // { rec, ply, flipped, best }
  function openRecord(rec) {
    show("view");
    $("#progress").hidden = true; $("#viewErr").textContent = "";
    const H = rec.headers || {};
    const u = USER.toLowerCase();
    V = { rec, ply: 0, flipped: !!u && (H.Black || "").toLowerCase() === u, best: V ? V.best : true };
    $("#cBest").classList.toggle("on", V.best); $("#cBest").setAttribute("aria-pressed", String(V.best));
    renderReview();
    go(0);
  }
  function evalText(i) {
    const p = V.rec.pos[i];
    if (!p) return "";
    const stm = V.rec.fens[i].split(" ")[1];
    if (p.terminal) return p.mate ? (stm === "w" ? "0-1" : "1-0") : "½";
    const l = p.lines[0]; if (!l) return "";
    const s = stm === "w" ? 1 : -1;
    if (l.mate !== undefined) return (s * l.mate > 0 ? "+" : "-") + "M" + Math.abs(l.mate);
    const v = (s * l.cp) / 100;
    return (v > 0 ? "+" : "") + v.toFixed(1);
  }
  const sanOf = (fen, uci) => {
    try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san; } catch { return uci; }
  };
  function renderReview() {
    const { rec } = V, H = rec.headers || {};
    $("#review").hidden = false;
    $("#vTitle").textContent = `${H.White || "?"} – ${H.Black || "?"}`;
    $("#vSub").textContent = [H.Date ? H.Date.replace(/\./g, "-") : fmtDate(rec.ts), H.Result, t("Depth {n}", { n: rec.depth })].filter(Boolean).join(" · ");
    $("#nameW").textContent = H.White || t("White"); $("#nameB").textContent = H.Black || t("Black");
    $("#accW").textContent = f1(rec.acc.w); $("#accB").textContent = f1(rec.acc.b);
    // graph
    const n = rec.graph.length, X = (i) => (n > 1 ? (i / (n - 1)) * 400 : 0), Y = (v) => 60 - (v / 100) * 60;
    $("#gArea").setAttribute("points", `0,60 ${rec.graph.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")} 400,60`);
    // counts table
    const rows = ORDER.filter((k) => (rec.cnt.w[k] || 0) + (rec.cnt.b[k] || 0));
    $("#chips").innerHTML = `<table><thead><tr><th></th><th>${esc(H.White || t("White"))}</th><th>${esc(H.Black || t("Black"))}</th></tr></thead><tbody>${rows.map((k) => `<tr><td><i style="background:${CLS[k].col}"></i>${CLS[k].name}</td><td>${rec.cnt.w[k] || 0}</td><td>${rec.cnt.b[k] || 0}</td></tr>`).join("")}</tbody></table>`;
    // key moments
    const mm = rec.moments.filter((m) => BADGE.includes(m.cls));
    $("#moments").innerHTML = mm.length ? mm.map((m) => {
      const info = CLS[m.cls], bad = BAD.includes(m.cls);
      return `<li><button data-ply="${m.p}"><i class="dot" style="background:${info.col}"></i><span><b>${Math.ceil(m.p / 2)}${m.c === "w" ? "." : "…"} ${esc(m.san)}</b> ${info.name}${bad ? ` <small>${t("−{n}% win chance", { n: m.loss })}</small>` : ""}</span></button></li>`;
    }).join("") : `<li class="muted">${t("No standout moments.")}</li>`;
    // moves
    let mv = "";
    for (let i = 0; i < rec.moves.length; i += 2) {
      const b = (j) => {
        const m = rec.moves[j]; if (!m) return "<span></span>";
        const c = rec.cls[j], dot = BADGE.includes(c) ? `<i class="dot" style="background:${CLS[c].col}"></i>` : "";
        return `<button data-ply="${j + 1}" class="mv">${dot}${esc(m.san)}</button>`;
      };
      mv += `<li><span class="n">${i / 2 + 1}.</span>${b(i)}${b(i + 1)}</li>`;
    }
    $("#moves").innerHTML = mv;
    document.querySelectorAll("#review [data-ply]").forEach((b) => (b.onclick = () => go(+b.dataset.ply)));
    $("#board").classList.toggle("flipped", V.flipped);
  }
  function go(p) {
    if (!V) return;
    V.ply = Math.max(0, Math.min(V.rec.moves.length, p));
    renderBoard(); renderInfo();
  }
  function renderBoard() {
    const { rec, ply, flipped } = V, fen = rec.fens[ply];
    const grid = {};
    fen.split(" ")[0].split("/").forEach((row, i) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) { f += +ch; continue; } grid["abcdefgh"[f] + (8 - i)] = ch; f++; } });
    const mv = ply > 0 ? rec.moves[ply - 1] : null, c = ply > 0 ? rec.cls[ply - 1] : null;
    let h = "";
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = flipped ? 7 - f : f, rank = flipped ? r : 7 - r, sq = "abcdefgh"[file] + (rank + 1);
      const p = grid[sq], last = mv && (sq === mv.from || sq === mv.to);
      const badge = mv && sq === mv.to && BADGE.includes(c) ? `<span class="badge" style="background:${CLS[c].col}">${CLS[c].sym}</span>` : "";
      h += `<div class="sq ${(file + rank) % 2 === 0 ? "d" : "l"}${last ? " last" : ""}">${p ? `<span class="pc ${p === p.toUpperCase() ? "w" : "b"}">${GLYPH[p.toLowerCase()]}︎</span>` : ""}${badge}</div>`;
    }
    // best-move arrow for the move that was just played
    let arrow = "";
    if (V.best && mv && BAD.includes(c)) {
      const best = rec.pos[ply - 1].lines[0], played = mv.from + mv.to + (mv.promotion || "");
      if (best && best.uci !== played) {
        const pt = (q) => { const f = q.charCodeAt(0) - 97, r = +q[1] - 1; return [(flipped ? 7 - f : f) + 0.5, flipped ? r + 0.5 : 7.5 - r]; };
        const [x1, y1] = pt(best.uci.slice(0, 2)), [x2, y2] = pt(best.uci.slice(2, 4));
        const a = Math.atan2(y2 - y1, x2 - x1), hl = 0.38, ex = x2 - Math.cos(a) * hl * 0.8, ey = y2 - Math.sin(a) * hl * 0.8;
        arrow = `<svg class="arrow" viewBox="0 0 8 8" aria-hidden="true"><g fill="#6fdc8c" stroke="#6fdc8c" opacity=".88"><line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke-width=".17" stroke-linecap="round"/><polygon stroke="none" points="${x2},${y2} ${x2 - Math.cos(a - 0.5) * hl},${y2 - Math.sin(a - 0.5) * hl} ${x2 - Math.cos(a + 0.5) * hl},${y2 - Math.sin(a + 0.5) * hl}"/></g></svg>`;
      }
    }
    $("#board").innerHTML = h + arrow;
  }
  function renderInfo() {
    const { rec, ply } = V, mv = ply > 0 ? rec.moves[ply - 1] : null, c = ply > 0 ? rec.cls[ply - 1] : null;
    // eval bar
    const w = rec.graph[ply] / 100, txt = evalText(ply);
    const bar = $(".evalbar");
    bar.classList.toggle("flipped", V.flipped);
    $("#evalFill").style.height = (w * 100).toFixed(1) + "%";
    const atBottom = (w >= 0.5) !== V.flipped;
    const et = $("#evalTxt");
    et.textContent = txt.replace("+", "");
    et.className = (atBottom ? "bottom " : "top ") + (w >= 0.5 ? "on-light" : "on-dark");
    // coach
    let html;
    if (!mv) html = `<span class="muted">${t("Starting position. Use the arrows or tap a move.")}</span>`;
    else {
      const info = c ? CLS[c] : null;
      let sub = "";
      const best = rec.pos[ply - 1].lines[0], played = mv.from + mv.to + (mv.promotion || "");
      if (c && BAD.includes(c) && best && best.uci !== played) sub = `<div class="sub">${t("Better was {move}", { move: `<b>${esc(sanOf(rec.fens[ply - 1], best.uci))}</b>` })}</div>`;
      html = `<div><b>${esc(mv.san)}</b>${info ? ` <span class="tag" style="background:${info.col}">${info.name}</span>` : ""}${txt ? ` <span class="pill">${esc(txt.replace("+", ""))}</span>` : ""}</div>${sub}`;
      if (ply === rec.moves.length && (rec.headers || {}).Result) html += `<div class="sub muted">${esc(rec.headers.Result)}</div>`;
    }
    $("#bubble").innerHTML = html;
    // graph cursor, active move
    const n = rec.graph.length, x = n > 1 ? (ply / (n - 1)) * 400 : 0;
    $("#gCur").setAttribute("x1", x); $("#gCur").setAttribute("x2", x);
    document.querySelectorAll("#moves .mv").forEach((b) => b.classList.toggle("on", +b.dataset.ply === ply));
    const on = $("#moves .mv.on"), box = $("#moves");
    if (on) box.scrollTop = on.offsetTop - box.clientHeight / 2 + on.clientHeight / 2;
    $("#cFirst").disabled = $("#cPrev").disabled = ply === 0;
    $("#cNext").disabled = $("#cLast").disabled = ply === rec.moves.length;
  }

  // ---------- Settings ----------
  async function renderSettings() {
    const langs = KB_I18N.languages();
    $("#sLang").innerHTML = langs.map((l) => `<option value="${l.code}" ${KB_I18N.current() === l.code ? "selected" : ""}>${esc(l.name)}</option>`).join("");
    $("#sDepth").value = SET.depth; $("#sDepthV").textContent = SET.depth;
    $("#sSpeed").value = SET.speed;
    renderExtNote();
    const n = (await dbAll()).length;
    $("#dataInfo").textContent = t(n === 1 ? "{n} saved analysis on this device." : "{n} saved analyses on this device.", { n });
  }

  // ---------- Kibitz extension bridge (desktop browsers with the extension installed) ----------
  let EXT = document.documentElement.dataset.kibitzExt || null;
  const pendingAsk = new Map(); let askSeq = 0;
  window.addEventListener("message", (e) => {
    const m = e.data;
    if (e.source !== window || !m || m.kb !== "ext") return;
    const r = pendingAsk.get(m.id);
    if (r) { pendingAsk.delete(m.id); r(m); }
  });
  const ask = (op, extra) => new Promise((res) => {
    const id = ++askSeq; pendingAsk.set(id, res);
    window.postMessage({ kb: "app", id, op, ...extra }, location.origin);
    setTimeout(() => { if (pendingAsk.delete(id)) res(null); }, 5000);
  });
  const numericId = (id) => /^\d{5,}$/.test(id);
  const packRec = (r) => ({ headers: r.headers, cls: r.cls, fens: r.fens, moves: r.moves, pos: r.pos });
  const toExt = (r) => {
    const H = r.headers || {};
    return { id: r.id, kind: r.kind || "live", white: H.White, black: H.Black, result: H.Result, date: H.Date, tc: H.TimeControl, eco: H.ECO,
      plies: r.plies, acc: r.acc, cnt: r.cnt, depth: r.depth, preset: "web", model: "lite", ts: r.ts, graph: r.graph, moments: r.moments, phase: r.phase };
  };
  const fromExt = (g, rv) => ({ ...g, headers: rv.headers || { White: g.white, Black: g.black, Result: g.result, Date: g.date }, cls: rv.cls, fens: rv.fens, moves: rv.moves, pos: rv.pos });
  function renderExtNote() {
    const e = $("#extNote"); if (!e) return;
    e.textContent = EXT ? t("Connected to the Kibitz extension (version {v}). Analyses and your username are shared both ways.", { v: EXT })
      : t("On a computer with the Kibitz extension installed, analyses and your username are shared with this app automatically.");
  }
  async function syncExt() {
    EXT = document.documentElement.dataset.kibitzExt || null;
    if (!EXT) return;
    const p = await ask("pull");
    if (!p || !p.ok) return;
    if (!USER && p.username) { USER = p.username; LS.set("kb-user", USER); }
    const local = await dbAll(), have = new Set(local.map((r) => r.id));
    let pulled = 0;
    for (const [id, rv] of Object.entries(p.reviews || {})) {
      if (have.has(id) || !p.games[id] || !rv.fens) continue;
      await dbPut(fromExt(p.games[id], rv)); pulled++;
    }
    const games = {}, reviews = {};
    local.forEach((r) => { if (numericId(r.id) && !p.games[r.id]) { games[r.id] = toExt(r); reviews[r.id] = packRec(r); } });
    if (Object.keys(games).length) await ask("push", { games, reviews });
    if (pulled && current === "home") { renderSaved(); if (LIST.length) renderGames(); }
    renderExtNote();
  }

  // ---------- Wiring ----------
  function bind() {
    $("#userForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("#user").value.trim();
      if (!v) return;
      USER = v; LS.set("kb-user", USER); ARCH = [];
      loadGames(true);
    });
    $("#moreBtn").onclick = async () => {
      $("#moreBtn").disabled = true;
      if (shown >= LIST.length) await loadGames(false);
      shown += 30; renderGames();
      $("#moreBtn").disabled = false;
    };
    $("#importGo").onclick = runImport;
    $("#importFile").onchange = async (e) => { const f = e.target.files[0]; if (f) { $("#importText").value = await f.text(); runImport(); } e.target.value = ""; };
    $("#cancelBtn").onclick = () => { stopRun(); history.pushState(null, "", "#/"); route(); };
    $("#cFirst").onclick = () => go(0);
    $("#cPrev").onclick = () => go(V.ply - 1);
    $("#cNext").onclick = () => go(V.ply + 1);
    $("#cLast").onclick = () => go(V.rec.moves.length);
    $("#cFlip").onclick = () => { V.flipped = !V.flipped; renderBoard(); renderInfo(); };
    $("#cBest").onclick = () => { V.best = !V.best; $("#cBest").classList.toggle("on", V.best); $("#cBest").setAttribute("aria-pressed", String(V.best)); renderBoard(); };
    $("#graph").addEventListener("click", (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      go(Math.round(((e.clientX - r.left) / r.width) * V.rec.moves.length));
    });
    document.addEventListener("keydown", (e) => {
      if (current !== "view" || !V || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k = { ArrowLeft: V.ply - 1, ArrowRight: V.ply + 1, Home: 0, End: V.rec.moves.length }[e.key];
      if (k !== undefined) { e.preventDefault(); go(k); }
    });
    let sx = null;
    const board = $("#board");
    board.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    board.addEventListener("touchend", (e) => {
      if (sx == null || !V) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(V.ply + (dx < 0 ? 1 : -1));
    });
    $("#sLang").onchange = (e) => { KB_I18N.setLang(e.target.value); localStorage.setItem("kb-lang", KB_I18N.current()); rerender(); };
    $("#sDepth").oninput = (e) => { SET.depth = +e.target.value; $("#sDepthV").textContent = SET.depth; };
    $("#sDepth").onchange = () => { saveSet(); toast(t("Saved")); };
    $("#sSpeed").onchange = (e) => { SET.speed = e.target.value; saveSet(); toast(t("Saved")); };
    $("#clearBtn").onclick = async () => { if (confirm(t("Delete all saved analyses on this device?"))) { await dbClear(); renderSettings(); toast(t("Deleted")); } };
    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", route);

    // Install prompt (Android / desktop Chrome and Edge) or a hint for iOS
    const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    let deferred = null;
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; if (!standalone) $("#installBox").hidden = false; });
    $("#installBtn").onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBox").hidden = true; };
    window.addEventListener("appinstalled", () => ($("#installBox").hidden = true));
    if (!standalone && /iPad|iPhone|iPod/.test(navigator.userAgent)) {
      $("#installBox").hidden = false; $("#installBtn").hidden = true;
      $("#installBox p").textContent = t("Tap the Share button, then “Add to Home Screen” to open Kibitz like an app.");
      $("#installBox p").removeAttribute("data-i18n");
    }
  }
  function rerender() {
    KB_I18N.applyDom();
    if (current === "settings") renderSettings();
    else if (current === "view" && V && !run) renderReview(), go(V.ply);
    else if (current === "home") renderHome();
  }

  // Share target / pasted link when opened from another app
  function handleLaunch() {
    const q = new URLSearchParams(location.search);
    const text = ["text", "url", "title"].map((k) => q.get(k)).filter(Boolean).join("\n").trim();
    if (!text) return;
    history.replaceState(null, "", location.pathname + location.hash);
    $("#importText").value = text; $("#importer").open = true;
    if (/\[|1\./.test(text) || USER) runImport();
  }

  KB_I18N.ready.then(() => {
    if (localStorage.getItem("kb-lang") == null && /^de/i.test(navigator.language || "") && window.KB_LOCALES.de) KB_I18N.setLang("de");
    KB_I18N.applyDom();
    bind();
    syncExt().finally(() => { route(); handleLaunch(); if (USER && current === "home" && !LIST.length) loadGames(true); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) syncExt(); });
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
