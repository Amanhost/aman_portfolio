"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-[var(--header-h)] text-center">
      <div className="absolute inset-0 bg-grid mask-radial opacity-50" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-red-500/10 blur-[110px]" aria-hidden="true" />

      <div className="relative max-w-lg" role="alert">
        <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          Something went <span className="gradient-text">wrong</span>
        </h1>
        <p className="mt-4 text-fg-muted">An unexpected error occurred while loading this page. Please try again.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="rounded-xl bg-linear-to-r from-emerald-400 to-teal-400 px-6 py-3 font-semibold text-ink-950 transition-shadow hover:shadow-[0_10px_30px_-10px_rgba(16,185,129,0.8)]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-white/10 px-6 py-3 font-medium text-fg transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
