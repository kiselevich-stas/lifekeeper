<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { SelectOption } from '@/types/ui'

const props = withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    placeholder?: string
    options: SelectOption[]
    hint?: string
    error?: string | null
    disabled?: boolean
  }>(),
  {
    label: '',
    placeholder: '',
    hint: '',
    error: null,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const selectedOption = computed(() =>
  props.options.find((option) => option.value === props.modelValue) ?? null,
)

const displayLabel = computed(() => selectedOption.value?.label ?? props.placeholder ?? '')

function toggleOpen() {
  if (props.disabled) {
    return
  }

  isOpen.value = !isOpen.value
}

function selectOption(value: string) {
  emit('update:modelValue', value)
  isOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) {
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    isOpen.value = !isOpen.value
  }

  if (event.key === 'Escape') {
    isOpen.value = false
  }
}

function handleClickOutside(event: MouseEvent) {
  if (!rootRef.value) {
    return
  }

  if (!rootRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <label ref="rootRef" class="field">
    <span v-if="label" class="field__label">
      {{ label }}
    </span>

    <div
      class="field__shell"
      :class="{
        'field__shell--error': error,
        'field__shell--open': isOpen,
        'field__shell--disabled': disabled,
      }"
    >
      <button
        type="button"
        class="field__control"
        :disabled="disabled"
        :aria-expanded="isOpen"
        aria-haspopup="listbox"
        @click="toggleOpen"
        @keydown="handleKeydown"
      >
        <span
          class="field__value"
          :class="{ 'field__value--placeholder': !selectedOption }"
        >
          {{ displayLabel }}
        </span>

        <span class="field__arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none">
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </button>

      <Transition name="select-dropdown">
        <div v-if="isOpen" class="field__dropdown" role="listbox">
          <button
            v-if="placeholder"
            type="button"
            class="field__option"
            :class="{ 'field__option--active': modelValue === '' }"
            @click="selectOption('')"
          >
            {{ placeholder }}
          </button>

          <button
            v-for="option in options"
            :key="option.value"
            type="button"
            class="field__option"
            :class="{ 'field__option--active': option.value === modelValue }"
            @click="selectOption(option.value)"
          >
            <span>{{ option.label }}</span>
            <span v-if="option.value === modelValue" class="field__check">●</span>
          </button>
        </div>
      </Transition>
    </div>

    <span v-if="error" class="field__error">
      {{ error }}
    </span>

    <span v-else-if="hint" class="field__hint">
      {{ hint }}
    </span>
  </label>
</template>

<style scoped>
.field {
  position: relative;
  display: grid;
  min-width: 0;
  gap: 8px;
}

.field__label {
  color: #d8e1f0;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.field__shell {
  position: relative;
  min-width: 0;
  border: 1px solid rgb(148 163 184 / 0.18);
  border-radius: 18px;
  background:
    radial-gradient(circle at top left, rgb(34 211 238 / 0.06), transparent 8rem),
    linear-gradient(180deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.04));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.07),
    0 10px 24px rgb(0 0 0 / 0.12);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}

.field__shell--open {
  z-index: 8;
  border-color: rgb(124 58 237 / 0.72);
  background:
    radial-gradient(circle at top left, rgb(34 211 238 / 0.1), transparent 10rem),
    linear-gradient(180deg, rgb(255 255 255 / 0.11), rgb(255 255 255 / 0.06));
  box-shadow:
    0 0 0 4px rgb(124 58 237 / 0.16),
    inset 0 1px 0 rgb(255 255 255 / 0.08);
}

.field__shell--error {
  border-color: rgb(251 113 133 / 0.72);
  box-shadow: 0 0 0 4px rgb(251 113 133 / 0.12);
}

.field__shell--disabled {
  opacity: 0.62;
}

.field__control {
  display: flex;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 16px;
  color: var(--color-text);
  border: 0;
  border-radius: 18px;
  outline: none;
  background: transparent;
}

.field__value {
  overflow: hidden;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.field__value--placeholder {
  color: rgb(148 163 184 / 0.8);
}

.field__arrow {
  display: grid;
  flex: 0 0 auto;
  color: #d8e1f0;
  line-height: 0;
  transition: transform 0.18s ease;
}

.field__arrow svg {
  width: 18px;
  height: 18px;
}

.field__shell--open .field__arrow {
  transform: rotate(180deg);
}

.field__dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  left: 0;
  display: grid;
  gap: 6px;
  max-height: 280px;
  overflow-y: auto;
  padding: 10px;
  border: 1px solid rgb(148 163 184 / 0.18);
  border-radius: 20px;
  background:
    radial-gradient(circle at top right, rgb(124 58 237 / 0.18), transparent 10rem),
    linear-gradient(180deg, rgb(17 24 39 / 0.98), rgb(8 13 28 / 0.98));
  box-shadow: 0 28px 80px rgb(0 0 0 / 0.42);
  backdrop-filter: blur(20px);
}

.field__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 44px;
  padding: 0 14px;
  color: var(--color-muted-strong);
  border: 1px solid transparent;
  border-radius: 14px;
  text-align: left;
  background: transparent;
  transition:
    color 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease,
    transform 0.18s ease;
}

.field__option:hover {
  color: var(--color-text);
  border-color: rgb(124 58 237 / 0.24);
  background: linear-gradient(135deg, rgb(124 58 237 / 0.16), rgb(34 211 238 / 0.08));
  transform: translateY(-1px);
}

.field__option--active {
  color: #fff;
  border-color: rgb(124 58 237 / 0.3);
  background: linear-gradient(135deg, rgb(124 58 237 / 0.24), rgb(34 211 238 / 0.14));
}

.field__check {
  color: #c4b5fd;
  font-size: 12px;
}

.field__hint,
.field__error {
  font-size: 13px;
  line-height: 1.4;
}

.field__hint {
  color: var(--color-muted);
}

.field__error {
  color: var(--color-danger);
}

.select-dropdown-enter-active,
.select-dropdown-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.select-dropdown-enter-from,
.select-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
