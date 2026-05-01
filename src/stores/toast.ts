import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export type ToastItem = {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

type CreateToastPayload = Omit<ToastItem, 'id'>

const DEFAULT_DURATION = 4200

function createToastId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useToastStore = defineStore('toast', () => {
  const items = ref<ToastItem[]>([])

  const toasts = computed(() => items.value)

  /**
   * Показывает toast любого типа. Если duration = 0, toast не закрывается автоматически.
   */
  function show(payload: CreateToastPayload) {
    const toast: ToastItem = {
      id: createToastId(),
      duration: DEFAULT_DURATION,
      ...payload,
    }

    items.value.push(toast)

    if (toast.duration !== 0) {
      window.setTimeout(() => {
        remove(toast.id)
      }, toast.duration)
    }
  }

  /** Показывает успешное уведомление. */
  function success(title: string, message?: string) {
    show({ type: 'success', title, message })
  }

  /** Показывает уведомление об ошибке. */
  function error(title: string, message?: string) {
    show({ type: 'error', title, message, duration: 6200 })
  }

  /** Показывает предупреждение. */
  function warning(title: string, message?: string) {
    show({ type: 'warning', title, message })
  }

  /** Показывает информационное уведомление. */
  function info(title: string, message?: string) {
    show({ type: 'info', title, message })
  }

  /** Удаляет toast по id. */
  function remove(id: string) {
    items.value = items.value.filter((toast) => toast.id !== id)
  }

  /** Полностью очищает список уведомлений. */
  function clear() {
    items.value = []
  }

  return {
    toasts,
    show,
    success,
    error,
    warning,
    info,
    remove,
    clear,
  }
})
