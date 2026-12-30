"use client";

import { useEffect, useRef } from "react";

// Car outline from the tail to the nose, over the roof and under the wheels (980 × 290)
const ROOF =
  "M1.1 197.2C1.1 197.2 0.3 186.4 2.2 181.7C3.8 177.7 8.6 175.7 11.1 172.2C13.8 168.5 16.9 164.5 17.8 160.0C19.1 153.2 16.7 145.8 17.8 138.9C18.7 132.8 21.3 126.7 23.9 121.1C26.1 116.4 31.7 112.9 32.2 107.8C32.7 102.7 26.7 93.3 26.7 93.3C26.7 93.3 40.0 86.7 40.0 86.7C40.0 86.7 37.7 76.9 34.4 73.3C29.6 68.1 16.7 61.1 16.7 61.1C16.7 61.1 36.8 62.1 46.7 62.8C59.5 63.7 72.7 64.8 85.6 66.1C98.8 67.4 112.3 71.6 125.6 70.6C138.5 69.5 151.0 64.0 163.3 60.0C180.0 54.6 196.8 48.0 213.3 42.2C224.3 38.4 235.5 34.1 246.7 31.1C261.2 27.3 276.3 24.2 291.1 21.7C313.0 17.9 335.7 14.5 357.8 12.2C377.9 10.1 398.7 8.9 418.9 8.3C435.4 7.8 452.4 8.1 468.9 8.9C481.8 9.5 495.0 11.1 507.8 12.8C517.0 14.0 526.5 15.7 535.6 17.8C544.8 19.9 554.4 22.3 563.3 25.6C574.6 29.7 586.0 34.6 596.7 40.0C608.0 45.8 619.0 53.0 630.0 59.4C641.0 65.9 652.1 73.0 663.3 78.9C671.3 83.1 679.8 87.1 688.3 90.0C696.4 92.7 704.9 94.6 713.3 95.6C727.9 97.2 743.1 96.7 757.8 97.8C774.3 99.0 791.4 100.3 807.8 102.8C822.6 105.0 837.7 108.6 852.2 112.2C863.4 115.0 874.8 118.3 885.6 122.2C895.9 126.0 906.5 130.2 916.1 135.6C924.9 140.5 932.8 147.6 941.1 153.3C948.7 158.6 957.2 163.1 964.4 168.9C968.7 172.3 973.2 176.2 975.6 181.1C977.8 186.0 977.8 197.2 977.8 197.2";
const FLOOR =
  "M1.1 197.2C1.1 197.2 -0.0 208.5 2.2 213.3C4.7 218.5 9.8 222.2 14.4 225.6C22.7 231.5 31.8 236.9 41.1 241.1C49.9 245.1 59.5 247.8 68.9 250.0C78.8 252.4 89.3 254.0 99.4 255.0C108.0 255.8 116.9 255.4 125.6 255.6C131.0 255.6 136.9 253.8 142.1 255.6C146.1 256.9 148.0 261.7 151.2 264.4C154.4 267.0 158.0 269.5 161.7 271.5C165.4 273.6 169.3 275.4 173.3 276.8C177.2 278.2 181.5 279.3 185.6 280.0C189.8 280.7 194.1 281.1 198.3 281.1C202.5 281.1 206.9 280.7 211.0 280.0C215.2 279.3 219.4 278.2 223.4 276.8C227.3 275.4 231.3 273.6 235.0 271.5C238.6 269.5 242.2 267.0 245.5 264.4C248.7 261.7 250.5 256.6 254.6 255.6C262.0 253.7 270.3 254.5 277.8 256.1C280.3 256.6 280.8 261.2 283.3 261.7C287.4 262.4 291.5 259.7 295.6 259.4C319.7 258.0 344.7 257.1 368.9 256.7C411.0 255.9 454.5 255.8 496.7 255.6C533.3 255.4 571.1 255.4 607.8 255.6C644.4 255.7 682.2 256.4 718.9 256.7C726.6 256.7 734.7 254.7 742.2 256.7C746.1 257.7 747.9 262.6 751.0 265.1C754.2 267.7 757.7 270.0 761.2 272.0C764.8 273.9 768.6 275.7 772.4 277.0C776.3 278.3 780.4 279.4 784.4 280.1C788.4 280.8 792.6 281.1 796.7 281.1C800.7 281.1 804.9 280.8 809.0 280.1C813.0 279.4 817.0 278.3 820.9 277.0C824.7 275.7 828.6 273.9 832.1 272.0C835.7 270.0 839.1 267.7 842.3 265.1C845.5 262.6 847.2 257.5 851.2 256.7C856.6 255.6 862.2 259.4 867.8 260.0C875.1 260.8 882.7 261.9 890.0 261.1C895.8 260.5 900.9 256.2 906.7 255.6C928.6 253.2 973.3 252.2 973.3 252.2C973.3 252.2 977.8 241.1 977.8 241.1C977.8 241.1 967.4 233.7 964.4 228.3C962.6 225.0 962.8 220.1 964.4 216.7C966.4 212.6 971.9 211.0 974.4 207.2C976.4 204.4 977.8 197.2 977.8 197.2";
// The same heartbeat on both sides, mirrored
const BEAT_IN = "M0 80H110L130 62L148 80H170L188 18L214 146L238 40L254 80H290L312 66L330 80H440";
const BEAT_OUT = "M0 80H110L128 66L150 80H186L202 40L226 146L252 18L270 80H292L310 62L330 80H440";

const TRAVEL = 3400; // ms for the light to cross the whole screen
const LEAD = 500; // pause before it sets off
const REST = 1300; // pause before the next one

/** Length on screen; the side lines are stretched, so the SVG's own length is not enough. */
function screenLength(path: SVGPathElement) {
  const m = path.getScreenCTM();
  if (!m) return 0;
  const total = path.getTotalLength();
  let length = 0;
  let last = path.getPointAtLength(0);
  for (let i = 1; i <= 60; i++) {
    const p = path.getPointAtLength((total * i) / 60);
    length += Math.hypot((p.x - last.x) * m.a, (p.y - last.y) * m.d);
    last = p;
  }
  return length;
}

/**
 * Hero backdrop: a heartbeat runs in from the left, splits around the outline of
 * a car, joins again at the nose and leaves to the right.
 */
export default function HeroContour() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let running: Animation[] = [];
    let visible = false;
    let width = 0;

    const stop = () => { running.forEach((a) => a.cancel()); running = []; };

    const start = () => {
      stop();
      const lights = [...root.querySelectorAll<SVGPathElement>("[data-light]")];
      const [beatIn, roof, floor, beatOut] = lights.map(screenLength);
      const around = (roof + floor) / 2;
      const speed = (beatIn + around + beatOut) / TRAVEL; // px per ms
      const total = LEAD + TRAVEL + REST;
      const comet = Math.min(170, window.innerWidth * 0.2);
      const atCar = LEAD + beatIn / speed;
      const atNose = atCar + around / speed;
      // Roof and floor differ in length but take the same time, so both lights meet at the nose
      const legs = [
        { from: LEAD, to: atCar, length: beatIn },
        { from: atCar, to: atNose, length: roof },
        { from: atCar, to: atNose, length: floor },
        { from: atNose, to: LEAD + TRAVEL, length: beatOut },
      ];
      running = legs.map(({ from, to, length }, i) => {
        const dash = comet / length;
        const gone = to + (to - from) * dash;
        lights[i].style.strokeDasharray = `${dash} 4`;
        return lights[i].animate(
          [
            { strokeDashoffset: dash, offset: 0 },
            { strokeDashoffset: dash, offset: from / total },
            { strokeDashoffset: -1, offset: Math.min(1, gone / total) },
            { strokeDashoffset: -1, offset: 1 },
          ],
          { duration: total, iterations: Infinity },
        );
      });
      root.querySelectorAll("[data-body]").forEach((el) => {
        running.push(el.animate(
          [
            { opacity: 0.3, offset: 0 },
            { opacity: 0.3, offset: atCar / total },
            { opacity: 0.75, offset: atNose / total },
            { opacity: 0.3, offset: 1 },
          ],
          { duration: total, iterations: Infinity },
        ));
      });
      root.dataset.running = "";
    };

    // Starts from the beginning every time the hero comes back on screen
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0.2 });
    const resized = new ResizeObserver(([entry]) => {
      if (Math.abs(entry.contentRect.width - width) < 1) return;
      width = entry.contentRect.width;
      if (visible) start();
    });
    seen.observe(root);
    resized.observe(root);
    return () => { seen.disconnect(); resized.disconnect(); stop(); };
  }, []);

  const side = "contour-side absolute top-[67.9%] -translate-y-1/2 h-10 sm:h-16 lg:h-20 xl:h-28 w-[calc((100vw-100%)/2)]";

  return (
    <div
      ref={ref}
      aria-hidden
      className="contour pointer-events-none relative mx-auto mb-7 w-[64vw] aspect-[980/290] sm:absolute sm:-z-10 sm:mb-0 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-[55%] sm:w-[610px] lg:w-[720px] xl:w-[930px]"
    >
      <svg viewBox="0 0 440 160" preserveAspectRatio="none" className={`${side} right-full`}>
        <path d={BEAT_IN} className="contour-line" />
        <path d={BEAT_IN} pathLength={1} data-light className="contour-light" />
      </svg>
      <svg viewBox="0 0 980 290" className="absolute inset-0 w-full h-full overflow-visible">
        <path d={ROOF} data-body className="contour-line contour-body" />
        <path d={FLOOR} data-body className="contour-line contour-body" />
        <path d={ROOF} pathLength={1} data-light className="contour-light" />
        <path d={FLOOR} pathLength={1} data-light className="contour-light" />
      </svg>
      <svg viewBox="0 0 440 160" preserveAspectRatio="none" className={`${side} left-full`}>
        <path d={BEAT_OUT} className="contour-line" />
        <path d={BEAT_OUT} pathLength={1} data-light className="contour-light" />
      </svg>
    </div>
  );
}
