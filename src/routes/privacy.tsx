import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, LockKeyhole } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Which Is Bigger?" },
      {
        name: "description",
        content:
          "Learn what Which Is Bigger? stores, how the contact form and external services work, and how to manage your data.",
      },
      { property: "og:title", content: "Privacy Policy | Which Is Bigger?" },
      {
        property: "og:description",
        content: "How Which Is Bigger? handles browser storage, contact messages, and third-party services.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="paper-grid min-h-screen px-4 py-8 sm:px-8 sm:py-14">
      <article className="mx-auto max-w-3xl rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal sm:p-9">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to the game
        </Link>

        <header className="mt-7 border-b-2 border-dashed border-foreground/30 pb-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase">
            <LockKeyhole className="h-4 w-4" /> Your information
          </div>
          <h1 className="font-display text-4xl uppercase sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            This page explains what information Which Is Bigger? uses and what happens when you contact us or use optional sharing features.
          </p>
        </header>

        <div className="space-y-8 py-7 text-base leading-relaxed">
          <section>
            <h2 className="font-display text-xl uppercase">Game data and browser storage</h2>
            <p className="mt-3">
              You can play without creating an account. Your current answers and score are held in the browser while you play. Your best score is saved in your browser&apos;s local storage so it can be shown when you return; it is not sent to us by the game. You can remove it by clearing this site&apos;s browser storage.
            </p>
            <p className="mt-3">
              The app code does not use advertising or analytics tracking. The game uses local storage for your best score rather than a tracking cookie.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl uppercase">Contact form</h2>
            <p className="mt-3">
              If you use the Contact Us form, the name, email address, and message you enter are submitted to FormSubmit, which processes the form and forwards the message to us. Please do not include sensitive information. FormSubmit handles submitted information under its own{" "}
              <a
                href="https://formsubmit.co/privacy.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-bold underline underline-offset-4"
              >
                privacy policy <ExternalLink className="inline h-3.5 w-3.5" />
              </a>
              .
            </p>
            <p className="mt-3">
              To ask about or request deletion of a message you sent, please use our{" "}
              <Link to="/contact" className="font-bold underline underline-offset-4">
                Contact Us page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl uppercase">Third-party services and sharing</h2>
            <p className="mt-3">
              The site loads fonts from Google Fonts. When your browser requests those fonts, Google may receive standard connection information. You can read{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
                className="font-bold underline underline-offset-4"
              >
                Google&apos;s Privacy Policy <ExternalLink className="inline h-3.5 w-3.5" />
              </a>
              .
            </p>
            <p className="mt-3">
              If you choose to share your result, your browser&apos;s share or clipboard feature handles the text and link you choose to share. We do not receive a copy of that action through the game.
            </p>
            <p className="mt-3">
              When the site is opened in the Lovable editor preview, editor-provided error-reporting tools may receive technical details about runtime errors. The app forwards errors only when those preview tools are available.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl uppercase">Questions</h2>
            <p className="mt-3">
              For privacy questions, contact us through the{" "}
              <Link to="/contact" className="font-bold underline underline-offset-4">
                Contact Us page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
