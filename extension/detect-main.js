// Läuft im Seitenkontext (MAIN world): liest den eingeloggten Benutzernamen aus dem
// von chess.com selbst bereitgestellten window.context und reicht ihn per DOM-Attribut weiter.
(() => {
  const set = () => {
    const u = window.context && window.context.user;
    if (u && u.username) {
      document.documentElement.dataset.fgrUser = u.username;
      if (u.avatarUrl) document.documentElement.dataset.fgrAvatar = u.avatarUrl;
    }
  };
  set();
  let n = 0;
  const iv = setInterval(() => { set(); if (document.documentElement.dataset.fgrUser || ++n > 20) clearInterval(iv); }, 500);
})();
