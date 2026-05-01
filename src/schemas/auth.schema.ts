import { z } from 'zod'

export const authSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Введите email')
    .email('Введите корректный email'),
  password: z
    .string()
    .min(6, 'Пароль должен быть не короче 6 символов'),
})

export type AuthFormValues = z.infer<typeof authSchema>
