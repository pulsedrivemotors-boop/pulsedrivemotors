"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Where the block comes in from. */
  from?: "up" | "left" | "right" | "scale";
  /** Position in a row: each step starts a little later than the one before. */
  step?: number;
  /** Already on screen at page load: animate with CSS only, without waiting for JS. */
  eager?: boolean;
  className?: string;
}

/**
 * Slides its children in the first time they are scrolled into view.
 * The content is always in the HTML; globals.css only hides it when scripts run
 * and the visitor has not asked for reduced motion.
 */
export default function Reveal({ children, from = "up", step = 0, eager = false, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <div
      ref={ref}
      data-from={from}
      className={`${eager ? "rise" : "reveal"} ${className}`}
      style={{ "--step": step } as CSSProperties}
    >
      {children}
    </div>
  );
}
