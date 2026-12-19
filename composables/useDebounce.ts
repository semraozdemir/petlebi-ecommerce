import { ref, watch, type Ref } from 'vue'

/**
 * Arama ve filtre girişleri için tip güvenli debounce composable'ı.
 */
export function useDebounce<T>(source: Ref<T>, delayMs = 280): Ref<T> {
  const debounced = ref<T>(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(source, (next) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = next
    }, delayMs)
  })

  return debounced
}
