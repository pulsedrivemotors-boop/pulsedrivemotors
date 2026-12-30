export const dynamic = "force-dynamic";

import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HomeSearch from "@/components/HomeSearch";
import {
  Shield,
  CreditCard,
  ChevronRight,
  Phone,
  Award,
  Zap,
  RefreshCcw,
  CarFront,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import VehicleCard from "@/components/VehicleCard";
import { PHONE_PRIMARY } from "@/lib/contact";
import { CATEGORIES, salePrice } from "@/lib/categories";
import { parseVehicle, PRIVATE_VEHICLE_FIELDS } from "@/lib/publicVehicle";
import CategoryLinks from "@/components/CategoryLinks";
import Reveal from "@/components/Reveal";
import PulseDivider from "@/components/PulseDivider";
import BudgetFinder from "@/components/BudgetFinder";
import HeroContour from "@/components/HeroContour";
import HeroHeadlights from "@/components/HeroHeadlights";
import HeroOutline from "@/components/HeroOutline";
import MakesTicker from "@/components/MakesTicker";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Which hero backdrop to show. All three are ready: change the first word to switch. */
const HERO = "contour" as "contour" | "outline" | "headlights";

const HERO_BEAT =
  "0,80 110,80 130,62 148,80 170,80 188,18 214,146 238,40 254,80 290,80 312,66 330,80 " +
  "1110,80 1130,62 1148,80 1170,80 1188,18 1214,146 1238,40 1254,80 1290,80 1312,66 1330,80 1440,80";

/** Order in which the hero lines come in. */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

const getStock = () =>
  prisma.vehicle.findMany({
    where: { deletedAt: null, status: "available" },
    orderBy: { createdAt: "desc" },
    omit: PRIVATE_VEHICLE_FIELDS,
  });

export default async function HomePage() {
  let stock: ReturnType<typeof parseVehicle<Awaited<ReturnType<typeof getStock>>[number]>>[] = [];
  let blogPosts: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    image: string;
    createdAt: Date;
    content: string;
  }> = [];

  try {
    stock = (await getStock()).map(parseVehicle);

    blogPosts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { id: true, title: true, slug: true, excerpt: true, category: true, image: true, createdAt: true, content: true },
    });
  } catch (err) {
    console.error('[HomePage] DB query failed, rendering with empty data:', err);
  }

  const inStock = stock.length;
  const featuredVehicles = stock.filter((v) => v.discountPrice).slice(0, 6);
  // The DB holds both "Ford" and "FORD"
  const makes = [...new Set(stock.map((v) => v.make.trim().toUpperCase()).filter(Boolean))].sort();
  const budgetCars = stock
    .filter((v) => salePrice(v) > 0)
    .map((v) => ({ id: v.id, name: `${v.year} ${v.make} ${v.model}`, price: salePrice(v), photo: v.photos[0] ?? null }));

  return (
    <div className="bg-black">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden hero-gradient">
        {HERO === "headlights" && <HeroHeadlights />}

        {/* Pulse ECG line decoration */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime-500 to-transparent opacity-60" />

        {/* Background grid */}
        <div className="hero-grid absolute -top-40 inset-x-0 bottom-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(132,204,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(132,204,22,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center py-20">
          {/* Logo mark; left out where it would cut through the roof line of the car */}
          {HERO === "headlights" && (
            <div className="rise flex justify-center mb-6">
              <div className="inline-flex items-center gap-3 bg-lime-500/10 border border-lime-500/30 rounded-full px-6 py-2">
                <svg width="60" height="24" viewBox="0 0 200 60" fill="none">
                  <polyline
                    points="0,30 30,30 50,5 65,55 80,10 95,50 110,30 200,30"
                    fill="none" stroke="#84cc16" strokeWidth="3"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                <span className="text-lime-400 text-sm font-medium tracking-widest">PULSE DRIVE MOTORS</span>
              </div>
            </div>
          )}

          <div className="relative isolate">
            {HERO === "outline" && <HeroOutline />}
            <div className="relative">
              {HERO === "contour" && <HeroContour />}
              <h1 className={`relative text-4xl sm:text-5xl font-black mb-6 leading-tight ${HERO === "contour" ? "lg:text-6xl xl:text-7xl" : "lg:text-7xl"}`}>
                {/* Heartbeat running behind the headline; the outline is enough movement on its own */}
                {HERO === "headlights" && (
                  <svg aria-hidden viewBox="0 0 1440 160" className="hero-beat-line hidden sm:block absolute -z-10 top-1/2 left-1/2 w-screen h-28 sm:h-40 -translate-x-1/2 -translate-y-1/2" preserveAspectRatio="none" fill="none" stroke="#84cc16" strokeWidth="2" strokeLinejoin="round">
                    <polyline points={HERO_BEAT} opacity="0.15" />
                    <polyline points={HERO_BEAT} pathLength={1} className="hero-beat" />
                  </svg>
                )}
                <span className="unmask block text-white" style={step(1)}><span>Find Your</span></span>{" "}
                <span className="unmask block text-lime-400" style={step(2)}><span>Perfect Drive</span></span>
              </h1>
            </div>
            <p className={`rise text-gray-300 text-lg sm:text-xl max-w-xl mx-auto mb-10 ${HERO === "contour" ? "sm:mt-14" : ""}`} style={step(4)}>
              Calgary&apos;s certified pre-owned vehicle dealer, serving all of Alberta.
              Used cars, SUVs and trucks with transparent pricing, CARFAX reports, and
              flexible financing — all in one place.
            </p>
          </div>

          {/* Search Form */}
          <div className="rise" style={step(5)}>
            <HomeSearch />
          </div>

          <div className="rise flex justify-center mb-10" style={step(6)}>
            <CategoryLinks title="Popular:" categories={CATEGORIES} />
          </div>

          {/* Quick Stats */}
          <div className="rise flex flex-wrap items-center justify-center gap-8 text-sm" style={step(7)}>
            {inStock > 0 && (
              <div className="flex items-center gap-2 text-gray-400">
                <CarFront size={18} className="text-lime-500" />
                <span><strong className="text-white">{inStock}</strong> Vehicles In Stock</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-400">
              <Shield size={18} className="text-lime-500" />
              <span><strong className="text-white">AMVIC</strong> Registered Dealer</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CreditCard size={18} className="text-lime-500" />
              <span><strong className="text-white">Fast</strong> Financing Approval</span>
            </div>
          </div>
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <MakesTicker makes={makes} />

      {/* FEATURED INVENTORY */}
      <section className="py-16 px-4 sm:px-6 bg-gray-950/50">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">Special Offers</h2>
              <p className="text-gray-400 text-sm">Limited-time deals — prices reduced on select vehicles</p>
            </div>
            <Link
              href="/inventory"
              className="hidden sm:flex items-center gap-1.5 text-lime-400 hover:text-lime-300 font-medium text-sm transition-colors"
            >
              View All <ChevronRight size={16} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVehicles.map((vehicle, i) => (
              <Reveal key={vehicle.id} step={i % 3} className="grid grid-cols-1">
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/inventory"
              className="inline-flex items-center gap-2 bg-lime-500 text-black font-bold px-6 py-3 rounded-xl"
            >
              View All Inventory <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* MONTHLY BUDGET */}
      {budgetCars.length > 2 && (
        <section className="py-16 px-4 sm:px-6">
          <Reveal className="max-w-7xl mx-auto">
            <BudgetFinder cars={budgetCars} />
          </Reveal>
        </section>
      )}

      <PulseDivider />

      {/* VALUE PROPOSITIONS */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: <Shield size={28} className="text-lime-400" />,
                title: "Certified Pre-Owned",
                desc: "Every vehicle passes our rigorous 150-point inspection.",
              },
              {
                icon: <Award size={28} className="text-lime-400" />,
                title: "CARFAX Reports",
                desc: "Full vehicle history on every listing. No surprises.",
              },
              {
                icon: <CreditCard size={28} className="text-lime-400" />,
                title: "Flexible Financing",
                desc: "Get pre-approved in minutes. Multiple lender options.",
              },
              {
                icon: <RefreshCcw size={28} className="text-lime-400" />,
                title: "Trade-In Appraisal",
                desc: "Get top dollar for your current vehicle instantly.",
              },
            ].map((item, i) => (
              <Reveal key={i} from="scale" step={i} className="grid">
                <div className="bg-gray-900 border border-white/10 rounded-xl p-6 neon-border card-hover text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 rounded-full bg-lime-500/10 flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES BANNER */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Financing CTA */}
            <Reveal from="left" className="lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-lime-500/20 to-lime-500/5 border border-lime-500/30 rounded-2xl p-8">
              <div className="absolute top-0 right-0 w-64 h-64 bg-lime-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <Zap size={36} className="text-lime-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Get Pre-Approved in Minutes</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Our financing team works with multiple Canadian lenders to find you the best rate. Bad credit? No problem — we help everyone drive away.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/financing"
                  className="bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  Apply for Financing
                </Link>
                <Link
                  href="/financing#calculator"
                  className="bg-white/10 hover:bg-white/15 text-white font-medium px-6 py-3 rounded-xl transition-colors border border-white/20"
                >
                  Calculate Payments
                </Link>
              </div>
            </Reveal>

            {/* Trade-In CTA */}
            <Reveal from="right" className="relative overflow-hidden bg-gray-900 border border-white/10 rounded-2xl p-6 neon-border">
              <RefreshCcw size={32} className="text-lime-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Trade In Your Vehicle</h3>
              <p className="text-gray-400 text-sm mb-5">
                Get an instant estimate for your current vehicle. Use it as a down payment on your next car.
              </p>
              <Link
                href="/trade-in"
                className="flex items-center gap-2 text-lime-400 hover:text-lime-300 font-medium text-sm transition-colors"
              >
                Get My Trade-In Value <ChevronRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BLOG */}
      {blogPosts.length > 0 && (
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <Reveal className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">Buying Guides & Tips</h2>
                <p className="text-gray-400 text-sm">Expert advice for Canadian car buyers</p>
              </div>
              <Link
                href="/blog"
                className="hidden sm:flex items-center gap-1.5 text-lime-400 hover:text-lime-300 font-medium text-sm transition-colors"
              >
                All Posts <ChevronRight size={16} />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, i) => (
                <Reveal key={post.id} step={i} className="grid grid-cols-1">
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div className="bg-gray-900 border border-white/10 rounded-xl overflow-hidden card-hover neon-border h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden bg-gray-800">
                        {post.image ? (
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 to-transparent" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                        <span className="absolute top-3 left-3 text-xs bg-lime-500/20 text-lime-400 border border-lime-500/30 px-2 py-1 rounded-full">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-white font-semibold mb-2 group-hover:text-lime-400 transition-colors leading-snug">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-gray-400 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                        )}
                        <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
                          <span>{new Date(post.createdAt).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" })}</span>
                          <span>{Math.max(1, Math.round(post.content.split(/\s+/).length / 200))} min read</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <PulseDivider />

      {/* CONTACT CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal from="scale" className="bg-gradient-to-r from-gray-900 via-gray-900 to-gray-900 border border-lime-500/20 rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgba(132,204,22,0.4) 0%, transparent 70%)`,
              }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Find Your Next Vehicle?
              </h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                Book a test drive today or call us directly. Our team is ready to help you drive away in the perfect vehicle.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-lime-500 hover:bg-lime-400 text-black font-bold px-8 py-4 rounded-xl transition-colors text-base glow-pulse"
                >
                  Book a Test Drive
                </Link>
                <a
                  href={PHONE_PRIMARY.href}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium px-8 py-4 rounded-xl transition-colors border border-white/20"
                >
                  <Phone size={20} /> {PHONE_PRIMARY.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
