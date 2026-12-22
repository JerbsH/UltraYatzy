export type CategoryId =
  | "ones"
  | "twos"
  | "threes"
  | "fours"
  | "fives"
  | "sixes"
  | "sevens"
  | "eights"
  | "nines"
  | "tens"
  | "elevens"
  | "twelves"
  | "thirteens"
  | "fourteens"
  | "fifteens"
  | "sixteens"
  | "seventeens"
  | "eighteens"
  | "nineteens"
  | "twenties"
  | "onePair"
  | "twoPairs"
  | "threeOfAKind"
  | "fourOfAKind"
  | "smallStraight"
  | "largeStraight"
  | "fullHouse"
  | "chance"
  | "yatzy";

export type Scores = Record<CategoryId, number | null>;

export const upperCategoryIds: CategoryId[] = [
  "ones",
  "twos",
  "threes",
  "fours",
  "fives",
  "sixes",
];

const faceCategoryNames = [
  "ones",
  "twos",
  "threes",
  "fours",
  "fives",
  "sixes",
  "sevens",
  "eights",
  "nines",
  "tens",
  "elevens",
  "twelves",
  "thirteens",
  "fourteens",
  "fifteens",
  "sixteens",
  "seventeens",
  "eighteens",
  "nineteens",
  "twenties",
] as CategoryId[];

export function upperCategoryIdsForSides(sides: number): CategoryId[] {
  return faceCategoryNames.slice(0, sides);
}

export function bonusThreshold(sides: number): number {
  const upperSum = (sides * (sides + 1)) / 2;
  return 3 * upperSum;
}

export const lowerCategoryIds: CategoryId[] = [
  "onePair",
  "twoPairs",
  "threeOfAKind",
  "fourOfAKind",
  "smallStraight",
  "largeStraight",
  "fullHouse",
  "chance",
  "yatzy",
];

export function emptyScores(): Scores {
  return {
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
    fullHouse: null,
    chance: null,
    yatzy: null,
  };
}

export function upperTotal(scores: Scores, sides = 6): number {
  return upperCategoryIdsForSides(sides).reduce(
    (total, category) => total + (scores[category] ?? 0),
    0,
  );
}

export function lowerTotal(scores: Scores): number {
  return lowerCategoryIds.reduce(
    (total, category) => total + (scores[category] ?? 0),
    0,
  );
}

export function bonus(scores: Scores, sides = 6): number {
  return upperTotal(scores, sides) >= bonusThreshold(sides) ? 50 : 0;
}

export function grandTotal(scores: Scores, sides = 6): number {
  return upperTotal(scores, sides) + bonus(scores, sides) + lowerTotal(scores);
}
