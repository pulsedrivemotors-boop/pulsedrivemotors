// What the public site may know about a vehicle. Everything a page hands to a
// client component ends up readable in the page source, so the dealership's own
// numbers have to be left out of the query itself.

/** Pass as `omit` in every vehicle query outside the admin area. */
export const PRIVATE_VEHICLE_FIELDS = {
  purchasePrice: true,
  purchaseTaxPaid: true,
  purchaseDate: true,
  soldPrice: true,
  saleTaxCollected: true,
  soldDate: true,
} as const;

/** Photos and features are stored as JSON text. */
export function parseVehicle<T extends { photos: string; features: string }>(v: T) {
  return {
    ...v,
    photos: JSON.parse(v.photos || "[]") as string[],
    features: JSON.parse(v.features || "[]") as string[],
  };
}
