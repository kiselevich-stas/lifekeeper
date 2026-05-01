<script setup lang="ts">
import { computed } from 'vue'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'
type ButtonType = 'button' | 'submit' | 'reset'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    type?: ButtonType
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    block: false,
    loading: false,
    disabled: false,
  },
)

const classes = computed(() => [
  'app-button',
  `app-button--${props.variant}`,
  `app-button--${props.size}`,
  {
    'app-button--block': props.block,
    'app-button--loading': props.loading,
  },
])
</script>

<template>
  <button
    :type="type"
    :class="classes"
    :disabled="disabled || loading"
  >
    <span v-if="loading" class="app-button__spinner" />

    <span class="app-button__content">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.app-button {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  overflow: hidden;
  border-radius: 18px;
  outline: none;
  font-weight: 850;
  line-height: 1;
  letter-spacing: -0.02em;
  white-space: nowrap;
  user-select: none;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease,
    opacity 0.18s ease;
}

.app-button::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 1px;
  border-radius: inherit;
  opacity: 0;
  background: linear-gradient(135deg, rgb(255 255 255 / 0.18), transparent 42%);
  transition: opacity 0.18s ease;
}

.app-button::before {
  content: "";
  position: absolute;
  inset: -40% auto auto -18%;
  width: 90px;
  height: 170%;
  background: linear-gradient(180deg, rgb(255 255 255 / 0.28), transparent 72%);
  opacity: 0.28;
  transform: rotate(20deg);
  pointer-events: none;
}

.app-button:hover:not(:disabled) {
  transform: translateY(-1px);
}

.app-button:hover:not(:disabled)::after {
  opacity: 1;
}

.app-button:focus-visible {
  box-shadow: 0 0 0 4px rgb(124 58 237 / 0.2);
}

.app-button:active:not(:disabled) {
  transform: translateY(0);
}

.app-button:disabled {
  cursor: not-allowed;
  opacity: 0.62;
}

.app-button--sm {
  min-height: 38px;
  padding: 0 15px;
  border-radius: 14px;
  font-size: 13px;
}

.app-button--md {
  min-height: 46px;
  padding: 0 19px;
  font-size: 14px;
}

.app-button--lg {
  min-height: 54px;
  padding: 0 24px;
  border-radius: 20px;
  font-size: 15px;
}

.app-button--block {
  width: 100%;
}

.app-button--primary {
  color: #fff;
  background:
    radial-gradient(circle at 18% 0%, rgb(255 255 255 / 0.34), transparent 26px),
    linear-gradient(135deg, #7c3aed, #2563eb 54%, #14b8a6);
  box-shadow:
    0 18px 38px rgb(37 99 235 / 0.28),
    inset 0 1px 0 rgb(255 255 255 / 0.18);
}

.app-button--primary:hover:not(:disabled) {
  box-shadow:
    0 24px 46px rgb(37 99 235 / 0.36),
    inset 0 1px 0 rgb(255 255 255 / 0.2);
}

.app-button--secondary {
  color: var(--color-text);
  border-color: rgb(148 163 184 / 0.2);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.14), rgb(255 255 255 / 0.06));
  box-shadow:
    var(--shadow-xs),
    inset 0 1px 0 rgb(255 255 255 / 0.08);
}

.app-button--secondary:hover:not(:disabled) {
  border-color: rgb(124 58 237 / 0.42);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.13), rgb(255 255 255 / 0.075));
}

.app-button--ghost {
  color: var(--color-muted-strong);
  border-color: rgb(255 255 255 / 0.04);
  background: rgb(255 255 255 / 0.02);
}

.app-button--ghost:hover:not(:disabled) {
  color: var(--color-text);
  border-color: rgb(124 58 237 / 0.24);
  background: rgb(255 255 255 / 0.08);
}

.app-button--danger {
  color: #fff;
  background: linear-gradient(135deg, #e11d48, #fb7185);
  box-shadow: 0 14px 28px rgb(225 29 72 / 0.26);
}

.app-button__content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.app-button__spinner {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 999px;
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
