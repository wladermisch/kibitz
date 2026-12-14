// KBBoard: interactive chess board for the Training view.
// DOM based: piece animation, drag and drop, click-to-move, right-click arrows and square marks, small synthesized sounds.
(() => {
  const PIECE = (c, t) => `https://images.chesscomfiles.com/chess-themes/pieces/neo/150/${c}${t}.png`;
  const FILES = "abcdefgh";

  // ---------- Sounds (WebAudio, no files) ----------
  let AC = null;
  let soundOn = true;
  try { soundOn = localStorage.getItem("kb-sound") !== "0"; } catch {}
  function audio() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function knock(a, at, freq, dur, gain) {
    const n = Math.max(1, Math.floor(a.sampleRate * dur)), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    src.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.4; g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(a.destination); src.start(at);
  }
  function tone(a, at, freq, dur, gain, type = "sine") {
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(gain, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(a.destination); o.start(at); o.stop(at + dur + 0.02);
  }
  function sound(kind) {
    if (!soundOn) return;
    const a = audio(); if (!a) return;
    const t0 = a.currentTime + 0.005;
    if (kind === "move") knock(a, t0, 900, 0.07, 1.4);
    else if (kind === "capture") { knock(a, t0, 600, 0.09, 2); knock(a, t0 + 0.05, 1100, 0.05, 1); }
    else if (kind === "castle") { knock(a, t0, 800, 0.07, 1.4); knock(a, t0 + 0.12, 800, 0.07, 1.4); }
    else if (kind === "check") { knock(a, t0, 900, 0.07, 1.6); tone(a, t0 + 0.03, 520, 0.22, 0.12, "triangle"); }
    else if (kind === "promote") { knock(a, t0, 900, 0.07, 1.4); tone(a, t0 + 0.06, 784, 0.18, 0.1); }
    else if (kind === "correct") { tone(a, t0, 660, 0.16, 0.16); tone(a, t0 + 0.11, 880, 0.26, 0.16); }
    else if (kind === "wrong") { tone(a, t0, 200, 0.28, 0.2, "sawtooth"); tone(a, t0 + 0.02, 150, 0.3, 0.12, "square"); }
    else if (kind === "done") { tone(a, t0, 523, 0.14, 0.15); tone(a, t0 + 0.1, 659, 0.14, 0.15); tone(a, t0 + 0.2, 784, 0.34, 0.16); }
  }
  const setSound = (on) => { soundOn = !!on; try { localStorage.setItem("kb-sound", on ? "1" : "0"); } catch {} };
  const sndFor = (mv, inCheck) => (inCheck ? "check" : mv.promotion ? "promote" : /[kq]/.test(mv.flags) ? "castle" : mv.captured ? "capture" : "move");

  // ---------- Static picture of a position ----------
  function svg(fen, flipped, hl = [], arrow = null) {
    const S = 40, rows = fen.split(" ")[0].split("/");
    const sq = (f, r) => [(flipped ? 7 - f : f) * S, (flipped ? r : 7 - r) * S];
    let s = "";
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const [x, y] = sq(f, r), dark = (f + r) % 2 === 0, on = hl.includes(FILES[f] + (r + 1));
      s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${on ? (dark ? "#baca2b" : "#f6f669") : dark ? "#769656" : "#eeeed2"}"/>`;
    }
    rows.forEach((row, i) => { let f = 0; for (const ch of row) {
      if (/\d/.test(ch)) { f += +ch; continue; }
      const [x, y] = sq(f, 7 - i), c = ch === ch.toUpperCase() ? "w" : "b";
      s += `<image href="${PIECE(c, ch.toLowerCase())}" x="${x}" y="${y}" width="${S}" height="${S}"/>`; f++;
    } });
    if (arrow) {
      const c = (q) => { const [x, y] = sq(FILES.indexOf(q[0]), +q[1] - 1); return [x + S / 2, y + S / 2]; };
      const [x1, y1] = c(arrow.slice(0, 2)), [x2, y2] = c(arrow.slice(2, 4)), a = Math.atan2(y2 - y1, x2 - x1), h = 14;
      s += `<g opacity=".85" fill="#81b64c" stroke="#81b64c"><line x1="${x1}" y1="${y1}" x2="${x2 - Math.cos(a) * h * 0.8}" y2="${y2 - Math.sin(a) * h * 0.8}" stroke-width="6" stroke-linecap="round"/><polygon stroke="none" points="${x2},${y2} ${x2 - Math.cos(a - 0.45) * h},${y2 - Math.sin(a - 0.45) * h} ${x2 - Math.cos(a + 0.45) * h},${y2 - Math.sin(a + 0.45) * h}"/></g>`;
    }
    return `<svg viewBox="0 0 320 320" width="100%" aria-hidden="true">${s}</svg>`;
  }

  // ---------- Board ----------
  function create(host, o = {}) {
    const off = new AbortController(), sig = { signal: off.signal }; // destroy() removes every listener, the host element is reused
    const B = {
      flipped: false, pieces: new Map(), sel: null, targets: [], last: [], badge: null, hint: null, arrows: [], marks: {}, drag: null, ar: null, hintSq: null,
    };
    host.classList.add("kbb");
    host.innerHTML = '<div class="kbb-sq"></div><div class="kbb-hl"></div><div class="kbb-pc"></div><svg class="kbb-ov" viewBox="0 0 80 80" aria-hidden="true"></svg>';
    const L = { sq: host.querySelector(".kbb-sq"), hl: host.querySelector(".kbb-hl"), pc: host.querySelector(".kbb-pc"), ov: host.querySelector(".kbb-ov") };

    const rc = (sq) => { const f = FILES.indexOf(sq[0]), r = +sq[1] - 1; return [B.flipped ? 7 - f : f, B.flipped ? r : 7 - r]; };
    const pos = (sq) => { const [c, r] = rc(sq); return [c * 12.5, r * 12.5]; };
    function at(e) {
      const R = host.getBoundingClientRect();
      const x = (e.clientX - R.left) / R.width, y = (e.clientY - R.top) / R.height;
      if (x < 0 || x >= 1 || y < 0 || y >= 1) return null;
      const c = Math.floor(x * 8), r = Math.floor(y * 8);
      return FILES[B.flipped ? 7 - c : c] + (B.flipped ? r + 1 : 8 - r);
    }

    function drawSquares() {
      let h = "";
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const f = B.flipped ? 7 - c : c, rk = B.flipped ? r : 7 - r, dark = (f + rk) % 2 === 0;
        const lab = (c === 0 ? `<i class="rk">${rk + 1}</i>` : "") + (r === 7 ? `<i class="fl">${FILES[f]}</i>` : "");
        h += `<div class="${dark ? "d" : "l"}" style="left:${c * 12.5}%;top:${r * 12.5}%">${lab}</div>`;
      }
      L.sq.innerHTML = h;
    }
    function drawHl() {
      let h = "";
      const box = (sq, cls) => { const [x, y] = pos(sq); return `<div class="${cls}" style="left:${x}%;top:${y}%"></div>`; };
      B.last.forEach((q) => (h += box(q, "last")));
      Object.entries(B.marks).forEach(([q, c]) => { const [x, y] = pos(q); h += `<div class="mark" style="left:${x}%;top:${y}%;background:${c}"></div>`; });
      if (B.hintSq) h += box(B.hintSq, "hintsq");
      if (B.sel) h += box(B.sel, "sel");
      B.targets.forEach((q) => (h += box(q, B.pieces.has(q) ? "cap" : "dot")));
      if (B.badge) { const [x, y] = pos(B.badge.sq); h += `<div class="kbb-badge" style="left:${x + 8}%;top:${y - 2}%;background:${B.badge.col}">${B.badge.sym}</div>`; }
      L.hl.innerHTML = h;
    }
    function arrowSvg(a, preview) {
      const c = (q) => { const [x, y] = pos(q); return [x * 0.8 + 5, y * 0.8 + 5]; }
      const [x1, y1] = c(a.from), [x2, y2] = c(a.to), ang = Math.atan2(y2 - y1, x2 - x1), hl = 3.2, w = a.w || 1.6;
      const ex = x2 - Math.cos(ang) * hl * 0.8, ey = y2 - Math.sin(ang) * hl * 0.8;
      return `<g opacity="${preview ? 0.5 : 0.85}" fill="${a.color}" stroke="${a.color}"><line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke-width="${w}" stroke-linecap="round"/><polygon stroke="none" points="${x2},${y2} ${x2 - Math.cos(ang - 0.5) * hl},${y2 - Math.sin(ang - 0.5) * hl} ${x2 - Math.cos(ang + 0.5) * hl},${y2 - Math.sin(ang + 0.5) * hl}"/></g>`;
    }
    function drawOv() {
      let h = B.arrows.map((a) => arrowSvg(a)).join("");
      if (B.hint) h += arrowSvg({ ...B.hint, w: 2 });
      if (B.ar && B.ar.to && B.ar.to !== B.ar.from) h += arrowSvg(B.ar, true);
      L.ov.innerHTML = h;
    }
    function place(el, sq, anim) {
      const [x, y] = pos(sq);
      el.classList.toggle("anim", !!anim);
      el.style.left = x + "%"; el.style.top = y + "%";
      el.dataset.sq = sq;
    }
    function makePiece(sq, c, t) {
      const el = document.createElement("div");
      el.className = "kbb-p"; el.style.backgroundImage = `url(${PIECE(c, t)})`; el.dataset.p = c + t;
      place(el, sq, false); L.pc.appendChild(el); B.pieces.set(sq, el);
    }

    B.setPosition = (fen) => {
      L.pc.innerHTML = ""; B.pieces.clear();
      fen.split(" ")[0].split("/").forEach((row, i) => {
        let f = 0;
        for (const ch of row) {
          if (/\d/.test(ch)) { f += +ch; continue; }
          makePiece(FILES[f] + (8 - i), ch === ch.toUpperCase() ? "w" : "b", ch.toLowerCase()); f++;
        }
      });
      B.sel = null; B.targets = []; B.last = []; B.badge = null; B.hint = null; B.hintSq = null;
      drawHl(); drawOv();
    };
    B.setFlipped = (f) => {
      B.flipped = !!f; drawSquares();
      B.pieces.forEach((el, sq) => place(el, sq, false));
      drawHl(); drawOv();
    };
    B.flip = () => B.setFlipped(!B.flipped);
    B.applyMove = (mv, animate = true) => {
      const drop = (sq) => { const el = B.pieces.get(sq); if (el) { B.pieces.delete(sq); el.classList.add("gone"); setTimeout(() => el.remove(), 220); } };
      if (mv.flags.includes("e")) drop(mv.to[0] + mv.from[1]); else if (B.pieces.has(mv.to)) drop(mv.to);
      if (mv.flags.includes("k") || mv.flags.includes("q")) {
        const rk = mv.from[1], k = mv.flags.includes("k"), rf = k ? "h" + rk : "a" + rk, rt = (k ? "f" : "d") + rk, rel = B.pieces.get(rf);
        if (rel) { B.pieces.delete(rf); B.pieces.set(rt, rel); place(rel, rt, animate); }
      }
      const el = B.pieces.get(mv.from);
      if (el) {
        B.pieces.delete(mv.from); B.pieces.set(mv.to, el); place(el, mv.to, animate);
        if (mv.promotion) setTimeout(() => { el.style.backgroundImage = `url(${PIECE(mv.color, mv.promotion)})`; }, animate ? 160 : 0);
      }
      B.last = [mv.from, mv.to]; B.sel = null; B.targets = []; B.badge = null; B.hint = null; B.hintSq = null;
      drawHl(); drawOv();
    };
    // Takes a move back with an animation, then shows the exact position again
    B.undoMove = (mv, fen) => new Promise((res) => {
      const el = B.pieces.get(mv.to);
      B.sel = null; B.targets = []; B.last = []; B.badge = null; drawHl();
      if (el) place(el, mv.from, true);
      setTimeout(() => { if (!off.signal.aborted) B.setPosition(fen); res(); }, el ? 230 : 0);
    });
    B.setBadge = (sq, sym, col) => { B.badge = sq ? { sq, sym, col } : null; drawHl(); };
    B.setHint = (uci) => { B.hint = uci ? { from: uci.slice(0, 2), to: uci.slice(2, 4), color: "#81b64c" } : null; drawOv(); };
    B.setHintSquare = (sq) => { B.hintSq = sq; drawHl(); };
    B.clearMarks = () => { B.arrows = []; B.marks = {}; drawHl(); drawOv(); };
    B.select = (sq) => { B.sel = sq; B.targets = sq && o.legal ? o.legal(sq) : []; drawHl(); };
    B.destroy = () => { off.abort(); if (B.drag) B.drag.ghost.remove(); host.innerHTML = ""; host.classList.remove("kbb"); };

    // ----- interaction -----
    const colorOf = (e) => (e.shiftKey ? "#fa412d" : e.ctrlKey || e.altKey ? "#f7c631" : "#81b64c");
    const watch = () => { window.addEventListener("pointermove", onMove, sig); window.addEventListener("pointerup", onUp, sig); window.addEventListener("pointercancel", onCancel, sig); };
    const unwatch = () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onCancel); };
    function onCancel() {
      unwatch(); B.ar = null; drawOv();
      if (B.drag) { B.drag.ghost.remove(); B.drag.el.classList.remove("lifted"); B.drag = null; }
    }
    host.addEventListener("contextmenu", (e) => e.preventDefault(), sig);
    host.addEventListener("pointerdown", (e) => {
      if (e.button === 2) {
        const q = at(e); if (!q) return;
        B.ar = { from: q, to: q, color: colorOf(e) };
        watch();
        return;
      }
      if (e.button !== 0) return;
      if (B.arrows.length || Object.keys(B.marks).length) B.clearMarks();
      const q = at(e);
      if (!q || !(o.enabled && o.enabled())) return;
      if (B.sel && B.sel !== q && B.targets.includes(q)) { const f = B.sel; B.select(null); o.onMove && o.onMove(f, q, false); return; }
      if (o.canSelect && o.canSelect(q)) {
        B.select(q);
        const el = B.pieces.get(q);
        if (el) {
          const R = el.getBoundingClientRect(), ghost = el.cloneNode(false);
          ghost.className = "kbb-ghost"; ghost.style.cssText = `width:${R.width}px;height:${R.height}px;background-image:${el.style.backgroundImage};left:${e.clientX - R.width / 2}px;top:${e.clientY - R.height / 2}px`;
          document.body.appendChild(ghost); el.classList.add("lifted");
          B.drag = { from: q, ghost, el, w: R.width };
          watch();
        }
      } else B.select(null);
    }, sig);
    function onMove(e) {
      if (B.drag) { B.drag.ghost.style.left = e.clientX - B.drag.w / 2 + "px"; B.drag.ghost.style.top = e.clientY - B.drag.w / 2 + "px"; }
      if (B.ar) { B.ar.to = at(e) || B.ar.from; drawOv(); }
    }
    function onUp(e) {
      unwatch();
      if (B.drag) {
        const { from, ghost, el } = B.drag; B.drag = null; ghost.remove(); el.classList.remove("lifted");
        const q = at(e);
        if (q && q !== from && B.targets.includes(q)) { B.select(null); o.onMove && o.onMove(from, q, true); }
      }
      if (B.ar) {
        const a = B.ar; B.ar = null; const q = at(e) || a.from;
        if (q === a.from) { if (B.marks[q] && B.marks[q] === markColor(a.color)) delete B.marks[q]; else B.marks[q] = markColor(a.color); }
        else {
          const i = B.arrows.findIndex((x) => x.from === a.from && x.to === q);
          if (i >= 0) B.arrows.splice(i, 1); else B.arrows.push({ from: a.from, to: q, color: a.color });
        }
        drawHl(); drawOv();
      }
    }
    const markColor = (c) => ({ "#81b64c": "rgba(235,97,80,.6)", "#fa412d": "rgba(250,65,45,.6)", "#f7c631": "rgba(247,198,49,.6)" }[c] || "rgba(235,97,80,.6)");

    drawSquares(); drawHl(); drawOv();
    return B;
  }

  window.KBBoard = { create, svg, sound, setSound, soundOn: () => soundOn, sndFor };
})();
