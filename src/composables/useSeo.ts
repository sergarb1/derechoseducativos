/**
 * useSeo.ts
 * Actualiza las metaetiquetas <title>, <meta name="description"> y Open Graph
 * sin necesidad de SSR. Funciona para web estática en GitHub Pages.
 */

interface SeoOptions {
  title: string
  description?: string
  lang?: string
  canonical?: string
}

export function useSeo(opts: SeoOptions) {
  const siteName = 'Derechos educativos - Comunidad Valenciana'
  const fullTitle = opts.title !== siteName ? `${opts.title} · ${siteName}` : siteName

  document.title = fullTitle

  if (opts.lang) {
    document.documentElement.lang = opts.lang === 'va' ? 'ca-ES-valencia' : 'es-ES'
  }

  setMeta('description', opts.description ?? '')
  setMeta('og:title', fullTitle, true)
  setMeta('og:description', opts.description ?? '', true)
  if (opts.canonical) setMeta('og:url', opts.canonical, true)
}

function setMeta(name: string, content: string, isOg = false) {
  const attr = isOg ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.content = content
}
