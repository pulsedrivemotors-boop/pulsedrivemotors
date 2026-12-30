import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { parseVehicle, PRIVATE_VEHICLE_FIELDS } from "@/lib/publicVehicle";
import { CATEGORIES, salePrice } from "@/lib/categories";
import VehicleCard from "@/components/VehicleCard";
import Reveal from "@/components/Reveal";
import CategoryLinks from "@/components/CategoryLinks";
import CarRequestForm from "@/components/CarRequestForm";
import FaqSection from "@/components/FaqSection";
import { CATEGORY_CONTENT } from "./content";

export const dynamic = "force-dynamic"; // always show the live inventory

const SITE = "https://pulsedrivemotors.ca";

interface Props {
  params: Promise<{ category: string }>;
}

const findCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = findCategory((await params).category);
  if (!category) notFound();
  const { title, description } = CATEGORY_CONTENT[category.slug];
  return {
    title,
    description,
    alternates: { canonical: `/${category.slug}` },
    openGraph: { title, description, type: "website", url: `/${category.slug}`, siteName: "Pulse Drive Motors", locale: "en_CA", images: ["/opengraph-image"] },
  };
}

async function getAvailableVehicles() {
  try {
    const rows = await prisma.vehicle.findMany({
      where: { deletedAt: null, status: "available" },
      orderBy: { createdAt: "desc" },
      omit: PRIVATE_VEHICLE_FIELDS,
    });
    return rows.map(parseVehicle);
  } catch (err) {
    console.error("[CategoryPage] DB query failed, rendering empty list:", err);
    return [];
  }
}

export default async function CategoryPage({ params }: Props) {
  const category = findCategory((await params).category);
  if (!category) notFound();
  const content = CATEGORY_CONTENT[category.slug];

  const all = await getAvailableVehicles();
  const vehicles = all.filter(category.matches).sort((a, b) => salePrice(a) - salePrice(b));
  const alternatives = all.filter((v) => !category.matches(v)).slice(0, 3);
  const prices = vehicles.map(salePrice).filter((p) => p > 0);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
        { "@type": "ListItem", "position": 2, "name": "Inventory", "item": `${SITE}/inventory` },
        { "@type": "ListItem", "position": 3, "name": category.label, "item": `${SITE}/${category.slug}` },
      ],
    },
    ...(vehicles.length > 0
      ? [{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": content.h1,
          "numberOfItems": vehicles.length,
          "itemListElement": vehicles.map((v, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "url": `${SITE}/inventory/${v.id}`,
            "name": `${v.year} ${v.make} ${v.model} ${v.trim}`.trim(),
          })),
        }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="bg-gray-950 border-b border-white/5 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/inventory" className="hover:text-lime-400 transition-colors">Inventory</Link>
            <span>/</span>
            <span className="text-gray-300">{category.label}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{content.h1}</h1>
          <p className="text-gray-400 max-w-3xl mb-2">{content.intro}</p>
          {prices.length > 0 && (
            <p className="text-lime-400 text-sm font-medium">
              {vehicles.length} in stock, from ${Math.min(...prices).toLocaleString("en-CA")}
              {prices.length > 1 && ` to $${Math.max(...prices).toLocaleString("en-CA")}`}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {vehicles.length === 0 && (
          <p className="text-gray-300 mb-6">
            We have no {content.noun} in stock right now. Send us a request below
            {alternatives.length > 0 ? ", or see what else is available:" : "."}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(vehicles.length > 0 ? vehicles : alternatives).map((v, i) => (
            <Reveal key={v.id} step={i % 3} eager={i < 3} className="grid grid-cols-1">
              <VehicleCard vehicle={v} eager={i < 3} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <CategoryLinks title="See also:" categories={CATEGORIES.filter((c) => c !== category)} />
        </div>

        <section className="mt-12 bg-gray-900 border border-lime-500/20 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">Didn&apos;t find the right one?</h2>
          <p className="text-gray-400 text-sm mb-6">
            Tell us what you need, and we&apos;ll contact you when a matching vehicle comes in.
          </p>
          <CarRequestForm category={category.label} />
        </section>

        <div className="max-w-3xl mx-auto mt-14 space-y-10">
          {content.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold text-white mb-4">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="text-gray-300 leading-relaxed mb-4">{p}</p>
              ))}
            </section>
          ))}
          <div className="flex flex-wrap gap-3">
            <Link href="/financing" className="bg-lime-500 hover:bg-lime-400 text-black font-bold px-6 py-3 rounded-xl transition-colors">
              Apply for Financing
            </Link>
            <Link href="/trade-in" className="bg-white/10 hover:bg-white/15 text-white font-medium px-6 py-3 rounded-xl transition-colors border border-white/20">
              Value My Trade-In
            </Link>
          </div>
        </div>
      </div>

      <FaqSection title={content.faqTitle} items={content.faq} />
    </div>
  );
}
