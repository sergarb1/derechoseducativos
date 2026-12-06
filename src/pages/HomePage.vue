<script setup lang="ts">
import { computed } from 'vue'
import {
  ArrowRight, Users, GraduationCap, BookOpen, Search,
  Scale, HelpCircle, Shield, ChevronRight, FileText, CheckCircle
} from '@/utils/icons'
import { useLang } from '@/i18n'
import LegislacionCard from '@/components/cards/LegislacionCard.vue'
import type { DocumentoLegislativo } from '@/types'

const props = defineProps<{ lang: 'es' | 'va' }>()
const { t } = useLang()

const routes = computed(() => {
  const l = props.lang
  return {
    students:    l === 'es' ? '/es/preguntas/?colectivo=alumnado'    : '/va/preguntes/?colectivo=alumnat',
    families:    l === 'es' ? '/es/preguntas/?colectivo=familias'    : '/va/preguntes/?colectivo=families',
    teachers:    l === 'es' ? '/es/preguntas/?colectivo=profesorado' : '/va/preguntes/?colectivo=professorat',
    legislation: l === 'es' ? '/es/legislacion/'     : '/va/legislacio/',
    faq:         l === 'es' ? '/es/preguntas/'       : '/va/preguntes/',
    newsletter:  l === 'es' ? '/es/resumen-mensual/' : '/va/resum-mensual/',
    search:      l === 'es' ? '/es/buscar/'          : '/va/cercar/',
    about:       l === 'es' ? '/es/sobre-el-observatorio/' : '/va/sobre-lobservatori/',
  }
})

const demoLegislacion: DocumentoLegislativo[] = [
  {
    id: 'LOE-2006',
    titulo: 'Ley Orgánica 2/2006, de 3 de mayo, de Educación',
    numero: 'LOE 2/2006',
    fecha: '2006-05-03',
    organismo: 'BOE',
    tipo: 'ley-organica',
    ambito: 'estatal',
    tematicas: ['marco-general', 'derechos-educativos'],
    colectivos: ['alumnado', 'familias', 'profesorado'],
    fechaPublicacion: '2006-05-04',
    estado: 'modificada',
    urlOficial: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-7899',
    fechaUltimaComprobacion: '2025-01-01',
    observacionesEditoriales: 'Texto consolidado con modificaciones de la LOMLOE (2020).',
  },
  {
    id: 'LOMLOE-2020',
    titulo: 'Ley Orgánica 3/2020, de 29 de diciembre, por la que se modifica la LOE',
    numero: 'LOMLOE 3/2020',
    fecha: '2020-12-29',
    organismo: 'BOE',
    tipo: 'ley-organica',
    ambito: 'estatal',
    tematicas: ['marco-general', 'evaluacion', 'inclusion'],
    colectivos: ['alumnado', 'familias', 'profesorado'],
    fechaPublicacion: '2020-12-30',
    estado: 'vigente-verificada',
    urlOficial: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-17264',
    fechaUltimaComprobacion: '2025-01-01',
  },
]

const audienceCards = computed(() => [
  {
    key: 'alumnado' as const,
    icon: GraduationCap,
    gradient: 'from-teal-600 to-teal-500',
    bgHover: 'hover:border-teal-200',
    iconBg: 'bg-teal-50 text-teal-600',
    textColor: 'text-teal-700',
    route: routes.value.students,
    items: props.lang === 'es'
      ? ['Derechos y deberes', 'Calificaciones', 'Convivencia', 'Acoso escolar', 'Protección de datos']
      : ['Drets i deures', 'Qualificacions', 'Convivència', 'Assetjament escolar', 'Protecció de dades'],
  },
  {
    key: 'familias' as const,
    icon: Users,
    gradient: 'from-petrol-700 to-petrol-500',
    bgHover: 'hover:border-petrol-200',
    iconBg: 'bg-petrol-50 text-petrol-600',
    textColor: 'text-petrol-700',
    route: routes.value.families,
    items: props.lang === 'es'
      ? ['Acceso a información', 'Reclamaciones', 'Accidentes escolares', 'Escolarización', 'Participación']
      : ["Accés a informació", 'Reclamacions', 'Accidents escolars', 'Escolarització', 'Participació'],
  },
  {
    key: 'profesorado' as const,
    icon: BookOpen,
    gradient: 'from-amber-600 to-amber-500',
    bgHover: 'hover:border-amber-200',
    iconBg: 'bg-amber-50 text-amber-600',
    textColor: 'text-amber-700',
    route: routes.value.teachers,
    items: props.lang === 'es'
      ? ['Derechos profesionales', 'Protección jurídica', 'Convivencia', 'Protocolos', 'Procedimientos']
      : ['Drets professionals', 'Protecció jurídica', 'Convivència', 'Protocols', 'Procediments'],
  },
])

const stats = computed(() => [
  { icon: FileText,  value: '27', label: 'Documentos catalogados' },
  { icon: HelpCircle,value: '87', label: 'Preguntas frecuentes' },
  { icon: Shield,    value: '100%', label: 'Fuentes verificadas' },
])

const principles = computed(() => props.lang === 'es'
  ? ['Independencia editorial', 'Rigor documental', 'Fuentes verificables', 'Lenguaje comprensible', 'Neutralidad política', 'Sin asesoramiento jurídico']
  : ['Independència editorial', 'Rigor documental', 'Fonts verificables', 'Llenguatge comprensible', 'Neutralitat política', 'Sense assessorament jurídic']
)
</script>

<template>
  <div class="gradient-bg">

    <!-- ── HERO ──────────────────────────────────────────────────── -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-14 md:pb-20" aria-labelledby="hero-heading">
      <div class="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

        <!-- Texto -->
        <div class="flex-1 space-y-6 text-center lg:text-left">
          <!-- Etiqueta -->
          <div class="inline-flex items-center gap-2 bg-petrol-50 border border-petrol-200 text-petrol-700 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
            <Scale class="w-3 h-3" aria-hidden="true" />
            {{ t.site.region }} · Observatorio independiente
          </div>

          <!-- Título -->
          <h1
            id="hero-heading"
            class="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.05] tracking-tight"
          >
            {{ props.lang === 'es' ? 'Conoce tus' : 'Coneix els teus' }}<br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-petrol-700 via-teal-500 to-petrol-600">
              {{ props.lang === 'es' ? 'derechos educativos' : 'drets educatius' }}
            </span>
          </h1>

          <p class="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            {{ t.site.description }}
          </p>

          <!-- Badges de principios -->
          <div class="flex flex-wrap gap-2 justify-center lg:justify-start">
            <span
              v-for="p in principles.slice(0, 4)"
              :key="p"
              class="inline-flex items-center gap-1.5 bg-white text-petrol-700 px-3 py-1 rounded-full text-xs font-bold border border-petrol-100 shadow-sm"
            >
              <CheckCircle class="w-3 h-3 text-teal-500 flex-shrink-0" aria-hidden="true" />
              {{ p }}
            </span>
          </div>

          <!-- CTAs principales: dudas por colectivo -->
          <div class="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
            <RouterLink :to="routes.students" class="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md shadow-teal-200/50 transition-all w-full sm:w-auto">
              <GraduationCap class="w-5 h-5" aria-hidden="true" />
              {{ props.lang === 'es' ? 'Dudas de alumnado' : 'Dubtes de l\'alumnat' }}
            </RouterLink>
            <RouterLink :to="routes.families" class="inline-flex items-center justify-center gap-2 bg-petrol-700 hover:bg-petrol-800 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md shadow-petrol-200/50 transition-all w-full sm:w-auto">
              <Users class="w-5 h-5" aria-hidden="true" />
              {{ props.lang === 'es' ? 'Dudas de familias' : 'Dubtes de les famílies' }}
            </RouterLink>
            <RouterLink :to="routes.teachers" class="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md shadow-amber-200/50 transition-all w-full sm:w-auto">
              <BookOpen class="w-5 h-5" aria-hidden="true" />
              {{ props.lang === 'es' ? 'Dudas de profesorado' : 'Dubtes del professorat' }}
            </RouterLink>
          </div>
          <!-- CTAs secundarios -->
          <div class="flex flex-wrap gap-3 justify-center lg:justify-start pt-1">
            <RouterLink :to="routes.legislation" class="btn-primary shadow-md shadow-petrol-200/50 w-full sm:w-auto justify-center">
              <Scale class="w-4 h-4" aria-hidden="true" />
              {{ t.nav.legislation }}
            </RouterLink>
            <RouterLink
              :to="routes.search"
              class="inline-flex items-center gap-2 bg-white text-petrol-700 border border-petrol-200 px-4 py-2 rounded-lg font-medium text-sm hover:bg-petrol-50 hover:border-petrol-300 transition-all shadow-sm w-full sm:w-auto justify-center"
            >
              <Search class="w-4 h-4" aria-hidden="true" />
              {{ t.nav.search }}
            </RouterLink>
          </div>
        </div>

        <!-- Visual derecha: stats + buscador -->
        <div class="flex-1 w-full max-w-sm lg:max-w-md">
          <!-- Buscador hero -->
          <RouterLink
            :to="routes.search"
            class="group flex items-center gap-3 w-full bg-white border border-gray-200 hover:border-petrol-300 rounded-2xl px-5 py-4 shadow-lg shadow-petrol-100/40 hover:shadow-petrol-200/40 transition-all duration-300 mb-6"
          >
            <div class="w-9 h-9 rounded-xl bg-petrol-50 flex items-center justify-center flex-shrink-0 group-hover:bg-petrol-100 transition-colors">
              <Search class="w-4 h-4 text-petrol-600" aria-hidden="true" />
            </div>
            <div class="flex-1 text-left">
              <div class="text-xs font-black text-petrol-600 uppercase tracking-widest mb-0.5">{{ t.nav.search }}</div>
              <div class="text-sm text-gray-400">{{ t.search.placeholder }}</div>
            </div>
            <ChevronRight class="w-4 h-4 text-gray-300 group-hover:text-petrol-500 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
          </RouterLink>

          <!-- Stats grid -->
          <div class="grid grid-cols-2 gap-3">
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-petrol-100 transition-all text-center"
            >
              <div class="inline-flex p-2 bg-petrol-50 text-petrol-600 rounded-xl mb-2">
                <component :is="stat.icon" class="w-5 h-5" aria-hidden="true" />
              </div>
              <div class="font-outfit font-black text-2xl text-petrol-800">{{ stat.value }}</div>
              <div class="text-xs text-gray-500 leading-tight mt-0.5">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── SEPARADOR CON LÍNEAS ──────────────────────────────────── -->
    <div class="bg-white/80 backdrop-blur-sm border-t border-slate-100 py-10 md:py-12" aria-hidden="false">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="flex items-center gap-6 mb-10">
          <div class="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
          <h2 class="font-outfit text-lg md:text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3 shrink-0">
            <div class="bg-petrol-100 p-1.5 rounded-xl">
              <Users class="w-4 h-4 text-petrol-600" aria-hidden="true" />
            </div>
            {{ t.home.sections.audiences }}
          </h2>
          <div class="h-px flex-1 bg-gradient-to-l from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
        </div>

        <!-- Tarjetas de colectivos -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <RouterLink
            v-for="card in audienceCards"
            :key="card.key"
            :to="card.route"
            class="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
            :class="card.bgHover"
          >
            <!-- Cabecera con gradiente -->
            <div class="h-1.5 w-full bg-gradient-to-r" :class="card.gradient" aria-hidden="true" />
            <div class="p-6">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110" :class="card.iconBg">
                  <component :is="card.icon" class="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 class="font-outfit font-black text-base text-slate-900">{{ t.colectivos[card.key] }}</h3>
                  <p class="text-xs text-gray-500">{{ t.home.audienceCards[card.key].desc }}</p>
                </div>
              </div>
              <!-- Categorías -->
              <ul class="space-y-1 mb-4">
                <li
                  v-for="item in card.items"
                  :key="item"
                  class="flex items-center gap-2 text-xs text-gray-600"
                >
                  <span class="w-1 h-1 rounded-full flex-shrink-0" :class="card.iconBg.replace('bg-', 'bg-').split(' ')[0]" aria-hidden="true" />
                  {{ item }}
                </li>
              </ul>
              <span class="inline-flex items-center justify-center gap-1.5 w-full mt-1 text-xs font-bold px-3 py-2 rounded-lg bg-gray-50 group-hover:bg-petrol-50 transition-all" :class="card.textColor">
                {{ t.home.seeAll }}
                <ArrowRight class="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- ── BIBLIOTECA LEGISLATIVA ────────────────────────────────── -->
    <section class="bg-white/80 backdrop-blur-sm border-t border-slate-100 py-12 md:py-16" aria-labelledby="legislation-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="flex items-center gap-6 mb-10">
          <div class="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
          <h2 id="legislation-heading" class="font-outfit text-lg md:text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3 shrink-0">
            <div class="bg-petrol-100 p-1.5 rounded-xl">
              <Scale class="w-4 h-4 text-petrol-600" aria-hidden="true" />
            </div>
            {{ t.home.sections.legislationUpdates }}
          </h2>
          <div class="h-px flex-1 bg-gradient-to-l from-transparent via-slate-200 to-slate-200" aria-hidden="true" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <LegislacionCard
            v-for="doc in demoLegislacion"
            :key="doc.id"
            :documento="doc"
          />
        </div>

        <div class="text-center">
          <RouterLink :to="routes.legislation" class="btn-primary">
            {{ t.legislation.title }}
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ── MISIÓN / CTA FINAL ────────────────────────────────────── -->
    <section class="py-16 md:py-20" aria-labelledby="mission-heading">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div class="inline-flex items-center gap-2 bg-petrol-50 border border-petrol-200 text-petrol-700 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
          <Shield class="w-3 h-3" aria-hidden="true" />
          {{ props.lang === 'es' ? 'Nuestra misión' : 'La nostra missió' }}
        </div>
        <h2
          id="mission-heading"
          class="font-outfit text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-6"
        >
          {{ t.site.tagline }}
        </h2>
        <p class="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          {{ props.lang === 'es'
            ? 'Ninguna publicación sin fuente. Ninguna fuente sin comprobar. Ninguna interpretación presentada como ley.'
            : 'Cap publicació sense font. Cap font sense comprovar. Cap interpretació presentada com a llei.' }}
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <RouterLink :to="routes.faq" class="btn-primary shadow-md shadow-petrol-200/50">
            <HelpCircle class="w-4 h-4" aria-hidden="true" />
            {{ t.nav.faq }}
          </RouterLink>
          <RouterLink :to="routes.about" class="btn-secondary">
            <BookOpen class="w-4 h-4" aria-hidden="true" />
            {{ t.nav.about }}
            <ChevronRight class="w-4 h-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </section>

  </div>
</template>
