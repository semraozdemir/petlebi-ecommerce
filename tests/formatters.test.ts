import { describe, expect, it } from 'vitest'
import { formatPrice, formatRating, formatUnitPrice, normalizeTurkish, slugifyTr } from '../utils/formatters'

describe('formatters utilities', () => {
  it('formats integer and decimal prices in Turkish Lira', () => {
    expect(formatPrice(1250)).toBe('1.250 TL')
    expect(formatPrice(49.5)).toBe('49,50 TL')
    expect(formatPrice(null)).toBe('0 TL')
  })

  it('formats ratings with Turkish decimal comma', () => {
    expect(formatRating(4.8)).toBe('4,8')
    expect(formatRating(undefined)).toBe('0,0')
  })

  it('computes unit price per kg when weight is positive', () => {
    expect(formatUnitPrice(1000, 4)).toBe('250,00 TL/kg')
    expect(formatUnitPrice(1000, 0)).toBe('')
  })

  it('normalizes and slugifies Turkish strings accurately', () => {
    expect(normalizeTurkish('Kısırlaştırılmış Kedi Maması')).toBe('kisirlastirilmis kedi mamasi')
    expect(slugifyTr('Köpek Ödül Çubuğu & Kemik')).toBe('kopek-odul-cubugu-kemik')
  })
})
