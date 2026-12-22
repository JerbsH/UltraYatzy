"use client";

import { useSyncExternalStore } from "react";
import {
  createGame,
  createPlayer,
  GameState,
  normalizeGame,
  Player,
} from "./game";
import { CategoryId } from "./yatzy";
import { Language } from "./i18n";

const STORAGE_KEY = "yatzy-react-scoreboard";
const serverSnapshot = createGame();
let snapshot = serverSnapshot;
const listeners = new Set<() => void>();
let initialized = false;

function readStoredGame(): GameState {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return createGame();
    const parsed = JSON.parse(saved) as GameState;
    if (!parsed.players?.length) return createGame();
    const normalized = normalizeGame(parsed);
    if (typeof document !== "undefined") {
      document.documentElement.lang = normalized.language;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return createGame();
  }
}

function initialize() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  snapshot = readStoredGame();
  if (typeof document !== "undefined") {
    document.documentElement.lang = snapshot.language;
  }
}

function getSnapshot() {
  initialize();
  return snapshot;
}

function getServerSnapshot() {
  return serverSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: GameState) {
  snapshot = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

export function useGameStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateGame(update: (current: GameState) => GameState) {
  publish(update(snapshot));
}

export function setScore(
  playerId: string,
  category: CategoryId,
  value: number | null,
) {
  updateGame((current) => ({
    ...current,
    players: current.players.map((player: Player) =>
      player.id === playerId
        ? { ...player, scores: { ...player.scores, [category]: value } }
        : player,
    ),
  }));
}

export function setPlayerName(playerId: string, name: string) {
  updateGame((current) => ({
    ...current,
    players: current.players.map((player: Player) =>
      player.id === playerId ? { ...player, name } : player,
    ),
  }));
}

export function removePlayer(playerId: string) {
  updateGame((current) => {
    if (current.players.length <= 1) return current;
    return {
      ...current,
      players: current.players.filter((player) => player.id !== playerId),
    };
  });
}

export function resetScoresForCurrentGame() {
  updateGame((current) => ({
    ...current,
    players: current.players.map((player) => ({
      ...player,
      scores: {
        ones: null,
        twos: null,
        threes: null,
        fours: null,
        fives: null,
        sixes: null,
        sevens: null,
        eights: null,
        nines: null,
        tens: null,
        elevens: null,
        twelves: null,
        thirteens: null,
        fourteens: null,
        fifteens: null,
        sixteens: null,
        seventeens: null,
        eighteens: null,
        nineteens: null,
        twenties: null,
        onePair: null,
        twoPairs: null,
        threeOfAKind: null,
        fourOfAKind: null,
        smallStraight: null,
        largeStraight: null,
        rowOf3: null,
        rowOf4: null,
        rowOf5: null,
        fullHouse: null,
        chance: null,
        yatzy: null,
      },
    })),
  }));
}

export function endGameToSetup() {
  updateGame((current) => ({
    ...current,
    started: false,
  }));
}

export function setLanguage(language: Language) {
  updateGame((current) => ({
    ...current,
    language,
  }));
  if (typeof document !== "undefined") {
    document.documentElement.lang = language;
  }
}

export function startGame(names: string[], dieSides: number) {
  updateGame((current) => {
    const players = names.map((name, index) =>
      ({
        ...createPlayer(index + 1, `player-${index + 1}`),
        name: name.trim() || `Player ${index + 1}`,
      }),
    );

    return {
      ...current,
      players,
      dieSides,
      started: true,
    };
  });
}
