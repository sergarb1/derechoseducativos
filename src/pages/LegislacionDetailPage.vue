<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowLeft, ExternalLink, Calendar, Building2, AlertTriangle, CheckCircle, Clock, Users, List, FileSignature } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useLegislacion } from '@/composables/useContent'
import { useSeo } from '@/composables/useSeo'
import type { Lang } from '@/types'

const props = defineProps<{ lang: Lang; id: string }>()
const { t } = useLang()
const { getById } = useLegislacion()

const doc = computed(() => getById(props.id))
const backRoute = computed(() => props.lang === 'es' ? '/es/legislacion/' : '/va/legislacio/')

const estadoIcon = computed(() => {
  switch (doc.value?.estado) {
    case 'vigente-verificada':  return { icon: CheckCircle, color: 'text-green-500' }
    case 'modificada':          return { icon: AlertTriangle, color: 'text-amber-500' }
    case 'derogada':            return { icon: AlertTriangle, color: 'text-red-500' }
    default:                    return { icon: Clock, color: 'text-gray-400' }
  }
})

const badgeClass = computed(() => {
  switch (doc.value?.estado) {
    case 'vigente-verificada':  return 'bg-green-50 text-green-700 border border-green-200'
    case 'modificada':          return 'bg-amber-50 text-amber-700 border border-amber-200'
    case 'derogada':            return 'bg-red-50 text-red-700 border border-red-200'
    default:                    return 'bg-gray-50 text-gray-600 border border-gray-200'
  }
})

onMounted(() => {
  if (doc.value) useSeo({ title: doc.value.titulo, lang: props.lang })
})

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(props.lang === 'es' ? 'es-ES' : 'ca-ES', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function nombreTematica(id: string) {
  const mapa = t.value.legislation.tematicas as Record<string, string>
  return mapa[id] ?? id
}
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      <!-- Volver -->
      <RouterLink :to="backRoute" class="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-petrol-600 transition-colors mb-6 group">
        <ArrowLeft class="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
        {{ t.legislation.title }}
      </RouterLink>

      <!-- Documento no encontrado -->
      <div v-if="!doc" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
        <p class="text-gray-500 text-sm mb-4">
          {{ props.lang === 'es'
            ? 'No se ha encontrado el documento solicitado.'
            : 'No s\'ha trobat el document sol·licitat.' }}
        </p>
        <RouterLink :to="backRoute" class="btn-primary">{{ t.legislation.title }}</RouterLink>
      </div>

      <template v-else>
        <!-- Ficha principal -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
          <!-- Barra de color según estado -->
          <div class="h-1.5 w-full bg-gradient-to-r"
            :class="{
              'from-green-500 to-green-400': doc.estado === 'vigente-verificada',
              'from-amber-500 to-amber-400': doc.estado === 'modificada',
              'from-red-500 to-red-400':    doc.estado === 'derogada',
              'from-gray-300 to-gray-200':  !['vigente-verificada','modificada','derogada'].includes(doc.estado),
            }"
            aria-hidden="true"
          />

          <div class="p-6 sm:p-8">
            <!-- Badges -->
            <div class="flex flex-wrap gap-2 mb-5">
              <span class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest" :class="badgeClass">
                <component :is="estadoIcon.icon" class="inline w-3 h-3 mr-0.5" :class="estadoIcon.color" aria-hidden="true" />
                {{ t.legislation.estados[doc.estado] }}
              </span>
              <span class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest bg-petrol-50 text-petrol-600 border border-petrol-100">
                {{ t.legislation.tipos[doc.tipo] ?? doc.tipo }}
              </span>
              <span class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest bg-gray-100 text-gray-600">
                {{ doc.ambito === 'estatal' ? (props.lang === 'es' ? 'Estatal' : 'Estatal') : (props.lang === 'es' ? 'Autonómico' : 'Autonòmic') }}
              </span>
            </div>

            <!-- Título -->
            <h1 class="font-serif font-bold text-xl sm:text-2xl text-petrol-900 leading-snug mb-6">
              {{ doc.titulo }}
            </h1>

            <!-- Metadatos en grid -->
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div v-if="doc.numero" class="bg-gray-50 rounded-xl p-3">
                <dt class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  <FileSignature class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                  {{ props.lang === 'es' ? 'Número' : 'Número' }}
                </dt>
                <dd class="font-mono text-sm font-bold text-petrol-700">{{ doc.numero }}</dd>
              </div>

              <div class="bg-gray-50 rounded-xl p-3">
                <dt class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  <Building2 class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                  {{ props.lang === 'es' ? 'Organismo' : 'Organisme' }}
                </dt>
                <dd class="text-sm font-semibold text-gray-700">{{ doc.organismo }}</dd>
              </div>

              <div class="bg-gray-50 rounded-xl p-3">
                <dt class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  <Calendar class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                  {{ props.lang === 'es' ? 'Fecha de publicación' : 'Data de publicació' }}
                </dt>
                <dd class="text-sm text-gray-700">
                  <time :datetime="doc.fechaPublicacion">{{ formatDate(doc.fechaPublicacion) }}</time>
                </dd>
              </div>

              <div v-if="doc.fechaVigencia" class="bg-gray-50 rounded-xl p-3">
                <dt class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  {{ t.legislation.card.effectiveDate }}
                </dt>
                <dd class="text-sm text-gray-700">
                  <time :datetime="doc.fechaVigencia">{{ formatDate(doc.fechaVigencia) }}</time>
                </dd>
              </div>
            </dl>

            <!-- Colectivos afectados -->
            <div class="mb-6">
              <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                <Users class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                {{ props.lang === 'es' ? 'Colectivos afectados' : 'Col·lectius afectats' }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="col in doc.colectivos"
                  :key="col"
                  class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest bg-petrol-50 text-petrol-600 border border-petrol-100"
                >
                  {{ t.colectivos[col] }}
                </span>
              </div>
            </div>

            <!-- Temáticas -->
            <div class="mb-6">
              <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                <List class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                {{ t.legislation.filters.tematica }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tema in doc.tematicas"
                  :key="tema"
                  class="text-[10px] px-2.5 py-1 rounded-full bg-gray-100 text-gray-600"
                >
                  {{ nombreTematica(tema) }}
                </span>
              </div>
            </div>

            <!-- Nota editorial -->
            <div v-if="doc.observacionesEditoriales" class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <p class="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-1">
                <AlertTriangle class="inline w-3 h-3 mr-0.5" aria-hidden="true" />
                {{ t.legislation.card.editorialNote }}
              </p>
              <p class="text-sm text-amber-800 leading-relaxed">{{ doc.observacionesEditoriales }}</p>
            </div>

            <!-- Enlace oficial -->
            <div class="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
              <a
                :href="doc.urlOficial"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary"
                :aria-label="`${t.legislation.card.officialUrl} (abre en nueva pestaña)`"
              >
                <ExternalLink class="w-4 h-4" aria-hidden="true" />
                {{ t.legislation.card.officialUrl }}
              </a>
              <a
                v-if="doc.textoConsolidadoUrl && doc.textoConsolidadoUrl !== doc.urlOficial"
                :href="doc.textoConsolidadoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                <ExternalLink class="w-4 h-4" aria-hidden="true" />
                {{ props.lang === 'es' ? 'Texto consolidado' : 'Text consolidat' }}
              </a>
            </div>
          </div>
        </div>

        <!-- Aviso de verificación -->
        <div class="bg-petrol-50 border border-petrol-200 rounded-xl p-4 text-xs text-petrol-700 flex items-start gap-3">
          <Clock class="w-4 h-4 flex-shrink-0 mt-0.5 text-petrol-400" aria-hidden="true" />
          <div>
            <span class="font-black">{{ t.legislation.card.lastChecked }}:</span>
            <time class="ml-1" :datetime="doc.fechaUltimaComprobacion">
              {{ formatDate(doc.fechaUltimaComprobacion) }}
            </time>
            <span class="block mt-1 text-petrol-500">
              {{ props.lang === 'es'
                ? 'Verifica siempre en la fuente oficial antes de tomar decisiones basadas en este documento.'
                : "Verifica sempre a la font oficial abans de prendre decisions basades en aquest document." }}
            </span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
