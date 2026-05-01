<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import DashboardHero from '@/components/dashboard/DashboardHero.vue'
import PriorityPanel from '@/components/dashboard/PriorityPanel.vue'
import LifeItemCard from '@/components/life/LifeItemCard.vue'
import LifeItemForm from '@/components/life/LifeItemForm.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import StatCard from '@/components/ui/StatCard.vue'
import {
  LIFE_ITEM_FILTER_CATEGORY_OPTIONS,
  LIFE_ITEM_STATUS_OPTIONS,
} from '@/constants/lifeItem'
import { useFocusScore } from '@/composables/useFocusScore'
import { useLifeItemFilters } from '@/composables/useLifeItemFilters'
import AppLayout from '@/layouts/AppLayout.vue'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import { getErrorMessage } from '@/utils/error'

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
const search = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')

const { filteredItems } = useLifeItemFilters(items, {
  search,
  category: selectedCategory,
  status: selectedStatus,
})

const { focusScore } = useFocusScore(items)

const priorityItems = computed(() => [
  ...expiredItems.value,
  ...soonItems.value,
].slice(0, 4))

async function handleCreated() {
  isCreateModalOpen.value = false
}

async function handleArchive(id: string) {
  try {
    await lifeItemsStore.archiveItem(id)
    toast.success('Запись архивирована')
  } catch (error) {
    toast.error('Не удалось архивировать', getErrorMessage(error, 'Попробуй ещё раз.'))
  }
}

async function handleRemove(id: string) {
  try {
    await lifeItemsStore.removeItem(id)
    toast.success('Запись удалена')
  } catch (error) {
    toast.error('Не удалось удалить', getErrorMessage(error, 'Попробуй ещё раз.'))
  }
}

async function handleToggleDone(id: string, value: boolean) {
  try {
    await lifeItemsStore.updateItem(id, { is_done: value })
    toast.success(value ? 'Отмечено как готовое' : 'Запись возвращена в работу')
  } catch (error) {
    toast.error('Не удалось обновить запись', getErrorMessage(error, 'Попробуй ещё раз.'))
  }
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
    <DashboardHero
      :focus-score="focusScore"
      :expired-count="expiredItems.length"
      :soon-count="soonItems.length"
      @create="isCreateModalOpen = true"
    />

    <section class="stats-grid">
      <StatCard
        label="Всего записей"
        :value="items.length"
        hint="Активные жизненные сроки"
        icon="📦"
        variant="primary"
      />

      <StatCard
        label="Просрочено"
        :value="expiredItems.length"
        hint="Нужно проверить в первую очередь"
        icon="!"
        variant="danger"
      />

      <StatCard
        label="Скоро"
        :value="soonItems.length"
        hint="Истекает в ближайшие 30 дней"
        icon="⏳"
        variant="warning"
      />

      <StatCard
        label="Позже"
        :value="laterItems.length"
        hint="Пока всё спокойно"
        icon="✓"
        variant="success"
      />
    </section>

    <section class="dashboard-grid" style="margin-top: 22px">
      <div class="stack">
        <section id="items" class="card card--product">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Мои сроки</h2>
                <p class="section-header__description">
                  Управляй важными сроками и быстро находи нужную запись.
                </p>
              </div>

              <AppButton @click="isCreateModalOpen = true">Добавить</AppButton>
            </header>

            <div class="filters-grid">
              <AppInput v-model="search" placeholder="Поиск по названию" />

              <AppSelect
                v-model="selectedCategory"
                :options="LIFE_ITEM_FILTER_CATEGORY_OPTIONS"
              />

              <AppSelect
                v-model="selectedStatus"
                :options="LIFE_ITEM_STATUS_OPTIONS"
              />
            </div>

            <p v-if="isLoading" class="state-text">Загружаем записи...</p>

            <p v-else-if="errorMessage" class="state-text state-text--error">
              {{ errorMessage }}
            </p>

            <div v-else-if="filteredItems.length" class="items-list">
              <LifeItemCard
                v-for="item in filteredItems"
                :key="item.id"
                :item="item"
                @archive="handleArchive"
                @remove="handleRemove"
                @toggle-done="handleToggleDone"
              />
            </div>

            <p v-else class="state-text">
              Записей пока нет. Добавь первый документ, подписку или важный срок.
            </p>
          </div>
        </section>
      </div>

      <aside class="side-panel">
        <PriorityPanel :items="priorityItems" />

        <section class="card card--flat">
          <div class="card__body">
            <header class="section-header">
              <div>
                <h2 class="section-header__title">Совет</h2>
                <p class="section-header__description">
                  Начни с документов и платежей: паспорт, права, ОСАГО, страховка,
                  подписки и гарантии.
                </p>
              </div>
            </header>
          </div>
        </section>
      </aside>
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
