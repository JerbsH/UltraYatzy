import test from "node:test";
import assert from "node:assert/strict";
import {
  bonus,
  bonusThreshold,
  emptyScores,
  grandTotal,
  upperCategoryIdsForSides,
  upperTotal,
  lowerCategoryIdsForSides,
  scoreLimit,
} from "../lib/yatzy";
import { createGame, createPlayer, normalizeGame } from "../lib/game";
import { categoryNamesByLanguage, texts } from "../lib/i18n";

test("scores upper section and bonus", () => {
  const scores = {
    ...emptyScores(),
    ones: 3,
    twos: 6,
    threes: 9,
    fours: 12,
    fives: 15,
    sixes: 18,
  };

  assert.equal(upperTotal(scores), 63);
  assert.equal(bonus(scores), 50);
  assert.equal(grandTotal(scores), 113);
});

test("creates players with unique keys", () => {
  const game = createGame();
  const first = createPlayer(game.players.length + 1);
  const second = createPlayer(game.players.length + 2);

  assert.notEqual(first.id, second.id);
  assert.ok(game.players.every((player) => player.id !== first.id));
});

test("repairs duplicate IDs in saved game data", () => {
  const game = createGame();
  const repaired = normalizeGame({
    players: [
      game.players[0],
      { ...game.players[1], id: game.players[0].id },
      game.players[2],
    ],
    dieSides: 6,
    started: true,
    language: "en",
  });

  assert.equal(new Set(repaired.players.map((player) => player.id)).size, repaired.players.length);
});

test("uses die-sided upper categories and bonus thresholds", () => {
  assert.equal(upperCategoryIdsForSides(4).length, 4);
  assert.equal(bonusThreshold(4), 30);
  assert.equal(bonusThreshold(6), 63);
  assert.equal(bonusThreshold(8), 108);
  assert.equal(bonusThreshold(10), 165);
  assert.equal(bonusThreshold(12), 234);
  assert.equal(bonusThreshold(20), 315);
});

test("uses d20 row categories and keeps straights out", () => {
  const d20Categories = lowerCategoryIdsForSides(20);
  assert.ok(d20Categories.includes("rowOf3"));
  assert.ok(d20Categories.includes("rowOf4"));
  assert.ok(d20Categories.includes("rowOf5"));
  assert.ok(!d20Categories.includes("smallStraight"));
  assert.ok(!d20Categories.includes("largeStraight"));
});

test("allows at least five times the die maximum in every box", () => {
  for (const sides of [4, 6, 8, 10, 12, 20]) {
    assert.equal(scoreLimit(sides), sides * 5);
  }
  assert.equal(scoreLimit(20), 100);
  assert.equal(scoreLimit(8), 40);
});

test("provides complete setup translations", () => {
  for (const language of ["en", "fi", "sv", "de"] as const) {
    assert.ok(texts[language].startNewGame);
    assert.ok(texts[language].startGame);
    assert.ok(categoryNamesByLanguage[language].ones);
    assert.ok(categoryNamesByLanguage[language].yatzy);
  }
});

test("provides all 20 category translations for every language", () => {
  for (const language of ["en", "fi", "sv", "de"] as const) {
    for (const category of [
      "ones","twos","threes","fours","fives","sixes","sevens","eights",
      "nines","tens","elevens","twelves","thirteens","fourteens","fifteens",
      "sixteens","seventeens","eighteens","nineteens","twenties",
      "onePair","twoPairs","threeOfAKind","fourOfAKind","smallStraight",
      "largeStraight","rowOf3","rowOf4","rowOf5","fullHouse","chance","yatzy",
    ]) {
      assert.ok(categoryNamesByLanguage[language][category]?.trim());
    }
  }
});

