<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppTextarea from '@/components/ui/AppTextarea.vue'
import { LIFE_ITEM_CATEGORY_OPTIONS, REPEAT_TYPE_OPTIONS } from '@/constants/lifeItem'
import { createLifeItemSchema } from '@/schemas/lifeItem.schema'
import { useAuthStore } from '@/stores/auth'
import { useLifeItemsStore } from '@/stores/lifeItems'
import { useToastStore } from '@/stores/toast'
import { getErrorMessage, mapZodErrors, type FieldErrors } from '@/utils/error'

const emit = defineEmits<{
  created: []
  cancel: []
}>()

const authStore = useAuthStore()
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
  title: '',
  category: 'document',
  due_date: '',
  reminder_days_before: [7, 30],
  repeat_type: 'none',
  amount: null,
  currency: '₽',
  notes: null,
})

function resetForm() {
  form.title = ''
  form.category = 'document'
  form.due_date = ''
  form.reminder_days_before = [7, 30]
  form.repeat_type = 'none'
  form.amount = null
  form.currency = '₽'
  form.notes = null
  fieldErrors.value = {}
}

async function handleSubmit() {
  const validationResult = createLifeItemSchema.safeParse(form)

  if (!validationResult.success) {
    fieldErrors.value = mapZodErrors(validationResult.error)
    toast.error('Проверь форму', 'Некоторые поля заполнены некорректно.')
    return
  }

  if (!authStore.user) {
    toast.error('Нет пользователя', 'Войди в аккаунт перед созданием записи.')
    return
  }

  try {
    isSubmitting.value = true
    fieldErrors.value = {}

    await lifeItemsStore.createItem(validationResult.data, authStore.user.id)

    toast.success('Запись создана', 'Она появилась на dashboard.')
    resetForm()
    emit('created')
  } catch (error) {
    toast.error('Не удалось создать запись', getErrorMessage(error, 'Попробуй ещё раз.'))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="life-form" @submit.prevent="handleSubmit">
    <div class="card__body">
      <div class="form-grid form-grid--single">
        <AppInput
          v-model="form.title"
          label="Название"
          placeholder="Например: ОСАГО, паспорт, подписка на Figma"
          :error="fieldErrors.title"
        />
      </div>

      <div class="form-grid">
        <AppSelect
          v-model="form.category"
          label="Категория"
          :options="LIFE_ITEM_CATEGORY_OPTIONS"
          :error="fieldErrors.category"
        />

        <AppInput
          v-model="form.due_date"
          type="date"
          label="Дата окончания"
          :error="fieldErrors.due_date"
        />
      </div>

      <div class="form-grid">
        <AppSelect
          v-model="form.repeat_type"
          label="Повтор"
          :options="REPEAT_TYPE_OPTIONS"
          :error="fieldErrors.repeat_type"
        />

        <AppInput
          v-model="form.amount"
          type="number"
          label="Сумма"
          placeholder="Например: 990"
          hint="Можно оставить пустым"
          :error="fieldErrors.amount"
        />
      </div>

      <div class="form-grid form-grid--single">
        <AppTextarea
          v-model="form.notes"
          label="Заметка"
          placeholder="Где хранится документ, номер договора или важные детали"
          :rows="4"
          :error="fieldErrors.notes"
        />
      </div>

      <div class="form-actions">
        <AppButton type="button" variant="secondary" @click="emit('cancel')">
          Отмена
        </AppButton>

        <AppButton type="submit" :loading="isSubmitting">
          Сохранить запись
        </AppButton>
      </div>
    </div>
  </form>
</template>

<style scoped>
.life-form {
  display: grid;
  gap: 16px;
}

.form-grid + .form-grid {
  margin-top: 14px;
}
</style>
