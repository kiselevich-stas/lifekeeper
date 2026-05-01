import type { LifeItem, LifeItemStatus } from '@/types/lifeItem'
import { getDaysUntil } from './date'

/**
 * Определяет статус записи на основе даты и признака завершения.
 */
export function getLifeItemStatus(item: LifeItem): LifeItemStatus {
  if (item.is_done) {
    return 'done'
  }

  const daysLeft = getDaysUntil(item.due_date)

  if (daysLeft < 0) {
    return 'expired'
  }

  if (daysLeft <= 30) {
    return 'soon'
  }

  return 'later'
}

/**
 * Возвращает ширину прогресса для визуального индикатора срочности.
 */
export function getLifeItemProgress(daysLeft: number, isDone = false): number {
  if (isDone || daysLeft <= 0) {
    return 100
  }

  if (daysLeft >= 90) {
    return 18
  }

  return Math.max(18, 100 - Math.round((daysLeft / 90) * 100))
}
