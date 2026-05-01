/**
 * Форматирует сумму для карточек. Если сумма не задана, возвращает пустую строку.
 */
export function formatMoney(amount: number | null, currency = '₽'): string {
  if (amount === null || Number.isNaN(amount)) {
    return ''
  }

  return `${amount.toLocaleString('ru-RU')} ${currency}`
}
