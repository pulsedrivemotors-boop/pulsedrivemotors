/** Heartbeat line between sections; draws itself as it is scrolled through the screen. */
export default function PulseDivider() {
  return (
    <div aria-hidden className="max-w-7xl mx-auto px-4 sm:px-6">
      <svg viewBox="0 0 1200 60" className="pulse-divider w-full h-8 sm:h-14" preserveAspectRatio="none" fill="none">
        <polyline
          pathLength={1}
          points="0,30 520,30 540,20 556,30 572,30 584,4 602,56 618,14 630,30 650,30 668,22 684,30 1200,30"
          stroke="#84cc16" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
