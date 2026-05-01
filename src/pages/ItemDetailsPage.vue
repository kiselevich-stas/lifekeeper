<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'
import LifeItemEditForm from '@/components/life/LifeItemEditForm.vue'
import { useUiMode } from '@/composables/useUiMode'
import AppLayout from '@/layouts/AppLayout.vue'
import {
  LIFE_ITEM_CATEGORY_ICONS,
  LIFE_ITEM_CATEGORY_LABELS,
  REPEAT_TYPE_LABELS,
} from '@/constants/lifeItem'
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
const isEditModalOpen = ref(false)
const { isSimpleMode } = useUiMode()

const status = computed(() => (item.value ? getLifeItemStatus(item.value) : 'later'))
const daysLeft = computed(() => (item.value ? getDaysUntil(item.value.due_date) : 0))
const formattedAmount = computed(() => (item.value ? formatMoney(item.value.amount, item.value.currency ?? '₽') : ''))
const progressValue = computed(() => {
  if (!item.value) {
    return 0
  }

  if (item.value.is_done) {
    return 100
  }

  const normalized = Math.max(0, Math.min(100, 100 - daysLeft.value * 3))
  return normalized
})

const statusText = computed(() => {
  if (status.value === 'expired') return 'Просрочено'
  if (status.value === 'soon') return 'Скоро истекает'
  if (status.value === 'done') return 'Готово'
  return 'Под контролем'
})

const statusVariant = computed(() => {
  if (status.value === 'expired') return 'danger'
  if (status.value === 'soon') return 'warning'
  if (status.value === 'done') return 'success'
  return 'primary'
})

const healthCards = computed(() => {
  if (!item.value) return []

  return [
    {
      label: 'Дата окончания',
      value: formatDateRu(item.value.due_date),
      note: 'фиксированная дата',
    },
    {
      label: 'Осталось',
      value: formatDaysLeft(daysLeft.value, item.value.is_done),
      note: statusText.value.toLowerCase(),
    },
    {
      label: 'Повтор',
      value: REPEAT_TYPE_LABELS[item.value.repeat_type],
      note: item.value.repeat_type === 'none' ? 'разовая запись' : 'автологика периода',
    },
    {
      label: 'Сумма',
      value: formattedAmount.value || 'Не указана',
      note: formattedAmount.value ? 'с финансовой привязкой' : 'без суммы',
    },
  ]
})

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
    await router.push('/records')
  } catch (error) {
    toast.error('Не удалось архивировать', getErrorMessage(error))
  }
}

async function handleToggleDone() {
  if (!item.value) return

  try {
    const updatedItem = await lifeItemsStore.updateItem(item.value.id, {
      is_done: !item.value.is_done,
    })

    item.value = updatedItem
    toast.success(updatedItem.is_done ? 'Запись отмечена как выполненная' : 'Запись возвращена в работу')
  } catch (error) {
    toast.error('Не удалось обновить запись', getErrorMessage(error))
  }
}

function handleUpdated(updatedItem: LifeItem) {
  item.value = updatedItem
  isEditModalOpen.value = false
}

onMounted(loadItem)
</script>

<template>
  <AppLayout>
    <section v-if="isLoading" class="detail-grid dashboard-section">
      <article class="card card--product">
        <div class="card__body">
          <div class="skeleton-line skeleton-line--meta" />
          <div class="skeleton-block" style="width: 78px; height: 78px; margin-top: 24px;" />
          <div class="skeleton-line skeleton-line--title" style="margin-top: 22px; width: min(68%, 420px);" />
          <div class="skeleton-line skeleton-line--paragraph" style="margin-top: 18px;" />
          <div class="skeleton-line skeleton-line--paragraph-short" style="margin-top: 10px;" />
          <div class="detail-stats-grid" style="margin-top: 24px;">
            <div v-for="index in 4" :key="index" class="detail-stat-card">
              <div class="skeleton-line skeleton-line--eyebrow" />
              <div class="skeleton-line skeleton-line--number" style="margin-top: 12px;" />
            </div>
          </div>
        </div>
      </article>

      <aside class="detail-side stack">
        <section class="card card--flat">
          <div class="card__body">
            <div class="skeleton-line skeleton-line--title" style="width: 160px;" />
            <div class="skeleton-progress" style="margin-top: 18px;" />
          </div>
        </section>
      </aside>
    </section>

    <section v-else-if="item" class="detail-page stack">
      <article :class="isSimpleMode ? 'card card--flat dashboard-section' : 'card card--product dashboard-section'">
        <div class="card__body detail-hero">
          <RouterLink to="/records" class="back-link">← Ко всем записям</RouterLink>

          <div class="detail-hero__head">
            <div class="detail-icon">
              {{ LIFE_ITEM_CATEGORY_ICONS[item.category] }}
            </div>

            <div class="detail-hero__copy">
              <div class="detail-badges">
                <AppBadge variant="primary">{{ LIFE_ITEM_CATEGORY_LABELS[item.category] }}</AppBadge>
                <AppBadge :variant="statusVariant">{{ statusText }}</AppBadge>
              </div>

              <h1 class="detail-title">{{ item.title }}</h1>

              <p class="detail-notes">
                {{ item.notes || 'Добавь детали, ссылки, номера договоров или важные пометки, чтобы запись была полезной не только как напоминание, но и как полноценная карточка.' }}
              </p>
            </div>
          </div>

          <div class="detail-hero__actions">
            <AppButton @click="isEditModalOpen = true">Редактировать</AppButton>
            <AppButton variant="secondary" @click="handleToggleDone">
              {{ item.is_done ? 'Вернуть в работу' : 'Отметить готовым' }}
            </AppButton>
            <AppButton variant="secondary" @click="handleArchive">Архивировать</AppButton>
          </div>
        </div>
      </article>

      <section
        v-if="!isSimpleMode"
        class="detail-grid dashboard-section dashboard-section--delay-1"
      >
        <div class="stack">
          <section class="card card--flat">
            <div class="card__body">
              <header class="section-header">
                <div>
                  <h2 class="section-header__title">Ключевая информация</h2>
                  <p class="section-header__description">
                    Самое важное по записи собрано в компактных карточках.
                  </p>
                </div>
              </header>

              <div class="detail-stats-grid">
                <article
                  v-for="card in healthCards"
                  :key="card.label"
                  class="detail-stat-card"
                >
                  <span>{{ card.label }}</span>
                  <strong>{{ card.value }}</strong>
                  <small>{{ card.note }}</small>
                </article>
              </div>
            </div>
          </section>

          <section class="card card--flat">
            <div class="card__body">
              <header class="section-header">
                <div>
                  <h2 class="section-header__title">Что делать дальше</h2>
                  <p class="section-header__description">
                    Небольшая памятка по этой записи.
                  </p>
                </div>
              </header>

              <div class="detail-steps">
                <article class="detail-step">
                  <span class="detail-step__index">01</span>
                  <div>
                    <strong>Проверь срок и статус</strong>
                    <p>Если запись уже закрыта, отметь её выполненной. Если не актуальна, отправь в архив.</p>
                  </div>
                </article>

                <article class="detail-step">
                  <span class="detail-step__index">02</span>
                  <div>
                    <strong>Добавь детали</strong>
                    <p>Полезно хранить заметку: где лежит документ, какая сумма нужна или что именно надо продлить.</p>
                  </div>
                </article>

                <article class="detail-step">
                  <span class="detail-step__index">03</span>
                  <div>
                    <strong>Обнови следующий цикл</strong>
                    <p>Если это повторяющаяся запись, после выполнения стоит сразу перенести следующий срок.</p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>

        <aside class="detail-side stack">
          <section class="card card--product">
            <div class="card__body">
              <header class="section-header">
                <div>
                  <h2 class="section-header__title">Статус по времени</h2>
                  <p class="section-header__description">
                    Быстрое понимание срочности этой записи.
                  </p>
                </div>
              </header>

              <div class="detail-timer">
                <strong>{{ formatDaysLeft(daysLeft, item.is_done) }}</strong>
                <span>{{ statusText }}</span>
              </div>

              <div class="detail-progress">
                <span :style="{ width: `${progressValue}%` }" />
              </div>
            </div>
          </section>

          <section class="card card--flat">
            <div class="card__body">
              <header class="section-header">
                <div>
                  <h2 class="section-header__title">Файлы и вложения</h2>
                  <p class="section-header__description">
                    Здесь можно будет хранить сканы, договоры и чеки.
                  </p>
                </div>
              </header>

              <div class="detail-files-empty">
                <div class="detail-files-empty__icon">＋</div>
                <strong>Пока без вложений</strong>
                <p>Следующим шагом сюда можно добавить загрузку файлов из Supabase Storage и быстрый просмотр документов.</p>
              </div>
            </div>
          </section>
        </aside>
      </section>

      <section
        v-else
        class="stack dashboard-section dashboard-section--delay-1"
      >
        <section class="card card--flat">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Краткая сводка</h2>
                <p class="section-header__description">
                  Минимальная версия карточки без перегруженных блоков.
                </p>
              </div>
            </header>

            <div class="detail-stats-grid">
              <article
                v-for="card in healthCards"
                :key="card.label"
                class="detail-stat-card"
              >
                <span>{{ card.label }}</span>
                <strong>{{ card.value }}</strong>
                <small>{{ card.note }}</small>
              </article>
            </div>
          </div>
        </section>

        <section class="card card--flat">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Действия</h2>
                <p class="section-header__description">
                  Только основное: обновить, завершить или убрать запись в архив.
                </p>
              </div>
            </header>

            <div class="simple-tips-list">
              <article class="simple-tip-row">
                <span class="simple-tip-row__index">01</span>
                <p>Если срок уже закрыт, отметь запись выполненной и система останется чистой.</p>
              </article>
              <article class="simple-tip-row">
                <span class="simple-tip-row__index">02</span>
                <p>Если это повторяющаяся запись, после выполнения удобно сразу обновить следующий цикл.</p>
              </article>
            </div>
          </div>
        </section>
      </section>

      <AppModal
        v-model="isEditModalOpen"
        title="Редактирование записи"
        description="Обнови срок, категорию, сумму и заметки прямо с detail-страницы."
      >
        <LifeItemEditForm
          :item="item"
          @updated="handleUpdated"
          @cancel="isEditModalOpen = false"
        />
      </AppModal>
    </section>

    <section v-else class="card card--flat dashboard-section">
      <div class="card__body">
        <p class="state-text">Запись не найдена.</p>
      </div>
    </section>
  </AppLayout>
</template>

<style scoped>
.detail-page,
.detail-side {
  min-width: 0;
}

.back-link {
  display: inline-flex;
  margin-bottom: 22px;
  color: var(--color-muted-strong);
  font-weight: 800;
}

.detail-hero__head {
  display: flex;
  gap: 18px;
  align-items: flex-start;
}

.detail-hero__copy {
  min-width: 0;
}

.detail-icon {
  display: grid;
  width: 78px;
  height: 78px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: rgb(255 255 255 / 0.07);
  font-size: 34px;
}

.detail-title {
  margin: 18px 0 0;
  font-size: clamp(34px, 5vw, 64px);
  line-height: 0.96;
  letter-spacing: -0.075em;
}

.detail-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail-notes {
  max-width: 820px;
  margin: 18px 0 0;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.detail-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.detail-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;
}

.detail-stat-card {
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: rgb(255 255 255 / 0.05);
}

.detail-stat-card span,
.detail-stat-card small {
  display: block;
  color: var(--color-muted);
}

.detail-stat-card span {
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.detail-stat-card strong {
  display: block;
  margin-top: 10px;
  font-size: 20px;
  line-height: 1.1;
}

.detail-stat-card small {
  margin-top: 8px;
  line-height: 1.5;
}

.detail-steps {
  display: grid;
  gap: 14px;
  margin-top: 22px;
}

.detail-step {
  display: flex;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: rgb(255 255 255 / 0.04);
}

.detail-step__index {
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.12em;
}

.detail-step strong {
  display: block;
}

.detail-step p {
  margin: 8px 0 0;
  color: var(--color-muted);
  line-height: 1.6;
}

.detail-timer strong {
  display: block;
  font-size: 44px;
  line-height: 0.92;
  letter-spacing: -0.08em;
}

.detail-timer span {
  display: block;
  margin-top: 8px;
  color: var(--color-muted);
}

.detail-progress {
  height: 12px;
  margin-top: 18px;
  overflow: hidden;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.08);
}

.detail-progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #7c3aed, #22d3ee, #34d399);
}

.detail-files-empty {
  display: grid;
  gap: 10px;
  margin-top: 18px;
  padding: 18px;
  border: 1px dashed rgb(148 163 184 / 0.24);
  border-radius: 22px;
  background: rgb(255 255 255 / 0.03);
}

.detail-files-empty__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 14px;
  background: rgb(255 255 255 / 0.07);
  color: var(--color-muted-strong);
  font-size: 20px;
}

.detail-files-empty p {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.6;
}

@media (max-width: 920px) {
  .detail-hero__head,
  .detail-stats-grid {
    grid-template-columns: 1fr;
  }

  .detail-hero__head {
    display: grid;
  }
}

@media (max-width: 640px) {
  .detail-stats-grid,
  .detail-hero__actions {
    grid-template-columns: 1fr;
  }

  .detail-hero__actions {
    display: grid;
  }
}
</style>
