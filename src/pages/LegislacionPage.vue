<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Scale, Filter, X, FileText } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useLegislacion } from '@/composables/useContent'
import { useSeo } from '@/composables/useSeo'
import LegislacionCard from '@/components/cards/LegislacionCard.vue'
import type { Lang, Colectivo, TipoDisposicion, EstadoLegislativo } from '@/types'

const props = defineProps<{ lang: Lang }>()
const { t } = useLang()
const { documentos } = useLegislacion()

onMounted(() => useSeo({
  title: t.value.legislation.title,
  description: t.value.legislation.description,
  lang: props.lang,
}))

// Filtros
const filtroColectivo  = ref<Colectivo | ''>('')
const filtroTipo       = ref<TipoDisposicion | ''>('')
const filtroEstado     = ref<EstadoLegislativo | ''>('')
const filtroTexto      = ref('')

const hasFilters = computed(() =>
  filtroColectivo.value || filtroTipo.value || filtroEstado.value || filtroTexto.value
)

function resetFilters() {
  filtroColectivo.value = ''
  filtroTipo.value = ''
  filtroEstado.value = ''
  filtroTexto.value = ''
}

const documentosFiltrados = computed(() => {
  let list = documentos.value
  if (filtroColectivo.value)
    list = list.filter(d => d.colectivos.includes(filtroColectivo.value as Colectivo))
  if (filtroTipo.value)
    list = list.filter(d => d.tipo === filtroTipo.value)
  if (filtroEstado.value)
    list = list.filter(d => d.estado === filtroEstado.value)
  if (filtroTexto.value) {
    const q = filtroTexto.value.toLowerCase()
    list = list.filter(d =>
      d.titulo.toLowerCase().includes(q) ||
      (d.numero ?? '').toLowerCase().includes(q) ||
      d.organismo.toLowerCase().includes(q)
    )
  }
  // Ordenar: vigentes primero, luego por fecha descendente
  return [...list].sort((a, b) => {
    const order: Record<string, number> = {
      'vigente-verificada': 0, 'modificada': 1, 'pendiente-comprobacion': 2,
      'sin-vigencia': 3, 'derogada': 4,
    }
    const oa = order[a.estado] ?? 5
    const ob = order[b.estado] ?? 5
    if (oa !== ob) return oa - ob
    return b.fechaPublicacion.localeCompare(a.fechaPublicacion)
  })
})

const colectivos: Colectivo[] = ['alumnado', 'familias', 'profesorado']

const tiposDisponibles = computed(() =>
  [...new Set(documentos.value.map(d => d.tipo))].sort()
)

const estadosDisponibles = computed(() =>
  [...new Set(documentos.value.map(d => d.estado))].sort()
)
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <!-- Cabecera de sección -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-petrol-100 flex items-center justify-center">
            <Scale class="w-5 h-5 text-petrol-600" aria-hidden="true" />
          </div>
          <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900">
            {{ t.legislation.title }}
          </h1>
        </div>
        <p class="text-gray-500 text-sm max-w-2xl">{{ t.legislation.description }}</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <!-- Panel de filtros -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
        <div class="flex items-center gap-2 mb-4">
          <Filter class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          <span class="text-xs font-black uppercase tracking-widest text-gray-500">
            {{ t.legislation.filters.all }}
          </span>
          <button
            v-if="hasFilters"
            @click="resetFilters"
            class="ml-auto inline-flex items-center gap-1 text-xs text-gray-400 hover:text-petrol-600 transition-colors"
            aria-label="Limpiar filtros"
          >
            <X class="w-3 h-3" aria-hidden="true" />
            Limpiar
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <!-- Texto libre -->
          <input
            v-model="filtroTexto"
            type="search"
            :placeholder="props.lang === 'es' ? 'Buscar por título o número…' : 'Cercar per títol o número…'"
            class="col-span-1 sm:col-span-2 lg:col-span-1 w-full text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-petrol-300 focus:border-petrol-400 bg-gray-50"
            :aria-label="t.search.label"
          />

          <!-- Colectivo -->
          <select
            v-model="filtroColectivo"
            class="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-petrol-300 bg-gray-50"
            :aria-label="t.legislation.filters.colectivo"
          >
            <option value="">{{ t.legislation.filters.colectivo }}</option>
            <option v-for="col in colectivos" :key="col" :value="col">
              {{ t.colectivos[col] }}
            </option>
          </select>

          <!-- Tipo -->
          <select
            v-model="filtroTipo"
            class="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-petrol-300 bg-gray-50"
            :aria-label="t.legislation.filters.type"
          >
            <option value="">{{ t.legislation.filters.type }}</option>
            <option v-for="tipo in tiposDisponibles" :key="tipo" :value="tipo">
              {{ t.legislation.tipos[tipo] ?? tipo }}
            </option>
          </select>

          <!-- Estado -->
          <select
            v-model="filtroEstado"
            class="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-petrol-300 bg-gray-50"
            :aria-label="t.legislation.filters.estado"
          >
            <option value="">{{ t.legislation.filters.estado }}</option>
            <option v-for="est in estadosDisponibles" :key="est" :value="est">
              {{ t.legislation.estados[est] ?? est }}
            </option>
          </select>
        </div>
      </div>

      <!-- Contador de resultados -->
      <div class="flex items-center justify-between mb-5">
        <p class="text-xs text-gray-500 font-medium flex items-center gap-1.5">
          <FileText class="w-3.5 h-3.5 text-petrol-400" aria-hidden="true" />
          {{ documentosFiltrados.length }}
          {{ documentosFiltrados.length === 1
            ? (props.lang === 'es' ? 'documento' : 'document')
            : (props.lang === 'es' ? 'documentos' : 'documents') }}
        </p>
      </div>

      <!-- Grid de documentos -->
      <div
        v-if="documentosFiltrados.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <LegislacionCard
          v-for="doc in documentosFiltrados"
          :key="doc.id"
          :documento="doc"
        />
      </div>

      <!-- Sin resultados -->
      <div v-else class="text-center py-16">
        <div class="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Scale class="w-7 h-7 text-gray-300" aria-hidden="true" />
        </div>
        <p class="text-gray-500 text-sm">{{ t.legislation.noResults }}</p>
        <button @click="resetFilters" class="btn-ghost mt-3 text-xs">
          Limpiar filtros
        </button>
      </div>
    </div>
  </div>
</template>
