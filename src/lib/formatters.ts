const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number): string {
  return currencyFormatter.format(price);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function calculateDiscount(
  originalPrice: number,
  currentPrice: number
): number {
  if (
    !Number.isFinite(originalPrice) ||
    !Number.isFinite(currentPrice) ||
    originalPrice <= 0 ||
    currentPrice < 0 ||
    currentPrice >= originalPrice
  ) {
    return 0;
  }

  return Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );
}