import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth'
import type { Address, LoginCredentials, PetProfile, RegisterPayload, UserProfile } from '~/types'
import type { FirebaseServices } from '~/plugins/firebase.client'
import { useCartStore } from './cart'
import { useFavoritesStore } from './favorites'
import { useOrdersStore } from './orders'

function formatAuthError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : ''
  if (raw.includes('auth/email-already-in-use')) return 'Bu e-posta adresi ile zaten kayıtlı bir hesap var.'
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password')) {
    return 'E-posta veya şifre hatalı.'
  }
  if (raw.includes('auth/user-not-found')) return 'Bu e-posta adresiyle kayıtlı kullanıcı bulunamadı.'
  if (raw.includes('auth/weak-password')) return 'Şifreniz en az 6 karakter olmalıdır.'
  if (raw.includes('auth/invalid-email')) return 'Lütfen geçerli bir e-posta adresi girin.'
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Firebase Authentication panelinde E-posta/Şifre girişi etkinleştirilmemiş.'
  }
  if (raw.includes('auth/popup-closed-by-user')) return 'Google giriş penceresi kapatıldı.'
  return raw || fallback
}

const AUTH_STORAGE_KEY = 'petlebi_auth_v2'

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    title: 'Ev Adresim',
    fullName: 'Semra Yılmaz',
    phone: '0532 555 10 01',
    city: 'Bursa',
    district: 'Nilüfer',
    addressLine: 'Özlüce Mah. Ahmet Taner Kışlalı Blv. No:42 D:8',
    isDefault: true
  }
]

const DEFAULT_PETS: PetProfile[] = [
  {
    id: 'pet-1',
    name: 'Mırmır',
    type: 'Kedi',
    breed: 'British Shorthair',
    age: '3 Yaş',
    sterilized: true
  }
]

interface StoredAuthSnapshot {
  user: UserProfile | null
  paraPuanBalance: number
  addresses: Address[]
  pets: PetProfile[]
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const paraPuanBalance = ref<number>(142.5)
  const addresses = ref<Address[]>([...DEFAULT_ADDRESSES])
  const pets = ref<PetProfile[]>([...DEFAULT_PETS])
  const hydrated = ref<boolean>(false)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed<boolean>(() => Boolean(user.value))

  function persistLocal(): void {
    if (!import.meta.client) return
    try {
      const payload: StoredAuthSnapshot = {
        user: user.value,
        paraPuanBalance: paraPuanBalance.value,
        addresses: addresses.value,
        pets: pets.value
      }
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore storage errors
    }
  }

  function hydrate(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true

    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredAuthSnapshot>
        if (parsed.user) user.value = parsed.user
        if (typeof parsed.paraPuanBalance === 'number') paraPuanBalance.value = parsed.paraPuanBalance
        if (Array.isArray(parsed.addresses) && parsed.addresses.length) addresses.value = parsed.addresses
        if (Array.isArray(parsed.pets)) pets.value = parsed.pets
      }
    } catch {
      // ignore malformed local storage
    }

    const nuxtApp = useNuxtApp()
    const fb = nuxtApp.$firebase as FirebaseServices | undefined
    const fbDb = useFirebaseDb()

    if (fb?.configured && fb.auth) {
      onAuthStateChanged(fb.auth, async (fbUser) => {
        if (fbUser) {
          const [firstName = 'Petlebi', ...rest] = (fbUser.displayName || 'Petlebi Üyesi').split(' ')
          const [remoteProfile, remoteAddresses, remoteCart, remoteFavs, remoteOrders, remoteReviews] =
            await Promise.all([
              fbDb.loadUserProfile(fbUser.uid).catch(() => null),
              fbDb.loadAddresses(fbUser.uid).catch(() => []),
              fbDb.loadCart(fbUser.uid).catch(() => []),
              fbDb.loadFavorites(fbUser.uid).catch(() => null),
              fbDb.loadOrders(fbUser.uid).catch(() => []),
              fbDb.loadUserReviews(fbUser.uid).catch(() => [])
            ])
          user.value = remoteProfile || {
            uid: fbUser.uid,
            firstName,
            lastName: rest.join(' ') || '',
            email: fbUser.email || '',
            phone: fbUser.phoneNumber || '0532 555 10 01'
          }
          if (remoteAddresses.length) addresses.value = remoteAddresses
          if (remoteCart.length) useCartStore().setItemsFromCloud(remoteCart)
          if (remoteFavs) useFavoritesStore().setFromCloud(remoteFavs.productIds, remoteFavs.priceAlerts)
          if (remoteOrders.length || remoteReviews.length) {
            useOrdersStore().setFromCloud(remoteOrders, remoteReviews)
          }
          persistLocal()
        }
      })
    }
  }

  async function login(creds: LoginCredentials): Promise<UserProfile> {
    loading.value = true
    error.value = null
    try {
      const nuxtApp = useNuxtApp()
      const fb = nuxtApp.$firebase as FirebaseServices | undefined
      const fbDb = useFirebaseDb()

      if (fb?.configured && fb.auth && creds.password) {
        const res = await signInWithEmailAndPassword(fb.auth, creds.email, creds.password)
        const [first = creds.firstName || 'Petlebi', ...rest] = (res.user.displayName || '').split(' ')
        const profile: UserProfile = {
          uid: res.user.uid,
          firstName: first || 'Petlebi',
          lastName: rest.join(' ') || creds.lastName || '',
          email: res.user.email || creds.email,
          phone: '0532 555 10 01'
        }
        user.value = profile
        await fbDb.saveUserProfile(res.user.uid, profile).catch(() => {})
      } else {
        user.value = {
          uid: `local-${Date.now()}`,
          firstName: creds.firstName || 'Semra',
          lastName: creds.lastName || 'Yılmaz',
          email: creds.email,
          phone: '0532 555 10 01'
        }
      }
      persistLocal()
      return user.value
    } catch (err) {
      const msg = formatAuthError(err, 'Giriş yapılamadı.')
      error.value = msg
      throw new Error(msg)
    } finally {
      loading.value = false
    }
  }

  async function loginWithGoogle(): Promise<UserProfile> {
    loading.value = true
    error.value = null
    try {
      const nuxtApp = useNuxtApp()
      const fb = nuxtApp.$firebase as FirebaseServices | undefined
      if (fb?.configured && fb.auth) {
        const provider = new GoogleAuthProvider()
        const res = await signInWithPopup(fb.auth, provider)
        const [firstName = 'Petlebi', ...rest] = (res.user.displayName || 'Petlebi Üyesi').split(' ')
        const profile: UserProfile = {
          uid: res.user.uid,
          firstName,
          lastName: rest.join(' '),
          email: res.user.email || '',
          phone: res.user.phoneNumber || '0532 555 10 01'
        }
        user.value = profile
        await useFirebaseDb().saveUserProfile(res.user.uid, profile).catch(() => {})
      } else {
        user.value = {
          uid: 'demo-google-user',
          firstName: 'Semra',
          lastName: 'Yılmaz',
          email: 'semra.demo@petlebi.com',
          phone: '0532 555 10 01'
        }
      }
      persistLocal()
      return user.value
    } catch (err) {
      const msg = formatAuthError(err, 'Google ile giriş başarısız oldu.')
      error.value = msg
      throw new Error(msg)
    } finally {
      loading.value = false
    }
  }

  async function register(payload: RegisterPayload): Promise<UserProfile> {
    loading.value = true
    error.value = null
    try {
      const nuxtApp = useNuxtApp()
      const fb = nuxtApp.$firebase as FirebaseServices | undefined
      const fbDb = useFirebaseDb()

      if (fb?.configured && fb.auth && payload.password) {
        const cred = await createUserWithEmailAndPassword(fb.auth, payload.email, payload.password)
        await updateProfile(cred.user, {
          displayName: `${payload.firstName} ${payload.lastName}`.trim()
        })
        const profile: UserProfile = {
          uid: cred.user.uid,
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone
        }
        user.value = profile
        await fbDb.saveUserProfile(cred.user.uid, profile).catch(() => {})
      } else {
        user.value = {
          uid: `local-${Date.now()}`,
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone
        }
      }
      persistLocal()
      return user.value
    } catch (err) {
      const msg = formatAuthError(err, 'Kayıt işlemi başarısız oldu.')
      error.value = msg
      throw new Error(msg)
    } finally {
      loading.value = false
    }
  }

  async function resetPassword(email: string): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const nuxtApp = useNuxtApp()
      const fb = nuxtApp.$firebase as FirebaseServices | undefined
      if (fb?.configured && fb.auth) {
        await sendPasswordResetEmail(fb.auth, email)
      }
    } catch (err) {
      error.value = formatAuthError(err, 'Şifre sıfırlama bağlantısı gönderilemedi.')
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    const nuxtApp = useNuxtApp()
    const fb = nuxtApp.$firebase as FirebaseServices | undefined
    if (fb?.configured && fb.auth) {
      await signOut(fb.auth).catch(() => {})
    }
    user.value = null
    persistLocal()
  }

  function updateUserProfile(partial: Partial<UserProfile>): void {
    if (!user.value) return
    user.value = { ...user.value, ...partial }
    persistLocal()
    if (user.value.uid) {
      useFirebaseDb().saveUserProfile(user.value.uid, user.value).catch(() => {})
    }
  }

  function addAddress(addr: Omit<Address, 'id'>): Address {
    const created: Address = {
      id: `addr-${Date.now()}`,
      ...addr,
      userId: user.value?.uid
    }
    if (created.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }
    addresses.value.push(created)
    persistLocal()
    if (user.value?.uid) {
      useFirebaseDb().saveAddress(user.value.uid, created).catch(() => {})
    }
    return created
  }

  function updateAddress(updated: Address): void {
    if (updated.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: a.id === updated.id }))
    }
    addresses.value = addresses.value.map((a) => (a.id === updated.id ? updated : a))
    persistLocal()
    if (user.value?.uid) {
      useFirebaseDb().saveAddress(user.value.uid, updated).catch(() => {})
    }
  }

  function removeAddress(id: string): void {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    persistLocal()
    useFirebaseDb().removeAddressDoc(id).catch(() => {})
  }

  function addPet(pet: Omit<PetProfile, 'id'>): void {
    pets.value.push({ id: `pet-${Date.now()}`, ...pet })
    persistLocal()
  }

  function removePet(id: string): void {
    pets.value = pets.value.filter((p) => p.id !== id)
    persistLocal()
  }

  function addParaPuan(earned: number): void {
    paraPuanBalance.value = Number((paraPuanBalance.value + earned).toFixed(2))
    persistLocal()
  }

  return {
    user,
    isAuthenticated,
    paraPuanBalance,
    addresses,
    pets,
    hydrated,
    loading,
    error,
    hydrate,
    login,
    loginWithGoogle,
    register,
    resetPassword,
    logout,
    updateUserProfile,
    addAddress,
    updateAddress,
    removeAddress,
    addPet,
    removePet,
    addParaPuan
  }
})
