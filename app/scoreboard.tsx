"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiceD20 } from "@fortawesome/free-solid-svg-icons";
import {
  endGameToSetup,
  resetScoresForCurrentGame,
  setScore,
  setLanguage,
  startGame,
  useGameStore,
} from "@/lib/game-store";
import {
  languageLabels,
  languageNames,
  Language,
  texts,
} from "@/lib/i18n";
import ScoreTable from "./components/score-table";

function SetupScreen({ game }: { game: ReturnType<typeof useGameStore> }) {
  const language = game.language;
  const t = texts[language];
  const [playerCount, setPlayerCount] = useState(game.players.length);
  const [names, setNames] = useState(
    game.players.map((player) => player.name),
  );
  const [dieSides, setSetupDieSides] = useState(game.dieSides);

  function changeLanguage(language: Language) {
    setLanguage(language);
    setNames((current) =>
      current.map((name, index) => {
        const previousDefault = Object.values(texts).some(
          (translation) => name === `${translation.player} ${index + 1}`,
        );
        return previousDefault
          ? `${texts[language].player} ${index + 1}`
          : name;
      }),
    );
  }

  function changePlayerCount(count: number) {
    setPlayerCount(count);
    setNames((current) =>
      Array.from({ length: count }, (_, index) =>
        current[index] || `${t.player} ${index + 1}`,
      ),
    );
  }

  return (
    <main className="app setup-app">
      <div className="setup-card">
        <div className="setup-brand">
          <div className="brand-mark" aria-hidden="true">
            <FontAwesomeIcon icon={faDiceD20} />
          </div>
          <div>
            <h1>UltraYatzy</h1>
          </div>
          <label className="language-selector setup-language">
            <span>{languageLabels[language]}</span>
            <select
              value={language}
              onChange={(event) => changeLanguage(event.target.value as Language)}
              aria-label={languageLabels[language]}
            >
              {(Object.keys(languageNames) as Language[]).map((code) => (
                <option key={code} value={code}>{languageNames[code]}</option>
              ))}
            </select>
          </label>
        </div>

        <h2>{t.startNewGame}</h2>
        <p className="setup-description">
          {t.setupDescription}
        </p>

        <label className="setup-field">
          <span>{t.playerCount}</span>
          <select
            value={playerCount}
            onChange={(event) => changePlayerCount(Number(event.target.value))}
          >
            {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>{count}</option>
            ))}
          </select>
        </label>

        <div className="setup-names">
          {names.map((name, index) => (
            <label className="setup-field" key={index}>
              <span>{t.player} {index + 1}</span>
              <input
                value={name}
                onChange={(event) =>
                  setNames((current) =>
                    current.map((currentName, nameIndex) =>
                      nameIndex === index ? event.target.value : currentName,
                    ),
                  )
                }
                placeholder={`${t.player} ${index + 1}`}
              />
            </label>
          ))}
        </div>

        <label className="setup-field">
          <span>{t.die}</span>
          <select
            value={dieSides}
            onChange={(event) => setSetupDieSides(Number(event.target.value))}
          >
            {[4, 6, 8, 10, 12, 20].map((sides) => (
              <option key={sides} value={sides}>d{sides}</option>
            ))}
          </select>
        </label>

        {dieSides === 20 && (
          <p className="d20-notice" role="status">
            {t.d20Notice}
          </p>
        )}

        <button
          className="start-button"
          type="button"
          onClick={() => startGame(names, dieSides)}
        >
          {t.startGame}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  );
}

export default function Scoreboard() {
  const game = useGameStore();
  const t = texts[game.language];

  if (!game.started) {
    return <SetupScreen game={game} />;
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <FontAwesomeIcon icon={faDiceD20} />
          </div>
          <div>
            <h1>UltraYatzy</h1>
          </div>
        </div>
        <div className="header-actions">
          <button
            className="outline-button"
            type="button"
            onClick={() => {
              if (window.confirm(t.resetConfirm)) {
                resetScoresForCurrentGame();
              }
            }}
          >
            <span aria-hidden="true">↻</span>
            {t.resetScores}
          </button>
          <button
            className="outline-button"
            type="button"
            onClick={() => {
              if (window.confirm(t.endConfirm)) {
                endGameToSetup();
              }
            }}
          >
            {t.endGame}
          </button>
        </div>
      </header>

      <div className="content">
        <section className="scorecard">
          {game.dieSides === 20 && (
            <p className="d20-notice d20-scorecard-notice" role="status">
              {t.d20Notice}
            </p>
          )}
          <ScoreTable
            players={game.players}
            onScoreChange={setScore}
            dieSides={game.dieSides}
            language={game.language}
          />
        </section>
      </div>
    </main>
  );
}
