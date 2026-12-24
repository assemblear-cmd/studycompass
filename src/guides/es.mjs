// Guías en español, para lectores de cualquier país. El formato está descrito en src/guides/index.mjs.
// Cifras revisadas en diciembre de 2026 contra las fuentes de cada guía (`sources`).

export default {
  'study-abroad': {
    slug: 'estudiar-en-el-extranjero',
    label: 'Estudiar en el extranjero',
    teaser: 'Niveles, países, costos y calendario: por dónde empezar.',
    title: 'Estudiar en el extranjero: guía para empezar',
    description:
      'Guía para estudiar en el extranjero, vivas donde vivas: qué nivel elegir, cómo comparar países y costos, cómo financiarlo y qué hacer mes a mes.',
    h1: 'Estudiar en el extranjero: por dónde empezar',
    lead: [
      'Estudiar en el extranjero se decide en cuatro pasos: qué quieres estudiar, en qué idioma, cuánto cuesta y quién lo paga. Esta guía ordena esas decisiones y enlaza a las guías de detalle: [cómo postular a una universidad](guide:admission), [cómo estudiar gratis](guide:free) y [cómo conseguir una beca](guide:how-to-scholarship).',
    ],
    sections: [
      {
        id: 'options',
        title: 'Qué se puede estudiar en otro país',
        body: [
          'No todo es irse cuatro años. Estas son las formas más comunes de estudiar en el extranjero, de la más larga a la más corta:',
          {
            list: [
              ['Pregrado completo', 'Una carrera de tres o cuatro años. Es el nivel con menos becas: las ofrecen sobre todo gobiernos como los de Japón, Corea del Sur, Turquía, Hungría y China, y unas pocas universidades. [Ver becas de pregrado](catalogue?level=pregrado).'],
              ['Magíster', 'Uno o dos años. Es donde hay más oferta de becas completas, como [Chevening](beca:chevening), [Erasmus Mundus](beca:erasmus-mundus) o [Fulbright](beca:fulbright). [Ver becas de magíster](catalogue?level=magister).'],
              ['Doctorado', 'De tres a cinco años. En muchos países se cursa con sueldo o con beca, de modo que no pagas arancel. [Ver becas de doctorado](catalogue?level=doctorado).'],
              ['Intercambio', 'Uno o dos semestres en una universidad con la que la tuya tiene convenio. Sigues matriculado en la tuya y los ramos se convalidan.'],
              ['Pasantías y estadías de investigación', 'De unas semanas a seis meses en un laboratorio o grupo de investigación. Hay programas que pagan pasaje y mantención: revisa la guía de [pasantías en universidades](guide:internships).'],
              ['Cursos de idioma', 'Rara vez tienen beca propia, pero varias becas de gobierno incluyen un año de idioma antes de la carrera.'],
            ],
          },
        ],
      },
      {
        id: 'country',
        title: 'Cómo elegir país y universidad',
        body: [
          'Compara dos o tres países con los mismos criterios antes de mirar universidades:',
          {
            list: [
              ['Idioma de enseñanza', 'Define qué certificado necesitas (IELTS o TOEFL para inglés, DELF o DALF para francés, TestDaF para alemán) y cuánto tiempo te tomará prepararlo.'],
              ['Costo total', 'Suma arancel y costo de vida. Un país sin arancel puede salir más caro que otro con beca completa si la ciudad es cara.'],
              ['Requisitos de admisión', 'Revisa si tu licencia de enseñanza media o tu título dan acceso directo. En algunos países, como Alemania, puede hacer falta un año preparatorio.'],
              ['Visa y trabajo', 'Cada país fija cuánto dinero debes demostrar y cuántas horas puedes trabajar mientras estudias. Consulta siempre el sitio oficial de migración o de la embajada.'],
              ['Lo que viene después', 'Algunos países dan un permiso para buscar trabajo al titularte. Varias becas, en cambio, exigen volver a tu país por un tiempo.'],
              ['El programa, no solo el ranking', 'Mira el plan de estudios, los profesores y las líneas de investigación del departamento. Un ranking general dice poco sobre una carrera concreta.'],
            ],
          },
        ],
      },
      {
        id: 'cost',
        title: 'Cuánto cuesta estudiar en el extranjero',
        body: [
          'El arancel depende más del país que de la universidad. A grandes rasgos hay tres grupos (valores de 2026/27 para estudiantes de fuera de la Unión Europea):',
          {
            list: [
              ['Sin arancel o con arancel bajo', 'Alemania no cobra arancel en la mayoría de sus universidades públicas, Austria cobra 726,72 € por semestre y la República Checa es gratuita si estudias en checo. El detalle está en la guía para [estudiar gratis en el extranjero](guide:free).'],
              ['Arancel fijado por el Estado', 'En las universidades públicas de Francia el año cuesta 2.902 € en licence y 3.950 € en máster.'],
              ['Arancel alto, fijado por cada universidad', 'Reino Unido, Estados Unidos, Canadá y Australia. Aquí la vía realista es una [beca completa](catalogue?funding=completa) o la ayuda financiera de la propia universidad.'],
            ],
          },
          'A eso se suma el costo de vida, que suele pesar más que el arancel. Como referencia, Alemania exige demostrar 992 € al mes (11.904 € al año, valor de 2026) para entregar la visa de estudiante.',
        ],
      },
      {
        id: 'funding',
        title: 'Cómo se financia',
        body: [
          {
            list: [
              ['Becas completas', 'Cubren arancel y mantención. En el [catálogo](catalogue?funding=completa) están las que lo hacen, con los países que admite cada una y los meses en que suele abrir.'],
              ['Universidades públicas sin arancel', 'Pagas solo tu mantención. Mira [dónde estudiar gratis](guide:free).'],
              ['Becas de la propia universidad', 'Rebajas de arancel y becas por mérito que se piden al postular. Están explicadas en [becas universitarias](guide:scholarships).'],
              ['Doctorado con sueldo', 'En buena parte de Europa el doctorado es un contrato de trabajo, y en Estados Unidos suele incluir exención de arancel y un estipendio.'],
              ['Ahorros y trabajo de media jornada', 'Sirven como complemento. Las visas de estudiante limitan las horas de trabajo, así que no armes tu presupuesto sobre ese ingreso.'],
            ],
          },
        ],
      },
      {
        id: 'timeline',
        title: 'Calendario: qué hacer y cuándo',
        body: [
          'En el hemisferio norte el año académico empieza en septiembre u octubre, y las postulaciones cierran muchos meses antes. Cuenta hacia atrás desde la fecha en que quieres partir:',
          {
            steps: [
              ['18 meses antes', 'Define nivel, área y dos o tres países. Empieza a preparar el idioma.'],
              ['12 a 15 meses antes', 'Rinde el examen de idioma. Arma una lista de programas y becas con sus fechas, y avisa a quienes te van a recomendar.'],
              ['9 a 12 meses antes', 'Postula a las universidades y a las becas. Muchas convocatorias cierran entre octubre y enero. En [postulaciones abiertas](open) ves cuáles reciben postulaciones este mes.'],
              ['4 a 8 meses antes', 'Llegan los resultados. Acepta una oferta y pide la carta de aceptación definitiva.'],
              ['2 a 4 meses antes', 'Tramita la visa, contrata el seguro de salud, busca alojamiento y compra los pasajes.'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuánto cuesta estudiar en el extranjero?',
        a: [
          'Depende del país. Hay universidades públicas sin arancel, como la mayoría de las alemanas, y otras que cobran decenas de miles de dólares al año, como muchas de Estados Unidos y el Reino Unido. En todos los casos debes sumar el costo de vida: Alemania, por ejemplo, pide demostrar 11.904 € al año para la visa.',
        ],
      },
      {
        q: '¿Se puede estudiar en el extranjero sin saber inglés?',
        a: [
          'Sí. Puedes estudiar en español en España y América Latina, por ejemplo con las becas de la [Fundación Carolina](beca:fundacion-carolina). Además, las becas de los gobiernos de Corea del Sur y [Turquía](beca:turkiye-burslari), y la de Japón para pregrado, incluyen un año del idioma local antes de los estudios.',
        ],
      },
      {
        q: '¿Cuál es el mejor país para estudiar en el extranjero?',
        a: [
          'No hay uno solo. El mejor país para ti es el que combina un buen programa en tu área, un idioma que dominas o puedes aprender a tiempo y un costo que puedes cubrir con beca o con tus propios recursos.',
        ],
      },
      {
        q: '¿Con cuánta anticipación hay que empezar?',
        a: [
          'Entre 12 y 18 meses antes de la fecha de partida. Los exámenes de idioma, las cartas de recomendación y la legalización de documentos toman más tiempo que el formulario de postulación.',
        ],
      },
    ],
    sources: [
      ['DAAD: costos de estudiar y vivir en Alemania', 'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/'],
      ['Campus France: costo de los estudios en Francia', 'https://www.campusfrance.org/fr/cout-etudes-superieures-france-frais-inscription'],
      ['Gobierno de Austria: tasas universitarias', 'https://www.bmfwf.gv.at/en/science/studying/tuition-fees.html'],
      ['Comisión Europea: Study in Europe', 'https://education.ec.europa.eu/study-in-europe'],
    ],
  },

  admission: {
    slug: 'como-postular-a-una-universidad-en-el-extranjero',
    label: 'Cómo postular a una universidad',
    teaser: 'Requisitos, documentos, plataformas y fechas, paso a paso.',
    title: 'Cómo postular a una universidad en el extranjero',
    description:
      'Admisión a universidades extranjeras paso a paso: requisitos, exámenes de idioma, documentos, plataformas de postulación, fechas límite y visa de estudiante.',
    h1: 'Cómo postular a una universidad en el extranjero, paso a paso',
    lead: [
      'Postular a una universidad en el extranjero es un trámite largo, pero predecible: casi todas piden lo mismo y en el mismo orden. Aquí están los requisitos de admisión por nivel, los pasos, las plataformas donde se postula en cada país y las fechas que no puedes pasar por alto.',
    ],
    sections: [
      {
        id: 'requirements',
        title: 'Requisitos de admisión según el nivel',
        body: [
          {
            list: [
              ['Pregrado', 'Licencia de enseñanza media y concentración de notas. Algunos países piden además un examen (SAT o ACT en Estados Unidos, aunque muchas universidades lo dejan como opcional) o un año preparatorio si tu licencia no da acceso directo, como el Studienkolleg en Alemania.'],
              ['Magíster', 'Título universitario en un área afín y notas sobre un mínimo que fija cada programa. Las escuelas de negocios y algunas universidades de Estados Unidos piden GMAT o GRE.'],
              ['Doctorado', 'Magíster o título equivalente, una propuesta de investigación y, en muchos casos, un profesor que acepte dirigirte antes de postular.'],
            ],
          },
          'En todos los niveles debes acreditar el idioma de enseñanza con un certificado vigente.',
        ],
      },
      {
        id: 'steps',
        title: 'Postular paso a paso',
        body: [
          {
            steps: [
              ['Arma una lista corta', 'Entre cinco y ocho programas: algunos ambiciosos y otros donde cumples los requisitos con holgura.'],
              ['Lee los requisitos en la página oficial de cada programa', 'Anota notas mínimas, puntaje de idioma, documentos, tarifa de postulación y fecha límite. No te fíes de resúmenes de terceros.'],
              ['Rinde el examen de idioma', 'IELTS o TOEFL para inglés; DELF o DALF para francés; TestDaF o DSH para alemán. Los resultados de IELTS y TOEFL valen dos años.'],
              ['Reúne y legaliza los documentos', 'Certificados de título y de notas con apostilla, y traducción oficial si la universidad la pide.'],
              ['Escribe la carta de motivación y actualiza tu currículum', 'Explica qué quieres estudiar, por qué en ese programa y qué harás después. Adapta la carta a cada universidad.'],
              ['Pide las cartas de recomendación', 'Con al menos un mes de anticipación, a profesores o jefaturas que conozcan tu trabajo.'],
              ['Envía la postulación', 'En la plataforma del país o de la universidad, y paga la tarifa si corresponde. Hazlo unos días antes del cierre: los sistemas se saturan el último día.'],
              ['Postula a las becas en paralelo', 'Muchas becas cierran antes que la admisión o exigen haber postulado ya al programa. Revisa [cómo conseguir una beca](guide:how-to-scholarship).'],
              ['Acepta la oferta y tramita la visa', 'Con la carta de aceptación confirmas el cupo, pagas el depósito si lo hay y pides la visa de estudiante.'],
            ],
          },
        ],
      },
      {
        id: 'platforms',
        title: 'Dónde se postula en cada país',
        body: [
          'El pregrado suele pasar por una plataforma nacional. Para magíster y doctorado casi siempre se postula directamente en la universidad.',
          {
            table: {
              head: ['País', 'Dónde se postula', 'Fechas habituales'],
              rows: [
                ['Reino Unido', 'UCAS, con hasta cinco opciones en un solo formulario.', '15 de octubre para Oxford, Cambridge y medicina; mediados de enero para el resto (13 de enero de 2027 para entrar en 2027).'],
                ['Estados Unidos', 'Common App o el portal propio de cada universidad.', 'Abre el 1 de agosto. Las rondas anticipadas cierran en noviembre y la regular, a comienzos de enero.'],
                ['Alemania', 'uni-assist o directamente la universidad, según el caso.', 'Por lo general, hasta el 15 de julio para el semestre de invierno y hasta el 15 de enero para el de verano.'],
                ['Francia', 'Études en France, la plataforma de Campus France, si vives en uno de los 75 países donde funciona (Chile entre ellos).', 'Desde octubre: hasta mediados de diciembre para primer año de licence y hasta comienzos de febrero para los demás niveles.'],
                ['Países Bajos', 'Studielink, más el portal de la universidad.', 'Varía según el programa; los de cupo limitado cierran el 15 de enero.'],
                ['Suecia', 'University Admissions, una sola postulación para todo el país.', 'Mediados de enero para comenzar en el semestre de otoño.'],
              ],
            },
          },
          'Las fechas cambian cada año: confírmalas en el sitio oficial antes de planificar.',
        ],
      },
      {
        id: 'documents',
        title: 'Documentos que casi siempre piden',
        body: [
          {
            list: [
              'Pasaporte vigente durante todo el período de estudios.',
              'Certificado de título o licencia y concentración de notas, con apostilla y traducción oficial si se exige.',
              'Certificado de idioma vigente.',
              'Carta de motivación o ensayos.',
              'Dos o tres cartas de recomendación.',
              'Currículum de una o dos páginas.',
              'Portafolio, para carreras de arte, diseño y arquitectura.',
              'Propuesta de investigación, para doctorado.',
            ],
          },
          'La lista completa, con consejos para cada documento, está en [antes de postular](prep).',
        ],
      },
      {
        id: 'visa',
        title: 'Después de la aceptación: visa, fondos y alojamiento',
        body: [
          'La visa de estudiante se pide con la carta de aceptación en la mano. Casi todos los países exigen además demostrar que puedes mantenerte: Alemania, por ejemplo, pide 11.904 € para el primer año (valor de 2026), que puedes acreditar con una cuenta bloqueada o con una beca reconocida, entre otras formas.',
          'Reserva la hora en el consulado apenas tengas la carta: en temporada alta la espera es de semanas. En paralelo, contrata el seguro de salud que exige el país y busca alojamiento; las residencias universitarias se llenan primero.',
        ],
      },
      {
        id: 'mistakes',
        title: 'Errores frecuentes al postular',
        body: [
          {
            list: [
              'Empezar tarde y descubrir que el examen de idioma no tiene cupos antes del cierre.',
              'Postular a una sola universidad.',
              'No revisar si tu título o tu licencia dan acceso directo al programa.',
              'Enviar la misma carta de motivación a todos los programas.',
              'Dejar las cartas de recomendación para la última semana.',
              'Pagarle a un intermediario que promete «asegurar» el cupo: la admisión la decide solo la universidad.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué necesito para postular a una universidad en el extranjero?',
        a: [
          'Un título o licencia que dé acceso al nivel al que postulas, notas sobre el mínimo del programa, un certificado del idioma de enseñanza y los documentos de postulación: carta de motivación, cartas de recomendación y currículum. Algunos programas suman un examen, como SAT, GRE o GMAT.',
        ],
      },
      {
        q: '¿Cuándo hay que postular?',
        a: [
          'Entre 9 y 12 meses antes del inicio de clases. Para comenzar en septiembre, la mayoría de los plazos cae entre octubre y enero; en Alemania, el plazo habitual para el semestre de invierno es el 15 de julio.',
        ],
      },
      {
        q: '¿Puedo postular si todavía no termino mi carrera o no tengo el certificado de idioma?',
        a: [
          'Muchas universidades lo permiten: entregan una oferta condicional, que se confirma cuando envías el título o el puntaje exigido. Revisa en cada programa hasta qué fecha puedes completar los documentos.',
        ],
      },
      {
        q: '¿Cuánto cuesta postular?',
        a: [
          'Depende del país. Muchas universidades públicas europeas no cobran por postular; UCAS, uni-assist y Campus France cobran una tarifa, y las universidades de Estados Unidos suelen cobrar por cada postulación. Varias ofrecen exención de la tarifa por situación económica.',
        ],
      },
    ],
    sources: [
      ['UCAS: fechas y plazos', 'https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications'],
      ['Common App', 'https://www.commonapp.org/'],
      ['uni-assist', 'https://www.uni-assist.de/en/'],
      ['Campus France Chile: postular a una formación', 'https://www.chili.campusfrance.org/postular-a-una-formacion'],
      ['Studielink', 'https://www.studielink.nl/'],
      ['University Admissions (Suecia)', 'https://www.universityadmissions.se/intl/start'],
    ],
  },

  free: {
    slug: 'estudiar-gratis-en-el-extranjero',
    label: 'Estudiar gratis',
    teaser: 'Países sin arancel, becas completas y doctorados con sueldo.',
    title: 'Estudiar gratis en el extranjero: países y becas',
    description:
      'Dónde estudiar gratis en el extranjero: países con universidades públicas sin arancel, cuánto cobran los demás y qué becas completas cubren arancel y mantención.',
    h1: 'Estudiar gratis en el extranjero: países sin arancel y becas completas',
    lead: [
      'Se puede estudiar gratis en el extranjero por tres caminos: una universidad pública que no cobra arancel, una beca completa o un doctorado con sueldo. Ninguno elimina el costo de vida, así que conviene entender qué cubre cada uno. Los valores de esta guía corresponden al año académico 2026/27 y a estudiantes de fuera de la Unión Europea.',
    ],
    sections: [
      {
        id: 'routes',
        title: 'Tres formas de estudiar gratis',
        body: [
          {
            list: [
              ['Universidad pública sin arancel', 'No pagas por las clases, pero sí tu mantención. Funciona sobre todo en Alemania, la República Checa y Brasil.'],
              ['Beca completa', 'Paga el arancel y una asignación mensual para vivir. Es la única vía realista en países de aranceles altos, como el Reino Unido o Estados Unidos.'],
              ['Doctorado con sueldo', 'En muchos países el doctorado es un empleo o viene con financiamiento incluido.'],
            ],
          },
        ],
      },
      {
        id: 'countries',
        title: 'Países donde la universidad pública no cobra arancel o cobra poco',
        body: [
          {
            table: {
              head: ['País', 'Arancel en universidades públicas', 'Ten en cuenta'],
              rows: [
                ['Alemania', 'Sin arancel en la mayoría de los estados. Pagas una contribución semestral de entre 70 y 430 €.', 'Baden-Wurtemberg cobra 1.500 € por semestre, y algunas universidades de Baviera, como la TUM, entre 2.000 y 6.000 € por semestre.'],
                ['República Checa', 'Gratis si el programa se dicta en checo, sea cual sea tu nacionalidad.', 'Los programas en inglés se pagan. Para estudiar en checo suelen pedir nivel B2.'],
                ['Brasil', 'Sin arancel en pregrado, magíster y doctorado, también para extranjeros.', 'Se estudia en portugués, y el ingreso es por examen o por programas de convenio.'],
                ['Austria', '726,72 € por semestre.', 'Las universidades de ciencias aplicadas y las privadas fijan sus propias tasas.'],
                ['Italia', 'Según el ingreso familiar: por lo general, entre 0 y 4.000 € al año.', 'Las becas regionales (DSU) también están abiertas a estudiantes internacionales.'],
                ['Francia', '2.902 € al año en licence, 3.950 € en máster y 398 € en doctorado.', 'Desde 2026 las universidades pueden eximir de ese arancel a menos estudiantes. Quienes tienen beca del gobierno francés no lo pagan.'],
                ['Argentina', 'El pregrado es gratuito para argentinos y extranjeros con residencia permanente.', 'Desde 2025 cada universidad puede cobrar a extranjeros sin residencia permanente: confírmalo antes de postular.'],
              ],
            },
          },
          'Dos países que antes eran gratuitos ya no lo son para estudiantes de fuera de la Unión Europea: **Noruega** cobra arancel desde 2023 y **Finlandia** cobra entre 9.000 y 20.000 € al año en los programas en inglés, además de 100 € por postular. En ambos, el doctorado sigue sin arancel.',
        ],
      },
      {
        id: 'living',
        title: 'Gratis no significa sin costo',
        body: [
          'Aunque no pagues arancel, debes cubrir alojamiento, comida, transporte y seguro de salud, y demostrarlo para obtener la visa. Alemania exige acreditar 992 € al mes, es decir, 11.904 € por el primer año (valor de 2026).',
          'Las visas de estudiante permiten trabajar un número limitado de horas. Sirve para complementar, no para financiar todo: arma tu presupuesto sin contar con ese ingreso.',
        ],
      },
      {
        id: 'scholarships',
        title: 'Becas completas: arancel y mantención',
        body: [
          'Una beca completa cubre el arancel y entrega una asignación para vivir; muchas suman pasajes, seguro y visa. Estas son las del catálogo; la ficha de cada una dice desde qué países se puede postular:',
          { programs: 'full' },
          'Para armar una postulación competitiva, sigue la guía [cómo conseguir una beca](guide:how-to-scholarship).',
        ],
      },
      {
        id: 'phd',
        title: 'Doctorado con sueldo o con financiamiento',
        body: [
          'En Alemania, los Países Bajos, los países nórdicos y Suiza, buena parte de los doctorandos tiene un contrato de trabajo con la universidad o con un instituto de investigación. En Estados Unidos, los programas de doctorado suelen incluir exención de arancel y un estipendio a cambio de ayudantías de docencia o de investigación.',
          'Estas plazas se publican como ofertas de empleo en el sitio de cada universidad. Si prefieres una beca, el catálogo reúne las [becas de doctorado](catalogue?level=doctorado), entre ellas [DAAD](beca:daad), las [Becas de Excelencia del Gobierno Suizo](beca:swiss-excellence) y, para quienes son de Chile, [Becas Chile](beca:becas-chile-doctorado).',
        ],
      },
      {
        id: 'choose',
        title: 'Cómo elegir tu camino',
        body: [
          {
            steps: [
              ['Define el idioma', 'Si estás dispuesto a aprender alemán, checo o portugués, se abren las universidades sin arancel. Si solo quieres estudiar en inglés, apunta a becas completas o a los magísteres en inglés de las universidades públicas alemanas.'],
              ['Calcula el costo de vida', 'Compara ciudades, no solo países: el arriendo cambia mucho entre una capital y una ciudad universitaria pequeña.'],
              ['Postula a la admisión y a las becas al mismo tiempo', 'Los plazos se cruzan y muchas becas piden la carta de aceptación. Revisa [cómo postular a una universidad](guide:admission).'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿En qué países se puede estudiar gratis?',
        a: [
          'En las universidades públicas de Alemania (en la mayoría de los estados), de la República Checa si estudias en checo y de Brasil no se paga arancel. Austria cobra 726,72 € por semestre, e Italia y Francia tienen aranceles bajos en comparación con los países de habla inglesa.',
        ],
      },
      {
        q: '¿Se puede estudiar gratis en inglés?',
        a: [
          'Sí, por dos vías. Alemania ofrece muchos magísteres en inglés en universidades públicas que no cobran arancel. La otra vía son las becas completas para programas en inglés, como [Chevening](beca:chevening), [Erasmus Mundus](beca:erasmus-mundus) o Gates Cambridge.',
        ],
      },
      {
        q: '¿Qué significa que una beca sea completa?',
        a: [
          'Que cubre el arancel y la mantención. Aun así pueden quedar fuera los pasajes, la visa, el seguro o los gastos de instalación: revisa el detalle en las bases de cada convocatoria.',
        ],
      },
      {
        q: '¿Puedo trabajar mientras estudio?',
        a: [
          'En la mayoría de los países sí, con un máximo de horas que fija la visa de estudiante. Algunas becas lo restringen aún más. Confirma las reglas en el sitio oficial de migración del país.',
        ],
      },
    ],
    sources: [
      ['DAAD: costos de estudiar y vivir en Alemania', 'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/'],
      ['TUM: aranceles para estudiantes de fuera de la UE', 'https://www.tum.de/en/studies/fees/tuition'],
      ['Study in Czechia: estudiar gratis en checo', 'https://studyin.gov.cz/en/plan-your-studies/learn-czech-study-tuition-free/'],
      ['Study in Brazil: preguntas frecuentes', 'https://www.gov.br/studyinbrazil/en/institutional/faq'],
      ['Gobierno de Austria: tasas universitarias', 'https://www.bmfwf.gv.at/en/science/studying/tuition-fees.html'],
      ['Universitaly: becas y beneficios en Italia', 'https://www.universitaly.it/en/borse-studio'],
      ['Campus France: costo de los estudios en Francia', 'https://www.campusfrance.org/fr/cout-etudes-superieures-france-frais-inscription'],
      ['Gobierno de Argentina: cambios en la educación para extranjeros', 'https://www.argentina.gob.ar/noticias/cambios-en-la-educacion-para-extranjeros'],
      ['Study in Norway: aranceles', 'https://studyinnorway.no/tuition-fees-students'],
      ['Study in Finland: aranceles y costo de vida', 'https://www.studyinfinland.fi/funding-your-studies/fees-and-cost-living'],
    ],
  },

  scholarships: {
    slug: 'becas-universitarias',
    label: 'Becas universitarias',
    teaser: 'Quién las entrega, qué cubren y dónde buscarlas.',
    title: 'Becas universitarias en el extranjero: tipos y fuentes',
    description:
      'Qué becas universitarias existen para estudiar en el extranjero: de gobiernos, de las propias universidades y de fundaciones; qué cubren y dónde encontrarlas.',
    h1: 'Becas universitarias para estudiar en el extranjero',
    lead: [
      'Las becas universitarias para estudiar en el extranjero vienen de cuatro fuentes: gobiernos, las propias universidades, organismos internacionales y fundaciones. Saber quién entrega cada beca te dice dónde se postula, qué te van a pedir y qué esperan de ti a cambio.',
    ],
    sections: [
      {
        id: 'who',
        title: 'Quién entrega las becas',
        body: [
          {
            list: [
              ['Gobiernos del país de destino', 'Buscan atraer talento y crear vínculos con otros países. Suelen ser completas y se tramitan en línea o por la embajada: [Chevening](beca:chevening) (Reino Unido), [DAAD](beca:daad) (Alemania), [MEXT](beca:mext) (Japón), [Global Korea Scholarship](beca:gks), [Türkiye Bursları](beca:turkiye-burslari), [Stipendium Hungaricum](beca:stipendium-hungaricum) o las [Becas del Gobierno Chino](beca:csc).'],
              ['Tu propio país', 'Muchos Estados pagan a sus ciudadanos estudios en el exterior. En Chile, por ejemplo, [Becas Chile](beca:becas-chile-doctorado) de ANID financia doctorados en universidades de cualquier país, a cambio de volver y retribuir.'],
              ['Las propias universidades', 'Tienen becas emblemáticas, como Gates Cambridge, Knight-Hennessy en Stanford o Lester B. Pearson en Toronto, y además rebajas de arancel y becas por mérito que se asignan al postular a la carrera.'],
              ['Organismos internacionales', 'La Comisión Europea financia [Erasmus Mundus](beca:erasmus-mundus) y las acciones Marie Skłodowska-Curie; la [OEA](beca:oea) entrega becas para estudiar en otro país miembro.'],
              ['Fundaciones', '[Fundación Carolina](beca:fundacion-carolina) (España), la Fundación Rotaria o la Fundación Alexander von Humboldt, cada una con un foco propio.'],
            ],
          },
        ],
      },
      {
        id: 'types',
        title: 'Tipos de beca según lo que premian',
        body: [
          {
            list: [
              ['Por mérito académico', 'Pesan las notas, el ranking de egreso y los logros académicos.'],
              ['Por necesidad económica', 'Consideran el ingreso de tu familia. Son comunes en universidades de Estados Unidos y en las becas regionales de Italia.'],
              ['Por liderazgo o trayectoria', 'Buscan personas que influyan en su área al volver. Chevening, por ejemplo, exige dos años de experiencia laboral.'],
              ['Por área o por país', 'Financian disciplinas o regiones prioritarias para quien entrega la beca.'],
              ['De investigación', 'Grants y fellowships para doctorado, postdoctorado o estadías, donde lo central es el proyecto.'],
            ],
          },
        ],
      },
      {
        id: 'coverage',
        title: 'Qué cubre una beca universitaria',
        body: [
          {
            list: [
              ['Completa', 'Arancel y mantención. Muchas agregan pasajes, seguro de salud y visa.'],
              ['Parcial', 'Solo una parte: la mantención sin el arancel, como [Eiffel](beca:eiffel), o un monto fijo anual, como las becas de la OEA.'],
              ['Exención de arancel', 'La universidad no te cobra, pero no entrega dinero para vivir.'],
              ['Variable', 'El monto depende del programa o de la universidad que la asigna.'],
            ],
          },
          'En cada ficha del [catálogo](catalogue) se indica qué cubre la beca y qué queda fuera.',
        ],
      },
      {
        id: 'levels',
        title: 'Becas por nivel de estudios',
        body: [
          'La mayor parte de la oferta es para posgrado. En pregrado hay menos becas y más competencia; estas son las del catálogo:',
          { programs: 'pregrado' },
          'Para posgrado, filtra el catálogo por [magíster](catalogue?level=magister) o [doctorado](catalogue?level=doctorado).',
        ],
      },
      {
        id: 'where',
        title: 'Dónde buscar becas universitarias',
        body: [
          {
            list: [
              ['En la universidad a la que postulas', 'Busca la sección «Scholarships», «Funding» o «Financial aid». Muchas becas propias no aparecen en ningún otro buscador.'],
              ['En los portales oficiales de cada país', 'Por ejemplo, la [base de datos de becas del DAAD](https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/) para Alemania o Campus France para Francia.'],
              ['En las agencias de tu país', 'Las de cooperación internacional o de ciencia suelen difundir becas de otros gobiernos. En Chile son la [AGCID](https://www.agcid.gob.cl/) y ANID, que administra Becas Chile.'],
              ['En la embajada del país de destino', 'Varias becas de gobierno, como la coreana GKS o las del Gobierno Chino, se tramitan ahí. En MEXT, los papeles se entregan en AGCID y la embajada toma los exámenes.'],
              ['En el catálogo de StudyCompass', 'Reúne [becas y grants para personas de todo el mundo](catalogue): eliges tu país y tus estudios y ves solo las que te sirven, con cobertura, calendario, requisitos y enlace a la fuente oficial.'],
            ],
          },
        ],
      },
      {
        id: 'requirements',
        title: 'Requisitos habituales',
        body: [
          {
            list: [
              'Nacionalidad o residencia en un país elegible.',
              'Título o nivel de estudios previo, con notas sobre un mínimo.',
              'Certificado del idioma de enseñanza.',
              'Límite de edad en varias becas de gobierno, como MEXT, GKS o Türkiye Bursları.',
              'Experiencia laboral en las becas orientadas a liderazgo.',
              'Carta de aceptación o postulación en curso a la universidad.',
              'Compromiso de volver a tu país, en becas como Chevening, [Fulbright](beca:fulbright) o Becas Chile.',
            ],
          },
          'Cómo cumplirlos y armar la postulación está en [cómo conseguir una beca](guide:how-to-scholarship).',
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué diferencia hay entre una beca universitaria y una beca de gobierno?',
        a: [
          'La beca universitaria la entrega la propia universidad y normalmente se pide junto con la admisión. La beca de gobierno la entrega un Estado, tiene su propia convocatoria y calendario, y a menudo te deja elegir entre muchas universidades del país.',
        ],
      },
      {
        q: '¿Hay becas universitarias para pregrado?',
        a: [
          'Sí, pero son menos que las de posgrado. Las ofrecen sobre todo gobiernos, como los de Japón, Corea del Sur, Turquía, Hungría y China, y algunas universidades, como la de Toronto con la beca Lester B. Pearson.',
        ],
      },
      {
        q: '¿Se pueden combinar dos becas?',
        a: [
          'Depende de las bases. La mayoría de las becas completas prohíbe recibir otro financiamiento por el mismo concepto, pero una beca parcial suele poder combinarse con una exención de arancel o con ayudas de la universidad.',
        ],
      },
      {
        q: '¿Hay que devolver una beca?',
        a: [
          'No: una beca no es un crédito. Sin embargo, varias fijan obligaciones, como terminar los estudios o volver a tu país por un tiempo, y pueden exigir la devolución de los fondos si no las cumples.',
        ],
      },
    ],
    sources: [
      ['DAAD: base de datos de becas', 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/'],
      ['AGCID', 'https://www.agcid.gob.cl/'],
      ['ANID: Becas Chile', 'https://anid.cl/capital-humano-e-insercion/becas-en-el-extranjero-becas-chile/'],
      ['Universitaly: becas y beneficios en Italia', 'https://www.universitaly.it/en/borse-studio'],
    ],
  },

  'how-to-scholarship': {
    slug: 'como-conseguir-una-beca',
    label: 'Cómo conseguir una beca',
    teaser: 'Qué evalúan los comités y cómo armar una postulación sólida.',
    title: 'Cómo conseguir una beca para estudiar en el extranjero',
    description:
      'Cómo conseguir una beca paso a paso: elegir programas donde calificas, ordenar el calendario, escribir la carta de motivación y evitar los errores que dejan fuera.',
    h1: 'Cómo conseguir una beca para estudiar en el extranjero',
    lead: [
      'Conseguir una beca depende menos de tener las mejores notas que de postular a los programas correctos con una postulación completa y bien argumentada. Esta guía explica qué evalúan los comités y cómo preparar cada parte, desde 18 meses antes hasta la entrevista.',
    ],
    sections: [
      {
        id: 'criteria',
        title: 'Qué evalúan los comités de selección',
        body: [
          {
            list: [
              ['Mérito académico', 'Notas, ranking de egreso, publicaciones o premios. Es el piso, no lo que decide.'],
              ['Un proyecto coherente', 'Qué quieres estudiar, por qué en ese programa y para qué. Las tres respuestas deben calzar entre sí y con tu trayectoria.'],
              ['Impacto', 'Qué harás con lo aprendido. Las becas de gobierno quieren saber qué aportarás a tu país o a tu área.'],
              ['Ajuste con la beca', 'Cada programa tiene objetivos propios: liderazgo en [Chevening](beca:chevening), investigación en [DAAD](beca:daad), estudios de paz en Rotary. Tu postulación debe hablarle a ese objetivo.'],
              ['Viabilidad', 'Idioma certificado, admisión encaminada y un plan realista.'],
            ],
          },
        ],
      },
      {
        id: 'steps',
        title: 'Cómo conseguir una beca en nueve pasos',
        body: [
          {
            steps: [
              ['Empieza entre 12 y 18 meses antes', 'Es el tiempo que toman el examen de idioma, las cartas y las legalizaciones.'],
              ['Filtra por elegibilidad antes que por prestigio', 'Descarta de inmediato las becas donde no cumples nacionalidad, edad, título o años de experiencia. En el [catálogo](catalogue) puedes filtrar por nivel, país y cobertura.'],
              ['Arma un calendario', 'Anota apertura, cierre y resultados de cada beca y de cada admisión. La página de [postulaciones abiertas](open) muestra qué recibe postulaciones este mes.'],
              ['Rinde el examen de idioma temprano', 'Así te queda margen para repetirlo si no alcanzas el puntaje.'],
              ['Reúne los documentos', 'Título, notas, pasaporte y legalizaciones. La lista está en [antes de postular](prep).'],
              ['Escribe la carta de motivación', 'Es lo que más pesa cuando los puntajes son parecidos. Más abajo está qué incluir.'],
              ['Elige bien quién te recomienda', 'Mejor alguien que conozca tu trabajo de cerca que un nombre conocido. Entrégale tu currículum, el borrador de tu carta y la fecha límite.'],
              ['Postula a la universidad en paralelo', 'Muchas becas exigen la carta de aceptación o haber postulado ya. Revisa [cómo postular a una universidad](guide:admission).'],
              ['Prepara la entrevista', 'Repasa tu postulación, ten ejemplos concretos y una respuesta clara a «¿por qué tú?» y «¿qué harás al volver?».'],
            ],
          },
        ],
      },
      {
        id: 'letter',
        title: 'La carta de motivación: qué incluir',
        body: [
          {
            list: [
              'Un comienzo concreto: qué problema o pregunta te mueve, no una frase sobre tus sueños de infancia.',
              'Evidencia: proyectos, resultados y responsabilidades, con cifras cuando las haya.',
              'Por qué ese programa y esa universidad: ramos, profesores o líneas de investigación específicas.',
              'Qué harás después y cómo se conecta con los objetivos de la beca.',
              'Respuesta exacta a lo que pregunta el formulario, dentro del límite de palabras.',
            ],
          },
          'Escribe una carta por beca. Una carta genérica se nota en la primera lectura.',
        ],
      },
      {
        id: 'chances',
        title: 'Cómo mejorar tus posibilidades',
        body: [
          {
            list: [
              ['Postula a varias becas a la vez', 'Entre tres y seis en las que cumplas bien los requisitos.'],
              ['Mira más allá de las becas famosas', 'Las becas de universidades y de gobiernos menos conocidos suelen recibir menos postulaciones.'],
              ['Combina fuentes', 'Una beca parcial más una exención de arancel puede equivaler a una completa.'],
              ['Pide ayuda en tu universidad', 'La oficina de relaciones internacionales conoce convenios y plazos internos, y a veces debe nominarte.'],
              ['Habla con exbecarios', 'Te dirán qué valoró el comité y cómo fue la entrevista.'],
            ],
          },
        ],
      },
      {
        id: 'mistakes',
        title: 'Errores que dejan fuera',
        body: [
          {
            list: [
              'Postular sin cumplir un requisito excluyente, como el límite de edad o los años de experiencia.',
              'Enviar la postulación incompleta o con documentos sin legalizar.',
              'Confundir la hora de cierre: los plazos suelen estar en la hora del país que entrega la beca.',
              'No respetar el formato o el límite de palabras.',
              'Depender de una sola beca.',
            ],
          },
        ],
      },
      {
        id: 'scams',
        title: 'Cuidado con las estafas',
        body: [
          'Las grandes becas de gobierno no cobran por postular: [Chevening](beca:chevening), [Türkiye Bursları](beca:turkiye-burslari), [Stipendium Hungaricum](beca:stipendium-hungaricum) y las [becas del Gobierno Suizo](beca:swiss-excellence) son gratuitas. Nadie puede «asegurarte» una beca a cambio de un pago.',
          'Postula solo en el sitio oficial de la institución, que encontrarás enlazado en cada ficha del [catálogo](catalogue), y desconfía de correos que piden datos bancarios o un depósito para «liberar» fondos.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué notas necesito para conseguir una beca?',
        a: [
          'No hay un número universal. Cada programa fija su mínimo y, sobre ese piso, decide el conjunto: proyecto, experiencia, cartas e idioma. Con notas medias, una postulación coherente a un programa donde calzas bien puede ganarle a un promedio alto con una carta genérica.',
        ],
      },
      {
        q: '¿Puedo conseguir una beca sin dominar el inglés?',
        a: [
          'Sí. La [Fundación Carolina](beca:fundacion-carolina) financia estudios en español, y las becas de los gobiernos de Corea del Sur y [Turquía](beca:turkiye-burslari), y la de Japón para pregrado, incluyen un año del idioma local antes de los estudios.',
        ],
      },
      {
        q: '¿A cuántas becas conviene postular?',
        a: [
          'A varias en paralelo, entre tres y seis, siempre que cumplas los requisitos de cada una y puedas preparar una carta específica para cada postulación.',
        ],
      },
      {
        q: '¿Es más fácil conseguir una beca de magíster o de pregrado?',
        a: [
          'Hay muchas más becas para magíster y doctorado. En pregrado la oferta es menor y se concentra en becas de gobierno y en unas pocas universidades.',
        ],
      },
    ],
    sources: [
      ['Chevening en Chile', 'https://www.chevening.org/scholarship/chile/'],
      ['Comisión Fulbright Chile: becas', 'https://fulbrightchile.cl/becas/'],
      ['ANID: Becas Chile', 'https://anid.cl/capital-humano-e-insercion/becas-en-el-extranjero-becas-chile/'],
      ['Comisión Europea: Erasmus Mundus Joint Masters', 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters'],
    ],
  },

  internships: {
    slug: 'pasantias-en-universidades',
    label: 'Pasantías en universidades',
    teaser: 'Programas de investigación con financiamiento e intercambios.',
    title: 'Pasantías en universidades extranjeras: guía y programas',
    description:
      'Pasantías en universidades del extranjero: programas de investigación con financiamiento, intercambios y estadías cortas, requisitos y cómo conseguir un cupo.',
    h1: 'Pasantías y estadías de investigación en universidades extranjeras',
    lead: [
      'Una pasantía en una universidad extranjera te permite trabajar unas semanas o meses en un grupo de investigación sin matricularte en una carrera completa. Hay programas que pagan pasaje y mantención, intercambios a través de tu universidad y estadías que puedes gestionar por tu cuenta escribiéndole a un profesor.',
    ],
    sections: [
      {
        id: 'types',
        title: 'Qué tipos de pasantía universitaria existen',
        body: [
          {
            list: [
              ['Pasantía de investigación de verano', 'De 8 a 13 semanas en un laboratorio, para estudiantes de pregrado o magíster. Se realiza en el verano del hemisferio norte, entre junio y septiembre.'],
              ['Estadía de investigación', 'De dos a seis meses como estudiante visitante, por lo general durante el magíster o el doctorado.'],
              ['Intercambio', 'Un semestre o un año de ramos en una universidad con convenio; a veces incluye un proyecto o una práctica.'],
              ['Estadía postdoctoral', 'Para quienes ya tienen doctorado, con fellowships como Humboldt o Marie Skłodowska-Curie.'],
            ],
          },
          'No es lo mismo que una práctica profesional en una empresa: aquí el anfitrión es una universidad o un centro de investigación.',
        ],
      },
      {
        id: 'programs',
        title: 'Programas con financiamiento para estudiantes internacionales',
        body: [
          'Estos programas aceptan postulantes de cualquier país o de universidades asociadas, y cubren buena parte de los gastos. Los montos corresponden a las convocatorias de 2026 y 2027:',
          {
            table: {
              head: ['Programa', 'Para quién', 'Qué cubre', 'Cuándo se postula'],
              rows: [
                ['Mitacs Globalink Research Internship (Canadá)', 'Estudiantes de pregrado de las universidades asociadas, que figuran en el sitio de Mitacs.', '12 semanas, con aportes para pasaje, alojamiento y alimentación.', 'Suele abrir entre agosto y septiembre.'],
                ['CERN Summer Student Programme (Suiza)', 'Estudiantes de pregrado o magíster en física, ingeniería, computación o matemáticas, con al menos tres años cursados. Todas las nacionalidades.', 'De 8 a 13 semanas, con 94 CHF por día, seguro de salud y ayuda para el viaje.', 'Cierra en enero (el 21 de enero para 2027).'],
                ['Summer@EPFL (Suiza)', 'Estudiantes de pregrado, desde segundo año, o de magíster en computación, telecomunicaciones o ingeniería eléctrica.', 'De dos a tres meses, con 1.800 CHF al mes y los pasajes.', 'Cierra el domingo más cercano al 1 de diciembre.'],
                ['OIST Research Internship (Japón)', 'Estudiantes de los dos últimos años de pregrado, de magíster o titulados.', 'De cuatro a seis meses, con pasaje, alojamiento y 2.400 JPY por día hábil. Postular cuesta 5.000 JPY.', 'Dos llamados: 15 de abril y 15 de octubre.'],
                ['KAUST Visiting Student Research Program (Arabia Saudita)', 'Estudiantes de pregrado desde tercer año o de magíster en ciencias e ingeniería, con promedio mínimo de 3,5 sobre 4.', 'De dos a seis meses, con 1.000 USD al mes, alojamiento y pasajes.', 'Abierto todo el año.'],
              ],
            },
          },
          'Del catálogo de StudyCompass, estos programas financian intercambios y estadías cortas:',
          { programs: 'intercambio' },
          'Y estos financian postdoctorados y estadías de investigación:',
          { programs: 'investigacion' },
        ],
      },
      {
        id: 'exchange',
        title: 'Intercambio a través de tu universidad',
        body: [
          'La vía más simple suele estar en tu propia universidad. La oficina de relaciones internacionales administra los convenios bilaterales, que te permiten cursar un semestre fuera, por lo general sin pagar arancel en la universidad de destino.',
          'Pregunta también por **Erasmus+**: su línea de movilidad internacional de créditos financia estadías de dos a doce meses en Europa para estudiantes de universidades socias de fuera de la Unión Europea. Se postula en tu propia universidad.',
          'Canadá ofrece además [ELAP](beca:elap), que financia un semestre de intercambio o investigación y se tramita entre las dos universidades.',
        ],
      },
      {
        id: 'find',
        title: 'Cómo conseguir una pasantía por tu cuenta',
        body: [
          {
            steps: [
              ['Identifica grupos de investigación', 'Busca laboratorios que trabajen en lo que te interesa y lee uno o dos de sus artículos recientes.'],
              ['Escribe a quien dirige el grupo', 'Un correo breve: quién eres, qué has hecho, por qué ese grupo, en qué fechas podrías ir y cómo piensas financiarlo. Adjunta currículum y concentración de notas.'],
              ['Insiste una vez', 'Si no responden en dos semanas, envía un recordatorio corto. Escribe a varios grupos en paralelo.'],
              ['Pregunta por financiamiento', 'Algunos grupos tienen fondos para visitantes; otros te pedirán llegar con una beca o con apoyo de tu universidad.'],
              ['Formaliza la estadía', 'Pide una carta de invitación y averigua qué estatus tendrás, qué seguro necesitas y qué visa corresponde.'],
            ],
          },
        ],
      },
      {
        id: 'requirements',
        title: 'Requisitos habituales',
        body: [
          {
            list: [
              'Ser estudiante regular o haberte titulado hace poco.',
              'Buenas notas en los ramos del área.',
              'Inglés de nivel B2 o superior; no siempre con certificado.',
              'Una o dos cartas de recomendación de profesores.',
              'Autorización de tu universidad, si la estadía ocurre durante el semestre.',
              'La visa adecuada: una estadía de investigación no siempre se puede hacer con visa de turista.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Las pasantías en universidades son pagadas?',
        a: [
          'Las de los programas con financiamiento sí: cubren mantención y, por lo general, pasajes y alojamiento. Las que gestionas por tu cuenta muchas veces no tienen pago, así que pregunta por fondos antes de comprometerte.',
        ],
      },
      {
        q: '¿Puedo hacer una pasantía en el extranjero si estudio en América Latina?',
        a: [
          'Sí. Programas como el CERN Summer Student Programme, OIST o KAUST aceptan estudiantes de cualquier país, y Mitacs Globalink y ELAP trabajan con universidades de América Latina.',
        ],
      },
      {
        q: '¿Qué diferencia hay entre pasantía, intercambio y estadía de investigación?',
        a: [
          'En un intercambio cursas ramos que se convalidan en tu carrera. En una pasantía o estadía de investigación trabajas en un proyecto dentro de un grupo; «pasantía» suele usarse para estudiantes de pregrado y magíster, y «estadía», para doctorado y postdoctorado.',
        ],
      },
      {
        q: '¿Sirve una pasantía para postular después a un magíster o doctorado?',
        a: [
          'Mucho. Te da experiencia de investigación demostrable y una carta de recomendación de un académico del país al que quieres volver, dos cosas que pesan en la admisión y en las becas.',
        ],
      },
    ],
    sources: [
      ['CERN: Summer Student Programme', 'https://home.cern/summer-student-programme/'],
      ['Summer@EPFL', 'https://summer.epfl.ch/'],
      ['OIST: Research Internship', 'https://www.oist.jp/admissions/research-internship/program-description'],
      ['KAUST: pasantías (VSRP)', 'https://admissions.kaust.edu.sa/study/internships'],
      ['Mitacs Globalink Research Internship', 'https://www.mitacs.ca/our-programs/globalink-research-internship-students/'],
      ['Comisión Europea: Erasmus+', 'https://erasmus-plus.ec.europa.eu/'],
    ],
  },
};
