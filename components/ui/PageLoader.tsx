/** Route-level loading screen: a monogram inside a spinning gradient ring. */
export default function PageLoader() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center" role="status" aria-live="polite">
      <div className="relative flex h-20 w-20 items-center justify-center" aria-hidden="true">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-white/[0.06] border-t-emerald-400 border-r-cyan-400 [animation-duration:900ms]" />
        <span className="absolute inset-3 rounded-full bg-emerald-500/20 blur-xl" />
        <span className="relative font-display text-lg font-bold text-white">AP</span>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
