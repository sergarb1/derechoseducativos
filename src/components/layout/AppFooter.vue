<script setup lang="ts">
import { BookOpen, ExternalLink, Scale, Shield } from '@/utils/icons'
import { useLang } from '@/i18n'

const { t } = useLang()
const year = new Date().getFullYear()

const links = {
  methodology: '/es/sobre-el-observatorio/',
  legal:   '/es/sobre-el-observatorio/#aviso-legal',
  privacy: '/es/sobre-el-observatorio/#privacidad',
  contact: '/es/sobre-el-observatorio/#contacto',
  faq:     '/es/preguntas/',
  legislation: '/es/legislacion/',
} as const

const sources = [
  { label: 'DOGV',                  url: 'https://dogv.gva.es/' },
  { label: 'BOE',                   url: 'https://www.boe.es/' },
  { label: 'Generalitat Valenciana',url: 'https://www.gva.es/' },
  { label: 'Síndic de Greuges',     url: 'https://www.elsindic.com/' },
  { label: 'AEPD',                  url: 'https://www.aepd.es/' },
  { label: 'CENDOJ',                url: 'https://www.poderjudicial.es/cgpj/es/Temas/CENDOJ/' },
]
</script>

<template>
  <footer class="bg-petrol-900 text-petrol-100 mt-0">
    <!-- Barra superior decorativa -->
    <div class="h-0.5 w-full bg-gradient-to-r from-petrol-500 via-teal-400 to-petrol-500" aria-hidden="true" />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

        <!-- Identidad -->
        <div class="md:col-span-1">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 bg-petrol-500 rounded-xl flex items-center justify-center shadow-md">
              <BookOpen class="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <div class="text-xs font-black tracking-tight uppercase text-white font-outfit">Observatorio</div>
              <div class="text-[10px] text-petrol-400 font-semibold">Derechos Educativos CV</div>
            </div>
          </div>
          <p class="text-xs text-petrol-300 leading-relaxed mb-3">
            {{ t.footer.independence }}
          </p>
          <div class="flex items-start gap-2 bg-petrol-800 rounded-xl p-3">
            <Shield class="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p class="text-[10px] text-petrol-400 leading-relaxed">
              {{ t.footer.noLegal }}
            </p>
          </div>
        </div>

        <!-- Contenido -->
        <div>
          <h2 class="text-[9px] font-black uppercase tracking-widest text-petrol-400 mb-4">
            Contenido
          </h2>
          <ul class="space-y-2.5">
            <li>
              <RouterLink :to="links.legislation" class="text-xs text-petrol-200 hover:text-white flex items-center gap-1.5 transition-colors group">
                <Scale class="w-3 h-3 text-petrol-500 group-hover:text-teal-400 transition-colors" aria-hidden="true" />
                {{ t.nav.legislation }}
              </RouterLink>
            </li>
            <li>
              <RouterLink :to="links.faq" class="text-xs text-petrol-200 hover:text-white transition-colors">
                {{ t.nav.faq }}
              </RouterLink>
            </li>
            <li>
              <RouterLink :to="links.methodology" class="text-xs text-petrol-200 hover:text-white transition-colors">
                {{ t.nav.about }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Legal -->
        <div>
          <h2 class="text-[9px] font-black uppercase tracking-widest text-petrol-400 mb-4">
            Legal
          </h2>
          <ul class="space-y-2.5">
            <li>
              <RouterLink :to="links.legal" class="text-xs text-petrol-200 hover:text-white transition-colors">
                {{ t.footer.legal }}
              </RouterLink>
            </li>
            <li>
              <RouterLink :to="links.privacy" class="text-xs text-petrol-200 hover:text-white transition-colors">
                {{ t.footer.privacy }}
              </RouterLink>
            </li>
            <li>
              <RouterLink :to="links.contact" class="text-xs text-petrol-200 hover:text-white transition-colors">
                {{ t.footer.contact }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Fuentes -->
        <div>
          <h2 class="text-[9px] font-black uppercase tracking-widest text-petrol-400 mb-4">
            {{ t.footer.sources }}
          </h2>
          <ul class="space-y-2">
            <li v-for="src in sources" :key="src.label">
              <a
                :href="src.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs text-petrol-300 hover:text-white transition-colors group"
                :aria-label="`${src.label} (abre en nueva pestaña)`"
              >
                {{ src.label }}
                <ExternalLink class="w-2.5 h-2.5 text-petrol-500 group-hover:text-teal-400 transition-colors" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

      </div>

      <!-- Cierre -->
      <div class="border-t border-petrol-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span class="text-[10px] text-petrol-500">{{ t.footer.rights }} {{ year }}</span>
        <span class="text-[10px] text-petrol-500">Comunitat Valenciana · Castellano</span>
      </div>
    </div>
  </footer>
</template>
