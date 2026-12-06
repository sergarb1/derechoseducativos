// Traduccions en valencià
import type { Translations } from './es'

export const va: Translations = {
  lang: 'va',
  dir: 'ltr',

  // Identitat
  site: {
    name: 'Observatori de Drets Educatius',
    shortName: 'Observatori',
    region: 'Comunitat Valenciana',
    tagline: 'Conèixer els drets. Comprendre la normativa. Saber com actuar.',
    description:
      'Recopilem, expliquem i difusem els drets, obligacions i normativa del sistema educatiu valencià per a l\'alumnat, les famílies i el professorat.',
  },

  // Navegació principal
  nav: {
    home: 'Inici',
    students: 'Alumnat',
    families: 'Famílies',
    teachers: 'Professorat',
    legislation: 'Legislació',
    faq: 'Preguntes freqüents',
    visual: 'Publicacions visuals',
    newsletter: 'Resum mensual',
    about: 'Sobre l\'observatori',
    search: 'Cercar',
    openMenu: 'Obrir menú',
    closeMenu: 'Tancar menú',
    skipToContent: 'Saltar al contingut principal',
    langSwitch: 'Castellano',
  },

  // Avís d'idioma en construcció
  construction: {
    badge: 'Valencià en construcció',
    title: 'La versió en valencià està en construcció',
    description:
      'Estem revisant i verificant els continguts en valencià abans de publicar-los. Mentre tant, tota la informació està disponible en castellà.',
    note:
      'No publicarem la versió en valencià fins a comprovar les fonts i la vigència de la normativa citada. El contingut ja redactat no s\'ha eliminat: queda fora de la navegació pública fins a completar aquesta revisió.',
    cta: 'Anar a la versió en castellà',
  },

  // Col·lectius
  colectivos: {
    alumnado: 'Alumnat',
    familias: 'Famílies',
    profesorado: 'Professorat',
  },

  // Pàgina d'inici
  home: {
    hero: {
      heading: 'Conèixer els teus drets és el primer pas per a poder exercir-los',
      sub: 'La legislació educativa ha de ser comprensible per a les persones a qui afecta.',
      cta: 'Explorar l\'observatori',
    },
    sections: {
      latestArticles: 'Darrers articles',
      featuredRights: 'Drets destacats',
      legislationUpdates: 'Novetats legislatives',
      latestNewsletter: 'Darrer resum mensual',
      visualPubs: 'Publicacions visuals',
      faq: 'Preguntes freqüents',
      audiences: 'A qui va dirigit?',
    },
    audienceCards: {
      alumnado: {
        title: 'Alumnat',
        desc: 'Drets a l\'aula, qualificacions, convivència i participació.',
      },
      familias: {
        title: 'Famílies',
        desc: 'Informació acadèmica, reclamacions, accidents i escolarització.',
      },
      profesorado: {
        title: 'Professorat',
        desc: 'Drets professionals, protecció jurídica i procediments.',
      },
    },
    seeAll: 'Veure tots',
    readMore: 'Llegir article',
  },

  // Articles
  articles: {
    publishedOn: 'Publicat el',
    reviewedOn: 'Revisat el',
    by: 'Per',
    sources: 'Fonts normatives',
    related: 'Articles relacionats',
    relatedDocs: 'Documentació relacionada',
    disclaimer:
      'Aquest article és divulgatiu. No constitueix assessorament jurídic individualitzat. Consulta les fonts oficials per a verificar la informació.',
    demoWarning:
      '⚠ Aquest contingut és un exemple de demostració. No correspon a legislació real.',
    legalBox: 'Què diu la legislació',
    interpretationBox: 'Interpretació',
    recommendationBox: 'Recomanació pràctica',
    pendingBox: 'Informació pendent de verificació',
  },

  // Legislació
  legislation: {
    title: 'Biblioteca legislativa',
    description:
      'Catàleg documental de normativa aplicable al sistema educatiu valencià.',
    filters: {
      all: 'Tots',
      type: 'Tipus de disposició',
      organismo: 'Organisme',
      colectivo: 'Col·lectiu',
      tematica: 'Temàtica',
      estado: 'Estat',
    },
    estados: {
      'vigente-verificada': 'Vigent',
      modificada: 'Modificada',
      derogada: 'Derogada',
      'sin-vigencia': 'Sense vigència',
      'pendiente-comprobacion': 'Pendent de comprovació',
    },
    tipos: {
      'ley-organica': 'Llei orgànica',
      'ley-ordinaria': 'Llei ordinària',
      'real-decreto': 'Reial decret',
      'decreto-autonomico': 'Decret autonòmic',
      orden: 'Ordre',
      resolucion: 'Resolució',
      instruccion: 'Instrucció',
      circular: 'Circular',
      protocolo: 'Protocol',
      jurisprudencia: 'Jurisprudència',
      'informe-institucional': 'Informe institucional',
    },
    tematicas: {
      'acoso-escolar': 'Assetjament escolar',
      'atencion-diversidad': 'Atenció a la diversitat',
      convivencia: 'Convivència escolar',
      'derechos-digitales': 'Drets digitals',
      'derechos-educativos': 'Drets educatius',
      'derechos-y-deberes': 'Drets i deures',
      escolarizacion: 'Escolarització i admissió',
      evaluacion: 'Avaluació i qualificacions',
      'formacion-profesional': 'Formació Professional',
      inclusion: 'Inclusió educativa',
      'marco-general': 'Marc general',
      'organizacion-centros': 'Organització de centres',
      participacion: 'Participació',
      'proteccion-datos': 'Protecció de dades',
      'proteccion-juridica': 'Protecció jurídica',
      protocolos: 'Protocols',
      reclamaciones: 'Reclamacions',
    },
    card: {
      officialUrl: 'Document oficial',
      lastChecked: 'Darrera comprovació',
      effectiveDate: 'Entrada en vigor',
      editorialNote: 'Nota editorial',
      usedInArticles: 'Referenciat en',
    },
    noResults: 'No s\'han trobat documents amb aquests filtres.',
  },

  // FAQ
  faq: {
    title: 'Preguntes freqüents',
    description: 'Respostes a dubtes habituals sobre drets i procediments educatius.',
    readMore: 'Ampliar resposta',
    collapse: 'Tancar',
    noResults: 'No s\'han trobat preguntes amb aquest criteri.',
    reviewedOn: 'Revisat el',
  },

  // Cercador
  search: {
    placeholder: 'Puc reclamar una nota? Què és l\'assetjament escolar?',
    label: 'Cercar a l\'observatori',
    results: 'Resultats',
    noResults: 'No s\'han trobat resultats per a',
    types: {
      articulo: 'Article',
      faq: 'Pregunta',
      legislacion: 'Legislació',
      boletin: 'Butlletí',
      publicacion: 'Publicació visual',
    },
  },

  // Butlletí
  newsletter: {
    title: 'Resum mensual',
    description: 'Novetats legislatives i continguts destacats de l\'observatori.',
    issue: 'Número',
    print: 'Imprimir',
    exportPdf: 'Exportar PDF',
  },

  // Publicacions visuals
  visual: {
    title: 'Publicacions visuals',
    description: 'Targetes i infografies de divulgació per a compartir.',
    prev: 'Anterior',
    next: 'Següent',
    exportPng: 'Exportar PNG',
    shareLink: 'Copiar enllaç',
    linkCopied: 'Enllaç copiat',
    slide: 'Diapositiva',
    of: 'de',
  },

  // Peu de pàgina
  footer: {
    methodology: 'Metodologia',
    sources: 'Fonts',
    contact: 'Contacte',
    legal: 'Avís legal',
    privacy: 'Privacitat',
    independence: 'Observatori independent. No afiliat a cap administració pública.',
    noLegal:
      'La informació publicada és divulgativa. No constitueix assessorament jurídic. Verifica sempre les fonts oficials.',
    rights: '© Observatori de Drets Educatius CV',
  },

  // Accessibilitat i estats genèrics
  common: {
    loading: 'Carregant…',
    error: 'Error en carregar el contingut.',
    backToTop: 'Tornar amunt',
    close: 'Tancar',
    open: 'Obrir',
    viewMore: 'Veure més',
    viewLess: 'Veure menys',
    updatedOn: 'Actualitzat el',
    noContent: 'No hi ha contingut disponible.',
    demoLabel: 'Contingut de demostració',
  },

  // Formulari de propostes
  proposals: {
    title: 'Proposa una pregunta o tema',
    description:
      'Pots enviar-nos una pregunta o suggerir-nos un tema. No inclogues dades personals, informació mèdica ni dades de menors.',
    fieldTopic: 'Tema o pregunta',
    fieldColectivo: 'A quin col·lectiu afecta',
    fieldDetails: 'Context addicional (opcional)',
    send: 'Preparar proposta',
    sendExplanation:
      'No hi ha cap servidor per a rebre missatges. Aquesta acció obrirà el teu client de correu amb la proposta redactada.',
    privacy:
      'No inclogues noms, centres, expedients ni dades personals. Les consultes individualitzades no poden rebre resposta.',
  },
}
