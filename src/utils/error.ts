import { z } from 'zod'

export type FieldErrors<TField extends string = string> = Partial<Record<TField, string>>

/**
 * Приводит неизвестную ошибку к тексту, который безопасно показать пользователю.
 */
export function getErrorMessage(error: unknown, fallback = 'Что-то пошло не так'): string {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return fallback
}

/**
 * Преобразует ошибку Zod в объект вида `{ fieldName: message }`.
 */
export function mapZodErrors<TField extends string>(error: z.ZodError): FieldErrors<TField> {
  return error.issues.reduce<FieldErrors<TField>>((acc, issue) => {
    const fieldName = issue.path[0]

    if (typeof fieldName === 'string' && !acc[fieldName as TField]) {
      acc[fieldName as TField] = issue.message
    }

    return acc
  }, {})
}
