import { computed, type Ref } from 'vue'
import type { LifeItem } from '@/types/lifeItem'
import { getLifeItemStatus } from '@/utils/lifeItemStatus'

export type LifeItemFilters = {
  search: Ref<string>
  category: Ref<string>
  status: Ref<string>
}

/**
 * Фильтрует записи по поиску, категории и статусу.
 */
export function useLifeItemFilters(items: Ref<LifeItem[]>, filters: LifeItemFilters) {
  const filteredItems = computed(() => {
    const normalizedSearch = filters.search.value.trim().toLowerCase()

    return items.value.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(normalizedSearch)
      const matchesCategory = filters.category.value ? item.category === filters.category.value : true
      const matchesStatus = filters.status.value ? getLifeItemStatus(item) === filters.status.value : true

      return matchesSearch && matchesCategory && matchesStatus
    })
  })

  return {
    filteredItems,
  }
}
