<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { LIFE_ITEM_CATEGORY_ICONS, LIFE_ITEM_CATEGORY_LABELS, REPEAT_TYPE_LABELS } from '@/constants/lifeItem'
import { fetchLifeItemById } from '@/services/lifeItemsService'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import type { LifeItem } from '@/types/lifeItem'
import { formatDateRu, formatDaysLeft, getDaysUntil } from '@/utils/date'
import { getErrorMessage } from '@/utils/error'
import { getLifeItemStatus } from '@/utils/lifeItemStatus'
import { formatMoney } from '@/utils/money'

const route = useRoute()
const router = useRouter()
const toast = useToastStore()
const lifeItemsStore = useLifeItemsStore()

const item = ref<LifeItem | null>(null)
const isLoading = ref(false)

const status = computed(() => (item.value ? getLifeItemStatus(item.value) : 'later'))
const daysLeft = computed(() => (item.value ? getDaysUntil(item.value.due_date) : 0))
const formattedAmount = computed(() => (item.value ? formatMoney(item.value.amount, item.value.currency ?? '₽') : ''))

async function loadItem() {
  try {
    isLoading.value = true
    item.value = await fetchLifeItemById(String(route.params.id))
  } catch (error) {
    toast.error('Не удалось открыть запись', getErrorMessage(error))
  } finally {
    isLoading.value = false
  }
}

async function handleArchive() {
  if (!item.value) return

  try {
    await lifeItemsStore.archiveItem(item.value.id)
    toast.success('Запись архивирована')
    await router.push('/')
  } catch (error) {
    toast.error('Не удалось архивировать', getErrorMessage(error))
  }
}

onMounted(loadItem)
</script>

<template>
  <AppLayout>
    <section class="detail-grid">
      <article class="card card--product">
        <div class="card__body">
          <p v-if="isLoading" class="state-text">Загружаем запись...</p>

          <template v-else-if="item">
            <RouterLink to="/" class="back-link">← Назад</RouterLink>

            <div class="detail-icon">
              {{ LIFE_ITEM_CATEGORY_ICONS[item.category] }}
            </div>

            <h1 class="detail-title">{{ item.title }}</h1>

            <div class="detail-badges">
              <AppBadge variant="primary">{{ LIFE_ITEM_CATEGORY_LABELS[item.category] }}</AppBadge>
              <AppBadge :variant="status === 'expired' ? 'danger' : status === 'soon' ? 'warning' : status === 'done' ? 'success' : 'primary'">
                {{ status }}
              </AppBadge>
            </div>

            <p v-if="item.notes" class="detail-notes">{{ item.notes }}</p>

            <div class="detail-list">
              <div>
                <span>Дата</span>
                <strong>{{ formatDateRu(item.due_date) }}</strong>
              </div>

              <div>
                <span>Осталось</span>
                <strong>{{ formatDaysLeft(daysLeft, item.is_done) }}</strong>
              </div>

              <div v-if="formattedAmount">
                <span>Сумма</span>
                <strong>{{ formattedAmount }}</strong>
              </div>

              <div>
                <span>Повтор</span>
                <strong>{{ REPEAT_TYPE_LABELS[item.repeat_type] }}</strong>
              </div>
            </div>

            <div class="form-actions">
              <AppButton variant="secondary" @click="handleArchive">Архивировать</AppButton>
              <AppButton @click="router.push('/')">На dashboard</AppButton>
            </div>
          </template>

          <p v-else class="state-text">Запись не найдена.</p>
        </div>
      </article>

      <aside class="card card--flat">
        <div class="card__body">
          <h2 class="section-header__title">Файлы</h2>
          <p class="section-header__description">
            В MVP подготовлен сервис для Supabase Storage. Можно добавить загрузку документов следующим шагом.
          </p>
        </div>
      </aside>
    </section>
  </AppLayout>
</template>

<style scoped>
.back-link {
  display: inline-flex;
  margin-bottom: 22px;
  color: var(--color-muted-strong);
  font-weight: 800;
}

.detail-icon {
  display: grid;
  width: 76px;
  height: 76px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: rgb(255 255 255 / 0.07);
  font-size: 34px;
}

.detail-title {
  margin: 20px 0 0;
  font-size: clamp(34px, 5vw, 64px);
  line-height: 0.96;
  letter-spacing: -0.075em;
}

.detail-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.detail-notes {
  max-width: 760px;
  margin: 22px 0 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.detail-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 24px;
}

.detail-list div {
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: rgb(255 255 255 / 0.05);
}

.detail-list span {
  display: block;
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 800;
}

.detail-list strong {
  display: block;
  margin-top: 8px;
  font-size: 18px;
}

@media (max-width: 640px) {
  .detail-list {
    grid-template-columns: 1fr;
  }
}
</style>
