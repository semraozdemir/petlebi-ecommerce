import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'
import type { Address, LoginCredentials, PetProfile, RegisterPayload } from '~/types'

export function useAuth() {
  const authStore = useAuthStore()
  const uiStore = useUiStore()
  const { user, isAuthenticated, paraPuanBalance, addresses, pets, loading, error } = storeToRefs(authStore)

  async function loginWithToast(creds: LoginCredentials): Promise<boolean> {
    try {
      await authStore.login(creds)
      uiStore.notify('Hoş geldiniz! Başarıyla giriş yapıldı.')
      return true
    } catch (err) {
      uiStore.notify(err instanceof Error ? err.message : 'Giriş yapılamadı.', 'error')
      return false
    }
  }

  async function loginGoogleWithToast(): Promise<boolean> {
    try {
      await authStore.loginWithGoogle()
      uiStore.notify('Google hesabınızla giriş yapıldı.')
      return true
    } catch (err) {
      uiStore.notify(err instanceof Error ? err.message : 'Google girişi başarısız.', 'error')
      return false
    }
  }

  async function registerWithToast(payload: RegisterPayload): Promise<boolean> {
    try {
      await authStore.register(payload)
      uiStore.notify('Üyeliğiniz oluşturuldu! Petlebi ailesine hoş geldiniz.')
      return true
    } catch (err) {
      uiStore.notify(err instanceof Error ? err.message : 'Kayıt işlemi başarısız.', 'error')
      return false
    }
  }

  async function logoutWithToast(): Promise<void> {
    await authStore.logout()
    uiStore.notify('Oturumunuz güvenli şekilde kapatıldı.', 'info')
  }

  function saveAddressWithToast(addr: Omit<Address, 'id'>): Address {
    const created = authStore.addAddress(addr)
    uiStore.notify(`"${created.title}" adresiniz kaydedildi.`)
    return created
  }

  function savePetWithToast(pet: Omit<PetProfile, 'id'>): void {
    authStore.addPet(pet)
    uiStore.notify(`${pet.name} dostunuz profilinize eklendi.`)
  }

  return {
    user,
    isAuthenticated,
    paraPuanBalance,
    addresses,
    pets,
    loading,
    error,
    hydrate: authStore.hydrate,
    login: loginWithToast,
    loginWithGoogle: loginGoogleWithToast,
    register: registerWithToast,
    resetPassword: authStore.resetPassword,
    logout: logoutWithToast,
    updateUserProfile: authStore.updateUserProfile,
    addAddress: saveAddressWithToast,
    updateAddress: authStore.updateAddress,
    removeAddress: authStore.removeAddress,
    addPet: savePetWithToast,
    removePet: authStore.removePet
  }
}
