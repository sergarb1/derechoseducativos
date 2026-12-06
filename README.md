# Derechos educativos - Comunidad Valenciana

**Conocer los derechos. Comprender la normativa. Saber cómo actuar.**

Observatorio independiente que recopila, explica y difunde los derechos, obligaciones, procedimientos y normativa del sistema educativo valenciano para alumnado, familias y profesorado.

**Web:** https://sergarb1.github.io/derechoseducativos/
**Repositorio:** https://github.com/sergarb1/derechoseducativos

---

## Puesta en marcha

```bash
npm install
npm run dev
# → http://localhost:5173/derechoseducativos/
```

## Navegación

Las entradas **Alumnado**, **Familias** y **Profesorado** abren directamente la lista de preguntas frecuentes filtrada por colectivo (`/es/preguntas/?colectivo=alumnado`). El filtro queda reflejado en la URL (`colectivo` y `tema`), de modo que se puede compartir o recargar sin perderlo. El logo es un componente vectorial (`src/components/layout/BrandMark.vue`) y el favicon está en `public/favicon.svg`.

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run preview` | Vista previa del build |
| `npm run validate` | Valida todos los contenidos |
| `npm run search-index` | Genera el índice de búsqueda |
| `npm run check-links -- --dry-run` | Lista URLs sin verificarlas |
| `npm run check-links` | Verifica que las URLs responden |
| `npm run type-check` | Comprueba tipos TypeScript |

## Publicar contenido

1. Las preguntas frecuentes se editan en `content/es/faq/*.json` (y su equivalente en `content/va/faq/`). Cada pregunta debe incluir su referencia normativa.
2. Los documentos legislativos se añaden como fichas JSON en `content/shared/legislation/`.
3. Ejecuta `npm run validate` para comprobar esquemas y referencias cruzadas.
4. Ejecuta `npm run search-index` para actualizar el índice de búsqueda.
5. Haz commit y push a `main`. El despliegue en GitHub Pages es automático.

> Los artículos Markdown de `content/*/articles/` se conservan archivados: ya no se publican ni se indexan en la web.

## Estructura del contenido

```
content/
├── shared/
│   ├── legislation/   Fichas JSON de documentos normativos (compartidas entre idiomas)
│   ├── categories/    Categorías temáticas
│   └── sources/       Fuentes institucionales
├── es/
│   ├── articles/      Artículos Markdown archivados (no se publican)
│   ├── faq/           Preguntas frecuentes JSON
│   ├── newsletters/   Boletines mensuales
│   ├── protocols/     Protocolos de actuación
│   └── social/        Publicaciones visuales (sección retirada)
└── va/
    └── ...            Equivalentes en valenciano
```

## Principios editoriales

- Ninguna publicación sin fuente verificada.
- Ninguna fuente sin comprobar.
- Ninguna interpretación presentada como ley.
- Nunca inventar artículos, plazos, procedimientos u organismos.

## Tecnología

Vue 3 · TypeScript · Vite · Tailwind CSS · Vue Router · Line Awesome (Icons8)

Estático, sin servidor, sin base de datos.

## Despliegue

Cada push a `main` lanza `.github/workflows/deploy.yml`: valida contenidos, regenera el índice de búsqueda, comprueba tipos, construye con Vite y publica en **GitHub Pages** (origen *GitHub Actions*).

| Recurso | URL |
|---------|-----|
| Web | https://sergarb1.github.io/derechoseducativos/ |
| Repositorio | https://github.com/sergarb1/derechoseducativos |

La ruta base de Vite (`base: '/derechoseducativos/'`) debe coincidir con el nombre del repositorio.

## Fases

Ver `AGENTS.md` para el plan de desarrollo por fases.
