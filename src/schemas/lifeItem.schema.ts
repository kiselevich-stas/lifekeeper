import { z } from 'zod'

export const lifeItemCategorySchema = z.enum([
  'document',
  'subscription',
  'warranty',
  'medicine',
  'cosmetics',
  'food',
  'payment',
  'home',
  'other',
])

export const repeatTypeSchema = z.enum(['none', 'weekly', 'monthly', 'quarterly', 'yearly'])

const nullableNumberSchema = z.preprocess((value) => {
  if (value === '' || value === null || value === undefined) {
    return null
  }

  if (typeof value === 'string') {
    return Number(value)
  }

  return value
}, z.number({ invalid_type_error: 'Введите число' }).min(0, 'Сумма не может быть отрицательной').nullable())

export const createLifeItemSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Название должно быть не короче 2 символов')
    .max(120, 'Название слишком длинное'),
  category: lifeItemCategorySchema,
  due_date: z
    .string()
    .min(1, 'Укажите дату')
    .refine((value) => !Number.isNaN(new Date(value).getTime()), 'Некорректная дата'),
  reminder_days_before: z
    .array(z.number().int().min(0))
    .default([7, 30]),
  repeat_type: repeatTypeSchema.default('none'),
  amount: nullableNumberSchema.default(null),
  currency: z
    .string()
    .trim()
    .max(8, 'Код валюты слишком длинный')
    .nullable()
    .default('₽'),
  notes: z
    .string()
    .trim()
    .max(1000, 'Заметка слишком длинная')
    .nullable()
    .default(null),
})

export const updateLifeItemSchema = createLifeItemSchema.partial().extend({
  is_done: z.boolean().optional(),
  is_archived: z.boolean().optional(),
})

export type CreateLifeItemInput = z.infer<typeof createLifeItemSchema>
export type UpdateLifeItemInput = z.infer<typeof updateLifeItemSchema>
