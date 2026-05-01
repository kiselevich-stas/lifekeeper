<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import DashboardHero from '@/components/dashboard/DashboardHero.vue'
import PriorityPanel from '@/components/dashboard/PriorityPanel.vue'
import LifeItemForm from '@/components/life/LifeItemForm.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'
import { useUiMode } from '@/composables/useUiMode'
import AppLayout from '@/layouts/AppLayout.vue'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import { formatDateRu, formatDaysLeft, getDaysUntil } from '@/utils/date'
import { getErrorMessage } from '@/utils/error'

const router = useRouter()
const lifeItemsStore = useLifeItemsStore()
const toast = useToastStore()
const {
  items,
  expiredItems,
  soonItems,
  laterItems,
  isLoading,
  errorMessage,
} = storeToRefs(lifeItemsStore)

const isCreateModalOpen = ref(false)
const { isSimpleMode } = useUiMode()

const priorityItems = computed(() => [
  ...expiredItems.value,
  ...soonItems.value,
].slice(0, 4))

const nearestItems = computed(() =>
  [...items.value]
    .filter((item) => !item.is_done)
    .sort((left, right) => getDaysUntil(left.due_date) - getDaysUntil(right.due_date))
    .slice(0, 5),
)

const tips = computed(() => {
  if (expiredItems.value.length > 0) {
    return [
      'Сначала закрой просроченные записи: они сильнее всего бьют по порядку.',
      'Проверь документы и платежи с фиксированной датой, чтобы быстро вернуть контроль.',
      'После завершения срочной записи сразу обнови следующую дату, если она повторяется.',
    ]
  }

  if (soonItems.value.length > 0) {
    return [
      'Лучшее время заняться ближайшими событиями именно сейчас, пока они не стали просроченными.',
      'К записям с оплатой или продлением полезно добавлять сумму и короткую заметку с деталями.',
      'Если срок повторяется, фиксируй следующий период сразу после выполнения.',
    ]
  }

  return [
    'Сейчас система в хорошем состоянии: можно спокойно добавить подписки, гарантии и бытовые напоминания.',
    'Раз в неделю просматривай ближайшие события, чтобы не копить срочные задачи.',
    'Для регулярных расходов удобно держать отдельные записи по каждому сервису.',
  ]
})

async function handleCreated() {
  isCreateModalOpen.value = false
}

onMounted(async () => {
  try {
    await lifeItemsStore.loadItems()
  } catch (error) {
    toast.error('Не удалось загрузить записи', getErrorMessage(error))
  }
})
</script>

<template>
  <AppLayout>
    <template v-if="isSimpleMode">
      <section class="card card--flat dashboard-section">
        <div class="card__body simple-overview">
          <div class="simple-overview__copy">
            <span class="records-hero__eyebrow">Сегодня</span>
            <h1 class="simple-overview__title">Спокойный обзор без визуального шума.</h1>
            <p class="records-hero__text">
              Только ближайшие записи, короткий фокус и советы без большого hero-экрана.
            </p>
          </div>

          <div class="simple-overview__actions">
            <AppButton @click="isCreateModalOpen = true">Добавить запись</AppButton>
            <AppButton variant="secondary" @click="router.push('/appearance')">Настроить вид</AppButton>
          </div>
        </div>
      </section>

      <section class="simple-summary dashboard-section dashboard-section--delay-1" style="margin-top: 22px;">
        <article class="simple-summary__card card card--flat">
          <div class="card__body">
            <span class="simple-summary__label">Срочно</span>
            <strong>{{ expiredItems.length }}</strong>
            <small>просрочено</small>
          </div>
        </article>

        <article class="simple-summary__card card card--flat">
          <div class="card__body">
            <span class="simple-summary__label">Скоро</span>
            <strong>{{ soonItems.length }}</strong>
            <small>в ближайшие 30 дней</small>
          </div>
        </article>

        <article class="simple-summary__card card card--flat">
          <div class="card__body">
            <span class="simple-summary__label">Позже</span>
            <strong>{{ laterItems.length }}</strong>
            <small>под контролем</small>
          </div>
        </article>
      </section>
    </template>

    <DashboardHero
      v-else
      :expired-count="expiredItems.length"
      :soon-count="soonItems.length"
      @create="isCreateModalOpen = true"
      @open-records="router.push('/records')"
    />

    <section
      :class="isSimpleMode ? 'simple-dashboard dashboard-section dashboard-section--delay-2' : 'dashboard-grid dashboard-section dashboard-section--delay-1'"
      style="margin-top: 22px"
    >
      <div class="stack">
        <section :class="isSimpleMode ? 'card card--flat' : 'card card--product'">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Ближайшие события</h2>
                <p class="section-header__description">
                  Самые близкие записи, чтобы быстро понять, что требует внимания сейчас.
                </p>
              </div>

              <AppButton variant="secondary" @click="router.push('/records')">
                Все записи
              </AppButton>
            </header>

            <div v-if="isLoading" class="upcoming-list">
              <article
                v-for="index in 5"
                :key="index"
                class="upcoming-card"
              >
                <div class="upcoming-card__main" style="flex: 1 1 auto;">
                  <div class="skeleton-line skeleton-line--title" />
                  <div class="skeleton-line skeleton-line--meta" style="margin-top: 10px;" />
                </div>

                <div class="upcoming-card__side" style="min-width: 96px;">
                  <div class="skeleton-line skeleton-line--number" />
                  <div class="skeleton-line skeleton-line--meta" style="margin-top: 10px; margin-left: auto;" />
                </div>
              </article>
            </div>

            <p v-else-if="errorMessage" class="state-text state-text--error">
              {{ errorMessage }}
            </p>

            <div v-else-if="nearestItems.length" class="upcoming-list">
              <RouterLink
                v-for="item in nearestItems"
                :key="item.id"
                :to="`/items/${item.id}`"
                class="upcoming-card"
              >
                <div class="upcoming-card__main">
                  <strong>{{ item.title }}</strong>
                  <span>{{ formatDateRu(item.due_date) }}</span>
                </div>

                <div class="upcoming-card__side">
                  <b>{{ formatDaysLeft(getDaysUntil(item.due_date), item.is_done) }}</b>
                  <small>до события</small>
                </div>
              </RouterLink>
            </div>

            <p v-else class="state-text">
              Записей пока нет. Добавь первый документ, подписку или важный срок.
            </p>
          </div>
        </section>

        <section v-if="isSimpleMode" class="card card--flat">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Фокус на сейчас</h2>
                <p class="section-header__description">
                  Короткий список того, что лучше закрыть в первую очередь.
                </p>
              </div>
            </header>

            <div v-if="priorityItems.length" class="mini-list" style="margin-top: 18px;">
              <RouterLink
                v-for="item in priorityItems"
                :key="item.id"
                :to="`/items/${item.id}`"
                class="mini-item"
              >
                <div>
                  <strong>{{ item.title }}</strong>
                  <span>{{ formatDateRu(item.due_date) }}</span>
                </div>

                <span>{{ formatDaysLeft(getDaysUntil(item.due_date), item.is_done) }}</span>
              </RouterLink>
            </div>

            <p v-else class="state-text">Срочных действий нет. Всё выглядит спокойно.</p>
          </div>
        </section>
      </div>

      <aside v-if="!isSimpleMode" class="side-panel">
        <PriorityPanel :items="priorityItems" :loading="isLoading" />
      </aside>
    </section>

    <section class="card card--flat dashboard-section dashboard-section--delay-2" style="margin-top: 22px">
      <div class="card__body">
        <header class="section-header">
          <div>
            <h2 class="section-header__title">Советы</h2>
            <p class="section-header__description">
              Короткие рекомендации на основе текущего состояния твоих записей.
            </p>
          </div>
        </header>

        <div v-if="isLoading" class="tips-grid">
          <article
            v-for="index in 3"
            :key="index"
            class="tip-card tip-card--wide"
          >
            <div class="skeleton-line skeleton-line--eyebrow" />
            <div class="skeleton-line skeleton-line--paragraph" style="margin-top: 16px;" />
            <div class="skeleton-line skeleton-line--paragraph" style="margin-top: 10px;" />
            <div class="skeleton-line skeleton-line--paragraph-short" style="margin-top: 10px;" />
          </article>
        </div>

        <div v-else :class="isSimpleMode ? 'simple-tips-list' : 'tips-grid'">
          <article
            v-for="(tip, index) in tips"
            :key="tip"
            :class="isSimpleMode ? 'simple-tip-row' : 'tip-card tip-card--wide'"
          >
            <template v-if="isSimpleMode">
              <span class="simple-tip-row__index">0{{ index + 1 }}</span>
              <p>{{ tip }}</p>
            </template>

            <template v-else>
              <span class="tip-card__index">0{{ index + 1 }}</span>
              <p>{{ tip }}</p>
            </template>
          </article>
        </div>
      </div>
    </section>

    <AppModal
      v-model="isCreateModalOpen"
      title="Новая запись"
      description="Добавь важный срок, чтобы LifeKeeper напомнил о нём заранее."
    >
      <LifeItemForm
        @created="handleCreated"
        @cancel="isCreateModalOpen = false"
      />
    </AppModal>
  </AppLayout>
</template>
