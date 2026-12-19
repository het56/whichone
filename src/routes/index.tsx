import { createFileRoute } from "@tanstack/react-router";

import WhichIsBigger from "@/components/WhichIsBigger";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Which Is Bigger? — The Higher or Lower Trivia Game" },
      {
        name: "description",
        content: "Tap the bigger one: countries, mountains, animals, planets, companies and price tags. Build a streak, earn a rank and challenge your friends. Free, no login.",
      },
      { property: "og:title", content: "Which Is Bigger? — Can You Beat My Streak?" },
      {
        property: "og:description",
        content: "A fast higher-or-lower trivia game. One wrong tap ends your streak. How far can you go?",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <WhichIsBigger />;
}
