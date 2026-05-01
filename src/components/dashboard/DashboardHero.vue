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
    <div class="product-hero__content hero-board">
      <div class="hero-board__noise" aria-hidden="true" />
      <div class="hero-board__grid" aria-hidden="true" />
      <div class="hero-board__orb" aria-hidden="true" />
      <div class="hero-board__scanline" aria-hidden="true" />

      <div class="hero-board__ticker hero-board__ticker--top" aria-hidden="true">
        <span>LIFEKEEPER</span>
        <span>DOCUMENTS</span>
        <span>PAYMENTS</span>
        <span>SUBSCRIPTIONS</span>
        <span>UNDER CONTROL</span>
      </div>

      <div class="hero-board__ticker hero-board__ticker--bottom" aria-hidden="true">
        <span>STAY READY</span>
        <span>CHECK SOON</span>
        <span>CLEAR DEADLINES</span>
        <span>ONE SPACE</span>
      </div>

      <div class="hero-board__main">
        <div class="hero-board__copy">
          <div class="hero-board__meta">
            <span class="product-hero__eyebrow hero-board__eyebrow">LifeKeeper</span>
            <span class="hero-board__caption">личный центр сроков</span>
          </div>

          <h1 class="hero-board__headline">
            Всё важное под контролем
          </h1>

          <p class="product-hero__text hero-board__text">
            Документы, платежи, подписки и бытовые сроки в одном спокойном пространстве.
            Сразу видно, что требует внимания прямо сейчас.
          </p>

          <div class="hero-actions hero-board__actions">
            <AppButton size="lg" @click="emit('create')">
              Добавить запись
            </AppButton>

            <AppButton size="lg" variant="secondary" @click="emit('openRecords')">
              Открыть все записи
            </AppButton>
          </div>
        </div>

        <div class="hero-board__status">
          <article class="hero-board__status-card">
            <span class="hero-board__stat-label">срочно</span>
            <strong class="hero-board__status-value">{{ expiredCount }}</strong>
            <small>просрочено</small>
          </article>

          <article class="hero-board__status-card hero-board__status-card--accent">
            <span class="hero-board__stat-label">в фокусе</span>
            <strong class="hero-board__status-value">{{ soonCount }}</strong>
            <small>истекает скоро</small>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
