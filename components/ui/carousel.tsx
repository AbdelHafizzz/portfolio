"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "./icon";

export function Carousel({
  items,
  itemClassName = "",
  labels,
  ariaLabel,
  showBullets = true,
}: {
  items: ReactNode[];
  itemClassName?: string;
  labels: { previous: string; next: string; slide: string };
  ariaLabel?: string;
  showBullets?: boolean;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [overflowing, setOverflowing] = useState(false);

  const scrollToIndex = useCallback((index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const child = rail.children[index] as HTMLElement | undefined;
    if (!child) return;

    const railRect = rail.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const target = rail.scrollLeft + (childRect.left - railRect.left);

    // Chrome/Safari swallow `scrollTo({ behavior: "smooth" })` on a
    // scroll-snap container when it's partially off-screen. Temporarily
    // disable snap, perform the smooth scroll, then restore it.
    const previousSnap = rail.style.scrollSnapType;
    rail.style.scrollSnapType = "none";
    rail.scrollTo({ left: target, behavior: "smooth" });
    window.setTimeout(() => {
      rail.style.scrollSnapType = previousSnap;
    }, 600);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const next = Math.min(
        items.length - 1,
        Math.max(0, active + direction),
      );
      setActive(next);
      scrollToIndex(next);
    },
    [active, items.length, scrollToIndex],
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const children = Array.from(rail.children) as HTMLElement[];
        let closest = 0;
        let min = Infinity;
        for (let i = 0; i < children.length; i++) {
          const distance = Math.abs(
            children[i].offsetLeft - rail.offsetLeft - rail.scrollLeft,
          );
          if (distance < min) {
            min = distance;
            closest = i;
          }
        }
        setActive(closest);
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      rail.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const check = () =>
      setOverflowing(rail.scrollWidth - rail.clientWidth > 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(rail);
    for (const child of Array.from(rail.children)) {
      observer.observe(child);
    }
    return () => observer.disconnect();
  }, [items.length]);

  const renderBullets = showBullets;
  const renderArrows = overflowing;
  const renderControls = renderBullets || renderArrows;

  return (
    <div className="relative" aria-roledescription="carousel" aria-label={ariaLabel}>
      <ul
        ref={railRef}
        className="snap-rail no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 sm:-mx-8 sm:px-8"
      >
        {items.map((item, i) => (
          <li
            key={i}
            className={`shrink-0 ${itemClassName}`}
            aria-roledescription="slide"
            aria-label={`${labels.slide} ${i + 1} / ${items.length}`}
          >
            {item}
          </li>
        ))}
      </ul>

      {renderControls && (
        <div className="mt-6 flex items-center justify-between gap-4">
          {renderBullets ? (
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {items.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-accent" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
          ) : (
            <span />
          )}
          {renderArrows && (
            <div dir="ltr" className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={labels.previous}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/40 hover:shadow-md hover:shadow-black/10 disabled:pointer-events-none disabled:opacity-40"
                disabled={active === 0}
              >
                <Icon
                  name="arrow-left"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={labels.next}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/40 hover:shadow-md hover:shadow-black/10 disabled:pointer-events-none disabled:opacity-40"
                disabled={active === items.length - 1}
              >
                <Icon
                  name="arrow-right"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
