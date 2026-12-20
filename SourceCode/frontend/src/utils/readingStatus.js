// Okuma listesi durumları: backend'deki ReadingStatus enum'u ile aynı anahtarlar.
export const READING_STATUSES = [
  { value: 'WANT_TO_READ', label: 'Okuyacağım', color: 'info' },
  { value: 'READING', label: 'Okuyorum', color: 'warning' },
  { value: 'READ', label: 'Okudum', color: 'success' },
]

export function statusLabel(value) {
  return READING_STATUSES.find((s) => s.value === value)?.label || value
}
