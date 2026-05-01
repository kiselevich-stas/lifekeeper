<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'

defineProps<{
  focusScore: number
  expiredCount: number
  soonCount: number
}>()

const emit = defineEmits<{
  create: []
  openRecords: []
}>()
</script>

<template>
  <section class="product-hero">
    <div class="product-hero__content">
      <span class="product-hero__eyebrow">✦ LifeKeeper Dashboard</span>

      <h1 class="product-hero__title">
        Всё важное под контролем.
      </h1>

      <p class="product-hero__text">
        Документы, подписки, гарантии, платежи и бытовые сроки в одном аккуратном
        пространстве. Сразу видно, что просрочено, что скоро истекает и что можно
        спокойно оставить на потом.
      </p>

      <div class="hero-actions">
        <AppButton size="lg" @click="emit('create')">
          Добавить запись
        </AppButton>

        <AppButton size="lg" variant="secondary" @click="emit('openRecords')">
          Открыть все записи
        </AppButton>
      </div>
    </div>

    <aside class="card card--product hero-panel">
      <div class="hero-panel__top">
        <div>
          <span class="hero-panel__label">Focus score</span>
          <strong>{{ focusScore }}%</strong>
        </div>

        <span class="hero-panel__icon">⚡</span>
      </div>

      <div class="hero-progress">
        <span :style="{ width: `${focusScore}%` }" />
      </div>

      <p class="hero-panel__text">
        <b>{{ expiredCount }}</b> просрочено,
        <b>{{ soonCount }}</b> скоро истекает.
        Чем меньше срочных записей, тем выше показатель порядка.
      </p>
    </aside>
  </section>
</template>
