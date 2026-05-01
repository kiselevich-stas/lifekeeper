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

      <span>
        <strong class="sidebar__title">LifeKeeper</strong>
        <span class="sidebar__subtitle">личный центр сроков</span>
      </span>
    </RouterLink>

    <nav class="sidebar__nav" aria-label="Основная навигация">
      <RouterLink to="/" class="sidebar__link">
        <span class="sidebar__link-icon">⌘</span>
        <span class="sidebar__link-text">Главная</span>
      </RouterLink>

      <RouterLink to="/records" class="sidebar__link">
        <span class="sidebar__link-icon">□</span>
        <span class="sidebar__link-text">Записи</span>
      </RouterLink>

      <RouterLink to="/statistics" class="sidebar__link">
        <span class="sidebar__link-icon">◔</span>
        <span class="sidebar__link-text">Статистика</span>
      </RouterLink>
    </nav>

    <section class="sidebar__insight">
      <div class="sidebar__insight-icon">⚡</div>
      <strong>Фокус на порядке</strong>
      <p>
        Держи под рукой документы, платежи и подписки — именно они чаще всего
        превращаются в срочные проблемы.
      </p>
    </section>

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
