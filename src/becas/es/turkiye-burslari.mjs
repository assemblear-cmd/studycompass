// Türkiye Bursları (Türkiye Scholarships). Formato: src/becas/index.mjs.

export default {
  name: 'Beca Türkiye Bursları',
  short: 'Türkiye Bursları (Turquía)',
  year: 2027,
  description:
    'Türkiye Bursları 2027 desde Chile: postulación en enero y febrero, edad y notas mínimas, monto mensual y el año de turco obligatorio antes de empezar.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'Türkiye Bursları es la beca del gobierno de Turquía para hacer una carrera, un magíster o un doctorado en una universidad turca. Paga arancel, alojamiento, seguro, pasajes y una asignación mensual, y se postula gratis y en línea, con formulario disponible en español.',
    'No necesitas saber turco para postular. Sí tendrás que aprenderlo: el primer año es un curso intensivo, también para quienes estudiarán en inglés.',
  ],
  applyAt: 'En línea, en el sistema de postulación de Türkiye Bursları (TBBS)',
  calls: [
    { name: 'Convocatoria general 2027', opens: '2027-01-10', closes: '2027-02-20', dates: '10 de enero al 20 de febrero, según el calendario oficial. El aviso de 2027 aún no se publica' },
    { name: 'Becas de investigación', state: 'varies', dates: 'Cuatro períodos al año, de tres meses cada uno' },
  ],
  status: [
    'El calendario oficial fija cada año el mismo plazo, del 10 de enero al 20 de febrero. Falta el aviso general de 2027; el año pasado salió el 29 de diciembre. Un programa conjunto que usa el mismo formulario ya confirmó esas fechas.',
    'En 2026 el cierre se extendió cinco días, pero no cuentes con eso. Hubo cerca de 200.000 postulaciones para unas 5.000 becas nuevas.',
  ],
  who: [
    {
      table: {
        head: ['Nivel', 'Edad', 'Promedio mínimo'],
        rows: [
          ['Pregrado', 'Menos de 21 años', '70 %'],
          ['Medicina, odontología y farmacia', 'Menos de 21 años', '90 %'],
          ['Magíster', 'Menos de 30 años', '75 %'],
          ['Doctorado', 'Menos de 35 años', '75 %'],
          ['Investigación (otra convocatoria)', 'Menos de 50 años', 'No se indica'],
        ],
      },
    },
    'Aceptan todas las nacionalidades, salvo la turca. Debes haber terminado el nivel anterior o terminarlo antes de agosto, y no estar ya matriculado en Turquía en el mismo nivel. No hay becas de posgrado en ciencias de la salud.',
    '**No encontramos una conversión oficial de la escala de 1 a 7.** Sube tus notas tal como aparecen en el certificado y pregunta por la conversión a info@turkiyeburslari.gov.tr antes de descartarte.',
    'Los exámenes como TOEFL, GRE o GMAT solo se piden si el programa que eliges los exige.',
  ],
  covers: [
    {
      list: [
        ['Asignación mensual', '6.500 liras turcas en pregrado, 9.500 en magíster y 13.000 en doctorado, según el sitio oficial en diciembre de 2026.'],
        ['Arancel', 'Completo, en la universidad donde te ubican.'],
        ['Idioma', 'Un año de curso de turco.'],
        ['Alojamiento', 'Residencia gratis durante el pregrado. En posgrado, residencia el primer año y después un aporte de 5.000 o 6.000 liras al mes, según la ciudad.'],
        ['Salud', 'Seguro médico durante la beca.'],
        ['Pasajes', 'Uno de ida al comenzar y uno de vuelta al graduarte.'],
      ],
    },
    'Los montos están en liras, una moneda con inflación alta, y se ajustan: el folleto de 2026 todavía muestra cifras menores. Conviértelos a pesos el día que decidas. Si rechazas la residencia, no recibes dinero a cambio, y la tarjeta de residencia extranjera la pagas tú.',
  ],
  steps: [
    {
      steps: [
        ['Crea tu cuenta en el sistema TBBS', 'Es gratis. Nadie puede cobrarte por postular.'],
        ['Elige hasta 12 programas', 'Revisa el idioma de enseñanza y los requisitos propios de cada uno.'],
        ['Sube los documentos y presiona «Submit»', 'Guardar no basta: la solicitud solo cuenta cuando la envías.'],
        ['Espera la evaluación', 'Primero hay una revisión de antecedentes y luego la de expertos.'],
        ['Rinde la entrevista', 'Dura de 15 a 30 minutos. En pregrado hay además una prueba de 30 preguntas de matemática, geometría y lógica.'],
        ['Acepta y tramita la visa', 'Firmas el acuerdo en la Embajada de Turquía, en Monseñor Sotero Sanz 55, Providencia.'],
      ],
    },
    'La entrevista suele ser en el país donde vives y a veces en línea o por teléfono. No encontramos información oficial reciente sobre dónde se hace en Chile: pregunta a la embajada si te preseleccionan.',
  ],
  documents: [
    {
      list: [
        'Cédula o pasaporte.',
        'Foto de menos de un año.',
        'Título o certificado provisorio de egreso.',
        'Concentración de notas.',
        'Puntajes de exámenes nacionales, si tienes. En Chile sería la PAES.',
        'Para doctorado, propuesta de investigación y una muestra de trabajo escrito.',
        'Una o dos cartas de recomendación: no todas las instrucciones oficiales las piden, pero conviene tenerlas.',
      ],
    },
    'Las instrucciones para postular no mencionan apostilla ni traducción. **Si te seleccionan**, necesitarás título, notas e informe de salud traducidos al turco por alguien acreditado por la embajada, y la apostilla puede hacer falta para que reconozcan tus estudios.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Calendario oficial'],
        rows: [
          ['Postulación', '10 de enero al 20 de febrero'],
          ['Evaluación', 'Marzo y abril'],
          ['Entrevistas', 'Abril a junio'],
          ['Resultados', 'Comienzos de agosto; en 2026 salieron el 19 de agosto'],
          ['Acuerdo y visa', 'Agosto'],
          ['Viaje', 'Septiembre u octubre'],
        ],
      },
    },
    'Las **becas de investigación** van aparte: reciben postulaciones todo el año, en períodos que parten en enero, abril, julio y octubre. Son para personas con doctorado o que escriben su tesis doctoral, duran de 3 a 12 meses y pagan solo la asignación mensual.',
  ],
  compatibility: [
    {
      list: [
        ['Turco', 'Debes llegar al nivel C1 al terminar el año de idioma. Si ya lo certificas, empiezas directo la carrera.'],
        ['Otras becas', 'La guía de procedimientos, de 2019, termina la beca si recibes otra de una institución pública turca o de un organismo internacional. Sobre Becas Chile no dice nada: pregunta a ANID.'],
        ['Notas y asistencia', 'Un mal rendimiento o muchas faltas al curso de turco reducen o suspenden el pago.'],
        ['Trabajar', 'Solo en posgrado, después del año de idioma y con autorización.'],
        ['Volver a Chile', 'No encontramos una obligación de hacerlo.'],
      ],
    },
  ],
  faq: [
    { q: '¿Cuándo abre Türkiye Bursları 2027?', a: ['El calendario oficial indica del 10 de enero al 20 de febrero. El aviso general de este año todavía no se publica, así que confírmalo en el sitio en los primeros días de enero.'] },
    { q: '¿Qué requisitos pide Türkiye Bursları?', a: ['Menos de 21, 30 o 35 años según el nivel, un promedio de 70 % en pregrado o 75 % en posgrado, y haber terminado los estudios anteriores antes de agosto. Medicina, odontología y farmacia piden 90 %.'] },
    { q: '¿Necesito saber turco o inglés?', a: ['Para postular no se exige turco. El inglés, solo si el programa lo pide. Después debes alcanzar un C1 de turco, aunque tu carrera se dicte en inglés.'] },
    { q: '¿Cuánto dura la beca con el año de idioma?', a: ['Un año de turco más la carrera: de cuatro a seis años en pregrado, dos en magíster y cuatro en doctorado.'] },
    { q: '¿Hay cupos reservados para Chile?', a: ['No encontramos un cupo publicado. Con las cifras mundiales de 2026, gana cerca de una de cada 40 postulaciones.'] },
  ],
  related: ['gks', 'mext', 'csc', 'stipendium-hungaricum'],
  guide: 'free',
  sources: [
    ['Türkiye Bursları: calendario', 'https://turkiyeburslari.gov.tr/calendar'],
    ['Türkiye Bursları: requisitos por nivel', 'https://turkiyeburslari.gov.tr/scholarshipsprograms'],
    ['Türkiye Bursları: beneficios y montos', 'https://turkiyeburslari.gov.tr/whyturkiyescholarships'],
    ['Türkiye Bursları: pasos para postular', 'https://turkiyeburslari.gov.tr/applysteps'],
    ['Türkiye Bursları: folleto 2026 en español (PDF)', 'https://tbbsweb.azureedge.net/tbbsweb/Page/About/medyatanitim/brochure/2026-ispanyolca.pdf'],
    ['YTB: cifras de la convocatoria 2026', 'https://ytb.gov.tr/en/news/turkiye-scholarships-achieves-record-with-nearly-200-000-applications-in-2026'],
    ['Embajada de Turquía en Santiago', 'https://santiago-emb.mfa.gov.tr/Mission/Contact'],
  ],
};
