import { useSyncExternalStore } from "react";

/** Injected by `next.config.ts` when the app is built. */
const BUILD_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR);

const noopSubscribe = () => () => {};

/**
 * Calendar year from the visitor's clock. Prerendered HTML uses the build
 * year, and hydration swaps in the live value without a mismatch warning.
 */
export default function useCurrentYear(): number {
  return useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
}
