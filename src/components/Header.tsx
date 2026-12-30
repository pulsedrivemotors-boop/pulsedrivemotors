"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Phone, Menu, ChevronDown, ChevronRight, CarFront, Calculator, CreditCard, RefreshCcw, CalendarCheck, MapPin, Clock } from "lucide-react";
import { PHONE_PRIMARY } from "@/lib/contact";
import { CATEGORIES } from "@/lib/categories";
import ScrollPulse from "@/components/ScrollPulse";
import Sheet from "@/components/Sheet";

const step = (n: number) => ({ "--step": n }) as CSSProperties;

const BROWSE = [
  { href: "/inventory", label: "All Vehicles" },
  { href: "/inventory?type=SUV", label: "SUVs" },
  { href: "/inventory?type=Sedan", label: "Sedans" },
  { href: "/inventory?type=Minivan", label: "Minivans" },
  { href: "/inventory?status=sold", label: "Sold Vehicles" },
];

const FINANCING = [
  { href: "/financing", label: "Apply for Financing", desc: "Pre-approval in minutes", icon: CreditCard },
  { href: "/financing#calculator", label: "Payment Calculator", desc: "Estimate your monthly payment", icon: Calculator },
  { href: "/trade-in", label: "Trade-In Value", desc: "Use your car as a down payment", icon: RefreshCcw },
];

const MOBILE_LINKS = [
  { href: "/inventory", label: "All Inventory" },
  ...CATEGORIES.map((c) => ({ href: `/${c.slug}`, label: c.label, nested: true })),
  { href: "/financing", label: "Financing" },
  { href: "/trade-in", label: "Trade-In" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const navLink = "text-gray-300 hover:text-lime-400 transition-colors text-sm font-medium";
const panel = "bg-gray-950 border border-lime-500/25 rounded-xl shadow-2xl shadow-black";

type MenuId = "inventory" | "financing" | "contact";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Tapping anywhere else closes the open flyout (touch screens have no "hover out")
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  const flyoutProps = (id: MenuId) => ({ id, open: openMenu === id, setOpenMenu });
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-lime-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[60px]">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <svg width="160" height="44" viewBox="0 0 320 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* ECG line left */}
                <polyline
                  points="0,44 18,44 26,20 34,68 40,12 46,72 52,44 80,44"
                  fill="none" stroke="#84cc16" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round"
                />
                {/* ECG line right */}
                <polyline
                  points="240,44 268,44 276,20 284,68 290,12 296,72 302,44 320,44"
                  fill="none" stroke="#84cc16" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round"
                />
                {/* PULSE text */}
                <text
                  x="160" y="52"
                  textAnchor="middle"
                  fill="#84cc16"
                  fontSize="42"
                  fontWeight="900"
                  fontFamily="Arial, sans-serif"
                  letterSpacing="6"
                >PULSE</text>
                {/* drive motors text */}
                <text
                  x="160" y="72"
                  textAnchor="middle"
                  fill="#84cc16"
                  fontSize="13"
                  fontWeight="400"
                  fontFamily="Arial, sans-serif"
                  letterSpacing="5"
                  opacity="0.85"
                >drive motors</text>
              </svg>
            </Link>

            {/* Desktop Nav */}
            <nav ref={navRef} className="hidden lg:flex items-center gap-6">
              <Flyout {...flyoutProps("inventory")} href="/inventory" label="Inventory">
                <div className={`${panel} w-[600px] grid grid-cols-[1fr_1.25fr_1.4fr] gap-2 p-3`}>
                  <div className="p-2">
                    <p className="flyout-item px-2 pb-2 text-xs text-gray-500">Browse</p>
                    {BROWSE.map((l, i) => (
                      <Link key={l.href} href={l.href} style={step(i)} className="flyout-item block rounded-lg px-2 py-2 text-sm text-gray-300 hover:text-lime-400 hover:bg-white/5">{l.label}</Link>
                    ))}
                  </div>
                  <div className="p-2">
                    <p className="flyout-item px-2 pb-2 text-xs text-gray-500" style={step(2)}>Popular searches</p>
                    {CATEGORIES.map((c, i) => (
                      <Link key={c.slug} href={`/${c.slug}`} style={step(i + 2)} className="flyout-item block rounded-lg px-2 py-2 text-sm text-gray-300 hover:text-lime-400 hover:bg-white/5">{c.label}</Link>
                    ))}
                  </div>
                  <Link href="/financing" style={step(4)} className="flyout-item group flex flex-col justify-end rounded-lg border border-lime-500/25 bg-lime-500/10 hover:bg-lime-500/15 p-4 transition-colors">
                    <CarFront size={28} className="text-lime-400 mb-auto" />
                    <span className="text-white font-semibold text-sm">Know your budget first</span>
                    <span className="text-gray-400 text-xs mt-1">Get pre-approved before you pick a car.</span>
                    <span className="mt-3 flex items-center gap-1 text-lime-400 text-sm font-medium">Get pre-approved <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
                  </Link>
                </div>
              </Flyout>

              <Flyout {...flyoutProps("financing")} href="/financing" label="Financing">
                <div className={`${panel} w-[300px] p-2`}>
                  {FINANCING.map(({ href, label, desc, icon: Icon }, i) => (
                    <Link key={href} href={href} style={step(i)} className="flyout-item flex items-center gap-3 rounded-lg p-3 hover:bg-white/5 group">
                      <span className="w-10 h-10 flex-none rounded-lg bg-lime-500/10 flex items-center justify-center text-lime-400"><Icon size={18} /></span>
                      <span>
                        <span className="block text-sm font-medium text-white group-hover:text-lime-400 transition-colors">{label}</span>
                        <span className="block text-xs text-gray-400">{desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </Flyout>

              <Link href="/trade-in" className={navLink}>Trade-In</Link>
              <Link href="/blog" className={navLink}>Blog</Link>

              <Flyout {...flyoutProps("contact")} href="/contact" label="Contact" align="right">
                <div className={`${panel} w-[290px] p-4 space-y-3 text-sm`}>
                  <a href={PHONE_PRIMARY.href} style={step(0)} className="flyout-item flex items-center gap-3 text-white font-semibold hover:text-lime-400"><Phone size={16} className="text-lime-500" /> {PHONE_PRIMARY.display}</a>
                  <a href="https://maps.google.com/?q=831+48+Ave+SE+Calgary+AB" target="_blank" rel="noopener noreferrer" style={step(1)} className="flyout-item flex items-center gap-3 text-gray-300 hover:text-lime-400"><MapPin size={16} className="text-lime-500" /> 831 48 Ave SE, Calgary</a>
                  <div style={step(2)} className="flyout-item flex gap-3 text-gray-400">
                    <Clock size={16} className="text-lime-500 mt-0.5" />
                    <p>Mon–Fri 9am – 7pm<br />Sat 9am – 6pm<br />Sun 11am – 4pm</p>
                  </div>
                  <Link href="/contact" style={step(3)} className="flyout-item flex items-center justify-center gap-2 rounded-lg bg-lime-500 hover:bg-lime-400 text-black font-bold py-2.5"><CalendarCheck size={16} /> Book a Test Drive</Link>
                </div>
              </Flyout>
            </nav>

            <div className="flex items-center gap-3">
              {/* CTA Buttons */}
              <div className="hidden md:flex items-center gap-3">
                <a href={PHONE_PRIMARY.href} className="flex items-center gap-2 text-lime-400 hover:text-lime-300 transition-colors text-sm font-medium">
                  <Phone size={16} />
                  <span>{PHONE_PRIMARY.display}</span>
                </a>
                <Link
                  href="/financing"
                  className="bg-lime-500 hover:bg-lime-400 text-black text-sm font-bold px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  Get Pre-Approved
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="lg:hidden -mr-2 w-11 h-11 flex items-center justify-center text-gray-300 hover:text-lime-400"
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
        <ScrollPulse />
      </header>

      {/* Mobile Menu */}
      <Sheet
        open={mobileOpen}
        onClose={closeMobile}
        title="Menu"
        side="right"
        footer={
          <div className="space-y-2">
            <a href={PHONE_PRIMARY.href} className="flex items-center justify-center gap-2 rounded-lg border border-white/20 text-lime-400 font-medium py-3">
              <Phone size={18} /> {PHONE_PRIMARY.display}
            </a>
            <Link href="/financing" className="block text-center bg-lime-500 text-black font-bold px-4 py-3 rounded-lg" onClick={closeMobile}>
              Get Pre-Approved
            </Link>
          </div>
        }
      >
        <nav>
          {MOBILE_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeMobile}
              style={step(i)}
              className={`sheet-item flex items-center justify-between border-b border-white/5 hover:text-lime-400 ${"nested" in l ? "pl-4 py-2.5 text-sm text-gray-400" : "py-3 text-lg font-semibold text-white"}`}
            >
              {l.label} <ChevronRight size={16} className="text-gray-600" />
            </Link>
          ))}
        </nav>
      </Sheet>

      {/* Spacer */}
      <div className="h-[60px]" />
    </>
  );
}

// ── Desktop flyout: the label is a normal link, the menu opens on hover, or from the arrow button ──
function Flyout({ id, open, setOpenMenu, href, label, align = "left", children }: {
  id: MenuId;
  open: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<MenuId | null>>;
  href: string;
  label: string;
  align?: "left" | "right";
  children: ReactNode;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pointer = useRef("");
  const close = () => setOpenMenu((current) => (current === id ? null : current));

  return (
    <div
      className="relative flex items-center h-[60px]"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpenMenu(id); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") close(); }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        close();
        buttonRef.current?.focus();
      }}
    >
      <Link href={href} onClick={close} className={open ? "text-lime-400 text-sm font-medium" : navLink}>{label}</Link>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label} menu`}
        aria-expanded={open}
        aria-controls={`menu-${id}`}
        className="py-2 pl-1 pr-0.5 text-gray-400 hover:text-lime-400"
        onPointerDown={(e) => { pointer.current = e.pointerType; }}
        onClick={() => {
          // A mouse has already opened the menu by hovering, so its click must not close it
          if (pointer.current === "mouse") setOpenMenu(id);
          else setOpenMenu(open ? null : id);
          pointer.current = "";
        }}
      >
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={`menu-${id}`}
        className="flyout"
        data-open={open || undefined}
        data-align={align}
        onClick={(e) => { if ((e.target as Element).closest("a")) close(); }}
      >
        {children}
      </div>
    </div>
  );
}
