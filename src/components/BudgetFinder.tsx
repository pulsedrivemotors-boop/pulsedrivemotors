"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CarFront, ChevronRight } from "lucide-react";
import { loanFor, monthlyPayment, PAYMENT_TERMS } from "@/lib/payment";

export interface BudgetCar {
  id: string;
  name: string;
  price: number;
  photo: string | null;
}

const DOWN_OPTIONS = [0, 1000, 2000, 5000];
const MAX_TILES = 8;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Cards glide to their new place when the list changes, and new ones pop in. */
function useGlide(order: string) {
  const ref = useRef<HTMLDivElement>(null);
  const places = useRef(new Map<string, { x: number; y: number }>());

  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = places.current.size === 0;
    const now = new Map<string, { x: number; y: number }>();
    for (const el of grid.querySelectorAll<HTMLElement>("[data-tile]")) {
      const id = el.dataset.tile!;
      const place = { x: el.offsetLeft, y: el.offsetTop };
      now.set(id, place);
      if (first || calm) continue;
      const before = places.current.get(id);
      if (!before) {
        el.animate([{ opacity: 0, transform: "scale(0.85)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: EASE });
      } else if (before.x !== place.x || before.y !== place.y) {
        el.animate([{ transform: `translate(${before.x - place.x}px, ${before.y - place.y}px)` }, { transform: "none" }], { duration: 450, easing: EASE });
      }
    }
    places.current = now;
  }, [order]);

  return ref;
}

export default function BudgetFinder({ cars }: { cars: BudgetCar[] }) {
  // Best car the budget allows comes first
  const sorted = useMemo(() => [...cars].sort((a, b) => b.price - a.price), [cars]);
  const payments = sorted.map((c) => monthlyPayment(c.price));
  const min = Math.floor(Math.min(...payments) / 10) * 10;
  const max = Math.ceil(Math.max(...payments) / 10) * 10;

  const [budget, setBudget] = useState(() => Math.round((min + max) / 20) * 10);
  const [down, setDown] = useState(0);

  const fits = sorted.filter((c) => monthlyPayment(c.price - down) <= budget);
  const tiles = fits.slice(0, MAX_TILES);
  const gridRef = useGlide(tiles.map((c) => c.id).join());
  const maxPrice = Math.floor(loanFor(budget) + down);

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-8 lg:gap-10 items-start">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">What can you spend a month?</h2>
        <p className="text-gray-400 text-sm mb-6">Drag the slider and see which cars on our lot fit.</p>

        <label htmlFor="budget" className="sr-only">Monthly budget</label>
        <p className="text-6xl font-black text-lime-400 tabular-nums">
          ${budget}<span className="text-xl text-gray-400 font-medium"> / month</span>
        </p>
        <input
          id="budget"
          type="range"
          min={min}
          max={max}
          step={5}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          aria-valuetext={`$${budget} a month, ${fits.length} cars`}
          className="w-full h-8 mt-3 accent-lime-500 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500"><span>${min}</span><span>${max}</span></div>

        <fieldset className="mt-5">
          <legend className="text-gray-400 text-sm mb-2">Down payment</legend>
          <div className="grid grid-cols-4 gap-2">
            {DOWN_OPTIONS.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={down === d}
                onClick={() => setDown(d)}
                className={`py-2.5 rounded-lg text-sm font-medium transition-colors ${down === d ? "bg-lime-500 text-black" : "bg-white/5 text-gray-300 hover:bg-white/10"}`}
              >
                ${d.toLocaleString("en-CA")}
              </button>
            ))}
          </div>
        </fieldset>
        <Link href="/financing" className="mt-6 flex items-center justify-center bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3.5 rounded-xl transition-colors">
          Get Pre-Approved
        </Link>
        <p className="text-gray-500 text-xs mt-3">{PAYMENT_TERMS}</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4 min-h-6">
          <p aria-live="polite" className="text-white font-semibold">
            {fits.length} of {cars.length} cars fit
          </p>
          {fits.length > 0 && (
            <Link href={`/inventory?maxPrice=${maxPrice}`} className="flex items-center gap-1 text-lime-400 hover:text-lime-300 text-sm font-medium transition-colors">
              See {fits.length > 1 ? "all " : ""}{fits.length} <ChevronRight size={16} />
            </Link>
          )}
        </div>
        {/* The height is held so the page below does not jump while the slider moves */}
        <div ref={gridRef} className="relative grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 content-start min-h-[420px]">
          {tiles.map((c) => (
            <Link
              key={c.id}
              data-tile={c.id}
              href={`/inventory/${c.id}`}
              className="group bg-gray-900 border border-white/10 hover:border-lime-500/60 rounded-xl overflow-hidden transition-colors"
            >
              <span className="relative block aspect-[4/3] bg-gray-800 overflow-hidden">
                {c.photo ? (
                  <Image src={c.photo} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 640px) 50vw, 240px" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-gray-600"><CarFront size={36} /></span>
                )}
              </span>
              <span className="block p-3">
                <span className="block text-white text-sm font-semibold leading-snug">{c.name}</span>
                <span className="block mt-1 text-lime-400 font-bold tabular-nums">≈ ${Math.ceil(monthlyPayment(c.price - down))}/mo</span>
                <span className="block text-gray-500 text-xs">${c.price.toLocaleString("en-CA")} + taxes</span>
              </span>
            </Link>
          ))}
          {fits.length === 0 && (
            <p className="col-span-full text-gray-400 py-16 text-center">
              Nothing fits this budget yet. Try a larger down payment, or <Link href="/contact" className="text-lime-400 underline">ask us</Link> what is coming in.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
