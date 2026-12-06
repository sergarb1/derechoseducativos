<script setup lang="ts">
import { onMounted } from 'vue'
import { ArrowRight, Construction } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useSeo } from '@/composables/useSeo'

const { t } = useLang()

onMounted(() => useSeo({
  title: t.value.construction.title,
  description: t.value.construction.description,
  lang: 'es',
}))
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div class="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
        <Construction class="w-3 h-3" aria-hidden="true" />
        {{ t.construction.badge }}
      </div>

      <div class="w-16 h-16 rounded-2xl bg-petrol-100 flex items-center justify-center mx-auto mb-6">
        <Construction class="w-8 h-8 text-petrol-600" aria-hidden="true" />
      </div>

      <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900 mb-4">
        {{ t.construction.title }}
      </h1>

      <p class="text-gray-600 leading-relaxed mb-4">
        {{ t.construction.description }}
      </p>

      <p class="text-sm text-gray-500 leading-relaxed bg-white border border-gray-100 rounded-2xl p-4 mb-8">
        {{ t.construction.note }}
      </p>

      <RouterLink to="/es/" class="btn-primary">
        {{ t.construction.cta }}
        <ArrowRight class="w-4 h-4" aria-hidden="true" />
      </RouterLink>
    </div>
  </div>
</template>
