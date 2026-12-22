# UltraYatzy

> This application is an experiment made with AI using GitHub Copilot in Visual Studio Code.
>
> AI model: **Copilot Fusion Standard**

UltraYatzy is a responsive local Yatzy scoreboard built with Next.js and React.  
Usable on any device here: https://jerbsh.github.io/UltraYatzy/

## Features

- New-game setup with 1–10 players
- Custom player names
- Dice sizes: d4, d6, d8, d10, d12, and d20
- Dynamic upper-section categories based on the selected die
- Automatic upper, bonus, lower, and grand totals
- Automatic saved game state in the browser
- Reset scores for the current game
- End game and return to setup
- Read-only player names in the scoreboard
- One-player mobile scoreboard view with horizontal scrolling
- Sticky category and section headings on mobile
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

For d20 games, the lower section replaces Small Straight and Large Straight with Row of 3, Row of 4, and Row of 5. Score inputs allow up to 100 points per box.

## Supported languages

- English
- Finnish
- Swedish
- German

The language selector is available on the setup screen. The selection is saved with the game state.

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
