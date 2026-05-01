<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
</script>

<template>
  <main class="not-found-page">
    <section class="card card--product not-found-card">
      <h1>404</h1>
      <p>Такой страницы нет. Вернись на dashboard и продолжи работу со сроками.</p>

      <RouterLink to="/">
        <AppButton>На главную</AppButton>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.not-found-page {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 24px;
}

.not-found-card {
  max-width: 540px;
  padding: 42px;
  text-align: center;
}

.not-found-card h1 {
  margin: 0;
  font-size: 96px;
  line-height: 1;
  letter-spacing: -0.08em;
}

.not-found-card p {
  margin: 16px 0 28px;
  color: var(--color-muted);
  line-height: 1.7;
}
</style>
