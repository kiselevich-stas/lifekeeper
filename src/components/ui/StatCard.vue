<script setup lang="ts">
type StatCardVariant = 'primary' | 'danger' | 'warning' | 'success' | 'neutral'

withDefaults(
  defineProps<{
    label: string
    value: string | number
    hint?: string
    icon?: string
    variant?: StatCardVariant
  }>(),
  {
    hint: '',
    icon: '•',
    variant: 'neutral',
  },
)
</script>

<template>
  <article class="stat-card" :class="`stat-card--${variant}`">
    <div class="stat-card__icon">
      {{ icon }}
    </div>

    <div class="stat-card__content">
      <p class="stat-card__label">
        {{ label }}
      </p>

      <strong class="stat-card__value">
        {{ value }}
      </strong>

      <p v-if="hint" class="stat-card__hint">
        {{ hint }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.stat-card {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 126px;
  align-items: flex-start;
  gap: 14px;
  overflow: hidden;
  padding: 18px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.04));
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(16px);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.stat-card::after {
  content: "";
  position: absolute;
  inset: auto -30px -60px auto;
  width: 120px;
  height: 120px;
  border-radius: 999px;
  background: rgb(124 58 237 / 0.1);
}

.stat-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}

.stat-card__icon {
  position: relative;
  z-index: 1;
  display: grid;
  width: 48px;
  height: 48px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 18px;
  font-size: 22px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.1);
}

.stat-card--primary .stat-card__icon {
  background: rgb(124 58 237 / 0.18);
}

.stat-card--danger .stat-card__icon {
  background: rgb(251 113 133 / 0.16);
}

.stat-card--warning .stat-card__icon {
  background: rgb(251 191 36 / 0.16);
}

.stat-card--success .stat-card__icon {
  background: rgb(52 211 153 / 0.16);
}

.stat-card--neutral .stat-card__icon {
  background: rgb(255 255 255 / 0.07);
}

.stat-card__content {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.stat-card__label {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 800;
}

.stat-card__value {
  display: block;
  margin-top: 7px;
  color: var(--color-text);
  font-size: 34px;
  line-height: 1;
  letter-spacing: -0.055em;
}

.stat-card__hint {
  margin: 9px 0 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.4;
}
</style>
