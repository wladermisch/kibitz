// Lets the extension's dashboard run as a normal web page: a minimal chrome.storage.local on top of
// IndexedDB (database "kibitz-desk", shared with app.js) and a few settings borrowed from the web app.
(() => {
  window.KB_WEB = true;
  const mem = {};
  const DB = new Promise((res) => {
    try {
      const r = indexedDB.open("kibitz-desk", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch { res(null); }
  });
  const rq = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const listeners = [];
  const lsUser = () => { try { return JSON.parse(localStorage.getItem("kb-user")) || ""; } catch { return ""; } };

  async function get(keys) {
    const db = await DB, out = {};
    const all = keys == null;
    const list = all ? null : typeof keys === "string" ? [keys] : Array.isArray(keys) ? keys : Object.keys(keys);
    if (!db) { (list || Object.keys(mem)).forEach((k) => { if (k in mem) out[k] = mem[k]; }); }
    else {
      const s = db.transaction("kv").objectStore("kv");
      if (all) { const ks = await rq(s.getAllKeys()); for (const k of ks) out[k] = await rq(s.get(k)); }
      else for (const k of list) { const v = await rq(s.get(k)); if (v !== undefined) out[k] = v; }
    }
    if (all || list.includes("settings")) {
      const s = { ...(out.settings || {}) };
      if (!s.username && lsUser()) s.username = lsUser();
      if (!s.lang) s.lang = localStorage.getItem("kb-lang") || (/^de/i.test(navigator.language || "") ? "de" : "en");
      out.settings = s;
    }
    return out;
  }
  async function set(obj) {
    const db = await DB, ch = {};
    for (const [k, v] of Object.entries(obj)) {
      ch[k] = { newValue: v };
      if (k === "settings" && v) {
        if (v.lang) localStorage.setItem("kb-lang", v.lang);
        if (v.username && v.username !== lsUser()) localStorage.setItem("kb-user", JSON.stringify(v.username));
      }
    }
    if (!db) Object.assign(mem, obj);
    else {
      const t = db.transaction("kv", "readwrite"), s = t.objectStore("kv");
      for (const [k, v] of Object.entries(obj)) s.put(v, k);
      await new Promise((res, rej) => { t.oncomplete = res; t.onerror = () => rej(t.error); });
    }
    listeners.forEach((f) => f(ch));
  }
  async function remove(keys) {
    const list = typeof keys === "string" ? [keys] : keys, db = await DB;
    if (!db) list.forEach((k) => delete mem[k]);
    else {
      const t = db.transaction("kv", "readwrite"), s = t.objectStore("kv");
      list.forEach((k) => s.delete(k));
      await new Promise((res, rej) => { t.oncomplete = res; t.onerror = () => rej(t.error); });
    }
  }
  window.chrome = window.chrome || {};
  chrome.storage = { local: { get, set, remove }, onChanged: { addListener: (f) => listeners.push(f) } };
  chrome.runtime = { getManifest: () => ({ version: "web" }) };
})();
