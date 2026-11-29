/** Fixed, site-wide backdrop: a slowly drifting gradient mesh over a faint grid. Pure CSS. */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-900" aria-hidden="true">
      <div className="absolute -left-[20%] -top-[25%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.13),transparent_62%)] animate-drift" />
      <div className="absolute -right-[25%] top-[10%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.08),transparent_62%)] animate-drift [animation-delay:-9s] [animation-direction:reverse]" />
      <div className="absolute -bottom-[30%] left-[20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.08),transparent_60%)] animate-drift [animation-delay:-17s]" />
      <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(4,6,11,0.7))]" />
    </div>
  );
}
