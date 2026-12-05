// shortcut: a "room" is treated as 40 m² of wall area; replace with per-room dimensions if buyers need precision.
export const WALL_AREA_PER_ROOM_M2 = 40;

// Litres needed, then the cheapest 4L/20L mix (five 4L buckets always cost more than one 20L).
// coverageM2PerLitre is for ONE coat and comes from each product's estimator coverage in products.json.
export function estimatePaint(areaM2: number, coverageM2PerLitre: number, coats: number) {
  const litres = Math.ceil((areaM2 * coats) / coverageM2PerLitre);
  let buckets20 = Math.floor(litres / 20);
  let buckets4 = Math.ceil((litres - buckets20 * 20) / 4);
  if (buckets4 >= 5) {
    buckets20 += 1;
    buckets4 = 0;
  }
  return { litres, buckets20, buckets4 };
}
