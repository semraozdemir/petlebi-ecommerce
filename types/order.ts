export type OrderStatus =
  | 'Hazırlanıyor'
  | 'Kargoya Verildi'
  | 'Teslim Edildi'
  | 'İptal Edildi'

export interface OrderItem {
  id?: number
  slug?: string
  title: string
  qty: number
  price: number
  image?: string
}

export interface Order {
  id: string
  userId?: string
  date: string
  status: OrderStatus
  total: number
  earnedPuan: number
  itemsCount: number
  paymentMethod?: 'card' | 'transfer'
  shippingMethod?: 'standard' | 'express'
  addressSummary?: string
  items: OrderItem[]
}

export interface ShippingOption {
  id: 'standard' | 'express'
  title: string
  eta: string
  fee: number
}

export interface PaymentCardInput {
  cardHolder: string
  cardNumber: string
  expiry: string
  cvc: string
  installment: number
}
