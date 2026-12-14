import Link from "next/link";
import type { Category } from "@/lib/categories";

export default function CategoryLinks({ categories, title }: { categories: Category[]; title: string }) {
  if (categories.length === 0) return null;
  return (
    <nav aria-label={title} className="flex flex-wrap items-center gap-2">
      <span className="text-gray-400 text-sm mr-1">{title}</span>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/${c.slug}`}
          className="text-sm text-lime-400 bg-lime-500/10 hover:bg-lime-500/20 border border-lime-500/30 px-3 py-1.5 rounded-full transition-colors"
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
