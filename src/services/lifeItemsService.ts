import { getSupabaseClient, isSupabaseConfigured, supabase } from '@/plugins/supabase'
import { createLifeItemSchema, updateLifeItemSchema, type CreateLifeItemInput, type UpdateLifeItemInput } from '@/schemas/lifeItem.schema'
import type { LifeItem } from '@/types/lifeItem'
import { demoLifeItems } from '@/utils/demoLifeItems'

const DEMO_ITEMS_KEY = 'lifekeeper-demo-items'

/**
 * Читает demo-записи из localStorage или создаёт стартовый набор.
 */
function getDemoItems(): LifeItem[] {
  const rawValue = localStorage.getItem(DEMO_ITEMS_KEY)

  if (!rawValue) {
    localStorage.setItem(DEMO_ITEMS_KEY, JSON.stringify(demoLifeItems))
    return demoLifeItems
  }

  try {
    return JSON.parse(rawValue) as LifeItem[]
  } catch {
    localStorage.setItem(DEMO_ITEMS_KEY, JSON.stringify(demoLifeItems))
    return demoLifeItems
  }
}

/**
 * Сохраняет demo-записи в localStorage.
 */
function saveDemoItems(items: LifeItem[]): void {
  localStorage.setItem(DEMO_ITEMS_KEY, JSON.stringify(items))
}

/**
 * Возвращает активные записи пользователя, отсортированные по дате.
 */
export async function fetchLifeItems(): Promise<LifeItem[]> {
  if (!isSupabaseConfigured || !supabase) {
    return getDemoItems()
      .filter((item) => !item.is_archived)
      .sort((firstItem, secondItem) => firstItem.due_date.localeCompare(secondItem.due_date))
  }

  const { data, error } = await getSupabaseClient()
    .from('life_items')
    .select('*')
    .eq('is_archived', false)
    .order('due_date', { ascending: true })

  if (error) {
    throw error
  }

  return data ?? []
}

/**
 * Возвращает одну запись по id.
 */
export async function fetchLifeItemById(id: string): Promise<LifeItem | null> {
  if (!isSupabaseConfigured || !supabase) {
    return getDemoItems().find((item) => item.id === id) ?? null
  }

  const { data, error } = await getSupabaseClient()
    .from('life_items')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

/**
 * Создаёт новую запись после Zod-валидации входных данных.
 */
export async function createLifeItem(payload: CreateLifeItemInput, userId: string): Promise<LifeItem> {
  const validatedPayload = createLifeItemSchema.parse(payload)

  if (!isSupabaseConfigured || !supabase) {
    const now = new Date().toISOString()
    const newItem: LifeItem = {
      id: `demo-${crypto.randomUUID()}`,
      user_id: userId,
      ...validatedPayload,
      is_done: false,
      is_archived: false,
      created_at: now,
      updated_at: now,
    }

    const items = [newItem, ...getDemoItems()]
    saveDemoItems(items)
    return newItem
  }

  const { data, error } = await getSupabaseClient()
    .from('life_items')
    .insert({
      ...validatedPayload,
      user_id: userId,
    })
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

/**
 * Обновляет запись. Принимает только поля, разрешённые схемой updateLifeItemSchema.
 */
export async function updateLifeItem(id: string, payload: UpdateLifeItemInput): Promise<LifeItem> {
  const validatedPayload = updateLifeItemSchema.parse(payload)

  if (!isSupabaseConfigured || !supabase) {
    const items = getDemoItems()
    const itemIndex = items.findIndex((item) => item.id === id)

    if (itemIndex === -1) {
      throw new Error('Запись не найдена.')
    }

    const updatedItem: LifeItem = {
      ...items[itemIndex],
      ...validatedPayload,
      updated_at: new Date().toISOString(),
    }

    items[itemIndex] = updatedItem
    saveDemoItems(items)
    return updatedItem
  }

  const { data, error } = await getSupabaseClient()
    .from('life_items')
    .update(validatedPayload)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

/**
 * Переносит запись в архив без физического удаления.
 */
export async function archiveLifeItem(id: string): Promise<void> {
  await updateLifeItem(id, { is_archived: true })
}

/**
 * Удаляет запись полностью.
 */
export async function deleteLifeItem(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    saveDemoItems(getDemoItems().filter((item) => item.id !== id))
    return
  }

  const { error } = await getSupabaseClient()
    .from('life_items')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }
}
