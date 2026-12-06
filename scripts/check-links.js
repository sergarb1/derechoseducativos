#!/usr/bin/env node
/**
 * check-links.js
 * Verifica que las URLs de los documentos legislativos responden con HTTP 2xx.
 * Solo comprueba — no modifica ningún archivo.
 * Genera un informe legible en consola.
 *
 * Uso: node scripts/check-links.js [--dry-run]
 *
 * --dry-run: lista las URLs sin hacer peticiones HTTP reales.
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(__dirname, '..')
const LEG_DIR = join(ROOT, 'content/shared/legislation')

const DRY_RUN = process.argv.includes('--dry-run')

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

async function checkUrl(url) {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
    })
    return { ok: res.ok, status: res.status }
  } catch (e) {
    return { ok: false, status: 0, error: e.message }
  }
}

const files = walkFiles(LEG_DIR, '.json')
const entries = []

for (const f of files) {
  try {
    const data = JSON.parse(readFileSync(f, 'utf8'))
    if (data.urlOficial) entries.push({ file: basename(f), id: data.id, url: data.urlOficial, type: 'urlOficial' })
    if (data.textoConsolidadoUrl) entries.push({ file: basename(f), id: data.id, url: data.textoConsolidadoUrl, type: 'textoConsolidado' })
  } catch {}
}

console.log(`\n🔗 Comprobando ${entries.length} enlace(s)…\n`)

if (DRY_RUN) {
  for (const e of entries) {
    console.log(`  [DRY-RUN] ${e.file} (${e.type}): ${e.url}`)
  }
  console.log('\nEjecuta sin --dry-run para verificar los enlaces realmente.\n')
  process.exit(0)
}

let failed = 0
for (const e of entries) {
  const result = await checkUrl(e.url)
  if (result.ok) {
    console.log(`  ✓ ${e.file} [${e.type}] — ${result.status}`)
  } else {
    console.error(`  ✗ ${e.file} [${e.type}] — ${result.status || 'ERROR'} — ${e.url}`)
    if (result.error) console.error(`    ${result.error}`)
    failed++
  }
}

console.log(`\n────────────────────────────────────────`)
console.log(`Total: ${entries.length} | Fallidos: ${failed}`)
console.log('────────────────────────────────────────\n')

if (failed > 0) {
  console.error(`❌ ${failed} enlace(s) no responden correctamente.`)
  console.error('   Actualiza manualmente las URLs en los archivos JSON de legislación.')
  process.exit(1)
} else {
  console.log('✅ Todos los enlaces responden correctamente.')
}
