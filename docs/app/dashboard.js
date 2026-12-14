(() => {
  const cls = (name, sym, col) => ({ get name() { return t(name); }, sym, col });
  const CLS = {
    brilliant: cls("Brilliant", "!!", "#26c2a3"), great: cls("Great", "!", "#749bbf"),
    best: cls("Best", "★", "#81b64c"), excellent: cls("Excellent", "👍", "#a3c96b"),
    good: cls("Good", "✓", "#95b776"), book: cls("Theory", "📖", "#a88865"),
    inaccuracy: cls("Inaccuracy", "?!", "#f7c631"), mistake: cls("Mistake", "?", "#ffa459"),
    miss: cls("Miss", "✕", "#ff7769"), blunder: cls("Blunder", "??", "#fa412d"),
  };
  const ORDER = Object.keys(CLS);
  const Chess = window.__Chess;
  const CORES = navigator.hardwareConcurrency || 4;
  const preset = (name, icon, workers, desc) => ({ get name() { return t(name); }, icon, workers, get desc() { return t(desc); } });
  const PRESETS = {
    eco: preset("Eco", "🌱", 2, "Uses only 2 engines at once. A bit slower, but the lightest load on your processor – ideal for laptops."),
    balanced: preset("Balanced", "⚖️", Math.max(2, Math.ceil(CORES / 2)), "Half of the processor cores. A good compromise between speed and load."),
    max: preset("Maximum", "🚀", Math.max(2, CORES - 1), "All cores but one. Fastest, with a short burst of full load."),
  };
  const MODES = tmap({ rapid: "Rapid", blitz: "Blitz", bullet: "Bullet", daily: "Daily" });
  const HOW = tmap({
    checkmated: "Checkmate", resigned: "Resignation", timeout: "Timeout", abandoned: "Abandoned", agreed: "Draw agreed",
    repetition: "Repetition", stalemate: "Stalemate", insufficient: "Insufficient material", "50move": "50-move rule",
    timevsinsufficient: "Timeout vs. insufficient material", win: "Win", aborted: "Aborted",
  });
  const DRAWS = ["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"];
  const DEFAULTS = { lang: "en", showKofi: true, showNav: true, depth: 14, preset: "balanced", model: "lite", maia: true, hideEngineRow: true, quick: true, quickDepth: 8, decisive: 1500, username: "", historyMonths: 12 };

  // In the web app, links open the game inside the app instead of on chess.com
  // chess.com opens in a new tab; inside the web app the analysis opens in the same tab
  const TARGET = window.KB_WEB ? "" : 'target="_blank" rel="noopener"';
  const gameUrl = (kind, id, move) => (window.KB_GAME_URL ? window.KB_GAME_URL(kind, id, move) : `https://www.chess.com/game/${kind || "live"}/${id}?fgr=auto${move ? "&move=" + move : ""}`);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const f1 = (v) => (v == null ? "–" : v.toFixed(1));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  let SET = { ...DEFAULTS }, GAMES = {}, HIST = {}, PROFILE = null, SYNC = { months: {} }, ACCOUNT = null, CACHE_N = 0;
  let filt = { period: "90", mode: "all" }, syncing = false, batch = null;

  const TITLES = {
    overview: ["Overview", "Your account at a glance"],
    performance: ["Performance", "Your blunders, brilliant moves and game phases"],
    games: ["Games", "All games of your account"],
    settings: ["Settings", "Account, engine, depth and performance"],
    training: ["Training", "Practise with your own mistakes"],
  };
  const titleOf = (v) => TITLES[v].map((s) => t(s));

  // ---------- Daten ----------
  async function load() {
    const r = await chrome.storage.local.get(["settings", "games", "hist", "profile", "sync", "account", "fgr-poscache", "train"]);
    TRAIN = { days: {}, solved: {}, total: { done: 0, first: 0 }, daily: null, dailyDone: null, ...(r.train || {}) };
    SET = { ...DEFAULTS, ...(r.settings || {}) };
    GAMES = r.games || {}; HIST = r.hist || {}; PROFILE = r.profile || null; SYNC = r.sync || { months: {} }; ACCOUNT = r.account || null;
    CACHE_N = Object.keys(r["fgr-poscache"] || {}).length;
    const legacy = SYNC.user || (ACCOUNT && ACCOUNT.username) || SET.username || "";
    Object.values(HIST).forEach((h) => { if (!h.u && legacy) h.u = legacy; });
    if (SYNC.months) Object.keys(SYNC.months).forEach((k) => { if (!k.includes(":") && legacy) { SYNC.months[lc(legacy) + ":" + k] = SYNC.months[k]; delete SYNC.months[k]; } });
  }
  const saveSet = () => { if (window.KB_WEB) try { localStorage.setItem("kb-model", SET.model || "lite"); localStorage.setItem("kb-maia", SET.maia === false ? "0" : "1"); } catch {} return chrome.storage.local.set({ settings: SET }); };
  const lc = (s) => String(s || "").toLowerCase();
  // bekannte Konten: automatisch erkanntes, manuell hinzugefügte, bisher gesyncte
  function accountList() {
    const set = new Map();
    [ACCOUNT && ACCOUNT.username, SET.username, SYNC && SYNC.user, ...(SET.accounts || [])].filter(Boolean).forEach((n) => set.set(lc(n), n));
    return [...set.values()];
  }
  async function switchAccount(name) {
    SET.username = name;
    SET.accounts = [...new Set([...(SET.accounts || []), name])];
    await saveSet();
    PROFILE = null; location.hash = "#overview";
    updateChip(); route();
    sync(true);
  }
  const user = () => (SET.username || (ACCOUNT && ACCOUNT.username) || "").trim();
  function toast(t) {
    const e = $("#toast"); e.textContent = t; e.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => (e.hidden = true), 2000);
  }

  // ---------- chess.com-Schnittstelle (öffentlich) ----------
  async function api(path) {
    const r = await fetch("https://api.chess.com/pub" + path);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("chess.com antwortet mit " + r.status);
    return r.json();
  }
  function compact(g, u) {
    const isW = (g.white.username || "").toLowerCase() === u.toLowerCase();
    const me = isW ? g.white : g.black, opp = isW ? g.black : g.white;
    if (me.result === "aborted" || opp.result === "aborted") return null;
    const res = me.result === "win" ? "w" : DRAWS.includes(me.result) ? "d" : "l";
    const how = res === "w" ? opp.result : me.result;
    const slug = (/\[ECOUrl "([^"]+)"\]/.exec(g.pgn || "") || [])[1];
    let op = "Unbekannt";
    if (slug) {
      const words = slug.split("/").pop().split("-");
      const cut = words.findIndex((w) => /\d/.test(w));
      const w = (cut >= 0 ? words.slice(0, cut) : words).slice(0, 3);
      while (w.length > 1 && /^(with|and|for|the|in)$/i.test(w[w.length - 1])) w.pop();
      op = w.join(" ") || "Unbekannt";
    }
    const mv = Math.max(0, ...[...(g.pgn || "").matchAll(/\b(\d+)\.(?=\s)/g)].map((m) => +m[1]));
    const url = String(g.url);
    return {
      u: u, id: url.split("/").pop(), k: url.includes("/daily/") ? "daily" : "live", t: g.end_time, tc: g.time_class, r: g.rules,
      c: isW ? "w" : "b", me: me.rating, opp: opp.username, oR: opp.rating, res, how,
      acc: g.accuracies ? [isW ? g.accuracies.white : g.accuracies.black, isW ? g.accuracies.black : g.accuracies.white] : null, op, mv,
    };
  }
  async function sync(force) {
    const u = user();
    if (!u || syncing) return;
    syncing = true; setSync(t("Loading profile …"));
    try {
      const [player, stats] = await Promise.all([api(`/player/${u}`), api(`/player/${u}/stats`)]);
      if (!player) throw new Error(t("Account “{u}” not found", { u }));
      PROFILE = { username: player.username || u, player, stats, fetchedAt: Date.now() };
      const arc = await api(`/player/${u}/games/archives`);
      let urls = (arc && arc.archives) || [];
      if (SET.historyMonths > 0) urls = urls.slice(-SET.historyMonths);
      const months = SYNC.months || {};
      let i = 0;
      for (const url of [...urls].reverse()) {
        i++;
        const key = u.toLowerCase() + ":" + url.split("/").slice(-2).join("/");
        const recent = i <= 2; // aktueller und letzter Monat ändern sich noch
        if (months[key] && !recent && !force) continue;
        setSync(t("Loading games {month} ({i}/{n}) …", { month: key.split(":")[1], i, n: urls.length }));
        const data = await (await fetch(url)).json();
        (data.games || []).forEach((g) => { if (g.white && g.black) { const c = compact(g, u); if (c) HIST[c.id] = c; } });
        months[key] = Date.now();
        if (i % 4 === 0) await chrome.storage.local.set({ hist: HIST, sync: { months } });
      }
      SYNC = { months, last: Date.now(), user: u };
      await chrome.storage.local.set({ hist: HIST, sync: SYNC, profile: PROFILE });
      setSync(t("Updated {time}", { time: new Date().toLocaleTimeString(KB_I18N.locale(), { hour: "2-digit", minute: "2-digit" }) }));
    } catch (e) {
      setSync(t("Error: {msg}", { msg: e.message }));
    }
    syncing = false;
    if (location.hash !== "#settings") route(); else updateChip();
    renderAccountMenu();
  }
  function setSync(t) { $("#syncStatus").textContent = t; }
  function renderAccountMenu() {
    const m = $("#accMenu"); if (!m) return;
    const u = user(), p = PROFILE && lc(PROFILE.username) === lc(u) ? PROFILE.player || {} : {};
    const others = accountList().filter((n) => lc(n) !== lc(u));
    m.innerHTML = `<div class="acc-cur">${p.avatar || (ACCOUNT && lc(ACCOUNT.username) === lc(u) && ACCOUNT.avatar) ? `<img src="${esc(p.avatar || ACCOUNT.avatar)}" alt="">` : `<span class="av">${esc((u || "?")[0].toUpperCase())}</span>`}<div><b>${esc(u || t("Not connected"))}</b><small>${u ? (ACCOUNT && lc(ACCOUNT.username) === lc(u) ? t("Signed in on chess.com") : t("Added manually")) : ""}</small></div></div>
      ${u ? `<a class="mi" target="_blank" rel="noopener" href="https://www.chess.com/member/${esc(u)}">${t("Profile on chess.com")}</a><a class="mi" target="_blank" rel="noopener" href="https://www.chess.com/settings">${t("Profile settings on chess.com")}</a>` : ""}
      <a class="mi" href="#settings">${t("Kibitz settings")}</a>
      <div class="mh">${t("Switch account")}</div>
      ${others.map((n) => `<div class="mi row"><button data-switch="${esc(n)}">${esc(n)}</button>${(SET.accounts || []).some((a) => lc(a) === lc(n)) ? `<button class="x" data-remove="${esc(n)}" aria-label="${t("Remove")}">×</button>` : ""}</div>`).join("") || `<div class="mi muted">${t("No other accounts")}</div>`}
      <form class="add" id="accAdd"><input type="text" id="accNew" placeholder="${t("Add chess.com username")}" autocomplete="off"><button class="btn sm primary">${t("Add")}</button></form>`;
    m.querySelectorAll("[data-switch]").forEach((b) => (b.onclick = () => { closeMenu(); switchAccount(b.dataset.switch); }));
    m.querySelectorAll("[data-remove]").forEach((b) => (b.onclick = async () => { SET.accounts = (SET.accounts || []).filter((a) => lc(a) !== lc(b.dataset.remove)); await saveSet(); renderAccountMenu(); }));
    m.querySelectorAll("a.mi").forEach((a) => (a.onclick = closeMenu));
    $("#accAdd").onsubmit = (e) => { e.preventDefault(); const v = $("#accNew").value.trim(); if (v) { closeMenu(); switchAccount(v); } };
  }
  const closeMenu = () => { const m = $("#accMenu"); if (m) m.hidden = true; $("#accChip").setAttribute("aria-expanded", "false"); };
  function updateChip() {
    const u = user();
    $("#accText").textContent = u ? u : t("Not connected");
    const av = (PROFILE && lc(PROFILE.username) === lc(u) && PROFILE.player && PROFILE.player.avatar) || (ACCOUNT && lc(ACCOUNT.username) === lc(u) && ACCOUNT.avatar) || "";
    const letter = esc((u || "?")[0].toUpperCase());
    $("#accAv").innerHTML = av ? `<img src="${esc(av)}" alt="">` : letter;
    const avImg = $("#accAv img"); if (avImg) avImg.addEventListener("error", () => { $("#accAv").textContent = (u || "?")[0].toUpperCase(); });
    renderAccountMenu();
    $("#accChip").title = u ? (ACCOUNT && ACCOUNT.username === u ? t("Detected automatically from chess.com") : t("Entered manually")) : t("Sign in on chess.com or enter your username in the settings");
  }

  // ---------- Auswertung ----------
  const hist = () => Object.values(HIST).filter((g) => !g.u || lc(g.u) === lc(user())).sort((a, b) => b.t - a.t);
  function filtered() {
    const now = Date.now() / 1000, days = filt.period === "all" ? 1e9 : +filt.period;
    return hist().filter((g) => now - g.t <= days * 86400 && (filt.mode === "all" || g.tc === filt.mode) && g.r === "chess");
  }
  // Genauigkeit: bevorzugt der Wert von chess.com, sonst lokale Analyse
  function localOf(id) {
    const g = GAMES[id];
    if (!g || !g.acc) return null;
    const mine = g.black && g.black.toLowerCase() === user().toLowerCase() ? g.acc.b : g.acc.w;
    return mine;
  }
  const accOf = (h) => (h.acc && h.acc[0] != null ? h.acc[0] : localOf(h.id));

  // ---------- Charts (reines SVG) ----------
  function lineChart(values, { w = 640, h = 190, fmt = (v) => Math.round(v), step = 10, color = "#8f9bff", avgLine = false } = {}) {
    if (values.length < 2) return `<p class="muted">${t("Not enough data for a trend.")}</p>`;
    if (values.length > 160) { const k = Math.ceil(values.length / 160); values = values.filter((_, i) => i % k === 0 || i === values.length - 1); }
    const pad = { l: 38, r: 10, t: 10, b: 14 };
    const lo = Math.min(...values), hi = Math.max(...values);
    const min = Math.floor((lo - step * 0.3) / step) * step, max = Math.max(Math.ceil((hi + step * 0.3) / step) * step, min + step);
    const X = (i) => pad.l + (i / (values.length - 1)) * (w - pad.l - pad.r);
    const Y = (v) => pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b);
    const line = values.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
    const grid = [min, (min + max) / 2, max].map((v) => `<line x1="${pad.l}" x2="${w - pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#262c39"/><text x="4" y="${Y(v) + 3}">${fmt(v)}</text>`).join("");
    const dots = values.length <= 40 ? values.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#161a22" stroke="${color}" stroke-width="2"><title>${fmt(v)}</title></circle>`).join("") : "";
    const av = avgLine ? avg(values) : null;
    const id = "g" + Math.random().toString(36).slice(2, 7);
    return `<svg viewBox="0 0 ${w} ${h}" width="100%"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
      ${grid}${av != null ? `<line x1="${pad.l}" x2="${w - pad.r}" y1="${Y(av)}" y2="${Y(av)}" stroke="#8d96a8" stroke-dasharray="4 4"/>` : ""}
      <polygon points="${pad.l},${h - pad.b} ${line} ${w - pad.r},${h - pad.b}" fill="url(#${id})"/><polyline pathLength="1" points="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/>${dots}</svg>`;
  }
  function donut(parts, size = 130) {
    const tot = parts.reduce((s, p) => s + p.v, 0), r = 48, C = 2 * Math.PI * r;
    let off = 0;
    const arcs = parts.map((p) => {
      const len = tot ? (p.v / tot) * C : 0;
      const s = `<circle r="${r}" cx="60" cy="60" fill="none" stroke="${p.c}" stroke-width="16" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;
      off += len; return s;
    }).join("");
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}"><circle r="${r}" cx="60" cy="60" fill="none" stroke="#262c39" stroke-width="16"/>${arcs}<text x="60" y="65" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:800">${tot}</text></svg>`;
  }
  function spark(graph, w = 110, h = 26) {
    if (!graph || graph.length < 2) return "";
    const pts = graph.map((v, i) => `${(i / (graph.length - 1)) * w},${h - (v / 100) * h}`).join(" ");
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="4" fill="#2a3040"/><polygon points="0,${h} ${pts} ${w},${h}" fill="#e8e6e3"/></svg>`;
  }
  function heatmap(list) {
    const cell = 13, gap = 3, weeks = 26;
    const byDay = {};
    list.forEach((g) => { const d = new Date(g.t * 1000).toDateString(); byDay[d] = (byDay[d] || 0) + 1; });
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7; // Montag = 0
    const start = new Date(today); start.setDate(today.getDate() - dow - (weeks - 1) * 7);
    const max = Math.max(1, ...Object.values(byDay));
    let s = "";
    for (let w = 0; w < weeks; w++) for (let d = 0; d < 7; d++) {
      const day = new Date(start); day.setDate(start.getDate() + w * 7 + d);
      if (day > today) continue;
      const n = byDay[day.toDateString()] || 0;
      const a = n ? 0.25 + 0.75 * (n / max) : 0;
      s += `<rect x="${w * (cell + gap) + 24}" y="${d * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="${n ? `rgba(108,123,255,${a})` : "#1d222c"}"><title>${day.toLocaleDateString(KB_I18N.locale())}: ${t(n === 1 ? "{n} game" : "{n} games", { n })}</title></rect>`;
    }
    const lbl = [t("Mon"), t("Wed"), t("Fri")].map((lb, i) => `<text x="0" y="${i * 2 * (cell + gap) + 11}">${lb}</text>`).join("");
    return `<svg viewBox="0 0 ${weeks * (cell + gap) + 24} ${7 * (cell + gap)}" width="100%">${lbl}${s}</svg>`;
  }
  function bars(items, { color = "#8f9bff", max = 100, suffix = "%" } = {}) {
    return `<div class="bars">${items.map((it) => `<div class="bar"><div class="track"><div class="bar-fill" style="height:${it.v == null ? 0 : Math.max(2, (it.v / max) * 100)}%;background:${it.c || color}" title="${esc(it.title || "")}"></div></div><b>${it.v == null ? "–" : it.v}${it.v == null ? "" : suffix}</b><small>${esc(it.l)}</small></div>`).join("")}</div>`;
  }

  // ---------- Übersicht ----------
  function viewOverview() {
    const u = user();
    if (!u) return noAccount();
    if (!PROFILE && !Object.keys(HIST).length) {
      return `<div class="card empty"><div class="big">⟳</div><h2>${t("Loading data for {u} …", { u: esc(u) })}</h2><p>${t("The statistics are fetched from chess.com. The first time this takes a moment.")}</p></div>`;
    }
    const W = { profile: { html: profileCard(), full: 1 }, rating: { html: ratingCards(), full: 1 }, daily: { html: dailyCard() }, ...statsBlock(), ...analysisBlock() };
    const order = widgetOrder();
    const body = order.filter((w) => w.on && W[w.id] && W[w.id].html).map((w) => `<section class="w${W[w.id].full ? " full" : ""}">${W[w.id].html}</section>`).join("");
    return `${latestCard()}${filterBar()}${customizer(order)}<div class="wgrid">${body || `<div class="card empty full"><p>${t("All sections are hidden. Use “Customise” to turn them back on.")}</p></div>`}</div>`;
  }
  // Small tile: today's puzzle and the streak
  function dailyCard() {
    const d = dailyPuzzle(); if (!d) return "";
    const s = streakInfo(), done = dailyDone();
    return `<div class="card daily-tile"><h2>${t("Daily puzzle")}</h2><div class="daily-body"><div class="daily-board">${boardSvg(d.fen, d.color === "b", [], null)}</div>
      <div><p class="muted" style="margin:0 0 8px">${done ? t("Solved today. A new one tomorrow.") : t("One of your own mistakes. It can take a few moves.")}</p>
      <div class="tile-streak">${streakBadge()}</div>${dots14(s)}<button class="btn primary" data-daily style="margin-top:10px">${done ? t("Play again") : t("Solve")}</button></div></div></div>`;
  }
  // The newest game with a one-click analysis button
  function latestCard() {
    const g = hist().slice().sort((a, b) => b.t - a.t)[0];
    if (!g) return "";
    const done = !!GAMES[g.id], res = { w: t("Win"), l: t("Loss"), d: t("Draw") }[g.res];
    return `<div class="card latest"><div><small class="muted">${t("Your latest game")}</small>
      <div class="latest-main"><span class="pill ${g.res}">${res}</span><b>${t("vs {opp}", { opp: esc(g.opp) })}</b> <span class="muted">(${g.oR || "?"})</span></div>
      <div class="muted">${new Date(g.t * 1000).toLocaleString(KB_I18N.locale(), { dateStyle: "medium", timeStyle: "short" })} · ${MODES[g.tc] || g.tc} · ${g.c === "w" ? t("White") : t("Black")}</div></div>
      <a class="btn primary" ${TARGET} href="${gameUrl(g.k, g.id)}">${done ? t("View analysis") : t("Analyse now")}</a></div>`;
  }
  function noAccount() {
    return `<div class="card empty"><div class="big">♟️</div><h2>${t("Connect your account")}</h2>
      <p>${t("Open chess.com and sign in – Kibitz detects your username automatically. Or enter it here:")}</p>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:12px"><input type="text" id="manualUser" placeholder="${t("chess.com username")}"><button class="btn primary" id="manualBtn">${t("Connect")}</button></div></div>`;
  }
  function profileCard() {
    if (!PROFILE) return "";
    const p = PROFILE.player || {};
    const joined = p.joined ? new Date(p.joined * 1000).toLocaleDateString(KB_I18N.locale(), { month: "long", year: "numeric" }) : "";
    return `<div class="card profile"><img src="${esc(p.avatar || (ACCOUNT && ACCOUNT.avatar) || "")}" alt="">
      <div><h2 style="margin:0;font-size:20px">${p.title ? `<span class="title-badge">${esc(p.title)}</span> ` : ""}${esc(PROFILE.username)}</h2>
      <div class="muted">${p.name ? esc(p.name) + " · " : ""}${joined ? t("Member since {date}", { date: joined }) : ""}${p.followers != null ? " · " + t("{n} followers", { n: p.followers }) : ""}</div></div>
      <a class="btn sm" style="margin-left:auto" target="_blank" rel="noopener" href="https://www.chess.com/member/${esc(PROFILE.username)}">${t("Profile")} ↗</a></div>`;
  }
  function filterBar() {
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    return `<div class="filters"><span class="muted">${t("Period")}</span>${sel("fPeriod", [["30", t("30 days")], ["90", t("90 days")], ["365", t("12 months")], ["all", t("All time")]], filt.period)}
      <span class="muted">${t("Mode")}</span>${sel("fMode", [["all", t("All")], ...Object.entries(MODES)], filt.mode)}
      <span class="muted" style="margin-left:auto">${t("{n} games in history", { n: Object.keys(HIST).length })}</span><button class="btn sm" id="custBtn">${t("Customise")}</button></div>`;
  }
  function ratingCards() {
    const st = (PROFILE && PROFILE.stats) || {};
    const cards = Object.entries(MODES).map(([k, name]) => {
      const s = st["chess_" + k];
      if (!s || !s.last) return "";
      const rec = s.record || {}, tot = (rec.win || 0) + (rec.loss || 0) + (rec.draw || 0);
      const series = hist().filter((g) => g.tc === k && g.r === "chess").reverse();
      const cutoff = Date.now() / 1000 - (filt.period === "all" ? 1e9 : +filt.period) * 86400;
      const inP = series.filter((g) => g.t >= cutoff);
      const delta = inP.length > 1 ? inP[inP.length - 1].me - inP[0].me : null;
      return `<div class="card rate"><div class="lbl">${name}</div><div class="val">${s.last.rating}</div>
        <div class="sub ${delta > 0 ? "up" : delta < 0 ? "down" : ""}">${delta == null ? "&nbsp;" : (delta > 0 ? "▲ +" : delta < 0 ? "▼ " : "") + delta + " " + t("in this period")}</div>
        <div class="sub">${t("Best {r} · {n} games", { r: s.best ? s.best.rating : "–", n: tot })}</div>
        <div class="stack" style="margin-top:8px;height:8px"><div style="width:${pct(rec.win, tot)}%;background:#5fd39a"></div><div style="width:${pct(rec.draw, tot)}%;background:#8d96a8"></div><div style="width:${pct(rec.loss, tot)}%;background:#ff6b6b"></div></div></div>`;
    }).join("");
    const tac = st.tactics && st.tactics.highest, pr = st.puzzle_rush && st.puzzle_rush.best;
    const extra = (tac || pr) ? `<div class="card rate"><div class="lbl">${t("Puzzles")}</div><div class="val">${tac ? tac.rating : "–"}</div><div class="sub">${t("Best tactics rating")}</div><div class="sub">${pr ? t("Puzzle Rush best: {n}", { n: pr.score }) : "&nbsp;"}</div></div>` : "";
    return cards || extra ? `<div class="grid kpis">${cards}${extra}</div>` : "";
  }
  function statsBlock() {
    const list = filtered();
    if (!list.length) return { kpis: { full: 1, html: `<div class="card empty"><p>${filt.mode === "all" ? t("No games in this period.") : t("No games in this period / mode.")}</p></div>` } };
    const W = list.filter((g) => g.res === "w").length, D = list.filter((g) => g.res === "d").length, L = list.filter((g) => g.res === "l").length;
    const asW = list.filter((g) => g.c === "w"), asB = list.filter((g) => g.c === "b");
    const accs = list.map(accOf).filter((v) => v != null);
    const modeCounts = {}; list.forEach((g) => (modeCounts[g.tc] = (modeCounts[g.tc] || 0) + 1));
    const main = filt.mode !== "all" ? filt.mode : Object.entries(modeCounts).sort((a, b) => b[1] - a[1])[0][0];
    const series = hist().filter((g) => g.tc === main && g.r === "chess" && g.t >= Date.now() / 1000 - (filt.period === "all" ? 1e9 : +filt.period) * 86400).reverse().map((g) => g.me);
    // Wochentage
    const wd = Array.from({ length: 7 }, () => ({ n: 0, w: 0 }));
    list.forEach((g) => { const d = (new Date(g.t * 1000).getDay() + 6) % 7; wd[d].n++; if (g.res === "w") wd[d].w++; });
    const wdItems = [t("Mon"), t("Tue"), t("Wed"), t("Thu"), t("Fri"), t("Sat"), t("Sun")].map((l, i) => ({ l, v: wd[i].n ? pct(wd[i].w, wd[i].n) : null, title: t("{n} games", { n: wd[i].n }) }));
    // Abschlüsse
    const wins = {}, losses = {};
    list.forEach((g) => { if (g.res === "w") wins[g.how] = (wins[g.how] || 0) + 1; else if (g.res === "l") losses[g.how] = (losses[g.how] || 0) + 1; });
    const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const termList = (o, n) => (top(o).map(([k, v]) => `<li><b>${HOW[k] || esc(k)}</b> ${v} <span class="muted">(${pct(v, n)}%)</span></li>`).join("") || `<li class="muted">–</li>`);
    // Eröffnungen
    const ops = {};
    list.forEach((g) => { const o = (ops[g.op] = ops[g.op] || { n: 0, w: 0, d: 0 }); o.n++; if (g.res === "w") o.w++; if (g.res === "d") o.d++; });
    const opRows = Object.entries(ops).sort((a, b) => b[1].n - a[1].n).slice(0, 8).map(([k, o]) => `<tr><td>${esc(k)}</td><td class="n">${o.n}</td><td class="n"><div class="mini-bar"><i style="width:${pct(o.w, o.n)}%"></i></div></td><td class="n"><b>${pct(o.w, o.n)}%</b></td></tr>`).join("");
    const longGames = avg(list.map((g) => g.mv).filter(Boolean));
    return {
      kpis: { full: 1, html: `<div class="grid kpis" style="margin:0">
      <div class="card kpi"><div class="lbl">${t("Games")}</div><div class="val">${list.length}</div><div class="sub">${t("{w} wins · {d} draws · {l} losses", { w: W, d: D, l: L })}</div></div>
      <div class="card kpi"><div class="lbl">${t("Win rate")}</div><div class="val">${pct(W, list.length)}%</div><div class="sub">${t("White {w}% · Black {b}%", { w: pct(asW.filter((g) => g.res === "w").length, asW.length), b: pct(asB.filter((g) => g.res === "w").length, asB.length) })}</div></div>
      <div class="card kpi"><div class="lbl">${t("Avg. accuracy")}</div><div class="val">${f1(avg(accs))}</div><div class="sub">${t("from {n} reviewed games", { n: accs.length })}</div></div>
      <div class="card kpi"><div class="lbl">${t("Avg. game length")}</div><div class="val">${longGames ? Math.round(longGames) : "–"}</div><div class="sub">${t("moves per game")}</div></div></div>` },
      trend: { html: `<div class="card"><h2>${t("Rating · {mode}", { mode: MODES[main] || main })}</h2>${lineChart(series, { step: 25, color: "#8f9bff", fmt: (v) => Math.round(v) })}</div>` },
      results: { html: `<div class="card"><h2>${t("Results")}</h2><div class="donutwrap">${donut([{ v: W, c: "#5fd39a" }, { v: D, c: "#8d96a8" }, { v: L, c: "#ff6b6b" }])}
        <div class="legend" style="flex-direction:column;margin:0"><span><i style="background:#5fd39a"></i>${t("Wins {n}", { n: W })}</span><span><i style="background:#8d96a8"></i>${t("Draws {n}", { n: D })}</span><span><i style="background:#ff6b6b"></i>${t("Losses {n}", { n: L })}</span></div></div></div>` },
      heat: { html: `<div class="card"><h2>${t("Activity over the last 26 weeks")}</h2>${heatmap(hist().filter((g) => g.r === "chess"))}</div>` },
      weekday: { html: `<div class="card"><h2>${t("Win rate by weekday")}</h2>${bars(wdItems, { color: "#8f9bff" })}</div>` },
      openings: { html: `<div class="card"><h2>${t("Most played openings")}</h2><table><thead><tr><th>${t("Opening")}</th><th class="n">${t("Games")}</th><th></th><th class="n">${t("Wins")}</th></tr></thead><tbody>${opRows}</tbody></table></div>` },
      endings: { html: `<div class="card"><h2>${t("How games end")}</h2><div class="two"><div><h3 class="up">${t("Wins by")}</h3><ul class="plain">${termList(wins, W)}</ul></div><div><h3 class="down">${t("Losses by")}</h3><ul class="plain">${termList(losses, L)}</ul></div></div></div>` },
    };
  }

  // ---------- Anpassbare Übersicht ----------
  const WIDGETS = [
    ["profile", "Profile", 1], ["rating", "Ratings", 1], ["daily", "Daily puzzle"], ["kpis", "Key figures", 1], ["trend", "Rating history"], ["results", "Results"],
    ["heat", "Activity"], ["weekday", "Weekdays"], ["openings", "Openings"], ["endings", "How games end"], ["quality", "Move quality"],
  ];
  let customizing = false;
  function widgetOrder() {
    const saved = Array.isArray(SET.widgets) ? SET.widgets : [];
    const known = new Set(WIDGETS.map((w) => w[0]));
    const out = saved.filter((w) => known.has(w.id));
    WIDGETS.forEach(([id]) => { if (!out.find((w) => w.id === id)) out.push({ id, on: true }); });
    return out;
  }
  function customizer(order) {
    const name = Object.fromEntries(WIDGETS.map((w) => [w[0], t(w[1])]));
    const list = customizing ? `<div class="card custom"><div class="custom-head"><h2>${t("Customise overview")}</h2><button class="btn sm" id="custDone">${t("Done")}</button></div>
      <p>${t("Turn sections on or off and move them with the arrows.")}</p>
      <ul class="custom-list">${order.map((w, i) => `<li><label class="chk"><input type="checkbox" data-wtoggle="${w.id}" ${w.on ? "checked" : ""}><span>${name[w.id]}</span></label>
        <span class="mv"><button class="icon" data-wmove="${i}:-1" ${i === 0 ? "disabled" : ""} aria-label="${t("Move up")}">↑</button><button class="icon" data-wmove="${i}:1" ${i === order.length - 1 ? "disabled" : ""} aria-label="${t("Move down")}">↓</button></span></li>`).join("")}</ul>
      <button class="btn sm danger" id="custReset">${t("Reset")}</button></div>` : "";
    return list;
  }
  // ---------- Bewegung (nur Einstieg, respektiert „weniger Bewegung“) ----------
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function animate(v) {
    if (REDUCED) return;
    const root = $("#view-" + v);
    root.querySelectorAll(".w, .moment, .card.rate, .card.kpi").forEach((el, i) => { el.style.setProperty("--i", Math.min(i, 14)); el.classList.add("rise"); });
    root.querySelectorAll(".val, .range-val").forEach((el) => {
      const m = /^(\d+(?:\.\d+)?)(%?)$/.exec(el.textContent.trim());
      if (!m) return;
      const end = parseFloat(m[1]), dec = m[1].includes(".") ? 1 : 0, t0 = performance.now(), dur = 700;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = (end * e).toFixed(dec) + m[2];
        if (k < 1) requestAnimationFrame(step); else el.textContent = m[1] + m[2];
      };
      requestAnimationFrame(step);
    });
  }
  function bindCustomize() {
    const cb = $("#custBtn"); if (cb) cb.onclick = () => { customizing = !customizing; route(); };
    const sv = (order) => { SET.widgets = order; saveSet(); route(); };
    document.querySelectorAll("[data-wtoggle]").forEach((c) => (c.onchange = () => sv(widgetOrder().map((w) => (w.id === c.dataset.wtoggle ? { ...w, on: c.checked } : w)))));
    document.querySelectorAll("[data-wmove]").forEach((b) => (b.onclick = () => {
      const [i, dir] = b.dataset.wmove.split(":").map(Number), o = widgetOrder();
      [o[i], o[i + dir]] = [o[i + dir], o[i]]; sv(o);
    }));
    const done = $("#custDone"); if (done) done.onclick = () => { customizing = false; route(); };
    const rs = $("#custReset"); if (rs) rs.onclick = () => sv(undefined);
  }

  // ---------- Lokale Analyse ----------
  function analysisBlock() {
    const mine = hist().filter((h) => GAMES[h.id] && GAMES[h.id].cnt);
    const tot = {}, accs = [];
    mine.forEach((h) => {
      const g = GAMES[h.id], color = h.c;
      Object.entries(g.cnt[color] || {}).forEach(([k, v]) => (tot[k] = (tot[k] || 0) + v));
      const a = g.acc && g.acc[color]; if (a != null) accs.push(a);
    });
    const moves = Object.values(tot).reduce((a, b) => a + b, 0) || 1;
    return {
      quality: { html: `<div class="card"><h2>${t("Move quality")}${mine.length ? ` · ${t("{n} games", { n: mine.length })}` : ""} ${mine.length ? `<a href="#performance" class="more">${t("View blunders")}</a>` : ""}</h2>${mine.length ? `<div class="stack">${ORDER.filter((k) => tot[k]).map((k) => `<div style="width:${(tot[k] / moves) * 100}%;background:${CLS[k].col}" title="${CLS[k].name}: ${tot[k]}"></div>`).join("")}</div>
        <div class="legend">${ORDER.filter((k) => tot[k]).map((k) => `<span><i style="background:${CLS[k].col}"></i>${CLS[k].name} ${tot[k]} (${pct(tot[k], moves)}%)</span>`).join("")}</div>
        <p style="margin-top:12px">${t("Avg. local accuracy")}: <b style="color:var(--text)">${f1(avg(accs))}</b></p>` : `<p class="muted">${t("No game analysed yet.")}</p>`}</div>` },
    };
  }
  async function monthArchive(u, t, cache) {
    const d = new Date(t * 1000);
    const key = `${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    if (!cache[key]) cache[key] = ((await api(`/player/${u}/games/${key}`)) || {}).games || [];
    return cache[key];
  }
  const BATCH_SIZES = [3, 5, 10, 20, 50, 100];
  const todoIds = () => hist().filter((h) => h.r === "chess" && !GAMES[h.id]).map((h) => h.id);
  function batchPanel() {
    const todo = todoIds().length, running = batch && batch.running;
    const body = running
      ? `<div class="prog"><div style="width:${(batch.progress * 100).toFixed(1)}%"></div></div><p class="muted batch-text">${esc(batch.text)}</p><button class="btn danger batchCancel">${t("Cancel")}</button>`
      : `<div class="batch-row"><select class="batchN" aria-label="${t("Number of games")}">${BATCH_SIZES.filter((n) => n < todo).map((n) => `<option value="${n}" ${n === 5 ? "selected" : ""}>${t("Latest {n}", { n })}</option>`).join("")}<option value="all" ${todo <= 5 ? "selected" : ""}>${t("All {n} unanalysed", { n: todo })}</option></select><button class="btn primary batchGo" ${todo ? "" : "disabled"}>${t("Analyse games")}</button><label class="batchMax" title="${t("Uses all processor cores for this run only. Your computer may get slow and loud meanwhile.")}"><input type="checkbox" class="batchMaxCb" ${SET.batchMax ? "checked" : ""}> ${t("Maximum speed")}</label></div>${batch && batch.done ? `<p class="up batch-text">${esc(batch.text)}</p>` : `<p class="muted batch-text">${todo ? t("{n} games not analysed yet.", { n: todo }) : t("All games are analysed.")}</p>`}`;
    return `<div class="batch-panel" data-batch>${body}</div>`;
  }
  const batchEls = () => document.querySelectorAll(".view:not([hidden]) [data-batch]");
  function bindBatch() {
    batchEls().forEach((el) => {
      const go = el.querySelector(".batchGo");
      if (go) go.onclick = () => {
        const v = el.querySelector(".batchN").value, all = todoIds();
        const ids = v === "all" ? all : all.slice(0, +v);
        if (ids.length > 100 && !confirm(t("Analyse {n} games? This can take a long time. You can cancel at any time; games that are finished are kept.", { n: ids.length }))) return;
        const cb = el.querySelector(".batchMaxCb"); SET.batchMax = !!(cb && cb.checked); saveSet();
        runBatch(ids);
      };
      const c = el.querySelector(".batchCancel");
      if (c) c.onclick = () => { batch.cancel = true; batch.text = t("Cancelling …"); updateBatchBar(); };
    });
  }
  // Nur das Analyse-Feld wird neu gezeichnet, nie die ganze Seite
  function refreshAnalysis() {
    batchEls().forEach((el) => { el.outerHTML = batchPanel(); });
    bindBatch();
  }
  function updateBatchBar() {
    if (!batch) return;
    batchEls().forEach((el) => {
      const b = el.querySelector(".prog > div"); if (b) b.style.width = (batch.progress * 100).toFixed(1) + "%";
      const x = el.querySelector(".batch-text"); if (x) x.textContent = batch.text;
    });
  }
  async function runBatch(ids) {
    const u = user();
    batch = { running: true, progress: 0, text: t("Starting engine …"), cancel: false };
    refreshAnalysis();
    // "Maximum speed" is for this run only: all cores instead of the chosen preset
    const cfg = { workers: SET.batchMax ? Math.max(2, CORES) : PRESETS[SET.preset].workers, model: SET.model, quick: SET.quick, quickDepth: SET.quickDepth, decisive: SET.decisive };
    const engine = await FGRCore.openEngine(cfg);
    const store = await chrome.storage.local.get("fgr-poscache");
    const cache = store["fgr-poscache"] || {};
    const monthCache = {};
    let ok = 0;
    try {
      for (let i = 0; i < ids.length; i++) {
        if (batch.cancel) break;
        const h = HIST[ids[i]];
        batch.text = t("Game {i} of {n}: vs {opp} …", { i: i + 1, n: ids.length, opp: h.opp });
        updateBatchBar();
        const games = await monthArchive(u, h.t, monthCache);
        const g = games.find((x) => String(x.url).endsWith("/" + h.id));
        if (!g || !g.pgn) continue;
        try {
          const r = await FGRCore.analyseGame({
            pgn: g.pgn, engine, depth: SET.depth, cache, isCancelled: () => batch.cancel,
            onProgress: (p) => { batch.progress = (i + p) / ids.length; updateBatchBar(); },
          });
          const H = r.headers;
          GAMES[h.id] = { id: h.id, kind: h.k, white: H.White, black: H.Black, result: H.Result, date: H.Date, tc: H.TimeControl, eco: H.ECO,
            plies: r.plies, acc: r.acc, cnt: r.cnt, depth: SET.depth, preset: SET.preset, model: SET.model, ts: Date.now(), graph: r.graph, moments: r.moments, phase: r.phase };
          await chrome.storage.local.set({ games: GAMES, ["rv:" + h.id]: FGRCore.packReview(r) });
          ok++;
        } catch (e) { if (batch.cancel) break; }
      }
    } finally {
      engine.close();
      const keys = Object.keys(cache);
      if (keys.length > 4000) keys.slice(0, keys.length - 4000).forEach((k) => delete cache[k]);
      await chrome.storage.local.set({ "fgr-poscache": cache });
    }
    batch = { running: false, done: true, text: batch.cancel ? t("Cancelled – {n} games saved.", { n: ok }) : t("Done: {n} games analysed.", { n: ok }) };
    refreshAnalysis();
    await load(); route(); // erst zum Schluss die Seite neu zeichnen
  }

  // ---------- Leistung (Schlüsselmomente) ----------
  const PIECE = (c, t) => `https://images.chesscomfiles.com/chess-themes/pieces/neo/150/${c}${t}.png`;
  
  function boardSvg(fen, flipped, hl, arrow, extra, attrs) {
    const S = 40, rows = fen.split(" ")[0].split("/");
    const sq = (f, r) => [(flipped ? 7 - f : f) * S, (flipped ? r : 7 - r) * S];
    let s = "";
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const [x, y] = sq(f, r), name = "abcdefgh"[f] + (r + 1);
      const dark = (f + r) % 2 === 0, on = hl.includes(name);
      s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${on ? (dark ? "#baca2b" : "#f6f669") : dark ? "#769656" : "#eeeed2"}"/>`;
    }
    rows.forEach((row, i) => { let f = 0; for (const ch of row) {
      if (/\d/.test(ch)) { f += +ch; continue; }
      const [x, y] = sq(f, 7 - i), c = ch === ch.toUpperCase() ? "w" : "b";
      s += `<image href="${PIECE(c, ch.toLowerCase())}" x="${x}" y="${y}" width="${S}" height="${S}"/>`; f++;
    } });
    if (arrow) {
      const c = (q) => { const [x, y] = sq(q.charCodeAt(0) - 97, +q[1] - 1); return [x + S / 2, y + S / 2]; };
      const [x1, y1] = c(arrow.slice(0, 2)), [x2, y2] = c(arrow.slice(2, 4));
      const a = Math.atan2(y2 - y1, x2 - x1), hl2 = 14, ex = x2 - Math.cos(a) * hl2 * 0.8, ey = y2 - Math.sin(a) * hl2 * 0.8;
      s += `<g opacity=".85" fill="#81b64c" stroke="#81b64c"><line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke-width="6" stroke-linecap="round"/><polygon stroke="none" points="${x2},${y2} ${x2 - Math.cos(a - 0.45) * hl2},${y2 - Math.sin(a - 0.45) * hl2} ${x2 - Math.cos(a + 0.45) * hl2},${y2 - Math.sin(a + 0.45) * hl2}"/></g>`;
    }
    if (extra) s += extra((q) => { const [x, y] = sq(q.charCodeAt(0) - 97, +q[1] - 1); return [x, y]; }, S);
    return `<svg viewBox="0 0 320 320" width="100%" ${attrs || ""}>${s}</svg>`;
  }
  function myMoments() {
    const out = [], u = user().toLowerCase(), acc = { o: [], m: [], e: [] };
    Object.values(GAMES).forEach((g) => {
      if (!g.cnt) return;
      const color = (g.black || "").toLowerCase() === u ? "b" : "w";
      const h = HIST[g.id];
      if (g.phase && g.phase[color]) ["o", "m", "e"].forEach((k) => g.phase[color][k] != null && acc[k].push(g.phase[color][k]));
      (g.moments || []).filter((m) => m.c === color).forEach((m) => out.push({ ...m, g, color, opp: color === "w" ? g.black : g.white, ts: (h && h.t) || g.ts / 1000 }));
    });
    return { moments: out, phases: { o: avg(acc.o), m: avg(acc.m), e: avg(acc.e) } };
  }
  function viewPerformance() {
    if (!user()) return noAccount();
    const { moments, phases } = myMoments();
    const n = Object.values(GAMES).filter((g) => g.cnt).length;
    if (!n) return `<div class="card empty"><div class="big">◎</div><h2>${t("No analysed games yet")}</h2><p>${t("Your blunders, mistakes and brilliant moves appear here with a board view once games are analysed.")}</p>
      <div style="max-width:360px;margin:12px auto 0">${batchPanel()}</div></div>`;
    const stale = Object.values(GAMES).filter((g) => g.cnt && !g.moments && HIST[g.id]).map((g) => g.id);
    const cnt = (...k) => moments.filter((m) => k.includes(m.cls)).length;
    const bad = cnt("blunder", "mistake", "miss"), good = cnt("brilliant", "great");
    const phaseItems = [[t("Opening"), phases.o], [t("Middlegame"), phases.m], [t("Endgame"), phases.e]].map(([l, v]) => ({ l, v: v == null ? null : Math.round(v), c: v == null ? "#444" : v >= 75 ? "#81b64c" : v >= 55 ? "#f7c631" : "#fa412d" }));
    const weakest = phaseItems.filter((p) => p.v != null).sort((a, b) => a.v - b.v)[0];
    const staleBox = stale.length ? `<div class="card custom" style="margin-bottom:16px"><div class="custom-head"><div><h2 style="margin:0">${t(stale.length === 1 ? "{n} game without key moments" : "{n} games without key moments", { n: stale.length })}</h2><p style="margin:4px 0 0">${t("These analyses predate the key-moments view. Brilliant moves and blunders from them only appear after a new analysis.")}</p></div><button class="btn primary" id="reStale">${t("Re-analyse now")}</button></div></div>` : "";
    const batchCard = `<div class="card" style="margin-bottom:16px"><div class="custom-head"><div><h2 style="margin:0">${t("Analyse games")}</h2><p style="margin:4px 0 8px">${t("More analysed games mean more key moments here.")}</p></div></div>${batchPanel()}</div>`;
    return `${staleBox}${batchCard}<div class="grid kpis">
      <div class="card kpi"><div class="lbl">${t("Analysed games")}</div><div class="val">${n}</div><div class="sub">${t("Basis of this evaluation")}</div></div>
      <div class="card kpi"><div class="lbl">${t("Blunders & mistakes")}</div><div class="val down">${bad}</div><div class="sub">${t("{n} per game", { n: f1(bad / n) })}</div></div>
      <div class="card kpi"><div class="lbl">${t("Brilliant & great")}</div><div class="val up">${good}</div><div class="sub">${t("{n} per game", { n: f1(good / n) })}</div></div>
      <div class="card kpi"><div class="lbl">${t("Weakest phase")}</div><div class="val" style="font-size:24px">${weakest ? weakest.l : "–"}</div><div class="sub">${weakest ? t("Avg. accuracy {n}", { n: weakest.v }) : t("not enough data")}</div></div>
    </div>
    <div class="card" style="margin-bottom:16px"><h2>${t("Accuracy by game phase")}</h2>${bars(phaseItems, { suffix: "" })}
      <p class="muted" style="margin:10px 0 0">${t("Opening = first 10 moves, endgame = little material on the board. Green from 75, yellow from 55.")}</p></div>
    <div class="grid two-cards">${qualityCard()}${trendCard()}</div>
    <div class="sect-head"><h2 class="sect">${t("Biggest blunders")}</h2><a class="btn sm" href="#training">${t("All {n} in Training", { n: bad })}</a></div>
    <div id="momentGridBad" class="moment-grid"></div>
    <h2 class="sect">${t("Best moves")}</h2>
    <div id="momentGridGood" class="moment-grid"></div>`;
  }
  // Move quality over all analysed games (your moves only)
  function qualityCard() {
    const u = user().toLowerCase(), tot = {}; let n = 0;
    Object.values(GAMES).forEach((g) => { if (!g.cnt) return; const col = (g.black || "").toLowerCase() === u ? "b" : "w", c = g.cnt[col] || {}; Object.keys(c).forEach((k) => { tot[k] = (tot[k] || 0) + c[k]; n += c[k]; }); });
    const items = ORDER.map((k) => ({ l: CLS[k].name, v: n ? Math.round(((tot[k] || 0) / n) * 100) : 0, c: CLS[k].col, title: `${tot[k] || 0}` })).filter((i) => i.v > 0 || ["best", "blunder"].includes(i.l));
    return `<div class="card"><h2>${t("Your moves by quality")}</h2>${bars(ORDER.map((k) => ({ l: CLS[k].sym, v: n ? Math.round(((tot[k] || 0) / n) * 100) : 0, c: CLS[k].col, title: `${CLS[k].name}: ${tot[k] || 0}` })), { suffix: "%" })}
      <p class="muted" style="margin:10px 0 0">${t("Share of your moves in each category, over {n} moves.", { n })}</p></div>`;
  }
  // Accuracy of your last analysed games
  function trendCard() {
    const u = user().toLowerCase();
    const L = Object.values(GAMES).filter((g) => g.cnt && g.acc).map((g) => { const col = (g.black || "").toLowerCase() === u ? "b" : "w", h = HIST[g.id]; return { v: g.acc[col] == null ? null : Math.round(g.acc[col]), ts: (h && h.t) || g.ts / 1000 }; }).filter((x) => x.v != null).sort((a, b) => a.ts - b.ts).slice(-12);
    return `<div class="card"><h2>${t("Accuracy of your latest games")}</h2>${bars(L.map((x) => ({ l: new Date(x.ts * 1000).toLocaleDateString(KB_I18N.locale(), { day: "numeric", month: "numeric" }), v: x.v, c: x.v >= 75 ? "#81b64c" : x.v >= 55 ? "#f7c631" : "#fa412d" })), { suffix: "" })}
      <p class="muted" style="margin:10px 0 0">${t("Oldest on the left. The average of the shown games is {n}.", { n: L.length ? Math.round(L.reduce((s, x) => s + x.v, 0) / L.length) : "–" })}</p></div>`;
  }
  function momentCard(m) {
    const bad = BAD.includes(m.cls), info = CLS[m.cls], from = m.uci.slice(0, 2), to = m.uci.slice(2, 4);
    return `<div class="card moment"><div class="mhead"><span class="badge" style="background:${info.col}">${info.sym}</span><b>${info.name}</b><span class="muted" style="margin-left:auto">${t("Move {n}", { n: Math.ceil(m.p / 2) })}</span></div>
      ${boardSvg(m.fen, m.color === "b", [from, to], bad ? m.best : null)}
      <div class="mtext">${bad ? `${t("You")}: <b>${esc(m.san)}</b> <span class="muted">(${t("−{n}% win chance", { n: m.loss })})</span><br>${t("Better")}: <b class="up">${esc(m.bestSan || "–")}</b>` : `<b>${esc(m.san)}</b> <span class="muted">${t("was {cls}", { cls: info.name.toLowerCase() })}</span>`}</div>
      <div class="mfoot"><span class="muted">${t("vs {opp}", { opp: esc(m.opp || "?") })} · ${new Date(m.ts * 1000).toLocaleDateString(KB_I18N.locale())}</span>
        <span class="actions">${bad ? `<button class="btn sm primary" data-train="${esc(keyOf(m))}">${t("Train")}</button>` : ""}<a class="btn sm" ${TARGET} href="${gameUrl(m.g.kind, m.g.id, m.p)}">${t("Open")}</a></span></div></div>`;
  }
  function renderMoments() {
    const { moments } = myMoments();
    const bad = moments.filter((m) => BAD.includes(m.cls)).sort((a, b) => b.loss - a.loss).slice(0, 6);
    const good = moments.filter((m) => ["brilliant", "great"].includes(m.cls)).sort((a, b) => (a.cls === b.cls ? b.ts - a.ts : a.cls === "brilliant" ? -1 : 1)).slice(0, 6);
    const empty = (txt) => `<div class="card empty" style="grid-column:1/-1"><p>${txt}</p></div>`;
    $("#momentGridBad").innerHTML = bad.map(momentCard).join("") || empty(t("No entries in this category."));
    $("#momentGridGood").innerHTML = good.map(momentCard).join("") || empty(t("No entries in this category."));
    document.querySelectorAll("[data-train]").forEach((b) => (b.onclick = () => { AUTO = { key: b.dataset.train }; location.hash = "#training"; }));
  }
  function bindPerformance() {
    if ($("#momentGridBad")) renderMoments();
    const rs = $("#reStale"); if (rs) rs.onclick = async () => {
      const ids = Object.values(GAMES).filter((g) => g.cnt && !g.moments && HIST[g.id]).map((g) => g.id);
      rs.disabled = true; rs.textContent = t("Analysing …"); toast(t("Analysis running – this takes a moment"));
      await runBatch(ids); route();
    };
  }


  // ---------- Training ----------
  const BAD = ["blunder", "mistake", "miss"];
  const dayKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const todayKey = () => dayKey(new Date());
  const keyOf = (m) => m.g.id + ":" + m.p;
  let TRAIN = { days: {}, solved: {}, total: { done: 0, first: 0 }, daily: null, dailyDone: null };
  const saveTrain = () => chrome.storage.local.set({ train: TRAIN });
  let AUTO = null; // what to open when the Training view is shown: { key } or { daily: true }
  function trainList() { return myMoments().moments.filter((m) => BAD.includes(m.cls)).sort((a, b) => b.loss - a.loss || b.ts - a.ts); }
  function streakInfo() {
    const days = TRAIN.days || {}, has = (k) => days[k] && days[k].done > 0;
    const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dayKey(d); };
    let off = has(ago(0)) ? 0 : 1, cur = 0;
    while (has(ago(off))) { cur++; off++; }
    const keys = Object.keys(days).filter(has).sort();
    let best = 0, run = 0, prev = null;
    keys.forEach((k) => { const d = new Date(k + "T12:00:00"); run = prev && Math.round((d - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return { cur, best, today: !!has(ago(0)), last: Array.from({ length: 14 }, (_, i) => !!has(ago(13 - i))) };
  }
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // The daily puzzle: one of your own mistakes, the same all day, preferring ones you have not solved yet
  function dailyPuzzle() {
    const list = trainList();
    if (!list.length) return null;
    const today = todayKey();
    let m = TRAIN.daily && TRAIN.daily.date === today ? list.find((x) => keyOf(x) === TRAIN.daily.key) : null;
    if (!m) {
      const pool = list.filter((x) => !(TRAIN.solved || {})[keyOf(x)]), P = pool.length ? pool : list;
      m = P[hashStr(today + user()) % P.length];
      TRAIN.daily = { date: today, key: keyOf(m) }; saveTrain();
    }
    return m;
  }
  const dailyDone = () => TRAIN.dailyDone === todayKey();
  function streakBadge() { const s = streakInfo(); return `<span class="flame${s.today ? " on" : ""}">🔥</span> ${t(s.cur === 1 ? "{n} day" : "{n} days", { n: s.cur })}`; }
  function dots14(s) { return `<div class="dots14">${s.last.map((on, i) => `<i class="${on ? "on" : ""}${i === 13 ? " now" : ""}"></i>`).join("")}</div>`; }

  function viewTraining() {
    if (!user()) return noAccount();
    const L = trainList();
    if (!L.length) return `<div class="card empty"><div class="big">♞</div><h2>${t("No puzzles yet")}</h2><p>${t("Your blunders, mistakes and misses become puzzles once games are analysed.")}</p>
      <div style="max-width:360px;margin:12px auto 0">${batchPanel()}</div></div>`;
    const s = streakInfo(), d = dailyPuzzle(), tot = TRAIN.total || { done: 0, first: 0 }, done = dailyDone();
    return `<div class="grid train-top">
      <div class="card streak"><h2>${t("Streak")}</h2>
        <div class="streak-n"><span class="flame${s.today ? " on" : ""}">🔥</span> <b>${s.cur}</b> <span>${t(s.cur === 1 ? "day" : "days")}</span></div>
        <p class="muted">${s.today ? t("Trained today. Come back tomorrow to keep it going.") : s.cur ? t("Solve one puzzle today to keep your streak.") : t("Solve a puzzle to start a streak.")}</p>
        ${dots14(s)}<p class="muted" style="margin:8px 0 0">${t("Longest streak: {n}", { n: s.best })}</p></div>
      <div class="card daily"><h2>${t("Daily puzzle")}</h2>
        <div class="daily-body"><div class="daily-board">${boardSvg(d.fen, d.color === "b", [], null)}</div>
        <div><p>${done ? t("Solved today. A new one tomorrow.") : t("One of your own mistakes. It can take a few moves.")}</p>
          <button class="btn primary" id="trDaily">${done ? t("Play again") : t("Solve")}</button></div></div></div>
      <div class="card"><h2>${t("Your mistakes")}</h2>
        <p>${t("{n} puzzles from your blunders, mistakes and misses.", { n: L.length })}</p>
        <p class="muted">${t("Solved: {n}", { n: tot.done })} · ${t("First try: {n}%", { n: tot.done ? Math.round((tot.first / tot.done) * 100) : 0 })}</p>
        <button class="btn primary" id="trStart">${t("Train now")}</button></div></div>
      <h2 class="sect">${t("All your mistakes")}</h2>
      <div class="filters"><span class="muted" style="margin-left:auto">${t("Sort")}</span><select id="trSort"><option value="loss">${t("Biggest loss")}</option><option value="recent">${t("Newest")}</option></select></div>
      <div id="trGrid" class="moment-grid"></div><div id="trMore" style="text-align:center;margin:14px 0"></div>`;
  }
  let trSort = "loss", trShown = 36;
  function renderTrainGrid() {
    const el = $("#trGrid"); if (!el) return;
    const L = trainList(); if (trSort === "recent") L.sort((a, b) => b.ts - a.ts || a.p - b.p);
    el.innerHTML = L.slice(0, trShown).map((m) => {
      const info = CLS[m.cls], k = keyOf(m), solved = (TRAIN.solved || {})[k];
      return `<div class="card moment tryable" data-try="${esc(k)}" tabindex="0"><div class="mhead"><span class="badge" style="background:${info.col}">${info.sym}</span><b>${info.name}</b>${solved ? `<span class="solved" title="${t("Solved")}">✓</span>` : ""}<span class="muted" style="margin-left:auto">${t("Move {n}", { n: Math.ceil(m.p / 2) })}</span></div>
        ${boardSvg(m.fen, m.color === "b", [], null)}
        <div class="mtext"><span class="muted">${t("Find the better move to")}</span> <b>${esc(m.san)}</b> <span class="muted">(${t("−{n}% win chance", { n: m.loss })})</span></div>
        <div class="mfoot"><span class="muted">${t("vs {opp}", { opp: esc(m.opp || "?") })} · ${new Date(m.ts * 1000).toLocaleDateString(KB_I18N.locale())}</span><span class="actions"><button class="btn sm primary" data-try="${esc(k)}">${t("Train")}</button></span></div></div>`;
    }).join("");
    const open = (k) => { const i = L.findIndex((m) => keyOf(m) === k); if (i >= 0) openTrainer(L, i, "mistakes"); };
    el.querySelectorAll("button[data-try]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); open(b.dataset.try); }));
    el.querySelectorAll(".moment.tryable").forEach((c) => {
      c.onclick = (e) => { if (!e.target.closest("a,button")) open(c.dataset.try); };
      c.onkeydown = (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); open(c.dataset.try); } };
    });
    const more = $("#trMore"); if (more) more.innerHTML = L.length > trShown ? `<button class="btn" id="trMoreBtn">${t("Show more")}</button>` : "";
    const mb = $("#trMoreBtn"); if (mb) mb.onclick = () => { trShown += 36; renderTrainGrid(); };
  }
  function bindTraining() {
    const L = trainList();
    const st = $("#trStart"); if (st) st.onclick = () => openTrainer(L, 0, "mistakes");
    const dl = $("#trDaily"); if (dl) dl.onclick = () => { const d = dailyPuzzle(); if (d) openTrainer([d], 0, "daily"); };
    const so = $("#trSort"); if (so) { so.value = trSort; so.onchange = () => { trSort = so.value; renderTrainGrid(); }; }
    renderTrainGrid();
    if (AUTO) {
      const a = AUTO; AUTO = null;
      if (a.daily) { const d = dailyPuzzle(); if (d) openTrainer([d], 0, "daily"); }
      else if (a.key) { const i = L.findIndex((m) => keyOf(m) === a.key); if (i >= 0) openTrainer(L, i, "mistakes"); }
    }
  }

  // ----- full-screen trainer -----
  let TR = null, trEngine = null, trBoard = null; const trCache = {};
  const PN = () => ({ p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen" });
  const evS = (l, sign) => (l ? (l.mate !== undefined ? (sign * l.mate > 0 ? "+" : "−") + "M" + Math.abs(l.mate) : (sign * l.cp >= 0 ? "+" : "−") + (Math.abs(l.cp) / 100).toFixed(1)) : "–");
  function pvSan(fen, pv, n) {
    const g = new Chess(fen), out = [];
    for (const u of (pv || []).slice(0, n)) { try { out.push(g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; } }
    return out;
  }
  // One sentence about what a move does (from a line of the engine for the side that moves)
  function whyMove(fen, uci, line) {
    const g = new Chess(fen), me = g.turn(), pn = PN();
    const wasHit = g.attackers(uci.slice(0, 2), me === "w" ? "b" : "w").length > 0, kind = (g.get(uci.slice(0, 2)) || {}).type;
    let mv; try { mv = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); } catch { return ""; }
    if (g.isCheckmate()) return t("{san} is checkmate.", { san: mv.san });
    if (line && line.mate !== undefined && line.mate > 0) return t("{san} leads to a forced mate in {n}.", { san: mv.san, n: line.mate });
    if (mv.captured) return t("{san} wins {piece}.", { san: mv.san, piece: t("a " + pn[mv.captured]) });
    if (g.inCheck()) return t("{san} gives check and keeps the initiative.", { san: mv.san });
    if (wasHit && kind && kind !== "p") return t("{san} saves {piece} from attack.", { san: mv.san, piece: t("the " + pn[kind]) });
    return t("{san} keeps your position under control.", { san: mv.san });
  }
  // What the opponent can do after your move
  function replyText(fenAfter, line) {
    if (!line || !line.uci) return "";
    const g = new Chess(fenAfter), pn = PN();
    let mv; try { mv = g.move({ from: line.uci.slice(0, 2), to: line.uci.slice(2, 4), promotion: line.uci[4] }); } catch { return ""; }
    if (g.isCheckmate()) return t("The reply {san} is checkmate.", { san: mv.san });
    if (line.mate !== undefined && line.mate > 0) return t("The reply {san} leads to mate in {n}.", { san: mv.san, n: line.mate });
    if (mv.captured) return t("The reply {san} wins {piece}.", { san: mv.san, piece: t("a " + pn[mv.captured]) });
    if (g.inCheck()) return t("The reply {san} gives check.", { san: mv.san });
    return t("The best reply is {san}.", { san: mv.san });
  }

  function trEnsureDom() {
    if ($("#trfull")) return;
    const d = document.createElement("div");
    d.id = "trfull"; d.className = "trfull"; d.hidden = true;
    d.innerHTML = `<header class="trbar"><button class="btn" id="trBack">← ${t("Training")}</button><b id="trBTitle" class="trbtitle"></b>
      <span class="trbar-end"><span class="trstreak" id="trStreak"></span><button class="btn" id="trSnd" aria-label="${t("Sound")}"></button></span></header>
      <div class="trstage"><div class="trleft"><div class="trplayer" id="trTop"></div><div id="trBoard" class="trboard"></div><div class="trplayer" id="trBot"></div></div>
      <aside class="trside"><div class="trsh"><span class="badge" id="trBadge"></span><div><b id="trTitle"></b><div class="muted" id="trMove"></div></div></div>
        <div class="trtask" id="trTask"></div><div class="trsteps" id="trSteps"></div><div id="trRes" class="trres" aria-live="polite"></div><div class="trbtns" id="trBtns"></div>
        <div class="muted trmeta" id="trMeta"></div><div class="muted trhelp">${t("Right-click and drag draws arrows, right-click a square marks it. Keys: H hint, R retry, N next.")}</div></aside></div>`;
    document.body.appendChild(d);
    $("#trBack").onclick = closeTrainer;
    $("#trSnd").onclick = () => { KBBoard.setSound(!KBBoard.soundOn()); trSoundBtn(); if (KBBoard.soundOn()) KBBoard.sound("move"); };
    document.addEventListener("keydown", (e) => {
      if (!TR || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape") closeTrainer();
      else if (e.key === "h" || e.key === "H") trHint();
      else if (e.key === "r" || e.key === "R") $("#trRetry") && $("#trRetry").click();
      else if (e.key === "n" || e.key === "N" || e.key === "Enter") $("#trNext") && $("#trNext").click();
    });
  }
  const trSoundBtn = () => { const b = $("#trSnd"); if (b) { b.textContent = KBBoard.soundOn() ? "🔊" : "🔇"; b.title = KBBoard.soundOn() ? t("Sound on") : t("Sound off"); } };
  function openTrainer(list, i, mode) {
    if (!list || !list.length) return;
    trEnsureDom();
    TR = { list, i, mode: mode || "mistakes" };
    $("#trfull").hidden = false; document.body.classList.add("tr-open");
    $("#trBTitle").textContent = TR.mode === "daily" ? t("Daily puzzle") : t("Your mistakes");
    trSoundBtn();
    if (trBoard) trBoard.destroy();
    trBoard = KBBoard.create($("#trBoard"), {
      enabled: () => TR && TR.state === "play",
      canSelect: (q) => { const p = TR.ch.get(q); return !!p && p.color === TR.ch.turn(); },
      legal: (q) => TR.ch.moves({ square: q, verbose: true }).map((x) => x.to),
      onMove: (f, to, dropped) => trMove(f, to, dropped),
    });
    trLoad();
  }
  function closeTrainer() {
    TR = null; const o = $("#trfull"); if (o) o.hidden = true; document.body.classList.remove("tr-open");
    if (trBoard) { trBoard.destroy(); trBoard = null; }
    if (trEngine) { trEngine.close(); trEngine = null; }
    if ((location.hash.slice(1) || "overview") === "training") route();
  }
  function trLoad() {
    const m = TR.list[TR.i], info = CLS[m.cls];
    Object.assign(TR, { m, ch: new Chess(m.fen), state: "play", fails: 0, step: 1, max: 3, log: [], fail: null, hinted: false });
    trBoard.setFlipped(m.color === "b"); trBoard.setPosition(m.fen); trBoard.clearMarks();
    const b = $("#trBadge"); b.textContent = info.sym; b.style.background = info.col;
    $("#trTitle").textContent = info.name;
    $("#trMove").textContent = t("Move {n}", { n: Math.ceil(m.p / 2) });
    $("#trTask").innerHTML = `${t("Find the better move to")} <b>${esc(m.san)}</b>`;
    const who = (el, name, side) => { $(el).innerHTML = `<span class="pc ${side}"></span><b>${esc(name || "?")}</b>`; };
    who("#trTop", m.opp, m.color === "w" ? "b" : "w"); who("#trBot", user(), m.color);
    $("#trMeta").textContent = `${t("vs {opp}", { opp: m.opp || "?" })} · ${new Date(m.ts * 1000).toLocaleDateString(KB_I18N.locale())}` + (TR.list.length > 1 ? ` · ${t("Puzzle {i} of {n}", { i: TR.i + 1, n: TR.list.length })}` : "");
    $("#trStreak").innerHTML = streakBadge();
    trPanel();
  }
  function stepsHtml() {
    return Array.from({ length: TR.max }, (_, i) => `<i class="${i < TR.log.length ? "done" : i === TR.log.length && TR.state !== "solved" ? "cur" : ""}"></i>`).join("");
  }
  function verdictCard(e) {
    const c = CLS[e.cls];
    return `<div class="trverdict ${e.ok ? "ok" : "no"}"><span class="badge" style="background:${c.col}">${c.sym}</span><div><b>${esc(e.san)} – ${c.name}</b><div>${esc(e.text)}</div>${e.extra ? `<div>${esc(e.extra)}</div>` : ""}</div></div>`;
  }
  function trPanel() {
    const { m, state } = TR, R = $("#trRes"), B = $("#trBtns");
    $("#trSteps").innerHTML = state === "play" || state === "check" || TR.log.length ? stepsHtml() : "";
    let html = TR.log.map(verdictCard).join("");
    const next = TR.i + 1 < TR.list.length;
    let btns = "";
    if (state === "play") {
      html += `<div class="muted trprompt">${TR.log.length ? t("Good. Now find the next move.") : t("Move a piece to answer.")}</div>`;
      btns = `<button class="btn" id="trHint">${t("Hint")}</button>${next ? `<button class="btn" id="trNext">${t("Skip")}</button>` : ""}`;
    } else if (state === "check") html += `<div class="muted trprompt">${t("Checking your move …")}</div>`;
    else if (state === "fail") {
      html += verdictCard(TR.fail);
      if (TR.showSol && TR.solText) html += `<div class="trsol">${TR.solText}</div>`;
      btns = `<button class="btn primary" id="trRetry">${t("Retry")}</button>${TR.showSol ? "" : `<button class="btn" id="trSol">${t("Show solution")}</button>`}${next ? `<button class="btn" id="trNext">${t("Skip")}</button>` : ""}`;
    } else if (state === "solved") {
      html += `<div class="trdone"><b>${TR.fails ? t("Puzzle solved.") : t("Puzzle solved on the first try!")}</b></div>`;
      btns = next ? `<button class="btn primary" id="trNext">${t("Next")}</button>` : `<button class="btn primary" id="trDone">${t("Back to training")}</button>`;
    }
    R.innerHTML = html; B.innerHTML = btns;
    const on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
    on("#trHint", trHint); on("#trRetry", trRetry); on("#trSol", trSolution); on("#trDone", closeTrainer);
    on("#trNext", () => { TR.i++; trLoad(); });
  }
  function trHint() {
    if (!TR || TR.state !== "play" || !trBoard) return;
    const best = TR.log.length ? TR.nextBest : TR.m.best;
    if (best) trBoard.setHintSquare(best.slice(0, 2)); else trAnalyse(TR.ch.fen()).then((l) => TR && TR.state === "play" && trBoard.setHintSquare(l[0].uci.slice(0, 2)));
  }
  function trRetry() {
    if (!TR || TR.state !== "fail") return;
    TR.ch.undo(); trBoard.setPosition(TR.ch.fen()); trBoard.setFlipped(TR.m.color === "b");
    TR.state = "play"; TR.fail = null; TR.showSol = false; TR.solText = ""; trPanel();
  }
  function trSolution() {
    if (!TR || !TR.fail) return;
    const e = TR.fail, best = e.before[0];
    TR.showSol = true;
    const line = pvSan(e.fenBefore, best.pv, 4).join(" ");
    TR.solText = `<b>${t("Better")}: <span class="up">${esc(pvSan(e.fenBefore, [best.uci], 1)[0] || "–")}</span></b><div>${esc(whyMove(e.fenBefore, best.uci, best))} ${esc(t("Evaluation for you: {a} instead of {b}.", { a: evS(best, 1), b: evS(e.after && e.after[0], -1) }))}</div>${line ? `<div class="muted">${t("Line")}: ${esc(line)}</div>` : ""}`;
    trBoard.setHint(best.uci); trPanel();
  }
  const trLoss = (l) => (l <= 0.02 ? "excellent" : l <= 0.05 ? "good" : l <= 0.1 ? "inaccuracy" : l <= 0.2 ? "mistake" : "blunder");
  async function trAnalyse(fen) {
    const k = FGRCore.fenKey(fen);
    if (!trCache[k]) {
      if (!trEngine) trEngine = await FGRCore.openEngine({ workers: 1, model: SET.model, quick: false, quickDepth: 8, decisive: 3000 });
      trCache[k] = await trEngine.analyse(fen, Math.min(SET.depth || 14, 14));
    }
    return trCache[k];
  }
  async function trMove(from, to, dropped) {
    const { m, ch } = TR, mine = TR;
    const piece = ch.get(from), promo = piece && piece.type === "p" && (to[1] === "8" || to[1] === "1") ? "q" : undefined;
    const fenBefore = ch.fen(), mv = ch.move({ from, to, promotion: promo });
    if (!mv) return;
    const uci = mv.from + mv.to + (mv.promotion || "");
    trBoard.applyMove(mv, !dropped); KBBoard.sound(KBBoard.sndFor(mv, ch.inCheck() || ch.isCheckmate()));
    TR.state = "check"; trPanel();
    let e;
    try {
      const before = await trAnalyse(fenBefore), wpB = FGRCore.wp(FGRCore.effCp(before[0]));
      let after = null, wpA, over = false;
      if (ch.isCheckmate()) { wpA = 1; over = true; } else if (ch.isGameOver()) { wpA = 0.5; over = true; }
      else { after = await trAnalyse(ch.fen()); wpA = 1 - FGRCore.wp(FGRCore.effCp(after[0])); }
      if (TR !== mine) return;
      const same = mine.step === 1 && uci === m.uci;
      const isBest = !same && (uci === before[0].uci || (mine.step === 1 && uci === m.best));
      const loss = isBest ? 0 : Math.max(0, wpB - wpA);
      const cls = same ? m.cls : isBest ? "best" : trLoss(loss);
      e = { san: mv.san, uci, cls, ok: !same && ["best", "excellent", "good"].includes(cls), loss: same ? m.loss : Math.round(loss * 100), before, after, fenBefore, wpA, over, same };
      const evA = after ? evS(after[0], -1) : over && wpA === 1 ? "+M0" : "0.0", evB = evS(before[0], 1);
      if (e.ok) {
        e.text = whyMove(fenBefore, uci, uci === before[0].uci ? before[0] : null);
        e.extra = `${t("Evaluation for you: {a}", { a: evA })}`;
      } else {
        e.text = same ? t("That is the move you played in the game.") : t("Not quite. {san} loses {n}% win chance.", { san: mv.san, n: e.loss });
        e.extra = `${t("Evaluation for you: {a} instead of {b}.", { a: evA, b: evB })} ${after ? replyText(ch.fen(), after[0]) : ""}`.trim();
      }
    } catch (err) {
      if (TR !== mine) return;
      toast(t("The engine could not check this move."));
      ch.undo(); trBoard.setPosition(ch.fen()); trBoard.setFlipped(m.color === "b"); TR.state = "play"; return trPanel();
    }
    trBoard.setBadge(mv.to, CLS[e.cls].sym, CLS[e.cls].col);
    if (!e.ok) { TR.fails++; TR.state = "fail"; TR.fail = e; TR.showSol = false; TR.solText = ""; KBBoard.sound("wrong"); return trPanel(); }
    TR.log.push(e);
    if (e.over || TR.step >= TR.max || e.wpA >= 0.93) return trSolved();
    // the opponent answers with the engine's best move, then it is your turn again
    KBBoard.sound("correct");
    TR.state = "wait"; trPanel();
    setTimeout(() => {
      if (TR !== mine) return;
      const r = e.after[0].uci, rm = ch.move({ from: r.slice(0, 2), to: r.slice(2, 4), promotion: r[4] });
      if (!rm) return trSolved();
      trBoard.applyMove(rm, true); KBBoard.sound(KBBoard.sndFor(rm, ch.inCheck() || ch.isCheckmate()));
      TR.step++; TR.nextBest = null; TR.state = "play"; trPanel();
      trAnalyse(ch.fen()).then((l) => { if (TR === mine) TR.nextBest = l[0] && l[0].uci; }).catch(() => {});
    }, 650);
  }
  function trSolved() {
    TR.state = "solved"; KBBoard.sound("done");
    const first = TR.fails === 0, today = todayKey(), k = keyOf(TR.m), before = streakInfo().cur;
    const d = (TRAIN.days[today] = TRAIN.days[today] || { done: 0, first: 0 });
    d.done++; if (first) d.first++;
    TRAIN.total = TRAIN.total || { done: 0, first: 0 }; TRAIN.total.done++; if (first) TRAIN.total.first++;
    (TRAIN.solved = TRAIN.solved || {})[k] = today;
    if (TR.mode === "daily") TRAIN.dailyDone = today;
    saveTrain();
    const s = streakInfo(); $("#trStreak").innerHTML = streakBadge();
    if (s.cur > before) toast(t("Streak: {n} days", { n: s.cur }));
    trPanel();
  }

  // ---------- Partien ----------
  let sortKey = "t", query = "", shown = 100;
  function viewGames() {
    return `<div class="card"><div class="table-tools">
      <input type="text" id="q" placeholder="${t("Search opponent, opening …")}" value="${esc(query)}">
      <select id="sort"><option value="t">${t("Newest first")}</option><option value="acc">${t("Best accuracy")}</option><option value="accAsc">${t("Worst accuracy")}</option><option value="opp">${t("Strongest opponents")}</option></select>
      <span style="flex:1"></span><button class="btn" id="exportBtn">${t("Export (JSON)")}</button></div><div id="gamesTable"></div></div>`;
  }
  function renderGamesTable() {
    let L = hist().filter((g) => g.r === "chess" || true);
    const q = query.trim().toLowerCase();
    if (q) L = L.filter((g) => [g.opp, g.op, g.tc].join(" ").toLowerCase().includes(q));
    if (sortKey === "acc") L.sort((a, b) => (accOf(b) ?? -1) - (accOf(a) ?? -1));
    else if (sortKey === "accAsc") L.sort((a, b) => (accOf(a) ?? 101) - (accOf(b) ?? 101));
    else if (sortKey === "opp") L.sort((a, b) => (b.oR || 0) - (a.oR || 0));
    if (!L.length) { $("#gamesTable").innerHTML = `<p class="muted" style="padding:24px;text-align:center">${Object.keys(HIST).length ? t("No matches.") : t("No games loaded yet – click “Refresh” at the top.")}</p>`; return; }
    const rows = L.slice(0, shown).map((g) => {
      const a = GAMES[g.id], an = a && a.cnt && a.cnt[g.c] || {};
      const cc = g.acc && g.acc[0] != null;
      return `<tr><td><b>${esc(g.opp)}</b> <span class="muted">(${g.oR || "?"})</span><div class="muted">${new Date(g.t * 1000).toLocaleDateString(KB_I18N.locale())} · ${MODES[g.tc] || g.tc}${g.r !== "chess" ? " · " + esc(g.r) : ""} · ${g.c === "w" ? t("White") : t("Black")}</div></td>
      <td><span class="pill ${g.res}">${{ w: t("Win"), l: t("Loss"), d: t("Draw") }[g.res]}</span><div class="muted">${HOW[g.how] || esc(g.how)}</div></td>
      <td>${g.me || "–"}</td>
      <td><span class="acc-n">${f1(accOf(g))}</span>${cc ? ` <span class="muted">/ ${f1(g.acc[1])}</span>` : ""}<div class="muted">${cc ? "chess.com" : a ? t("local") : ""}</div></td>
      <td>${a ? `<span style="color:#fa412d">${an.blunder || 0}</span> · <span style="color:#ffa459">${an.mistake || 0}</span> · <span style="color:#ff7769">${an.miss || 0}</span>` : `<span class="muted">–</span>`}</td>
      <td>${a ? spark(a.graph) : ""}</td>
      <td class="actions"><a class="btn sm" ${TARGET} href="${gameUrl(g.k, g.id)}">${a ? t("View") : t("Analyse")}</a></td></tr>`;
    }).join("");
    $("#gamesTable").innerHTML = `<table><thead><tr><th>${t("Opponent")}</th><th>${t("Result")}</th><th>${t("Rating")}</th><th>${t("Accuracy")}</th><th title="${t("Blunders · Mistakes · Misses")}">${t("Errors")}</th><th>${t("Trend")}</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      ${L.length > shown ? `<div style="text-align:center;margin-top:14px"><button class="btn" id="more">${t("Show more ({n})", { n: L.length - shown })}</button></div>` : ""}`;
    const m = $("#more"); if (m) m.onclick = () => { shown += 100; renderGamesTable(); };
  }
  function bindGames() {
    $("#q").oninput = (e) => { query = e.target.value; shown = 100; renderGamesTable(); };
    $("#sort").value = sortKey; $("#sort").onchange = (e) => { sortKey = e.target.value; renderGamesTable(); };
    $("#exportBtn").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ history: hist(), analyses: Object.values(GAMES) }, null, 2)], { type: "application/json" }));
      a.download = "kibitz-export.json"; a.click();
    };
    renderGamesTable();
  }

  // ---------- Einstellungen ----------
  function depthInfo(d) {
    if (d <= 10) return t("Very fast. Good for a rough overview, but misses tactical subtleties.");
    if (d <= 14) return t("Fast with solid accuracy – recommended for most games.");
    if (d <= 18) return t("More accurate, noticeably slower. Good for important games.");
    return t("Very thorough, but much slower and more demanding. The gain in accuracy gets small beyond depth ~20.");
  }
  function viewSettings() {
    const detected = ACCOUNT && ACCOUNT.username;
    const langs = KB_I18N.languages();
    return `<div class="set-grid">
    <div class="card" style="grid-column:1/-1"><h2>${t("Analyse games")}</h2>
      <p>${t("Move quality and mistake statistics need analysed games. Pick how many of your games Kibitz should check in the background – or all of them. You can cancel at any time; finished games are kept.")}</p>${batchPanel()}</div>
    <div class="card"><h2>${t("Language")}</h2>
      <div class="field"><label class="t" for="lang">${t("Interface language")}</label>
        <select id="lang">${langs.map((l) => `<option value="${l.code}" ${SET.lang === l.code ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select>
        <div class="hint">${t("Your language is missing? Translations are welcome as a pull request on {link}.", { link: `<a href="https://github.com/wladermisch/kibitz/blob/main/CONTRIBUTING.md#translations" target="_blank" rel="noopener">GitHub</a>` })}</div></div></div>
    <div class="card"><h2>${t("Documentation")}</h2>
      <p>${t("How Kibitz works, what the settings do and how moves are rated: the documentation on our website explains it.")}</p>
      <a class="btn" href="https://wladermisch.github.io/kibitz/documentation/" target="_blank" rel="noopener">📖 ${t("Open the documentation")}</a></div>
    <div class="card support"><h2>${t("Support Kibitz")}</h2>
      <p>${t("Kibitz is free and open source. Donations help cover the one-time Chrome Web Store fee ($5) so you can install it directly from the store.")}</p>
      <a class="btn kofi" href="https://ko-fi.com/wladermisch" target="_blank" rel="noopener"><span aria-hidden="true">☕</span> ${t("Support on Ko-fi")}</a></div>
    <div class="card" style="grid-column:1/-1"><h2>${t("Appearance")}</h2>
      <div class="field switch"><div><b>${t("Show Support button in the header")}</b><div class="hint">${t("The Ko-fi button at the top right of this dashboard.")}</div></div><input type="checkbox" id="showKofi" ${SET.showKofi !== false ? "checked" : ""}></div>
      <div class="field switch"><div><b>${t("Hide chess.com's own engine row")}</b><div class="hint">${t("The “Analysis” switch with the engine name above the move list. Hidden while Kibitz is open, because the game is already analysed.")}</div></div><input type="checkbox" id="hideEngineRow" ${SET.hideEngineRow !== false ? "checked" : ""}></div>
      <div class="field switch"><div><b>${t("Show Kibitz in the chess.com sidebar")}</b><div class="hint">${t("The Kibitz entry in chess.com's left navigation. Takes effect on open chess.com tabs immediately.")}</div></div><input type="checkbox" id="showNav" ${SET.showNav !== false ? "checked" : ""}></div></div>
    <div class="card"><h2>${t("Account")}</h2>
      <div class="field"><label class="t">${t("Connected account")}</label>
        <div class="chip" style="font-size:14px"><span class="dot-live" style="background:${user() ? "#81b64c" : "#fa412d"}"></span> ${user() ? esc(user()) : t("Not connected")}</div>
        <div class="hint">${detected ? t("Detected automatically from chess.com: {name}.", { name: `<b>${esc(detected)}</b>` }) : t("Sign in on chess.com and your name is detected automatically.")}</div></div>
      <div class="field"><label class="t" for="username">${t("Use a different name (optional)")}</label>
        <input type="text" id="username" placeholder="${t("e.g. {name}", { name: esc(detected || t("your-name")) })}" value="${esc(SET.username)}"><div class="hint">${t("Leave empty to use the detected account. Only public data is loaded.")}</div></div>
      <div class="field"><label class="t" for="months">${t("Load history for")}</label>
        <select id="months">${[[3, t("3 months")], [6, t("6 months")], [12, t("12 months")], [24, t("24 months")], [0, t("All months")]].map(([v, l]) => `<option value="${v}" ${SET.historyMonths === v ? "selected" : ""}>${l}</option>`).join("")}</select>
        <div class="hint">${t("Only key figures per game are stored (result, rating, opponent, opening …), no move lists.")}${SYNC.last ? ` ${t("Last sync: {date}.", { date: new Date(SYNC.last).toLocaleString(KB_I18N.locale()) })}` : ""}</div></div>
      <div class="row-btns"><button class="btn primary" id="syncNow">⟳ ${t("Sync now")}</button><button class="btn" id="syncFull">${t("Reload everything")}</button></div>
    </div>
    <div class="card"><h2>${t("Engine")}</h2>
      <div class="field"><label class="t" for="model">${t("Model")}</label>
        <select id="model"><option value="lite" ${SET.model !== "full" ? "selected" : ""}>Stockfish 19 Lite (~2 MB) – ${t("recommended")}</option><option value="full" ${SET.model === "full" ? "selected" : ""}>Stockfish 19 Full (~95 MB) – ${t("download")}</option></select>
        <div class="engbox" id="engBox"></div>
        <div class="hint">${t("Lite is small, starts instantly and is very strong on browser hardware. Full is a bigger network: slightly more accurate, but about twice as slow and it uses more memory (at most 3 engines run at once). It is downloaded once and stays in your browser.")}</div></div>
      ${`<div class="field"><label class="t">Maia 3 · ${t("human-like moves")}</label><div class="engbox" id="maiaBox"></div>
        <div class="field switch" style="margin-top:8px"><div><b>${t("Enable Maia move estimation")}</b><div class="hint">${t("Calculates which moves players of the mover's rating would most likely have played, and shows them in the review. Off: nothing is calculated and nothing is shown. The download stays.")}</div></div><input type="checkbox" id="maiaOn" ${SET.maia !== false ? "checked" : ""}></div>
        <div class="hint">${t("Maia predicts which move players of your rating would choose. In the review it shows next to each move how likely a human would have played it. Optional download, runs fully in your browser.")}</div></div>`}
      <div class="field"><label class="t">${t("Analysis depth")}</label>
        <div class="range-row"><input type="range" id="depth" min="8" max="24" step="1" value="${SET.depth}"><div class="range-val" id="depthVal">${SET.depth}</div></div>
        <div class="hint" id="depthInfo">${depthInfo(SET.depth)}</div></div>
    </div>
    <div class="card" style="grid-column:1/-1"><h2>${t("Performance")}</h2>
      <div class="modes" id="modes">${Object.entries(PRESETS).map(([k, m]) => `<div class="mode ${SET.preset === k ? "sel" : ""}" data-k="${k}"><div>${m.icon} <b>${m.name}</b></div><div class="w">${m.workers}×</div><small>${m.desc}</small></div>`).join("")}</div>
      <div class="row-btns" style="margin:4px 0 10px"><button class="btn primary" id="autoTune">⚙ ${t("Set up for this computer")}</button></div>
      <div class="hint" id="autoInfo">${t("Picks preset, analysis depth and fast first pass from your processor cores and memory, for a good balance of speed and load. Your engine model is kept unless it is too heavy for this computer.")}</div>
      <div class="hint">${t("Your computer reports {n} logical cores. “×” is the number of parallel engines, each analysing different positions.", { n: `<b>${CORES}</b>` })}</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
      <div class="field switch"><div><b>${t("Fast first pass")}</b><div class="hint">${t("Every position is checked shallowly first. If it is already clearly decided, it is not analysed deeper – saves a lot of time.")}</div></div><input type="checkbox" id="quick" ${SET.quick ? "checked" : ""}></div>
      <div class="field" style="max-width:520px"><label class="t">${t("Counts as “decided” from")}</label>
        <div class="range-row"><input type="range" id="decisive" min="300" max="3000" step="50" value="${SET.decisive}"><div class="range-val" id="decVal" style="font-size:16px">±${(SET.decisive / 100).toFixed(1)}</div></div>
        <div class="hint">${t("Pawn units of advantage. Lower = faster, but less accurate in narrowly winning positions.")}</div></div>
    </div>
    <div class="card" style="grid-column:1/-1"><h2>${t("Data")}</h2>
      <p>${t("Stored: {hist} games in history · {games} deep analyses · {cache} cached positions. Everything stays local in your browser.", { hist: `<b>${Object.keys(HIST).length}</b>`, games: `<b>${Object.keys(GAMES).length}</b>`, cache: `<b>${CACHE_N}</b>` })}</p>
      <div class="row-btns"><button class="btn" id="clrCache">${t("Clear position cache")}</button><button class="btn danger" id="clrGames">${t("Delete deep analyses")}</button><button class="btn danger" id="clrHist">${t("Delete history")}</button><button class="btn" id="reset">${t("Reset settings")}</button></div></div>
    </div>`;
  }
  // Engine download boxes under the model selector (and Maia on the web app)
  async function renderEng() {
    const sel = $("#model"), box = $("#engBox");
    if (!box || !sel) return;
    const id = sel.value;
    if (SET.model === "full" && !(await KBEngines.installed("full"))) { SET.model = "lite"; saveSet(); }
    KBEngines.box(id, box, { t, toast, onChange: (ok) => { SET.model = ok ? id : "lite"; if (!ok) sel.value = "lite"; saveSet(); if (ok) toast(t("Model saved")); } });
    const mb = $("#maiaBox");
    if (mb) KBEngines.box("maia", mb, { t, toast });
  }
  // Chooses settings from the hardware the browser reports (cores, memory) – a balance of speed and load, not the maximum
  async function autoTune() {
    const cores = CORES, mem = navigator.deviceMemory || 4; // deviceMemory is capped at 8 by the browser
    const weak = cores <= 2 || mem <= 2, strong = cores >= 8 && mem >= 8;
    SET.preset = cores <= 3 ? "eco" : "balanced";
    SET.depth = weak ? 12 : strong ? 16 : 14;
    SET.quick = true; SET.quickDepth = 8;
    SET.decisive = weak ? 1200 : strong ? 2000 : 1500;
    let note = "";
    if (SET.model === "full" && (cores < 6 || mem < 8)) { SET.model = "lite"; note = " " + t("Switched to Stockfish Lite, because Full is too heavy for this computer."); }
    await saveSet();
    toast(t("Settings adjusted"));
    render("settings");
    const info = $("#autoInfo");
    if (info) info.innerHTML = `<b>${t("Detected {c} logical cores (threads), memory reported by the browser: at least {m} GB (browsers report 8 GB at most).", { c: cores, m: navigator.deviceMemory >= 8 ? "8+" : (navigator.deviceMemory || "?") })}</b> ${t("Set: {preset} preset, depth {d}, fast first pass on (decided from ±{x}).", { preset: PRESETS[SET.preset].name, d: SET.depth, x: (SET.decisive / 100).toFixed(1) })}${note}`;
  }
  function bindSettings() {
    const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
    on("#showKofi", "change", (e) => { SET.showKofi = e.target.checked; saveSet(); applyPrefs(); toast(t("Saved")); });
    on("#showNav", "change", (e) => { SET.showNav = e.target.checked; saveSet(); toast(t("Saved")); });
    on("#lang", "change", async (e) => { SET.lang = e.target.value; KB_I18N.setLang(SET.lang); await saveSet(); applyLang(); route(); });
    on("#depth", "input", (e) => { SET.depth = +e.target.value; $("#depthVal").textContent = SET.depth; $("#depthInfo").textContent = depthInfo(SET.depth); });
    on("#depth", "change", () => { saveSet(); toast(t("Depth saved")); });
    on("#autoTune", "click", autoTune);
    on("#hideEngineRow", "change", (e) => { SET.hideEngineRow = e.target.checked; saveSet(); toast(t("Saved")); });
    on("#maiaOn", "change", (e) => { SET.maia = e.target.checked; saveSet(); toast(t("Saved")); });
    on("#model", "change", async (e) => {
      const id = e.target.value;
      if (await KBEngines.installed(id)) { SET.model = id; saveSet(); toast(t("Model saved")); }
      renderEng();
    });
    renderEng();
    on("#username", "change", async (e) => {
      SET.username = e.target.value.trim(); await saveSet(); updateChip(); toast(t("Account saved")); sync(true);
    });
    on("#months", "change", (e) => { SET.historyMonths = +e.target.value; saveSet(); toast(t("Saved – takes effect on the next sync")); });
    on("#syncNow", "click", () => sync(false));
    on("#syncFull", "click", () => { SYNC = { months: {} }; sync(true); });
    on("#quick", "change", (e) => { SET.quick = e.target.checked; saveSet(); toast(t("Saved")); });
    on("#decisive", "input", (e) => { SET.decisive = +e.target.value; $("#decVal").textContent = "±" + (SET.decisive / 100).toFixed(1); });
    on("#decisive", "change", () => { saveSet(); toast(t("Saved")); });
    document.querySelectorAll(".mode").forEach((m) => (m.onclick = () => {
      SET.preset = m.dataset.k; saveSet();
      document.querySelectorAll(".mode").forEach((x) => x.classList.toggle("sel", x === m)); toast(t("Performance: {name}", { name: PRESETS[SET.preset].name }));
    }));
    on("#clrCache", "click", async () => { await chrome.storage.local.remove("fgr-poscache"); CACHE_N = 0; render("settings"); toast(t("Cache cleared")); });
    on("#clrGames", "click", async () => { if (confirm(t("Delete all deep analyses?"))) { GAMES = {}; await chrome.storage.local.set({ games: {} }); await chrome.storage.local.remove(Object.keys(await chrome.storage.local.get(null)).filter((k) => k.startsWith("rv:"))); render("settings"); toast(t("Deleted")); } });
    on("#clrHist", "click", async () => { if (confirm(t("Delete the loaded history? It can be reloaded at any time."))) { HIST = {}; SYNC = { months: {} }; PROFILE = null; await chrome.storage.local.remove(["hist", "sync", "profile"]); render("settings"); toast(t("Deleted")); } });
    on("#reset", "click", async () => { SET = { ...DEFAULTS }; await saveSet(); render("settings"); toast(t("Reset")); });
  }

  // ---------- Erklärungen ----------
  const RULES = tmap({
    brilliant: "A strong piece sacrifice that is still (almost) the best move and does not worsen the position.",
    great: "The best move, clearly better than every alternative – often the only good move.",
    best: "Matches the engine's first choice.", excellent: "Almost as good as the best move (loses ≤ 2% win chance).",
    good: "Solid, small loss (≤ 5%).", book: "A typical opening move in a balanced position (heuristic, not a real opening database).",
    inaccuracy: "Loses 5–10% win chance.", mistake: "Loses 10–20% win chance.",
    miss: "A mistake right after an opponent's mistake – the chance was not used.", blunder: "Loses more than 20% win chance.",
  });
  // ---------- Update notice (looks at the latest GitHub release, at most every 12 h) ----------
  async function checkUpdate() {
    if (window.KB_WEB) return;
    const cur = chrome.runtime.getManifest().version, num = (v) => String(v).replace(/^v/, "").split(".").map((n) => parseInt(n, 10) || 0);
    const newer = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
    const { upd } = await chrome.storage.local.get("upd");
    let info = upd;
    if (!info || Date.now() - info.at > 12 * 3600e3) {
      try {
        const r = await fetch("https://api.github.com/repos/wladermisch/kibitz/releases/latest", { headers: { Accept: "application/vnd.github+json" } });
        if (r.ok) { const d = await r.json(); info = { at: Date.now(), tag: d.tag_name, url: d.html_url, dismissed: upd && upd.tag === d.tag_name ? upd.dismissed : false }; await chrome.storage.local.set({ upd: info }); }
      } catch { /* offline: no notice */ }
    }
    if (!info || info.dismissed || !newer(info.tag, cur)) return;
    $("#updText").textContent = t("Kibitz {v} is available (you have {c}).", { v: info.tag.replace(/^v/, ""), c: cur });
    const a = $("#updLink"); a.href = /^https:\/\/github\.com\//.test(info.url) ? info.url : "https://github.com/wladermisch/kibitz/releases/latest"; a.textContent = t("Download update");
    $("#updClose").onclick = async () => { $("#updBar").hidden = true; await chrome.storage.local.set({ upd: { ...info, dismissed: true } }); };
    $("#updBar").hidden = false;
  }

  // ---------- Router ----------
  function render(view) {
    const v = TITLES[view] ? view : "overview";
    document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== "view-" + v));
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.view === v));
    const [ttl, sub] = titleOf(v); $("#pageTitle").textContent = ttl; $("#pageSub").textContent = sub;
    $("#view-" + v).innerHTML = { overview: viewOverview, performance: viewPerformance, training: viewTraining, games: viewGames, settings: viewSettings }[v]();
    updateChip();
    if (v === "games") bindGames();
    if (v === "performance") bindPerformance();
    if (v === "training") bindTraining();
    if (v === "settings") bindSettings();
    if (v === "overview") bindOverview();
    bindBatch();
    animate(v);
  }
  function bindOverview() {
    bindCustomize();
    document.querySelectorAll("[data-daily]").forEach((b) => (b.onclick = () => { AUTO = { daily: true }; location.hash = "#training"; }));
    document.querySelectorAll(".profile img").forEach((i) => (i.onerror = () => (i.style.visibility = "hidden")));
    const P = $("#fPeriod"), M = $("#fMode");
    if (P) { P.onchange = () => { filt.period = P.value; route(); }; M.onchange = () => { filt.mode = M.value; route(); }; }
    const mb = $("#manualBtn");
    if (mb) mb.onclick = async () => {
      const v = $("#manualUser").value.trim(); if (!v) return;
      SET.username = v; await saveSet(); updateChip(); route(); sync(true);
    };
  }
  const route = () => render(location.hash.slice(1) || "overview");
  $("#accChip").onclick = (e) => { e.stopPropagation(); const m = $("#accMenu"); m.hidden = !m.hidden; $("#accChip").setAttribute("aria-expanded", String(!m.hidden)); if (!m.hidden) renderAccountMenu(); };
  document.addEventListener("click", (e) => { if (!e.target.closest("#accWrap")) closeMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("hashchange", route);
  $("#syncBtn").onclick = () => (user() ? sync(false) : toast(t("No account connected")));

  function applyPrefs() { $("#kofiBtn").style.display = SET.showKofi === false ? "none" : ""; }
  function applyLang() { KB_I18N.applyDom(); updateChip(); applyPrefs(); }
  KB_I18N.onChange(() => { SET.lang = KB_I18N.current(); applyLang(); route(); });
  Promise.all([load(), KB_I18N.ready]).then(() => {
    KB_I18N.setLang(SET.lang); applyLang();
    route(); checkUpdate();
    // Beim Öffnen automatisch abgleichen, wenn Daten älter als 15 Minuten sind
    if (user() && (!SYNC.last || Date.now() - SYNC.last > 15 * 60 * 1000 || SYNC.user !== user())) sync(SYNC.user !== user());
  });
  chrome.storage.onChanged.addListener(async (ch) => {
    if (batch && batch.running) return;
    if (ch.account || ch.games) { await load(); if (location.hash.slice(1) !== "settings") route(); }
  });
})();
