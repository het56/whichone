import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { BookOpen, Home, Mail, Scale } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route supplies its own social title and description.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Which Is Bigger?" },
      { name: "description", content: "A fast, free higher-or-lower trivia game." },
      { name: "author", content: "Which Is Bigger?" },
      { name: "theme-color", content: "#eef36a" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        // Readable cross-origin so the share image can embed these fonts.
        crossOrigin: "anonymous",
        href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          data-collect-dnt="true"
          async
          src="https://scripts.simpleanalyticscdn.com/latest.js"
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <header className="bg-transparent">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-3 sm:px-8">
          <Link to="/" reloadDocument className="flex shrink-0 items-center gap-2 font-display text-sm uppercase sm:text-base">
            <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground bg-primary shadow-brutal-sm">
              <Scale className="h-6 w-6" />
            </span>
            <span className="hidden whitespace-nowrap sm:inline">Which Is Bigger?</span>
          </Link>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <Link
              to="/"
              reloadDocument
              activeOptions={{ exact: true }}
              aria-label="Home"
              className="brutal-button flex items-center gap-2 whitespace-nowrap rounded-md border-2 border-foreground px-2 py-2 font-display text-xs uppercase sm:px-3 sm:text-sm"
              activeProps={{ className: "bg-primary" }}
              inactiveProps={{ className: "bg-background" }}
            >
              <Home className="h-4 w-4 shrink-0" /> <span className="hidden sm:inline">Home</span>
            </Link>
            <Link
              to="/contact"
              aria-label="Contact Us"
              className="brutal-button flex items-center gap-2 whitespace-nowrap rounded-md border-2 border-foreground px-2 py-2 font-display text-xs uppercase sm:px-3 sm:text-sm"
              activeProps={{ className: "bg-primary" }}
              inactiveProps={{ className: "bg-background" }}
            >
              <Mail className="h-4 w-4 shrink-0" /> <span className="hidden sm:inline">Contact Us</span>
            </Link>
            <Link
              to="/blog"
              aria-label="Blog"
              className="brutal-button flex items-center gap-2 whitespace-nowrap rounded-md border-2 border-foreground px-2 py-2 font-display text-xs uppercase sm:px-3 sm:text-sm"
              activeProps={{ className: "bg-primary" }}
              inactiveProps={{ className: "bg-background" }}
            >
              <BookOpen className="h-4 w-4 shrink-0" /> <span className="hidden sm:inline">Blog</span>
            </Link>
          </div>
        </nav>
      </header>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:flex-row sm:px-8">
        <span className="flex items-center gap-2">
          <Scale className="h-4 w-4" /> Free to play · Made for curious humans
        </span>
        <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
          Privacy Policy
        </Link>
      </footer>
    </QueryClientProvider>
  );
}
