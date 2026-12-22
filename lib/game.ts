import { emptyScores, Scores } from "./yatzy";
import { Language } from "./i18n";

export type Player = {
  id: string;
  name: string;
  scores: Scores;
};

export type GameState = {
  players: Player[];
  dieSides: number;
  started: boolean;
  language: Language;
};

export function createPlayer(index: number, id?: string): Player {
  return {
    id: id ?? `player-${index}`,
    name: `Player ${index}`,
    scores: emptyScores(),
  };
}

export function createGame(): GameState {
  const players = [1, 2, 3, 4].map((index) => createPlayer(index));
  return {
    players,
    dieSides: 6,
    started: false,
    language: "en",
  };
}

export function resetScores(game: GameState): GameState {
  return {
    ...game,
    players: game.players.map((player) => ({
      ...player,
      scores: emptyScores(),
    })),
  };
}

export function createSetupGame(): GameState {
  return {
    ...createGame(),
    started: false,
  };
}

export function normalizeGame(game: GameState): GameState {
  const usedIds = new Set<string>();

  const players = game.players.map((player, index) => {
    let id = player.id;
    if (!id || usedIds.has(id)) {
      let suffix = index + 1;
      while (usedIds.has(`player-${suffix}`)) suffix += 1;
      id = `player-${suffix}`;
    }
    usedIds.add(id);
    return { ...player, id };
  });

  return {
    players,
    dieSides:
      typeof game.dieSides === "number" &&
      [4, 6, 8, 10, 12, 20].includes(game.dieSides)
        ? game.dieSides
        : 6,
    started: typeof game.started === "boolean" ? game.started : true,
    language:
      typeof game.language === "string" &&
      ["en", "fi", "sv", "de"].includes(game.language)
        ? (game.language as Language)
        : "en",
  };
}
