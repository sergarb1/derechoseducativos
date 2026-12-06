# AGENTS.md — Derechos educativos - Comunidad Valenciana

Este archivo describe la arquitectura, las convenciones y las reglas para cualquier agente o desarrollador que trabaje en este proyecto.

## Propósito del proyecto

Web pública estática que recopila, explica y difunde derechos, obligaciones, procedimientos y normativa del sistema educativo valenciano. Dirigida a alumnado, familias y profesorado.

## Principios editoriales irrenunciables

1. Ninguna publicación sin fuente verificada.
2. Ninguna fuente sin comprobar.
3. Ninguna interpretación presentada como ley.
4. Nunca inventar artículos, plazos, procedimientos u organismos.
5. Si la vigencia de un documento no puede verificarse, marcarlo como `pendiente-comprobacion`.
6. No ofrecer asesoramiento jurídico individualizado.

## Tecnología

- Vue 3 + Composition API + TypeScript
- Vite 8 con base `/derechoseducativos/` para GitHub Pages (el repositorio se llama `derechoseducativos`)
- Tailwind CSS 3 con paleta personalizada (`petrol`, `teal`, `ivory`, `amber`, `alert`)
- Vue Router 4 con hash history (no requiere servidor)
- Line Awesome 2.1 (Icons8) para iconografía, con `LaIcon`; los nombres se centralizan en `src/utils/icons.ts`
- Vitest para pruebas unitarias
- Sin backend, sin base de datos, sin servicios externos de pago

## Estructura de directorios clave

```
src/
  components/layout/     AppHeader.vue, AppFooter.vue, BrandMark.vue (logo vectorial)
  components/cards/      FaqCard.vue, LegislacionCard.vue
  pages/                 HomePage.vue, ColectivoPage.vue, FaqPage.vue,
                         LegislacionPage.vue, LegislacionDetailPage.vue,
                         SearchPage.vue, AboutPage.vue, Newsletter*Page.vue
  router/index.ts        Rutas /es/*, /va/* y redirecciones antiguas
  composables/           useContent.ts, useSeo.ts
  i18n/                  es.ts, va.ts, index.ts (composable useLang)
  types/index.ts         Todos los tipos TypeScript del dominio
  utils/icons.ts         43 iconos de Line Awesome con nombres estables
  styles/main.css        Tailwind + clases @layer personalizadas

content/
  shared/legislation/    Fichas JSON de documentos legislativos (compartidas entre idiomas)
  shared/categories/     categories.json
  es/articles/           Artículos Markdown archivados (no se publican)
  es/faq/                FAQ JSON en castellano
  va/articles/           Artículos Markdown archivados (no se publican)
  va/faq/                FAQ JSON en valenciano (sin publicar)

scripts/
  validate-content.js    Validación de esquemas y referencias cruzadas
  check-links.js         Verificación de URLs (no modifica archivos)
  generate-search-index.js  Genera public/search-index.json

editorial/
  prompts/               Prompts para uso puntual de IA en el proceso editorial
  templates/             Plantillas de artículo, boletín y carrusel
```

## Convenciones de nombrado

- Archivos de contenido real: sin prefijo. Ej: `derechos-alumnado-eso.md`
- Archivos de demostración: prefijo `DEMO-`. Ej: `DEMO-derechos-alumnado-eso.md`
- IDs de legislación: `TIPO-NUMERO-ORGANISMO`. Ej: `LOE-2006`, `DECRETO-39-2008-CV`
- Slugs: kebab-case, sin acentos ni caracteres especiales
- Tipos TypeScript: en `src/types/index.ts`, nunca duplicados en componentes

## Rutas de la aplicación

| Idioma    | Ruta base | Ejemplo                                        |
|-----------|-----------|------------------------------------------------|
| Castellano| `/es/`    | `/es/preguntas/`, `/es/legislacion/LOE-2006/`   |
| Valencià  | `/va/`    | Aviso de «en construcció»                       |

Las rutas antiguas de artículos (`/es/articulos/*`) y publicaciones visuales (`/es/publicaciones/*`) redirigen a `/es/preguntas/`. Los artículos ya no se publican: el contenido Markdown queda archivado.

Las entradas **Alumnado**, **Familias** y **Profesorado** del menú no abren la página de colectivo: llevan a preguntas frecuentes ya filtradas (`/es/preguntas/?colectivo=alumnado`, `?colectivo=familias`, `?colectivo=profesorado`). `FaqPage.vue` lee `colectivo` y `tema` de la URL y los mantiene sincronizados al filtrar, para que el enlace se pueda compartir. Las páginas `/es/alumnado/`, `/es/familias/` y `/es/profesorado/` siguen existiendo, pero ya no se enlazan desde la navegación.

## Idioma: composable `useLang()`

```ts
const { t, lang, setLang, toggleLang } = useLang()
// t.value.nav.students   → texto del idioma activo
// lang.value             → 'es' | 'va'
```

La preferencia se guarda en `localStorage` con clave `ode-lang`.

> **Estado del valenciano (diciembre de 2026):** la versión en valencià está en construcción. Las rutas `/va/*` muestran un aviso y el selector de idioma está desactivado. El contenido de `content/va/` se conserva para retomarlo, pero no se publica ni se indexa.

## Paleta de colores

| Token          | Uso                              |
|----------------|----------------------------------|
| `petrol-600`   | Color principal, botones         |
| `teal-500`     | Información, navegación activa   |
| `ivory-100`    | Fondo de página                  |
| `amber-400`    | Advertencias editoriales         |
| `alert-500`    | Alertas importantes              |

## Identidad visual reciente

- Logo vectorial `src/components/layout/BrandMark.vue` (libro + acento ámbar) en cabecera y pie; `public/favicon.svg` replica la marca y se enlaza con `%BASE_URL%`.
- Fecha de actualización en cabecera y pie generada en build (`__BUILD_DATE__`).
- Botones de compartir en cada FAQ (WhatsApp, Telegram, Facebook, Instagram/Web Share y copiar enlace) con enlace directo `?faq=<id>`.
- Portada con botones claros por colectivo y diseño responsive para móvil.

## Fases de desarrollo

- **Fase 1** ✅ Identidad, estructura, navegación, portada, logo vectorial, fecha de actualización y botones de compartir (completada)
- **Fase 2** ✅ Arquitectura bilingüe y carga de contenidos desde archivos (valencià en construcció: contenido conservado, rutas desactivadas)
- **Fase 3** ✅ Espacios de alumnado, familias y profesorado con contenido real en castellano (valencià pendiente de revisión)
- **Fase 4** ✅ Biblioteca legislativa con filtros y fichas con enlace oficial (27 documentos)
- **Fase 5** ✅ Preguntas frecuentes desde JSON (87 en castellano, todas con referencia normativa). Artículos retirados de la web y archivados.
- **Fase 6** Boletín mensual con plantilla visual (sin contenido real)
- **Fase 7** ❌ Publicaciones visuales retiradas; su contenido se integró en preguntas frecuentes
- **Fase 8** ✅ Buscador local con índice generado por script (114 entradas: FAQ y legislación)
- **Fase 9** 🔄 En curso: accesibilidad WCAG 2.2 AA y SEO. Despliegue en GitHub Pages verificado.

## Reglas para agentes

1. Antes de modificar un componente, leerlo completo.
2. No añadir dependencias externas sin justificación explícita.
3. No crear contenido editorial inventado (legislación, plazos, procedimientos).
4. Los archivos de demostración llevan prefijo `DEMO-` y el campo `esContenidoDemostracion: true`.
5. Ejecutar `npm run validate` antes de proponer cambios de contenido.
6. Ejecutar `npm run build` antes de cualquier commit.
7. No modificar `src/types/index.ts` sin actualizar todos los archivos que usan los tipos modificados.
8. Las traducciones van en `src/i18n/es.ts` y `src/i18n/va.ts`. Ambos archivos deben mantenerse sincronizados.
9. No simular envíos de formulario ni almacenar datos de visitantes.
10. Ejecutar `npm run search-index` después de cambiar FAQ o fichas legislativas.
11. No republicar los artículos archivados sin decisión editorial explícita.

## Documento de traspaso

`HANDOFF.md` recoge el estado real del proyecto (qué está publicado, qué queda pendiente y cómo verificarlo). Actualízalo al cerrar cada bloque de trabajo.

## Repositorio y despliegue

- Repositorio público: https://github.com/sergarb1/derechoseducativos (rama de producción `main`)
- Web publicada: https://sergarb1.github.io/derechoseducativos/
- GitHub Pages usa origen **GitHub Actions** (`build_type: workflow`).

GitHub Actions en `.github/workflows/deploy.yml`:
1. Valida contenidos
2. Genera índice de búsqueda
3. Comprueba tipos TypeScript
4. Construye con Vite
5. Despliega en GitHub Pages

Cada push a `main` publica automáticamente. Si Pages no está activo en un repositorio nuevo:

```bash
gh api -X POST repos/sergarb1/derechoseducativos/pages -f build_type=workflow
gh workflow run deploy.yml
```

La base de Vite (`/derechoseducativos/`) debe coincidir con el nombre del repositorio; si se renombra, hay que cambiarla en `vite.config.ts`.
