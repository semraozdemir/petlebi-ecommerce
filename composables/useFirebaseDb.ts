import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  type Firestore
} from 'firebase/firestore'
import type { Address, CartItem, Order, UserProfile, UserReviewRecord } from '~/types'
import type { FirebaseServices } from '~/plugins/firebase.client'

function getDb(): Firestore | null {
  if (!import.meta.client) return null
  const nuxtApp = useNuxtApp()
  const fb = nuxtApp.$firebase as FirebaseServices | undefined
  return fb?.configured && fb.db ? fb.db : null
}

/**
 * Firestore 6 koleksiyon (users, carts, favorites, addresses, orders, reviews) için
 * tip güvenli yardımcı katman. Firebase anahtarları yoksa sessizce yerel duruma düşer.
 */
export function useFirebaseDb() {
  async function saveUserProfile(uid: string, profile: UserProfile): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(doc(db, 'users', uid), { ...profile, uid, updatedAt: new Date().toISOString() }, { merge: true })
  }

  async function loadUserProfile(uid: string): Promise<UserProfile | null> {
    const db = getDb()
    if (!db || !uid) return null
    const snap = await getDoc(doc(db, 'users', uid))
    return snap.exists() ? (snap.data() as UserProfile) : null
  }

  async function syncCart(uid: string, items: CartItem[]): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(doc(db, 'carts', uid), { userId: uid, items, updatedAt: new Date().toISOString() })
  }

  async function loadCart(uid: string): Promise<CartItem[]> {
    const db = getDb()
    if (!db || !uid) return []
    const snap = await getDoc(doc(db, 'carts', uid))
    if (!snap.exists()) return []
    const data = snap.data() as { items?: CartItem[] }
    return Array.isArray(data.items) ? data.items : []
  }

  async function syncFavorites(uid: string, productIds: number[], priceAlerts: number[]): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(
      doc(db, 'favorites', uid),
      { userId: uid, productIds, priceAlerts, updatedAt: new Date().toISOString() },
      { merge: true }
    )
  }

  async function loadFavorites(uid: string): Promise<{ productIds: number[]; priceAlerts: number[] } | null> {
    const db = getDb()
    if (!db || !uid) return null
    const snap = await getDoc(doc(db, 'favorites', uid))
    if (!snap.exists()) return null
    const data = snap.data() as { productIds?: number[]; priceAlerts?: number[] }
    return {
      productIds: Array.isArray(data.productIds) ? data.productIds : [],
      priceAlerts: Array.isArray(data.priceAlerts) ? data.priceAlerts : []
    }
  }

  async function saveAddress(uid: string, address: Address): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(doc(db, 'addresses', address.id), { ...address, userId: uid })
  }

  async function removeAddressDoc(addressId: string): Promise<void> {
    const db = getDb()
    if (!db || !addressId) return
    await deleteDoc(doc(db, 'addresses', addressId))
  }

  async function loadAddresses(uid: string): Promise<Address[]> {
    const db = getDb()
    if (!db || !uid) return []
    const q = query(collection(db, 'addresses'), where('userId', '==', uid))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as Address)
  }

  async function saveOrder(uid: string, order: Order): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(doc(db, 'orders', order.id), { ...order, userId: uid, createdAt: new Date().toISOString() })
  }

  async function loadOrders(uid: string): Promise<Order[]> {
    const db = getDb()
    if (!db || !uid) return []
    const q = query(collection(db, 'orders'), where('userId', '==', uid))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as Order)
  }

  async function saveReview(uid: string, review: UserReviewRecord): Promise<void> {
    const db = getDb()
    if (!db || !uid) return
    await setDoc(doc(db, 'reviews', review.id), { ...review, userId: uid })
  }

  async function loadUserReviews(uid: string): Promise<UserReviewRecord[]> {
    const db = getDb()
    if (!db || !uid) return []
    const q = query(collection(db, 'reviews'), where('userId', '==', uid))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as UserReviewRecord)
  }

  return {
    saveUserProfile,
    loadUserProfile,
    syncCart,
    loadCart,
    syncFavorites,
    loadFavorites,
    saveAddress,
    removeAddressDoc,
    loadAddresses,
    saveOrder,
    loadOrders,
    saveReview,
    loadUserReviews
  }
}
