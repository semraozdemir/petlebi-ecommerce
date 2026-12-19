/**
 * Petlebi Türkçe formatlama ve metin normalizasyon yardımcıları (TypeScript Strict)
 */

export function formatPrice(value: number | string | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '0 TL'
  const num = Number(value)
  const hasDecimals = Math.abs(num % 1) > 0.001
  const formatted = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2
  }).format(num)
  return `${formatted} TL`
}

export function formatRating(value: number | string | null | undefined): string {
  return Number(value || 0).toFixed(1).replace('.', ',')
}

export function formatUnitPrice(price: number, weightKg: number): string {
  if (!weightKg || weightKg <= 0) return ''
  const unit = price / weightKg
  const formatted = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(unit)
  return `${formatted} TL/kg`
}

export function normalizeTurkish(str = ''): string {
  return String(str)
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
}

export function slugifyTr(str: string): string {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
