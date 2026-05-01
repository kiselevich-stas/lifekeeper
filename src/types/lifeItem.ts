export type LifeItemCategory =
  | 'document'
  | 'subscription'
  | 'warranty'
  | 'medicine'
  | 'cosmetics'
  | 'food'
  | 'payment'
  | 'home'
  | 'other'

export type RepeatType = 'none' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'

export type LifeItemStatus = 'expired' | 'soon' | 'later' | 'done'

export type LifeItem = {
  id: string
  user_id: string
  title: string
  category: LifeItemCategory
  due_date: string
  reminder_days_before: number[]
  repeat_type: RepeatType
  amount: number | null
  currency: string | null
  notes: string | null
  is_done: boolean
  is_archived: boolean
  created_at: string
  updated_at: string
}

export type LifeItemFile = {
  id: string
  item_id: string
  user_id: string
  storage_path: string
  file_name: string
  mime_type: string | null
  size_bytes: number | null
  created_at: string
}
