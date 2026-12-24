// Spanish (default language, served at /). Programme texts live in src/data/programs.mjs.

export default {
  code: 'es',
  htmlLang: 'es',
  ogLocale: 'es_LA',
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
  title: 'Becas para estudiar en el extranjero — StudyCompass',
  description:
    'Becas y grants para estudiar en el extranjero desde cualquier país: elige tu país y tu nivel, y mira a cuáles puedes postular, qué cubren y cuándo abren.',
  ogAlt: 'StudyCompass: becas y grants para estudiar en el extranjero desde cualquier país',
  skip: 'Saltar al contenido',
  navLabel: 'Principal',
  langLabel: 'Idioma',
  nav: { becas: 'Becas', guides: 'Guías', how: 'Cómo funciona', prep: 'Antes de postular', faq: 'Preguntas' },
  footerLabel: 'Secciones del sitio',
  openNow: 'Postulaciones abiertas',

  h1: 'Becas y grants para estudiar en el extranjero, vivas donde vivas',
  intro:
    'Las oportunidades de estudio deberían estar al alcance de todas las personas. Dinos tu país y tu nivel de estudios y verás los programas a los que tú puedes postular: quién financia, qué cubre, cuándo abre y dónde se postula oficialmente. Es gratis y no hace falta registrarse.',
  // Accepts [text](target) links, see src/guides/index.mjs.
  start:
    '¿Es tu primera vez? Lee cómo [estudiar en el extranjero](guide:study-abroad), cómo [postular a una universidad](guide:admission) y cómo [conseguir una beca](guide:how-to-scholarship).',

  catalogueTitle: 'Becas',
  catalogueIntro:
    'La franja de meses muestra cuándo suele recibir postulaciones cada programa. Las fechas exactas cambian cada año: confírmalas siempre en el sitio oficial antes de postular.',
  filters: { level: 'Nivel de la beca', country: 'País de destino', funding: 'Cobertura', language: 'Idioma de enseñanza' },
  all: 'Todos',
  levels: {
    pregrado: 'Pregrado',
    magister: 'Magíster o maestría',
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
      'Dinos de dónde eres y qué estudias',
      'Con tu país y tu nivel, el catálogo muestra solo los programas a los que puedes postular. Después puedes filtrar por destino, cobertura e idioma.',
    ],
    [
      'Compara y sigue lo que te interesa',
      'Revisa qué paga cada programa y cuándo suele abrir, descarga el resumen de requisitos y sigue los que no quieras perder.',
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
      q: '¿Puedo postular desde mi país?',
      a: [
        'Depende del programa. Muchos aceptan postulantes de cualquier país; otros trabajan con una lista cerrada. Elige tu país al inicio de esta página y el catálogo dejará solo los que lo aceptan.',
        'Lo que cuenta suele ser la nacionalidad, no la dirección. Si son distintas, prueba con las dos.',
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
      q: '¿Tendré que volver a mi país al terminar?',
      a: [
        'Varias becas lo exigen. Chevening y Fulbright, por ejemplo, piden volver por dos años. Otras no ponen condiciones. El resumen de requisitos de cada programa lo indica.',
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
  itemListName: 'Becas y grants internacionales para estudiar en el extranjero',

  // Who may apply and what the visitor is looking for (src/match.js)
  stages: { school: 'Colegio o secundaria', bachelor: 'Pregrado o licenciatura', master: 'Magíster o maestría', phd: 'Doctorado' },
  interests: { scholarship: 'Becas', grant: 'Grants', exchange: 'Programas de intercambio', research: 'Investigación' },
  from: {
    title: 'Quién puede postular',
    all: 'personas de cualquier país',
    except: 'personas de cualquier país, excepto: {list}',
    only: 'solo desde: {list}',
    many: 'personas de {n} países',
    listTitle: 'Países que pueden postular',
    local: '{country}: condiciones locales',
  },

  finder: {
    label: 'Encuentra lo tuyo',
    country: 'Tu país',
    stage: 'Tu nivel de estudios actual',
    choose: 'Elige',
    submit: 'Ver los que me sirven',
    guess: 'Supusimos el país por la zona horaria de tu dispositivo. Cámbialo si no es el tuyo.',
    result: '{country}: puedes postular a {n} programas; {open} suelen recibir postulaciones este mes.',
  },
  mine: {
    toggle: 'Solo los que me sirven',
    change: 'Cambiar',
    setUp: 'Indica tu país y tus estudios para ver solo lo que te sirve',
  },
  track: { on: 'Siguiendo', off: 'Seguir', name: ': {name}' },

  account: {
    label: 'Mi cuenta',
    title: 'Mi cuenta — StudyCompass',
    description: 'Tu país, tus estudios y lo que buscas: StudyCompass muestra solo las becas a las que puedes postular y te avisa cuando abren las que sigues.',
    h1: 'Mi cuenta',
    introLocal: 'Responde tres preguntas y el catálogo mostrará solo lo que te sirve. Tus respuestas se guardan en este navegador y no se envían a ninguna parte.',
    introCloud: 'Responde tres preguntas y el catálogo mostrará solo lo que te sirve. Sin cuenta, tus respuestas se guardan solo en este navegador. Con cuenta las tienes en todos tus dispositivos y te escribimos cuando abre una beca que sigues.',
    noscript: 'Esta página necesita JavaScript. Todo el catálogo se puede leer sin él.',

    signInTitle: 'Entrar o crear una cuenta',
    signedInTitle: 'Tu acceso',
    google: 'Continuar con Google',
    or: 'o con tu correo, sin contraseña',
    email: 'Correo electrónico',
    sendCode: 'Enviarme un código',
    codeSent: 'Enviamos un código a {email}. Si no llega en un par de minutos, revisa el correo no deseado.',
    code: 'Código del correo',
    verify: 'Entrar',
    otherEmail: 'Usar otro correo',
    consent: 'Al entrar aceptas la [política de privacidad](privacy). Para tener una cuenta debes haber cumplido 16 años; sin cuenta, el sitio funciona igual.',
    signedInAs: 'Entraste como {email}.',
    signOut: 'Salir',
    delete: 'Eliminar mi cuenta',
    deleteAsk: 'Se borrarán tu cuenta, tus respuestas y tu lista. No se puede deshacer.',
    deleteYes: 'Sí, eliminar',
    cancel: 'Cancelar',
    deleted: 'Tu cuenta y sus datos se eliminaron.',
    unsubscribeAsk: '¿Quieres dejar de recibir recordatorios por correo?',
    unsubscribe: 'Dejar de recibirlos',
    unsubscribed: 'Listo: no te enviaremos más recordatorios.',
    errors: {
      code: 'El código no coincide o ya venció. Pide uno nuevo.',
      wait: 'Se pidieron demasiados códigos. Espera unos minutos y vuelve a intentarlo.',
      google: 'No se pudo entrar con Google. Vuelve a intentarlo o usa tu correo.',
      network: 'No pudimos conectar con tu cuenta. Los cambios quedaron en este navegador; vuelve a intentarlo más tarde.',
    },

    profileTitle: 'Sobre mí',
    countryHint: 'Lo que cuenta suele ser la nacionalidad, no la dirección. Si son distintas, elige la de tu nacionalidad.',
    stageHint: 'El que cursas ahora o el último que terminaste.',
    any: 'Sin indicar',
    interests: 'Qué busco',
    interestsHint: 'Si no marcas nada, se muestra todo.',
    remind: 'Avisarme por correo cuando abra o esté por cerrar algo que sigo (un correo al mes como máximo)',
    saved: 'Guardado',

    trackedTitle: 'Lo que sigo',
    trackedEmpty: 'Todavía no sigues ningún programa. Pulsa «Seguir» en los que te interesen y aquí verás cuándo abren.',
    mineTitle: 'Lo que me sirve',
    mineCount: 'Programas que coinciden con tus respuestas: {n} de {total}.',
    mineEmpty: 'Ningún programa del catálogo coincide con todas tus respuestas. Prueba a marcar más opciones en «Qué busco».',
    toCatalogue: 'Abrir en el catálogo, con filtros',
    states: {
      open: 'Este mes suele recibir postulaciones',
      last: 'Este suele ser el último mes para postular',
      closed: 'Suele abrir en {month}',
      varies: 'Las fechas dependen de cada país o universidad',
    },
  },

  // Summary of a programme, src/summary/
  summary: {
    link: 'Requisitos y documentos',
    title: '{name}: requisitos y documentos',
    description: '{name}: quién puede postular, documentos, pasos, fechas y obligaciones, para guardar o imprimir. Datos revisados en fuentes oficiales.',
    h1: '{name}: requisitos y documentos',
    crumb: 'Requisitos',
    print: 'Imprimir o guardar en PDF',
    download: 'Descargar como texto',
    facts: 'Lo esencial',
    funder: 'Quién financia',
    destination: 'Destino',
    level: 'Nivel',
    window: 'Cuándo se postula',
    who: 'Requisitos de la beca',
    admission: 'Admisión en la universidad o institución',
    documents: 'Documentos',
    steps: 'Pasos para postular',
    after: 'Obligaciones si la ganas',
    sources: 'Fuentes oficiales',
    checked: 'Datos revisados el {date}. Cambian en cada convocatoria: confírmalos en el sitio oficial antes de postular.',
  },

  privacy: {
    label: 'Privacidad',
    title: 'Política de privacidad — StudyCompass',
    description: 'Qué datos guarda StudyCompass, para qué los usa, con quién los comparte y cómo borrarlos. Sin publicidad ni venta de datos personales.',
    h1: 'Política de privacidad',
    updated: 'Vigente desde el',
    sections: [
      ['En pocas palabras', [
        'Puedes usar todo el sitio sin cuenta. Guardamos lo mínimo para mostrarte becas que te sirvan, no vendemos datos, no mostramos publicidad y puedes borrar todo cuando quieras.',
      ]],
      ['Sin cuenta', [
        'Tu país, tus estudios, lo que buscas y los programas que sigues quedan en el almacenamiento local de tu navegador. No los recibimos. Se borran al limpiar los datos del sitio en el navegador.',
        'El país que aparece elegido la primera vez se deduce de la zona horaria de tu dispositivo, dentro del navegador y sin consultar tu ubicación.',
      ]],
      ['Con cuenta', [
        { accounts: 'Guardamos tu correo, tu país, tus estudios, lo que buscas, los programas que sigues, el idioma y si quieres recordatorios. Si entras con Google, Google nos entrega además tu nombre y la dirección de tu foto; no los usamos. No pedimos ni guardamos contraseñas.' },
        { accounts: 'Usamos esos datos solo para mostrarte los programas que te sirven, sincronizarlos entre tus dispositivos y enviarte los recordatorios que pediste. La base es tu consentimiento, que puedes retirar cuando quieras.' },
        { accounts: 'Para tener una cuenta debes haber cumplido 16 años.' },
      ]],
      ['Quién procesa los datos', [
        'Cloudflare publica el sitio y Google ofrece la analítica. Pueden tratar datos fuera de tu país. No compartimos tus datos con nadie más: tampoco con universidades ni con quienes entregan las becas.',
        { accounts: 'Para las cuentas, Supabase guarda los datos y gestiona el acceso, Google ofrece el acceso con Google y Resend envía los correos.' },
      ]],
      ['Analítica y cookies', [
        'Google Analytics cuenta las visitas con cookies propias y sin publicidad. No se carga en «Mi cuenta» ni si tu navegador envía Global Privacy Control o «No rastrear». Nunca le enviamos lo que respondes aquí ni tu lista.',
      ]],
      ['Cuánto tiempo y cómo borrarlo', [
        { accounts: 'Los datos de la cuenta se conservan mientras exista. El botón «Eliminar mi cuenta» los borra de inmediato; las copias de seguridad del proveedor desaparecen al cumplirse su plazo.' },
        'También puedes pedirnos una copia de tus datos, corregirlos u oponerte a su uso escribiendo a [{email}](mailto).',
      ]],
    ],
  },

  notFoundTitle: 'Página no encontrada — StudyCompass',
  notFoundH1: 'Página no encontrada',
  notFoundText: 'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
  notFoundBack: 'Volver al inicio',
};
