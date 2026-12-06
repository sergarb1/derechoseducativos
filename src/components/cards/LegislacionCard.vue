<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink, Calendar, Building2, AlertTriangle, CheckCircle, Clock, XCircle } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useRoute } from 'vue-router'
import type { DocumentoLegislativo } from '@/types'

const props = defineProps<{
  documento: DocumentoLegislativo
  variant?: 'default' | 'compact'
}>()

const { t } = useLang()
const route = useRoute()

// Estado → color + icono
const estadoConfig = computed(() => {
  switch (props.documento.estado) {
    case 'vigente-verificada':
      return { pill: 'bg-green-50 text-green-700 border-green-200', bar: 'bg-green-500', icon: CheckCircle, iconColor: 'text-green-500' }
    case 'modificada':
      return { pill: 'bg-amber-50 text-amber-700 border-amber-200', bar: 'bg-amber-400', icon: AlertTriangle, iconColor: 'text-amber-500' }
    case 'derogada':
      return { pill: 'bg-red-50 text-red-700 border-red-200', bar: 'bg-red-400', icon: XCircle, iconColor: 'text-red-400' }
    default:
      return { pill: 'bg-gray-100 text-gray-600 border-gray-200', bar: 'bg-gray-300', icon: Clock, iconColor: 'text-gray-400' }
  }
})

const estadoLabel = computed(() => t.value.legislation.estados[props.documento.estado] ?? props.documento.estado)
const tipoLabel   = computed(() => t.value.legislation.tipos[props.documento.tipo] ?? props.documento.tipo)

const formattedDate = computed(() =>
  new Date(props.documento.fechaPublicacion).toLocaleDateString('es-ES', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
)

const currentLang = computed(() => (route.meta.lang as string) ?? 'es')
const legSegment  = computed(() => currentLang.value === 'va' ? 'legislacio' : 'legislacion')
const fichaRoute  = computed(() => `/${currentLang.value}/${legSegment.value}/${props.documento.id}/`)
</script>

<template>
  <!-- COMPACT -->
  <article
    v-if="variant === 'compact'"
    class="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-3 hover:border-petrol-100 hover:shadow-sm transition-all group"
    :aria-label="props.documento.titulo"
  >
    <!-- Dot de estado -->
    <span class="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" :class="estadoConfig.bar" aria-hidden="true" />
    <div class="flex-1 min-w-0">
      <span class="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-0.5">
        {{ tipoLabel }} · {{ props.documento.organismo }}
      </span>
      <RouterLink :to="fichaRoute"
        class="text-xs font-semibold text-petrol-900 hover:text-petrol-600 transition-colors leading-snug line-clamp-2 block"
        :aria-label="`Ver ficha: ${props.documento.titulo}`">
        {{ props.documento.titulo }}
      </RouterLink>
    </div>
  </article>

  <!-- DEFAULT -->
  <article
    v-else
    class="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-petrol-100
           transition-all duration-300 overflow-hidden flex flex-col group"
    :aria-label="props.documento.titulo"
  >
    <!-- Tira lateral de estado (izquierda) + cabecera -->
    <div class="flex gap-0">
      <!-- Barra lateral de color de estado -->
      <div class="w-1 flex-shrink-0 rounded-tl-2xl" :class="estadoConfig.bar" aria-hidden="true" />

      <div class="flex-1 p-5 flex flex-col gap-3">
        <!-- Fila superior: estado + tipo + organismo -->
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 min-w-0 flex-1">
            <span class="text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border flex items-center gap-1 flex-shrink-0 whitespace-nowrap"
                  :class="estadoConfig.pill">
              <component :is="estadoConfig.icon" class="w-2.5 h-2.5 flex-shrink-0" :class="estadoConfig.iconColor" aria-hidden="true" />
              {{ estadoLabel }}
            </span>
            <span class="text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest bg-petrol-50 text-petrol-600 border border-petrol-100 flex-shrink-0 whitespace-nowrap">
              {{ tipoLabel }}
            </span>
          </div>
          <span class="inline-flex items-center gap-1 text-[10px] text-gray-400 flex-shrink-0">
            <Building2 class="w-3 h-3" aria-hidden="true" />{{ props.documento.organismo }}
          </span>
        </div>

        <!-- Título: truncado a 3 líneas -->
        <h3 class="font-medium text-petrol-900 text-sm leading-snug line-clamp-3 group-hover:text-petrol-700 transition-colors">
          {{ props.documento.titulo }}
        </h3>

        <!-- Número + fecha en fila -->
        <div class="flex items-center gap-3 text-[10px] text-gray-500">
          <span v-if="props.documento.numero" class="font-mono font-bold text-petrol-500">{{ props.documento.numero }}</span>
          <span class="inline-flex items-center gap-1">
            <Calendar class="w-3 h-3" aria-hidden="true" />
            <time :datetime="props.documento.fechaPublicacion">{{ formattedDate }}</time>
          </span>
        </div>

        <!-- Nota editorial: solo si es corta o se muestra truncada -->
        <p v-if="props.documento.observacionesEditoriales"
           class="text-[10px] text-gray-500 leading-relaxed italic border-l-2 border-petrol-100 pl-2 line-clamp-2">
          {{ props.documento.observacionesEditoriales }}
        </p>

        <!-- Pie -->
        <div class="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto">
          <RouterLink :to="fichaRoute"
            class="inline-flex items-center gap-1 text-xs font-bold text-petrol-600 hover:text-petrol-800 transition-colors"
            :aria-label="`Ver ficha completa: ${props.documento.titulo}`">
            {{ t.legislation.card.officialUrl === 'Documento oficial' ? 'Ver ficha' : 'Ver ficha' }}
          </RouterLink>
          <a :href="props.documento.urlOficial" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-1 text-[10px] text-gray-400 hover:text-petrol-600 transition-colors"
             :aria-label="`Documento oficial de ${props.documento.titulo} (abre en nueva pestaña)`">
            {{ t.legislation.card.officialUrl }}
            <ExternalLink class="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </article>
</template>
