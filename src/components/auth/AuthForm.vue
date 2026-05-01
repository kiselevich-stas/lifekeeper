<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import { authSchema, type AuthFormValues } from '@/schemas/auth.schema'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { getErrorMessage, mapZodErrors, type FieldErrors } from '@/utils/error'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToastStore()

const mode = ref<'login' | 'register'>('login')
const fieldErrors = ref<FieldErrors<keyof AuthFormValues & string>>({})

const form = reactive<AuthFormValues>({
  email: '',
  password: '',
})

async function handleSubmit() {
  const validationResult = authSchema.safeParse(form)

  if (!validationResult.success) {
    fieldErrors.value = mapZodErrors(validationResult.error)
    toast.error('Проверь форму', 'Email или пароль заполнены некорректно.')
    return
  }

  try {
    fieldErrors.value = {}

    if (mode.value === 'login') {
      await authStore.login(validationResult.data.email, validationResult.data.password)
      toast.success('Ты вошёл в LifeKeeper')
    } else {
      await authStore.register(validationResult.data.email, validationResult.data.password)
      toast.success('Аккаунт создан', 'Если включено подтверждение email, проверь почту.')
    }

    await router.push('/')
  } catch (error) {
    toast.error('Ошибка авторизации', getErrorMessage(error, 'Попробуй ещё раз.'))
  }
}

async function handleDemoLogin() {
  authStore.enterDemo()
  toast.info('Demo-режим включён', 'Можно посмотреть интерфейс без Supabase.')
  await router.push('/')
}
</script>

<template>
  <section class="card card--product auth-card">
    <h2>{{ mode === 'login' ? 'Войти' : 'Создать аккаунт' }}</h2>

    <p>
      {{ mode === 'login'
        ? 'Продолжи работу со своими сроками и напоминаниями.'
        : 'Создай аккаунт, чтобы хранить личные записи в Supabase.' }}
    </p>

    <form class="auth-form" @submit.prevent="handleSubmit">
      <AppInput
        v-model="form.email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        autocomplete="email"
        :error="fieldErrors.email"
      />

      <AppInput
        v-model="form.password"
        label="Пароль"
        type="password"
        placeholder="Минимум 6 символов"
        autocomplete="current-password"
        :error="fieldErrors.password"
      />

      <AppButton type="submit" block :loading="authStore.isLoading">
        {{ mode === 'login' ? 'Войти' : 'Зарегистрироваться' }}
      </AppButton>

      <AppButton type="button" variant="secondary" block @click="handleDemoLogin">
        Войти в demo
      </AppButton>

      <button
        type="button"
        class="auth-switch"
        @click="mode = mode === 'login' ? 'register' : 'login'"
      >
        {{ mode === 'login'
          ? 'Нет аккаунта? Зарегистрироваться'
          : 'Уже есть аккаунт? Войти' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.auth-switch {
  border: 0;
  color: var(--color-muted-strong);
  background: transparent;
  font-weight: 800;
  transition: color 0.18s ease;
}

.auth-switch:hover {
  color: var(--color-text);
}
</style>
