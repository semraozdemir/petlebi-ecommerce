import { describe, expect, it } from 'vitest'
import { useFormValidation } from '../composables/useFormValidation'

describe('useFormValidation composable', () => {
  it('validates required, email, Turkish phone, and payment fields', () => {
    const form = {
      name: '',
      email: 'gecersiz-mail',
      phone: '123',
      cardNumber: '4111',
      cardExpiry: '99/20',
      cardCvc: '12'
    }
    const { validateAll, rules } = useFormValidation(form)

    const result = validateAll(form, {
      name: [rules.required('Ad')],
      email: [rules.email()],
      phone: [rules.phoneTr()],
      cardNumber: [rules.cardNumber()],
      cardExpiry: [rules.cardExpiry()],
      cardCvc: [rules.cardCvc()]
    })

    expect(result.valid).toBe(false)
    expect(result.errors.name).toContain('zorunludur')
    expect(result.errors.email).toBeTruthy()
    expect(result.errors.phone).toBeTruthy()
    expect(result.errors.cardNumber).toBeTruthy()
    expect(result.errors.cardExpiry).toBeTruthy()
    expect(result.errors.cardCvc).toBeTruthy()
  })

  it('passes valid Turkish checkout inputs with zero errors', () => {
    const form = {
      email: 'semra@example.com',
      phone: '0532 555 10 01',
      cardNumber: '4543 6000 0000 0001',
      cardExpiry: '08/29',
      cardCvc: '123'
    }
    const { validateAll, rules } = useFormValidation(form)

    const result = validateAll(form, {
      email: [rules.email()],
      phone: [rules.phoneTr()],
      cardNumber: [rules.cardNumber()],
      cardExpiry: [rules.cardExpiry()],
      cardCvc: [rules.cardCvc()]
    })

    expect(result.valid).toBe(true)
    expect(Object.keys(result.errors)).toHaveLength(0)
  })
})
