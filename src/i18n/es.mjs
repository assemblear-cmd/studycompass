// Spanish (default language, served at /). Programme texts live in src/data/programs.mjs.

export default {
  code: 'es',
  htmlLang: 'es-CL',
  ogLocale: 'es_CL',
  home: '/',
  open: '/abiertas/',
  // [initial, short, long]
  months: [
    ['E', 'ene', 'enero'], ['F', 'feb', 'febrero'], ['M', 'mar', 'marzo'], ['A', 'abr', 'abril'],
    ['M', 'may', 'mayo'], ['J', 'jun', 'junio'], ['J', 'jul', 'julio'], ['A', 'ago', 'agosto'],
    ['S', 'sep', 'septiembre'], ['O', 'oct', 'octubre'], ['N', 'nov', 'noviembre'], ['D', 'dic', 'diciembre'],
  ],
  allYear: 'todo el año',

  // Search titles put the topic first and the site name last; keep them under 65 characters.
  title: 'Becas para estudiar en el extranjero desde Chile — StudyCompass',
  description:
    'Becas y guías para estudiar en el extranjero desde Chile: quién financia, qué cubre, cuándo abre cada convocatoria y cómo postular a la universidad y a la beca.',
  ogAlt: 'StudyCompass: becas y grants internacionales para postular desde Chile',
  skip: 'Saltar al contenido',
  navLabel: 'Principal',
  langLabel: 'Idioma',
  nav: { becas: 'Becas', guides: 'Guías', how: 'Cómo funciona', prep: 'Antes de postular', faq: 'Preguntas' },
  footerLabel: 'Secciones del sitio',
  openNow: 'Postulaciones abiertas',

  h1: 'Becas y grants para estudiar en el extranjero desde Chile',
  intro: 'Quién financia, qué cubre, en qué meses suele abrir la convocatoria y dónde postular oficialmente.',
  // Accepts [text](target) links, see src/guides/index.mjs.
  start:
    '¿Recién empiezas? Lee cómo [estudiar en el extranjero](guide:study-abroad), cómo [postular a una universidad](guide:admission) y cómo [conseguir una beca](guide:how-to-scholarship).',

  catalogueTitle: 'Becas',
  catalogueIntro:
    'La franja de meses muestra cuándo suele recibir postulaciones cada programa. Las fechas exactas cambian cada año: confírmalas siempre en el sitio oficial antes de postular.',
  filters: { level: 'Nivel', country: 'País', funding: 'Cobertura', language: 'Idioma de enseñanza' },
  all: 'Todos',
  levels: {
    pregrado: 'Pregrado',
    magister: 'Magíster',
    doctorado: 'Doctorado',
    investigacion: 'Postdoc e investigación',
    intercambio: 'Intercambio y estadías cortas',
    idioma: 'Cursos de idioma',
  },
  fundings: { completa: 'Completa', parcial: 'Parcial', variable: 'Variable' },
  languages: {
    en: 'Inglés', es: 'Español', fr: 'Francés', de: 'Alemán', ja: 'Japonés', ko: 'Coreano', zh: 'Chino', tr: 'Turco',
    varios: 'Según el programa',
  },
  countries: {
    us: 'Estados Unidos', ca: 'Canadá', uk: 'Reino Unido', de: 'Alemania', fr: 'Francia', es: 'España', ch: 'Suiza',
    hu: 'Hungría', eu: 'Unión Europea', tr: 'Turquía', jp: 'Japón', kr: 'Corea del Sur', cn: 'China', au: 'Australia',
    varios: 'Varios destinos',
  },
  count: 'Programas: {n} de {total}',
  legendOpen: 'Suele abrir',
  legendNow: 'Mes actual',
  showAll: 'Ver los {total} programas',
  empty: 'Ningún programa coincide con esos filtros.',
  reset: 'Quitar filtros',
  reviewed: 'Última revisión de las fichas:',
  reviewedLabel: 'diciembre de 2026',

  coverage: 'Cobertura',
  note: 'Ten en cuenta',
  teaching: 'Idioma de enseñanza',
  usuallyOpens: 'Suele abrir',
  openAllYear: 'Postulación abierta todo el año',
  openThisMonth: 'Suele estar abierta este mes',
  official: 'Sitio oficial',
  officialSr: ' de {name} (se abre en una pestaña nueva)',

  openTitle: 'Becas con postulaciones abiertas este mes — StudyCompass',
  openDescription: 'Becas y grants internacionales que suelen recibir postulaciones este mes, con filtros por nivel, país, cobertura e idioma de enseñanza.',
  openH1: 'Becas con postulaciones abiertas este mes',
  openIntro:
    'Programas que suelen recibir postulaciones este mes. Las fechas exactas cambian cada año: confírmalas en el sitio oficial antes de postular.',
  openNoscript: 'Sin JavaScript se muestran todos los programas; la franja de meses indica cuándo suele abrir cada uno.',
  openEmpty: 'Ningún programa abierto este mes coincide con esos filtros.',
  allPrograms: 'Ver todos los programas',

  // Guides (src/guides/)
  guidesTitle: 'Guías',
  guidesIntro:
    'Lo que conviene saber antes de elegir una beca: cómo estudiar en el extranjero, cómo postular a una universidad, dónde se estudia gratis y cómo conseguir financiamiento.',
  crumbsLabel: 'Ruta de navegación',
  crumbHome: 'Inicio',
  tocTitle: 'En esta guía',
  updated: 'Actualizada:',
  guideFaqTitle: 'Preguntas frecuentes',
  sourcesTitle: 'Fuentes oficiales',
  sourcesIntro: 'Las cifras y fechas de esta guía se revisaron en estas páginas. Cambian cada año: confírmalas antes de decidir.',
  moreGuides: 'Más guías',
  seeInCatalogue: 'Ver estos {n} programas en el catálogo, con filtros',
  newTab: ' (se abre en una pestaña nueva)',

  howTitle: 'Cómo funciona',
  steps: [
    [
      'Filtra por nivel y destino',
      'Elige si buscas pregrado, magíster, doctorado o financiamiento para investigar, y hacia dónde quieres ir.',
    ],
    [
      'Compara cobertura y calendario',
      'Revisa qué paga cada programa y en qué meses suele abrir, para ordenar tus postulaciones con tiempo.',
    ],
    [
      'Postula en la fuente oficial',
      'Cada ficha enlaza al sitio de la institución que entrega la beca. Ahí están las bases, los formularios y las fechas vigentes.',
    ],
  ],
  prepTitle: 'Antes de postular',
  prepIntro:
    'Casi todas las becas piden estos documentos, y reunirlos toma más tiempo que llenar el formulario. Empieza entre 12 y 18 meses antes de la fecha en que quieres partir.',
  checklist: [
    ['Pasaporte vigente', 'Con vigencia que cubra todo el período de estudios. Si está por vencer, renuévalo antes de postular.'],
    [
      'Título y concentración de notas',
      'Muchas convocatorias piden copias legalizadas o apostilladas y, a veces, traducción oficial.',
    ],
    [
      'Certificado de idioma',
      'IELTS o TOEFL para inglés; DELF/DALF, TestDaF, JLPT o TOPIK según el destino. Los cupos de examen se agotan: resérvalo con meses de margen.',
    ],
    [
      'Cartas de recomendación',
      'Dos o tres, académicas o laborales. Avisa a quienes te recomiendan con al menos un mes de anticipación.',
    ],
    [
      'Carta de motivación y ensayos',
      'Qué quieres estudiar, por qué en ese lugar y qué harás con ello. Es lo que más pesa cuando los puntajes son parecidos.',
    ],
    [
      'Currículum actualizado',
      'Una o dos páginas, con logros concretos. Algunos programas exigen un formato propio.',
    ],
    [
      'Propuesta de investigación',
      'Para doctorado y estadías de investigación. Varios programas piden además contacto previo con un profesor guía.',
    ],
    [
      'Admisión a la universidad',
      'Algunas becas exigen postular en paralelo al programa de estudios, o tener ya una carta de aceptación.',
    ],
  ],
  faqTitle: 'Preguntas',
  faq: [
    {
      q: '¿Puedo postular a estas becas viviendo en Chile?',
      a: [
        'Sí. Todas las fichas corresponden a programas que aceptan postulaciones desde Chile. La mayoría se tramita en línea; algunas pasan por la embajada del país de destino o por AGCID, y unas pocas las presenta la universidad que te recibe.',
      ],
    },
    {
      q: '¿Qué diferencia hay entre una beca y un grant?',
      a: [
        'Una beca financia tus estudios: el arancel, la mantención o ambos. Un grant es un fondo para un proyecto o una estadía de investigación, y suele estar dirigido a personas que ya tienen un posgrado. Las Marie Skłodowska-Curie o la Humboldt funcionan así.',
      ],
    },
    {
      q: '¿Una beca «completa» lo paga todo?',
      a: [
        'No siempre. Aquí llamamos completa a la que cubre arancel y mantención. Aun así pueden quedar fuera los pasajes, la visa, el seguro o los gastos de instalación.',
        'Revisa el detalle de cobertura en las bases de cada convocatoria antes de armar tu presupuesto.',
      ],
    },
    {
      q: '¿Necesito un certificado de idioma?',
      a: [
        'Casi siempre. Los programas en inglés piden IELTS o TOEFL, con puntajes mínimos que fija la beca o la universidad.',
        'Algunos gobiernos incluyen un año de idioma antes de los estudios: Corea del Sur y Turquía en todos los niveles, y Japón en pregrado.',
      ],
    },
    {
      q: '¿Tendré que volver a Chile al terminar?',
      a: [
        'Varias becas lo exigen. Chevening y Fulbright piden volver por dos años. Becas Chile exige regresar y permanecer en el país el doble del tiempo que duró la beca, o el mismo tiempo si te instalas fuera de la Región Metropolitana.',
      ],
    },
    {
      q: '¿Con cuánta anticipación debo prepararme?',
      a: [
        'Entre 12 y 18 meses. Las convocatorias suelen cerrar muchos meses antes del inicio de clases, y los exámenes de idioma, las cartas de recomendación y las legalizaciones toman tiempo.',
      ],
    },
    {
      q: '¿StudyCompass entrega becas o cobra por postular?',
      a: [
        'No. StudyCompass es una guía informativa e independiente: no otorga becas, no cobra y no tramita postulaciones. Todo se hace directamente con la institución que financia.',
        'Desconfía de cualquier intermediario que te cobre por «asegurarte» un cupo.',
      ],
    },
  ],
  contact: '¿Falta una beca o encontraste un dato desactualizado? Escríbenos a',
  analyticsNote:
    'Este sitio usa Google Analytics para contar visitas de forma agregada, con cookies propias y sin publicidad. No se mide a quienes activan Global Privacy Control o «No rastrear» en su navegador.',
  legal:
    'StudyCompass no otorga becas ni gestiona postulaciones, y no está afiliada a los gobiernos, universidades ni fundaciones mencionadas. Los nombres de los programas pertenecen a sus respectivos titulares. La información es referencial: verifica requisitos y plazos en la fuente oficial.',
  itemListName: 'Becas y grants internacionales para postular desde Chile',

  notFoundTitle: 'Página no encontrada — StudyCompass',
  notFoundH1: 'Página no encontrada',
  notFoundText: 'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
  notFoundBack: 'Volver al inicio',
};
