export type CategoryId =
  | "country-area"
  | "country-population"
  | "mountain-height"
  | "river-length"
  | "city-population"
  | "building-height"
  | "animal-speed"
  | "animal-lifespan"
  | "planet-size"
  | "company-revenue"
  | "price";

export interface Item {
  id: string;
  name: string;
  emoji: string;
  /** Approximate real-world value in the category's base unit. */
  value: number;
  /** Overrides the category label on the card, for mixed categories such as price. */
  label?: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  question: string;
  unit: string;
  prefix?: string;
  /** Compact values read as 17.1M instead of 17,098,000. */
  compact: boolean;
  items: Item[];
}

export const CATEGORIES: Category[] = [
  {
    id: "country-area",
    label: "Country",
    question: "Which has a larger area?",
    unit: "km²",
    compact: true,
    items: [
      { id: "area-russia", name: "Russia", emoji: "🇷🇺", value: 17_098_000 },
      { id: "area-canada", name: "Canada", emoji: "🇨🇦", value: 9_985_000 },
      { id: "area-brazil", name: "Brazil", emoji: "🇧🇷", value: 8_516_000 },
      { id: "area-australia", name: "Australia", emoji: "🇦🇺", value: 7_692_000 },
      { id: "area-india", name: "India", emoji: "🇮🇳", value: 3_287_000 },
      { id: "area-japan", name: "Japan", emoji: "🇯🇵", value: 378_000 },
    ],
  },
  {
    id: "country-population",
    label: "Country",
    question: "Which has more people?",
    unit: "people",
    compact: true,
    items: [
      { id: "pop-india", name: "India", emoji: "🇮🇳", value: 1_430_000_000 },
      { id: "pop-usa", name: "United States", emoji: "🇺🇸", value: 340_000_000 },
      { id: "pop-indonesia", name: "Indonesia", emoji: "🇮🇩", value: 280_000_000 },
      { id: "pop-nigeria", name: "Nigeria", emoji: "🇳🇬", value: 225_000_000 },
      { id: "pop-germany", name: "Germany", emoji: "🇩🇪", value: 84_000_000 },
    ],
  },
  {
    id: "mountain-height",
    label: "Mountain",
    question: "Which is taller?",
    unit: "m",
    compact: false,
    items: [
      { id: "mt-everest", name: "Mount Everest", emoji: "🏔️", value: 8849 },
      { id: "mt-k2", name: "K2", emoji: "⛰️", value: 8611 },
      { id: "mt-kilimanjaro", name: "Kilimanjaro", emoji: "🌋", value: 5895 },
      { id: "mt-blanc", name: "Mont Blanc", emoji: "🗻", value: 4806 },
      { id: "mt-fuji", name: "Mount Fuji", emoji: "🗾", value: 3776 },
    ],
  },
  {
    id: "river-length",
    label: "River",
    question: "Which is longer?",
    unit: "km",
    compact: false,
    items: [
      { id: "river-nile", name: "Nile", emoji: "🐊", value: 6650 },
      { id: "river-amazon", name: "Amazon", emoji: "🌴", value: 6400 },
      { id: "river-yangtze", name: "Yangtze", emoji: "🐼", value: 6300 },
      { id: "river-mississippi", name: "Mississippi", emoji: "🚢", value: 3770 },
      { id: "river-danube", name: "Danube", emoji: "🎻", value: 2850 },
      { id: "river-ganges", name: "Ganges", emoji: "🪷", value: 2525 },
    ],
  },
  {
    id: "city-population",
    label: "City",
    question: "Which city area has more people?",
    unit: "people",
    compact: true,
    items: [
      { id: "city-tokyo", name: "Tokyo", emoji: "🗼", value: 37_000_000 },
      { id: "city-delhi", name: "Delhi", emoji: "🛺", value: 33_000_000 },
      { id: "city-sao-paulo", name: "São Paulo", emoji: "⚽", value: 22_600_000 },
      { id: "city-paris", name: "Paris", emoji: "🥐", value: 11_000_000 },
      { id: "city-sydney", name: "Sydney", emoji: "🦘", value: 5_300_000 },
    ],
  },
  {
    id: "building-height",
    label: "Landmark",
    question: "Which is taller?",
    unit: "m",
    compact: false,
    items: [
      { id: "b-burj", name: "Burj Khalifa", emoji: "🏙️", value: 828 },
      { id: "b-shanghai", name: "Shanghai Tower", emoji: "🌆", value: 632 },
      { id: "b-wtc", name: "One World Trade Center", emoji: "🏢", value: 541 },
      { id: "b-eiffel", name: "Eiffel Tower", emoji: "🗼", value: 330 },
      { id: "b-liberty", name: "Statue of Liberty", emoji: "🗽", value: 93 },
      { id: "b-pisa", name: "Leaning Tower of Pisa", emoji: "🍕", value: 56 },
    ],
  },
  {
    id: "animal-speed",
    label: "Animal",
    question: "Which is faster at top speed?",
    unit: "km/h",
    compact: false,
    items: [
      { id: "speed-falcon", name: "Peregrine falcon", emoji: "🦅", value: 390 },
      { id: "speed-cheetah", name: "Cheetah", emoji: "🐆", value: 110 },
      { id: "speed-lion", name: "Lion", emoji: "🦁", value: 80 },
      { id: "speed-elephant", name: "Elephant", emoji: "🐘", value: 40 },
      { id: "speed-snail", name: "Garden snail", emoji: "🐌", value: 0.05 },
    ],
  },
  {
    id: "animal-lifespan",
    label: "Animal",
    question: "Which lives longer?",
    unit: "years",
    compact: false,
    items: [
      { id: "life-shark", name: "Greenland shark", emoji: "🦈", value: 270 },
      { id: "life-tortoise", name: "Giant tortoise", emoji: "🐢", value: 150 },
      { id: "life-elephant", name: "Elephant", emoji: "🐘", value: 65 },
      { id: "life-horse", name: "Horse", emoji: "🐴", value: 28 },
      { id: "life-dog", name: "Dog", emoji: "🐶", value: 13 },
      { id: "life-mouse", name: "Mouse", emoji: "🐭", value: 2 },
    ],
  },
  {
    id: "planet-size",
    label: "Planet",
    question: "Which is wider?",
    unit: "km",
    compact: false,
    items: [
      { id: "planet-jupiter", name: "Jupiter", emoji: "🟠", value: 139_820 },
      { id: "planet-saturn", name: "Saturn", emoji: "🪐", value: 116_460 },
      { id: "planet-neptune", name: "Neptune", emoji: "🔵", value: 49_244 },
      { id: "planet-earth", name: "Earth", emoji: "🌍", value: 12_742 },
      { id: "planet-mars", name: "Mars", emoji: "🔴", value: 6779 },
      { id: "planet-mercury", name: "Mercury", emoji: "🌑", value: 4879 },
    ],
  },
  {
    id: "company-revenue",
    label: "Company",
    question: "Which earns more revenue per year?",
    unit: "",
    prefix: "$",
    compact: true,
    items: [
      { id: "rev-amazon", name: "Amazon", emoji: "📦", value: 640_000_000_000 },
      { id: "rev-apple", name: "Apple", emoji: "🍎", value: 400_000_000_000 },
      { id: "rev-toyota", name: "Toyota", emoji: "🚗", value: 310_000_000_000 },
      { id: "rev-samsung", name: "Samsung", emoji: "📱", value: 220_000_000_000 },
      { id: "rev-nike", name: "Nike", emoji: "👟", value: 48_000_000_000 },
      { id: "rev-spotify", name: "Spotify", emoji: "🎧", value: 17_000_000_000 },
    ],
  },
  {
    // The one mixed category: very different things compared by price.
    id: "price",
    label: "Price tag",
    question: "Which costs more?",
    unit: "",
    prefix: "$",
    compact: false,
    items: [
      { id: "price-tesla", name: "Tesla Model 3", emoji: "🚘", value: 40_000, label: "Car" },
      { id: "price-rolex", name: "Rolex Submariner", emoji: "⌚", value: 10_000, label: "Watch" },
      { id: "price-lv", name: "Louis Vuitton purse", emoji: "👜", value: 2000, label: "Luxury bag" },
      { id: "price-iphone", name: "iPhone 18 Pro", emoji: "📱", value: 1099, label: "Phone" },
      { id: "price-ps5", name: "PlayStation 5", emoji: "🎮", value: 500, label: "Console" },
      { id: "price-bigmac", name: "Big Mac", emoji: "🍔", value: 6, label: "Fast food" },
    ],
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
  if (!category.compact) text = trim(value, value < 10 ? 2 : 0);
  else if (value >= 1e9) text = `${trim(value / 1e9, value >= 1e10 ? 0 : 2)}B`;
  else if (value >= 1e6) text = `${trim(value / 1e6, 1)}M`;
  else if (value >= 1e4) text = `${trim(value / 1e3, 0)}K`;
  else text = trim(value, 0);
  return `${category.prefix ?? ""}${text}${category.unit ? ` ${category.unit}` : ""}`;
}

function pick<T>(list: T[], rng: () => number): T | undefined {
  return list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
}

/**
 * Builds the next pair. After a correct answer the winner keeps its slot and meets a
 * fresh challenger from the same category; once that category runs dry (or on the
 * first round) a different category is drawn. Items only repeat after all were used.
 */
export function nextRound(
  prev: { round: Round; winner: Item } | null,
  used: ReadonlySet<string>,
  rng: () => number = Math.random,
): { round: Round; used: Set<string> } {
  if (prev) {
    const category = getCategory(prev.round.categoryId);
    const challenger = pick(
      category.items.filter((item) => !used.has(item.id) && item.id !== prev.round.a.id && item.id !== prev.round.b.id),
      rng,
    );
    if (challenger) {
      const round: Round =
        prev.round.a.id === prev.winner.id
          ? { categoryId: category.id, a: prev.winner, b: challenger }
          : { categoryId: category.id, a: challenger, b: prev.winner };
      return { round, used: new Set([...used, challenger.id]) };
    }
  }

  const others = CATEGORIES.filter((category) => category.id !== prev?.round.categoryId);
  let seen = new Set(used);
  let pools = others.filter((category) => category.items.filter((item) => !seen.has(item.id)).length >= 2);
  if (pools.length === 0) {
    seen = new Set();
    pools = others;
  }
  const category = pick(pools, rng) ?? CATEGORIES[0];
  if (!category) throw new Error("No categories");
  const fresh = category.items.filter((item) => !seen.has(item.id));
  const a = pick(fresh, rng);
  const b = pick(fresh.filter((item) => item.id !== a?.id), rng);
  if (!a || !b) throw new Error("Category needs two items");
  seen.add(a.id);
  seen.add(b.id);
  return { round: { categoryId: category.id, a, b }, used: seen };
}

export function getRank(streak: number): { title: string; message: string } {
  if (streak >= 20) return { title: "World Genius", message: "Encyclopedias call you when they are unsure." };
  if (streak >= 13) return { title: "Atlas Brain", message: "You have clearly stared at a globe for fun." };
  if (streak >= 8) return { title: "Globetrotter", message: "Well travelled, at least in your head." };
  if (streak >= 4) return { title: "Explorer", message: "You know things. Not all the things, but things." };
  return { title: "Tourist", message: "You took a wrong turn at the first signpost. Go again!" };
}
