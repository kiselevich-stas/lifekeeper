<script setup lang="ts">
import AppSidebar from '@/components/layout/AppSidebar.vue'
</script>

<template>
  <div class="app-shell">
    <AppSidebar />

    <main class="main-layout">
      <div class="main-layout__inner">
        <slot />
      </div>
    </main>
  </div>
</template>
