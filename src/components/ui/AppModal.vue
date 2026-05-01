<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    description?: string
  }>(),
  {
    title: '',
    description: '',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function closeModal() {
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="modelValue" class="modal">
        <button
          type="button"
          class="modal__overlay"
          aria-label="Закрыть модальное окно"
          @click="closeModal"
        />

        <section class="modal__content" role="dialog" aria-modal="true">
          <header v-if="title || description" class="modal__header">
            <div>
              <h2 v-if="title" class="modal__title">
                {{ title }}
              </h2>

              <p v-if="description" class="modal__description">
                {{ description }}
              </p>
            </div>

            <button
              type="button"
              class="modal__close"
              aria-label="Закрыть"
              @click="closeModal"
            >
              ×
            </button>
          </header>

          <slot />
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  z-index: 50;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
}

.modal__overlay {
  position: absolute;
  inset: 0;
  border: 0;
  background:
    radial-gradient(circle at 50% 0%, rgb(124 58 237 / 0.2), transparent 28rem),
    rgb(0 0 0 / 0.7);
  backdrop-filter: blur(14px);
}

.modal__content {
  position: relative;
  z-index: 1;
  width: min(780px, 100%);
  max-height: min(860px, calc(100vh - 40px));
  overflow: auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 34px;
  background:
    radial-gradient(circle at top right, rgb(124 58 237 / 0.18), transparent 18rem),
    linear-gradient(180deg, #111827, #070b18);
  box-shadow: 0 40px 140px rgb(0 0 0 / 0.62);
}

.modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 30px 30px 0;
}

.modal__title {
  margin: 0;
  color: var(--color-text);
  font-size: 26px;
  letter-spacing: -0.045em;
}

.modal__description {
  margin: 8px 0 0;
  color: var(--color-muted);
  line-height: 1.6;
  font-size: 15px;
}

.modal__close {
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  color: var(--color-muted-strong);
  background: linear-gradient(180deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.04));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08);
  font-size: 34px;
  line-height: 1;
  transition: 0.18s ease;
}

.modal__close:hover {
  color: var(--color-text);
  border-color: rgb(148 163 184 / 0.22);
  background: linear-gradient(180deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.06));
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal__content,
.modal-fade-leave-active .modal__content {
  transition: transform 0.2s ease;
}

.modal-fade-enter-from .modal__content,
.modal-fade-leave-to .modal__content {
  transform: translateY(12px) scale(0.985);
}

@media (max-width: 640px) {
  .modal {
    padding: 14px;
  }

  .modal__content {
    border-radius: 28px;
    max-height: calc(100vh - 28px);
  }

  .modal__header {
    padding: 22px 20px 0;
  }

  .modal__title {
    font-size: 22px;
  }

  .modal__description {
    font-size: 14px;
  }

  .modal__close {
    width: 44px;
    height: 44px;
    border-radius: 16px;
    font-size: 28px;
  }
}
</style>
