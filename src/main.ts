import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { useAuthStore } from './stores/auth'
import './assets/styles/main.css'

/**
 * Точка входа приложения: подключает Pinia, восстанавливает auth-сессию и монтирует Vue.
 */
async function bootstrap() {
  const app = createApp(App)
  const pinia = createPinia()

  app.use(pinia)

  const authStore = useAuthStore(pinia)
  await authStore.init()

  app.use(router)
  app.mount('#app')
}

void bootstrap()
