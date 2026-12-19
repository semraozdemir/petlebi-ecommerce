import { storeToRefs } from 'pinia'
import { useUiStore } from '~/stores/ui'
import type { ToastVariant } from '~/types'

export function useToast() {
  const uiStore = useUiStore()
  const { toast } = storeToRefs(uiStore)

  function showToast(message: string, variant: ToastVariant = 'success'): void {
    uiStore.notify(message, variant)
  }

  return {
    toast,
    showToast
  }
}
