// Becas Académicas de la OEA. Formato: src/becas/index.mjs.

export default {
  name: 'Becas OEA',
  short: 'Becas OEA',
  year: 2027,
  description:
    'Becas OEA 2027 para magíster y doctorado: hasta US$10.000 por año académico, formulario abierto hasta el 2 de abril y selección en Chile a través de AGCID.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'La Organización de los Estados Americanos (OEA) aporta hasta US$10.000 por año académico para un magíster o doctorado en otro país miembro, presencial o en línea. Desde Chile se postula dos veces: en el formulario de la OEA y ante AGCID, que elige a quiénes presenta el país.',
  ],
  applyAt: 'Formulario en línea de la OEA y, además, AGCID en Santiago, por correo electrónico',
  calls: [
    { name: 'OEA, convocatoria 2027', opens: '2026-12-13', closes: '2027-04-02', dates: '13 de diciembre de 2026 al 2 de abril de 2027' },
    { name: 'AGCID, selección en Chile', state: 'soon', dates: 'Plazo 2027 sin publicar. En 2026 cerró el 27 de marzo' },
  ],
  status: [
    'El plazo que vale para ti es el de AGCID, que siempre vence antes que el de la OEA: el 25 de marzo en 2024, el 28 de marzo en 2025 y el 27 de marzo en 2026. El anuncio de 2026 salió a mediados de enero.',
    'La OEA ya habilitó el [formulario 2027](https://www.oas.org/fms/Announcement.aspx?id=1156&Type=1&Lang=Spa), pero su sitio aún muestra las bases de 2026. Las reglas de esta página son las de 2026 y, en lo que pide AGCID, las de su ficha de 2025.',
  ],
  who: [
    {
      list: [
        ['Nacionalidad', 'La OEA acepta ciudadanos y residentes permanentes de sus países miembros. La ficha de AGCID se dirige a ciudadanos chilenos, de preferencia funcionarios públicos o académicos.'],
        ['Título', 'Debes tener un primer título universitario al momento de postular.'],
        ['Experiencia', 'AGCID pide al menos dos años de experiencia laboral.'],
        ['Patrocinio de tu institución', 'Es obligatorio: sin el respaldo de tu empleador, AGCID no recibe la postulación.'],
        ['Notas', 'No hay un mínimo propio de la beca; debes superar el promedio que exige la universidad de destino.'],
        ['Idioma', 'Debes dominar el idioma del programa. Las bases no nombran un examen ni un puntaje.'],
        ['Edad', 'La ficha de AGCID no indica límite.'],
      ],
    },
    'Quedan fuera los programas del área médica, los cursos de idioma y los estudios en Chile. La competencia es alta: Chile presenta un máximo de tres candidaturas, y en 2026 la OEA planificó una beca por país.',
  ],
  covers: [
    'El tope es de US$10.000 por año académico, por un mínimo de un año y un máximo de dos. La OEA usa ese monto en este orden, hasta donde alcance:',
    {
      list: [
        'Colegiatura e importes obligatorios.',
        'Seguro de salud.',
        'Mantención mensual.',
        'Pasaje aéreo.',
        'Libros y materiales de estudio.',
      ],
    },
    'Es una beca parcial por diseño: la propia convocatoria aclara que no busca cubrir el 100 % de los gastos. Rinde más en un programa en línea, que la OEA favorece, o en una universidad que además te rebaje el arancel. Revisa [qué becas entregan las universidades](guide:scholarships) antes de elegir programa.',
  ],
  steps: [
    {
      steps: [
        ['Consigue la admisión', 'Para que la beca se concrete debes estar matriculado o tener una carta de admisión incondicional. Empieza por aquí: es lo que más demora. Ve [cómo postular a una universidad](guide:admission).'],
        ['Pide el patrocinio de tu empleador', 'Necesitas su compromiso y una carta con firma y timbre de la institución.'],
        ['Completa el formulario de la OEA', 'No se puede guardar a medias: ten todo listo antes de empezar. Los documentos van en un solo PDF de hasta 8 MB.'],
        ['Guarda la confirmación', 'La OEA envía una copia en PDF por correo. En 2026 pedía escribirle si no llegaba en 72 horas.'],
        ['Envía el formulario y los documentos a AGCID', 'Por correo electrónico y antes de su hora de cierre (las 17:00 en 2025). Llenar solo el formulario de la OEA no basta.'],
        ['Espera las dos selecciones', 'AGCID preselecciona hasta tres personas y la OEA decide en Washington. Esa decisión es inapelable.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Certificado del último título o grado.',
        'Concentración de notas del grado más alto que tengas.',
        'Dos cartas de recomendación académicas, en el formato de la OEA y nunca de familiares.',
        'Carta de recomendación de tu empleador, con firma y timbre (la pide AGCID).',
        'Hoja de Registro AGCID firmada.',
        'Currículum de dos páginas como máximo.',
        'Cédula de identidad o pasaporte.',
        'Carta de admisión o comprobante de matrícula.',
      ],
    },
    'Las bases no piden certificado de ranking ni mencionan apostilla o traducciones. La universidad de destino sí puede exigirlas para la admisión, así que conviene [preparar los documentos](prep) con esa lista a la vista.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Cuándo'],
        rows: [
          ['Abre el formulario de la OEA', '13 de diciembre de 2026'],
          ['Aviso de AGCID', 'Enero (el 13 de enero en 2026)'],
          ['Cierra AGCID', 'Última semana de marzo en 2024, 2025 y 2026'],
          ['Cierra la OEA', '2 de abril de 2027'],
          ['Resultados', 'Junio, según la convocatoria 2026'],
          ['Entrega de los fondos', 'Segundo semestre, según la convocatoria 2026'],
        ],
      },
    },
  ],
  compatibility: [
    {
      list: [
        ['Volver a Chile', 'Al terminar debes regresar y permanecer al menos 24 meses. La OEA admite excepciones con permiso, por ejemplo para seguir estudios superiores.'],
        ['Estudios en línea', 'También comprometen a permanecer en el país durante el mismo período.'],
        ['Con Becas Chile u otra beca', 'No encontramos una regla específica en las bases de 2026. Si ya tienes financiamiento, consulta a AGCID antes de aceptar.'],
        ['Familia', 'No contempla beneficios para cónyuge ni hijos.'],
      ],
    },
  ],
  faq: [
    { q: '¿Cuándo cierran las becas OEA 2027 en Chile?', a: ['AGCID no ha publicado la fecha. En los últimos tres años cerró en la última semana de marzo, unos días antes que la OEA, cuyo formulario vence el 2 de abril de 2027.'] },
    { q: '¿Las becas OEA sirven para un doctorado?', a: ['Sí. Financian magíster y doctorado, pero por un máximo de dos años académicos. Si tu doctorado dura más, necesitas otra fuente para el resto; compara con las demás [becas de doctorado](hub:doctorado).'] },
    { q: '¿Hay límite de edad?', a: ['La ficha de AGCID no fija ninguno. Lo que sí pide es título universitario y dos años de experiencia laboral.'] },
    { q: '¿Puedo postular sin carta de admisión?', a: ['Puedes empezar el trámite, pero la OEA exige que las personas preseleccionadas tengan matrícula o admisión incondicional. En la práctica conviene tenerla antes de marzo.'] },
    { q: '¿Cuándo salen los resultados?', a: ['La convocatoria 2026 los anunció para junio. La lista de 2026 incluyó a una persona presentada por Chile.'] },
  ],
  related: ['fulbright', 'becas-chile-doctorado', 'erasmus-mundus', 'chevening'],
  guide: 'scholarships',
  sources: [
    ['OEA: convocatorias de becas académicas', 'https://www.oas.org/fms/List.aspx?Lang=Spa&Type=1'],
    ['OEA: formulario de la convocatoria 2027', 'https://www.oas.org/fms/Announcement.aspx?id=1156&Type=1&Lang=Spa'],
    ['OEA: bases de la convocatoria 2026', 'https://www.oas.org/es/becas/Programa_Becas_Academicas_OEA_2026.asp'],
    ['AGCID: ficha de la convocatoria 2025', 'https://www.agcid.gob.cl/index.php/becas/becas-para-chilenos/105-encuentra-tu-beca/1693-infobecach-2/?convid=4854&tipo=1'],
    ['AGCID: aviso de la convocatoria 2026', 'https://es.linkedin.com/posts/agcid_becas-activity-7416875170612736000-Fpan'],
    ['OEA: presupuesto de becas 2026', 'https://documentsearch.oas.org/documents/AICD_JD_INF_-129/AICD_JD_INF_-129-tx.pdf'],
    ['OEA: personas seleccionadas en 2026', 'https://www.oas.org/en/scholarships/PAEC/2026/2026%20Academic%20Program%20-%20Selected%20candidates.pdf'],
  ],
};
