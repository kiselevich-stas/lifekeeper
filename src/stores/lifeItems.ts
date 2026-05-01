import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { archiveLifeItem, createLifeItem, deleteLifeItem, fetchLifeItems, updateLifeItem } from '@/services/lifeItemsService'
import type { CreateLifeItemInput, UpdateLifeItemInput } from '@/schemas/lifeItem.schema'
import type { LifeItem } from '@/types/lifeItem'
import { getLifeItemStatus } from '@/utils/lifeItemStatus'

export const useLifeItemsStore = defineStore('lifeItems', () => {
  const items = ref<LifeItem[]>([])
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)
  const hasLoaded = ref(false)

  const expiredItems = computed(() => items.value.filter((item) => getLifeItemStatus(item) === 'expired'))
  const soonItems = computed(() => items.value.filter((item) => getLifeItemStatus(item) === 'soon'))
  const laterItems = computed(() => items.value.filter((item) => getLifeItemStatus(item) === 'later'))
  const doneItems = computed(() => items.value.filter((item) => getLifeItemStatus(item) === 'done'))

  /**
   * Загружает активные записи пользователя из Supabase или demo-хранилища.
   */
  async function loadItems(options?: { force?: boolean }) {
    if (hasLoaded.value && !options?.force) {
      return items.value
    }

    if (isLoading.value) {
      return items.value
    }

    try {
      isLoading.value = true
      errorMessage.value = null
      items.value = await fetchLifeItems()
      hasLoaded.value = true
      return items.value
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить записи.'
      throw error
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Создаёт запись и обновляет локальный список.
   */
  async function createItem(payload: CreateLifeItemInput, userId: string) {
    const createdItem = await createLifeItem(payload, userId)
    items.value = [createdItem, ...items.value]
    hasLoaded.value = true
    return createdItem
  }

  /**
   * Обновляет запись и синхронизирует локальное состояние.
   */
  async function updateItem(id: string, payload: UpdateLifeItemInput) {
    const updatedItem = await updateLifeItem(id, payload)
    items.value = items.value.map((item) => (item.id === id ? updatedItem : item))
    return updatedItem
  }

  /**
   * Архивирует запись и убирает её из dashboard.
   */
  async function archiveItem(id: string) {
    await archiveLifeItem(id)
    items.value = items.value.filter((item) => item.id !== id)
    hasLoaded.value = true
  }

  /**
   * Удаляет запись полностью.
   */
  async function removeItem(id: string) {
    await deleteLifeItem(id)
    items.value = items.value.filter((item) => item.id !== id)
    hasLoaded.value = true
  }

  return {
    items,
    isLoading,
    errorMessage,
    hasLoaded,
    expiredItems,
    soonItems,
    laterItems,
    doneItems,
    loadItems,
    createItem,
    updateItem,
    archiveItem,
    removeItem,
  }
})
