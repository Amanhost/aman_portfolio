"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-bg px-6 text-center"
    >
      <div className="orb orb-emerald -left-32 -top-32 h-80 w-80" aria-hidden="true" />

      <div className="relative z-10 max-w-lg" role="alert">
        <h1 className="font-montserrat text-3xl font-bold text-white sm:text-4xl">
          Something went <span className="gradient-text">wrong</span>
        </h1>
        <p className="mt-4 text-neutral-400">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => retry()}
            className="rounded-lg bg-emerald-500 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-600"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-emerald-500 px-6 py-3 font-medium text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-white"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
