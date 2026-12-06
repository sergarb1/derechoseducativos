# AGENTS.md — Observatorio de Derechos Educativos CV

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
- Lucide Vue Next para iconografía
- Vitest para pruebas unitarias
- Sin backend, sin base de datos, sin servicios externos de pago

## Estructura de directorios clave

```
src/
  components/layout/     AppHeader.vue, AppFooter.vue
  components/cards/      ArticuloCard.vue, LegislacionCard.vue
  pages/                 HomePage.vue, ColectivoPage.vue, etc.
  router/index.ts        Rutas /es/* y /va/*
  i18n/                  es.ts, va.ts, index.ts (composable useLang)
  types/index.ts         Todos los tipos TypeScript del dominio
  styles/main.css        Tailwind + clases @layer personalizadas

content/
  shared/legislation/    Fichas JSON de documentos legislativos (compartidas entre idiomas)
  shared/categories/     categories.json
  es/articles/           Artículos Markdown en castellano
  es/faq/                FAQ JSON en castellano
  va/articles/           Artículos Markdown en valenciano
  va/faq/                FAQ JSON en valenciano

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

| Idioma    | Ruta base | Ejemplo artículo                        |
|-----------|-----------|-----------------------------------------|
| Castellano| `/es/`    | `/es/articulos/derechos-alumnado-eso/`  |
| Valencià  | `/va/`    | `/va/articles/drets-alumnat-eso/`       |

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

## Fases de desarrollo

- **Fase 1** ✅ Identidad, estructura, navegación, portada (completada)
- **Fase 2** ✅ Arquitectura bilingüe y carga de contenidos desde archivos (valencià en construcció: contenido conservado, rutas desactivadas)
- **Fase 3** ✅ Espacios de alumnado, familias y profesorado con contenido real en castellano (valencià pendiente de revisión)
- **Fase 4** ✅ Biblioteca legislativa con filtros y fichas con enlace oficial (25 documentos)
- **Fase 5** Artículos y preguntas frecuentes con carga desde Markdown/JSON
- **Fase 6** Boletín mensual con plantilla visual
- **Fase 7** Publicaciones visuales y exportación PNG/PDF
- **Fase 8** Buscador local con índice generado por script
- **Fase 9** Accesibilidad WCAG 2.2 AA, SEO, pruebas y despliegue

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

## Documento de traspaso

`HANDOFF.md` recoge el estado real del proyecto (qué está publicado, qué queda pendiente y cómo verificarlo). Actualízalo al cerrar cada bloque de trabajo.

## Despliegue

GitHub Actions en `.github/workflows/deploy.yml`:
1. Valida contenidos
2. Genera índice de búsqueda
3. Comprueba tipos TypeScript
4. Construye con Vite
5. Despliega en GitHub Pages

La rama de producción es `main`.
