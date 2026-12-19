import { reactive } from 'vue'
import type { ValidationErrors, ValidationResult } from '~/types'

export type ValidationRule = (value: string) => string | true

export function useFormValidation<T extends Record<string, string>>(initialValues: T) {
  const errors = reactive<ValidationErrors>({})

  function clearErrors(): void {
    for (const key of Object.keys(errors)) {
      delete errors[key]
    }
  }

  function validateField(field: keyof T, value: string, rules: ValidationRule[]): boolean {
    for (const rule of rules) {
      const outcome = rule(value)
      if (outcome !== true) {
        errors[String(field)] = outcome
        return false
      }
    }
    delete errors[String(field)]
    return true
  }

  function validateAll(
    values: T,
    schema: Partial<Record<keyof T, ValidationRule[]>>
  ): ValidationResult {
    clearErrors()
    let valid = true
    for (const key of Object.keys(schema) as Array<keyof T>) {
      const rules = schema[key]
      if (!rules) continue
      const ok = validateField(key, String(values[key] ?? initialValues[key] ?? ''), rules)
      if (!ok) valid = false
    }
    return { valid, errors: { ...errors } }
  }

  const rules = {
    required: (label: string): ValidationRule => (val) =>
      String(val || '').trim().length > 0 ? true : `${label} alanı zorunludur.`,
    email: (): ValidationRule => (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim())
        ? true
        : 'Geçerli bir e-posta adresi giriniz.',
    minLength: (min: number, label: string): ValidationRule => (val) =>
      String(val || '').trim().length >= min
        ? true
        : `${label} en az ${min} karakter olmalıdır.`,
    phoneTr: (): ValidationRule => (val) => {
      const digits = String(val || '').replace(/\D/g, '')
      return digits.length >= 10 && digits.length <= 11
        ? true
        : 'Geçerli bir Türkiye telefon numarası giriniz (ör. 0532 555 10 01).'
    },
    cardNumber: (): ValidationRule => (val) => {
      const digits = String(val || '').replace(/\D/g, '')
      return digits.length === 16 ? true : 'Kart numarası 16 haneli olmalıdır.'
    },
    cardExpiry: (): ValidationRule => (val) =>
      /^(0[1-9]|1[0-2])\/\d{2}$/.test(String(val || '').trim())
        ? true
        : 'Son kullanma tarihi AA/YY formatında olmalıdır (ör. 08/29).',
    cardCvc: (): ValidationRule => (val) =>
      /^\d{3,4}$/.test(String(val || '').trim()) ? true : 'CVC 3 veya 4 haneli olmalıdır.'
  }

  return {
    errors,
    clearErrors,
    validateField,
    validateAll,
    rules
  }
}
