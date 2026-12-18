"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const arrow =
  "inline-flex h-12 w-12 items-center justify-center bg-theme-dark text-theme-cream transition-colors hover:bg-theme-ink disabled:cursor-default disabled:bg-theme-dark/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-dark focus-visible:ring-offset-2";

/**
 * Cards as one sideways row: scroll-snap cards, the next card peeking in from
 * the edge, arrows that move one card, and a filled bar for how far along the
 * row you are. Swipe, scroll or tab through it; without script it is still a
 * plain scrolling row. Each child is one card.
 */
export function CardCarousel({
  children,
  label,
  cardClassName = "w-[78%] sm:w-[44%] lg:w-[calc((100%-2rem)/3.25)]",
}: {
  children: React.ReactNode;
  /** What the row holds, for the arrow labels ("classes"). */
  label: string;
  cardClassName?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
      progress: max > 0 ? el.clientWidth / el.scrollWidth + (el.scrollLeft / max) * (1 - el.clientWidth / el.scrollWidth) : 1,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        onScroll={measure}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {Children.toArray(children).map((child, i) => (
          <li key={i} className={cn("shrink-0 snap-start", cardClassName)}>
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div className="h-1 flex-1 bg-theme-sand" aria-hidden="true">
          <div className="h-full bg-theme-dark transition-[width] duration-300" style={{ width: `${Math.round(state.progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => step(-1)} disabled={state.start} aria-label={`Previous ${label}`}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" className={arrow} onClick={() => step(1)} disabled={state.end} aria-label={`More ${label}`}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Short text slides, one at a time, with arrows and dots. Every slide stays
 * in the HTML; without script the first one shows.
 */
export function TextCarousel({ items, label, tone = "dark" }: { items: string[]; label: string; tone?: "dark" | "light" }) {
  const [active, setActive] = useState(0);
  const go = (n: number) => setActive((i) => (i + n + items.length) % items.length);
  const btn =
    tone === "dark"
      ? "border-theme-dark/40 text-theme-dark hover:bg-theme-dark hover:text-theme-cream focus-visible:ring-theme-dark"
      : "border-theme-cream/50 text-theme-cream hover:bg-theme-cream hover:text-theme-dark focus-visible:ring-theme-cream";
  return (
    <div>
      <ul aria-live="polite" className="grid">
        {items.map((text, i) => (
          <li key={text} hidden={i !== active} aria-label={`${i + 1} of ${items.length}`} className="[grid-area:1/1]">
            <p className="font-serif text-[1.75rem] font-light leading-[1.3] sm:text-[2.125rem]">{text}</p>
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="mt-10 flex items-center gap-5">
          <button
            type="button"
            onClick={() => go(-1)}
            className={cn("inline-flex h-11 w-11 items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", btn)}
            aria-label={`Previous ${label}`}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {items.map((text, i) => (
              <span
                key={text}
                className={cn("h-1.5 w-1.5 rounded-full", tone === "dark" ? "bg-theme-dark" : "bg-theme-cream", i === active ? "" : "opacity-30")}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className={cn("inline-flex h-11 w-11 items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", btn)}
            aria-label={`Next ${label}`}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
