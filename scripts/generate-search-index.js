#!/usr/bin/env node
/**
 * generate-search-index.js
 * Genera un índice de búsqueda local a partir del contenido del repositorio.
 * El índice resultante se guarda en public/search-index.json y se sirve como
 * archivo estático junto con la aplicación.
 *
 * Incluye: FAQ y documentos legislativos.
 */

import { readFileSync, readdirSync, statSync, writeFileSync } from 'fs'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(__dirname, '..')
const CONTENT = join(ROOT, 'content')
const OUTPUT = join(ROOT, 'public/search-index.json')

function walkFiles(dir, ext) {
  const results = []
  try {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) results.push(...walkFiles(full, ext))
      else if (extname(entry) === ext) results.push(full)
    }
  } catch {}
  return results
}

function extractFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}
  const fm = {}
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^(\w[\w-]*):\s*(.+)/)
    if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim()
  }
  return fm
}

function stripMarkdown(text) {
  return text
    .replace(/^---[\s\S]*?---/, '')
    .replace(/:::[a-z]*/g, '')
    .replace(/#{1,6}\s/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500)
}

// El valencià està en construcció: no s'indexa fins que es publique.
const IDIOMAS_PUBLICADOS = ['es']

const index = []

// ── FAQ ─────────────────────────────────────────────────────────
for (const lang of IDIOMAS_PUBLICADOS) {
  const files = walkFiles(join(CONTENT, `${lang}/faq`), '.json')
  for (const f of files) {
    try {
      const items = JSON.parse(readFileSync(f, 'utf8'))
      for (const item of items) {
        const url = `/${lang}/preguntas/#${item.id}`
        index.push({
          id: item.id,
          tipo: 'faq',
          titulo: item.pregunta,
          contenido: `${item.respuestaBreve} ${item.explicacionAmpliada}`.slice(0, 500),
          url,
          colectivos: item.colectivos || [],
          categorias: item.categorias || [],
          fecha: item.fechaRevision,
          lang,
        })
      }
    } catch {}
  }
}

// ── Legislación ─────────────────────────────────────────────────
const legFiles = walkFiles(join(CONTENT, 'shared/legislation'), '.json')
for (const f of legFiles) {
  try {
    const doc = JSON.parse(readFileSync(f, 'utf8'))
    // La legislación se sirve con la misma ficha en cada idioma publicado
    for (const lang of IDIOMAS_PUBLICADOS) {
      const urlSegment = lang === 'es' ? 'legislacion' : 'legislacio'
      index.push({
        id: `${doc.id}-${lang}`,
        tipo: 'legislacion',
        titulo: doc.titulo,
        contenido: `${doc.numero || ''} ${doc.observacionesEditoriales || ''}`.trim().slice(0, 500),
        url: `/${lang}/${urlSegment}/${doc.id}/`,
        colectivos: doc.colectivos || [],
        categorias: doc.tematicas || [],
        fecha: doc.fechaPublicacion,
        lang,
      })
    }
  } catch {}
}

writeFileSync(OUTPUT, JSON.stringify(index, null, 2), 'utf8')
console.log(`\n✅ Índice de búsqueda generado: ${OUTPUT}`)
console.log(`   ${index.length} entradas indexadas.\n`)
