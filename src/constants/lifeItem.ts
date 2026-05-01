import type { SelectOption } from '@/types/ui'
import type { LifeItemCategory, RepeatType } from '@/types/lifeItem'

export const LIFE_ITEM_CATEGORY_LABELS: Record<LifeItemCategory, string> = {
  document: 'Документ',
  subscription: 'Подписка',
  warranty: 'Гарантия',
  medicine: 'Лекарство',
  cosmetics: 'Косметика',
  food: 'Продукт',
  payment: 'Платёж',
  home: 'Дом',
  other: 'Другое',
}

export const LIFE_ITEM_CATEGORY_ICONS: Record<LifeItemCategory, string> = {
  document: '📄',
  subscription: '💳',
  warranty: '🛡️',
  medicine: '💊',
  cosmetics: '✨',
  food: '🥑',
  payment: '₽',
  home: '🏠',
  other: '•',
}

export const LIFE_ITEM_CATEGORY_OPTIONS: SelectOption[] = [
  { label: 'Документ', value: 'document' },
  { label: 'Подписка', value: 'subscription' },
  { label: 'Гарантия', value: 'warranty' },
  { label: 'Лекарство', value: 'medicine' },
  { label: 'Косметика', value: 'cosmetics' },
  { label: 'Продукт', value: 'food' },
  { label: 'Платёж', value: 'payment' },
  { label: 'Дом', value: 'home' },
  { label: 'Другое', value: 'other' },
]

export const LIFE_ITEM_FILTER_CATEGORY_OPTIONS: SelectOption[] = [
  { label: 'Все категории', value: '' },
  ...LIFE_ITEM_CATEGORY_OPTIONS,
]

export const REPEAT_TYPE_LABELS: Record<RepeatType, string> = {
  none: 'Не повторять',
  weekly: 'Каждую неделю',
  monthly: 'Каждый месяц',
  quarterly: 'Каждый квартал',
  yearly: 'Каждый год',
}

export const REPEAT_TYPE_OPTIONS: SelectOption[] = [
  { label: 'Не повторять', value: 'none' },
  { label: 'Каждую неделю', value: 'weekly' },
  { label: 'Каждый месяц', value: 'monthly' },
  { label: 'Каждый квартал', value: 'quarterly' },
  { label: 'Каждый год', value: 'yearly' },
]

export const LIFE_ITEM_STATUS_OPTIONS: SelectOption[] = [
  { label: 'Все статусы', value: '' },
  { label: 'Просрочено', value: 'expired' },
  { label: 'Скоро истекает', value: 'soon' },
  { label: 'Позже', value: 'later' },
  { label: 'Готово', value: 'done' },
]
