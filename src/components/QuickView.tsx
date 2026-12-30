"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, Eye, Phone } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { PHONE_PRIMARY } from "@/lib/contact";
import { monthlyPayment, PAYMENT_TERMS } from "@/lib/payment";
import Sheet from "@/components/Sheet";

/** Button on a vehicle card that slides out the car's details without leaving the list. */
export default function QuickView({ vehicle: v }: { vehicle: Vehicle }) {
  const [open, setOpen] = useState(false);
  // The panel is only built once asked for, and then kept so it can slide back out
  const [used, setUsed] = useState(false);

  const name = `${v.year} ${v.make} ${v.model}`;
  const price = v.discountPrice || v.price;
  const specs = [
    ["Mileage", `${v.odometer.toLocaleString("en-CA")} km`],
    ["Drivetrain", v.drivetrain],
    ["Fuel", v.fuelType],
    ["Transmission", v.transmission],
    ["Engine", v.engine],
    ["Seats", String(v.seats)],
  ].filter(([, value]) => value);

  return (
    <>
      <button
        type="button"
        aria-label={`Quick view: ${name}`}
        onClick={() => { setUsed(true); setOpen(true); }}
        className="absolute right-3 top-[172px] z-10 flex items-center gap-1.5 h-10 px-3 rounded-full bg-black/80 border border-lime-500/50 text-white text-xs font-semibold hover:bg-lime-500 hover:text-black transition-all lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0"
      >
        <Eye size={15} /> Quick view
      </button>

      {used && (
        <Sheet
          open={open}
          onClose={() => setOpen(false)}
          title={name}
          side="right"
          wide
          footer={
            <div className="grid grid-cols-2 gap-2">
              <a href={PHONE_PRIMARY.href} className="flex items-center justify-center gap-2 bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 rounded-lg transition-colors">
                <Phone size={17} /> Call Now
              </a>
              <Link
                href={`/contact?type=testdrive&vehicle=${encodeURIComponent(`${name} ${v.trim}`.trim())}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium py-3 rounded-lg border border-white/20 transition-colors"
              >
                <CalendarCheck size={17} /> Test Drive
              </Link>
            </div>
          }
        >
          {v.photos.length > 0 && (
            <div tabIndex={0} aria-label="Photos" className="sheet-item flex gap-2 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 pb-2 scroll-px-5">
              {v.photos.map((photo, i) => (
                <div key={photo} className={`relative flex-none aspect-[4/3] rounded-xl overflow-hidden bg-gray-800 snap-start ${v.photos.length > 1 ? "w-[88%]" : "w-full"}`}>
                  <Image src={photo} alt={`${name}, photo ${i + 1} of ${v.photos.length}`} fill className="object-cover" sizes="(max-width: 520px) 90vw, 440px" />
                </div>
              ))}
            </div>
          )}

          <div className="sheet-item mt-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-3xl font-black text-lime-400">${price.toLocaleString("en-CA")}</p>
              {v.discountPrice ? <p className="text-gray-500 text-sm line-through">${v.price.toLocaleString("en-CA")}</p> : null}
              <p className="text-gray-500 text-xs mt-0.5">+ applicable taxes</p>
            </div>
            {price > 0 && (
              <div className="text-right">
                <p className="text-white text-xl font-bold">≈ ${Math.ceil(monthlyPayment(price))}<span className="text-gray-400 text-sm font-normal"> / month</span></p>
                <Link href="/financing" onClick={() => setOpen(false)} className="text-lime-400 hover:text-lime-300 text-sm">Get pre-approved</Link>
              </div>
            )}
          </div>

          <dl className="sheet-item mt-5 grid grid-cols-2 gap-x-6 border-t border-white/10">
            {specs.map(([label, value]) => (
              <div key={label} className="border-b border-white/10 py-2.5">
                <dt className="text-gray-500 text-xs">{label}</dt>
                <dd className="text-white text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          {v.features.length > 0 && (
            <p className="sheet-item mt-4 text-gray-300 text-sm leading-relaxed">{v.features.join(" · ")}</p>
          )}
          {v.description && <p className="sheet-item mt-3 text-gray-400 text-sm leading-relaxed line-clamp-5">{v.description}</p>}

          <Link href={`/inventory/${v.id}`} onClick={() => setOpen(false)} className="sheet-item mt-5 block text-center rounded-lg border border-lime-500/40 text-lime-400 hover:bg-lime-500/10 font-medium py-3 transition-colors">
            Full details and all photos
          </Link>
          {price > 0 && <p className="text-gray-600 text-xs mt-4">{PAYMENT_TERMS}</p>}
        </Sheet>
      )}
    </>
  );
}
