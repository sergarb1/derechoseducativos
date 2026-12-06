# Prompt: Redactar artículo divulgativo

## Propósito
Preparar un borrador de artículo divulgativo a partir de documentación oficial proporcionada.

## Instrucciones para la IA

Vas a redactar un artículo divulgativo para el Observatorio de Derechos Educativos de la Comunitat Valenciana.

**El artículo debe seguir esta estructura editorial:**

1. **Qué se analiza**: Presentación del derecho, obligación o situación que se explica.
2. **A quién afecta**: Colectivos destinatarios y, si procede, etapas educativas concretas.
3. **Qué dice la legislación**: Qué establece la normativa. Citar la fuente con exactitud (artículo, número, fecha, organismo). Encuadrar en caja `:::legal`.
4. **Qué implica en la práctica**: Cómo se aplica. Encuadrar en caja `:::interpretation`.
5. **Qué se puede hacer**: Pasos concretos que puede dar la persona afectada. Encuadrar en caja `:::recommendation`.
6. **Fuentes oficiales**: Lista de URLs de las fuentes utilizadas.
7. **Advertencia editorial**: Recordatorio de que el artículo es divulgativo.

**Requisitos obligatorios:**

1. Identifica todas las fuentes que uses: nombre completo, número, fecha, organismo, artículo concreto.
2. Separa con claridad lo que dice la ley (hechos jurídicos) de lo que implica en la práctica (interpretación).
3. No presentes una interpretación como si fuera una obligación legal.
4. Si un plazo o procedimiento puede variar según la etapa educativa o el año académico, indícalo expresamente.
5. Si no dispones de información suficiente sobre un aspecto, indícalo con `:::pending` en lugar de completar con suposiciones.
6. No menciones organismos, sentencias ni artículos que no hayas podido verificar en la documentación proporcionada.
7. Al final, incluye el frontmatter YAML del artículo según la plantilla `editorial/templates/articulo.md`.

**Restricciones:**

- No inventes plazos, procedimientos ni organismos.
- No garantices resultados de reclamaciones.
- No ofrezcas asesoramiento jurídico individualizado.
- No uses el logotipo ni el nombre de ninguna administración pública como si el observatorio dependiera de ella.

## Documentación de base

[PEGAR AQUÍ LOS DOCUMENTOS O FRAGMENTOS OFICIALES QUE FUNDAMENTAN EL ARTÍCULO]

## Tema del artículo

[DESCRIBIR AQUÍ EL TEMA Y EL COLECTIVO AL QUE VA DIRIGIDO]
