// Fiyatı Türk lirası biçiminde gösterir: 120 -> "₺120,00"
const priceFormatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })

export function formatPrice(value) {
  return priceFormatter.format(Number(value))
}

// Tarihi Türkçe gösterir: "3 Aralık 2026 09:50"
const dateFormatter = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeStyle: 'short' })

export function formatDateTime(value) {
  return dateFormatter.format(new Date(value))
}
