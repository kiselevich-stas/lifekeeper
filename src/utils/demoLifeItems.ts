import type { LifeItem } from '@/types/lifeItem'

const now = new Date()

function addDays(days: number): string {
  const date = new Date(now)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

/**
 * Стартовые записи для demo-режима без Supabase.
 */
export const demoLifeItems: LifeItem[] = [
  {
    id: 'demo-1',
    user_id: 'demo-user',
    title: 'ОСАГО на автомобиль',
    category: 'document',
    due_date: addDays(12),
    reminder_days_before: [7, 30],
    repeat_type: 'yearly',
    amount: 12400,
    currency: '₽',
    notes: 'Проверить предложения страховых заранее и продлить до окончания срока.',
    is_done: false,
    is_archived: false,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
  },
  {
    id: 'demo-2',
    user_id: 'demo-user',
    title: 'Подписка на облачное хранилище',
    category: 'subscription',
    due_date: addDays(3),
    reminder_days_before: [1, 7],
    repeat_type: 'monthly',
    amount: 299,
    currency: '₽',
    notes: 'Если место не используется, отменить автопродление.',
    is_done: false,
    is_archived: false,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
  },
  {
    id: 'demo-3',
    user_id: 'demo-user',
    title: 'Гарантия на ноутбук',
    category: 'warranty',
    due_date: addDays(48),
    reminder_days_before: [7, 30],
    repeat_type: 'none',
    amount: null,
    currency: null,
    notes: 'Чек лежит в папке Documents/Warranty.',
    is_done: false,
    is_archived: false,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
  },
  {
    id: 'demo-4',
    user_id: 'demo-user',
    title: 'Домашняя аптечка',
    category: 'medicine',
    due_date: addDays(-4),
    reminder_days_before: [1, 7],
    repeat_type: 'none',
    amount: null,
    currency: null,
    notes: 'Проверить сроки лекарств и заменить просроченные.',
    is_done: false,
    is_archived: false,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
  },
]
