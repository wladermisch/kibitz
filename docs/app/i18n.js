// Tiny i18n layer. Source strings are English and double as keys.
// Add a language: copy locales/de.js to locales/<code>.js, translate the values,
// and list the file in manifest.json (content_scripts) and dashboard.html.
(() => {
  const LOCALES = (window.KB_LOCALES = window.KB_LOCALES || {});
  LOCALES.en = LOCALES.en || { _name: "English", _locale: "en-GB" };
  let lang = "en";

  function t(key, vars) {
    const dict = LOCALES[lang];
    let s = (dict && dict[key]) || key;
    if (vars) s = s.replace(/\{(\/?\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  }
  // Object whose values are translated on every read: tmap({a: "Apple"}).a
  function tmap(o) {
    const r = {};
    for (const k of Object.keys(o)) Object.defineProperty(r, k, { get: () => t(o[k]), enumerable: true });
    return r;
  }
  function setLang(code) { lang = LOCALES[code] ? code : "en"; }
  const languages = () => Object.entries(LOCALES).map(([code, d]) => ({ code, name: d._name || code }));
  const locale = () => (LOCALES[lang] && LOCALES[lang]._locale) || "en-GB";
  const current = () => lang;

  // Static markup: data-i18n (text), data-i18n-title, data-i18n-placeholder, data-i18n-label
  function applyDom(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
    root.querySelectorAll("[data-i18n-title]").forEach((e) => (e.title = t(e.dataset.i18nTitle)));
    root.querySelectorAll("[data-i18n-label]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.i18nLabel)));
    root.querySelectorAll("[data-i18n-placeholder]").forEach((e) => (e.placeholder = t(e.dataset.i18nPlaceholder)));
    document.documentElement.lang = lang;
  }

  const listeners = [];
  const ready = (async () => {
    try {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        const r = await chrome.storage.local.get("settings");
        setLang(r.settings && r.settings.lang);
        chrome.storage.onChanged.addListener((ch) => {
          if (!ch.settings) return;
          const next = (ch.settings.newValue || {}).lang || "en";
          if (next !== lang) { setLang(next); listeners.forEach((f) => f(lang)); }
        });
      } else {
        // Web-App: Sprache aus dem Browser-Speicher
        setLang(localStorage.getItem("kb-lang") || "en");
      }
    } catch { /* kein Speicher verfügbar */ }
  })();

  Object.assign(window, { t, tmap });
  window.KB_I18N = { t, tmap, setLang, languages, locale, current, applyDom, ready, onChange: (f) => listeners.push(f) };
})();
