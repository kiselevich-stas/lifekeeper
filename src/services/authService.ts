import type { Session } from '@supabase/supabase-js'
import { getSupabaseClient, isSupabaseConfigured, supabase } from '@/plugins/supabase'
import type { AppUser } from '@/types/auth'

const DEMO_AUTH_KEY = 'lifekeeper-demo-auth'

/**
 * Преобразует Supabase user в минимальный пользовательский объект приложения.
 */
function mapSupabaseUser(session: Session | null): AppUser | null {
  if (!session?.user) {
    return null
  }

  return {
    id: session.user.id,
    email: session.user.email ?? 'unknown@email.local',
  }
}

/**
 * Возвращает сохранённого demo-пользователя из localStorage.
 */
export function getDemoUser(): AppUser | null {
  const rawValue = localStorage.getItem(DEMO_AUTH_KEY)

  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(rawValue) as AppUser
  } catch {
    localStorage.removeItem(DEMO_AUTH_KEY)
    return null
  }
}

/**
 * Создаёт demo-сессию. Нужна, чтобы интерфейс можно было посмотреть без Supabase.
 */
export function signInDemo(): AppUser {
  const user: AppUser = {
    id: 'demo-user',
    email: 'demo@lifekeeper.app',
  }

  localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify(user))
  return user
}

/**
 * Удаляет demo-сессию из localStorage.
 */
export function signOutDemo(): void {
  localStorage.removeItem(DEMO_AUTH_KEY)
}

/**
 * Восстанавливает текущего пользователя: Supabase-сессию или demo-сессию.
 */
export async function restoreCurrentUser(): Promise<AppUser | null> {
  if (!isSupabaseConfigured || !supabase) {
    return getDemoUser()
  }

  const { data, error } = await supabase.auth.getSession()

  if (error) {
    throw error
  }

  return mapSupabaseUser(data.session)
}

/**
 * Выполняет вход через Supabase Auth.
 */
export async function signInWithEmail(email: string, password: string): Promise<AppUser> {
  const client = getSupabaseClient()
  const { data, error } = await client.auth.signInWithPassword({ email, password })

  if (error) {
    throw error
  }

  const user = mapSupabaseUser(data.session)

  if (!user) {
    throw new Error('Не удалось получить пользователя после входа.')
  }

  return user
}

/**
 * Регистрирует пользователя через Supabase Auth.
 */
export async function signUpWithEmail(email: string, password: string): Promise<AppUser | null> {
  const client = getSupabaseClient()
  const { data, error } = await client.auth.signUp({ email, password })

  if (error) {
    throw error
  }

  return mapSupabaseUser(data.session)
}

/**
 * Завершает текущую сессию.
 */
export async function signOutUser(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    signOutDemo()
    return
  }

  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}
