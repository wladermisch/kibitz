// Copies the shared code from the extension into the web app (docs/app).
// Run after changing extension/core.js, i18n.js, locales/de.js or lib/*:  node scripts/sync-app.mjs
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  "core.js", "i18n.js", "locales/de.js",
  "lib/chess.global.js", "lib/stockfish-19-lite-single.js", "lib/stockfish-19-lite-single.wasm", "lib/STOCKFISH-LICENSE-GPLv3.txt",
];
for (const f of files) {
  const dest = join(root, "docs", "app", f);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(root, "extension", f), dest);
  console.log("copied", f);
}
