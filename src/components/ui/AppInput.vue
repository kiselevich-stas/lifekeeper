<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string | number | null
    label?: string
    type?: string
    placeholder?: string
    hint?: string
    error?: string | null
    disabled?: boolean
    autocomplete?: string
  }>(),
  {
    label: '',
    type: 'text',
    placeholder: '',
    hint: '',
    error: null,
    disabled: false,
    autocomplete: 'off',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <label class="field">
    <span v-if="label" class="field__label">
      {{ label }}
    </span>

    <span class="field__shell" :class="{ 'field__shell--error': error }">
      <input
        :value="props.modelValue ?? ''"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :autocomplete="autocomplete"
        class="field__control"
        @input="handleInput"
      />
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
  color: #d8e1f0;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.field__shell {
  position: relative;
  display: grid;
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

.field__shell:focus-within {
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

.field__control {
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 0 16px;
  color: var(--color-text);
  border: 0;
  outline: none;
  background: transparent;
}

.field__control::placeholder {
  color: rgb(148 163 184 / 0.72);
}

.field__control:disabled {
  cursor: not-allowed;
  opacity: 0.62;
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
