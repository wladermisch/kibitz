# Contributing

Thanks for helping. Kibitz is a small project, so keep changes focused.

## Before you start

- Open an issue for larger changes so we can agree on the approach.
- Kibitz must stay **post-game only**. Changes that show evaluations or suggestions during a live game will not be accepted.
- Everything runs locally. Please do not add network calls other than `chess.com` and `api.chess.com`, and no analytics.

## Setup

No build step is needed.

1. Clone the repository.
2. Load the `extension` folder as an unpacked extension (`chrome://extensions`, Developer mode).
3. Open a finished chess.com game and test.

## Checks

Run a syntax check on the files you changed:

```
node --check extension/inpage.js
```

Also describe in the pull request how you tested it (browser, game type, what you clicked).

## Code style

- Plain JavaScript, no framework, no build tooling.
- UI text is German for now. If you add strings, keep them in the same place as the existing ones so a translation is easy later.
- Keep the page unobtrusive: the extension adds to chess.com, it should not break it.

## Reporting bugs

Use the issue templates. Include the browser version, the extension version, and a game ID if the problem is game specific.
