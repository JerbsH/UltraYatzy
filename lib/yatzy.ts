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
  | "rowOf3"
  | "rowOf4"
  | "rowOf5"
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

export const d20LowerCategoryIds: CategoryId[] = [
  "onePair",
  "twoPairs",
  "threeOfAKind",
  "fourOfAKind",
  "rowOf3",
  "rowOf4",
  "rowOf5",
  "fullHouse",
  "chance",
  "yatzy",
];

export function lowerCategoryIdsForSides(sides: number): CategoryId[] {
  return sides === 20 ? d20LowerCategoryIds : lowerCategoryIds;
}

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
  return sides === 20 ? 1.5 * upperSum : 3 * upperSum;
}

export function scoreLimit(sides: number): number {
  return sides * 5;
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
    rowOf3: null,
    rowOf4: null,
    rowOf5: null,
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

export function lowerTotal(scores: Scores, sides = 6): number {
  return lowerCategoryIdsForSides(sides).reduce(
    (total, category) => total + (scores[category] ?? 0),
    0,
  );
}

export function bonus(scores: Scores, sides = 6): number {
  return upperTotal(scores, sides) >= bonusThreshold(sides) ? 50 : 0;
}

export function grandTotal(scores: Scores, sides = 6): number {
  return upperTotal(scores, sides) + bonus(scores, sides) + lowerTotal(scores, sides);
}
