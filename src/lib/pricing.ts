/** Storefront pricing helpers for compare-at / discount display. */

export function shouldShowCompareAt(
  selling: number,
  compareAt?: number
): compareAt is number {
  return (
    compareAt != null &&
    Number.isFinite(compareAt) &&
    compareAt > selling
  );
}

export function discountPercentFromPrices(
  selling: number,
  compareAt?: number
): number | null {
  if (!shouldShowCompareAt(selling, compareAt)) return null;
  return Math.round((1 - selling / compareAt) * 100);
}
