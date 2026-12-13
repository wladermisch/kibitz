# Changelog

## Unreleased
- Web app: signed-in feel. Username is asked once, then the app opens on a dashboard (profile, ratings, "Your latest game" card, recent games) with tabs Home / Games / Settings. Data refreshes every time the app opens or comes back to the foreground; optional automatic analysis of the latest game.

## 0.6.0
- New: Kibitz web app at /app for phones and tablets (PWA): load games by username, analyse PGNs and game links, review with the same move categories, installable, works offline, Android Share target.
- The extension and the web app share analyses and the username when both are in the same browser (new content script `bridge.js` that only runs on the app page; full review data is stored per game under `rv:<id>`).
- The website shows the web-app instructions on phones and tablets, with a button for the extension instructions.
- `core.js` now returns the full analysis data so results can be saved and reopened; `i18n.js` also works outside the extension.

## 0.5.1
- Fix: dashboard no longer triggers a Content Security Policy error (inline image error handler removed).

## 0.5.0
- Settings: turn off the Support button in the dashboard header and the Kibitz entry in the chess.com sidebar.
- Batch analysis moved to Settings and the Performance tab. New option to analyse all games, with cancel. The page no longer re-renders after every game, only the progress panel updates.
- Project website on GitHub Pages (`docs/`), with a separate documentation page. Downloads come from the latest GitHub release.
- Interface is now **English by default**, with a language switch (English / German) in the settings. More languages can be added as pull requests.
- Ko-fi support links (settings, dashboard, README).
- Store description is in English.

## 0.4.2
- Category names and wording match chess.com (Theory, Best, Excellent, Inaccuracy …).
- Only notable moves get a badge in the native move list.
- Own evaluation bar is hidden when chess.com's bar is visible.
- Clicking *Game Review* while the analysis is open flashes the card.
- Icons are available to the page (sidebar entry).

## 0.4.0
- Renamed to **Kibitz**, new logo and dashboard design.
- Analysis card integrated into the native sidebar.
- Performance tab with key moments, customisable overview, account switcher, *Kibitz* entry in the chess.com sidebar.

## 0.3.0
- Dashboard, account detection, history sync and batch analysis.

## 0.2.0
- Analysis on the native game page, parallel engine pool.

## 0.1.0
- First version.
