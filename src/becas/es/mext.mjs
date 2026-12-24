// Becas MEXT (Monbukagakusho) vía embajada. Formato: src/becas/index.mjs.

export default {
  name: 'Becas MEXT',
  short: 'Becas MEXT',
  year: 2027,
  description:
    'Becas MEXT 2027 en Chile para pregrado, posgrado y profesores: requisitos, edad, pruebas de inglés y japonés, montos en yenes, documentos y fechas en AGCID.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'Las becas MEXT, o Monbukagakusho, son las del gobierno de Japón. En Chile se tramitan entre AGCID, que publica las bases y recibe los papeles, y la Embajada del Japón, que toma las pruebas y entrevista. Pagan arancel, pasajes y una asignación mensual, y no cobran por postular ni piden tener universidad de antemano.',
  ],
  applyAt: 'En papel, en AGCID (Santiago). Los exámenes y la entrevista son en la Embajada del Japón en Chile',
  calls: [
    { name: 'Entrenamiento para Profesores', opens: '2026-12-16', closes: '2027-01-21', dates: 'Hasta el 21 de enero de 2027' },
    { name: 'Pregrado y Posgrado', closes: '2026-06-18', dates: 'Última: abril al 18 de junio de 2026. La próxima no tiene fecha; lo habitual es de abril a junio' },
    { name: 'Estudios Japoneses (un año)', state: 'closed', dates: 'Suele abrir entre enero y febrero' },
  ],
  status: [
    '**La convocatoria para profesores está en curso.** Los documentos se entregan en la Oficina de Partes de AGCID, Teatinos 180, Santiago, de lunes a viernes entre las 09:00 y las 13:00. La ficha no aclara la hora de cierre del 21 de enero: llega antes de ese día. Las pruebas son el 9 de febrero y las entrevistas el 11, ambas fechas tentativas.',
    'Para pregrado y posgrado usa los meses que quedan hasta abril para practicar las pruebas y reunir certificados.',
  ],
  who: [
    {
      table: {
        head: ['Requisito', 'Pregrado', 'Posgrado', 'Profesores'],
        rows: [
          ['Edad (ciclo 2027)', 'Nacidos desde el 2 de abril de 2002.', 'Nacidos desde el 2 de abril de 1992.', 'Nacidos desde el 2 de abril de 1992.'],
          ['Estudios', 'Enseñanza media terminada o último año.', 'Pregrado terminado o último año.', 'Licenciatura en pedagogía.'],
          ['Experiencia', 'No se pide.', 'No se pide.', 'Cinco años de docencia, y estar trabajando en básica o media.'],
          ['Idioma', 'Inglés y japonés, según la embajada.', 'Inglés o japonés avanzado, y japonés al menos básico.', 'Inglés o japonés, según el programa.'],
        ],
      },
    },
    'Todas exigen nacionalidad chilena. La fecha límite de nacimiento se mueve en cada ciclo, así que revisa la nueva cuando salgan las bases. No hay un puntaje mínimo publicado de JLPT, TOEFL o IELTS, ni una nota mínima. En posgrado, el área debe ser la que ya estudiaste u otra relacionada.',
  ],
  covers: [
    {
      list: [
        ['Arancel y matrícula', 'Sin costo en la universidad japonesa.'],
        ['Asignación mensual', '¥117.000 en pregrado; ¥143.000 a ¥145.000 en posgrado, según la etapa; ¥143.000 para profesores (valores 2027).'],
        ['Pasajes', 'Santiago–Japón al inicio y de regreso al terminar la beca.'],
        ['Curso de japonés', 'Un año en pregrado. En posgrado y profesores, normalmente seis meses, si hace falta.'],
      ],
    },
    'El alojamiento sale de tu asignación, igual que los viajes dentro de Japón y el seguro de viaje, y debes inscribirte en el seguro nacional de salud. El primer pago llega entre un mes y un mes y medio después de aterrizar: MEXT recomienda llevar al menos US$2.000.',
  ],
  steps: [
    {
      steps: [
        ['Descarga las bases y formularios', 'AGCID las publica solo mientras la convocatoria está abierta.'],
        ['Prepara los documentos en papel', 'Un juego original y copias, en el orden de las bases y con el número de cada documento arriba a la derecha. En convocatorias anteriores los errores de formato restaron puntaje.'],
        ['Entrega todo en AGCID', 'No se envía a MEXT. Si vives en regiones, confirma en las bases si aceptan courier y hazlo llegar antes del cierre.'],
        ['Rinde las pruebas', 'Son en la embajada, en Santiago. Solo rinden quienes pasan la revisión de documentos.'],
        ['Ve a la entrevista', 'Prepara por qué Japón, qué quieres estudiar y tu plan de investigación si es posgrado.'],
        ['Posgrado: busca universidad después de aprobar', 'Pides una carta de aceptación provisional a un máximo de dos universidades a la vez. En el ciclo 2027 el plazo fue el 1 de septiembre.'],
        ['Espera la decisión de Japón', 'La embajada y AGCID preseleccionan, pero decide MEXT.'],
      ],
    },
    '**Qué pruebas se rinden.** En posgrado y profesores, inglés y japonés, ambas obligatorias. En pregrado dependen del área:',
    {
      list: [
        ['Ciencias sociales y humanidades', 'Japonés, inglés y matemáticas.'],
        ['Ciencias e ingeniería', 'Japonés, inglés, matemáticas, química y física.'],
        ['Biología, agronomía y salud', 'Japonés, inglés, matemáticas, química y biología.'],
      ],
    },
    'No se permite calculadora ni se publica un temario, pero sí [pruebas de años anteriores con respuestas](https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/examination.html). Las de inglés, matemáticas y física de 2025 duraban 60 minutos, y la de japonés, 100.',
  ],
  documents: [
    {
      list: [
        'Formulario de postulación con foto de 4,5 × 3,5 cm.',
        'Hoja de Registro de AGCID, en español.',
        'Concentración de notas, con el promedio final y la escala. Para pregrado, la de enseñanza media.',
        'Licencia de enseñanza media o certificado de título, según el nivel.',
        'Carta de recomendación: del colegio, del decano o profesor guía, o del empleador.',
        'Certificado de salud en el formulario de MEXT, firmado y timbrado por un médico.',
        'Posgrado: plan de investigación y formulario de preferencias.',
        'Profesores: certificado de empleo.',
        'Certificado de inglés o japonés, si lo tienes.',
      ],
    },
    'Los documentos van en inglés o japonés. **Basta una traducción simple, que puedes hacer tú**: la ficha vigente de profesores aclara que no hay que legalizarla ni entregarla con apostilla. El certificado de ranking no reemplaza la concentración de notas. Como nada se devuelve, entrega copia notarial de los originales difíciles de reponer.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Pregrado y posgrado', 'Profesores 2027'],
        rows: [
          ['Postulación', 'Abril a junio', 'Hasta el 21 de enero de 2027'],
          ['Pruebas y entrevista', 'Entre el cierre y fines de julio', '9 y 11 de febrero de 2027 (tentativo)'],
          ['Carta de una universidad', 'Hasta comienzos de septiembre (posgrado)', 'No corresponde'],
          ['Resultado final', 'Entre enero y marzo del año siguiente', 'Sin fecha publicada'],
          ['Viaje', 'Abril; posgrado también en septiembre u octubre', 'Septiembre u octubre de 2027'],
        ],
      },
    },
  ],
  compatibility: [
    {
      list: [
        ['Volver a Chile', 'Las bases de pregrado y posgrado no lo exigen. Los **profesores** sí deben volver a su trabajo docente, y pueden tener que devolver la beca si no lo hacen.'],
        ['Otras becas', 'No puedes recibir otro financiamiento del gobierno japonés. Una beca de otro origen se puede admitir, pero consulta antes a la embajada.'],
        ['Becas Chile', 'No encontramos una regla sobre la combinación. Pregunta a ANID y a la embajada antes de aceptar ambas.'],
        ['Visa', 'Debes viajar con visa de estudiante obtenida en Chile. Cambiar de estatus en Japón suspende la beca.'],
      ],
    },
  ],
  faq: [
    { q: '¿Cuándo abre la beca MEXT 2027 en Chile?', a: ['La de profesores está abierta hasta el 21 de enero de 2027. Para pregrado y posgrado, la próxima suele publicarse en abril y cerrar en junio; todavía no hay fecha.'] },
    { q: '¿Necesito saber japonés?', a: ['Para pregrado la embajada pide inglés y japonés, y la prueba de japonés es obligatoria. En posgrado basta un nivel básico si tu programa es en inglés. Después hay un curso en Japón.'] },
    { q: '¿Cuál es el límite de edad?', a: ['Hasta 24 años en pregrado y 34 en posgrado y profesores. Lo que cuenta es la fecha de nacimiento que indican las bases de cada año.'] },
    { q: '¿Cómo son las pruebas?', a: ['Escritas y en su mayoría de alternativas. Se rinden en la embajada, en Santiago, y puedes practicar con las de años anteriores en el sitio oficial Study in Japan.'] },
    { q: '¿Cuántos cupos hay para Chile?', a: ['No se publica un número. AGCID y la embajada preseleccionan y Japón asigna las becas.'] },
  ],
  related: ['gks', 'csc', 'stipendium-hungaricum', 'becas-chile-doctorado'],
  guide: 'free',
  sources: [
    ['Embajada del Japón en Chile: becas', 'https://www.cl.emb-japan.go.jp/itpr_es/becas.html'],
    ['AGCID: convocatorias vigentes (incluye la de profesores)', 'https://www.agcid.gob.cl/becas/becas-para-chilenos/convocatorias-vigentes'],
    ['MEXT: bases de pregrado 2027 (PDF)', 'https://www.studyinjapan.go.jp/en/_mt/2026/04/2027_Guidelines_Undergraduate_E.pdf'],
    ['MEXT: bases de posgrado 2027 (PDF)', 'https://www.studyinjapan.go.jp/en/_mt/2026/04/01-2027_Research_Guidelines_E.pdf'],
    ['MEXT: bases para profesores 2027 (PDF)', 'https://www.studyinjapan.go.jp/en/_mt/2026/12/1_2027Application_Guidelines_for_Teacher_Training_Students.pdf'],
    ['Study in Japan: pruebas de años anteriores', 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/examination.html'],
    ['AGCID: convocatoria de pregrado 2024', 'https://www.agcid.gob.cl/index.php/becas/becas-para-chilenos/105-encuentra-tu-beca/1693-infobecach-2/?convid=4777&tipo=1'],
  ],
};
