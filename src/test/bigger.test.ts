import { describe, expect, it } from "vitest";

import { CATEGORIES, formatValue, getCategory, getRank, getWinner, nextRound, type Round } from "@/lib/bigger";

const categoryOf = (id: string) => CATEGORIES.find((category) => category.items.some((item) => item.id === id))?.id;

describe("Which Is Bigger? rules", () => {
  it("ranks streaks as Tourist, Explorer, Globetrotter, Atlas Brain and World Genius", () => {
    expect(getRank(0).title).toBe("Tourist");
    expect(getRank(3).title).toBe("Tourist");
    expect(getRank(4).title).toBe("Explorer");
    expect(getRank(7).title).toBe("Explorer");
    expect(getRank(8).title).toBe("Globetrotter");
    expect(getRank(12).title).toBe("Globetrotter");
    expect(getRank(13).title).toBe("Atlas Brain");
    expect(getRank(19).title).toBe("Atlas Brain");
    expect(getRank(20).title).toBe("World Genius");
  });

  it("has no ties inside a category, so every question has one right answer", () => {
    const ids = CATEGORIES.flatMap((category) => category.items.map((item) => item.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const category of CATEGORIES) {
      const values = category.items.map((item) => item.value);
      expect(new Set(values).size).toBe(values.length);
      expect(values.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("the higher value wins", () => {
    const area = getCategory("country-area");
    const russia = area.items.find((item) => item.name === "Russia");
    const japan = area.items.find((item) => item.name === "Japan");
    if (!russia || !japan) throw new Error("missing items");
    expect(getWinner({ categoryId: "country-area", a: japan, b: russia })).toBe(russia);
    expect(formatValue(area, russia.value)).toBe("17.1M km²");
  });

  it("keeps the winner in its slot and brings a new challenger from the same category", () => {
    const first = nextRound(null, new Set(), () => 0);
    const winner = getWinner(first.round);
    const second = nextRound({ round: first.round, winner }, first.used, () => 0);

    expect(second.round.categoryId).toBe(first.round.categoryId);
    expect(second.round.a.id === winner.id).toBe(first.round.a.id === winner.id);
    const challenger = second.round.a.id === winner.id ? second.round.b : second.round.a;
    expect(first.used.has(challenger.id)).toBe(false);
    expect(categoryOf(challenger.id)).toBe(first.round.categoryId);
  });

  it("only ever compares two different items from one category, across a very long streak", () => {
    let seed = 7;
    const rng = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    let state = nextRound(null, new Set(), rng);
    const categories = new Set<string>();
    for (let index = 0; index < 300; index += 1) {
      const round: Round = state.round;
      expect(round.a.id).not.toBe(round.b.id);
      expect(categoryOf(round.a.id)).toBe(round.categoryId);
      expect(categoryOf(round.b.id)).toBe(round.categoryId);
      categories.add(round.categoryId);
      state = nextRound({ round, winner: getWinner(round) }, state.used, rng);
    }
    expect(categories.size).toBe(CATEGORIES.length);
  });
});
