<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useToastStore, type ToastType } from '@/stores/toast'

const toastStore = useToastStore()
const { toasts } = storeToRefs(toastStore)

const toastIcons: Record<ToastType, string> = {
  success: '✓',
  error: '!',
  warning: '!',
  info: 'i',
}
</script>

<template>
  <Teleport to="body">
    <TransitionGroup name="toast" tag="div" class="toast-stack">
      <article
        v-for="toast in toasts"
        :key="toast.id"
        class="toast"
        :class="`toast--${toast.type}`"
      >
        <div class="toast__icon">
          {{ toastIcons[toast.type] }}
        </div>

        <div class="toast__content">
          <strong class="toast__title">
            {{ toast.title }}
          </strong>

          <span v-if="toast.message" class="toast__message">
            {{ toast.message }}
          </span>
        </div>

        <button
          type="button"
          class="toast__close"
          aria-label="Закрыть уведомление"
          @click="toastStore.remove(toast.id)"
        >
          ×
        </button>
      </article>
    </TransitionGroup>
  </Teleport>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  z-index: 80;
  top: 22px;
  right: 22px;
  display: grid;
  width: min(420px, calc(100vw - 32px));
  gap: 12px;
  pointer-events: none;
}

.toast {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 32px;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: 24px;
  background:
    radial-gradient(circle at top left, rgb(124 58 237 / 0.16), transparent 8rem),
    linear-gradient(180deg, rgb(15 23 42 / 0.96), rgb(8 13 28 / 0.96));
  box-shadow: 0 26px 86px rgb(0 0 0 / 0.52);
  backdrop-filter: blur(18px);
  pointer-events: auto;
}

.toast__icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 16px;
  color: #fff;
  font-size: 18px;
  font-weight: 900;
}

.toast--success .toast__icon {
  background: linear-gradient(135deg, #10b981, #34d399);
}

.toast--error .toast__icon {
  background: linear-gradient(135deg, #e11d48, #fb7185);
}

.toast--warning .toast__icon {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
}

.toast--info .toast__icon {
  background: linear-gradient(135deg, #7c3aed, #22d3ee);
}

.toast__content {
  display: grid;
  min-width: 0;
  gap: 4px;
}

.toast__title {
  color: var(--color-text);
  font-size: 14px;
  line-height: 1.25;
}

.toast__message {
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.45;
}

.toast__close {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-muted);
  background: rgb(255 255 255 / 0.06);
  font-size: 20px;
  line-height: 1;
}

.toast__close:hover {
  color: var(--color-text);
  background: rgb(255 255 255 / 0.1);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.98);
}

.toast-move {
  transition: transform 0.22s ease;
}

@media (max-width: 640px) {
  .toast-stack {
    top: 14px;
    right: 14px;
    left: 14px;
    width: auto;
  }
}
</style>
