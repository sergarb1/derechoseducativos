# Observatorio de Derechos Educativos CV

**Conocer los derechos. Comprender la normativa. Saber cómo actuar.**

Observatorio independiente que recopila, explica y difunde los derechos, obligaciones, procedimientos y normativa del sistema educativo valenciano para alumnado, familias y profesorado.

---

## Puesta en marcha

```bash
npm install
npm run dev
# → http://localhost:5173/derechoseducativos/
```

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
│   ├── articles/      Artículos Markdown en castellano
│   ├── faq/           Preguntas frecuentes JSON
│   ├── newsletters/   Boletines mensuales
│   ├── protocols/     Protocolos de actuación
│   └── social/        Publicaciones visuales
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

Desplegado en **GitHub Pages** (estático, sin servidor, sin base de datos).

## Fases

Ver `AGENTS.md` para el plan de desarrollo por fases.
