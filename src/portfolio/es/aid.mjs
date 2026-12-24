// Portafolio para pedir ayuda financiera. Formato: src/portfolio/index.mjs.

export default {
  slug: 'ayuda-financiera',
  label: 'Ayuda financiera',
  teaser: 'Documentos de ingresos, carta sobre tu situación y una solicitud sin contradicciones.',
  title: 'Cómo fortalecer tu solicitud de ayuda financiera',
  description:
    'Cómo fortalecer tu solicitud de ayuda financiera en una universidad: documentos de ingresos, carta sobre tu situación, qué es need-blind y cómo no pagar tarifas.',
  h1: 'Cómo fortalecer tu solicitud de ayuda financiera',
  lead: [
    'La ayuda financiera se da por dos razones: por mérito o porque a la familia no le alcanza para pagar los estudios. En el primer caso decide tu portafolio académico; en el segundo, tus documentos. Esta página trata del segundo: cómo mostrar tu situación con honestidad, completa y clara.',
  ],
  sections: [
    {
      id: 'types',
      title: 'Primero, averigua qué tipo de ayuda es',
      body: [
        {
          list: [
            ['Por mérito (merit)', 'Los ingresos no importan. Trabaja en notas, proyectos y cartas: hay consejos para [pregrado](portfolio:bachelor), [magíster](portfolio:master) y [doctorado](portfolio:phd).'],
            ['Por necesidad (need-based)', 'La universidad calcula cuánto puede pagar tu familia según sus ingresos, su patrimonio, cuántos son y sus gastos inusuales.'],
            ['Regional o estatal', 'En Italia, por ejemplo, hay becas según los ingresos familiares. En Lacio, el límite para 2026/27 es de 28.339,88 € en el indicador ISEE. Cada región tiene sus reglas.'],
            ['De emergencia', 'Un pago pequeño y único para quienes ya estudian y enfrentan un imprevisto.'],
          ],
        },
        'Los programas con cobertura completa, que normalmente no preguntan por los ingresos, están [en el catálogo](catalogue?funding=completa).',
      ],
    },
    {
      id: 'documents',
      title: 'Qué documentos preparar',
      body: [
        {
          table: {
            head: ['Qué mostrar', 'Cómo probarlo', 'Un error frecuente'],
            rows: [
              ['Ingresos de la familia', 'Declaraciones de impuestos o certificados de sueldo del año que pide la universidad. MIT usa los datos de dos años antes del ingreso.', 'Enviar un documento de otro año.'],
              ['Ingresos sin declaración', 'Una constancia de que no presentan declaración y prueba de lo que ganan. El empleador indica el total bruto del año y firma.', 'Escribir «ingreso informal» y no adjuntar nada.'],
              ['Patrimonio y ahorros', 'Cartolas bancarias, propiedades, inversiones.', 'Olvidar una cuenta que aparece en otra cartola.'],
              ['Grupo familiar', 'Quiénes viven juntos, quiénes estudian, a quién mantienen.', 'Poner un número de personas en el formulario y otro en un certificado.'],
              ['Gastos inusuales', 'Cuentas médicas, cuidado de familiares, deudas después de perder el trabajo.', 'Describirlos sin montos ni fechas.'],
            ],
          },
        },
        'Aceptan documentos de tu país, normalmente con traducción al inglés; en Italia muchas veces también legalizados. Revisa en qué moneda escribir los montos: CSS Profile pide la local y otros formularios, dólares.',
      ],
    },
    {
      id: 'consistency',
      title: 'Una solicitud que no genere dudas',
      body: [
        {
          steps: [
            ['Reúne todo en una tabla', 'Año, ingreso bruto de cada adulto, patrimonio, grupo familiar. Completa todos los formularios solo con esa tabla.'],
            ['Compara los documentos entre sí', 'El mismo año, los mismos montos, el mismo grupo familiar. Si no coinciden, la universidad pedirá una explicación y puede recalcular la ayuda.'],
            ['Explica las diferencias reales', 'Una nota breve con fecha: qué cambió y qué documento lo prueba.'],
            ['Si encuentras un error, corrígelo tú', 'Y de inmediato, antes de que pregunten. Un dato equivocado puede costarte la ayuda; una mentira deliberada, también el cupo.'],
            ['No envíes de más', 'NYU pide expresamente no mandar documentos que no solicitó. Es mejor una sola lista clara con los nombres de los archivos.'],
          ],
        },
      ],
    },
    {
      id: 'letter',
      title: 'La carta sobre tu situación',
      body: [
        'Si los documentos no muestran todo, escribe una página. Una buena carta responde cuatro preguntas.',
        {
          steps: [
            ['Qué pasó y cuándo', 'Pérdida de empleo, enfermedad, divorcio, muerte de quien sostenía la casa, caída brusca de la moneda. Sin frases generales sobre lo difícil que es la vida.'],
            ['Qué cambió en dinero', 'Ingreso de antes y de ahora, un gasto mensual nuevo. Dos o tres cifras que estén en los documentos adjuntos.'],
            ['Cuánto puede pagar la familia', 'Di un monto honesto. Ayuda más a decidir que pedir «lo máximo posible».'],
            ['Qué pides', 'Recalcular el aporte familiar, más plazo para pagar, considerar el ingreso nuevo. Una petición clara.'],
          ],
        },
        'Escribe sobre lo que ya ocurrió: MIT, por ejemplo, no considera hechos futuros. MIT puede tomar en cuenta una devaluación fuerte, mientras que Princeton y Drexel no lo hacen, así que lee primero las reglas de tu universidad.',
      ],
    },
    {
      id: 'strategy',
      title: 'Cuándo pedir ayuda influye en la admisión',
      body: [
        {
          list: [
            ['Need-blind', 'Pedir ayuda no perjudica tu admisión. Para estudiantes de otros países que entran a primer año de pregrado, así funcionan, por ejemplo, Yale, MIT, Dartmouth, Amherst y Bowdoin.'],
            ['Need-aware', 'La solicitud puede influir en la decisión. Pero si ocultas tu necesidad, después quizá no aumenten la ayuda: Lehigh lo dice directamente. Pide lo que de verdad necesitas.'],
            ['Meets full need', 'La universidad cubre toda la necesidad, pero la que calcula ella, no la que declaras tú.'],
          ],
        },
        'Para elegir países donde estudiar cuesta menos o nada, lee la guía [Estudiar gratis](guide:free).',
      ],
    },
    {
      id: 'fees',
      title: 'Cómo no pagar solo por postular',
      body: [
        {
          list: [
            ['Common App', 'Más de 650 universidades no cobran tarifa de postulación a estudiantes de otros países. Las demás deciden por su cuenta: pide la exención y adjunta una carta de tu colegio o de quien te asesora. En Harvard, pedirla no perjudica tu postulación.'],
            ['CSS Profile', 'Al 24 de diciembre de 2026 el servicio está cerrado por un incidente de seguridad. Esperan reabrirlo antes del 15 de enero de 2027, sin cobros a estudiantes hasta el fin de este ciclo. Revisa los nuevos plazos y la forma de envío de cada universidad.'],
            ['Si aun así hay que pagar', 'Escribe a la oficina de admisión. Algunas universidades, como Stanford, aceptan un formulario gratuito para estudiantes de otros países en lugar de CSS Profile.'],
          ],
        },
      ],
    },
    {
      id: 'enrolled',
      title: 'Si ya estás estudiando',
      body: [
        'Muchas universidades tienen fondos de emergencia, pero no puedes contar con ellos en tu presupuesto: los pagos son pequeños, y el alza del costo de vida o del arancel normalmente no sirve como motivo. Necesitas un hecho imprevisto posterior a la matrícula, cartolas bancarias y prueba de que al empezar te alcanzaba.',
        'Empieza por la oficina de estudiantes internacionales: sabe qué fondos están abiertos y qué más puedes pedir, por ejemplo, pagar en cuotas.',
      ],
    },
  ],
  faq: [
    { q: '¿Debo pedir ayuda si temo que me rechacen?', a: ['Sí, si sin ella no podrías estudiar. Entrar y no encontrar el dinero es peor que un rechazo. Empieza por las universidades donde pedirla no influye en la decisión.'] },
    { q: '¿Puedo pedir más después de la decisión?', a: ['Puedes si cambió tu situación o si la universidad la entendió mal. Adjunta documentos. Una mejor oferta de otra universidad no ayuda en todas partes: MIT, por ejemplo, no la iguala.'] },
    { q: '¿Y si mis padres trabajan de manera informal?', a: ['Dilo directamente. Suelen servir una constancia de que no presentan declaración, una carta sobre lo que ganan y cartolas bancarias. Pide a la universidad la lista exacta: en Italia, por ejemplo, pueden no aceptar declaraciones propias.'] },
  ],
  sources: [
    ['MIT: documentos para estudiantes internacionales (inglés)', 'https://sfs.mit.edu/undergraduate-students/apply-for-aid/international/'],
    ['MIT: revisión de la ayuda financiera (inglés)', 'https://sfs.mit.edu/undergraduate-students/our-approach-to-aid/financial-aid-reviews/'],
    ['Harvard: cómo se calcula la ayuda (inglés)', 'https://college.harvard.edu/financial-aid/how-aid-works'],
    ['CSS Profile: si tu familia no declara impuestos en Estados Unidos (inglés)', 'https://cssprofile.collegeboard.org/help-center/what-do-i-submit-idoc-if-my-parents-do-not-file-us-tax-returns'],
    ['College Board: cuándo reabre CSS Profile (inglés)', 'https://newsroom.collegeboard.org/securityupdate'],
    ['Common App: exención de la tarifa de postulación (inglés)', 'https://appsupport.commonapp.org/applicantsupport/s/article/What-do-I-need-to-know-about-the-Common-App-fee-waiver'],
    ['NYU: verificación de documentos (inglés)', 'https://www.nyu.edu/admissions/financial-aid-and-scholarships/managing-your-aid/css-profile-verification.html'],
    ['Princeton: solicitud de reconsideración, 2026/27 (PDF, inglés)', 'https://finaid.princeton.edu/sites/default/files/file/2627-PU-reconsideration-request-form.pdf'],
    ['Lehigh: admisión y ayuda para estudiantes internacionales (inglés)', 'https://www2.lehigh.edu/admissions/international-students'],
    ['DiSCo Lazio, Italia: convocatoria 2026/27 (PDF, inglés)', 'https://laziodisco.it/wp-content/uploads/2026/07/BANDO-DIRITTO-ALLO-STUDIO-ENG-26-27.pdf'],
    ['UKCISA: dificultades económicas imprevistas (inglés)', 'https://www.ukcisa.org.uk/student-advice/finances/unexpected-financial-hardship/'],
  ],
};
