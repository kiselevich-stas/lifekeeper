<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { LIFE_ITEM_CATEGORY_ICONS, LIFE_ITEM_CATEGORY_LABELS, REPEAT_TYPE_LABELS } from '@/constants/lifeItem'
import type { LifeItem, LifeItemStatus } from '@/types/lifeItem'
import { formatDateRu, formatDaysLeft, getDaysUntil } from '@/utils/date'
import { formatMoney } from '@/utils/money'
import { getLifeItemProgress, getLifeItemStatus } from '@/utils/lifeItemStatus'

const props = defineProps<{
  item: LifeItem
}>()

const emit = defineEmits<{
  archive: [id: string]
  remove: [id: string]
  toggleDone: [id: string, value: boolean]
}>()

const statusLabels: Record<LifeItemStatus, string> = {
  expired: 'Просрочено',
  soon: 'Скоро',
  later: 'Позже',
  done: 'Готово',
}

const statusVariants: Record<LifeItemStatus, 'neutral' | 'primary' | 'success' | 'warning' | 'danger'> = {
  expired: 'danger',
  soon: 'warning',
  later: 'primary',
  done: 'success',
}

const status = computed(() => getLifeItemStatus(props.item))
const daysLeft = computed(() => getDaysUntil(props.item.due_date))
const daysText = computed(() => formatDaysLeft(daysLeft.value, props.item.is_done))
const progressWidth = computed(() => getLifeItemProgress(daysLeft.value, props.item.is_done))
const formattedDate = computed(() => formatDateRu(props.item.due_date))
const formattedAmount = computed(() => formatMoney(props.item.amount, props.item.currency ?? '₽'))
const categoryLabel = computed(() => LIFE_ITEM_CATEGORY_LABELS[props.item.category])
const categoryIcon = computed(() => LIFE_ITEM_CATEGORY_ICONS[props.item.category])
const repeatLabel = computed(() => REPEAT_TYPE_LABELS[props.item.repeat_type])

function handleToggleDone() {
  emit('toggleDone', props.item.id, !props.item.is_done)
}
</script>

<template>
  <article class="life-card" :class="`life-card--${status}`">
    <div class="life-card__accent" />

    <div class="life-card__main">
      <div class="life-card__icon">
        {{ categoryIcon }}
      </div>

      <div class="life-card__content">
        <div class="life-card__topline">
          <p class="life-card__category">
            {{ categoryLabel }}
          </p>

          <AppBadge :variant="statusVariants[status]">
            {{ statusLabels[status] }}
          </AppBadge>
        </div>

        <RouterLink :to="`/items/${item.id}`" class="life-card__title">
          {{ item.title }}
        </RouterLink>

        <p v-if="item.notes" class="life-card__notes">
          {{ item.notes }}
        </p>

        <div class="life-card__meta">
          <span>до {{ formattedDate }}</span>
          <span v-if="formattedAmount">{{ formattedAmount }}</span>
          <span v-if="item.repeat_type !== 'none'">{{ repeatLabel }}</span>
        </div>
      </div>
    </div>

    <aside class="life-card__side">
      <div class="life-card__days-wrap">
        <strong
          class="life-card__days"
          :class="{ 'life-card__days--danger': status === 'expired' }"
        >
          {{ daysText }}
        </strong>

        <span class="life-card__days-label">
          {{ status === 'expired' ? 'нужно проверить' : 'до события' }}
        </span>

        <div class="life-card__progress">
          <span :style="{ width: `${progressWidth}%` }" />
        </div>
      </div>

      <div class="life-card__actions">
        <AppButton size="sm" variant="ghost" @click="handleToggleDone">
          {{ item.is_done ? 'Вернуть' : 'Готово' }}
        </AppButton>

        <AppButton size="sm" variant="ghost" @click="emit('archive', item.id)">
          Архив
        </AppButton>

        <AppButton size="sm" variant="ghost" @click="emit('remove', item.id)">
          Удалить
        </AppButton>
      </div>
    </aside>
  </article>
</template>

<style scoped>
.life-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(148px, 176px);
  gap: 18px;
  min-width: 0;
  overflow: hidden;
  padding: 18px;
  border: 1px solid var(--color-border);
  border-radius: 26px;
  background:
    radial-gradient(circle at top right, rgb(124 58 237 / 0.12), transparent 12rem),
    linear-gradient(180deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.04));
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;
}

.life-card:hover {
  transform: translateY(-2px);
  border-color: rgb(124 58 237 / 0.36);
  background:
    radial-gradient(circle at top right, rgb(124 58 237 / 0.18), transparent 12rem),
    linear-gradient(180deg, rgb(255 255 255 / 0.1), rgb(255 255 255 / 0.05));
  box-shadow: var(--shadow-md);
}

.life-card__accent {
  position: absolute;
  inset: 0 auto 0 0;
  width: 5px;
  background: var(--color-border-strong);
}

.life-card--expired .life-card__accent {
  background: linear-gradient(180deg, #fb7185, #e11d48);
}

.life-card--soon .life-card__accent {
  background: linear-gradient(180deg, #fbbf24, #f97316);
}

.life-card--later .life-card__accent {
  background: linear-gradient(180deg, #7c3aed, #22d3ee);
}

.life-card--done .life-card__accent {
  background: linear-gradient(180deg, #34d399, #10b981);
}

.life-card__main {
  display: flex;
  min-width: 0;
  gap: 14px;
}

.life-card__icon {
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: rgb(255 255 255 / 0.07);
  font-size: 24px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08);
}

.life-card__content {
  min-width: 0;
}

.life-card__topline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.life-card__category {
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.life-card__title {
  display: inline-block;
  color: var(--color-text);
  font-size: 20px;
  font-weight: 900;
  line-height: 1.22;
  letter-spacing: -0.04em;
}

.life-card__title:hover {
  color: #c4b5fd;
}

.life-card__notes {
  display: -webkit-box;
  overflow: hidden;
  margin: 8px 0 0;
  color: var(--color-muted);
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.life-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 13px;
  color: var(--color-muted-strong);
  font-size: 13px;
  font-weight: 700;
}

.life-card__meta span {
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: rgb(255 255 255 / 0.05);
}

.life-card__side {
  display: grid;
  justify-items: end;
  align-content: space-between;
  gap: 14px;
  text-align: right;
}

.life-card__days-wrap {
  width: 100%;
  max-width: 148px;
}

.life-card__days {
  display: block;
  color: var(--color-text);
  font-size: 40px;
  line-height: 0.92;
  letter-spacing: -0.07em;
}

.life-card__days--danger {
  color: var(--color-danger);
}

.life-card__days-label {
  display: block;
  margin-top: 5px;
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 800;
}

.life-card__progress {
  height: 8px;
  margin-top: 12px;
  overflow: hidden;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.08);
}

.life-card__progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #7c3aed, #22d3ee, #34d399);
}

.life-card__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 760px) {
  .life-card {
    grid-template-columns: 1fr;
  }

  .life-card__side {
    justify-items: start;
    text-align: left;
  }

  .life-card__actions {
    flex-wrap: wrap;
    justify-content: flex-start;
  }
}
</style>
