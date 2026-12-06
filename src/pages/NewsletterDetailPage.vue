<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowLeft, Printer, Calendar } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useSeo } from '@/composables/useSeo'
import type { Lang } from '@/types'

const props = defineProps<{ lang: Lang; id: string }>()
const { t } = useLang()

const backRoute = computed(() => props.lang === 'es' ? '/es/resumen-mensual/' : '/va/resum-mensual/')

// Boletín demo estructurado
const boletin = computed(() => ({
  mes: 1, anio: 2025,
  titulo: props.lang === 'es' ? 'Enero 2025: Inicio de curso y novedades normativas' : 'Gener 2025: Inici de curs i novetats normatives',
  resumenEditorial: props.lang === 'es'
    ? 'En este primer boletín del año analizamos las novedades normativas más relevantes del inicio del segundo trimestre y recordamos los derechos y procedimientos más consultados por las comunidades educativas.'
    : 'En aquest primer butlletí de l\'any analitzem les novetats normatives més rellevants de l\'inici del segon trimestre i recordem els drets i procediments més consultats per les comunitats educatives.',
  secciones: props.lang === 'es'
    ? [
        { titulo: 'Novedades legislativas', contenido: 'No se han registrado nuevas disposiciones relevantes en el período. Pendiente de revisión en el DOGV y el BOE.' },
        { titulo: 'Para el alumnado', contenido: 'Recordatorio del derecho a conocer los criterios de evaluación al inicio de cada trimestre.' },
        { titulo: 'Para las familias', contenido: 'El centro está obligado a facilitar información académica actualizada a los representantes legales.' },
        { titulo: 'Para el profesorado', contenido: 'Recordatorio de los procedimientos de comunicación de incidencias de convivencia.' },
      ]
    : [
        { titulo: 'Novetats legislatives', contenido: 'No s\'han registrat noves disposicions rellevants en el període. Pendent de revisió al DOGV i el BOE.' },
        { titulo: 'Per a l\'alumnat', contenido: 'Recordatori del dret a conèixer els criteris d\'avaluació a l\'inici de cada trimestre.' },
        { titulo: 'Per a les famílies', contenido: 'El centre està obligat a facilitar informació acadèmica actualitzada als representants legals.' },
        { titulo: 'Per al professorat', contenido: 'Recordatori dels procediments de comunicació d\'incidències de convivència.' },
      ],
  esDemo: true,
}))

onMounted(() => useSeo({ title: boletin.value.titulo, lang: props.lang }))

function handlePrint() { window.print() }
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8 print:px-0 print:py-0">

      <!-- Volver (oculto al imprimir) -->
      <RouterLink :to="backRoute" class="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-petrol-600 transition-colors mb-6 group print:hidden">
        <ArrowLeft class="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
        {{ t.newsletter.title }}
      </RouterLink>

      <!-- Cabecera del boletín -->
      <div class="bg-petrol-800 rounded-2xl p-6 sm:p-8 mb-6 print:rounded-none print:mb-4">
        <!-- Barra decorativa -->
        <div class="h-0.5 w-12 bg-teal-400 rounded-full mb-5" aria-hidden="true" />
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="text-[10px] font-black uppercase tracking-widest text-teal-400 mb-2">
              {{ t.newsletter.title }} · {{ t.newsletter.issue }} {{ String(boletin.mes).padStart(2,'0') }}/{{ boletin.anio }}
            </div>
            <h1 class="font-outfit font-black text-xl sm:text-2xl text-white leading-snug mb-3">
              {{ boletin.titulo }}
            </h1>
            <p class="text-petrol-300 text-sm leading-relaxed">
              {{ boletin.resumenEditorial }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-3 mt-5 pt-4 border-t border-petrol-700">
          <Calendar class="w-3.5 h-3.5 text-petrol-400" aria-hidden="true" />
          <span class="text-xs text-petrol-400">
            {{ props.lang === 'es' ? `Enero de ${boletin.anio}` : `Gener de ${boletin.anio}` }}
          </span>
          <span v-if="boletin.esDemo" class="ml-auto text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 uppercase tracking-widest">
            {{ t.common.demoLabel }}
          </span>
        </div>
      </div>

      <!-- Secciones -->
      <div class="space-y-4 mb-6">
        <section
          v-for="(sec, i) in boletin.secciones"
          :key="i"
          class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 print:border print:rounded-none print:shadow-none"
          :aria-labelledby="`sec-${i}`"
        >
          <h2 :id="`sec-${i}`" class="font-outfit font-black text-sm uppercase tracking-widest text-petrol-600 mb-3 flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" aria-hidden="true" />
            {{ sec.titulo }}
          </h2>
          <p class="text-sm text-gray-700 leading-relaxed">{{ sec.contenido }}</p>
        </section>
      </div>

      <!-- Aviso editorial -->
      <div class="bg-petrol-50 border border-petrol-200 rounded-xl p-4 text-xs text-petrol-700 mb-6">
        {{ t.articles.disclaimer }}
      </div>

      <!-- Acciones -->
      <div class="flex gap-3 print:hidden">
        <button @click="handlePrint" class="btn-secondary">
          <Printer class="w-4 h-4" aria-hidden="true" />
          {{ t.newsletter.print }}
        </button>
      </div>
    </div>
  </div>
</template>

<style>
@media print {
  .gradient-bg { background: white !important; }
  header, footer { display: none !important; }
}
</style>
