<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  HelpCircle, ChevronDown, Search, X, Lightbulb, Sparkles, Scale, ExternalLink,
  BookOpen, List, WhatsApp, Telegram, Instagram, Facebook, Share2, Link,
} from '@/utils/icons'
import { useLang } from '@/i18n'
import { useFaq, useCategorias, useLegislacion } from '@/composables/useContent'
import { useSeo } from '@/composables/useSeo'
import { temaDe, ICONO_COLECTIVO } from '@/utils/faqIcons'
import type { Lang, Colectivo, PreguntaFrecuente } from '@/types'

const props = defineProps<{ lang: Lang }>()
const { t } = useLang()
const { filtrar } = useFaq(props.lang)
const { categorias, getPorColectivo } = useCategorias()
const { getById } = useLegislacion()

const route = useRoute()
const router = useRouter()

onMounted(() => {
  useSeo({
    title: t.value.faq.title,
    description: t.value.faq.description,
    lang: props.lang,
  })
  aplicarQuery()
  bajarAPreguntaCompartida()
})

// Un enlace compartido (?faq=…) llega con la pregunta ya desplegada, pero la
// página carga arriba: bajamos hasta ella dejando libre la cabecera fija.
async function bajarAPreguntaCompartida() {
  const faq = route.query.faq
  if (typeof faq !== 'string') return
  await nextTick()
  const boton = document.getElementById(`faq-btn-${faq}`)
  if (!boton) return
  const cabecera = document.querySelector('header')
  const margen = (cabecera?.getBoundingClientRect().height ?? 0) + 16
  window.setTimeout(() => {
    const top = boton.getBoundingClientRect().top + window.scrollY - margen
    window.scrollTo({ top, behavior: 'smooth' })
  }, 150)
}

const filtroColectivo  = ref<Colectivo | null>(null)
const filtroCategoria  = ref<string | null>(null)
const filtroTexto      = ref('')
const abierta          = ref<string | null>(null)

// El menú enlaza a /preguntas/?colectivo=alumnado, ?colectivo=familias, etc.
// La URL manda: así el filtro se puede compartir y sobrevive a la recarga.
function aplicarQuery() {
  const col = route.query.colectivo
  filtroColectivo.value = col === 'alumnado' || col === 'familias' || col === 'profesorado'
    ? col
    : null
  const tema = route.query.tema
  filtroCategoria.value = typeof tema === 'string' ? tema : null
  const faq = route.query.faq
  if (typeof faq === 'string') abierta.value = faq
}

watch(() => route.query, aplicarQuery)

function sincronizarQuery() {
  const query: Record<string, string> = {}
  if (filtroColectivo.value) query.colectivo = filtroColectivo.value
  if (filtroCategoria.value) query.tema = filtroCategoria.value
  if (abierta.value) query.faq = abierta.value
  router.replace({ query })
}

function setColectivo(col: Colectivo) {
  filtroColectivo.value = filtroColectivo.value === col ? null : col
  filtroCategoria.value = null
  sincronizarQuery()
}

function setCategoria(id: string) {
  filtroCategoria.value = filtroCategoria.value === id ? null : id
  sincronizarQuery()
}

const colectivos: Colectivo[] = ['alumnado', 'familias', 'profesorado']

const categoriasVisibles = computed(() =>
  filtroColectivo.value ? getPorColectivo(filtroColectivo.value) : categorias.value
)

const resultados = computed(() =>
  filtrar(filtroColectivo.value, filtroCategoria.value, filtroTexto.value)
)

function nombreCategoria(id?: string) {
  if (!id) return ''
  const cat = categorias.value.find(c => c.id === id)
  return cat ? (props.lang === 'es' ? cat.nombreEs : cat.nombreVa) : id
}

function toggle(id: string) {
  abierta.value = abierta.value === id ? null : id
  sincronizarQuery()
}

// ── Compartir una pregunta ────────────────────────────────────────────────
const compartido = ref(false)

function urlPregunta(id: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}#/es/preguntas/?faq=${id}`
}

function textoPregunta(pregunta: string) {
  return `${pregunta} — Derechos educativos - Comunidad Valenciana`
}

function enlacesCompartir(item: PreguntaFrecuente) {
  const url = encodeURIComponent(urlPregunta(item.id))
  const texto = encodeURIComponent(textoPregunta(item.pregunta))
  return {
    whatsapp: `https://wa.me/?text=${texto}%20${url}`,
    telegram: `https://t.me/share/url?url=${url}&text=${texto}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  }
}

// Instagram no admite compartir una URL por enlace: se usa el menú nativo del
// móvil (Web Share), donde aparece Instagram; si no existe, se copia el enlace.
async function compartirNativo(item: PreguntaFrecuente) {
  const url = urlPregunta(item.id)
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: item.pregunta, text: textoPregunta(item.pregunta), url })
      return
    } catch {
      return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    compartido.value = true
    window.setTimeout(() => { compartido.value = false }, 2500)
  } catch {
    // Sin permiso de portapapeles: no se muestra confirmación.
  }
}

function resetFiltros() {
  filtroColectivo.value = null
  filtroCategoria.value = null
  filtroTexto.value = ''
  abierta.value = null
  sincronizarQuery()
}

const hasFilters = computed(() =>
  Boolean(filtroColectivo.value || filtroCategoria.value || filtroTexto.value)
)
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <!-- Cabecera -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
            <HelpCircle class="w-5 h-5 text-teal-600" aria-hidden="true" />
          </div>
          <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900">
            {{ t.faq.title }}
          </h1>
        </div>
        <p class="text-gray-500 text-sm">{{ t.faq.description }}</p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      <!-- Filtros -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
        <div class="flex flex-col sm:flex-row gap-3">
          <!-- Búsqueda libre -->
          <div class="relative flex-1">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" aria-hidden="true" />
            <input
              v-model="filtroTexto"
              type="search"
              :placeholder="props.lang === 'es' ? 'Escribe tu duda: móvil, notas, acoso…' : 'Escriu el teu dubte: mòbil, notes, assetjament…'"
              class="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-300 bg-gray-50"
            />
          </div>

          <!-- Colectivo -->
          <div class="flex gap-1.5 flex-wrap items-center">
            <button
              v-for="col in colectivos"
              :key="col"
              @click="setColectivo(col)"
              class="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest transition-all border"
              :class="filtroColectivo === col
                ? 'bg-petrol-700 text-white border-petrol-700 shadow-md'
                : 'bg-white text-gray-600 border-gray-200 hover:border-petrol-300 hover:text-petrol-600'"
              :aria-pressed="filtroColectivo === col"
            >
              <component :is="ICONO_COLECTIVO[col]" class="w-3.5 h-3.5" aria-hidden="true" />
              {{ t.colectivos[col] }}
            </button>

            <button
              v-if="hasFilters"
              @click="resetFiltros"
              class="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-petrol-600 transition-colors"
              aria-label="Limpiar filtros"
            >
              <X class="w-3 h-3" aria-hidden="true" /> Limpiar
            </button>
          </div>
        </div>

        <!-- Temáticas -->
        <div class="pt-4 mt-4 border-t border-gray-100">
          <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
            <List class="w-3.5 h-3.5 text-teal-500" aria-hidden="true" />
            {{ props.lang === 'es' ? 'Explora por tema' : 'Explora per tema' }}
          </p>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="cat in categoriasVisibles"
              :key="cat.id"
              @click="setCategoria(cat.id)"
              class="inline-flex items-center gap-1.5 text-[11px] font-bold pl-2 pr-2.5 py-1 rounded-full border transition-all"
              :class="filtroCategoria === cat.id
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-teal-300 hover:text-teal-700'"
              :aria-pressed="filtroCategoria === cat.id"
            >
              <component
                :is="temaDe(cat.id).icon"
                class="w-3.5 h-3.5"
                :class="filtroCategoria === cat.id ? 'text-white' : temaDe(cat.id).text"
                aria-hidden="true"
              />
              {{ props.lang === 'es' ? cat.nombreEs : cat.nombreVa }}
            </button>
          </div>
        </div>
      </div>

      <!-- Contador -->
      <div class="flex items-center gap-2 mb-5">
        <Sparkles class="w-3.5 h-3.5 text-teal-500" aria-hidden="true" />
        <p class="text-xs text-gray-500 font-medium">
          {{ resultados.length }}
          {{ resultados.length === 1
            ? (props.lang === 'es' ? 'pregunta' : 'pregunta')
            : (props.lang === 'es' ? 'preguntas' : 'preguntes') }}
        </p>
      </div>

      <!-- Acordeón -->
      <div v-if="resultados.length" class="space-y-3" role="list">
        <div
          v-for="item in resultados"
          :key="item.id"
          class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:border-teal-100 transition-all"
          role="listitem"
        >
          <button
            :id="`faq-btn-${item.id}`"
            class="w-full flex items-start gap-3 px-5 py-4 text-left group"
            @click="toggle(item.id)"
            :aria-expanded="abierta === item.id"
            :aria-controls="`faq-panel-${item.id}`"
          >
            <!-- Icono de la temática -->
            <span
              class="w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0"
              :class="[temaDe(item.categorias[0]).bg, temaDe(item.categorias[0]).border]"
              aria-hidden="true"
            >
              <component
                :is="temaDe(item.categorias[0]).icon"
                class="w-4 h-4"
                :class="temaDe(item.categorias[0]).text"
              />
            </span>

            <span class="flex-1 min-w-0">
              <span class="block font-medium text-sm text-petrol-900 group-hover:text-petrol-700 leading-snug transition-colors">
                {{ item.pregunta }}
              </span>
              <span class="mt-1 flex items-center gap-1.5">
                <span class="text-[9px] font-black uppercase tracking-widest text-gray-400">
                  {{ item.categorias.slice(0, 2).map(nombreCategoria).join(' · ') }}
                </span>
                <span v-if="item.esContenidoDemostracion"
                      class="text-[9px] font-black uppercase tracking-widest text-amber-500">
                  · {{ t.common.demoLabel }}
                </span>
              </span>
            </span>

            <ChevronDown
              class="w-4 h-4 text-gray-400 flex-shrink-0 mt-2.5 transition-transform duration-200"
              :class="abierta === item.id ? 'rotate-180 text-teal-500' : ''"
              aria-hidden="true"
            />
          </button>

          <Transition
            enter-active-class="transition-all duration-200 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-screen"
            leave-active-class="transition-all duration-150 ease-in"
            leave-from-class="opacity-100 max-h-screen"
            leave-to-class="opacity-0 max-h-0"
          >
            <div
              v-if="abierta === item.id"
              :id="`faq-panel-${item.id}`"
              role="region"
              :aria-labelledby="`faq-btn-${item.id}`"
              class="px-5 pb-5 border-t border-gray-100"
            >
              <!-- Respuesta breve -->
              <div class="flex items-start gap-2 mt-4 mb-3">
                <Lightbulb class="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p class="text-sm font-semibold text-petrol-800 leading-snug">
                  {{ item.respuestaBreve }}
                </p>
              </div>

              <!-- Explicación ampliada -->
              <div class="mb-4 pl-6">
                <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1.5 flex items-center gap-1.5">
                  <BookOpen class="w-3 h-3 text-petrol-400" aria-hidden="true" />
                  {{ props.lang === 'es' ? 'Explicación' : 'Explicació' }}
                </p>
                <p class="text-sm text-gray-600 leading-relaxed">
                  {{ item.explicacionAmpliada }}
                </p>
              </div>

              <!-- Base normativa -->
              <div v-if="item.referencias?.length" class="mb-4 pl-6">
                <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
                  <Scale class="w-3 h-3 text-petrol-400" aria-hidden="true" />
                  {{ props.lang === 'es' ? 'Base normativa' : 'Base normativa' }}
                </p>
                <ul class="space-y-2">
                  <li
                    v-for="ref in item.referencias"
                    :key="ref.documentoId"
                    class="rounded-lg bg-petrol-50/60 border border-petrol-100 px-3 py-2"
                  >
                    <div class="flex items-start gap-2">
                      <div class="min-w-0 flex-1">
                        <a
                          :href="getById(ref.documentoId)?.urlOficial"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="text-xs font-semibold text-petrol-800 hover:text-teal-700 underline decoration-petrol-200 underline-offset-2 leading-snug"
                        >
                          {{ getById(ref.documentoId)?.titulo ?? ref.documentoId }}
                          <ExternalLink class="inline w-3 h-3 -mt-0.5 ml-0.5" aria-hidden="true" />
                        </a>
                        <span
                          v-if="ref.articulos?.length"
                          class="inline-block text-[10px] font-black text-teal-700 bg-teal-50 border border-teal-100 rounded px-1.5 py-0.5 ml-1 align-middle"
                        >
                          {{ ref.articulos.join(', ') }}
                        </span>
                        <span v-if="ref.nota" class="block text-[11px] text-gray-500 leading-snug mt-1">
                          {{ ref.nota }}
                        </span>
                      </div>
                      <RouterLink
                        :to="`/es/legislacion/${ref.documentoId}/`"
                        class="text-[10px] font-bold text-petrol-500 hover:text-petrol-700 whitespace-nowrap flex-shrink-0"
                        :aria-label="`Ver ficha de ${getById(ref.documentoId)?.titulo ?? ref.documentoId}`"
                      >
                        Ficha
                      </RouterLink>
                    </div>
                  </li>
                </ul>
              </div>

              <!-- Colectivos -->
              <div class="flex flex-wrap gap-1.5 mb-3 pl-6">
                <span
                  v-for="col in item.colectivos"
                  :key="col"
                  class="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest bg-petrol-50 text-petrol-600 border border-petrol-100"
                >
                  <component :is="ICONO_COLECTIVO[col]" class="w-3 h-3" aria-hidden="true" />
                  {{ t.colectivos[col] }}
                </span>
              </div>

              <!-- Compartir -->
              <div class="mt-4 pt-4 border-t border-gray-100 pl-6">
                <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
                  <Share2 class="w-3 h-3 text-petrol-400" aria-hidden="true" />
                  Compartir esta pregunta
                </p>
                <div class="flex flex-wrap items-center gap-2">
                  <a
                    :href="enlacesCompartir(item).whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-sm hover:brightness-110 transition"
                    :aria-label="`Compartir en WhatsApp: ${item.pregunta}`"
                  >
                    <WhatsApp class="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    :href="enlacesCompartir(item).telegram"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-10 h-10 rounded-xl bg-[#2AABEE] text-white flex items-center justify-center shadow-sm hover:brightness-110 transition"
                    :aria-label="`Compartir en Telegram: ${item.pregunta}`"
                  >
                    <Telegram class="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    :href="enlacesCompartir(item).facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-sm hover:brightness-110 transition"
                    :aria-label="`Compartir en Facebook: ${item.pregunta}`"
                  >
                    <Facebook class="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    @click="compartirNativo(item)"
                    class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center shadow-sm hover:brightness-110 transition"
                    :aria-label="`Compartir en Instagram: ${item.pregunta}`"
                    title="Instagram (abre el menú del móvil)"
                  >
                    <Instagram class="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    @click="compartirNativo(item)"
                    class="inline-flex items-center gap-1.5 text-[11px] font-bold text-petrol-600 hover:text-teal-700 px-2 py-2 rounded-lg hover:bg-petrol-50 transition"
                    :aria-label="`Copiar el enlace de la pregunta: ${item.pregunta}`"
                  >
                    <Link class="w-3.5 h-3.5" aria-hidden="true" />
                    {{ compartido ? '¡Enlace copiado!' : 'Enlace' }}
                  </button>
                </div>
              </div>

              <!-- Fecha revisión -->
              <p class="text-[10px] text-gray-400 pl-6 mt-4">
                {{ t.faq.reviewedOn }}
                <time :datetime="item.fechaRevision">{{ new Date(item.fechaRevision).toLocaleDateString(props.lang === 'es' ? 'es-ES' : 'ca-ES', { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
              </p>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Sin resultados -->
      <div v-else class="text-center py-16">
        <div class="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <HelpCircle class="w-7 h-7 text-gray-300" aria-hidden="true" />
        </div>
        <p class="text-gray-500 text-sm">{{ t.faq.noResults }}</p>
        <button @click="resetFiltros" class="btn-ghost mt-3 text-xs">Limpiar filtros</button>
      </div>
    </div>
  </div>
</template>
