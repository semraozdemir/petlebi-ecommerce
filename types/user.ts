export interface UserProfile {
  uid?: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

export type User = UserProfile

export interface Address {
  id: string
  userId?: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  isDefault: boolean
}

export interface PetProfile {
  id: string
  name: string
  type: string
  breed: string
  age: string
  sterilized: boolean
}

export interface LoginCredentials {
  email: string
  password?: string
  firstName?: string
  lastName?: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  password?: string
}
