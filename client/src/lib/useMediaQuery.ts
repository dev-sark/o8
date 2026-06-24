import { useEffect, useState } from "react";

/** Shared breakpoint: phones / small tablets. */
export const MOBILE_QUERY = "(max-width: 760px)";

/**
 * Subscribe to a CSS media query. Lets inline-styled components branch on
 * viewport size (inline styles can't express media queries themselves).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}
