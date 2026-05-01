<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppTextarea from '@/components/ui/AppTextarea.vue'
import { LIFE_ITEM_CATEGORY_OPTIONS, REPEAT_TYPE_OPTIONS } from '@/constants/lifeItem'
import { updateLifeItemSchema } from '@/schemas/lifeItem.schema'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import type { LifeItem } from '@/types/lifeItem'
import { getErrorMessage, mapZodErrors, type FieldErrors } from '@/utils/error'

const props = defineProps<{
  item: LifeItem
}>()

const emit = defineEmits<{
  updated: [item: LifeItem]
  cancel: []
}>()

const lifeItemsStore = useLifeItemsStore()
const toast = useToastStore()
const isSubmitting = ref(false)

type LifeItemFormValues = {
  title: string
  category: string
  due_date: string
  reminder_days_before: number[]
  repeat_type: string
  amount: string | number | null
  currency: string | null
  notes: string | null
}

const fieldErrors = ref<FieldErrors<keyof LifeItemFormValues & string>>({})

const form = reactive<LifeItemFormValues>({
  title: props.item.title,
  category: props.item.category,
  due_date: props.item.due_date,
  reminder_days_before: props.item.reminder_days_before,
  repeat_type: props.item.repeat_type,
  amount: props.item.amount,
  currency: props.item.currency ?? '₽',
  notes: props.item.notes,
})

async function handleSubmit() {
  const validationResult = updateLifeItemSchema.safeParse(form)

  if (!validationResult.success) {
    fieldErrors.value = mapZodErrors(validationResult.error)
    toast.error('Проверь форму', 'Некоторые поля заполнены некорректно.')
    return
  }

  try {
    isSubmitting.value = true
    fieldErrors.value = {}

    const updatedItem = await lifeItemsStore.updateItem(props.item.id, validationResult.data)
    toast.success('Запись обновлена', 'Изменения сохранены.')
    emit('updated', updatedItem)
  } catch (error) {
    toast.error('Не удалось обновить запись', getErrorMessage(error, 'Попробуй ещё раз.'))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="life-form" @submit.prevent="handleSubmit">
    <div class="life-form__body">
      <div class="life-form__grid">
        <AppInput
          v-model="form.title"
          class="life-form__field life-form__field--full"
          label="Название"
          placeholder="Например: ОСАГО, паспорт, подписка на Figma"
          :error="fieldErrors.title"
        />

        <AppSelect
          v-model="form.category"
          class="life-form__field"
          label="Категория"
          :options="LIFE_ITEM_CATEGORY_OPTIONS"
          :error="fieldErrors.category"
        />

        <AppInput
          v-model="form.due_date"
          class="life-form__field"
          type="date"
          label="Дата окончания"
          :error="fieldErrors.due_date"
        />

        <AppSelect
          v-model="form.repeat_type"
          class="life-form__field"
          label="Повтор"
          :options="REPEAT_TYPE_OPTIONS"
          :error="fieldErrors.repeat_type"
        />

        <AppInput
          v-model="form.amount"
          class="life-form__field"
          type="number"
          label="Сумма"
          placeholder="Например: 990"
          :error="fieldErrors.amount"
        />

        <AppTextarea
          v-model="form.notes"
          class="life-form__field life-form__field--full"
          label="Заметка"
          placeholder="Где хранится документ, номер договора или важные детали"
          :rows="4"
          :error="fieldErrors.notes"
        />
      </div>

      <div class="life-form__footer">
        <p class="life-form__footnote">
          Сумму можно оставить пустой, если запись не привязана к платежу.
        </p>

        <div class="form-actions life-form__actions">
          <AppButton type="button" variant="secondary" @click="emit('cancel')">
            Отмена
          </AppButton>

          <AppButton type="submit" :loading="isSubmitting">
            Сохранить изменения
          </AppButton>
        </div>
      </div>
    </div>
  </form>
</template>

<style scoped>
.life-form {
  display: grid;
}

.life-form__body {
  display: grid;
  gap: 26px;
  padding: 8px 30px 30px;
}

.life-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.life-form__field {
  min-width: 0;
}

.life-form__field--full {
  grid-column: 1 / -1;
}

.life-form__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 18px;
  border-top: 1px solid rgb(148 163 184 / 0.12);
}

.life-form__footnote {
  max-width: 320px;
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.6;
}

.life-form__actions {
  margin-top: 0;
}

@media (max-width: 720px) {
  .life-form__body {
    gap: 22px;
    padding: 6px 20px 20px;
  }

  .life-form__grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .life-form__field--full {
    grid-column: auto;
  }

  .life-form__footer {
    display: grid;
    padding-top: 16px;
  }

  .life-form__footnote {
    max-width: none;
  }
}
</style>
