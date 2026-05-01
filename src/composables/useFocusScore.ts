import { computed, type Ref } from 'vue'
import type { LifeItem } from '@/types/lifeItem'
import { getLifeItemStatus } from '@/utils/lifeItemStatus'

/**
 * Рассчитывает условный показатель порядка: чем меньше просроченных и срочных записей, тем выше score.
 */
export function useFocusScore(items: Ref<LifeItem[]>) {
  const focusScore = computed(() => {
    if (!items.value.length) {
      return 100
    }

    const problemWeight = items.value.reduce((score, item) => {
      const status = getLifeItemStatus(item)

      if (status === 'expired') {
        return score + 1
      }

      if (status === 'soon') {
        return score + 0.5
      }

      return score
    }, 0)

    return Math.max(0, 100 - Math.round((problemWeight / items.value.length) * 100))
  })

  return {
    focusScore,
  }
}
