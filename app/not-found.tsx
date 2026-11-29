import type { Metadata } from "next";
import Link from "next/link";
import { primaryNav } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-[var(--header-h)] text-center">
      <div className="absolute inset-0 bg-grid mask-radial opacity-50" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[110px]" aria-hidden="true" />

      <div className="relative max-w-lg">
        <p
          className="font-display text-[8rem] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(52,211,153,0.6)] sm:text-[10rem]"
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">Page not found</h1>
        <p className="mt-4 text-fg-muted">The page you are looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-linear-to-r from-emerald-400 to-teal-400 px-6 py-3 font-semibold text-ink-950 transition-shadow hover:shadow-[0_10px_30px_-10px_rgba(16,185,129,0.8)]"
          >
            Back to home
          </Link>
          <Link
            href="/projects"
            className="rounded-xl border border-white/10 px-6 py-3 font-medium text-fg transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            Browse projects
          </Link>
        </div>
        <nav aria-label="Popular pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs text-fg-subtle">
            {primaryNav.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-emerald-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
