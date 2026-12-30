"use client";

import { useEffect, useRef } from "react";

/** Reading progress along the bottom edge of the header, led by a heartbeat. */
export default function ScrollPulse() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty("--progress", progress.toFixed(4));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="scroll-pulse">
      <div className="scroll-pulse-line" />
      <svg className="scroll-pulse-beat" width="44" height="24" viewBox="0 0 44 24" fill="none">
        <polyline points="0,12 12,12 17,3 23,21 28,6 32,12 44,12" stroke="#a3e635" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
