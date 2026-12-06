<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, Lightbulb } from '@/utils/icons'
import { temaDe } from '@/utils/faqIcons'
import { useLang } from '@/i18n'
import { useLegislacion } from '@/composables/useContent'
import type { PreguntaFrecuente } from '@/types'

const props = defineProps<{ pregunta: PreguntaFrecuente }>()
const { t } = useLang()
const { getById } = useLegislacion()
const open = ref(false)

const colectivoStyle: Record<string, string> = {
  alumnado:    'bg-teal-50 text-teal-700 border-teal-200',
  familias:    'bg-petrol-50 text-petrol-700 border-petrol-200',
  profesorado: 'bg-amber-50 text-amber-700 border-amber-200',
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:border-petrol-100 transition-all duration-200 group">
    <!-- Trigger -->
    <button
      :id="`faq-btn-${pregunta.id}`"
      class="w-full flex items-start justify-between gap-4 px-5 py-4 text-left"
      @click="open = !open"
      :aria-expanded="open"
      :aria-controls="`faq-panel-${pregunta.id}`"
    >
      <!-- Icono de la temática -->
      <span
        class="w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0"
        :class="[temaDe(pregunta.categorias[0]).bg, temaDe(pregunta.categorias[0]).border]"
        aria-hidden="true"
      >
        <component
          :is="temaDe(pregunta.categorias[0]).icon"
          class="w-4 h-4"
          :class="temaDe(pregunta.categorias[0]).text"
        />
      </span>
      <span class="flex-1 min-w-0 font-medium text-sm text-petrol-900 group-hover:text-petrol-700 leading-snug transition-colors">
        {{ pregunta.pregunta }}
      </span>
      <ChevronDown
        class="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5 transition-transform duration-200"
        :class="open ? 'rotate-180 text-teal-500' : ''"
        aria-hidden="true"
      />
    </button>

    <!-- Panel -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="open"
        :id="`faq-panel-${pregunta.id}`"
        role="region"
        :aria-labelledby="`faq-btn-${pregunta.id}`"
        class="border-t border-gray-100 px-5 pb-5"
      >
        <!-- Respuesta breve -->
        <div class="flex items-start gap-2 mt-4 mb-2">
          <Lightbulb class="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p class="text-sm font-semibold text-petrol-800 leading-snug">
            {{ pregunta.respuestaBreve }}
          </p>
        </div>

        <!-- Explicación -->
        <p class="text-sm text-gray-600 leading-relaxed mb-4 pl-6">
          {{ pregunta.explicacionAmpliada }}
        </p>

        <!-- Fuentes -->
        <div v-if="pregunta.referencias?.length" class="mb-3">
          <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
            {{ t.articles.sources }}
          </p>
          <ul class="space-y-1.5">
            <li v-for="ref in pregunta.referencias" :key="ref.documentoId" class="flex items-start gap-2">
              <span class="w-1 h-1 rounded-full bg-petrol-300 flex-shrink-0 mt-1.5" aria-hidden="true" />
              <div>
                <a
                  :href="getById(ref.documentoId)?.urlOficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs font-medium text-petrol-700 hover:text-teal-700 hover:underline underline-offset-2"
                >
                  {{ getById(ref.documentoId)?.titulo ?? ref.documentoId }}
                </a>
                <span v-if="ref.articulos?.length" class="text-[10px] text-gray-500 ml-1">
                  · {{ ref.articulos.join(', ') }}
                </span>
                <span v-if="ref.nota" class="block text-[10px] text-gray-400 italic">{{ ref.nota }}</span>
              </div>
            </li>
          </ul>
        </div>

        <!-- Pie: colectivos + fecha -->
        <div class="flex items-center justify-between flex-wrap gap-2 pt-3 border-t border-gray-100">
          <div class="flex flex-wrap gap-1">
            <span
              v-for="col in pregunta.colectivos"
              :key="col"
              class="text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border"
              :class="colectivoStyle[col] ?? 'bg-gray-100 text-gray-500 border-gray-200'"
            >{{ t.colectivos[col] }}</span>
            <span v-if="pregunta.esContenidoDemostracion"
                  class="text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-200">
              Demo
            </span>
          </div>
          <span class="text-[10px] text-gray-400">
            {{ t.faq.reviewedOn }}
            <time :datetime="pregunta.fechaRevision">{{ formatDate(pregunta.fechaRevision) }}</time>
          </span>
        </div>
      </div>
    </Transition>
  </div>
</template>
