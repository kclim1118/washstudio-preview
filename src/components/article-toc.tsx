"use client";

import { type MouseEvent } from "react";
import type { TocItem } from "@/lib/markdown";

export default function ArticleToc({ items }: { items: TocItem[] }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    // Let the browser handle new-tab / new-window clicks as usual.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const lenis = (window as unknown as {
      __lenis?: { scrollTo: (el: Element, opts: { duration: number }) => void };
    }).__lenis;
    if (lenis) {
      // Lenis respects the heading's scroll-mt-28, so it clears the fixed header.
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={(event) => handleClick(event, item.id)}
            className="text-[14px] leading-snug text-muted hover:text-navy"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
