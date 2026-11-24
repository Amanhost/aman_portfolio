import useMediaQuery from "./useMediaQuery";

export default function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
