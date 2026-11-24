import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-bg px-6 text-center"
    >
      <div className="orb orb-emerald -left-32 -top-32 h-80 w-80" aria-hidden="true" />
      <div className="orb orb-teal -bottom-32 -right-32 h-72 w-72" aria-hidden="true" />

      <div className="relative z-10 max-w-lg">
        <p className="font-montserrat text-7xl font-bold gradient-text">404</p>
        <h1 className="mt-6 font-montserrat text-3xl font-bold text-white sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-neutral-400">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-emerald-500 px-6 py-3 font-medium text-white transition-colors hover:bg-emerald-600"
          >
            Back to home
          </Link>
          <Link
            href="/resume"
            className="rounded-lg border border-emerald-500 px-6 py-3 font-medium text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-white"
          >
            View resume
          </Link>
        </div>
      </div>
    </main>
  );
}
