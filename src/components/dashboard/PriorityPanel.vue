<script setup lang="ts">
import type { LifeItem } from '@/types/lifeItem'

withDefaults(
  defineProps<{
    items: LifeItem[]
  }>(),
  {
    items: () => [],
  },
)
</script>

<template>
  <section id="priority" class="card card--flat">
    <div class="card__body">
      <header class="section-header">
        <div>
          <h2 class="section-header__title">Приоритет</h2>
          <p class="section-header__description">То, что требует внимания в ближайшее время.</p>
        </div>
      </header>

      <div v-if="items.length" class="mini-list" style="margin-top: 18px">
        <RouterLink
          v-for="item in items"
          :key="item.id"
          :to="`/items/${item.id}`"
          class="mini-item"
        >
          <div>
            <strong>{{ item.title }}</strong>
            <span>до {{ item.due_date }}</span>
          </div>

          <span>→</span>
        </RouterLink>
      </div>

      <p v-else class="state-text">Срочных записей нет. Отличный порядок.</p>
    </div>
  </section>
</template>
