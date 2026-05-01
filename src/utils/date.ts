const MS_IN_DAY = 1000 * 60 * 60 * 24

/**
 * Нормализует дату к началу дня, чтобы сравнение сроков не зависело от текущего времени.
 */
export function startOfDay(date: Date): Date {
  const normalizedDate = new Date(date)
  normalizedDate.setHours(0, 0, 0, 0)
  return normalizedDate
}

/**
 * Возвращает количество дней от сегодняшней даты до указанного ISO-дня.
 * Отрицательное значение означает, что срок уже прошёл.
 */
export function getDaysUntil(dateIso: string): number {
  const today = startOfDay(new Date())
  const targetDate = startOfDay(new Date(dateIso))

  return Math.ceil((targetDate.getTime() - today.getTime()) / MS_IN_DAY)
}

/**
 * Форматирует ISO-дату в человекочитаемый русский формат.
 */
export function formatDateRu(dateIso: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateIso))
}

/**
 * Возвращает короткую подпись для количества дней до срока.
 */
export function formatDaysLeft(daysLeft: number, isDone = false): string {
  if (isDone) {
    return 'закрыто'
  }

  if (daysLeft < 0) {
    return `${Math.abs(daysLeft)} дн. назад`
  }

  if (daysLeft === 0) {
    return 'сегодня'
  }

  return `${daysLeft} дн.`
}
