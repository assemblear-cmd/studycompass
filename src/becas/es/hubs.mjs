// Hubs en español: listas por nivel, cobertura y destino. Formato: src/becas/index.mjs.

export default {
  magister: {
    path: 'nivel/magister',
    label: 'Becas de magíster',
    seeAll: 'Ver todas las becas de magíster',
    title: 'Becas de magíster en el extranjero para chilenos (2027)',
    description:
      'Qué pasa con Becas Chile Magíster de ANID y qué {n} becas de magíster en el extranjero reciben postulaciones desde Chile: cobertura, destino y fechas.',
    h1: 'Becas de magíster en el extranjero para chilenos',
    intro: [
      '**Becas Chile de ANID, la beca estatal para un magíster en el extranjero, está suspendida temporalmente desde 2026**, y aún no se anuncia una convocatoria 2027. Mientras tanto, el financiamiento viene de otros gobiernos, universidades y fundaciones: hay {n} programas de magíster en este catálogo que aceptan postulaciones desde Chile.',
      'Al compararlos, mira primero si la beca paga el arancel. [Chevening](beca:chevening) y [Erasmus Mundus](beca:erasmus-mundus) cubren arancel y mantención; [Fulbright](beca:fulbright) paga la mantención, pero no el arancel, y la [OEA](beca:oea) entrega un monto fijo. Después revisa los filtros que no se negocian: años de experiencia, límite de edad, puntaje de idioma y obligación de volver a Chile. Por último, ordénalas por fecha, porque las primeras cierran en enero y otras no abren hasta agosto.',
    ],
    choose: [
      {
        list: [
          ['Si quieres un año y tienes experiencia laboral', '[Chevening](beca:chevening) financia un magíster de un año en el Reino Unido y pide dos años de trabajo.'],
          ['Si no tienes experiencia', '[Erasmus Mundus](beca:erasmus-mundus) y [Stipendium Hungaricum](beca:stipendium-hungaricum) valoran sobre todo tus antecedentes académicos.'],
          ['Si quieres ir a Asia', '[MEXT](beca:mext), [Global Korea Scholarship](beca:gks) y las [Becas del Gobierno Chino](beca:csc) pasan por la embajada de cada país; en MEXT, los papeles se entregan en AGCID.'],
          ['Si quieres estudiar en español', '[Fundación Carolina](beca:fundacion-carolina) y varias universidades públicas dan becas de máster en España; están en [becas en España](hub:espana).'],
          ['Si apuntas a Francia', 'La [beca Eiffel](beca:eiffel) la pide por ti la universidad francesa, con plazos internos entre octubre y diciembre.'],
          ['Si buscas Estados Unidos', '[Fulbright Chile](beca:fulbright) tiene pocos cupos y áreas acotadas: planifica aparte cómo pagarás el arancel.'],
        ],
      },
      'La guía [cómo conseguir una beca](guide:how-to-scholarship) explica cómo ordenar tres o más postulaciones en paralelo.',
    ],
    faq: [
      { q: '¿Está suspendida Becas Chile Magíster?', a: ['Sí, de forma temporal: ANID no abrió el concurso de magíster en el extranjero en 2026 y no ha anunciado uno para 2027. El de [doctorado](beca:becas-chile-doctorado) sigue en pie.'] },
      { q: '¿Qué becas de magíster cubren todo?', a: ['Entre las que aceptan postulaciones desde Chile están Chevening, Erasmus Mundus, MEXT, GKS, [Türkiye Bursları](beca:turkiye-burslari) y Gates Cambridge. Todas figuran en [becas completas](hub:completa).'] },
      { q: '¿Se puede postular sin tener la admisión?', a: ['Depende. En Chevening postulas a la beca y a las universidades en paralelo, en Fulbright eliges universidad después de ganar y en la OEA necesitas la carta de admisión.'] },
      { q: '¿Cuándo conviene empezar?', a: ['Entre 12 y 18 meses antes de partir. El examen de idioma y las cartas de recomendación son lo que más atrasa.'] },
    ],
    neighbours: ['doctorado', 'completa', 'europa', 'espana'],
  },

  doctorado: {
    path: 'nivel/doctorado',
    label: 'Becas de doctorado',
    seeAll: 'Ver todas las becas de doctorado',
    title: 'Becas de doctorado en el extranjero para chilenos (2027)',
    description:
      'Becas de doctorado en el extranjero para chilenos: Becas Chile de ANID y otras alternativas, {n} programas en total, con cobertura, destino y meses de apertura.',
    h1: 'Becas de doctorado en el extranjero para chilenos',
    intro: [
      'La primera opción para un doctorado fuera de Chile es [Becas Chile de ANID](beca:becas-chile-doctorado): sirve para universidades de cualquier país, cubre arancel y mantención, y suele abrir entre marzo y mayo. Exige volver y retribuir, así que conviene compararla con las alternativas. En total, {n} programas de este catálogo financian doctorados y aceptan postulaciones desde Chile.',
      'Antes de elegir, responde tres preguntas. La primera es si ya tienes universidad o profesor guía: Becas Chile pide la admisión, la beca suiza pide el apoyo de un supervisor y Fulbright no pide ninguna de las dos. La segunda es cuántos años paga, porque algunas cubren solo una parte del doctorado. La tercera es qué te obliga a hacer al terminar. En varios países europeos existe además el doctorado con contrato de trabajo, que no es una beca y se busca como un empleo.',
    ],
    choose: [
      {
        list: [
          ['Si ya tienes la admisión', '[Becas Chile](beca:becas-chile-doctorado) es la que ofrece más libertad de país y universidad.'],
          ['Si quieres Estados Unidos y cumples criterios socioeconómicos', 'El [Doctorado BIO de Fulbright y ANID](beca:fulbright) cubre arancel y mantención, y no exige un puntaje mínimo de inglés.'],
          ['Si tienes contacto con un profesor en Suiza', 'La [Beca de Excelencia del Gobierno Suizo](beca:swiss-excellence) financia el doctorado o una estadía de investigación.'],
          ['Si quieres Alemania', 'El [DAAD](beca:daad) tiene dos caminos: su propia beca, que cierra en agosto, y el concurso conjunto con ANID.'],
          ['Si buscas un doctorado con contrato en España', 'INPhINIT, de la Fundación ”la Caixa”, paga un sueldo por hasta cuatro años y no pide la admisión previa; cierra en enero.'],
          ['Si te falta magíster', 'Revisa programas de gobierno que financian más de un nivel, como [MEXT](beca:mext), [GKS](beca:gks) o [Stipendium Hungaricum](beca:stipendium-hungaricum).'],
        ],
      },
      'Para el doctorado con sueldo, lee la sección correspondiente de [estudiar gratis en el extranjero](guide:free).',
    ],
    faq: [
      { q: '¿Cuándo abre Becas Chile Doctorado?', a: ['Suele recibir postulaciones entre marzo y mayo. Las fechas del último concurso y el estado del próximo están en la página de [Becas Chile Doctorado](beca:becas-chile-doctorado).'] },
      { q: '¿Puedo tener Becas Chile y otra beca a la vez?', a: ['Por regla general no se puede recibir dos veces dinero por lo mismo, y las becas de ANID no se suman entre sí. Cada página de beca detalla qué dicen sus bases.'] },
      { q: '¿Necesito un magíster para hacer un doctorado fuera?', a: ['Depende del país y de la universidad. En Europa suele exigirse; en Estados Unidos muchos programas aceptan a personas con licenciatura.'] },
    ],
    neighbours: ['magister', 'investigacion', 'alemania', 'espana'],
  },

  completa: {
    path: 'cobertura/completa',
    label: 'Becas completas',
    seeAll: 'Ver todas las becas completas',
    title: 'Becas completas para estudiar en el extranjero (2027)',
    description:
      'Becas completas para estudiar en el extranjero desde Chile: {n} programas que pagan arancel y mantención, qué dejan fuera y cuándo abre cada uno.',
    h1: 'Becas completas para estudiar en el extranjero',
    intro: [
      'Una beca completa paga el arancel y una asignación mensual para vivir. En este catálogo hay {n} que aceptan postulaciones desde Chile, de pregrado a postdoctorado. La mayoría suma pasajes y seguro de salud, pero no todas, y casi ninguna cubre lo que gastas antes de partir: exámenes de idioma, legalizaciones y, a veces, la visa.',
      'Para pregrado, las opciones más amplias son las de gobiernos como los de Japón, Corea del Sur y Turquía, que además incluyen un año de idioma. Para posgrado hay más variedad: gobiernos, la Comisión Europea, universidades como Cambridge o Stanford, y fundaciones. Al elegir, compara qué queda fuera, cuánto dura el financiamiento y si te obliga a volver a Chile. Una beca parcial combinada con una exención de arancel puede dejarte en la misma situación, así que no la descartes sin hacer las cuentas.',
    ],
    choose: [
      {
        list: [
          ['Para pregrado', '[MEXT](beca:mext), [Global Korea Scholarship](beca:gks) y [Türkiye Bursları](beca:turkiye-burslari) cubren la carrera completa y el idioma, con entrevista y límite de edad.'],
          ['Para magíster', '[Chevening](beca:chevening) si tienes experiencia laboral; [Erasmus Mundus](beca:erasmus-mundus) si prefieres estudiar en más de un país.'],
          ['Para doctorado', '[Becas Chile](beca:becas-chile-doctorado), que permite elegir el país.'],
          ['Si no alcanzas una completa', '[Stipendium Hungaricum](beca:stipendium-hungaricum) y las [Becas del Gobierno Chino](beca:csc) no cobran arancel y ayudan con la mantención, aunque no pagan el pasaje.'],
        ],
      },
      'Otra vía es estudiar donde la universidad pública no cobra: está explicada en [estudiar gratis en el extranjero](guide:free).',
    ],
    faq: [
      { q: '¿Una beca completa lo paga todo?', a: ['No siempre. Cubre arancel y mantención, pero pueden quedar fuera los pasajes, la visa, el seguro o la instalación. Revisa la sección «Qué cubre» de cada beca.'] },
      { q: '¿Hay becas completas para pregrado?', a: ['Sí, aunque son pocas: MEXT, GKS, Türkiye Bursları y Lester B. Pearson, de la Universidad de Toronto. Compáralas en [becas de pregrado](hub:pregrado).'] },
      { q: '¿Las becas completas cobran por postular?', a: ['Las grandes becas de gobierno, no. Algunas universidades sí cobran por la solicitud de admisión, que es un trámite aparte. Nadie puede asegurarte una beca a cambio de un pago.'] },
    ],
    neighbours: ['pregrado', 'magister', 'doctorado'],
  },

  europa: {
    path: 'destino/europa',
    label: 'Becas en Europa',
    seeAll: 'Ver todas las becas en Europa',
    title: 'Becas para estudiar en Europa para chilenos (2027)',
    description:
      'Becas para chilenos en Europa: {n} programas en Reino Unido, Alemania, Francia, España, Hungría, Suiza y la Unión Europea, con cobertura, nivel y fechas.',
    h1: 'Becas para estudiar en Europa para chilenos',
    intro: [
      'Hay {n} becas en este catálogo para estudiar o investigar en Europa postulando desde Chile. Las entregan la Comisión Europea y los gobiernos o instituciones de Reino Unido, Alemania, Francia, España, Hungría y Suiza. Casi todas son de posgrado; para una carrera de pregrado completa, la alternativa de esta lista es [Stipendium Hungaricum](beca:stipendium-hungaricum).',
      'El calendario europeo se concentra entre agosto y enero, porque las clases empiezan en septiembre u octubre. Eso significa postular casi un año antes. También cambia quién presenta la solicitud: en [Erasmus Mundus](beca:erasmus-mundus) postulas tú a cada magíster, en Hungría necesitas la nominación de un socio, por lo general AGCID, y en la [beca Eiffel](beca:eiffel) te presenta la institución francesa. Si no consigues una beca, compara países: el arancel público en Alemania o Francia es muy inferior al británico, y ahí basta con financiar la mantención.',
    ],
    choose: [
      {
        list: [
          ['Reino Unido', '[Chevening](beca:chevening) para un magíster de un año en cualquier universidad; Gates Cambridge, solo en Cambridge.'],
          ['Más de un país', '[Erasmus Mundus](beca:erasmus-mundus) reparte el magíster entre dos o más universidades.'],
          ['Hungría', '[Stipendium Hungaricum](beca:stipendium-hungaricum) cubre pregrado, magíster y doctorado en inglés.'],
          ['Suiza', 'La [Beca de Excelencia](beca:swiss-excellence) es para doctorado e investigación, no para magíster.'],
          ['Francia', '[Eiffel](beca:eiffel) paga la mantención de magíster y doctorado; el plazo real es el de cada universidad, entre octubre y diciembre.'],
          ['Alemania', 'El [DAAD](beca:daad) financia doctorados y estadías; en magíster, solo arquitectura y artes. Más opciones en [becas en Alemania](hub:alemania).'],
          ['En español', '[Fundación Carolina](beca:fundacion-carolina) y universidades de Andalucía y Valladolid financian posgrados. Compáralas en [becas en España](hub:espana).'],
        ],
      },
      'La guía [estudiar gratis en el extranjero](guide:free) compara cuánto cobra la universidad pública en cada país.',
    ],
    faq: [
      { q: '¿Se puede estudiar gratis en Europa siendo chileno?', a: ['Sí, en la mayoría de las universidades públicas de Alemania no se paga arancel, y en la República Checa tampoco si estudias en checo. Debes cubrir tu mantención. El detalle está en [estudiar gratis](guide:free).'] },
      { q: '¿Qué beca europea es más conveniente para un magíster?', a: ['Si tienes dos años de experiencia laboral, Chevening. Si no, Erasmus Mundus, que además permite postular a varios programas.'] },
      { q: '¿Necesito inglés?', a: ['Para casi todas, sí. La excepción principal es España, donde se estudia en español. En Francia y Alemania hay programas en inglés, pero no en todas las áreas.'] },
      { q: '¿Cuándo se postula?', a: ['La mayoría abre entre agosto y enero para empezar al año siguiente. La tabla muestra los meses de cada una.'] },
    ],
    neighbours: ['espana', 'alemania', 'magister', 'doctorado'],
  },

  pregrado: {
    path: 'nivel/pregrado',
    label: 'Becas de pregrado',
    seeAll: 'Ver todas las becas de pregrado',
    title: 'Becas de pregrado en el extranjero para chilenos (2027)',
    description:
      'Becas de pregrado en el extranjero para chilenos: {n} programas para una carrera completa o un intercambio, con países, cobertura, requisitos y fechas.',
    h1: 'Becas de pregrado en el extranjero para chilenos',
    intro: [
      'Becas Chile no financia carreras de pregrado en el extranjero, así que la oferta viene de otros gobiernos y de algunas universidades. En este catálogo hay {n} programas que aceptan postulaciones desde Chile, y son de dos tipos. Unos pagan la carrera completa: Japón, Corea del Sur, China, Turquía, Hungría y la Universidad de Toronto. Otros financian una estadía corta en Canadá mientras sigues matriculado en tu universidad chilena.',
      'Para la carrera completa, el filtro más duro suele ser la edad: conviene postular en cuarto medio o en el año siguiente. Varias becas incluyen un año de idioma antes de empezar, de modo que no necesitas hablar coreano o turco al postular. Para las estadías cortas, en cambio, todo parte en la oficina de relaciones internacionales de tu universidad, que maneja los convenios y fija plazos internos más tempranos.',
    ],
    choose: [
      {
        list: [
          ['Si estás en cuarto medio o acabas de egresar', '[MEXT](beca:mext), [Global Korea Scholarship](beca:gks), [Türkiye Bursları](beca:turkiye-burslari), [Becas del Gobierno Chino](beca:csc) y [Stipendium Hungaricum](beca:stipendium-hungaricum) financian la carrera.'],
          ['Si quieres estudiar en inglés', 'Mira Hungría y Toronto. En Asia parte de la oferta es en inglés, pero menos que en posgrado.'],
          ['Si ya estudias en Chile', 'Mitacs Globalink y [ELAP](beca:elap) pagan estadías en Canadá; están en [becas en Canadá](hub:canada).'],
        ],
      },
      'Lo que pide la universidad es un trámite distinto de la beca: revísalo en [cómo postular a una universidad](guide:admission).',
    ],
    faq: [
      { q: '¿Becas Chile financia pregrado en el extranjero?', a: ['No. Los concursos de Becas Chile son de posgrado. Para pregrado, las opciones son las becas de otros gobiernos y de universidades.'] },
      { q: '¿Hay becas de pregrado que cubran todo?', a: ['Sí: MEXT, GKS y Türkiye Bursları cubren arancel, mantención y pasajes. La beca Pearson, de Toronto, cubre arancel y residencia, pero no pasajes.'] },
      { q: '¿Hasta qué edad se puede postular?', a: ['Depende de la beca: el límite suele estar entre los 21 y los 25 años. Está en la página de cada una y cambia según la convocatoria.'] },
    ],
    neighbours: ['completa', 'canada', 'magister'],
  },

  investigacion: {
    path: 'nivel/investigacion',
    label: 'Postdoc e investigación',
    seeAll: 'Ver todas las becas de postdoc e investigación',
    title: 'Becas de postdoctorado en el extranjero para chilenos (2027)',
    description:
      'Becas de postdoctorado y estadías de investigación en el extranjero para chilenos: {n} programas en Europa y Asia, requisitos de anfitrión, cobertura y fechas.',
    h1: 'Becas de postdoctorado e investigación en el extranjero',
    intro: [
      'Para un postdoctorado o una estadía de investigación fuera de Chile hay {n} programas en este catálogo. Tres están pensados solo para personas con doctorado: Marie Skłodowska-Curie, de la Comisión Europea, la Humboldt Research Fellowship, de Alemania, y Junior Leader, de la Fundación ”la Caixa”, en España y Portugal. Los demás son becas de gobiernos con una línea de investigación propia, y algunas aceptan a quienes todavía no tienen el doctorado.',
      'En estas becas el trámite empieza por el anfitrión. Casi todas piden que un investigador o una institución del país de destino te acepte antes de postular, y ese contacto puede tomar meses. Escribe pronto, con un proyecto breve y una pregunta concreta. Después mira las fechas: Marie Skłodowska-Curie tiene un solo llamado al año, mientras que Humboldt abre tres veces y cierra al completar un número de postulaciones, a veces en pocas horas.',
    ],
    choose: [
      {
        list: [
          ['Si terminaste el doctorado', 'Marie Skłodowska-Curie es un contrato de uno a dos años en Europa; Humboldt financia de 6 a 24 meses en Alemania, y Junior Leader paga un contrato de tres años en España o Portugal.'],
          ['Si aún no tienes doctorado', '[MEXT](beca:mext) recibe a estudiantes de investigación con título universitario, menores de 35 años.'],
          ['Si haces el doctorado en Chile', 'La [Beca de Excelencia del Gobierno Suizo](beca:swiss-excellence) financia estadías de investigación de 6 a 12 meses.'],
          ['Si quieres una estadía en Alemania', 'El [DAAD](beca:daad) recibe postulaciones hasta el 11 de marzo de 2027 para estadías de 2 a 12 meses.'],
          ['Si trabajas en una universidad', '[Fundación Carolina](beca:fundacion-carolina) financia estancias cortas en España para personal de universidades asociadas.'],
        ],
      },
      'La guía de [pasantías y estadías de investigación](guide:internships) explica cómo escribirle a un grupo.',
    ],
    faq: [
      { q: '¿Qué diferencia hay entre una beca de postdoctorado y un grant?', a: ['El grant financia un proyecto y suele pagarse a través de la institución que te recibe, a veces como contrato de trabajo. Marie Skłodowska-Curie funciona así. Una beca o fellowship te paga a ti.'] },
      { q: '¿Necesito un anfitrión antes de postular?', a: ['En Marie Skłodowska-Curie, Humboldt y Junior Leader, sí. Es la parte que más tiempo toma, así que empieza varios meses antes del cierre.'] },
      { q: '¿Cuándo hay que tener el doctorado?', a: ['Marie Skłodowska-Curie, Humboldt y Junior Leader están dirigidas a personas que ya tienen el grado. Revisa en cada convocatoria a qué fecha debe estar aprobado y cuántos años pueden haber pasado.'] },
    ],
    neighbours: ['doctorado', 'europa', 'espana', 'alemania'],
  },

  canada: {
    path: 'destino/canada',
    label: 'Becas en Canadá',
    seeAll: 'Ver todas las becas en Canadá',
    title: 'Becas para estudiar en Canadá para chilenos (2027)',
    description:
      'Becas para estudiar en Canadá para chilenos: Lester B. Pearson, ELAP y Mitacs Globalink. Para quién es cada una, qué cubre, quién te nomina y cuándo abre.',
    h1: 'Becas para estudiar en Canadá para chilenos',
    intro: [
      'Hay {n} becas en este catálogo para estudiar en Canadá desde Chile, y ninguna financia un magíster completo. **Lester B. Pearson** paga una carrera de pregrado en la Universidad de Toronto. [ELAP](beca:elap) financia un semestre, o hasta seis meses en posgrado, para quienes ya estudian en Chile. **Mitacs Globalink** paga una pasantía de investigación de 12 semanas durante el verano boreal.',
      'Las tres tienen algo en común: no basta con querer postular. A Pearson te nomina tu colegio, a ELAP te presenta la universidad canadiense y a Mitacs solo pueden entrar estudiantes de las universidades chilenas asociadas. Por eso el primer paso es preguntar en tu colegio o en la oficina de relaciones internacionales de tu universidad, varios meses antes del cierre oficial. Para un posgrado completo en Canadá, la vía habitual es el financiamiento de la propia universidad o una beca chilena.',
    ],
    choose: [
      {
        list: [
          ['Si estás terminando el colegio', 'Lester B. Pearson. Tu colegio puede nominar a una sola persona, y debes postular además a la Universidad de Toronto.'],
          ['Si cursas pregrado', 'Mitacs Globalink si te interesa investigar; ELAP si quieres cursar ramos en una universidad con convenio.'],
          ['Si cursas magíster o doctorado en Chile', '[ELAP](beca:elap) también financia estadías de posgrado, de hasta seis meses.'],
          ['Si quieres hacer el doctorado completo en Canadá', '[Becas Chile](beca:becas-chile-doctorado) sirve para universidades de cualquier país.'],
        ],
      },
      'En la guía de [becas universitarias](guide:scholarships) está cómo buscar el financiamiento propio de cada universidad.',
    ],
    faq: [
      { q: '¿Hay becas de posgrado en Canadá para chilenos?', a: ['Para una estadía de hasta seis meses, [ELAP](beca:elap). Para un programa completo, busca el financiamiento de la universidad, que en magísteres con tesis y doctorados suele ir unido a un profesor guía, o postula con [Becas Chile Doctorado](beca:becas-chile-doctorado).'] },
      { q: '¿Qué becas de pregrado hay en Canadá?', a: ['Lester B. Pearson financia los cuatro años de carrera en Toronto. Mitacs Globalink y ELAP pagan estadías cortas para estudiantes de universidades chilenas.'] },
      { q: '¿Necesito inglés o francés?', a: ['Sí. Mitacs pide inglés de nivel B2 y Pearson exige cumplir el requisito de inglés de la Universidad de Toronto. En ELAP depende de la universidad que te recibe.'] },
    ],
    neighbours: ['pregrado', 'europa', 'doctorado'],
  },

  espana: {
    path: 'destino/espana',
    label: 'Becas en España',
    seeAll: 'Ver todas las becas en España',
    title: 'Becas para estudiar en España para chilenos (2027)',
    description:
      'Becas para estudiar en España para chilenos: {n} programas de máster, doctorado e investigación, qué paga cada uno, qué notas pide y cuándo cierra.',
    h1: 'Becas para estudiar en España para chilenos',
    intro: [
      'Hay {n} becas en este catálogo para estudiar o investigar en España desde Chile, y todas son de posgrado. La más conocida es [Fundación Carolina](beca:fundacion-carolina), que ofrece más de 200 programas y suele abrir en enero. Las demás tienen menos difusión: tres ayudas de universidades públicas para el máster y dos programas de la Fundación ”la Caixa” con contrato de trabajo.',
      'Fíjate primero en qué queda sin cubrir. Algunas pagan la matrícula, pero no el alojamiento, y otras dejan una parte del arancel por tu cuenta. Después mira tus notas: España usa una escala de 0 a 10, y casi todas las becas de máster piden un promedio convertido a esa escala o la nota media equivalente del ministerio español. Ese trámite exige la concentración de notas apostillada, así que conviene resolverlo antes de que abran las convocatorias. En estas universidades se estudia en español, y solo algunos programas piden inglés.',
    ],
    choose: [
      {
        list: [
          ['Si buscas la oferta más amplia de máster', '[Fundación Carolina](beca:fundacion-carolina): puedes pedir hasta cinco programas en una sola postulación.'],
          ['Si estudias o trabajas en una universidad de la AUIP', 'Las becas Federico García Lorca cubren matrícula, alojamiento y comidas en Andalucía.'],
          ['Si tienes buen promedio y otros fondos para vivir', 'La Universidad de Jaén paga toda la matrícula, y la de Valladolid, el 80 % más 750 € al mes.'],
          ['Si quieres un doctorado', 'INPhINIT ofrece un contrato de hasta cuatro años en centros de excelencia y no pide admisión previa.'],
          ['Si ya tienes el doctorado', 'Junior Leader es un contrato de tres años para investigar en España o Portugal.'],
        ],
      },
      'La guía [cómo conseguir una beca](guide:how-to-scholarship) ayuda a ordenar los plazos cuando postulas a varias.',
    ],
    faq: [
      { q: '¿Qué becas en España cierran primero?', a: ['En el ciclo 2027, INPhINIT cierra el 12 de enero y la Universidad de Jaén, el 15 de febrero. Valladolid suele cerrar a fines de febrero, y Fundación Carolina, a comienzos de marzo.'] },
      { q: '¿Qué es la nota media equivalente?', a: ['Es una declaración gratuita del ministerio español que pasa tu promedio a la escala de 0 a 10. [Fundación Carolina](beca:fundacion-carolina) la exige antes del cierre; su página explica cómo obtenerla.'] },
      { q: '¿Hay becas de pregrado en España para chilenos?', a: ['En este catálogo, no. Las opciones de carrera completa están en otros países: revisa [becas de pregrado](hub:pregrado).'] },
      { q: '¿Tengo que homologar mi título para hacer un máster?', a: ['Para estas becas, no. La universidad revisa que tu título dé acceso al posgrado. La homologación sirve para ejercer una profesión regulada en España.'] },
    ],
    neighbours: ['europa', 'magister', 'doctorado'],
  },

  alemania: {
    path: 'destino/alemania',
    label: 'Becas en Alemania',
    seeAll: 'Ver todas las becas en Alemania',
    title: 'Becas para estudiar en Alemania para chilenos (2027)',
    description:
      'Becas para estudiar en Alemania para chilenos: DAAD, ANID–DAAD y Humboldt. Qué paga cada una, a quién acepta, cuándo cierra y qué hacer si buscas magíster.',
    h1: 'Becas para estudiar en Alemania para chilenos',
    intro: [
      'Hay {n} becas en este catálogo para Alemania, y todas apuntan al doctorado o a la investigación. El [DAAD](beca:daad), servicio alemán de intercambio, tiene una beca de doctorado propia y otra que financia junto con ANID, con plazos, montos y obligaciones distintos. La Fundación Alexander von Humboldt apoya a personas que ya terminaron el doctorado.',
      '**Para un magíster hay menos becas de las que parece.** Los programas EPOS y Helmut Schmidt, que muchas páginas recomiendan, no aceptan a personas chilenas desde que el país salió de la lista de receptores de ayuda de la OCDE. Lo que sí existe son becas del DAAD para arquitectura y artes, y una ventaja que no es una beca: la mayoría de las universidades públicas no cobra arancel. En ese caso, lo que debes financiar es tu mantención y demostrar fondos para la visa.',
    ],
    choose: [
      {
        list: [
          ['Si ya tienes profesor guía en Alemania', 'La [beca de doctorado del DAAD](beca:daad) paga 1.400 € al mes y abre en junio.'],
          ['Si prefieres que te paguen el arancel y los pasajes de tu familia', 'El concurso ANID–DAAD lo cubre, a cambio de volver y retribuir en Chile.'],
          ['Si haces el doctorado en Chile', 'Las estadías de investigación del DAAD duran de 2 a 12 meses. El próximo cierre es el 11 de marzo de 2027.'],
          ['Si ya tienes el doctorado', 'La Humboldt Research Fellowship financia de 6 a 24 meses con un anfitrión alemán.'],
          ['Si buscas un magíster', '[Erasmus Mundus](beca:erasmus-mundus) incluye universidades alemanas y cubre arancel y mantención.'],
        ],
      },
      'Para comparar costos y requisitos de estudiar sin beca, lee [estudiar gratis en el extranjero](guide:free).',
    ],
    faq: [
      { q: '¿Puedo postular a DAAD EPOS o Helmut Schmidt siendo chileno?', a: ['No. Ambos programas usan listas de países en las que Chile no aparece. La página de la [beca DAAD](beca:daad) enlaza las listas oficiales.'] },
      { q: '¿Se puede estudiar gratis en Alemania?', a: ['En la mayoría de las universidades públicas no se paga arancel, solo una contribución semestral. Hay excepciones y debes probar fondos para vivir: está detallado en [estudiar gratis](guide:free).'] },
      { q: '¿Necesito saber alemán?', a: ['Para investigar en inglés, no siempre. Las becas del DAAD y de ANID–DAAD pueden incluir un curso de alemán antes de empezar.'] },
      { q: '¿Funciona el portal del DAAD?', a: ['Al 21 de diciembre de 2026 estaba fuera de línea por un ciberataque. La página de la [beca DAAD](beca:daad) enlaza el sitio provisional con las novedades.'] },
    ],
    neighbours: ['europa', 'doctorado', 'investigacion'],
  },
};
