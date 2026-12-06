<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-ivory-100 dark:bg-gray-950">
    <AppHeader />
    <main id="main-content" class="flex-1" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
