<script setup lang="ts">
import { useLang } from '@/i18n'
const { lang } = useLang()
const homeRoute = lang.value === 'va' ? '/va/' : '/es/'
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
    <div class="text-6xl font-serif font-bold text-petrol-200 mb-6">404</div>
    <h1 class="font-serif text-2xl font-bold text-petrol-800 mb-4">Página no encontrada</h1>
    <p class="text-gray-600 mb-8">
      La página que buscas no existe o ha cambiado de dirección.
    </p>
    <RouterLink :to="homeRoute" class="btn-primary">Volver al inicio</RouterLink>
  </div>
</template>
