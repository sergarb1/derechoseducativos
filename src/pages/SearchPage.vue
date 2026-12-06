<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, X, FileText, HelpCircle, Scale, Newspaper, Image, Filter } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useSearch } from '@/composables/useContent'
import { useSeo } from '@/composables/useSeo'
import type { Lang, Colectivo, TipoResultado } from '@/types'

const props = defineProps<{ lang: Lang }>()
const { t } = useLang()
const route = useRoute()
const router = useRouter()
const { searchIndex, searchLoading, loadSearchIndex } = useSearch()

onMounted(async () => {
  useSeo({ title: t.value.search.label, lang: props.lang })
  await loadSearchIndex()
  // Leer query param inicial
  if (route.query.q) query.value = String(route.query.q)
})

const query = ref('')
const filtroTipo = ref<TipoResultado | ''>('')
const filtroColectivo = ref<Colectivo | ''>('')

// Sincronizar query con URL
watch(query, (val) => {
  router.replace({ query: val ? { q: val } : {} })
})

const tipoIconos: Record<TipoResultado, typeof Search> = {
  articulo:   FileText,
  faq:        HelpCircle,
  legislacion: Scale,
  boletin:    Newspaper,
  publicacion: Image,
}

const resultados = computed(() => {
  if (!searchIndex.value || query.value.trim().length < 2) return []

  const q = query.value.toLowerCase()
  const words = q.split(/\s+/).filter(Boolean)

  return searchIndex.value
    .filter((item: Record<string, unknown>) => {
      // Solo del idioma activo
      if (item.lang !== props.lang) return false
      // Filtros opcionales
      if (filtroTipo.value && item.tipo !== filtroTipo.value) return false
      if (filtroColectivo.value && !(item.colectivos as string[]).includes(filtroColectivo.value)) return false
      // Búsqueda por palabras
      const haystack = `${item.titulo} ${item.contenido}`.toLowerCase()
      return words.every(w => haystack.includes(w))
    })
    .map((item: Record<string, unknown>) => {
      const title = String(item.titulo).toLowerCase()
      const score = words.reduce((acc, w) => acc + (title.includes(w) ? 2 : 1), 0)
      return { ...item, score } as Record<string, unknown>
    })
    .sort((a, b) => (b.score as number) - (a.score as number))
    .slice(0, 30) as Record<string, unknown>[]
})

const colectivos: Colectivo[] = ['alumnado', 'familias', 'profesorado']
const tipos: TipoResultado[] = ['faq', 'legislacion']

function reset() {
  query.value = ''
  filtroTipo.value = ''
  filtroColectivo.value = ''
}

// Resaltar coincidencias en texto
function highlight(text: string): string {
  if (!query.value.trim()) return text
  const words = query.value.trim().split(/\s+/).filter(Boolean)
  let result = text
  for (const word of words) {
    const re = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    result = result.replace(re, '<mark class="bg-amber-100 text-amber-900 rounded px-0.5">$1</mark>')
  }
  return result
}
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <!-- Cabecera -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-xl bg-petrol-100 flex items-center justify-center">
            <Search class="w-5 h-5 text-petrol-600" aria-hidden="true" />
          </div>
          <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900">
            {{ t.search.label }}
          </h1>
        </div>

        <!-- Campo de búsqueda principal -->
        <div class="relative">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" aria-hidden="true" />
          <input
            v-model="query"
            type="search"
            :placeholder="t.search.placeholder"
            class="w-full pl-12 pr-12 py-4 text-base border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-0 focus:border-petrol-400 bg-white shadow-sm transition-colors"
            autofocus
            :aria-label="t.search.label"
          />
          <button
            v-if="query"
            @click="query = ''"
            class="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            :aria-label="t.common.close"
          >
            <X class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6">

      <!-- Filtros -->
      <div v-if="query.trim().length >= 2 || filtroTipo || filtroColectivo" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        <div class="flex flex-wrap gap-2 items-center">
          <Filter class="w-3.5 h-3.5 text-petrol-500 flex-shrink-0" aria-hidden="true" />
          <!-- Tipo -->
          <button
            v-for="tipo in tipos"
            :key="tipo"
            @click="filtroTipo = filtroTipo === tipo ? '' : tipo"
            class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border transition-all"
            :class="filtroTipo === tipo
              ? 'bg-petrol-700 text-white border-petrol-700'
              : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-petrol-300'"
            :aria-pressed="filtroTipo === tipo"
          >
            {{ t.search.types[tipo] }}
          </button>

          <span class="w-px h-4 bg-gray-200 mx-1" aria-hidden="true" />

          <!-- Colectivo -->
          <button
            v-for="col in colectivos"
            :key="col"
            @click="filtroColectivo = filtroColectivo === col ? '' : col"
            class="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border transition-all"
            :class="filtroColectivo === col
              ? 'bg-teal-600 text-white border-teal-600'
              : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-teal-300'"
            :aria-pressed="filtroColectivo === col"
          >
            {{ t.colectivos[col] }}
          </button>

          <button
            v-if="filtroTipo || filtroColectivo"
            @click="filtroTipo = ''; filtroColectivo = ''"
            class="ml-auto text-xs text-gray-400 hover:text-petrol-600 transition-colors inline-flex items-center gap-1"
          >
            <X class="w-3 h-3" aria-hidden="true" /> Limpiar filtros
          </button>
        </div>
      </div>

      <!-- Cargando -->
      <div v-if="searchLoading" class="text-center py-16">
        <div class="w-8 h-8 border-2 border-petrol-200 border-t-petrol-600 rounded-full animate-spin mx-auto mb-3" role="status" aria-label="Cargando…" />
        <p class="text-gray-400 text-sm">{{ t.common.loading }}</p>
      </div>

      <!-- Resultados -->
      <template v-else-if="query.trim().length >= 2">
        <p class="text-xs text-gray-400 font-medium mb-4">
          {{ resultados.length }} {{ t.search.results.toLowerCase() }}
        </p>

        <div v-if="resultados.length" class="space-y-3" role="list">
          <RouterLink
            v-for="item in resultados"
            :key="String(item.id)"
            :to="String(item.url)"
            class="flex items-start gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:border-petrol-200 hover:shadow-md transition-all group"
            role="listitem"
          >
            <!-- Icono de tipo -->
            <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-petrol-50 group-hover:bg-petrol-100 transition-colors mt-0.5">
              <component
                :is="tipoIconos[item.tipo as TipoResultado] ?? FileText"
                class="w-4 h-4 text-petrol-600"
                aria-hidden="true"
              />
            </div>

            <div class="flex-1 min-w-0">
              <!-- Tipo badge -->
              <span class="text-[9px] font-black uppercase tracking-widest text-petrol-400 mb-1 block">
                {{ t.search.types[item.tipo as TipoResultado] }}
              </span>

              <!-- Título con highlight -->
              <p
                class="font-medium text-sm text-gray-800 group-hover:text-petrol-700 transition-colors leading-snug mb-1"
                v-html="highlight(String(item.titulo))"
              />

              <!-- Resumen con highlight -->
              <p
                class="text-xs text-gray-500 leading-relaxed line-clamp-2"
                v-html="highlight(String(item.contenido ?? '').slice(0, 150))"
              />
            </div>
          </RouterLink>
        </div>

        <!-- Sin resultados -->
        <div v-else class="text-center py-16">
          <div class="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search class="w-7 h-7 text-gray-300" aria-hidden="true" />
          </div>
          <p class="text-gray-500 text-sm">
            {{ t.search.noResults }} "<strong>{{ query }}</strong>"
          </p>
          <button @click="reset" class="btn-ghost mt-3 text-xs">Limpiar</button>
        </div>
      </template>

      <!-- Estado inicial -->
      <div v-else class="text-center py-16">
        <div class="w-14 h-14 bg-petrol-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Search class="w-7 h-7 text-petrol-300" aria-hidden="true" />
        </div>
        <p class="text-gray-400 text-sm max-w-sm mx-auto">
          {{ props.lang === 'es'
            ? 'Escribe al menos 2 caracteres para buscar en legislación y preguntas frecuentes.'
            : "Escriu almenys 2 caràcters per cercar en legislació i preguntes freqüents." }}
        </p>
      </div>

    </div>
  </div>
</template>
