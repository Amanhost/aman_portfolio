export default function PageLoader() {
  return (
    <div
      className="min-h-screen bg-brand-bg flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex gap-2" aria-hidden="true">
        <span className="w-3 h-3 rounded-full bg-emerald-500 animate-bounce [animation-delay:0ms]" />
        <span className="w-3 h-3 rounded-full bg-teal-500 animate-bounce [animation-delay:150ms]" />
        <span className="w-3 h-3 rounded-full bg-cyan-500 animate-bounce [animation-delay:300ms]" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
