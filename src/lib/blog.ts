export interface BlogSource {
  title: string;
  publisher: string;
  url: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  description: string;
  readingTime: string;
  sections: BlogSection[];
  sources: BlogSource[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "france-time-zones",
    category: "Geography",
    title: "Why France Has More Time Zones Than Russia",
    description:
      "France spans 12 time zones when its overseas territories are counted. Learn why mainland France uses just one, while Russia spans 11.",
    readingTime: "3 min read",
    sections: [
      {
        heading: "The short answer depends on what you count",
        paragraphs: [
          "France is often said to have more time zones than Russia, but that comparison includes France's overseas territories. Mainland France uses one time zone. Its overseas departments and collectivities are spread across the Atlantic, Pacific, Caribbean, and Indian oceans.",
          "Counting those territories gives France 12 local time zones. Russia, despite stretching across a vast continuous area of northern Eurasia, spans 11. So France wins the quiz question by total time zones across all its territories—not because Paris and mainland France cover a dozen zones.",
        ],
      },
      {
        heading: "A geography fact with a definition attached",
        paragraphs: [
          "This is a good example of why trivia comparisons need a clear definition. If the question means metropolitan France alone, the answer is different. If it means the whole country, including overseas territories, France has the larger count.",
          "When comparing surprising facts, check what each number includes. A small phrase such as “including dependencies” can completely change the answer.",
        ],
      },
    ],
    sources: [
      {
        title: "Which Country Has the Most Time Zones?",
        publisher: "timeanddate.com",
        url: "https://www.timeanddate.com/time/country-with-the-most-time-zones.html",
      },
    ],
  },
  {
    slug: "papua-new-guinea-languages",
    category: "Languages",
    title: "What Does “840 Languages” in Papua New Guinea Really Mean?",
    description:
      "Ethnologue lists 840 living indigenous languages in Papua New Guinea. Here is what that figure counts—and what it does not.",
    readingTime: "3 min read",
    sections: [
      {
        heading: "A remarkable number, carefully defined",
        paragraphs: [
          "Ethnologue's country profile lists 840 living indigenous languages in Papua New Guinea. It separately identifies three living non-indigenous languages established in the country, so 840 is not a count of every language present.",
          "The figure also does not mean that every person speaks hundreds of languages. It is an inventory of distinct languages associated with the country, not a measure of how many any one person uses.",
        ],
      },
      {
        heading: "Why language counts can vary",
        paragraphs: [
          "There is no simple universal test that turns every speech variety into either a language or a dialect. Classification methods and new documentation can affect inventories, so language totals are best treated as sourced estimates rather than timeless exact counts.",
          "For a quiz comparison, stating the source and what it counts makes the fact more useful. In this case, the precise claim is that Ethnologue lists 840 living indigenous languages for Papua New Guinea.",
        ],
      },
    ],
    sources: [
      {
        title: "Papua New Guinea: Languages",
        publisher: "Ethnologue",
        url: "https://www.ethnologue.com/country/PG/",
      },
    ],
  },
  {
    slug: "trees-vs-milky-way-stars",
    category: "Nature & Space",
    title: "Are There More Trees on Earth Than Stars in the Milky Way?",
    description:
      "A global tree study estimated about 3 trillion trees, while NASA estimates 100–400 billion Milky Way stars. Both numbers are estimates, not headcounts.",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Two enormous estimates",
        paragraphs: [
          "A 2015 study in Nature estimated about 3.04 trillion trees on Earth. The researchers built their global estimate from hundreds of thousands of ground-sourced tree-density measurements and spatial data.",
          "NASA says the Milky Way probably contains 100 to 400 billion stars. Comparing the estimates, Earth may have roughly 8 to 30 times as many trees as the Milky Way has stars.",
        ],
      },
      {
        heading: "Why the answer is still an estimate",
        paragraphs: [
          "Nobody counted every tree or star one by one. The tree total is extrapolated from measurements of tree density across the planet; the stellar total is an astronomical estimate for a galaxy we observe from within.",
          "The comparison is fun because it puts two very different kinds of scale side by side. It is also a reminder to keep the word “estimated” attached to very large numbers.",
        ],
      },
    ],
    sources: [
      {
        title: "Mapping tree density at a global scale",
        publisher: "Nature",
        url: "https://www.nature.com/articles/nature14967",
      },
      {
        title: "Our Milky Way Galaxy: How Big is Space?",
        publisher: "NASA Science",
        url: "https://science.nasa.gov/universe/exoplanets/our-milky-way-galaxy-how-big-is-space/",
      },
    ],
  },
];
