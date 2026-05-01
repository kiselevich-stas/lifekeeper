<script setup lang="ts">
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

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">
      {{ label }}
    </span>

    <span class="field__shell" :class="{ 'field__shell--error': error }">
      <select
        :value="props.modelValue"
        :disabled="disabled"
        class="field__control"
        @change="handleChange"
      >
        <option v-if="placeholder" value="" disabled>
          {{ placeholder }}
        </option>

        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>

      <span class="field__arrow">⌄</span>
    </span>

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
  display: grid;
  min-width: 0;
  gap: 8px;
}

.field__label {
  color: var(--color-muted-strong);
  font-size: 13px;
  font-weight: 850;
}

.field__shell {
  position: relative;
  display: grid;
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.075), rgb(255 255 255 / 0.045));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.07),
    0 10px 24px rgb(0 0 0 / 0.12);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}

.field__shell:focus-within {
  border-color: rgb(124 58 237 / 0.72);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.105), rgb(255 255 255 / 0.06));
  box-shadow:
    0 0 0 4px rgb(124 58 237 / 0.16),
    inset 0 1px 0 rgb(255 255 255 / 0.08);
}

.field__shell--error {
  border-color: rgb(251 113 133 / 0.72);
  box-shadow: 0 0 0 4px rgb(251 113 133 / 0.12);
}

.field__control {
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: 0 42px 0 15px;
  color: var(--color-text);
  border: 0;
  outline: none;
  appearance: none;
  background: transparent;
}

.field__control option {
  color: #111827;
  background: #fff;
}

.field__control:disabled {
  cursor: not-allowed;
  opacity: 0.62;
}

.field__arrow {
  position: absolute;
  top: 50%;
  right: 14px;
  color: var(--color-muted);
  font-size: 16px;
  line-height: 1;
  pointer-events: none;
  transform: translateY(-50%);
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
</style>
