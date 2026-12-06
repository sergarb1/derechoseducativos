#!/usr/bin/env node
/**
 * validate-content.js
 * Valida la integridad del contenido del observatorio:
 * - Esquemas JSON de legislación, FAQ y artículos
 * - Metadatos YAML de artículos Markdown
 * - Referencias cruzadas entre documentos
 * - Identificadores duplicados
 * - Artículos sin fuentes normativas (excepto demos)
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(__dirname, '..')
const CONTENT = join(ROOT, 'content')

let errors = 0
let warnings = 0

function err(msg) {
  console.error(`  ✗ ERROR: ${msg}`)
  errors++
}

function warn(msg) {
  console.warn(`  ⚠ WARN:  ${msg}`)
  warnings++
}

function ok(msg) {
  console.log(`  ✓ ${msg}`)
}

function walkFiles(dir, ext) {
  const results = []
  try {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) {
        results.push(...walkFiles(full, ext))
      } else if (extname(entry) === ext) {
        results.push(full)
      }
    }
  } catch {}
  return results
}

// ── Cargar legislación ──────────────────────────────────────────
console.log('\n📂 Validando legislación compartida…')
const legFiles = walkFiles(join(CONTENT, 'shared/legislation'), '.json')
const legIds = new Set()

const REQUIRED_LEG = ['id','titulo','fecha','organismo','tipo','ambito','colectivos',
                      'fechaPublicacion','estado','urlOficial','fechaUltimaComprobacion']

for (const f of legFiles) {
  try {
    const data = JSON.parse(readFileSync(f, 'utf8'))
    const name = basename(f)

    // Campos obligatorios
    for (const field of REQUIRED_LEG) {
      if (!data[field]) err(`${name}: falta campo obligatorio "${field}"`)
    }

    // ID único
    if (legIds.has(data.id)) {
      err(`${name}: ID duplicado "${data.id}"`)
    } else {
      legIds.add(data.id)
    }

    // Estado válido
    const validEstados = ['vigente-verificada','modificada','derogada','sin-vigencia','pendiente-comprobacion']
    if (!validEstados.includes(data.estado)) {
      err(`${name}: estado inválido "${data.estado}"`)
    }

    // URL no vacía
    if (!data.urlOficial || !data.urlOficial.startsWith('http')) {
      err(`${name}: urlOficial inválida`)
    }

    ok(name)
  } catch (e) {
    err(`${basename(f)}: JSON inválido — ${e.message}`)
  }
}

// ── Cargar FAQ ──────────────────────────────────────────────────
console.log('\n📂 Validando FAQ…')
const faqFiles = walkFiles(join(CONTENT, 'es/faq'), '.json')
              .concat(walkFiles(join(CONTENT, 'va/faq'), '.json'))
const faqIds = new Set()

const REQUIRED_FAQ = ['id','pregunta','respuestaBreve','explicacionAmpliada',
                      'fechaRevision','lang','colectivos','categorias']

for (const f of faqFiles) {
  try {
    const items = JSON.parse(readFileSync(f, 'utf8'))
    if (!Array.isArray(items)) { err(`${basename(f)}: debe ser un array JSON`); continue }

    for (const item of items) {
      for (const field of REQUIRED_FAQ) {
        if (!item[field]) err(`${basename(f)} [${item.id}]: falta "${field}"`)
      }
      if (faqIds.has(item.id)) {
        err(`${basename(f)}: ID duplicado "${item.id}"`)
      } else {
        faqIds.add(item.id)
      }

      // Verificar referencias a legislación
      for (const ref of (item.referencias || [])) {
        if (!legIds.has(ref.documentoId)) {
          warn(`${basename(f)} [${item.id}]: referencia a documento inexistente "${ref.documentoId}"`)
        }
      }

      // FAQ sin fuentes (solo advertencia si no es demo)
      if (!item.esContenidoDemostracion && (!item.referencias || item.referencias.length === 0)) {
        warn(`${basename(f)} [${item.id}]: pregunta sin referencias normativas`)
      }
    }
    ok(basename(f))
  } catch (e) {
    err(`${basename(f)}: JSON inválido — ${e.message}`)
  }
}

// ── Cargar artículos Markdown ───────────────────────────────────
console.log('\n📂 Validando artículos Markdown…')
const mdFiles = walkFiles(join(CONTENT, 'es/articles'), '.md')
             .concat(walkFiles(join(CONTENT, 'va/articles'), '.md'))
const articleIds = new Set()
const articleSlugs = new Set()

const REQUIRED_META = ['id','slug','titulo','lang','fechaPublicacion',
                       'fechaRevision','autoriaEditorial','estado','colectivos','resumen']

for (const f of mdFiles) {
  const content = readFileSync(f, 'utf8')
  const name = basename(f)

  // Extraer frontmatter YAML básico
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!fmMatch) {
    err(`${name}: no tiene frontmatter YAML`)
    continue
  }

  // Validación simple de campos por presencia de clave
  const fm = fmMatch[1]
  for (const field of REQUIRED_META) {
    if (!fm.includes(`${field}:`)) {
      err(`${name}: falta campo de frontmatter "${field}"`)
    }
  }

  // Extraer id y slug para detectar duplicados
  const idMatch = fm.match(/^id:\s*["']?([^"'\n]+)["']?/m)
  const slugMatch = fm.match(/^slug:\s*["']?([^"'\n]+)["']?/m)
  if (idMatch) {
    const id = idMatch[1].trim()
    if (articleIds.has(id)) err(`${name}: ID duplicado "${id}"`)
    else articleIds.add(id)
  }
  if (slugMatch) {
    const slug = slugMatch[1].trim()
    if (articleSlugs.has(slug)) err(`${name}: slug duplicado "${slug}"`)
    else articleSlugs.add(slug)
  }

  // Artículos no demo sin fuentes
  const isDemo = fm.includes('esContenidoDemostracion: true')
  const hasSources = fm.includes('fuentesNormativas:') &&
                     !fm.includes('fuentesNormativas: []')
  if (!isDemo && !hasSources) {
    warn(`${name}: artículo publicado sin fuentes normativas`)
  }

  // Verificar que las referencias de legislación existen
  const docRefs = [...fm.matchAll(/documentoId:\s*["']?([^"'\n]+)["']?/g)]
  for (const [, docId] of docRefs) {
    if (!legIds.has(docId.trim())) {
      warn(`${name}: referencia a documento inexistente "${docId.trim()}"`)
    }
  }

  ok(name)
}

// ── Resumen ─────────────────────────────────────────────────────
console.log('\n────────────────────────────────────────')
console.log(`Legislación: ${legIds.size} documentos`)
console.log(`FAQ:         ${faqIds.size} preguntas`)
console.log(`Artículos:   ${articleIds.size} artículos`)
console.log(`Errores:     ${errors}`)
console.log(`Advertencias: ${warnings}`)
console.log('────────────────────────────────────────\n')

if (errors > 0) {
  console.error(`❌ Validación fallida con ${errors} error(es).`)
  process.exit(1)
} else if (warnings > 0) {
  console.warn(`⚠  Validación completada con ${warnings} advertencia(s).`)
} else {
  console.log('✅ Validación completada sin errores.')
}
