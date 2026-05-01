<script setup lang="ts">
import type { LifeItem } from '@/types/lifeItem'

withDefaults(
  defineProps<{
    items: LifeItem[]
    loading?: boolean
  }>(),
  {
    items: () => [],
    loading: false,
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

      <div v-if="loading" class="mini-list" style="margin-top: 18px">
        <article
          v-for="index in 4"
          :key="index"
          class="mini-item"
        >
          <div style="min-width: 0; flex: 1 1 auto;">
            <div class="skeleton-line skeleton-line--title" />
            <div class="skeleton-line skeleton-line--meta" style="margin-top: 8px;" />
          </div>

          <div class="skeleton-line skeleton-line--icon" />
        </article>
      </div>

      <div v-else-if="items.length" class="mini-list" style="margin-top: 18px">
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
