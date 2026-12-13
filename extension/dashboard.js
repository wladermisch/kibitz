(() => {
  const CLS = {
    brilliant: { name: "Brillant", sym: "!!", col: "#26c2a3" }, great: { name: "Großartig", sym: "!", col: "#749bbf" },
    best: { name: "Am besten", sym: "★", col: "#81b64c" }, excellent: { name: "Exzellent", sym: "👍", col: "#a3c96b" },
    good: { name: "Gut", sym: "✓", col: "#95b776" }, book: { name: "Theorie", sym: "📖", col: "#a88865" },
    inaccuracy: { name: "Ungenau", sym: "?!", col: "#f7c631" }, mistake: { name: "Fehler", sym: "?", col: "#ffa459" },
    miss: { name: "Verpasst", sym: "✕", col: "#ff7769" }, blunder: { name: "Patzer", sym: "??", col: "#fa412d" },
  };
  const ORDER = Object.keys(CLS);
  const CORES = navigator.hardwareConcurrency || 4;
  const PRESETS = {
    eco: { name: "Sparsam", icon: "🌱", workers: 2, desc: "Nutzt nur 2 Engines gleichzeitig. Etwas langsamer, belastet den Prozessor aber am wenigsten – ideal für Laptops." },
    balanced: { name: "Ausgewogen", icon: "⚖️", workers: Math.max(2, Math.ceil(CORES / 2)), desc: "Die Hälfte der Prozessorkerne. Guter Kompromiss aus Tempo und Auslastung." },
    max: { name: "Maximal", icon: "🚀", workers: Math.max(2, CORES - 1), desc: "Alle Kerne bis auf einen. Am schnellsten, dafür kurzzeitig volle Auslastung." },
  };
  const MODES = { rapid: "Rapid", blitz: "Blitz", bullet: "Bullet", daily: "Täglich" };
  const HOW = {
    checkmated: "Matt", resigned: "Aufgabe", timeout: "Zeit", abandoned: "Verlassen", agreed: "Remis vereinbart",
    repetition: "Stellungswiederholung", stalemate: "Patt", insufficient: "Zu wenig Material", "50move": "50-Züge-Regel",
    timevsinsufficient: "Zeit vs. Material", win: "Sieg", aborted: "Abgebrochen",
  };
  const DRAWS = ["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"];
  const DEFAULTS = { depth: 14, preset: "balanced", model: "lite", quick: true, quickDepth: 8, decisive: 900, username: "", historyMonths: 12 };

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const f1 = (v) => (v == null ? "–" : v.toFixed(1));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  let SET = { ...DEFAULTS }, GAMES = {}, HIST = {}, PROFILE = null, SYNC = { months: {} }, ACCOUNT = null, CACHE_N = 0;
  let filt = { period: "90", mode: "all" }, syncing = false, batch = null;

  const titles = {
    overview: ["Übersicht", "Dein Konto auf einen Blick"],
    performance: ["Leistung", "Deine Patzer, Brillanten und Spielphasen"],
    games: ["Partien", "Alle Partien deines Kontos"],
    settings: ["Einstellungen", "Konto, Engine, Tiefe und Leistung"],
    help: ["Erklärungen", "Wie Kibitz funktioniert"],
  };

  // ---------- Daten ----------
  async function load() {
    const r = await chrome.storage.local.get(["settings", "games", "hist", "profile", "sync", "account", "fgr-poscache"]);
    SET = { ...DEFAULTS, ...(r.settings || {}) };
    GAMES = r.games || {}; HIST = r.hist || {}; PROFILE = r.profile || null; SYNC = r.sync || { months: {} }; ACCOUNT = r.account || null;
    CACHE_N = Object.keys(r["fgr-poscache"] || {}).length;
    const legacy = SYNC.user || (ACCOUNT && ACCOUNT.username) || SET.username || "";
    Object.values(HIST).forEach((h) => { if (!h.u && legacy) h.u = legacy; });
    if (SYNC.months) Object.keys(SYNC.months).forEach((k) => { if (!k.includes(":") && legacy) { SYNC.months[lc(legacy) + ":" + k] = SYNC.months[k]; delete SYNC.months[k]; } });
  }
  const saveSet = () => chrome.storage.local.set({ settings: SET });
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
    syncing = true; setSync("Lade Profil …");
    try {
      const [player, stats] = await Promise.all([api(`/player/${u}`), api(`/player/${u}/stats`)]);
      if (!player) throw new Error(`Konto „${u}“ nicht gefunden`);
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
        setSync(`Lade Partien ${key.split(":")[1]} (${i}/${urls.length}) …`);
        const data = await (await fetch(url)).json();
        (data.games || []).forEach((g) => { if (g.white && g.black) { const c = compact(g, u); if (c) HIST[c.id] = c; } });
        months[key] = Date.now();
        if (i % 4 === 0) await chrome.storage.local.set({ hist: HIST, sync: { months } });
      }
      SYNC = { months, last: Date.now(), user: u };
      await chrome.storage.local.set({ hist: HIST, sync: SYNC, profile: PROFILE });
      setSync("Aktualisiert " + new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
    } catch (e) {
      setSync("Fehler: " + e.message);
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
    m.innerHTML = `<div class="acc-cur">${p.avatar || (ACCOUNT && lc(ACCOUNT.username) === lc(u) && ACCOUNT.avatar) ? `<img src="${esc(p.avatar || ACCOUNT.avatar)}" alt="">` : `<span class="av">${esc((u || "?")[0].toUpperCase())}</span>`}<div><b>${esc(u || "Nicht verbunden")}</b><small>${u ? (ACCOUNT && lc(ACCOUNT.username) === lc(u) ? "Auf chess.com angemeldet" : "Manuell hinzugefügt") : ""}</small></div></div>
      ${u ? `<a class="mi" target="_blank" rel="noopener" href="https://www.chess.com/member/${esc(u)}">Profil auf chess.com</a><a class="mi" target="_blank" rel="noopener" href="https://www.chess.com/settings">Profil-Einstellungen auf chess.com</a>` : ""}
      <a class="mi" href="#settings">Kibitz-Einstellungen</a>
      <div class="mh">Konto wechseln</div>
      ${others.map((n) => `<div class="mi row"><button data-switch="${esc(n)}">${esc(n)}</button>${(SET.accounts || []).some((a) => lc(a) === lc(n)) ? `<button class="x" data-remove="${esc(n)}" aria-label="Entfernen">×</button>` : ""}</div>`).join("") || `<div class="mi muted">Keine weiteren Konten</div>`}
      <form class="add" id="accAdd"><input type="text" id="accNew" placeholder="chess.com-Name hinzufügen" autocomplete="off"><button class="btn sm primary">Hinzufügen</button></form>`;
    m.querySelectorAll("[data-switch]").forEach((b) => (b.onclick = () => { closeMenu(); switchAccount(b.dataset.switch); }));
    m.querySelectorAll("[data-remove]").forEach((b) => (b.onclick = async () => { SET.accounts = (SET.accounts || []).filter((a) => lc(a) !== lc(b.dataset.remove)); await saveSet(); renderAccountMenu(); }));
    m.querySelectorAll("a.mi").forEach((a) => (a.onclick = closeMenu));
    $("#accAdd").onsubmit = (e) => { e.preventDefault(); const v = $("#accNew").value.trim(); if (v) { closeMenu(); switchAccount(v); } };
  }
  const closeMenu = () => { const m = $("#accMenu"); if (m) m.hidden = true; $("#accChip").setAttribute("aria-expanded", "false"); };
  function updateChip() {
    const u = user();
    $("#accText").textContent = u ? u : "Nicht verbunden";
    const av = (PROFILE && lc(PROFILE.username) === lc(u) && PROFILE.player && PROFILE.player.avatar) || (ACCOUNT && lc(ACCOUNT.username) === lc(u) && ACCOUNT.avatar) || "";
    $("#accAv").innerHTML = av ? `<img src="${esc(av)}" alt="" onerror="this.remove()">` : esc((u || "?")[0].toUpperCase());
    renderAccountMenu();
    $("#accChip").title = u ? (ACCOUNT && ACCOUNT.username === u ? "Automatisch von chess.com erkannt" : "Manuell eingetragen") : "Melde dich auf chess.com an oder trage deinen Namen in den Einstellungen ein";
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
    if (values.length < 2) return `<p class="muted">Zu wenige Daten für einen Verlauf.</p>`;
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
      s += `<rect x="${w * (cell + gap) + 24}" y="${d * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="${n ? `rgba(108,123,255,${a})` : "#1d222c"}"><title>${day.toLocaleDateString("de-DE")}: ${n} Partie${n === 1 ? "" : "n"}</title></rect>`;
    }
    const lbl = ["Mo", "Mi", "Fr"].map((t, i) => `<text x="0" y="${i * 2 * (cell + gap) + 11}">${t}</text>`).join("");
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
      return `<div class="card empty"><div class="big">⟳</div><h2>Lade Daten von ${esc(u)} …</h2><p>Die Statistiken werden von chess.com geholt. Das dauert beim ersten Mal einen Moment.</p></div>`;
    }
    const W = { profile: { html: profileCard(), full: 1 }, rating: { html: ratingCards(), full: 1 }, ...statsBlock(), ...analysisBlock() };
    const order = widgetOrder();
    const body = order.filter((w) => w.on && W[w.id] && W[w.id].html).map((w) => `<section class="w${W[w.id].full ? " full" : ""}">${W[w.id].html}</section>`).join("");
    return `${filterBar()}${customizer(order)}<div class="wgrid">${body || `<div class="card empty full"><p>Alle Bereiche sind ausgeblendet. Über „Anpassen“ kannst du sie wieder einschalten.</p></div>`}</div>`;
  }
  function noAccount() {
    return `<div class="card empty"><div class="big">♟️</div><h2>Konto verbinden</h2>
      <p>Öffne chess.com und melde dich an – Kibitz erkennt deinen Benutzernamen automatisch. Alternativ trägst du ihn hier ein:</p>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:12px"><input type="text" id="manualUser" placeholder="chess.com-Benutzername"><button class="btn primary" id="manualBtn">Verbinden</button></div></div>`;
  }
  function profileCard() {
    if (!PROFILE) return "";
    const p = PROFILE.player || {};
    const joined = p.joined ? new Date(p.joined * 1000).toLocaleDateString("de-DE", { month: "long", year: "numeric" }) : "";
    return `<div class="card profile"><img src="${esc(p.avatar || (ACCOUNT && ACCOUNT.avatar) || "")}" alt="">
      <div><h2 style="margin:0;font-size:20px">${p.title ? `<span class="title-badge">${esc(p.title)}</span> ` : ""}${esc(PROFILE.username)}</h2>
      <div class="muted">${p.name ? esc(p.name) + " · " : ""}${joined ? "Mitglied seit " + joined : ""}${p.followers != null ? " · " + p.followers + " Follower" : ""}</div></div>
      <a class="btn sm" style="margin-left:auto" target="_blank" rel="noopener" href="https://www.chess.com/member/${esc(PROFILE.username)}">Profil ↗</a></div>`;
  }
  function filterBar() {
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    return `<div class="filters"><span class="muted">Zeitraum</span>${sel("fPeriod", [["30", "30 Tage"], ["90", "90 Tage"], ["365", "12 Monate"], ["all", "Gesamt"]], filt.period)}
      <span class="muted">Modus</span>${sel("fMode", [["all", "Alle"], ...Object.entries(MODES)], filt.mode)}
      <span class="muted" style="margin-left:auto">${Object.keys(HIST).length} Partien im Verlauf</span><button class="btn sm" id="custBtn">Anpassen</button></div>`;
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
        <div class="sub ${delta > 0 ? "up" : delta < 0 ? "down" : ""}">${delta == null ? "&nbsp;" : (delta > 0 ? "▲ +" : delta < 0 ? "▼ " : "") + delta + " im Zeitraum"}</div>
        <div class="sub">Bestwert ${s.best ? s.best.rating : "–"} · ${tot} Partien</div>
        <div class="stack" style="margin-top:8px;height:8px"><div style="width:${pct(rec.win, tot)}%;background:#5fd39a"></div><div style="width:${pct(rec.draw, tot)}%;background:#8d96a8"></div><div style="width:${pct(rec.loss, tot)}%;background:#ff6b6b"></div></div></div>`;
    }).join("");
    const t = st.tactics && st.tactics.highest, pr = st.puzzle_rush && st.puzzle_rush.best;
    const extra = (t || pr) ? `<div class="card rate"><div class="lbl">Aufgaben</div><div class="val">${t ? t.rating : "–"}</div><div class="sub">Taktik-Bestwert</div><div class="sub">${pr ? "Puzzle Rush Bestwert: " + pr.score : "&nbsp;"}</div></div>` : "";
    return cards || extra ? `<div class="grid kpis">${cards}${extra}</div>` : "";
  }
  function statsBlock() {
    const list = filtered();
    if (!list.length) return { kpis: { full: 1, html: `<div class="card empty"><p>Keine Partien in diesem Zeitraum${filt.mode === "all" ? "" : " / Modus"}.</p></div>` } };
    const W = list.filter((g) => g.res === "w").length, D = list.filter((g) => g.res === "d").length, L = list.filter((g) => g.res === "l").length;
    const asW = list.filter((g) => g.c === "w"), asB = list.filter((g) => g.c === "b");
    const accs = list.map(accOf).filter((v) => v != null);
    const modeCounts = {}; list.forEach((g) => (modeCounts[g.tc] = (modeCounts[g.tc] || 0) + 1));
    const main = filt.mode !== "all" ? filt.mode : Object.entries(modeCounts).sort((a, b) => b[1] - a[1])[0][0];
    const series = hist().filter((g) => g.tc === main && g.r === "chess" && g.t >= Date.now() / 1000 - (filt.period === "all" ? 1e9 : +filt.period) * 86400).reverse().map((g) => g.me);
    // Wochentage
    const wd = Array.from({ length: 7 }, () => ({ n: 0, w: 0 }));
    list.forEach((g) => { const d = (new Date(g.t * 1000).getDay() + 6) % 7; wd[d].n++; if (g.res === "w") wd[d].w++; });
    const wdItems = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((l, i) => ({ l, v: wd[i].n ? pct(wd[i].w, wd[i].n) : null, title: wd[i].n + " Partien" }));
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
      <div class="card kpi"><div class="lbl">Partien</div><div class="val">${list.length}</div><div class="sub">${W} Siege · ${D} Remis · ${L} Niederlagen</div></div>
      <div class="card kpi"><div class="lbl">Siegquote</div><div class="val">${pct(W, list.length)}%</div><div class="sub">Weiß ${pct(asW.filter((g) => g.res === "w").length, asW.length)}% · Schwarz ${pct(asB.filter((g) => g.res === "w").length, asB.length)}%</div></div>
      <div class="card kpi"><div class="lbl">Ø Genauigkeit</div><div class="val">${f1(avg(accs))}</div><div class="sub">aus ${accs.length} Partien mit Auswertung</div></div>
      <div class="card kpi"><div class="lbl">Ø Partielänge</div><div class="val">${longGames ? Math.round(longGames) : "–"}</div><div class="sub">Züge pro Partie</div></div></div>` },
      trend: { html: `<div class="card"><h2>Wertung · ${MODES[main] || main}</h2>${lineChart(series, { step: 25, color: "#8f9bff", fmt: (v) => Math.round(v) })}</div>` },
      results: { html: `<div class="card"><h2>Ergebnisse</h2><div class="donutwrap">${donut([{ v: W, c: "#5fd39a" }, { v: D, c: "#8d96a8" }, { v: L, c: "#ff6b6b" }])}
        <div class="legend" style="flex-direction:column;margin:0"><span><i style="background:#5fd39a"></i>Siege ${W}</span><span><i style="background:#8d96a8"></i>Remis ${D}</span><span><i style="background:#ff6b6b"></i>Niederlagen ${L}</span></div></div></div>` },
      heat: { html: `<div class="card"><h2>Aktivität der letzten 26 Wochen</h2>${heatmap(hist().filter((g) => g.r === "chess"))}</div>` },
      weekday: { html: `<div class="card"><h2>Siegquote nach Wochentag</h2>${bars(wdItems, { color: "#8f9bff" })}</div>` },
      openings: { html: `<div class="card"><h2>Häufigste Eröffnungen</h2><table><thead><tr><th>Eröffnung</th><th class="n">Partien</th><th></th><th class="n">Siege</th></tr></thead><tbody>${opRows}</tbody></table></div>` },
      endings: { html: `<div class="card"><h2>Wie Partien enden</h2><div class="two"><div><h3 class="up">Siege durch</h3><ul class="plain">${termList(wins, W)}</ul></div><div><h3 class="down">Niederlagen durch</h3><ul class="plain">${termList(losses, L)}</ul></div></div></div>` },
    };
  }

  // ---------- Anpassbare Übersicht ----------
  const WIDGETS = [
    ["profile", "Profil", 1], ["rating", "Wertungen", 1], ["kpis", "Kennzahlen", 1], ["trend", "Wertungsverlauf"], ["results", "Ergebnisse"],
    ["heat", "Aktivität"], ["weekday", "Wochentage"], ["openings", "Eröffnungen"], ["endings", "Spielende"], ["quality", "Zugqualität"], ["batch", "Partien analysieren"],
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
    const name = Object.fromEntries(WIDGETS.map((w) => [w[0], w[1]]));
    const list = customizing ? `<div class="card custom"><div class="custom-head"><h2>Übersicht anpassen</h2><button class="btn sm" id="custDone">Fertig</button></div>
      <p>Bereiche ein- oder ausschalten und mit den Pfeilen verschieben.</p>
      <ul class="custom-list">${order.map((w, i) => `<li><label class="chk"><input type="checkbox" data-wtoggle="${w.id}" ${w.on ? "checked" : ""}><span>${name[w.id]}</span></label>
        <span class="mv"><button class="icon" data-wmove="${i}:-1" ${i === 0 ? "disabled" : ""} aria-label="Nach oben">↑</button><button class="icon" data-wmove="${i}:1" ${i === order.length - 1 ? "disabled" : ""} aria-label="Nach unten">↓</button></span></li>`).join("")}</ul>
      <button class="btn sm danger" id="custReset">Zurücksetzen</button></div>` : "";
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
    const todo = hist().filter((h) => h.r === "chess" && !GAMES[h.id]);
    const running = batch && batch.running;
    return {
      batch: { html: `<div class="card"><h2>Partien automatisch analysieren</h2>
        <p>Für Zugqualität und Fehlerstatistiken müssen Partien analysiert werden. Wähle, wie viele der letzten Partien Kibitz im Hintergrund prüfen soll (${todo.length} noch nicht analysiert). Ältere Partien behalten ihr Ergebnis und die wichtigsten Kennzahlen.</p>
        ${running ? `<div class="prog"><div style="width:${(batch.progress * 100).toFixed(1)}%"></div></div><p class="muted" style="margin-top:8px">${esc(batch.text)}</p><button class="btn danger" id="batchCancel">Abbrechen</button>`
          : `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><select id="batchN"><option>3</option><option selected>5</option><option>10</option><option>20</option></select><button class="btn primary" id="batchGo" ${todo.length ? "" : "disabled"}>Letzte Partien analysieren</button></div>${batch && batch.done ? `<p class="up" style="margin-top:10px">${esc(batch.text)}</p>` : ""}`}</div>` },
      quality: { html: `<div class="card"><h2>Zugqualität${mine.length ? ` · ${mine.length} Partien` : ""} ${mine.length ? `<a href="#performance" class="more">Patzer ansehen</a>` : ""}</h2>${mine.length ? `<div class="stack">${ORDER.filter((k) => tot[k]).map((k) => `<div style="width:${(tot[k] / moves) * 100}%;background:${CLS[k].col}" title="${CLS[k].name}: ${tot[k]}"></div>`).join("")}</div>
        <div class="legend">${ORDER.filter((k) => tot[k]).map((k) => `<span><i style="background:${CLS[k].col}"></i>${CLS[k].name} ${tot[k]} (${pct(tot[k], moves)}%)</span>`).join("")}</div>
        <p style="margin-top:12px">Ø lokale Genauigkeit: <b style="color:var(--text)">${f1(avg(accs))}</b></p>` : `<p class="muted">Noch keine Partie analysiert.</p>`}</div>` },
    };
  }
  async function monthArchive(u, t, cache) {
    const d = new Date(t * 1000);
    const key = `${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    if (!cache[key]) cache[key] = ((await api(`/player/${u}/games/${key}`)) || {}).games || [];
    return cache[key];
  }
  async function runBatch(ids) {
    const u = user();
    batch = { running: true, progress: 0, text: "Starte Engine …", cancel: false };
    refreshAnalysis();
    const cfg = { workers: PRESETS[SET.preset].workers, model: SET.model, quick: SET.quick, quickDepth: SET.quickDepth, decisive: SET.decisive };
    const engine = await FGRCore.openEngine(cfg);
    const store = await chrome.storage.local.get("fgr-poscache");
    const cache = store["fgr-poscache"] || {};
    const monthCache = {};
    let ok = 0;
    try {
      for (let i = 0; i < ids.length; i++) {
        if (batch.cancel) break;
        const h = HIST[ids[i]];
        batch.text = `Partie ${i + 1} von ${ids.length}: gegen ${h.opp} …`;
        refreshAnalysis();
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
          await chrome.storage.local.set({ games: GAMES });
          ok++;
        } catch (e) { if (batch.cancel) break; }
      }
    } finally {
      engine.close();
      const keys = Object.keys(cache);
      if (keys.length > 4000) keys.slice(0, keys.length - 4000).forEach((k) => delete cache[k]);
      await chrome.storage.local.set({ "fgr-poscache": cache });
    }
    batch = { running: false, done: true, text: batch.cancel ? `Abgebrochen – ${ok} Partien gespeichert.` : `Fertig: ${ok} Partien analysiert.` };
    refreshAnalysis();
  }
  function updateBatchBar() { const b = $(".prog > div"); if (b && batch) b.style.width = (batch.progress * 100).toFixed(1) + "%"; }
  function refreshAnalysis() { if (location.hash.slice(1) === "overview" || !location.hash) route(); }

  // ---------- Leistung (Schlüsselmomente) ----------
  const PIECE = (c, t) => `https://images.chesscomfiles.com/chess-themes/pieces/neo/150/${c}${t}.png`;
  let perfTab = "bad", perfSort = "recent", revealed = new Set();
  function boardSvg(fen, flipped, hl, arrow) {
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
    return `<svg viewBox="0 0 320 320" width="100%">${s}</svg>`;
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
    if (!n) return `<div class="card empty"><div class="big">◎</div><h2>Noch keine analysierten Partien</h2><p>Hier erscheinen deine Patzer, Fehler und brillanten Züge mit Brettansicht – sobald Partien analysiert sind.</p>
      <a class="btn primary" href="#overview" style="margin-top:8px">Zur Übersicht & Analyse starten</a></div>`;
    const stale = Object.values(GAMES).filter((g) => g.cnt && !g.moments && HIST[g.id]).map((g) => g.id);
    const cnt = (...k) => moments.filter((m) => k.includes(m.cls)).length;
    const bad = cnt("blunder", "mistake", "miss"), good = cnt("brilliant", "great");
    const phaseItems = [["Eröffnung", phases.o], ["Mittelspiel", phases.m], ["Endspiel", phases.e]].map(([l, v]) => ({ l, v: v == null ? null : Math.round(v), c: v == null ? "#444" : v >= 75 ? "#81b64c" : v >= 55 ? "#f7c631" : "#fa412d" }));
    const weakest = phaseItems.filter((p) => p.v != null).sort((a, b) => a.v - b.v)[0];
    const tabs = [["bad", "Patzer & Fehler", bad], ["good", "Brillant & Großartig", good], ["all", "Alle", moments.length]];
    const staleBox = stale.length ? `<div class="card custom" style="margin-bottom:16px"><div class="custom-head"><div><h2 style="margin:0">${stale.length} Partie${stale.length === 1 ? "" : "n"} ohne Schlüsselmomente</h2><p style="margin:4px 0 0">Diese Analysen sind älter als die Momente-Ansicht. Brillante Züge und Patzer daraus erscheinen erst nach einer neuen Analyse.</p></div><button class="btn primary" id="reStale">Jetzt neu analysieren</button></div></div>` : "";
    return `${staleBox}<div class="grid kpis">
      <div class="card kpi"><div class="lbl">Analysierte Partien</div><div class="val">${n}</div><div class="sub">Basis dieser Auswertung</div></div>
      <div class="card kpi"><div class="lbl">Patzer & Fehler</div><div class="val down">${bad}</div><div class="sub">${f1(bad / n)} pro Partie</div></div>
      <div class="card kpi"><div class="lbl">Brillant & Großartig</div><div class="val up">${good}</div><div class="sub">${f1(good / n)} pro Partie</div></div>
      <div class="card kpi"><div class="lbl">Schwächste Phase</div><div class="val" style="font-size:24px">${weakest ? weakest.l : "–"}</div><div class="sub">${weakest ? "Ø Genauigkeit " + weakest.v : "zu wenige Daten"}</div></div>
    </div>
    <div class="card" style="margin-bottom:16px"><h2>Genauigkeit nach Spielphase</h2>${bars(phaseItems, { suffix: "" })}
      <p class="muted" style="margin:10px 0 0">Eröffnung = erste 10 Züge, Endspiel = wenig Material auf dem Brett. Grün ab 75, gelb ab 55.</p></div>
    <div class="filters"><div class="seg">${tabs.map(([k, l, c]) => `<button class="${perfTab === k ? "on" : ""}" data-tab="${k}">${l} <span>${c}</span></button>`).join("")}</div>
      <span class="muted" style="margin-left:auto">Sortierung</span><select id="perfSort"><option value="recent">Neueste</option><option value="loss">Größter Verlust</option></select></div>
    <div id="momentGrid" class="moment-grid"></div>`;
  }
  function renderMoments() {
    const { moments } = myMoments();
    let L = moments.filter((m) => perfTab === "all" || (perfTab === "bad" ? ["blunder", "mistake", "miss"].includes(m.cls) : ["brilliant", "great"].includes(m.cls)));
    L.sort((a, b) => (perfSort === "loss" ? b.loss - a.loss : b.ts - a.ts || a.p - b.p));
    const el = $("#momentGrid");
    if (!L.length) { el.innerHTML = `<div class="card empty" style="grid-column:1/-1"><p>Keine Einträge in dieser Kategorie.</p></div>`; return; }
    el.innerHTML = L.slice(0, 60).map((m) => {
      const key = m.g.id + ":" + m.p, bad = ["blunder", "mistake", "miss"].includes(m.cls), open = !bad || revealed.has(key);
      const info = CLS[m.cls], from = m.uci.slice(0, 2), to = m.uci.slice(2, 4);
      return `<div class="card moment"><div class="mhead"><span class="badge" style="background:${info.col}">${info.sym}</span><b>${info.name}</b><span class="muted" style="margin-left:auto">Zug ${Math.ceil(m.p / 2)}</span></div>
        ${boardSvg(m.fen, m.color === "b", bad && !open ? [] : [from, to], open && bad ? m.best : null)}
        <div class="mtext">${bad ? (open ? `Du: <b>${esc(m.san)}</b> <span class="muted">(−${m.loss}% Gewinnchance)</span><br>Besser: <b class="up">${esc(m.bestSan || "–")}</b>` : `<span class="muted">Finde den besseren Zug zu</span> <b>${esc(m.san)}</b>`) : `<b>${esc(m.san)}</b> <span class="muted">war ${info.name.toLowerCase()}</span>`}</div>
        <div class="mfoot"><span class="muted">gegen ${esc(m.opp || "?")} · ${new Date(m.ts * 1000).toLocaleDateString("de-DE")}</span>
          <span class="actions">${bad && !open ? `<button class="btn sm" data-reveal="${key}">Lösung</button>` : ""}<a class="btn sm" target="_blank" rel="noopener" href="https://www.chess.com/game/${m.g.kind || "live"}/${m.g.id}?fgr=auto&move=${m.p}">Öffnen</a></span></div></div>`;
    }).join("");
    el.querySelectorAll("[data-reveal]").forEach((b) => (b.onclick = () => { revealed.add(b.dataset.reveal); renderMoments(); }));
  }
  function bindPerformance() {
    document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { perfTab = b.dataset.tab; render("performance"); }));
    const s = $("#perfSort"); if (s) { s.value = perfSort; s.onchange = () => { perfSort = s.value; renderMoments(); }; }
    if ($("#momentGrid")) renderMoments();
    const rs = $("#reStale"); if (rs) rs.onclick = async () => {
      const ids = Object.values(GAMES).filter((g) => g.cnt && !g.moments && HIST[g.id]).map((g) => g.id);
      rs.disabled = true; rs.textContent = "Analysiere …"; toast("Analyse läuft – das dauert einen Moment");
      await runBatch(ids); route();
    };
  }

  // ---------- Partien ----------
  let sortKey = "t", query = "", shown = 100;
  function viewGames() {
    return `<div class="card"><div class="table-tools">
      <input type="text" id="q" placeholder="Suche nach Gegner, Eröffnung …" value="${esc(query)}">
      <select id="sort"><option value="t">Neueste zuerst</option><option value="acc">Beste Genauigkeit</option><option value="accAsc">Schlechteste Genauigkeit</option><option value="opp">Stärkste Gegner</option></select>
      <span style="flex:1"></span><button class="btn" id="exportBtn">Exportieren (JSON)</button></div><div id="gamesTable"></div></div>`;
  }
  function renderGamesTable() {
    let L = hist().filter((g) => g.r === "chess" || true);
    const q = query.trim().toLowerCase();
    if (q) L = L.filter((g) => [g.opp, g.op, g.tc].join(" ").toLowerCase().includes(q));
    if (sortKey === "acc") L.sort((a, b) => (accOf(b) ?? -1) - (accOf(a) ?? -1));
    else if (sortKey === "accAsc") L.sort((a, b) => (accOf(a) ?? 101) - (accOf(b) ?? 101));
    else if (sortKey === "opp") L.sort((a, b) => (b.oR || 0) - (a.oR || 0));
    if (!L.length) { $("#gamesTable").innerHTML = `<p class="muted" style="padding:24px;text-align:center">${Object.keys(HIST).length ? "Keine Treffer." : "Noch keine Partien geladen – klicke oben auf „Aktualisieren“."}</p>`; return; }
    const rows = L.slice(0, shown).map((g) => {
      const a = GAMES[g.id], an = a && a.cnt && a.cnt[g.c] || {};
      const cc = g.acc && g.acc[0] != null;
      return `<tr><td><b>${esc(g.opp)}</b> <span class="muted">(${g.oR || "?"})</span><div class="muted">${new Date(g.t * 1000).toLocaleDateString("de-DE")} · ${MODES[g.tc] || g.tc}${g.r !== "chess" ? " · " + esc(g.r) : ""} · ${g.c === "w" ? "Weiß" : "Schwarz"}</div></td>
      <td><span class="pill ${g.res}">${{ w: "Sieg", l: "Niederlage", d: "Remis" }[g.res]}</span><div class="muted">${HOW[g.how] || esc(g.how)}</div></td>
      <td>${g.me || "–"}</td>
      <td><span class="acc-n">${f1(accOf(g))}</span>${cc ? ` <span class="muted">/ ${f1(g.acc[1])}</span>` : ""}<div class="muted">${cc ? "chess.com" : a ? "lokal" : ""}</div></td>
      <td>${a ? `<span style="color:#fa412d">${an.blunder || 0}</span> · <span style="color:#ffa459">${an.mistake || 0}</span> · <span style="color:#ff7769">${an.miss || 0}</span>` : `<span class="muted">–</span>`}</td>
      <td>${a ? spark(a.graph) : ""}</td>
      <td class="actions"><a class="btn sm" target="_blank" rel="noopener" href="https://www.chess.com/game/${g.k}/${g.id}?fgr=auto">${a ? "Ansehen" : "Analysieren"}</a></td></tr>`;
    }).join("");
    $("#gamesTable").innerHTML = `<table><thead><tr><th>Gegner</th><th>Ergebnis</th><th>Wertung</th><th>Genauigkeit</th><th title="Patzer · Fehler · Verpasst">Fehler</th><th>Verlauf</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      ${L.length > shown ? `<div style="text-align:center;margin-top:14px"><button class="btn" id="more">Mehr anzeigen (${L.length - shown})</button></div>` : ""}`;
    const m = $("#more"); if (m) m.onclick = () => { shown += 100; renderGamesTable(); };
  }
  function bindGames() {
    $("#q").oninput = (e) => { query = e.target.value; shown = 100; renderGamesTable(); };
    $("#sort").value = sortKey; $("#sort").onchange = (e) => { sortKey = e.target.value; renderGamesTable(); };
    $("#exportBtn").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ verlauf: hist(), analysen: Object.values(GAMES) }, null, 2)], { type: "application/json" }));
      a.download = "chess-lens-export.json"; a.click();
    };
    renderGamesTable();
  }

  // ---------- Einstellungen ----------
  function depthInfo(d) {
    if (d <= 10) return "Sehr schnell. Gut für einen groben Überblick, übersieht aber taktische Feinheiten.";
    if (d <= 14) return "Schnell mit solider Genauigkeit – empfohlen für die meisten Partien.";
    if (d <= 18) return "Genauer, dauert merklich länger. Gut für wichtige Partien.";
    return "Sehr gründlich, aber deutlich langsamer und mit mehr Hitze. Der Gewinn an Genauigkeit wird ab Tiefe ~20 klein.";
  }
  function viewSettings() {
    const detected = ACCOUNT && ACCOUNT.username;
    return `<div class="set-grid">
    <div class="card"><h2>Konto</h2>
      <div class="field"><label class="t">Verbundenes Konto</label>
        <div class="chip" style="font-size:14px"><span class="dot-live" style="background:${user() ? "#81b64c" : "#fa412d"}"></span> ${user() ? esc(user()) : "Nicht verbunden"}</div>
        <div class="hint">${detected ? `Automatisch von chess.com erkannt: <b>${esc(detected)}</b>.` : "Melde dich auf chess.com an, dann wird dein Name automatisch erkannt."}</div></div>
      <div class="field"><label class="t" for="username">Anderen Namen verwenden (optional)</label>
        <input type="text" id="username" placeholder="z. B. ${esc(detected || "dein-name")}" value="${esc(SET.username)}"><div class="hint">Leer lassen, um das erkannte Konto zu nutzen. Es werden nur öffentliche Daten geladen.</div></div>
      <div class="field"><label class="t" for="months">Verlauf laden für</label>
        <select id="months">${[[3, "3 Monate"], [6, "6 Monate"], [12, "12 Monate"], [24, "24 Monate"], [0, "Alle Monate"]].map(([v, l]) => `<option value="${v}" ${SET.historyMonths === v ? "selected" : ""}>${l}</option>`).join("")}</select>
        <div class="hint">Gespeichert werden nur Kennzahlen je Partie (Ergebnis, Wertung, Gegner, Eröffnung …), keine Zugfolgen.${SYNC.last ? ` Zuletzt: ${new Date(SYNC.last).toLocaleString("de-DE")}.` : ""}</div></div>
      <div class="row-btns"><button class="btn primary" id="syncNow">⟳ Jetzt synchronisieren</button><button class="btn" id="syncFull">Alles neu laden</button></div>
    </div>
    <div class="card"><h2>Engine</h2>
      <div class="field"><label class="t" for="model">Modell</label>
        <select id="model"><option value="lite" selected>Stockfish 19 Lite (NNUE, ~2 MB) – empfohlen</option><option disabled>Stockfish 19 Full (~99 MB) – nicht enthalten</option></select>
        <div class="hint">Lite ist klein, startet sofort und ist auf Browser-Hardware sehr stark. Das Full-Modell wäre minimal genauer, ist aber ~99 MB groß und langsamer.</div></div>
      <div class="field"><label class="t">Analysetiefe</label>
        <div class="range-row"><input type="range" id="depth" min="8" max="24" step="1" value="${SET.depth}"><div class="range-val" id="depthVal">${SET.depth}</div></div>
        <div class="hint" id="depthInfo">${depthInfo(SET.depth)}</div></div>
    </div>
    <div class="card" style="grid-column:1/-1"><h2>Leistung</h2>
      <div class="modes" id="modes">${Object.entries(PRESETS).map(([k, m]) => `<div class="mode ${SET.preset === k ? "sel" : ""}" data-k="${k}"><div>${m.icon} <b>${m.name}</b></div><div class="w">${m.workers}×</div><small>${m.desc}</small></div>`).join("")}</div>
      <div class="hint">Dein Rechner meldet <b>${CORES}</b> logische Kerne. „×“ ist die Zahl paralleler Engines, die jeweils andere Stellungen analysieren.</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
      <div class="field switch"><div><b>Schneller Vorab-Durchgang</b><div class="hint">Jede Stellung wird erst flach geprüft. Ist sie schon klar entschieden, wird nicht tiefer gerechnet – spart viel Zeit.</div></div><input type="checkbox" id="quick" ${SET.quick ? "checked" : ""}></div>
      <div class="field" style="max-width:520px"><label class="t">Als „entschieden“ gilt ab</label>
        <div class="range-row"><input type="range" id="decisive" min="300" max="1500" step="50" value="${SET.decisive}"><div class="range-val" id="decVal" style="font-size:16px">±${(SET.decisive / 100).toFixed(1)}</div></div>
        <div class="hint">Bauerneinheiten Vorsprung. Niedriger = schneller, aber ungenauer bei knappen Gewinnstellungen.</div></div>
    </div>
    <div class="card" style="grid-column:1/-1"><h2>Daten</h2>
      <p>Gespeichert: <b>${Object.keys(HIST).length}</b> Partien im Verlauf · <b>${Object.keys(GAMES).length}</b> Tiefenanalysen · <b>${CACHE_N}</b> zwischengespeicherte Stellungen. Alles liegt lokal in deinem Browser.</p>
      <div class="row-btns"><button class="btn" id="clrCache">Stellungs-Cache leeren</button><button class="btn danger" id="clrGames">Tiefenanalysen löschen</button><button class="btn danger" id="clrHist">Verlauf löschen</button><button class="btn" id="reset">Einstellungen zurücksetzen</button></div></div>
    </div>`;
  }
  function bindSettings() {
    const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
    on("#depth", "input", (e) => { SET.depth = +e.target.value; $("#depthVal").textContent = SET.depth; $("#depthInfo").textContent = depthInfo(SET.depth); });
    on("#depth", "change", () => { saveSet(); toast("Tiefe gespeichert"); });
    on("#model", "change", (e) => { SET.model = e.target.value; saveSet(); toast("Modell gespeichert"); });
    on("#username", "change", async (e) => {
      SET.username = e.target.value.trim(); await saveSet(); updateChip(); toast("Konto gespeichert"); sync(true);
    });
    on("#months", "change", (e) => { SET.historyMonths = +e.target.value; saveSet(); toast("Gespeichert – wirkt beim nächsten Abgleich"); });
    on("#syncNow", "click", () => sync(false));
    on("#syncFull", "click", () => { SYNC = { months: {} }; sync(true); });
    on("#quick", "change", (e) => { SET.quick = e.target.checked; saveSet(); toast("Gespeichert"); });
    on("#decisive", "input", (e) => { SET.decisive = +e.target.value; $("#decVal").textContent = "±" + (SET.decisive / 100).toFixed(1); });
    on("#decisive", "change", () => { saveSet(); toast("Gespeichert"); });
    document.querySelectorAll(".mode").forEach((m) => (m.onclick = () => {
      SET.preset = m.dataset.k; saveSet();
      document.querySelectorAll(".mode").forEach((x) => x.classList.toggle("sel", x === m)); toast("Leistung: " + PRESETS[SET.preset].name);
    }));
    on("#clrCache", "click", async () => { await chrome.storage.local.remove("fgr-poscache"); CACHE_N = 0; render("settings"); toast("Cache geleert"); });
    on("#clrGames", "click", async () => { if (confirm("Alle Tiefenanalysen löschen?")) { GAMES = {}; await chrome.storage.local.set({ games: {} }); render("settings"); toast("Gelöscht"); } });
    on("#clrHist", "click", async () => { if (confirm("Den geladenen Verlauf löschen? Er kann jederzeit neu geladen werden.")) { HIST = {}; SYNC = { months: {} }; PROFILE = null; await chrome.storage.local.remove(["hist", "sync", "profile"]); render("settings"); toast("Gelöscht"); } });
    on("#reset", "click", async () => { SET = { ...DEFAULTS }; await saveSet(); render("settings"); toast("Zurückgesetzt"); });
  }

  // ---------- Erklärungen ----------
  const RULES = {
    brilliant: "Starkes Figurenopfer, das trotzdem (fast) der beste Zug ist und die Stellung nicht verschlechtert.",
    great: "Bester Zug, der klar besser ist als jede Alternative – oft der einzige gute Zug.",
    best: "Entspricht dem ersten Vorschlag der Engine.", excellent: "Fast so gut wie der beste Zug (Verlust ≤ 2 % Gewinnchance).",
    good: "Solide, kleiner Verlust (≤ 5 %).", book: "Typischer Eröffnungszug in ausgeglichener Stellung (Heuristik, keine echte Eröffnungsdatenbank).",
    inaccuracy: "Verliert 5–10 % Gewinnchance.", mistake: "Verliert 10–20 % Gewinnchance.",
    miss: "Fehler direkt nach einem Fehler des Gegners – die Chance wurde nicht genutzt.", blunder: "Verliert mehr als 20 % Gewinnchance.",
  };
  function viewHelp() {
    return `<div class="help-grid">
    <div class="card full"><h2>So funktioniert’s</h2>
      <p>Kibitz ersetzt den Analyse-Button auf chess.com. Beim Klick lädt die Erweiterung die Partie (PGN) über die öffentliche chess.com-Schnittstelle und lässt <b>Stockfish 19</b> jede Stellung <b>lokal auf deinem Rechner</b> berechnen. Das echte Brett von chess.com bleibt erhalten – Animationen und Sounds sind unverändert. Bewertungsleiste, Zugsymbole, Pfeil und Panel werden darübergelegt.</p>
      <ul><li><b>Lokal &amp; privat:</b> Es gibt keine eigenen Server und keine Konten. Analysen laufen in deinem Browser.</li><li><b>Parallel:</b> Mehrere Engines analysieren gleichzeitig verschiedene Stellungen der Partie.</li><li><b>Gewinnchance:</b> Bewertungen werden in eine Gewinnwahrscheinlichkeit umgerechnet; Züge werden nach dem Verlust davon eingestuft.</li></ul></div>

    <div class="card full"><h2>Dein Konto &amp; die Statistiken</h2>
      <p>Auf chess.com meldet sich die Seite selbst mit deinem Namen an – Kibitz liest nur diesen <b>Benutzernamen</b> aus (keine Passwörter, keine privaten Daten) und holt dann <b>öffentliche</b> Daten über <code>api.chess.com</code>: Profil, Wertungen und deine Partien der letzten Monate.</p>
      <ul><li><b>Verlauf:</b> Pro Partie werden nur Kennzahlen gespeichert (Ergebnis, Wertung, Gegner, Eröffnung, Länge, ggf. Genauigkeit von chess.com). Das ist klein und hält auch tausende Partien aus.</li><li><b>Tiefenanalysen:</b> Nur für Partien, die du analysierst oder per „Letzte Partien analysieren“ anstößt. Sie liefern Zugqualität und Fehlerstatistiken.</li><li><b>Ältere Partien</b> behalten Ergebnis und Kennzahlen und fließen so weiterhin in Siegquote, Wertungsverlauf und Eröffnungen ein.</li></ul></div>

    <div class="card"><h2>Leistungsstufen</h2>
      <ul>${Object.values(PRESETS).map((m) => `<li><b>${m.icon} ${m.name} (${m.workers}×):</b> ${m.desc}</li>`).join("")}</ul>
      <div class="callout">Die Gesamtrechenarbeit ist in allen Stufen ähnlich. Mehr parallele Engines machen sie nur schneller, dafür ist der Prozessor kurzzeitig stärker ausgelastet. Auf Laptops ist Sparsam oder Ausgewogen meist die bessere Wahl.</div></div>

    <div class="card"><h2>Analysetiefe</h2>
      <p>Die Tiefe gibt an, wie viele Halbzüge die Engine vorausrechnet. Höher = genauer, aber der Aufwand wächst stark.</p>
      <ul><li><b>8–10:</b> Überblick, sehr schnell.</li><li><b>12–14:</b> Standard, solide Bewertungen.</li><li><b>16–18:</b> Für wichtige Partien.</li><li><b>20+:</b> Kaum noch Gewinn, viel Hitze.</li></ul></div>

    <div class="card"><h2>Schneller Vorab-Durchgang &amp; Cache</h2>
      <ul><li><b>Vorab-Durchgang:</b> Eindeutig entschiedene Stellungen (z. B. ±9 Bauern oder Matt in Sicht) werden nicht tiefer gerechnet.</li><li><b>Erzwungene Züge</b> (nur ein legaler Zug) werden nur flach geprüft.</li><li><b>Stellungs-Cache:</b> Bereits berechnete Stellungen werden gespeichert – Eröffnungen wiederholen sich, eine zweite Analyse derselben Partie ist sofort fertig.</li></ul></div>

    <div class="card"><h2>Genauigkeit &amp; Abweichung zu chess.com</h2>
      <p>Chess.com nutzt serverseitig Stockfish 18 mit großem Netz und eine eigene Genauigkeitsmetrik (CAPS2). Die Formel hier wurde an echten chess.com-Werten kalibriert (29 Auswertungen, mittlere Abweichung ≈ <b>5 Punkte</b>). Wo chess.com einen Wert veröffentlicht hat, zeigt das Dashboard bevorzugt diesen.</p>
      <div class="callout">Die <b>Zugkategorien</b> (Brillant, Großartig, Theorie …) sind eigene Näherungen. Chess.com veröffentlicht sie nicht, daher können sie von dort abweichen.</div></div>

    <div class="card full"><h2>Zugkategorien</h2>${ORDER.map((k) => `<div class="cls-row"><div class="badge" style="background:${CLS[k].col}">${CLS[k].sym}</div><b>${CLS[k].name}</b><span class="muted">${RULES[k]}</span></div>`).join("")}</div>

    <div class="card full"><h2>Datenschutz</h2><p style="margin:0">Gespeichert wird nur lokal (<code>chrome.storage</code>): Einstellungen, Kennzahlen deiner Partien, Tiefenanalysen und der Stellungs-Cache. Netzwerkzugriffe gehen ausschließlich an <code>chess.com</code> und <code>api.chess.com</code>.</p></div>
    </div>`;
  }

  // ---------- Router ----------
  function render(view) {
    const v = titles[view] ? view : "overview";
    document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== "view-" + v));
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.view === v));
    $("#pageTitle").textContent = titles[v][0]; $("#pageSub").textContent = titles[v][1];
    $("#view-" + v).innerHTML = { overview: viewOverview, performance: viewPerformance, games: viewGames, settings: viewSettings, help: viewHelp }[v]();
    updateChip();
    if (v === "games") bindGames();
    if (v === "performance") bindPerformance();
    if (v === "settings") bindSettings();
    if (v === "overview") bindOverview();
    animate(v);
  }
  function bindOverview() {
    bindCustomize();
    document.querySelectorAll(".profile img").forEach((i) => (i.onerror = () => (i.style.visibility = "hidden")));
    const P = $("#fPeriod"), M = $("#fMode");
    if (P) { P.onchange = () => { filt.period = P.value; route(); }; M.onchange = () => { filt.mode = M.value; route(); }; }
    const go = $("#batchGo");
    if (go) go.onclick = () => {
      const n = +$("#batchN").value;
      const ids = hist().filter((h) => h.r === "chess" && !GAMES[h.id]).slice(0, n).map((h) => h.id);
      runBatch(ids);
    };
    const c = $("#batchCancel"); if (c) c.onclick = () => { batch.cancel = true; batch.text = "Breche ab …"; };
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
  $("#syncBtn").onclick = () => (user() ? sync(false) : toast("Kein Konto verbunden"));

  load().then(() => {
    route();
    // Beim Öffnen automatisch abgleichen, wenn Daten älter als 15 Minuten sind
    if (user() && (!SYNC.last || Date.now() - SYNC.last > 15 * 60 * 1000 || SYNC.user !== user())) sync(SYNC.user !== user());
  });
  chrome.storage.onChanged.addListener(async (ch) => {
    if (batch && batch.running) return;
    if (ch.account || ch.games) { await load(); if (location.hash.slice(1) !== "settings") route(); }
  });
})();
