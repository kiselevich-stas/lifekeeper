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
  width: min(760px, 100%);
  max-height: min(860px, calc(100vh - 40px));
  overflow: auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 30px;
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
  padding: 26px 26px 0;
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
}

.modal__close {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  color: var(--color-muted-strong);
  background: rgb(255 255 255 / 0.06);
  font-size: 28px;
  line-height: 1;
  transition: 0.18s ease;
}

.modal__close:hover {
  color: var(--color-text);
  background: rgb(255 255 255 / 0.1);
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
</style>
