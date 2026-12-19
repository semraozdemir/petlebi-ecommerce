import type { Product } from './product'
import type { Address } from './user'

export type ToastVariant = 'success' | 'info' | 'warning' | 'error'

export interface ToastMessage {
  id: number
  message: string
  variant: ToastVariant
}

export type DrawerType =
  | 'installments'
  | 'returns'
  | 'description'
  | 'ai'
  | 'advisor'
  | 'seller'
  | 'criteria'
  | 'minicart'
  | 'filters'
  | 'quickview'
  | 'address'
  | 'login'

export type DrawerPayload = Product | Address | Record<string, unknown> | null

export interface ActiveDrawerState {
  type: DrawerType
  payload: DrawerPayload
}

export interface SelectOption {
  value: string
  label: string
}

export interface ValidationErrors {
  [field: string]: string
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationErrors
}
