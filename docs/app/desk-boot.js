// Runs after core.js / web-engine.js: use the in-browser engine and open games inside the web app.
FGRCore.openEngine = (cfg) => window.openWebEngine(cfg);
window.KB_GAME_URL = (kind, id) => "index.html?url=" + encodeURIComponent("https://www.chess.com/game/" + (kind || "live") + "/" + id);
