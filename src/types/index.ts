// ============================================================
// TIPOS CENTRALES DEL OBSERVATORIO DE DERECHOS EDUCATIVOS
// ============================================================

// --- Idiomas soportados ---

export type Lang = 'es' | 'va'

// --- Colectivos destinatarios ---

export type Colectivo = 'alumnado' | 'familias' | 'profesorado'

// --- Estado de un documento legislativo ---

export type EstadoLegislativo =
  | 'vigente-verificada'
  | 'modificada'
  | 'derogada'
  | 'sin-vigencia'
  | 'pendiente-comprobacion'

// --- Tipo de disposición ---

export type TipoDisposicion =
  | 'ley-organica'
  | 'ley-ordinaria'
  | 'real-decreto'
  | 'decreto-autonomico'
  | 'orden'
  | 'resolucion'
  | 'instruccion'
  | 'circular'
  | 'protocolo'
  | 'jurisprudencia'
  | 'informe-institucional'

// --- Ámbito territorial ---

export type AmbitoTerritorial = 'estatal' | 'autonomico' | 'europeo'

// --- Organismos emisores ---

export type Organismo =
  | 'BOE'
  | 'DOGV'
  | 'Generalitat Valenciana'
  | 'Conselleria Educació'
  | 'Síndic de Greuges'
  | 'AEPD'
  | 'CENDOJ'
  | 'Ministerio de Educación'
  | string  // para organismos no previstos

// --- Documento legislativo (ficha jurídica compartida entre idiomas) ---

export interface DocumentoLegislativo {
  id: string
  titulo: string
  numero?: string
  fecha: string                        // ISO 8601: YYYY-MM-DD
  organismo: Organismo
  tipo: TipoDisposicion
  ambito: AmbitoTerritorial
  tematicas: string[]
  colectivos: Colectivo[]
  fechaPublicacion: string             // ISO 8601
  fechaVigencia?: string               // ISO 8601, si consta
  fechaModificacion?: string           // ISO 8601, si consta
  fechaDerogacion?: string             // ISO 8601, si consta
  estado: EstadoLegislativo
  urlOficial: string
  fechaUltimaComprobacion: string      // ISO 8601
  textoConsolidadoUrl?: string
  observacionesEditoriales?: string
}

// --- Fuente normativa referenciada en un artículo ---

export interface FuenteNormativa {
  documentoId: string
  articulos?: string[]                 // e.g. ["Art. 2", "Art. 15.3"]
  cita?: string                        // cita textual si procede
  nota?: string                        // nota editorial sobre la referencia
}

// --- Metadatos de un artículo divulgativo ---

export type EstadoArticulo = 'publicado' | 'borrador' | 'revision' | 'archivado'

export interface ArticuloMeta {
  id: string
  slug: string
  titulo: string
  subtitulo?: string
  lang: Lang
  slugEquivalente?: string             // slug del artículo equivalente en el otro idioma
  fechaPublicacion: string             // ISO 8601
  fechaRevision: string                // ISO 8601
  autoriaEditorial: string
  estado: EstadoArticulo
  categorias: string[]
  colectivos: Colectivo[]
  resumen: string
  imagenPortada?: string
  fuentesNormativas: FuenteNormativa[]
  documentosRelacionados?: string[]    // IDs de DocumentoLegislativo
  articulosRelacionados?: string[]     // IDs de otros artículos
  esContenidoDemostracion?: boolean    // true si es contenido de ejemplo
}

// --- Pregunta frecuente ---

export interface PreguntaFrecuente {
  id: string
  pregunta: string
  respuestaBreve: string
  explicacionAmpliada: string
  referencias: FuenteNormativa[]
  articulosRelacionados: string[]
  fechaRevision: string
  lang: Lang
  colectivos: Colectivo[]
  categorias: string[]
  esContenidoDemostracion?: boolean
}

// --- Boletín mensual ---

export interface SeccionBoletin {
  titulo: string
  contenido: string
  articulosRelacionados?: string[]
}

export interface Boletin {
  id: string
  mes: number                          // 1-12
  anio: number
  titulo: string
  resumenEditorial: string
  secciones: SeccionBoletin[]
  articulosDestacados: string[]
  fuentesOficiales: FuenteNormativa[]
  fechaPublicacion: string
  lang: Lang
}

// --- Publicación visual (carrusel/infografía) ---

export type FormatoVisual = '1080x1080' | '1080x1350' | '1080x1920'
export type TipoTarjeta =
  | 'derecho-explicado'
  | 'pregunta-frecuente'
  | 'novedad-normativa'
  | 'procedimiento'
  | 'consejo-practico'
  | 'resumen-ley'
  | 'mito-realidad'

export interface TarjetaVisual {
  orden: number
  titulo: string
  cuerpo: string
  nota?: string                        // pie o nota al pie de la tarjeta
  colorFondo?: string
}

export interface PublicacionVisual {
  id: string
  slug: string
  titulo: string
  descripcion: string
  tipo: TipoTarjeta
  formato: FormatoVisual
  tarjetas: TarjetaVisual[]
  colectivos: Colectivo[]
  categorias: string[]
  fuentesRelacionadas: FuenteNormativa[]
  articulosRelacionados: string[]
  fechaPublicacion: string
  lang: Lang
  esContenidoDemostracion?: boolean
}

// --- Categoría temática ---

export interface Categoria {
  id: string
  slug: string
  nombreEs: string
  nombreVa: string
  descripcionEs?: string
  descripcionVa?: string
  colectivos: Colectivo[]
  icono?: string
}

// --- Resultado de búsqueda ---

export type TipoResultado = 'articulo' | 'faq' | 'legislacion' | 'boletin' | 'publicacion'

export interface ResultadoBusqueda {
  id: string
  tipo: TipoResultado
  titulo: string
  resumen: string
  url: string
  colectivos: Colectivo[]
  categorias: string[]
  fecha?: string
  lang: Lang
  puntuacion?: number
}

// --- Entrada del índice de búsqueda (generado por script) ---

export interface IndiceEntrada {
  id: string
  tipo: TipoResultado
  titulo: string
  contenido: string                    // texto plano para indexar
  url: string
  colectivos: Colectivo[]
  categorias: string[]
  fecha?: string
  lang: Lang
}
