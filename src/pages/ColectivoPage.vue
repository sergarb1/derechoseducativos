<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowRight, GraduationCap, Users, BookOpen, Scale, List, HelpCircle } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useFaq, useCategorias } from '@/composables/useContent'
import { useSeo } from '@/composables/useSeo'
import FaqCard from '@/components/cards/FaqCard.vue'
import type { Lang, Colectivo } from '@/types'

const props = defineProps<{ lang: Lang; colectivo: Colectivo }>()
const { t } = useLang()
const { filtrar: filtrarFaq }  = useFaq(props.lang)
const { getPorColectivo }      = useCategorias()

// ── Identidad visual por colectivo ───────────────────────────────
const identity = {
  alumnado: {
    icon:      GraduationCap,
    gradient:  'from-teal-600 to-cyan-500',
    heroBg:    'bg-gradient-to-br from-teal-700 to-teal-500',
    bar:       'from-teal-500 to-cyan-400',
    badge:     'bg-teal-50 text-teal-700 border-teal-200',
    catBg:     'bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100',
    ctaBg:     'bg-teal-800',
    ring:      'ring-teal-200',
    iconBg:    'bg-teal-100 text-teal-600',
  },
  familias: {
    icon:      Users,
    gradient:  'from-petrol-700 to-teal-500',
    heroBg:    'bg-gradient-to-br from-petrol-800 to-petrol-600',
    bar:       'from-petrol-600 to-teal-400',
    badge:     'bg-petrol-50 text-petrol-700 border-petrol-200',
    catBg:     'bg-petrol-50 text-petrol-700 border border-petrol-200 hover:bg-petrol-100',
    ctaBg:     'bg-petrol-800',
    ring:      'ring-petrol-200',
    iconBg:    'bg-petrol-100 text-petrol-600',
  },
  profesorado: {
    icon:      BookOpen,
    gradient:  'from-amber-600 to-orange-500',
    heroBg:    'bg-gradient-to-br from-amber-700 to-amber-500',
    bar:       'from-amber-500 to-orange-400',
    badge:     'bg-amber-50 text-amber-700 border-amber-200',
    catBg:     'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100',
    ctaBg:     'bg-amber-800',
    ring:      'ring-amber-200',
    iconBg:    'bg-amber-100 text-amber-600',
  },
}

const id  = computed(() => identity[props.colectivo])
const titulo = computed(() => t.value.colectivos[props.colectivo])

const preguntas  = computed(() => filtrarFaq(props.colectivo, null, ''))
const categorias = computed(() => getPorColectivo(props.colectivo))

const faqRoute = computed(() => props.lang === 'es' ? '/es/preguntas/'   : '/va/preguntes/')
const legRoute = computed(() => props.lang === 'es' ? '/es/legislacion/' : '/va/legislacio/')

onMounted(() => useSeo({
  title: titulo.value,
  description: t.value.home.audienceCards[props.colectivo].desc,
  lang: props.lang,
}))
</script>

<template>
  <div class="gradient-bg min-h-screen">

    <!-- ── HERO DEL COLECTIVO ─────────────────────────────────── -->
    <div :class="id.heroBg" class="relative overflow-hidden">
      <!-- Patrón decorativo de fondo -->
      <div class="absolute inset-0 opacity-10"
           style="background-image: radial-gradient(circle at 20% 50%, white 1.5px, transparent 1.5px),
                  radial-gradient(circle at 80% 20%, white 1.5px, transparent 1.5px),
                  radial-gradient(circle at 60% 80%, white 1px, transparent 1px);
                  background-size: 40px 40px, 55px 55px, 25px 25px;"
           aria-hidden="true" />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <!-- Icono grande -->
          <div class="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center ring-2 ring-white/30 flex-shrink-0">
            <component :is="id.icon" class="w-8 h-8 text-white" aria-hidden="true" />
          </div>

          <div>
            <!-- Etiqueta -->
            <div class="text-[10px] font-black uppercase tracking-widest text-white/60 mb-2">
              Observatorio · {{ props.lang === 'es' ? 'Espacio para' : 'Espai per a' }}
            </div>
            <h1 class="font-outfit font-black text-3xl sm:text-4xl text-white leading-tight">
              {{ titulo }}
            </h1>
            <p class="text-white/70 text-sm mt-2 max-w-xl leading-relaxed">
              {{ t.home.audienceCards[props.colectivo].desc }}
            </p>
          </div>
        </div>

        <!-- Stats rápidos -->
        <div class="mt-8 flex flex-wrap gap-4">
          <div class="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2">
            <HelpCircle class="w-4 h-4 text-white/60" aria-hidden="true" />
            <span class="font-outfit font-black text-lg text-white">{{ preguntas.length }}</span>
            <span class="text-xs text-white/70">{{ props.lang === 'es' ? 'preguntas' : 'preguntes' }}</span>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2">
            <List class="w-4 h-4 text-white/60" aria-hidden="true" />
            <span class="font-outfit font-black text-lg text-white">{{ categorias.length }}</span>
            <span class="text-xs text-white/70">{{ props.lang === 'es' ? 'temas' : 'temes' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">

      <!-- ── CATEGORÍAS TEMÁTICAS ──────────────────────────────── -->
      <section v-if="categorias.length" aria-labelledby="cats-heading">
        <div class="flex items-center gap-4 mb-6">
          <span class="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
          <h2 id="cats-heading" class="font-outfit font-black text-sm uppercase tracking-widest text-slate-500 shrink-0 flex items-center gap-2">
            <span class="bg-white border border-slate-200 p-1 rounded-lg" aria-hidden="true">
              <List class="w-3.5 h-3.5 text-petrol-500" />
            </span>
            {{ props.lang === 'es' ? 'Temas cubiertos' : 'Temes coberts' }}
          </h2>
          <span class="h-px flex-1 bg-gradient-to-l from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="cat in categorias"
            :key="cat.id"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-default"
            :class="id.catBg"
          >
            {{ props.lang === 'es' ? cat.nombreEs : cat.nombreVa }}
          </span>
        </div>
      </section>

      <!-- ── PREGUNTAS FRECUENTES ──────────────────────────────── -->
      <section v-if="preguntas.length" aria-labelledby="faq-heading">
        <div class="flex items-center gap-4 mb-8">
          <span class="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
          <h2 id="faq-heading" class="font-outfit font-black text-sm uppercase tracking-widest text-slate-500 shrink-0 flex items-center gap-2">
            <span class="bg-white border border-slate-200 p-1 rounded-lg" aria-hidden="true">
              <HelpCircle class="w-3.5 h-3.5 text-petrol-500" />
            </span>
            {{ t.nav.faq }}
          </h2>
          <span class="h-px flex-1 bg-gradient-to-l from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
        </div>

        <div class="space-y-2 mb-5">
          <FaqCard
            v-for="p in preguntas.slice(0, 4)"
            :key="p.id"
            :pregunta="p"
          />
        </div>

        <div class="text-center">
          <RouterLink :to="faqRoute" class="btn-ghost text-sm">
            {{ t.home.seeAll }}
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </section>

      <!-- ── CTA LEGISLACIÓN ───────────────────────────────────── -->
      <section aria-label="Acceso a la biblioteca legislativa">
        <div class="relative overflow-hidden rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
             :class="id.ctaBg">
          <div class="absolute inset-0 opacity-10"
               style="background-image: radial-gradient(circle at 10% 90%, white 2px, transparent 2px);
                      background-size: 35px 35px;"
               aria-hidden="true" />
          <div class="relative">
            <div class="flex items-center gap-2 mb-2">
              <Scale class="w-4 h-4 text-white/60" aria-hidden="true" />
              <span class="text-[10px] font-black uppercase tracking-widest text-white/60">
                {{ props.lang === 'es' ? 'Normativa aplicable' : 'Normativa aplicable' }}
              </span>
            </div>
            <h2 class="font-outfit font-black text-lg text-white leading-snug">
              {{ props.lang === 'es' ? 'Consulta la biblioteca legislativa' : 'Consulta la biblioteca legislativa' }}
            </h2>
            <p class="text-white/60 text-sm mt-1">{{ t.legislation.description }}</p>
          </div>
          <RouterLink :to="legRoute" class="btn-primary flex-shrink-0 relative shadow-lg">
            {{ t.nav.legislation }}
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </section>

    </div>
  </div>
</template>
