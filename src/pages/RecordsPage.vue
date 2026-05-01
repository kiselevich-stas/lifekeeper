<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import LifeItemCard from '@/components/life/LifeItemCard.vue'
import LifeItemForm from '@/components/life/LifeItemForm.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import { useUiMode } from '@/composables/useUiMode'
import {
  LIFE_ITEM_FILTER_CATEGORY_OPTIONS,
  LIFE_ITEM_STATUS_OPTIONS,
} from '@/constants/lifeItem'
import { useLifeItemFilters } from '@/composables/useLifeItemFilters'
import AppLayout from '@/layouts/AppLayout.vue'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import { getErrorMessage } from '@/utils/error'

const lifeItemsStore = useLifeItemsStore()
const toast = useToastStore()
const { items, isLoading, errorMessage } = storeToRefs(lifeItemsStore)

const isCreateModalOpen = ref(false)
const search = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')

const { filteredItems } = useLifeItemFilters(items, {
  search,
  category: selectedCategory,
  status: selectedStatus,
})

const doneCount = computed(() => items.value.filter((item) => item.is_done).length)
const { isSimpleMode } = useUiMode()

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
    <section :class="isSimpleMode ? 'card card--flat dashboard-section' : 'records-hero card card--product dashboard-section'">
      <div class="card__body records-hero__body">
        <div>
          <span class="records-hero__eyebrow">{{ isSimpleMode ? 'Библиотека записей' : 'Все записи' }}</span>
          <h1 class="records-hero__title">
            {{ isSimpleMode ? 'Компактный список со спокойной навигацией и фильтрами.' : 'Полный список сроков, документов и регулярных платежей.' }}
          </h1>
          <p class="records-hero__text">
            {{ isSimpleMode ? 'Без акцентного hero: только поиск, фильтры и удобный список.' : 'Здесь собраны все записи. Можно быстро фильтровать, искать и добавлять новые.' }}
          </p>
        </div>

        <div :class="isSimpleMode ? 'simple-inline-metrics' : 'records-hero__meta'">
          <div class="records-metric">
            <strong>{{ items.length }}</strong>
            <span>всего записей</span>
          </div>

          <div class="records-metric">
            <strong>{{ doneCount }}</strong>
            <span>закрыто</span>
          </div>

          <AppButton size="lg" @click="isCreateModalOpen = true">
            {{ isSimpleMode ? 'Новая запись' : 'Добавить запись' }}
          </AppButton>
        </div>
      </div>
    </section>

    <section :class="isSimpleMode ? 'card card--flat dashboard-section dashboard-section--delay-1' : 'card card--product dashboard-section dashboard-section--delay-1'" style="margin-top: 22px">
      <div class="card__body">
        <header class="section-header">
          <div>
            <h2 class="section-header__title">Записи</h2>
            <p class="section-header__description">
              {{ isSimpleMode ? 'Минималистичный рабочий список без лишних декоративных блоков.' : 'Полный список со всеми актуальными сроками и быстрыми действиями.' }}
            </p>
          </div>
        </header>

        <div :class="isSimpleMode ? 'filters-grid filters-grid--simple' : 'filters-grid'">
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

        <div v-if="isSimpleMode && !isLoading && !errorMessage" class="records-simple-meta">
          <span>Найдено: {{ filteredItems.length }}</span>
          <span>Открытых: {{ items.length - doneCount }}</span>
          <span>Закрытых: {{ doneCount }}</span>
        </div>

        <div v-if="isLoading" class="items-list">
          <article
            v-for="index in 4"
            :key="index"
            class="life-card-skeleton"
          >
            <div class="life-card-skeleton__main">
              <div class="life-card-skeleton__icon skeleton-block" />

              <div style="flex: 1 1 auto; min-width: 0;">
                <div class="skeleton-line skeleton-line--eyebrow" />
                <div class="skeleton-line skeleton-line--title" style="margin-top: 10px;" />
                <div class="skeleton-line skeleton-line--paragraph" style="margin-top: 12px;" />

                <div class="life-card-skeleton__chips">
                  <div class="skeleton-chip" />
                  <div class="skeleton-chip" />
                  <div class="skeleton-chip" />
                </div>
              </div>
            </div>

            <div class="life-card-skeleton__side">
              <div class="skeleton-line skeleton-line--number" />
              <div class="skeleton-line skeleton-line--meta" style="margin-top: 10px;" />
              <div class="skeleton-progress" style="margin-top: 12px;" />
            </div>
          </article>
        </div>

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
          Ничего не найдено. Попробуй очистить фильтры или добавить новую запись.
        </p>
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
