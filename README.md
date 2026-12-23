# UltraYatzy

> This application is an experiment made with AI using GitHub Copilot in Visual Studio Code.
>
> AI model: **Copilot Fusion Standard**

UltraYatzy is a responsive, local Yatzy scoreboard built with Next.js and React.
Usable on any device here: https://jerbsh.github.io/UltraYatzy/

## Features

- New-game setup with 1–10 players
- Custom player names
- Dice sizes: d4, d6, d8, d10, d12, and d20
- Dynamic upper-section categories based on the selected die
- Automatic upper, bonus, lower, and grand totals
- Automatic game-state persistence in browser local storage
- Automatic recovery and normalization of saved game data
- Reset scores for the current game
- End game and return to setup
- Read-only player names in the active scoreboard
- Horizontal scoreboard scrolling with sticky category and header columns
- Leader highlighting in the grand-total row
- English, Finnish, Swedish, and German interface translations

## Bonus calculation

The upper-section bonus is awarded when the upper-section total reaches:

```text
3 × sum(1 through dieSides)
```

The bonus is 50 points.

| Die | Upper categories |       Bonus threshold |
| --- | ---------------- | --------------------: |
| d4  | 1–4              |                    30 |
| d6  | 1–6              |                    63 |
| d8  | 1–8              |                   108 |
| d10 | 1–10             |                   165 |
| d12 | 1–12             |                   234 |
| d20 | 1–20             | 315 (1.5× multiplier) |

For d20 games, the lower section replaces Small Straight and Large Straight with Row of 3, Row of 4, and Row of 5.

Every score input accepts values from `0` to five times the selected die maximum:

| Die | Maximum score per box |
| --- | --------------------: |
| d4  |                    20 |
| d6  |                    30 |
| d8  |                    40 |
| d10 |                    50 |
| d12 |                    60 |
| d20 |                   100 |

## Supported languages

- English
- Finnish
- Swedish
- German

The language selector is available on the setup screen. The selection is saved with the game state.

## Technology

- Next.js 16 with static export
- React 19
- TypeScript
- Zustand-style external state with React `useSyncExternalStore`
- Browser `localStorage`
- Node test runner with `tsx`
- ESLint
- GitHub Actions and GitHub Pages

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages deployment

The repository is configured for static export under the `/UltraYatzy` base path.
Pushing to `main` runs the GitHub Actions workflow in
`.github/workflows/deploy-pages.yml` and publishes `out/` with GitHub Pages.

## Validation

Run unit tests:

```bash
npm test
```

Run lint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Reporting bugs and improvement suggestions

Use [GitHub Issues](https://github.com/JerbsH/UltraYatzy/issues) for bugs, feature requests, and improvement suggestions.

Before opening an issue:

1. Search existing open and closed issues to avoid duplicates.
2. Reproduce the problem on the latest deployed or local version.
3. Confirm whether it is reproducible in another browser or device.
4. Use a title that describes the result, for example `d20 bonus is not awarded at the threshold` or `Suggestion: add a score undo action`.

For a bug, include:

- The die size and number of players
- Current browser, browser version, and device
- Steps to reproduce
- The expected behavior and actual behavior
- A screenshot or short recording when it helps
- Whether the issue occurs after a fresh game or a restored saved game

For an improvement suggestion, include:

- The problem or workflow you want to improve
- Why it matters
- The proposed behavior or interface change
- Alternatives you considered
- Any impact on scoring, translations, mobile layout, or saved games

Keep code or test details in separate sections when useful. Reports that are small and reproducible are easier to investigate and fix.
