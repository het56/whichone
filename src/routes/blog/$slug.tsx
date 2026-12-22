import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((entry) => entry.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} | Which Is Bigger? Blog` },
      { name: "description", content: loaderData.description },
      { property: "og:title", content: loaderData.title },
      { property: "og:description", content: loaderData.description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const post = Route.useLoaderData();
  const morePosts = BLOG_POSTS.filter((entry) => entry.slug !== post.slug);

  return (
    <main className="paper-grid min-h-screen px-4 py-8 sm:px-8 sm:py-14">
      <article className="mx-auto max-w-3xl rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal sm:p-9">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        <header className="mt-7 border-b-2 border-dashed border-foreground/30 pb-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <span className="rounded-full border border-foreground px-2 py-1 text-foreground">{post.category}</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl uppercase leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        </header>

        <div className="space-y-8 py-7">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl uppercase sm:text-2xl">{section.heading}</h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed sm:text-lg">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section aria-labelledby="sources-heading" className="border-t-2 border-dashed border-foreground/30 pt-6">
          <h2 id="sources-heading" className="font-display text-lg uppercase">Sources</h2>
          <ul className="mt-3 space-y-2">
            {post.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2 text-sm font-bold underline underline-offset-4 hover:text-muted-foreground"
                >
                  <span>{source.title} <span className="font-normal text-muted-foreground">— {source.publisher}</span></span>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <section aria-labelledby="more-articles-heading" className="mx-auto mt-10 max-w-3xl">
        <h2 id="more-articles-heading" className="font-display text-xl uppercase">More curious comparisons</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {morePosts.map((entry) => (
            <Link
              key={entry.slug}
              to="/blog/$slug"
              params={{ slug: entry.slug }}
              className="brutal-button flex items-center justify-between gap-3 rounded-lg border-2 border-foreground bg-card p-4 font-display text-sm uppercase"
            >
              <span>{entry.title}</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>
          ))}
        </div>
        <div className="mt-7 text-center">
          <Link
            to="/"
            className="brutal-button inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-display text-sm uppercase text-accent-foreground"
          >
            Play the quiz <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
