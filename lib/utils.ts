/** Joins truthy class names into a single `className` string. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Height of the fixed header, so anchored sections aren't hidden behind it. */
export const HEADER_OFFSET = 80;

/** Smoothly scrolls to an in-page `#anchor`, honouring reduced-motion. Returns false if not found. */
export function scrollToAnchor(hash: string): boolean {
  const target = document.querySelector(hash);
  if (!target) return false;
  const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  return true;
}
