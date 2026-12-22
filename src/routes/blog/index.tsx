import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Curious Comparisons & Surprising Facts | Which Is Bigger?" },
      {
        name: "description",
        content:
          "Explore the facts behind surprising comparisons, from time zones and world languages to trees and stars. Read, learn, then play Which Is Bigger?",
      },
      { property: "og:title", content: "Curious Comparisons & Surprising Facts | Which Is Bigger?" },
      {
        property: "og:description",
        content: "Well-sourced explainers about the surprising facts behind our higher-or-lower trivia.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <main className="paper-grid min-h-screen px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase">
            <BookOpen className="h-4 w-4" /> The bigger picture
          </div>
          <h1 className="font-display text-4xl uppercase sm:text-6xl">Curious facts, explained</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Short, sourced stories behind the surprising comparisons in Which Is Bigger? Read the context, check the sources, and take your new knowledge into the game.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 grid gap-5 md:grid-cols-2">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.slug}
              className={`flex flex-col rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal-sm sm:p-7 ${index === 0 ? "md:col-span-2 md:flex-row md:items-center md:gap-8" : ""}`}
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="rounded-full border border-foreground px-2 py-1 text-foreground">{post.category}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl uppercase leading-tight sm:text-3xl">{post.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{post.description}</p>
              </div>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                aria-label={`Read ${post.title}`}
                className="brutal-button mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-3 font-display text-xs uppercase md:shrink-0"
              >
                Read article <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </section>

        <div className="mt-10 text-center">
          <Link
            to="/"
            className="brutal-button inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-display text-sm uppercase text-accent-foreground"
          >
            Play Which Is Bigger? <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
