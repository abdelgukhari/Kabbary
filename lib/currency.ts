export function formatPrice(price: number | string): string {
  const numericPrice = typeof price === "string" ? Number.parseFloat(price.replace(/,/g, "")) : price

  if (isNaN(numericPrice)) return "EGP 0"

  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericPrice)
}

export function formatPriceSimple(price: number | string): string {
  const numericPrice = typeof price === "string" ? Number.parseFloat(price.replace(/,/g, "")) : price

  if (isNaN(numericPrice)) return "EGP 0"

  return `EGP ${numericPrice.toLocaleString()}`
}

export const formatCurrency = formatPrice
