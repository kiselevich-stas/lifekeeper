<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'

defineProps<{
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
  </section>
</template>
