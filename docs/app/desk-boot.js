// Runs after core.js / web-engine.js: use the in-browser engine and open games inside the web app.
FGRCore.openEngine = (cfg) => window.openWebEngine(cfg);
window.KB_GAME_URL = (kind, id, move) => "index.html?url=" + encodeURIComponent(kind === "lichess" ? "https://lichess.org/" + id : "https://www.chess.com/game/" + (kind || "live") + "/" + id) + (move ? "&ply=" + move : "");
// "Back" in a review returns to the page of the dashboard it was opened from (the referrer has no #hash)
{ const keep = () => sessionStorage.setItem("kb-ret", "dash.html" + location.hash); keep(); window.addEventListener("hashchange", keep); }
