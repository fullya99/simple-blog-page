"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export function KeyboardNav() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't trigger when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      switch (e.key) {
        case "/": {
          e.preventDefault();
          // Focus search input on explore page, or navigate to explore
          if (pathname === "/explore") {
            const searchInput = document.querySelector<HTMLInputElement>(
              'input[aria-label="Rechercher un article"]'
            );
            searchInput?.focus();
          } else {
            router.push("/explore");
          }
          break;
        }
        case "j":
        case "k": {
          // Navigate between article cards
          const cards = Array.from(
            document.querySelectorAll<HTMLAnchorElement>('a[href^="/articles/"]')
          );
          if (cards.length === 0) return;

          const currentFocus = document.activeElement as HTMLElement;
          const currentIdx = cards.indexOf(currentFocus as HTMLAnchorElement);

          let nextIdx: number;
          if (e.key === "j") {
            nextIdx = currentIdx < cards.length - 1 ? currentIdx + 1 : 0;
          } else {
            nextIdx = currentIdx > 0 ? currentIdx - 1 : cards.length - 1;
          }

          cards[nextIdx]?.focus();
          break;
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [router, pathname]);

  return null;
}
