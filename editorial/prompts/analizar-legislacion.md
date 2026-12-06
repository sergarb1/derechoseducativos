# Prompt: Analizar legislación

## Propósito
Extraer información estructurada de un documento legislativo para crear o actualizar una ficha en `content/shared/legislation/`.

## Instrucciones para la IA

Vas a analizar el documento oficial que se adjunta o se enlaza a continuación.

**Requisitos obligatorios:**

1. Identifica los siguientes datos y preséntales en formato JSON compatible con el esquema `DocumentoLegislativo`:
   - `id`: identificador único propuesto (ej. `DECRETO-39-2008-CV`)
   - `titulo`: título oficial completo, sin abreviar
   - `numero`: número o referencia oficial
   - `fecha`: fecha de aprobación o firma (YYYY-MM-DD)
   - `organismo`: organismo emisor (BOE, DOGV, Conselleria, etc.)
   - `tipo`: tipo de disposición (ley-organica, decreto-autonomico, orden, etc.)
   - `ambito`: estatal o autonomico
   - `tematicas`: lista de temas que aborda (máximo 5, en minúsculas con guiones)
   - `colectivos`: alumnado, familias y/o profesorado afectados
   - `fechaPublicacion`: fecha de publicación en el boletín oficial (YYYY-MM-DD)
   - `fechaVigencia`: si consta expresamente en el documento (YYYY-MM-DD)
   - `estado`: estado documental (ver valores posibles abajo)
   - `urlOficial`: URL del documento en la fuente oficial
   - `fechaUltimaComprobacion`: fecha de hoy (YYYY-MM-DD)

2. Para el campo `estado`, usa **únicamente** uno de estos valores:
   - `vigente-verificada`: si puedes confirmar que está vigente
   - `modificada`: si ha sido modificada pero sigue vigente
   - `derogada`: si ha sido derogada expresamente
   - `sin-vigencia`: si ha perdido efectos por otra razón
   - `pendiente-comprobacion`: si no puedes confirmar el estado actual

   **Si no puedes verificar el estado actual con certeza, usa `pendiente-comprobacion`.**

3. En `observacionesEditoriales` incluye:
   - Qué regula o modifica este documento
   - Si hay textos consolidados o modificaciones conocidas
   - Cualquier advertencia sobre limitaciones de la información

**Restricciones:**

- No inventes artículos, números, fechas ni plazos.
- No afirmes que un documento está vigente si no tienes evidencia reciente.
- Si hay incertidumbre, indícala explícitamente en `observacionesEditoriales`.
- No incluyas interpretación jurídica en la ficha: solo datos objetivos del documento.

## Documento a analizar

[PEGAR AQUÍ EL TEXTO O LA URL DEL DOCUMENTO OFICIAL]
