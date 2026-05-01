import type { AuthChangeEvent, Session } from '@supabase/supabase-js'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { isSupabaseConfigured, supabase } from '@/plugins/supabase'
import {
  restoreCurrentUser,
  signInDemo,
  signInWithEmail,
  signOutDemo,
  signOutUser,
  signUpWithEmail,
} from '@/services/authService'
import type { AppUser } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  const isLoading = ref(false)
  const isInitialized = ref(false)

  const isAuthenticated = computed(() => Boolean(user.value))
  const isDemoMode = computed(() => !isSupabaseConfigured || user.value?.id === 'demo-user')

  /**
   * Инициализирует авторизацию, восстанавливает сессию и подписывается на изменения Supabase Auth.
   */
  async function init() {
    if (isInitialized.value) {
      return
    }

    try {
      isLoading.value = true
      user.value = await restoreCurrentUser()

      if (supabase) {
        supabase.auth.onAuthStateChange(handleAuthStateChange)
      }
    } finally {
      isLoading.value = false
      isInitialized.value = true
    }
  }

  /**
   * Синхронизирует локальное состояние пользователя с событиями Supabase Auth.
   */
  function handleAuthStateChange(_event: AuthChangeEvent, session: Session | null) {
    user.value = session?.user
      ? {
          id: session.user.id,
          email: session.user.email ?? 'unknown@email.local',
        }
      : null
  }

  /**
   * Выполняет вход через email и password.
   */
  async function login(email: string, password: string) {
    isLoading.value = true

    try {
      user.value = await signInWithEmail(email, password)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Создаёт пользователя через email и password.
   */
  async function register(email: string, password: string) {
    isLoading.value = true

    try {
      user.value = await signUpWithEmail(email, password)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Включает demo-режим без Supabase.
   */
  function enterDemo() {
    user.value = signInDemo()
  }

  /**
   * Выходит из приложения и очищает локальную demo-сессию при необходимости.
   */
  async function logout() {
    isLoading.value = true

    try {
      await signOutUser()
      signOutDemo()
      user.value = null
    } finally {
      isLoading.value = false
    }
  }

  return {
    user,
    isLoading,
    isInitialized,
    isAuthenticated,
    isDemoMode,
    init,
    login,
    register,
    enterDemo,
    logout,
  }
})
