<script setup lang="ts">
import { onMounted } from 'vue'
import { Newspaper, ArrowRight } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useSeo } from '@/composables/useSeo'
import type { Lang } from '@/types'

const props = defineProps<{ lang: Lang }>()
const { t } = useLang()

onMounted(() => useSeo({ title: t.value.newsletter.title, lang: props.lang }))

// Demo: un boletín de ejemplo
const boletinesDemo = [
  {
    id: 'boletin-2025-01',
    mes: 1, anio: 2025,
    titulo: props.lang === 'es' ? 'Enero 2025: Inicio de curso y novedades normativas' : 'Gener 2025: Inici de curs i novetats normatives',
    resumen: props.lang === 'es'
      ? 'Repaso de las principales novedades normativas del inicio de curso 2024-2025 y los derechos más consultados por las familias en este período.'
      : 'Repàs de les principals novetats normatives de l\'inici de curs 2024-2025 i els drets més consultats per les famílies en aquest període.',
    esDemo: true,
  },
]

const detailBase = props.lang === 'es' ? '/es/resumen-mensual/' : '/va/resum-mensual/'
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <div class="bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-petrol-100 flex items-center justify-center">
            <Newspaper class="w-5 h-5 text-petrol-600" aria-hidden="true" />
          </div>
          <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900">
            {{ t.newsletter.title }}
          </h1>
        </div>
        <p class="text-gray-500 text-sm">{{ t.newsletter.description }}</p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <!-- Aviso demo -->
      <div class="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-8 text-xs text-amber-800">
        <span class="font-black flex-shrink-0">⚠</span>
        <span>
          <strong>{{ t.common.demoLabel }}.</strong>
          {{ props.lang === 'es'
            ? ' Los boletines mostrados son ejemplos del formato editorial.'
            : ' Els butlletins mostrats són exemples del format editorial.' }}
        </span>
      </div>

      <div class="space-y-4">
        <RouterLink
          v-for="b in boletinesDemo"
          :key="b.id"
          :to="`${detailBase}${b.id}/`"
          class="flex items-center gap-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:border-petrol-200 hover:shadow-md transition-all group"
        >
          <!-- Mes -->
          <div class="w-14 h-14 rounded-xl bg-petrol-50 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-petrol-100 transition-colors">
            <span class="font-outfit font-black text-lg text-petrol-700 leading-none">
              {{ String(b.mes).padStart(2, '0') }}
            </span>
            <span class="text-[10px] text-petrol-400 font-semibold">{{ b.anio }}</span>
          </div>

          <div class="flex-1 min-w-0">
            <h2 class="font-outfit font-bold text-base text-petrol-900 group-hover:text-petrol-700 transition-colors leading-snug mb-1">
              {{ b.titulo }}
            </h2>
            <p class="text-xs text-gray-500 leading-relaxed line-clamp-2">{{ b.resumen }}</p>
          </div>

          <ArrowRight class="w-4 h-4 text-gray-300 group-hover:text-petrol-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </div>
</template>
