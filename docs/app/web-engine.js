// The web app runs the engine pool (pool.js) right in the page. Same interface as the extension's FGRCore.openEngine.
window.openWebEngine = (cfg = {}) => KBPool.open({ ...cfg, workers: Math.min(cfg.workers | 0 || 1, 8) });
