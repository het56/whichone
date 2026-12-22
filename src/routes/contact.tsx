import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Which Is Bigger?" },
      { name: "description", content: "Send a message to the Which Is Bigger? team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const fieldClass = "w-full rounded-md border-2 border-foreground bg-background px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

  return (
    <main className="paper-grid min-h-screen px-4 py-10 sm:px-8 sm:py-16">
      <section className="mx-auto max-w-xl rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal sm:p-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase">
          <Mail className="h-4 w-4" /> Get in touch
        </div>
        <h1 className="font-display text-4xl uppercase sm:text-5xl">Contact Us</h1>
        <p className="mt-3 text-muted-foreground">Have a question or feedback? Send us a message using the form below.</p>
        <form action="https://formsubmit.co/vrajp41112@gmail.com" method="POST" className="mt-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="font-bold">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required className={fieldClass} />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-email" className="font-bold">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-message" className="font-bold">Message</label>
            <textarea id="contact-message" name="message" rows={5} required className={fieldClass} />
          </div>
          <button type="submit" className="brutal-button flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-display uppercase text-accent-foreground">
            Send message <ArrowRight className="h-5 w-5" />
          </button>
        </form>
      </section>
    </main>
  );
}
