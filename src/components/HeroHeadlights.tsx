import Image from "next/image";

/**
 * Hero backdrop: a dark car seen from the front, whose headlights blink on and
 * end up on both sides of the headline.
 * Photo: unsplash.com/photos/ODTM3tD-g5s (Unsplash License)
 */
export default function HeroHeadlights() {
  return (
    <div aria-hidden className="hero-photo absolute inset-x-[-14%] top-14 h-[330px] sm:inset-y-0 sm:h-auto">
      <Image
        src="https://images.unsplash.com/photo-1771261799195-466eb30d9669?w=2400&q=80"
        alt=""
        fill
        preload
        className="object-cover object-[50%_35%]"
        sizes="130vw"
      />
    </div>
  );
}
