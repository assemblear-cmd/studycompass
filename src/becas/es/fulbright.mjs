// Becas Fulbright Chile: Magíster y Doctorado BIO. Formato: src/becas/index.mjs.

export default {
  name: 'Becas Fulbright Chile',
  short: 'Fulbright Chile',
  year: 2027,
  description:
    'Becas Fulbright Chile para magíster y doctorado BIO en Estados Unidos: requisitos, TOEFL, ranking, qué cubre cada una, cuándo abren y qué pide la visa J-1.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'Fulbright Chile tiene dos becas de posgrado en Estados Unidos, y se confunden a menudo. La de **Magíster** paga mantención, pasajes y seguro, pero no el arancel. La de **Doctorado BIO**, junto con ANID, cubre también el arancel y está reservada a personas que acrediten vulnerabilidad socioeconómica.',
  ],
  applyAt: 'Plataforma de la Comisión Fulbright Chile, en línea. El Doctorado BIO exige además un trámite previo en ANID',
  calls: [
    { name: 'Magíster', opens: '2026-01-30', closes: '2026-04-14', dates: 'Última: 30 de enero al 14 de abril de 2026. La de 2027 no tiene fecha publicada' },
    { name: 'Doctorado BIO (Fulbright–ANID)', opens: '2026-08-26', closes: '2026-09-28', dates: 'Última: 26 de agosto al 28 de septiembre de 2026. La de 2027 no tiene fecha publicada' },
  ],
  status: [
    'Si buscas el magíster, prepárate para fines de enero: en 2026 abrió el día 30. El cierre original era el 31 de marzo y se extendió al 14 de abril, a las 16:00. No cuentes con que la extensión se repita.',
    'Los resultados del Doctorado BIO 2026 se publicaron el 22 de diciembre: 30 personas obtuvieron la beca.',
  ],
  who: [
    {
      table: {
        head: ['Requisito', 'Magíster', 'Doctorado BIO'],
        rows: [
          ['Nacionalidad', 'Chilena, con residencia en Chile al postular.', 'Chilena, con residencia en Chile al postular.'],
          ['Estudios', 'Licenciatura de al menos 8 semestres, o título profesional que la incluya.', 'Licenciatura de al menos 8 semestres o título profesional de al menos 10.'],
          ['Notas y ranking', 'Una de tres: nota 5,0 y estar en el 30 % superior; estar en el 15 % superior; o nota 5,5.', 'Una de dos: nota final 5,0, o estar en el 30 % superior de tu promoción.'],
          ['Inglés', 'TOEFL iBT de 95 puntos o más, vigente. No sirve el IELTS.', 'Certificado obligatorio, sin puntaje mínimo. Acepta IELTS, TOEFL, Duolingo y otros.'],
          ['Situación socioeconómica', 'No se pide.', 'Dos de tres: enseñanza media subvencionada, pregrado con crédito o beca por necesidad, o padres con educación media completa o menos.'],
          ['Áreas', 'Solo algunas: arquitectura y urbanismo, derecho, educación superior, políticas públicas, salud pública, ciencia y tecnología estratégica, y seguridad.', 'Todas, salvo derecho y las carreras clínicas de la salud que indican las bases.'],
        ],
      },
    },
    'Ninguna de las dos fija límite de edad. Para el magíster no pueden postular quienes tengan también nacionalidad estadounidense, ya hayan sido becarios Fulbright o hayan pasado más de 12 meses en Estados Unidos en los últimos cinco años.',
  ],
  covers: [
    {
      list: [
        ['Magíster', 'Mantención mensual según la ciudad, pasajes por un máximo de US$2.000, seguro de salud para ti, trámite de visa J-1 y exención de tarifas en hasta cuatro universidades. Dura un año, renovable por otro. **No incluye el arancel**: la beca solo se activa si demuestras cómo lo pagarás. En 2026 ofrecía hasta 6 becas.'],
        ['Doctorado BIO', 'Hasta cuatro años de arancel, matrícula y US$1.496 al mes (US$1.700 en Nueva York). Suma pasajes, US$500 de instalación, US$300 al año para libros y asignaciones por cónyuge e hijos. Fulbright paga las postulaciones, el TOEFL, el GRE y tu seguro de salud.'],
      ],
    },
    'El BIO incluye además cursos de inglés en Chile y en Estados Unidos, con un copago que depende de tu situación económica en la parte que se hace en Chile.',
  ],
  steps: [
    {
      steps: [
        ['Elige la beca que te corresponde', 'Revisa primero el área y los criterios socioeconómicos: son los filtros que dejan fuera de bases.'],
        ['Rinde el examen de inglés antes de que abra', 'Para el magíster necesitas el TOEFL con 95 puntos al cierre de la convocatoria. Tiene una vigencia de 24 meses.'],
        ['Solo para el BIO: haz el trámite de ANID', 'Completa la «Información Socioeconómica» en el sistema de ANID, descarga el certificado y súbelo a la plataforma de Fulbright. Sin él la postulación queda fuera de bases.'],
        ['Postula en la plataforma de Fulbright Chile', 'Tus referentes suben las cartas directamente: tres para el magíster y dos para el BIO.'],
        ['Prepara la entrevista', 'Las personas preseleccionadas se entrevistan con un comité.'],
        ['Postula a las universidades después de ganar', 'No necesitas estar admitido para pedir la beca. Fulbright te asesora y paga las tarifas de postulación.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Cédula de identidad por ambos lados.',
        'Certificado de título o grado; en el caso de abogados, el de la Corte Suprema.',
        'Concentración de notas en escala de 1 a 7, con la nota final.',
        'Certificado de ranking. Para el magíster debe ser de **egreso**. Para el BIO debe nombrar la cohorte de egreso o de titulación: «de su promoción», a secas, se rechaza.',
        'Certificado de inglés.',
        'Magíster: certificado del DEMRE con tu puntaje PAA o PSU, y tres ensayos en inglés de hasta dos páginas (declaración personal, objetivo de estudio y retribución al país).',
        'BIO: comprobante de residencia emitido durante la convocatoria y respaldo de los criterios socioeconómicos.',
      ],
    },
    'Al postular no se pide apostilla ni traducción de los certificados chilenos. En el BIO, Fulbright paga después la traducción de tus notas.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Magíster', 'Doctorado BIO'],
        rows: [
          ['Apertura', 'Fines de enero (30 de enero en 2026)', 'Julio o agosto (26 de agosto en 2026)'],
          ['Cierre', 'Marzo o abril (14 de abril en 2026)', 'Agosto o septiembre (28 de septiembre en 2026)'],
          ['Resultados', 'Octubre, según el proceso 2025', 'Noviembre o diciembre (22 de diciembre en 2026)'],
          ['Inicio de estudios', 'Antes de octubre del año siguiente', 'Hasta octubre de 2028 para la convocatoria 2026, o de 2029 con curso de inglés'],
        ],
      },
    },
  ],
  compatibility: [
    {
      list: [
        ['Magíster y otras becas', 'Es compatible con otras becas chilenas o extranjeras, siempre que no pagues dos veces lo mismo. Como no cubre el arancel, combinarla suele ser necesario.'],
        ['BIO y Becas Chile', 'No puedes tener dos becas de ese sistema a la vez, ni haber recibido antes una de ANID para un grado igual o superior.'],
        ['Visa J-1', 'Obliga a volver a Chile por al menos dos años al terminar.'],
        ['Retribución del BIO', 'Aparte de la visa, ANID exige volver dentro de cuatro años desde el fin de la beca y quedarse el doble del tiempo financiado en la Región Metropolitana, o el mismo tiempo en otra región.'],
      ],
    },
  ],
  faq: [
    { q: '¿Qué TOEFL pide la beca Fulbright?', a: ['Para el magíster, 95 puntos o más en el TOEFL iBT o su versión Home Edition; no acepta otros exámenes. Para el Doctorado BIO basta un certificado reciente, sin puntaje mínimo.'] },
    { q: '¿Qué es la beca Fulbright BIO?', a: ['Es la beca de doctorado de Igualdad de Oportunidades que financian Fulbright y ANID. Está pensada para profesionales con buenos antecedentes académicos y vulnerabilidad socioeconómica, y no exige dominar el inglés al postular.'] },
    { q: '¿Cuándo abre Fulbright Chile 2027?', a: ['Aún no hay fechas. En 2026 el magíster abrió el 30 de enero y el BIO el 26 de agosto. En 2025 el BIO abrió antes, el 15 de julio.'] },
    { q: '¿Hay límite de edad?', a: ['No. Fulbright Chile lo confirma para el magíster y las bases del BIO tampoco lo mencionan.'] },
    { q: '¿Fulbright paga el arancel del magíster?', a: ['No. Debes conseguirlo por otra vía, como una rebaja de la universidad. Si necesitas una beca que incluya el arancel, mira las [becas completas](hub:completa).'] },
  ],
  related: ['becas-chile-doctorado', 'chevening', 'oea', 'erasmus-mundus'],
  guide: 'how-to-scholarship',
  sources: [
    ['Fulbright Chile: becas y estado de cada convocatoria', 'https://fulbrightchile.cl/becas/'],
    ['Fulbright Chile: bases de Magíster 2026 (PDF)', 'https://fulbrightchile.cl/wp-content/uploads/2023/07/Bases-Magister-Fulbright-2026.pdf'],
    ['Fulbright Chile: extensión del plazo de Magíster 2026', 'https://fulbrightchile.cl/noticias/fulbright-chile-extiende-plazo-programa-de-magister-2026/'],
    ['Fulbright Chile: bases de Doctorado BIO 2026 (PDF)', 'https://fulbrightchile.cl/wp-content/uploads/2023/07/Bases-BIO-Fulbright-ANID-2026.pdf'],
    ['Fulbright Chile: resultados de BIO 2026', 'https://fulbrightchile.cl/noticias/revisa-los-resultados-de-la-convocatoria-bio-fulbright-anid-2026/'],
    ['ANID: Doctorado BIO 2026', 'https://anid.cl/concursos/beca-de-doctorado-bio-fulbright-anid-convocatoria-2026/'],
  ],
};
