import Link from "next/link";

/** Moving strip of the makes that are in stock right now. */
export default function MakesTicker({ makes }: { makes: string[] }) {
  if (makes.length < 3) return null;
  // One half has to be wider than the screen for the loop to be seamless
  const half = Array.from({ length: Math.ceil(16 / makes.length) }, () => makes).flat();

  return (
    <nav aria-label="Makes in stock" className="ticker border-y border-white/10 bg-black py-5">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex flex-none items-center" aria-hidden={copy === 1 || undefined}>
            {half.map((make, i) => {
              const repeat = copy === 1 || i >= makes.length;
              return (
                <li key={i} aria-hidden={repeat || undefined} className="flex items-center">
                  <Link
                    href={`/inventory?make=${encodeURIComponent(make)}`}
                    tabIndex={repeat ? -1 : undefined}
                    prefetch={false}
                    className="px-6 text-xl sm:text-2xl font-black text-gray-600 hover:text-lime-400 transition-colors whitespace-nowrap"
                  >
                    {make}
                  </Link>
                  <svg aria-hidden width="28" height="14" viewBox="0 0 28 14" fill="none">
                    <polyline points="0,7 8,7 11,1 15,13 18,7 28,7" stroke="#84cc16" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </nav>
  );
}
