<script setup lang="ts">
import { onMounted } from 'vue'
import { Shield, BookOpen, Scale, Users, CheckCircle, Landmark, Lock, Mail, Info } from '@/utils/icons'
import { useLang } from '@/i18n'
import { useSeo } from '@/composables/useSeo'
import type { Lang } from '@/types'

const props = defineProps<{ lang: Lang }>()
const { t } = useLang()

onMounted(() => useSeo({ title: t.value.nav.about, lang: props.lang }))

const principios = props.lang === 'es'
  ? [
      { icon: CheckCircle, text: 'Independencia editorial: sin dependencia de ninguna administración pública ni partido político.' },
      { icon: CheckCircle, text: 'Rigor documental: cada afirmación enlaza a su fuente oficial.' },
      { icon: CheckCircle, text: 'Transparencia: separamos hechos jurídicos, interpretación y recomendaciones.' },
      { icon: CheckCircle, text: 'Ninguna publicación sin fuente verificada.' },
      { icon: CheckCircle, text: 'Ninguna interpretación presentada como ley.' },
      { icon: CheckCircle, text: 'No ofrecemos asesoramiento jurídico individualizado.' },
    ]
  : [
      { icon: CheckCircle, text: 'Independència editorial: sense dependència de cap administració pública ni partit polític.' },
      { icon: CheckCircle, text: 'Rigor documental: cada afirmació enllaça a la seua font oficial.' },
      { icon: CheckCircle, text: 'Transparència: separem fets jurídics, interpretació i recomanacions.' },
      { icon: CheckCircle, text: 'Cap publicació sense font verificada.' },
      { icon: CheckCircle, text: 'Cap interpretació presentada com a llei.' },
      { icon: CheckCircle, text: 'No oferim assessorament jurídic individualitzat.' },
    ]

const fuentes = [
  { label: 'DOGV', url: 'https://dogv.gva.es/' },
  { label: 'BOE', url: 'https://www.boe.es/' },
  { label: 'Generalitat Valenciana', url: 'https://www.gva.es/' },
  { label: 'Síndic de Greuges', url: 'https://www.elsindic.com/' },
  { label: 'AEPD', url: 'https://www.aepd.es/' },
  { label: 'CENDOJ', url: 'https://www.poderjudicial.es/cgpj/es/Temas/CENDOJ/' },
]
</script>

<template>
  <div class="gradient-bg min-h-screen">
    <!-- Cabecera -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-petrol-100 flex items-center justify-center">
            <BookOpen class="w-5 h-5 text-petrol-600" aria-hidden="true" />
          </div>
          <h1 class="font-outfit font-black text-2xl sm:text-3xl text-slate-900">
            {{ t.nav.about }}
          </h1>
        </div>
        <p class="text-gray-500 text-sm max-w-2xl">{{ t.site.description }}</p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">

      <!-- Misión -->
      <section aria-labelledby="mision-heading">
        <div class="bg-petrol-800 rounded-2xl p-6 sm:p-8">
          <div class="h-0.5 w-10 bg-teal-400 rounded-full mb-5" aria-hidden="true" />
          <h2 id="mision-heading" class="font-outfit font-black text-xl text-white mb-3 flex items-center gap-2">
            <Landmark class="w-5 h-5 text-teal-300" aria-hidden="true" />
            {{ props.lang === 'es' ? 'Misión' : 'Missió' }}
          </h2>
          <p class="text-petrol-200 leading-relaxed text-sm">
            {{ props.lang === 'es'
              ? 'Derechos educativos - Comunidad Valenciana transforma normativa, resoluciones, protocolos y preguntas cotidianas en información útil y verificable para alumnado, familias y profesorado de la Comunitat Valenciana. La legislación educativa debe ser comprensible para las personas a las que afecta.'
              : "Drets educatius - Comunitat Valenciana transforma normativa, resolucions, protocols i preguntes quotidianes en informació útil i verificable per a l'alumnat, les famílies i el professorat de la Comunitat Valenciana. La legislació educativa ha de ser comprensible per a les persones a qui afecta." }}
          </p>
        </div>
      </section>

      <!-- Principios -->
      <section aria-labelledby="principios-heading">
        <h2 id="principios-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-5 flex items-center gap-3">
          <Shield class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ props.lang === 'es' ? 'Principios editoriales' : 'Principis editorials' }}
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            v-for="p in principios"
            :key="p.text"
            class="flex items-start gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4"
          >
            <component :is="p.icon" class="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p class="text-sm text-gray-700 leading-snug">{{ p.text }}</p>
          </div>
        </div>
      </section>

      <!-- Fuentes -->
      <section aria-labelledby="fuentes-heading">
        <h2 id="fuentes-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-5 flex items-center gap-3">
          <Scale class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ t.footer.sources }}
        </h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <a
            v-for="f in fuentes"
            :key="f.label"
            :href="f.url"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-sm font-semibold text-petrol-700 hover:border-petrol-200 hover:shadow-md transition-all flex items-center justify-between gap-2 group"
          >
            {{ f.label }}
            <span class="text-gray-300 group-hover:text-petrol-400 transition-colors text-xs">↗</span>
          </a>
        </div>
      </section>

      <!-- Colectivos -->
      <section aria-labelledby="colectivos-heading">
        <h2 id="colectivos-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-5 flex items-center gap-3">
          <Users class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ props.lang === 'es' ? 'Destinatarios' : 'Destinataris' }}
        </h2>
        <p class="text-sm text-gray-600 leading-relaxed bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          {{ props.lang === 'es'
            ? 'El observatorio está dirigido al alumnado, familias y profesorado de centros educativos de la Comunitat Valenciana sostenidos con fondos públicos. La información también puede ser de utilidad para equipos directivos, orientadores y otros profesionales del ámbito educativo.'
            : "L'observatori va dirigit a l'alumnat, les famílies i el professorat de centres educatius de la Comunitat Valenciana sostinguts amb fons públics. La informació també pot ser d'utilitat per a equips directius, orientadors i altres professionals de l'àmbit educatiu." }}
        </p>
      </section>

      <!-- Aviso legal -->
      <section id="aviso-legal" aria-labelledby="legal-heading">
        <h2 id="legal-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-4 flex items-center gap-3">
          <Scale class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ t.footer.legal }}
        </h2>
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-sm text-gray-700 leading-relaxed space-y-3">
          <p class="flex items-start gap-2">
            <Info class="w-4 h-4 text-petrol-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{{ t.footer.noLegal }}</span>
          </p>
          <p>
            {{ props.lang === 'es'
              ? 'El observatorio es un proyecto editorial independiente. No está afiliado ni representa a ninguna administración pública, partido político, sindicato ni asociación. Las interpretaciones publicadas son orientativas y no constituyen dictamen jurídico.'
              : "L'observatori és un projecte editorial independent. No està afiliat ni representa cap administració pública, partit polític, sindicat ni associació. Les interpretacions publicades són orientatives i no constitueixen dictamen jurídic." }}
          </p>
        </div>
      </section>

      <!-- Privacidad -->
      <section id="privacidad" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-4 flex items-center gap-3">
          <Lock class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ t.footer.privacy }}
        </h2>
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-sm text-gray-700 leading-relaxed">
          <p>
            {{ props.lang === 'es'
              ? 'El observatorio no almacena información personal de los visitantes. No utiliza cookies de seguimiento, herramientas de analítica externa ni servicios de publicidad. La preferencia de idioma se guarda localmente en el navegador del visitante y no se transmite a ningún servidor.'
              : "L'observatori no emmagatzema informació personal dels visitants. No utilitza galetes de seguiment, eines d'analítica externa ni serveis de publicitat. La preferència d'idioma es guarda localment en el navegador del visitant i no es transmet a cap servidor." }}
          </p>
        </div>
      </section>

      <!-- Contacto -->
      <section id="contacto" aria-labelledby="contact-heading">
        <h2 id="contact-heading" class="font-outfit font-black text-lg uppercase tracking-widest text-slate-700 mb-4 flex items-center gap-3">
          <Mail class="w-4 h-4 text-petrol-500" aria-hidden="true" />
          {{ t.footer.contact }}
        </h2>
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-sm text-gray-700 leading-relaxed">
          <p>
            {{ props.lang === 'es'
              ? 'Para proponer temas, comunicar errores en la información publicada o cualquier consulta sobre el proyecto, puedes usar el formulario de propuestas disponible en la web. Las consultas individualizadas sobre casos concretos no pueden recibir respuesta.'
              : "Per a proposar temes, comunicar errors en la informació publicada o qualsevol consulta sobre el projecte, pots usar el formulari de propostes disponible al web. Les consultes individualitzades sobre casos concrets no poden rebre resposta." }}
          </p>
        </div>
      </section>

    </div>
  </div>
</template>
