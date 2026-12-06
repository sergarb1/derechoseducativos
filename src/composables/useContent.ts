/**
 * useContent.ts
 * Composables para cargar contenidos desde archivos JSON/Markdown compilados por Vite.
 * import.meta.glob incluye los archivos en el bundle estático: no hay fetch en runtime.
 */

import { computed, ref } from 'vue'
import type {
  DocumentoLegislativo, Categoria, PreguntaFrecuente,
  Lang, Colectivo,
} from '@/types'

// ── Legislación (compartida entre idiomas) ───────────────────────
const legRaw = import.meta.glob('/content/shared/legislation/*.json', { eager: true })

export function useLegislacion() {
  const documentos = computed((): DocumentoLegislativo[] =>
    Object.values(legRaw).map((m: unknown) => {
      const mod = m as Record<string, unknown>
      return (mod.default ?? mod) as DocumentoLegislativo
    })
  )

  function getById(id: string) {
    return documentos.value.find(d => d.id === id) ?? null
  }

  return { documentos, getById }
}

// ── Categorías ───────────────────────────────────────────────────
const catRaw = import.meta.glob('/content/shared/categories/*.json', { eager: true })

export function useCategorias() {
  const categorias = computed((): Categoria[] => {
    const all: Categoria[] = []
    for (const m of Object.values(catRaw)) {
      const mod = m as Record<string, unknown>
      const data = mod.default ?? mod
      if (Array.isArray(data)) all.push(...(data as Categoria[]))
      else all.push(data as Categoria)
    }
    return all
  })

  function getPorColectivo(colectivo: Colectivo) {
    return categorias.value.filter(c => c.colectivos.includes(colectivo))
  }

  return { categorias, getPorColectivo }
}

// ── FAQ ──────────────────────────────────────────────────────────
const faqEsRaw = import.meta.glob('/content/es/faq/*.json', { eager: true })
const faqVaRaw = import.meta.glob('/content/va/faq/*.json', { eager: true })

export function useFaq(lang: Lang) {
  const raw = lang === 'es' ? faqEsRaw : faqVaRaw

  const preguntas = computed((): PreguntaFrecuente[] => {
    const all: PreguntaFrecuente[] = []
    for (const m of Object.values(raw)) {
      const mod = m as Record<string, unknown>
      const data = mod.default ?? mod
      if (Array.isArray(data)) all.push(...(data as PreguntaFrecuente[]))
    }
    return all
  })

  function filtrar(colectivo: Colectivo | null, categoria: string | null, texto: string) {
    let list = preguntas.value
    if (colectivo) list = list.filter(p => p.colectivos.includes(colectivo))
    if (categoria) list = list.filter(p => p.categorias.includes(categoria))
    if (texto) {
      const q = texto.toLowerCase()
      list = list.filter(p =>
        p.pregunta.toLowerCase().includes(q) ||
        p.respuestaBreve.toLowerCase().includes(q)
      )
    }
    return list
  }

  return { preguntas, filtrar }
}

// ── Búsqueda (carga el índice estático generado por scripts) ────
const searchIndexCache = ref<Record<string, unknown>[] | null>(null)
const searchLoading = ref(false)
const searchError = ref<string | null>(null)

async function loadSearchIndex() {
  if (searchIndexCache.value) return searchIndexCache.value
  searchLoading.value = true
  searchError.value = null
  try {
    const url = `${import.meta.env.BASE_URL}search-index.json`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    searchIndexCache.value = await res.json()
  } catch (e) {
    searchError.value = e instanceof Error ? e.message : String(e)
  } finally {
    searchLoading.value = false
  }
  return searchIndexCache.value
}

export function useSearch() {
  return { searchIndex: searchIndexCache, searchLoading, searchError, loadSearchIndex }
}
