import { computed, ref } from 'vue'
import { es } from './es'
import { va } from './va'
import type { Lang } from '@/types'

export type { Translations } from './es'

const translations = { es, va }

const STORAGE_KEY = 'ode-lang'

// El valencià queda desactivado temporalmente: solo se publica castellano
// hasta completar la revisión editorial de los contenidos en valenciano.
function detectInitialLang(): Lang {
  return 'es'
}

const currentLang = ref<Lang>(detectInitialLang())

export function useLang() {
  const t = computed(() => translations[currentLang.value])

  function setLang(lang: Lang) {
    currentLang.value = lang
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : 'es-ES'
  }

  function toggleLang() {
    setLang(currentLang.value === 'es' ? 'va' : 'es')
  }

  return {
    lang: currentLang,
    t,
    setLang,
    toggleLang,
  }
}

// Inicializar atributo lang del documento
document.documentElement.lang = currentLang.value === 'va' ? 'ca-ES-valencia' : 'es-ES'
