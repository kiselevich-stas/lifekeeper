<script setup lang="ts">
type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger'

withDefaults(
  defineProps<{
    variant?: BadgeVariant
    icon?: string
  }>(),
  {
    variant: 'neutral',
    icon: '',
  },
)
</script>

<template>
  <span class="badge" :class="`badge--${variant}`">
    <span v-if="icon" class="badge__icon">{{ icon }}</span>
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 11px;
  border: 1px solid transparent;
  border-radius: 999px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.badge__icon {
  line-height: 1;
}

.badge--neutral {
  color: var(--color-muted-strong);
  border-color: var(--color-border);
  background: rgb(255 255 255 / 0.06);
}

.badge--primary {
  color: #ddd6fe;
  border-color: rgb(124 58 237 / 0.34);
  background:
    radial-gradient(circle at top left, rgb(124 58 237 / 0.2), transparent 44px),
    rgb(124 58 237 / 0.12);
}

.badge--success {
  color: #a7f3d0;
  border-color: rgb(52 211 153 / 0.34);
  background: rgb(52 211 153 / 0.12);
}

.badge--warning {
  color: #fde68a;
  border-color: rgb(251 191 36 / 0.36);
  background: rgb(251 191 36 / 0.12);
}

.badge--danger {
  color: #fecdd3;
  border-color: rgb(251 113 133 / 0.36);
  background: rgb(251 113 133 / 0.12);
}
</style>
