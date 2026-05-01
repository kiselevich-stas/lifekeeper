<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { getErrorMessage } from '@/utils/error'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToastStore()

/**
 * Завершает текущую сессию и возвращает пользователя на экран входа.
 */
async function handleLogout() {
  try {
    await authStore.logout()
    toast.success('Вы вышли из аккаунта')
    await router.push('/login')
  } catch (error) {
    toast.error('Не удалось выйти', getErrorMessage(error))
  }
}
</script>

<template>
  <aside class="sidebar">
    <RouterLink to="/" class="sidebar__logo">
      <span class="logo-mark">L</span>

      <span class="sidebar__brand">
        <strong class="sidebar__title">LifeKeeper</strong>
        <span class="sidebar__subtitle">личный центр сроков</span>
      </span>
    </RouterLink>

    <nav class="sidebar__nav" aria-label="Основная навигация">
      <span class="sidebar__nav-label">Навигация</span>

      <RouterLink to="/" class="sidebar__link">
        <span class="sidebar__link-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 10.5L12 4L20 10.5V19A1.5 1.5 0 0 1 18.5 20.5H5.5A1.5 1.5 0 0 1 4 19V10.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M9.5 20.5V14.5H14.5V20.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="sidebar__link-text">Главная</span>
      </RouterLink>

      <RouterLink to="/records" class="sidebar__link">
        <span class="sidebar__link-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="5" y="4.5" width="14" height="15" rx="3" stroke="currentColor" stroke-width="1.8"/>
            <path d="M8 9H16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M8 13H16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="sidebar__link-text">Записи</span>
      </RouterLink>

      <RouterLink to="/statistics" class="sidebar__link">
        <span class="sidebar__link-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 4.5A7.5 7.5 0 1 0 19.5 12H12V4.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M13.5 4.65A7.5 7.5 0 0 1 19.35 10.5H13.5V4.65Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="sidebar__link-text">Статистика</span>
      </RouterLink>

      <RouterLink to="/appearance" class="sidebar__link">
        <span class="sidebar__link-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 4.75L13.68 6.48L16 6.13L16.83 8.33L19 9.5L18.17 11.7L19 13.9L16.83 15.07L16 17.27L13.68 16.92L12 18.65L10.32 16.92L8 17.27L7.17 15.07L5 13.9L5.83 11.7L5 9.5L7.17 8.33L8 6.13L10.32 6.48L12 4.75Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            <circle cx="12" cy="11.7" r="2.5" stroke="currentColor" stroke-width="1.6"/>
          </svg>
        </span>
        <span class="sidebar__link-text">Интерфейс</span>
      </RouterLink>
    </nav>

    <footer class="sidebar__footer">
      <div class="sidebar__footer-top">
        <AppBadge :variant="authStore.isDemoMode ? 'warning' : 'success'">
          {{ authStore.isDemoMode ? 'Demo' : 'Supabase' }}
        </AppBadge>

        <AppBadge variant="primary">Online</AppBadge>
      </div>

      <div>
        <strong class="sidebar__user-email">
          {{ authStore.user?.email }}
        </strong>
        <span class="sidebar__user-caption">активная сессия</span>
      </div>

      <AppButton variant="secondary" block @click="handleLogout">
        Выйти
      </AppButton>
    </footer>
  </aside>
</template>
