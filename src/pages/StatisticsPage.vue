<script setup lang="ts">
import { computed, onMounted } from 'vue'
import * as echarts from 'echarts'
import { storeToRefs } from 'pinia'
import AppChart from '@/components/ui/AppChart.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useUiMode } from '@/composables/useUiMode'
import {
  LIFE_ITEM_CATEGORY_ICONS,
  LIFE_ITEM_CATEGORY_LABELS,
} from '@/constants/lifeItem'
import AppLayout from '@/layouts/AppLayout.vue'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import type { LifeItemCategory } from '@/types/lifeItem'
import { getErrorMessage } from '@/utils/error'
import type { EChartsOption } from 'echarts'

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

const doneCount = computed(() => items.value.filter((item) => item.is_done).length)
const { isSimpleMode } = useUiMode()

const categoryChart = computed(() => {
  const map = new Map<LifeItemCategory, number>()

  for (const item of items.value) {
    map.set(item.category, (map.get(item.category) ?? 0) + 1)
  }

  return [...map.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 5)
    .map(([category, value]) => ({
      key: category,
      label: LIFE_ITEM_CATEGORY_LABELS[category],
      icon: LIFE_ITEM_CATEGORY_ICONS[category],
      value,
    }))
})

const statusChartOption = computed<EChartsOption>(() => ({
  backgroundColor: 'transparent',
  animationDuration: 500,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(15, 23, 42, 0.94)',
    borderColor: 'rgba(148, 163, 184, 0.16)',
    textStyle: {
      color: '#f8fafc',
    },
  },
  legend: {
    bottom: 0,
    icon: 'circle',
    itemWidth: 10,
    itemHeight: 10,
    textStyle: {
      color: '#cbd5e1',
      fontSize: 12,
      fontWeight: 700,
    },
  },
  series: [
    {
      type: 'pie',
      radius: ['58%', '76%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      label: { show: false },
      labelLine: { show: false },
      itemStyle: {
        borderColor: '#0f172a',
        borderWidth: 6,
      },
      data: [
        { value: expiredItems.value.length, name: 'Просрочено', itemStyle: { color: '#fb7185' } },
        { value: soonItems.value.length, name: 'Скоро', itemStyle: { color: '#fbbf24' } },
        { value: laterItems.value.length, name: 'Позже', itemStyle: { color: '#7c3aed' } },
        { value: doneCount.value, name: 'Готово', itemStyle: { color: '#34d399' } },
      ],
    },
  ],
  graphic: [
    {
      type: 'text',
      left: 'center',
      top: '34%',
      style: {
        text: String(items.value.length),
        fill: '#f8fafc',
        fontSize: 30,
        fontWeight: 700,
      },
    },
    {
      type: 'text',
      left: 'center',
      top: '49%',
      style: {
        text: 'всего записей',
        fill: '#94a3b8',
        fontSize: 12,
        fontWeight: 600,
      },
    },
  ],
}))

const categoryChartOption = computed<EChartsOption>(() => ({
  backgroundColor: 'transparent',
  animationDuration: 500,
  grid: {
    top: 10,
    right: 10,
    bottom: 0,
    left: 0,
    containLabel: true,
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    backgroundColor: 'rgba(15, 23, 42, 0.94)',
    borderColor: 'rgba(148, 163, 184, 0.16)',
    textStyle: {
      color: '#f8fafc',
    },
  },
  xAxis: {
    type: 'value',
    splitLine: {
      lineStyle: {
        color: 'rgba(148, 163, 184, 0.12)',
      },
    },
    axisLabel: {
      color: '#94a3b8',
    },
  },
  yAxis: {
    type: 'category',
    data: categoryChart.value.map((item) => `${item.icon} ${item.label}`),
    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: {
      color: '#e2e8f0',
      fontSize: 12,
      fontWeight: 700,
    },
  },
  series: [
    {
      type: 'bar',
      data: categoryChart.value.map((item) => item.value),
      barWidth: 16,
      showBackground: true,
      backgroundStyle: {
        color: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 999,
      },
      itemStyle: {
        borderRadius: 999,
        color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
          { offset: 0, color: '#22d3ee' },
          { offset: 0.55, color: '#14b8a6' },
          { offset: 1, color: '#7c3aed' },
        ]),
      },
    },
  ],
}))

onMounted(async () => {
  try {
    await lifeItemsStore.loadItems()
  } catch (error) {
    toast.error('Не удалось загрузить статистику', getErrorMessage(error))
  }
})
</script>

<template>
  <AppLayout>
    <section :class="isSimpleMode ? 'card card--flat dashboard-section' : 'records-hero card card--product dashboard-section'">
      <div class="card__body records-hero__body">
        <div>
          <span class="records-hero__eyebrow">Статистика</span>
          <h1 class="records-hero__title">
            {{ isSimpleMode ? 'Спокойная сводка по срокам без тяжёлых графиков.' : 'Визуальная картина по срокам, статусам и категориям.' }}
          </h1>
          <p class="records-hero__text">
            {{ isSimpleMode ? 'В минимализме здесь остаются только главные числа, категории и короткие выводы.' : 'Отдельная страница аналитики, чтобы главная оставалась лёгкой, а все графики жили в одном месте.' }}
          </p>
        </div>

        <div class="records-hero__meta">
          <div class="records-metric">
            <strong>{{ items.length }}</strong>
            <span>всего записей</span>
          </div>

          <div class="records-metric">
            <strong>{{ doneCount }}</strong>
            <span>закрыто</span>
          </div>
        </div>
      </div>
    </section>

    <section v-if="isLoading" class="stats-grid dashboard-section dashboard-section--delay-1" style="margin-top: 22px">
      <article
        v-for="index in 4"
        :key="index"
        class="stat-skeleton card card--flat"
      >
        <div class="card__body">
          <div class="skeleton-line skeleton-line--eyebrow" />
          <div class="skeleton-line skeleton-line--number" style="margin-top: 14px;" />
          <div class="skeleton-line skeleton-line--paragraph-short" style="margin-top: 14px;" />
        </div>
      </article>
    </section>

    <section v-else class="stats-grid dashboard-section dashboard-section--delay-1" style="margin-top: 22px">
      <StatCard
        label="Просрочено"
        :value="expiredItems.length"
        hint="Требуют немедленного внимания"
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

      <StatCard
        label="Готово"
        :value="doneCount"
        hint="Уже закрытые записи"
        icon="●"
        variant="primary"
      />
    </section>

    <section v-if="errorMessage" class="card card--flat dashboard-section dashboard-section--delay-2" style="margin-top: 22px">
      <div class="card__body">
        <p class="state-text state-text--error">{{ errorMessage }}</p>
      </div>
    </section>

    <section v-else-if="isLoading" class="insights-grid dashboard-section dashboard-section--delay-2" style="margin-top: 22px">
      <section class="card card--product">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Состояние записей</h2>
              <p class="section-header__description">
                Быстрый срез по срочности, чтобы сразу видеть перегрузку.
              </p>
            </div>
          </header>

          <div class="chart-skeleton">
            <div class="chart-skeleton__donut skeleton-block" />
            <div class="chart-skeleton__legend">
              <div v-for="index in 4" :key="index" class="chart-skeleton__legend-row">
                <div class="skeleton-dot" />
                <div class="skeleton-line skeleton-line--meta" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="card card--flat">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Категории</h2>
              <p class="section-header__description">
                Какие типы записей занимают больше всего места в системе.
              </p>
            </div>
          </header>

          <div class="chart-bars-skeleton">
            <article
              v-for="index in 5"
              :key="index"
              class="chart-bars-skeleton__row"
            >
              <div class="skeleton-line skeleton-line--meta" />
              <div class="skeleton-progress" />
            </article>
          </div>
        </div>
      </section>
    </section>

    <section
      v-else-if="!isSimpleMode"
      class="insights-grid dashboard-section dashboard-section--delay-2"
      style="margin-top: 22px"
    >
      <section class="card card--product">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Состояние записей</h2>
              <p class="section-header__description">
                Быстрый срез по срочности, чтобы сразу видеть перегрузку.
              </p>
            </div>
          </header>

          <AppChart :option="statusChartOption" :height="300" />
        </div>
      </section>

      <section class="card card--flat">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Категории</h2>
              <p class="section-header__description">
                Какие типы записей занимают больше всего места в системе.
              </p>
            </div>
          </header>

          <AppChart v-if="categoryChart.length" :option="categoryChartOption" :height="300" />

          <p v-else class="state-text">
            Пока нет данных для графика. Добавь несколько записей, и здесь появится структура по категориям.
          </p>
        </div>
      </section>
    </section>

    <section
      v-else
      class="simple-stats-layout dashboard-section dashboard-section--delay-2"
      style="margin-top: 22px"
    >
      <section class="card card--flat">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Распределение по категориям</h2>
              <p class="section-header__description">
                Спокойный список вместо графика, чтобы быстро понять структуру записей.
              </p>
            </div>
          </header>

          <div v-if="categoryChart.length" class="simple-category-list">
            <article
              v-for="category in categoryChart"
              :key="category.key"
              class="simple-category-row"
            >
              <div class="simple-category-row__head">
                <strong>{{ category.icon }} {{ category.label }}</strong>
                <span>{{ category.value }}</span>
              </div>
              <div class="chart-row__track">
                <span
                  class="chart-row__fill chart-row__fill--primary"
                  :style="{ width: `${Math.max(12, (category.value / Math.max(items.length, 1)) * 100)}%` }"
                />
              </div>
            </article>
          </div>

          <p v-else class="state-text">
            Пока нет данных для структуры. Добавь записи, и здесь появится сводка.
          </p>
        </div>
      </section>

      <section class="card card--flat">
        <div class="card__body">
          <header class="section-header">
            <div>
              <h2 class="section-header__title">Короткие выводы</h2>
              <p class="section-header__description">
                Минимальный аналитический блок без отдельной визуализации.
              </p>
            </div>
          </header>

          <div class="simple-tips-list">
            <article class="simple-tip-row">
              <span class="simple-tip-row__index">01</span>
              <p>Просроченных записей сейчас {{ expiredItems.length }}, поэтому главный риск виден сразу без диаграмм.</p>
            </article>
            <article class="simple-tip-row">
              <span class="simple-tip-row__index">02</span>
              <p>В зоне “скоро” находится {{ soonItems.length }} записей — это текущая рабочая нагрузка на ближайший месяц.</p>
            </article>
            <article class="simple-tip-row">
              <span class="simple-tip-row__index">03</span>
              <p>Закрыто {{ doneCount }} записей, так что можно быстро оценить, насколько система уже разгружена.</p>
            </article>
          </div>
        </div>
      </section>
    </section>
  </AppLayout>
</template>
