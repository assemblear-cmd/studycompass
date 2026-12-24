// Global Korea Scholarship. Formato: src/becas/index.mjs.

export default {
  name: 'Beca GKS',
  short: 'Beca GKS (Corea)',
  year: 2027,
  description:
    'Beca GKS 2027 desde Chile: 4 cupos de posgrado y 3 de pregrado por la Embajada de Corea. Requisitos, edad, notas, montos en wones, apostilla y fechas.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'La Global Korea Scholarship (GKS) es la beca del gobierno de Corea del Sur. Paga arancel, pasajes, un año de coreano y una asignación para vivir, y no pide certificado de idioma. Desde Chile se postula por la embajada, con dos llamados al año: posgrado en febrero y pregrado en septiembre.',
  ],
  applyAt: 'En línea en Study in Korea; la Embajada de Corea en Chile revisa, entrevista y recomienda',
  calls: [
    { name: 'Posgrado 2027 (GKS-G)', state: 'soon', dates: 'Sin publicar. NIIED indica febrero; en 2026 fue del 12 al 25 de febrero' },
    { name: 'Pregrado 2027 (GKS-U)', opens: '2026-09-15', closes: '2026-09-30', dates: '15 al 30 de septiembre de 2026' },
  ],
  status: [
    'El llamado de posgrado dura apenas dos semanas. En 2026 cerró el 25 de febrero a las 18:00 de Corea, que son las 06:00 en Chile. Si esperas la publicación para pedir certificados y apostillas, no alcanzas: prepáralos en enero.',
    'La selección final de pregrado 2027 se anuncia el 7 de enero.',
  ],
  who: [
    {
      list: [
        ['Nacionalidad', 'Chilena. Ni tú ni tus padres pueden tener nacionalidad coreana.'],
        ['Edad en pregrado', 'Menos de 25 años. Para 2027, nacidos desde el 1 de marzo de 2002.'],
        ['Edad en posgrado', 'Menos de 40 años. Para 2026, nacidos después del 1 de septiembre de 1986.'],
        ['Notas', 'Un promedio equivalente a 80 sobre 100, o estar en el 20 % superior de tu generación. Basta con una de las dos.'],
        ['Idioma', 'El certificado es opcional. Un TOPIK 3 o superior suma puntaje, y la entrevista es en inglés o coreano.'],
        ['Experiencia', 'No se pide.'],
      ],
    },
    '**Ojo con la escala chilena.** Las bases no incluyen la escala de 1 a 7. Tienes dos salidas: un certificado de ranking que muestre que estás en el 20 % superior, o una conversión oficial; en 2025 la embajada recomendó pedir a EducationUSA un «Certificate of Grade Equivalency».',
    'Los cupos por la embajada fueron 4 en posgrado (2026) y 3 en pregrado (2027), y pueden quedar sin llenar. Quien no resulta elegido en posgrado aún puede probar por universidad en los programas de I+D y Global Network.',
  ],
  covers: [
    {
      list: [
        ['Arancel', 'Hasta 5 millones de wones por semestre en pregrado, y la universidad pone la diferencia y la matrícula. En posgrado el tope es de la misma cifra.'],
        ['Asignación para vivir en posgrado', '14,4 millones de wones al año durante el curso de idioma y 16,56 millones durante el magíster o doctorado (2026).'],
        ['Asignación para vivir en pregrado', '13,56 millones de wones al año durante el curso de idioma y 14,4 millones durante la carrera (2027).'],
        ['Curso de coreano', 'Un año, pagado aparte. Quienes tienen TOPIK 5 o 6 se lo saltan.'],
        ['Pasajes', 'Clase económica, de ida al comenzar y de regreso al terminar.'],
      ],
    },
    'El alojamiento, el seguro de salud y la instalación se pagan **con** la asignación, no aparte. El primer pago exige una cuenta bancaria coreana, que puede tardar de uno a tres meses: viaja con ahorros.',
  ],
  steps: [
    {
      steps: [
        ['Revisa el tablero de la embajada desde fines de enero', 'Ahí se publican los cupos para Chile, las fechas y el correo de contacto.'],
        ['Crea tu cuenta en Study in Korea', 'Completas los formularios y subes los documentos escaneados.'],
        ['Elige hasta tres universidades', 'Al menos una debe ser de «tipo B», que son en su mayoría regionales. Después no se pueden cambiar.'],
        ['Rinde la entrevista', 'Es en línea con la embajada. La de posgrado 2026 fue el 6 de marzo.'],
        ['Si te recomiendan, entrega los originales apostillados', 'Van a la embajada, en Alcántara 74, Las Condes.'],
        ['Espera a NIIED y a las universidades', 'NIIED revisa en mayo, las universidades responden en junio y tú eliges una.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Formulario, declaración personal, plan de estudios y carta de recomendación, en los formatos de GKS.',
        'Autoevaluación médica y consentimientos.',
        'Certificado de nacimiento tuyo, que muestre a tus padres, y prueba de la nacionalidad de ellos. **Con apostilla.**',
        'Certificado de título o licencia. **Con apostilla.**',
        'Concentración de notas. **Con apostilla.**',
        'Opcionales: TOPIK, TOEFL o IELTS y hasta cinco premios.',
      ],
    },
    'Lo que no esté en inglés o coreano necesita **traducción certificada**; la apostilla puede ir en el original o en la traducción. En Chile, el Ministerio de Educación apostilla gratis los certificados de estudios, en hasta 10 días hábiles, y los de nacimiento se tramitan en el Registro Civil. La Cancillería ofrece traducciones al inglés, pero pide el documento ya apostillado.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Posgrado (ciclo 2026)', 'Pregrado (ciclo 2027)'],
        rows: [
          ['Postulación', '12 al 25 de febrero', '15 al 30 de septiembre de 2026'],
          ['Entrevista en la embajada', '6 de marzo', 'Semana del 12 de octubre'],
          ['Revisión en Corea', 'Mayo y junio', 'Hasta diciembre'],
          ['Resultado final', '1 de julio', '7 de enero de 2027'],
          ['Llegada a Corea', 'Fines de agosto', 'Marzo de 2027'],
        ],
      },
    },
  ],
  compatibility: [
    {
      list: [
        ['Aprobar el coreano', 'Tras el año de idioma necesitas TOPIK 3 para empezar el programa.'],
        ['Renunciar', 'Si dejas la beca en los tres primeros meses, debes devolver todo lo recibido.'],
        ['Volver a Chile', 'Las bases de GKS no lo exigen.'],
        ['Becas Chile', 'Ninguna de las dos menciona a la otra. ANID solo prohíbe tener dos Becas Chile a la vez; pide la confirmación por escrito.'],
        ['Visa', 'Entras con visa D-4. Con la carta de NIIED no te piden demostrar fondos.'],
      ],
    },
  ],
  faq: [
    { q: '¿Cuándo abre la beca GKS de posgrado 2027?', a: ['NIIED indica febrero, sin día. En 2026 abrió el 12 de febrero y cerró el 25. Sigue el sitio de la embajada desde fines de enero.'] },
    { q: '¿Necesito saber coreano?', a: ['No para postular. La beca incluye un año de coreano, y al final debes alcanzar TOPIK 3. Si ya lo tienes, suma puntaje.'] },
    { q: '¿Qué promedio necesito?', a: ['El equivalente a 80 sobre 100 o estar en el 20 % superior de tu generación. Con escala de 1 a 7, lo más directo suele ser el certificado de ranking.'] },
    { q: '¿Cuántos cupos hay para Chile?', a: ['Cuatro de posgrado en 2026 y tres de pregrado en 2027, uno de ellos para universidades regionales.'] },
    { q: '¿Hay límite de edad?', a: ['Sí: menos de 25 años en pregrado y menos de 40 en posgrado, según la fecha de nacimiento que fijan las bases.'] },
  ],
  related: ['mext', 'csc', 'stipendium-hungaricum', 'chevening'],
  guide: 'free',
  sources: [
    ['Embajada de Corea en Chile: avisos de becas', 'https://www.mofa.go.kr/cl-es/brd/m_6575/list.do'],
    ['Embajada de Corea en Chile: GKS de posgrado 2026', 'https://www.mofa.go.kr/cl-es/brd/m_6575/view.do?seq=761875'],
    ['Embajada de Corea en Chile: GKS de pregrado 2027', 'https://www.mofa.go.kr/cl-es/brd/m_6575/view.do?seq=761885'],
    ['Study in Korea: GKS de posgrado', 'https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4420'],
    ['NIIED: bases de GKS de pregrado 2027', 'https://studyinkorea.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_000000000673717&fileSn=1'],
    ['Mineduc: apostilla de certificados', 'https://www.ayudamineduc.cl/ficha/apostilla-mineduc'],
  ],
};
