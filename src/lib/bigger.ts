export type CategoryId = string;

export interface Item {
  id: string;
  name: string;
  emoji: string;
  /** Approximate value in the category's unit. */
  value: number;
  label?: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  question: string;
  explanation?: string;
  unit: string;
  prefix?: string;
  compact: boolean;
  items: Item[];
}

// Each category is one fixed question with its two intended answers.
// Monetary comparisons use approximate nominal USD unless marked otherwise.
export const CATEGORIES: Category[] = [
  {
    id: "construction", label: "Comparison",
    question: "Which cost more to build?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "construction-0", name: "Eiffel Tower", emoji: "🗼", value: 1_500_000, label: "Landmark" },
      { id: "construction-1", name: "White House", emoji: "🏛️", value: 232_000, label: "Landmark" },
    ],
  },
  {
    id: "perfume", label: "Comparison",
    question: "Which is worth more?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "perfume-0", name: "Clive Christian Imperial Majesty Perfume", emoji: "🧴", value: 215_000, label: "Perfume" },
      { id: "perfume-1", name: "Mercedes S-Class", emoji: "🚘", value: 125_000, label: "Car" },
    ],
  },
  {
    id: "mars-film", label: "Comparison",
    question: "Which cost more to make?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "mars-film-0", name: "India's Mars Orbiter Mission (Mangalyaan)", emoji: "🚀", value: 74_000_000, label: "Space mission" },
      { id: "mars-film-1", name: "Gravity Movie", emoji: "🎬", value: 100_000_000, label: "Film" },
    ],
  },
  {
    id: "titanic", label: "Comparison",
    question: "Which cost more to make?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "titanic-0", name: "Titanic Ship", emoji: "🚢", value: 7_500_000, label: "Ship" },
      { id: "titanic-1", name: "Titanic (1997) Movie", emoji: "🎬", value: 200_000_000, label: "Film" },
    ],
  },
  {
    id: "painting", label: "Comparison",
    question: "Which costs more?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "painting-0", name: "Salvator Mundi", emoji: "🖼️", value: 450_300_000, label: "Painting" },
      { id: "painting-1", name: "Boeing 747-8", emoji: "✈️", value: 418_000_000, label: "Aircraft list price" },
    ],
  },
  {
    id: "auction", label: "Comparison",
    question: "Which sold for more?",
    unit: "", compact: true, prefix: "$",
    items: [
      { id: "auction-0", name: "Comedian's Artwork", emoji: "🍌", value: 6_200_000, label: "Artwork" },
      { id: "auction-1", name: "Jane Birkin’s original Birkin Handbag", emoji: "👜", value: 10_100_000, label: "Handbag" },
    ],
  },
  {
    id: "per-gram", label: "Comparison",
    question: "Which is more expensive per gram?",
    unit: "/g", compact: true, prefix: "$",
    items: [
      { id: "per-gram-0", name: "Pink Star diamond", emoji: "💎", value: 5_930_000, label: "Diamond" },
      { id: "per-gram-1", name: "Californium-252", emoji: "⚛️", value: 27_000_000, label: "Material" },
    ],
  },
  
  {
    id: "planet", label: "Comparison",
    question: "Which planet's surface is hotter: Venus or Mercury?",
    unit: "celsius", compact: false,
    items: [
      { id: "planet-0", name: "Venus", emoji: "⚪", value: 465, label: "Temperature" },
      { id: "planet-1", name: "Mercury", emoji: "🔴", value: 430, label: "Temperature" },
    ],
  },
  // The following comparisons are not monetary, but are still fixed trivia questions.
  {
    id: "older", label: "Comparison",
    question: "Which is older on Earth? Sharks or Trees",
    unit: "years old", compact: false,
    items: [
      { id: "older-0", name: "Sharks", emoji: "🦈", value: 420_000_000, label: "Sharks" },
      { id: "older-1", name: "Trees", emoji: "🌳", value: 370_000_000, label: "Trees" },
    ],
  },

  {
    id: "oxford", label: "Comparison",
    question: "Which is older?",
    unit: "years old", compact: false,
    items: [
      { id: "oxford-0", name: "University of Oxford", emoji: "🎓", value: 930, label: "Teaching began c. 1096" },
      { id: "oxford-1", name: "Aztec Empire", emoji: "🏛️", value: 598, label: "Empire began 1428" },
    ],
  },
  {
    id: "nintendo", label: "Comparison",
    question: "Which is older?",
    unit: "months old", compact: false,
    items: [
      { id: "nintendo-0", name: "Nintendo", emoji: "🎴", value: 1_647, label: "Founded 1889" },
      { id: "nintendo-1", name: "Eiffel Tower", emoji: "🗼", value: 1_653, label: "Opened 1889" },
    ],
  },
  {
    id: "calculus", label: "Comparison",
    question: "Which is older?",
    unit: "years old", compact: false,
    items: [
      { id: "calculus-0", name: "Harvard University", emoji: "🎓", value: 390, label: "Founded 1636" },
      { id: "calculus-1", name: "Calculus", emoji: "📐", value: 361, label: "Modern calculus c. 1665" },
    ],
  },
  {
    id: "trees", label: "Comparison",
    question: "Which are more numerous?",
    unit: "", compact: true,
    items: [
      { id: "trees-0", name: "Trees on Earth", emoji: "🌳", value: 3_000_000_000_000, label: "Trees" },
      { id: "trees-1", name: "Stars in the Milky Way", emoji: "⭐", value: 400_000_000_000, label: "Stars" },
    ],
  },
  {
    id: "height", label: "Comparison",
    question: "Which is taller?",
    unit: "m", compact: false,
    items: [
      { id: "height-0", name: "Hyperion", emoji: "🌲", value: 116, label: "Tree" },
      { id: "height-1", name: "Statue of Liberty", emoji: "🗽", value: 93, label: "Ground to torch" },
    ],
  },
  {
    id: "venus", label: "Comparison",
    question: "On Venus, which lasts longer?",
    unit: "Earth days", compact: false,
    items: [
      { id: "venus-0", name: "One day (rotation)", emoji: "🪐", value: 243, label: "Rotation" },
      { id: "venus-1", name: "One year", emoji: "☀️", value: 225, label: "Orbit" },
    ],
  },
  {
    id: "speed", label: "Comparison",
    question: "Which is faster at top speed?",
    unit: "km/h", compact: false,
    items: [
      { id: "speed-0", name: "Usain Bolt", emoji: "🏃", value: 44.7, label: "Runner" },
      { id: "speed-1", name: "House cat", emoji: "🐱", value: 48, label: "Animal" },
    ],
  },
  {
    id: "animals", label: "Comparison",
    question: "Which kills more people per year?",
    unit: "deaths/year", compact: false,
    items: [
      { id: "animals-0", name: "Sharks worldwide", emoji: "🦈", value: 8, label: "Worldwide" },
      { id: "animals-1", name: "Cows in the US", emoji: "🐄", value: 20, label: "United States" },
    ],
  },
  {
    id: "population", label: "Comparison",
    question: "Which has more people?",
    unit: "people", compact: true,
    items: [
      { id: "population-0", name: "Mumbai", emoji: "🏙️", value: 12_400_000, label: "City proper" },
      { id: "population-1", name: "Sweden", emoji: "🇸🇪", value: 10_500_000, label: "Country" },
    ],
  },
  {
    id: "timezone", label: "Comparison",
    question: "Which country spans more time zones: France or Russia?",
    explanation: "France's overseas territories span the globe, giving it 12 time zones; Russia spans 11.",
    unit: "time zones", compact: false,
    items: [
      { id: "time-0", name: "France", emoji: "🇫🇷", value: 12, label: "Time zones" },
      { id: "time-1", name: "Russia", emoji: "🇷🇺", value: 11, label: "Time zones" },
    ],
  },
  {
id:"country", label:"Comparison",
question: "Which has more languages: Papua New Guinea or the whole continent of Europe?",
unit: "languages", compact: false,
items:[
  {
    id: "language 1", name: "Papua New Guinea" , emoji: "🇵🇬", value: 840, label: "Languages"},
    {id: "language 2", name: "Europe" , emoji: "Europe", value: 225, label: "Languages"},

  
]
  },
];

export interface Round {
  categoryId: CategoryId;
  a: Item;
  b: Item;
}

export function getCategory(id: CategoryId): Category {
  const category = CATEGORIES.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown category ${id}`);
  return category;
}

export function getWinner(round: Round): Item {
  return round.a.value > round.b.value ? round.a : round.b;
}

function trim(value: number, digits: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function formatValue(category: Category, value: number): string {
  let text: string;
  if (!category.compact) text = trim(value, value % 1 !== 0 ? 2 : 0);
  else if (value >= 1e9) text = `${trim(value / 1e9, value >= 1e10 ? 0 : 2)}B`;
  else if (value >= 1e6) text = `${trim(value / 1e6, 1)}M`;
  else if (value >= 1e4) text = `${trim(value / 1e3, 0)}K`;
  else text = trim(value, 0);
  return `${category.prefix ?? ""}${text}${category.unit ? ` ${category.unit}` : ""}`;
}

function pick<T>(list: T[], rng: () => number): T | undefined {
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
}

/** Draw each fixed comparison once per cycle, with randomized card positions. */
export function nextRound(
  _prev: { round: Round; winner: Item } | null,
  used: ReadonlySet<string>,
  rng: () => number = Math.random,
): { round: Round; used: Set<string> } {
  let seen = new Set(used);
  let available = CATEGORIES.filter((category) => category.items.every((item) => !seen.has(item.id)));
  if (available.length === 0) {
    seen = new Set();
    available = CATEGORIES;
  }
  const category = pick(available, rng);
  const first = category?.items[0];
  const second = category?.items[1];
  if (!category || !first || !second) throw new Error("Comparison needs two items");
  const [a, b] = rng() < 0.5 ? [first, second] : [second, first];
  seen.add(a.id);
  seen.add(b.id);
  return { round: { categoryId: category.id, a, b }, used: seen };
}

export function getRank(score: number): { title: string; message: string } {
  if (score >= 18) return { title: "World Genius", message: "Encyclopedias call you when they are unsure." };
  if (score >= 14) return { title: "Atlas Brain", message: "You have clearly stared at a globe for fun." };
  if (score >= 10) return { title: "Globetrotter", message: "Well travelled, at least in your head." };
  if (score >= 6) return { title: "Explorer", message: "You know things. Not all the things, but things." };
  return { title: "Tourist", message: "You took a wrong turn at the first signpost. Go again!" };
}
