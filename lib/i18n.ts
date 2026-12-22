export type Language = "en" | "fi" | "sv" | "de";

export const languageNames: Record<Language, string> = {
  en: "English",
  fi: "Suomi",
  sv: "Svenska",
  de: "Deutsch",
};

export const languageLabels: Record<Language, string> = {
  en: "Language",
  fi: "Kieli",
  sv: "Språk",
  de: "Sprache",
};

export const categoryNamesByLanguage: Record<
  Language,
  Record<string, string>
> = {
  en: {
    ones:"Ones",twos:"Twos",threes:"Threes",fours:"Fours",fives:"Fives",sixes:"Sixes",
    sevens:"Sevens",eights:"Eights",nines:"Nines",tens:"Tens",elevens:"Elevens",twelves:"Twelves",
    thirteens:"Thirteens",fourteens:"Fourteens",fifteens:"Fifteens",sixteens:"Sixteens",seventeens:"Seventeens",
    eighteens:"Eighteens",nineteens:"Nineteens",twenties:"Twenties",
    onePair:"One Pair",twoPairs:"Two Pairs",threeOfAKind:"Three of a Kind",fourOfAKind:"Four of a Kind",
    smallStraight:"Small Straight",largeStraight:"Large Straight",rowOf3:"Row of 3",rowOf4:"Row of 4",rowOf5:"Row of 5",fullHouse:"Full House",chance:"Chance",yatzy:"Yatzy",
  },
  fi: {
    ones:"Ykköset",twos:"Kakkoset",threes:"Kolmoset",fours:"Neloset",fives:"Viitoset",sixes:"Kuutoset",
    sevens:"Seiskat",eights:"Kasit",nines:"Ysit",tens:"Kympit",elevens:"11",twelves:"12",
    thirteens:"13",fourteens:"14",fifteens:"15",sixteens:"16",seventeens:"17",
    eighteens:"18",nineteens:"19",twenties:"20",
    onePair:"Yksi pari",twoPairs:"Kaksi paria",threeOfAKind:"Kolme samaa",fourOfAKind:"Neljä samaa",
    smallStraight:"Pieni suora",largeStraight:"Suuri suora",rowOf3:"Rivi 3",rowOf4:"Rivi 4",rowOf5:"Rivi 5",fullHouse:"Täyskäsi",chance:"Sattuma",yatzy:"Yatzy",
  },
  sv: {
    ones:"Ettor",twos:"Tvåor",threes:"Treor",fours:"Fyror",fives:"Femmor",sixes:"Sexor",
    sevens:"Sjuor",eights:"Åttor",nines:"Nior",tens:"Tior",elevens:"Elvor",twelves:"Tolvor",
    thirteens:"Tretton",fourteens:"Fjorton",fifteens:"Femton",sixteens:"Sexton",seventeens:"Sjutton",
    eighteens:"Arton",nineteens:"Nitton",twenties:"Tjugo",
    onePair:"Ett par",twoPairs:"Två par",threeOfAKind:"Tretal",fourOfAKind:"Fyrtal",
    smallStraight:"Liten stege",largeStraight:"Stor stege",rowOf3:"Rad av 3",rowOf4:"Rad av 4",rowOf5:"Rad av 5",fullHouse:"Kåk",chance:"Chans",yatzy:"Yatzy",
  },
  de: {
    ones:"Einser",twos:"Zweier",threes:"Dreier",fours:"Vierer",fives:"Fünfer",sixes:"Sechser",
    sevens:"Sieben",eights:"Achter",nines:"Neuner",tens:"Zehner",elevens:"Elfer",twelves:"Zwölfer",
    thirteens:"Dreizehn",fourteens:"Vierzehn",fifteens:"Fünfzehn",sixteens:"Sechzehn",seventeens:"Siebzehn",
    eighteens:"Achtzehn",nineteens:"Neunzehn",twenties:"Zwanzig",
    onePair:"Ein Paar",twoPairs:"Zwei Paare",threeOfAKind:"Dreierpasch",fourOfAKind:"Viererpasch",
    smallStraight:"Kleine Straße",largeStraight:"Große Straße",rowOf3:"Reihe von 3",rowOf4:"Reihe von 4",rowOf5:"Reihe von 5",fullHouse:"Full House",chance:"Chance",yatzy:"Yatzy",
  },
};

type Texts = {
  startNewGame: string;
  setupDescription: string;
  playerCount: string;
  player: string;
  die: string;
  startGame: string;
  resetScores: string;
  endGame: string;
  resetConfirm: string;
  endConfirm: string;
  category: string;
  upperSection: string;
  lowerSection: string;
  upperTotal: string;
  lowerTotal: string;
  grandTotal: string;
  bonus: string;
  bonusPoints: string;
  playerName: string;
  d20Notice: string;
};

export const texts: Record<Language, Texts> = {
  en: {
    startNewGame: "Start a new game",
    setupDescription: "Choose the players and dice before opening the scorecard.",
    playerCount: "Number of players",
    player: "Player",
    die: "Die",
    startGame: "Start game",
    resetScores: "Reset scores",
    endGame: "End game",
    resetConfirm: "Reset all current scores?",
    endConfirm: "End this game and return to setup?",
    category: "Category",
    upperSection: "Upper section",
    lowerSection: "Lower section",
    upperTotal: "Upper total",
    lowerTotal: "Lower total",
    grandTotal: "Grand total",
    bonus: "Bonus",
    bonusPoints: "points",
    playerName: "name",
    d20Notice: "Small adjustments have been made to the game to better fit the larger range of numbers",
  },
  fi: {
    startNewGame: "Aloita uusi peli",
    setupDescription: "Valitse pelaajat ja noppa ennen tulostaulukon avaamista.",
    playerCount: "Pelaajien määrä",
    player: "Pelaaja",
    die: "Noppa",
    startGame: "Aloita peli",
    resetScores: "Tyhjennä pisteet",
    endGame: "Lopeta peli",
    resetConfirm: "Tyhjennetäänkö kaikki nykyiset pisteet?",
    endConfirm: "Lopetetaanko peli ja palataanko asetuksiin?",
    category: "Rivi",
    upperSection: "Yläosa",
    lowerSection: "Alaosa",
    upperTotal: "Yläosan summa",
    lowerTotal: "Alaosan summa",
    grandTotal: "Yhteensä",
    bonus: "Bonus",
    bonusPoints: "pistettä",
    playerName: "nimi",
    d20Notice: "Peliin on tehty pieniä muutoksia paremman numerovälin sovittamiseksi",
  },
  sv: {
    startNewGame: "Starta ett nytt spel",
    setupDescription: "Välj spelare och tärning innan poängtavlan öppnas.",
    playerCount: "Antal spelare",
    player: "Spelare",
    die: "Tärning",
    startGame: "Starta spel",
    resetScores: "Rensa poäng",
    endGame: "Avsluta spel",
    resetConfirm: "Rensa alla nuvarande poäng?",
    endConfirm: "Avsluta spelet och gå tillbaka till inställningarna?",
    category: "Kategori",
    upperSection: "Övre sektion",
    lowerSection: "Undre sektion",
    upperTotal: "Övre summa",
    lowerTotal: "Undre summa",
    grandTotal: "Totalsumma",
    bonus: "Bonus",
    bonusPoints: "poäng",
    playerName: "namn",
    d20Notice: "Små justeringar har gjorts i spelet för att bättre passa det större talområdet",
  },
  de: {
    startNewGame: "Neues Spiel starten",
    setupDescription: "Wähle Spieler und Würfel, bevor die Tabelle geöffnet wird.",
    playerCount: "Spieleranzahl",
    player: "Spieler",
    die: "Würfel",
    startGame: "Spiel starten",
    resetScores: "Punkte löschen",
    endGame: "Spiel beenden",
    resetConfirm: "Alle aktuellen Punkte löschen?",
    endConfirm: "Spiel beenden und zu den Einstellungen zurückkehren?",
    category: "Kategorie",
    upperSection: "Oberer Teil",
    lowerSection: "Unterer Teil",
    upperTotal:"Summe oben",
    lowerTotal:"Summe unten",
    grandTotal: "Gesamtsumme",
    bonus: "Bonus",
    bonusPoints: "Punkte",
    playerName: "Name",
    d20Notice: "Für den größeren Zahlenbereich wurden kleine Anpassungen am Spiel vorgenommen",
  },
};
