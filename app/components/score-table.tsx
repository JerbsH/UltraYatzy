"use client";

import {
  bonus,
  CategoryId,
  grandTotal,
  lowerCategoryIdsForSides,
  lowerTotal,
  bonusThreshold,
  upperCategoryIdsForSides,
  upperTotal,
} from "@/lib/yatzy";
import { Player } from "@/lib/game";
import { categoryNamesByLanguage, Language, texts } from "@/lib/i18n";

type ScoreTableProps = {
  players: Player[];
  dieSides: number;
  language: Language;
  onScoreChange: (
    playerId: string,
    category: CategoryId,
    value: number | null,
  ) => void;
};

export default function ScoreTable({
  players,
  dieSides,
  language,
  onScoreChange,
}: ScoreTableProps) {
  const t = texts[language];
  const categoryNames = categoryNamesByLanguage[language];
  const bestScore = Math.max(...players.map((player) => grandTotal(player.scores, dieSides)));
  const upperCategories = upperCategoryIdsForSides(dieSides);
  const lowerCategories = lowerCategoryIdsForSides(dieSides);

  function scoreRow(category: CategoryId) {
    const isUpperCategory = upperCategoryIdsForSides(dieSides).includes(category);
    return (
      <tr key={category}>
        <th scope="row">{categoryNames[category]}</th>
        {players.map((player) => {
          const value = player.scores[category];
          return (
            <td key={player.id}>
              <input
                className="score-input"
                type="number"
                min={0}
                max={dieSides === 20 ? 100 : isUpperCategory ? dieSides * 5 : 50}
                inputMode="numeric"
                value={value ?? ""}
                placeholder="–"
                aria-label={`${player.name}: ${categoryNames[category]}`}
                onChange={(event) => {
                  if (!event.target.value) {
                    onScoreChange(player.id, category, null);
                    return;
                  }
                  const next = Number(event.target.value);
                  if (Number.isFinite(next)) {
                    const maxScore =
                      dieSides === 20
                        ? 100
                        : isUpperCategory
                          ? dieSides * 5
                          : 50;
                    onScoreChange(
                      player.id,
                      category,
                      Math.max(0, Math.min(maxScore, next)),
                    );
                  }
                }}
              />
            </td>
          );
        })}
      </tr>
    );
  }

  return (
    <div
      className="table-scroll"
      role="region"
      aria-label="UltraYatzy scoreboard table"
      tabIndex={0}
    >
      <table
        aria-label="UltraYatzy scorecard"
        style={{
          minWidth: `${150 + players.length * 150}px`,
        }}
      >
        <thead>
          <tr>
            <th scope="col">{t.category}</th>
            {players.map((player, index) => (
              <th scope="col" key={player.id}>
                <div className="player-name">
                  <span className="player-number">{index + 1}</span>
                  <span className="player-name-text">{player.name}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="section-heading">
            <th>{t.upperSection}</th>
            <td colSpan={players.length} aria-hidden="true" />
          </tr>
          {upperCategories.map(scoreRow)}
          <tr className="total-row">
            <th scope="row">{t.upperTotal}</th>
            {players.map((player) => (
              <td key={player.id}>{upperTotal(player.scores, dieSides)}</td>
            ))}
          </tr>
          <tr className="bonus-row">
            <th scope="row">
              {t.bonus}
              <small>{bonusThreshold(dieSides)}+ {t.bonusPoints}</small>
            </th>
            {players.map((player) => (
              <td key={player.id}>{bonus(player.scores, dieSides)}</td>
            ))}
          </tr>
          <tr className="section-heading">
            <th>{t.lowerSection}</th>
            <td colSpan={players.length} aria-hidden="true" />
          </tr>
          {lowerCategories.map(scoreRow)}
          <tr className="total-row">
            <th scope="row">{t.lowerTotal}</th>
            {players.map((player) => (
              <td key={player.id}>{lowerTotal(player.scores, dieSides)}</td>
            ))}
          </tr>
          <tr className="grand-total">
            <th scope="row">{t.grandTotal}</th>
            {players.map((player) => {
              const total = grandTotal(player.scores, dieSides);
              const isLeader = total > 0 && total === bestScore;
              return (
                <td key={player.id} className={isLeader ? "leader" : undefined}>
                  {total}
                  {isLeader && (
                    <span aria-label="Highest score" className="leader-star">★</span>
                  )}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
