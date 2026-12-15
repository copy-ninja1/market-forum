import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll position when the route changes (ignoring in-page hash links),
 * matching native app navigation behavior.
 */
export function useScrollToTop(): void {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [hash, pathname]);
}
