// Search landing pages for parts of the inventory. Page copy lives next to the
// page itself (src/app/[category]/content.ts) so menus don't have to load it.

interface CategoryVehicle {
  bodyType: string;
  seats: number;
  price: number;
  discountPrice: number | null;
}

export interface Category {
  slug: string;
  label: string;
  matches: (v: CategoryVehicle) => boolean;
}

/** The price a buyer actually pays: the sale price when there is one. */
export const salePrice = (v: { price: number; discountPrice: number | null }) => v.discountPrice || v.price;

// price 0 means "not priced yet", so it must not count as cheap
const pricedUpTo = (v: CategoryVehicle, max: number) => salePrice(v) > 0 && salePrice(v) <= max;

export const CATEGORIES: Category[] = [
  {
    slug: "used-cars-under-10000-calgary",
    label: "Cars Under $10,000",
    matches: (v) => pricedUpTo(v, 10000),
  },
  {
    slug: "used-minivans-7-seaters-calgary",
    label: "Minivans & 7-Seaters",
    matches: (v) => v.bodyType === "Minivan" || v.seats >= 7,
  },
  {
    slug: "used-suvs-under-15000-calgary",
    label: "SUVs Under $15,000",
    matches: (v) => v.bodyType === "SUV" && pricedUpTo(v, 15000),
  },
];
