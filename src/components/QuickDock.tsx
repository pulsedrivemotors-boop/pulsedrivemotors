"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, CalendarCheck, CreditCard, Phone, RefreshCcw } from "lucide-react";
import { PHONE_PRIMARY } from "@/lib/contact";

const SHOW_AFTER = 600; // px scrolled

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const LINKS = [
  { href: "/contact", label: "Book a Test Drive", icon: CalendarCheck },
  { href: "/financing", label: "Get Pre-Approved", icon: CreditCard },
  { href: "/trade-in", label: "Value My Trade-In", icon: RefreshCcw },
];

/**
 * Desktop shortcuts that slide out from the right edge once the visitor is into the page.
 * Hidden below 1400px, where there is no free margin and they would cover the content.
 */
export default function QuickDock() {
  const shown = useSyncExternalStore(subscribe, () => window.scrollY > SHOW_AFTER, () => false);
  return (
    <nav aria-label="Quick contact" data-shown={shown || undefined} className="dock hidden min-[1400px]:flex">
      <a href={PHONE_PRIMARY.href} aria-label={`Call ${PHONE_PRIMARY.display}`} className="dock-item dock-item-primary">
        <span className="dock-label">{PHONE_PRIMARY.display}</span>
        <span className="dock-icon"><Phone size={18} /></span>
      </a>
      {LINKS.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-label={label} className="dock-item">
          <span className="dock-label">{label}</span>
          <span className="dock-icon"><Icon size={18} /></span>
        </Link>
      ))}
      <button
        type="button"
        aria-label="Back to top"
        className="dock-item"
        onClick={() => {
          const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
        }}
      >
        <span className="dock-label">Back to top</span>
        <span className="dock-icon"><ArrowUp size={18} /></span>
      </button>
    </nav>
  );
}
