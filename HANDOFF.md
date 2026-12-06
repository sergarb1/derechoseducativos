# HANDOFF.md — Traspaso de Derechos educativos - Comunidad Valenciana

Estado real del proyecto para quien lo retome. Última actualización: **6 de diciembre de 2026**.

## Puesta en marcha

```bash
npm install
npm run dev
# → http://localhost:5173/derechoseducativos/
```

La ruta base de Vite es `/derechoseducativos/` (repositorio `derechoseducativos`). Cualquier URL con otro prefijo devuelve 404 en desarrollo. El router usa hash history, así que las direcciones reales son:

| Pantalla | URL |
|----------|-----|
| Portada | `/#/es/` |
| Alumnado / Familias / Profesorado | `/#/es/alumnado/`, `/#/es/familias/`, `/#/es/profesorado/` |
| Biblioteca legislativa | `/#/es/legislacion/` |
| Ficha normativa | `/#/es/legislacion/<ID>/` |
| Preguntas frecuentes | `/#/es/preguntas/` |
| Aviso de valenciano | `/#/va/` |

## Repositorio y web publicada

- Repositorio público: https://github.com/sergarb1/derechoseducativos (rama `main`).
- Web: https://sergarb1.github.io/derechoseducativos/ (GitHub Pages con origen *GitHub Actions*).
- Commit inicial: `8fa294a` (115 archivos). Workflow `47657469466`: validación, tipos, build y despliegue en verde; la portada responde HTTP 200 con el `<title>` correcto y los assets apuntan a `/derechoseducativos/`.
- Si Pages no está activo en un clon nuevo: `gh api -X POST repos/sergarb1/derechoseducativos/pages -f build_type=workflow` y después `gh workflow run deploy.yml`.

## Estado por fases

- **Fase 1** ✅ Identidad, estructura, navegación y portada.
- **Fase 2** ✅ Carga de contenidos desde archivos. Valencià en construcció (ver abajo).
- **Fase 3** ✅ Espacios de alumnado, familias y profesorado con contenido en castellano.
- **Fase 4** ✅ Biblioteca legislativa con filtros y fichas con enlace oficial (27 documentos).
- **Fase 5** ✅ FAQ cargan desde JSON. Los artículos se retiraron de la web pública y su contenido queda archivado sin publicar.
- **Fase 6** Boletín mensual aún sin contenido real.
- **Fase 7** Publicaciones visuales retiradas: su contenido se integró en preguntas frecuentes.
- **Fase 8** ✅ Buscador local con índice generado por script.
- **Fase 9** 🔄 En curso: accesibilidad WCAG 2.2 AA, SEO y pruebas. El despliegue en GitHub Pages ya está verificado.

## Contenido publicado (castellano)

| Tipo | Cantidad | Notas |
|------|----------|-------|
| Fichas legislativas | 27 | `content/shared/legislation/` |
| Preguntas frecuentes | 87 | 87 reales, sin contenido de demostración |
| Artículos publicados | 0 | 6 archivados en `content/es/articles/`, sin ruta pública |
| Entradas del índice de búsqueda | 114 | Solo castellano: FAQ y legislación |

Reparto de FAQ: `faq-alumnado.json` (3), `faq-familias.json` (6), `faq-profesorado.json` (4), `faq-academico.json` (8), `faq-convivencia.json` (11), `faq-datos.json` (10), `faq-inclusion.json` (6), `faq-fp.json` (5), `faq-escolarizacion.json` (6), `faq-accidentes.json` (4), `faq-situaciones.json` (11), `faq-servicios-material.json` (9), `faq-derechos-alumnado.json` (4).

Todas las preguntas reales llevan al menos una referencia normativa con documento, artículo cuando consta y nota editorial; la FAQ las muestra como «Base normativa» con enlace al texto oficial y a la ficha del documento. Si se añade una pregunta sin referencia, la validación lanza una advertencia.

Las preguntas están redactadas como dudas reales («Me han quitado el móvil en clase, ¿pueden hacerlo?»), no como epígrafes jurídicos. Cada FAQ se pinta con el icono y color de su primera temática mediante `src/utils/faqIcons.ts`; si se añade una categoría nueva, hay que añadir su icono en ese mapa.

Las tarjetas de la portada muestran 27 documentos y 87 preguntas; si cambian los conteos hay que actualizar `src/pages/HomePage.vue`.

## Secciones retiradas e iconos

- **Artículos**: fuera del menú, la portada, las páginas de colectivo y el buscador. Las páginas `ArticuloPage.vue` y `ArticuloCard.vue` se eliminaron; `/es/articulos/*` redirige a `/es/preguntas/`. El contenido Markdown permanece archivado en `content/es/articles/` y `content/va/articles/`, y no se indexa.
- **Publicaciones visuales**: fuera del menú y las rutas; `/es/publicaciones/*` redirige a `/es/preguntas/`. Sus dos piezas de contenido se cubren en FAQ (evaluación objetiva y fotos del alumnado).
- **Iconos**: Lucide sustituido por **Line Awesome de Icons8** (`line-awesome`, MIT). `src/utils/icons.ts` centraliza los 43 iconos con los nombres anteriores y `LaIcon`; la clase `.la-icon` está en `src/styles/main.css`.
- **Marca**: `src/components/layout/BrandMark.vue` es el logo vectorial (libro sobre degradado con acento ámbar), usado en cabecera y pie; `public/favicon.svg` es su versión para la pestaña. El favicon se enlaza con `%BASE_URL%` para que funcione bajo `/derechoseducativos/`.
- **Navegación por colectivo**: el menú de Alumnado, Familias y Profesorado lleva a `/es/preguntas/?colectivo=<colectivo>`. `FaqPage.vue` lee `colectivo` y `tema` de la URL, los aplica al cargar y los reescribe al cambiar los filtros; el enlace es compartible. Las páginas `/es/<colectivo>/` siguen accesibles por URL, pero ya no se enlazan.

## Identidad visual y mejoras recientes (diciembre 2026)

- **Logo**: `src/components/layout/BrandMark.vue` (libro sobre degradado con acento ámbar) usado en cabecera y pie; `public/favicon.svg` replica la marca y se enlaza con `%BASE_URL%` para funcionar bajo `/derechoseducativos/`.
- **Fecha de actualización**: la cabecera y el pie muestran `Actualizado DD/MM/AAAA` generado en build (`__BUILD_DATE__` en `vite.config.ts`, declarado en `src/env.d.ts`).
- **Compartir**: cada FAQ abierta tiene botones de WhatsApp, Telegram, Facebook, Instagram (menú nativo del móvil) y copiar enlace; la URL directa `?faq=<id>` abre la pregunta y baja hasta ella descontando la cabecera fija.
- **Portada**: botones claros por colectivo (Alumnado, Familias, Profesorado) antes del resto de acciones, con diseño responsive (botones a ancho completo en móvil).
- **Navegación**: abrir o cerrar una pregunta ya no desplaza la página al inicio; los filtros de la URL se mantienen sincronizados.
- **Móvil**: cabecera, menú móvil, portada y FAQ revisados para pantallas de 390 px.

## Valenciano: en construcción

Decisión tomada el 6 de diciembre de 2026: se aparca el valencià sin borrar nada.

- Las rutas `/va` y `/va/:pathMatch(.*)*` redirigen a `src/pages/EnConstruccionPage.vue` (aviso + CTA a castellano).
- `src/i18n/index.ts` fuerza siempre `'es'`; se ignora `localStorage` (`ode-lang`).
- `AppHeader.vue` y `AppFooter.vue` ya no tienen selector de idioma ni enlaces a `/va/`.
- `scripts/generate-search-index.js` solo indexa `['es']`.
- El contenido de `content/va/` (6 artículos y sus FAQ) se conserva sin publicar ni indexar.
- `src/i18n/va.ts` sigue sincronizado con `es.ts` (sección `construction` incluida).

Para reactivarlo: restaurar las rutas `/va/*` en `src/router/index.ts`, devolver `detectInitialLang()` a su lógica de preferencia, reponer el selector en la cabecera, añadir `'va'` a `IDIOMAS_PUBLICADOS` y revisar la vigencia de todo el contenido valenciano antes de publicarlo.

## Correcciones de vigencia verificadas

- **Decreto 39/2008 CV** (convivencia): `derogada`. Sustituido por el Decreto 195/2022 y, desde el 7 de enero de 2026, por el **Decreto 193/2025 CV**, que es el texto vigente. Las FAQ y los artículos que lo citaban se migraron a `DECRETO-193-2025-CV` y llevan aviso de actualización normativa.
- **RD 1105/2014** (currículo básico ESO y Bachillerato): `derogada` por el RD 217/2022 (ESO) y el RD 243/2022 (Bachillerato).
- **RD 984/2021**: deliberadamente fuera del catálogo, porque aparece derogado por los reales decretos de currículo vigentes.
- Fichas nuevas verificadas: `RD-217-2022`, `RD-243-2022`, `RD-95-2022`, `RD-157-2022`, `RD-659-2023`, `LOPIVI-2021`, `LPAC-2015`, `CP-1995`, `LEY-15-2022`, `DECRETO-104-2018-CV`, `DECRETO-107-2022-CV`, `DECRETO-108-2022-CV`, `DECRETO-193-2025-CV`.

Las URL del DOGV se resolvieron con el patrón ELI (`https://dogv.gva.es/es/eli/es-vc/d/AAAA/MM/DD/NNN`) y, para el Decreto 193/2025, con el PDF oficial `https://dogv.gva.es/datos/2025/12/17/pdf/2025_50344_es.pdf`.

## Verificación antes de dar algo por cerrado

```bash
npm run validate       # esquemas y referencias cruzadas
npm run search-index   # regenera public/search-index.json
npm run check-links    # comprueba que las URL responden (no modifica archivos)
npm run build          # vue-tsc + vite build
```

Estado en la última pasada: 0 errores y 0 advertencias en la validación, índice de 114 entradas sin artículos ni `/va/`, build correcto. `check-links` no se repitió porque no se añadieron URLs nuevas. Todo está publicado en `main` y desplegado automáticamente por GitHub Actions.

## Pendientes conocidos

1. **Contenido archivado**: decidir si los artículos Markdown se conservan como borradores editoriales o se eliminan del repositorio.
2. **Valenciano**: revisar fuentes y vigencia antes de reactivar la versión; sus artículos tampoco se publican.
3. **Boletín mensual**: sigue sin contenido real y no se indexa.
4. **Fase 9**: auditoría de accesibilidad, metadatos SEO por página y pruebas automatizadas (hoy no hay tests).
5. **Despliegue**: repositorio y Pages activos. Pendiente revisar las páginas internas en producción y valorar un dominio propio; tras un push, Pages puede tardar un par de minutos en propagar la versión nueva.

## Arquitectura rápida

- `src/router/index.ts` — rutas `/es/*` + catch-all de construcción para `/va/*`. La raíz redirige a `/es/`.
- `src/composables/useContent.ts` — carga legislación, categorías, FAQ y artículos con `import.meta.glob` (sin fetch salvo el índice de búsqueda).
- `src/components/cards/LegislacionCard.vue` — tarjeta con píldoras de estado y tipo; las píldoras llevan `flex-shrink-0` para que el texto largo no se solape.
- `src/pages/EnConstruccionPage.vue` — aviso de valenciano en construcción.
- `src/utils/faqIcons.ts` — iconos y colores por temática de FAQ (Line Awesome).
- `src/utils/icons.ts` — capa de 43 iconos de Line Awesome con los nombres anteriores de Lucide.
- El render de Markdown de artículos (`:::legal`, `:::interpretation`, `:::recommendation`, `:::pending`) ya no forma parte de la web: `src/pages/ArticuloPage.vue` se eliminó con la sección de artículos.
- `src/types/index.ts` — tipos del dominio; si se toca, actualizar todos los consumidores.
- `src/components/layout/BrandMark.vue` — logo vectorial reutilizable (cabecera y pie); `public/favicon.svg` replica la marca.
- `src/pages/FaqPage.vue` — filtros sincronizados con la URL (`?colectivo=`, `?tema=`) y bloque «Base normativa» con enlace oficial y a la ficha.
- `content/shared/legislation/` — fichas JSON compartidas por idioma.
