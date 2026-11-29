"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

const NEWSLETTER_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;

    if (!NEWSLETTER_ENDPOINT) {
      setStatus("Newsletter signup isn't available yet. Please check back soon.");
      return;
    }

    setLoading(true);
    setStatus("");
    try {
      const response = await fetch(NEWSLETTER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus("Subscribed successfully!");
        setEmail("");
      } else {
        setStatus("Subscription failed. Try again.");
      }
    } catch {
      setStatus("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-describedby="newsletter-description"
          required
          className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-white placeholder:text-fg-subtle transition-colors focus:border-emerald-400/50 focus:outline-hidden"
        />
        <button
          type="submit"
          disabled={loading}
          className={cn(
            "rounded-xl px-6 py-3 font-semibold transition-[box-shadow,background-color] duration-300",
            loading
              ? "cursor-not-allowed bg-white/10 text-fg-muted"
              : "bg-linear-to-r from-emerald-400 to-teal-400 text-ink-950 hover:shadow-[0_10px_30px_-10px_rgba(16,185,129,0.8)]",
          )}
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      <p className="mt-3 text-sm text-fg-muted empty:mt-0" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
