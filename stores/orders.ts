import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Order, UserReviewRecord } from '~/types'
import { useAuthStore } from './auth'

const ORDERS_STORAGE_KEY = 'petlebi_orders_v2'

const INITIAL_ORDERS: Order[] = [
  {
    id: 'PTL-2026-84921',
    date: '14 Kasım 2026',
    status: 'Teslim Edildi',
    total: 2928,
    earnedPuan: 117.12,
    itemsCount: 2,
    paymentMethod: 'card',
    shippingMethod: 'standard',
    addressSummary: 'Özlüce Mah. Ahmet Taner Kışlalı Blv. No:42 D:8, Nilüfer / Bursa',
    items: [
      {
        id: 101,
        slug: 'royal-canin-sterilised-37-kisirlastirilmis-kedi-mamasi-4kg',
        title: 'Royal Canin Sterilised 37 Kısırlaştırılmış Kedi Maması 4 kg',
        qty: 1,
        price: 2239,
        image: 'https://images.petlebi.com/v7/_ptlb/up/category/royal-canin-kedi-mamasi-10kg.jpg'
      },
      {
        id: 109,
        slug: 'ever-clean-extra-strong-clumping-kokusuz-kedi-kumu-10lt',
        title: 'Ever Clean Extra Strong Clumping Kokusuz Kedi Kumu 10 lt',
        qty: 1,
        price: 689,
        image: 'https://images.petlebi.com/v7/_ptlb/up/ecommerce/product/sm_ever-clean-dogal-kedi-kumu-352106886.jpg'
      }
    ]
  }
]

const INITIAL_REVIEWS: UserReviewRecord[] = [
  {
    id: 'rev-101',
    productId: 101,
    productSlug: 'royal-canin-sterilised-37-kisirlastirilmis-kedi-mamasi-4kg',
    productTitle: 'Royal Canin Sterilised 37 Kısırlaştırılmış Kedi Maması 4 kg',
    productImage: 'https://images.petlebi.com/v7/_ptlb/up/category/royal-canin-kedi-mamasi-10kg.jpg',
    author: 'Semra Y.',
    rating: 5,
    text: 'SKT tarihi çok yeni geldi ve paketleme çift oluklu kolide sapasağlam ulaştı. Kedim çok severek yiyor.',
    hasPhoto: true,
    helpful: 14,
    date: '16 Kasım 2026'
  }
]

interface StoredOrderSnapshot {
  orders: Order[]
  reviews: UserReviewRecord[]
}

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([...INITIAL_ORDERS])
  const reviews = ref<UserReviewRecord[]>([...INITIAL_REVIEWS])
  const hydrated = ref<boolean>(false)

  function persist(): void {
    if (!import.meta.client) return
    try {
      const payload: StoredOrderSnapshot = {
        orders: orders.value,
        reviews: reviews.value
      }
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore
    }
  }

  function hydrate(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredOrderSnapshot>
        if (Array.isArray(parsed.orders) && parsed.orders.length) orders.value = parsed.orders
        if (Array.isArray(parsed.reviews) && parsed.reviews.length) reviews.value = parsed.reviews
      }
    } catch {
      // ignore
    }
  }

  function createOrder(orderData: Omit<Order, 'id' | 'date' | 'status'>): Order {
    const authStore = useAuthStore()
    const created: Order = {
      id: `PTL-2026-${Math.floor(10000 + Math.random() * 89999)}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'Hazırlanıyor',
      userId: authStore.user?.uid,
      ...orderData
    }
    orders.value.unshift(created)
    authStore.addParaPuan(created.earnedPuan || 0)
    persist()

    if (authStore.user?.uid) {
      useFirebaseDb().saveOrder(authStore.user.uid, created).catch(() => {})
    }
    return created
  }

  function getOrderById(id: string): Order | undefined {
    return orders.value.find((o) => o.id === id)
  }

  function addReview(payload: Omit<UserReviewRecord, 'id' | 'date' | 'helpful'>): UserReviewRecord {
    const authStore = useAuthStore()
    const record: UserReviewRecord = {
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
      helpful: 0,
      userId: authStore.user?.uid,
      ...payload
    }
    reviews.value.unshift(record)
    persist()

    if (authStore.user?.uid) {
      useFirebaseDb().saveReview(authStore.user.uid, record).catch(() => {})
    }
    return record
  }

  function setFromCloud(remoteOrders: Order[], remoteReviews: UserReviewRecord[]): void {
    if (remoteOrders.length) {
      orders.value = remoteOrders
    }
    if (remoteReviews.length) {
      reviews.value = remoteReviews
    }
    persist()
  }

  return {
    orders,
    reviews,
    hydrated,
    hydrate,
    setFromCloud,
    createOrder,
    getOrderById,
    addReview
  }
})
