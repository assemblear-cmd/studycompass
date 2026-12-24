// Portafolio: textos en español. El formato está descrito en src/portfolio/index.mjs.

import exchange from './es/exchange.mjs';
import language from './es/language.mjs';
import aid from './es/aid.mjs';

export default {
  root: '/portafolio/',
  label: 'Portafolio',
  title: 'Cómo fortalecer tu portafolio para estudiar fuera',
  description:
    'Cómo fortalecer tu portafolio para un pregrado, un magíster, un doctorado, un intercambio, un curso de idiomas o ayuda financiera: qué valora cada selección.',
  h1: 'Cómo fortalecer tu portafolio',
  lead: [
    'Tu portafolio es todo aquello por lo que un comité te juzga: notas, proyectos, experiencia, recomendaciones, cartas e idiomas. Cada programa valora algo distinto. Elige una dirección y luego un programa: verás qué evalúa esa selección y qué hacer antes del cierre.',
  ],
  ui: {
    tracksTitle: 'Adónde quieres ir',
    otherTracks: 'Otras direcciones',
    homeIntro: 'Qué valora cada selección y qué hacer antes del cierre. Para pregrado, magíster, doctorado e intercambio, programa por programa.',
    programsTitle: 'Elige un programa',
    programsIntro: 'Abre el que te interesa: adentro están los criterios de su selección y lo que puedes hacer para cumplirlos.',
    hidden: 'Programas ocultos: {n}. El país de tu perfil es {country} y no lo admiten.',
    showAll: 'Mostrar todos',
    values: 'Qué evalúa la selección',
    do: 'Qué hacer',
    only: '{track}: qué sumar',
    basis: 'Según fuentes oficiales:',
    summaryTitle: 'Cómo fortalecer tu postulación',
    general: 'Consejos generales:',
  },
  sections: [
    {
      id: 'start',
      title: 'Por dónde empezar',
      body: [
        {
          steps: [
            ['Elige dos o tres programas', 'Prepararte para una selección concreta es más fácil que mejorar todo a la vez. Empieza por los que tienen [requisitos](catalogue) que cumples.'],
            ['Compárate con los criterios', 'Anota los criterios de selección. Junto a cada uno escribe un hecho sobre ti y el documento que lo prueba. Las líneas vacías son tu plan.'],
            ['Parte por lo que toma meses', 'El idioma, la experiencia y los proyectos no se apuran al final. Deja los textos y el formato para lo último.'],
            ['Reúne las pruebas de inmediato', 'Guarda certificados, cartas, enlaces y cifras mientras los recuerdan quienes pueden confirmarlos.'],
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Qué cuenta como prueba',
      body: [
        {
          table: {
            head: ['Qué mostrar', 'Cómo probarlo', 'Qué no convence'],
            rows: [
              ['Preparación académica', 'Certificado de notas, lugar en la promoción, ramos del área, resultados de exámenes.', 'Una lista de cursos en línea sin ningún resultado.'],
              ['Iniciativa y liderazgo', 'Qué empezaste, quiénes participaron, qué cambió. Una carta de un socio o de la organización.', 'El nombre de un cargo sin contar qué hiciste.'],
              ['Habilidades de investigación', 'Un trabajo, código o datos con enlace, la opinión de quien te supervisó.', 'La frase «me interesa la ciencia».'],
              ['Aporte a la comunidad', 'Fechas, horas, resultado, un contacto en la organización.', 'Una actividad de un día para sumar una línea al currículum.'],
              ['Idiomas', 'Un certificado vigente, estudios o trabajo en ese idioma.', 'Decir que lo hablas «fluido».'],
            ],
          },
        },
      ],
    },
    {
      id: 'time',
      title: 'Qué alcanzas a hacer con el tiempo que queda',
      body: [
        {
          list: [
            ['Más de un año', 'Mejora el idioma, empieza un proyecto o una investigación, suma la experiencia que pide el programa.'],
            ['Seis meses', 'Lleva un proyecto hasta un resultado, rinde los exámenes y ponte de acuerdo con quienes te recomendarán.'],
            ['Un mes', 'No empieces algo nuevo solo para el currículum. Describe mejor lo que ya hiciste: el problema, tu parte, el resultado. Reescribe tus cartas según los criterios.'],
          ],
        },
      ],
    },
    {
      id: 'honesty',
      title: 'Solo la verdad',
      body: [
        'Fortalecer un portafolio es hacer más y mostrarlo con más claridad, no atribuirte lo que no hiciste. Los documentos se revisan, a quienes te recomiendan les escriben y en la entrevista piden detalles.',
        'Revisa qué dice el programa sobre la inteligencia artificial: Chevening, por ejemplo, prohíbe usarla para escribir las respuestas del formulario.',
      ],
    },
  ],
  tracks: {
    bachelor: {
      slug: 'pregrado',
      label: 'Pregrado',
      teaser: 'Notas, exámenes, proyectos y recomendaciones de profesores.',
      title: 'Portafolio para un pregrado en el extranjero',
      description:
        'Cómo fortalecer tu portafolio para un pregrado en el extranjero: criterios de programas concretos, plan de dos años, proyectos, recomendaciones y vacíos.',
      h1: 'Cómo fortalecer tu portafolio para el pregrado',
      lead: [
        'Para el pregrado se miran tus años de colegio: notas, exámenes, idioma y lo que hiciste además de las clases. Primero elige un programa y lee sus criterios; más abajo están los consejos que sirven para cualquiera.',
      ],
      sections: [
        {
          id: 'build',
          title: 'De qué se compone un buen portafolio',
          body: [
            {
              list: [
                ['Los ramos de tu área', 'Averigua qué asignaturas importan para la carrera que quieres y cuida primero esas. Notas que suben de un año a otro también son un argumento.'],
                ['El examen correcto', 'Nacional, de admisión o internacional: revisa cuál acepta tu programa y deja tiempo para repetirlo.'],
                ['Una o dos actividades en serio', 'Dedicarte mucho tiempo a una sola cosa dice más de ti que diez talleres de un mes.'],
                ['Una prueba de la carrera', 'Una aplicación, un experimento, una investigación escolar, una exposición, una olimpiada: muestra que ya probaste lo que quieres estudiar.'],
                ['La recomendación de un profesor', 'Pídela a quien vio tu trabajo y puede dar un ejemplo, no solo repetir una nota.'],
              ],
            },
          ],
        },
        {
          id: 'plan',
          title: 'Plan según el tiempo',
          body: [
            {
              steps: [
                ['Dos años antes', 'Elige área y países, revisa las asignaturas obligatorias y empieza a preparar el examen de idioma.'],
                ['Un año antes', 'Haz un examen de idioma de práctica, lleva tu proyecto a un resultado que se pueda mostrar y habla con tus profesores sobre las recomendaciones.'],
                ['Seis meses antes', 'Rinde los exámenes, encarga las traducciones y escribe los borradores de tus cartas.'],
                ['Un mes antes', 'Dale tus cartas a alguien que te conozca: ¿te reconoce? Revisa la lista de documentos en la página de requisitos del programa.'],
              ],
            },
          ],
        },
        {
          id: 'gaps',
          title: 'Si te falta algo',
          body: [
            {
              list: [
                ['Notas intermedias', 'Busca programas que no se queden en el promedio y muestra tus fortalezas: los ramos del área, tu progreso, un proyecto.'],
                ['No tienes olimpiadas', 'Si el programa no las exige, sirve cualquier resultado terminado: una investigación, un sitio, un artículo, un curso con trabajo final.'],
                ['No hay talleres ni concursos cerca', 'Un trabajo parcial, ayudar a tu familia o cuidar a tus hermanos también es experiencia. Cuenta de qué eras responsable y qué aprendiste.'],
                ['Una carrera creativa', 'Lo que cuenta son las obras. Elige las mejores, muestra el proceso y respeta las reglas de la universidad sobre cantidad y formato.'],
              ],
            },
            'El proceso de admisión está explicado en la guía [Cómo postular a una universidad en el extranjero](guide:admission).',
          ],
        },
      ],
      faq: [
        { q: '¿Necesito olimpiadas?', a: ['No, salvo que el programa las pida. Son una forma de mostrar interés por una materia, y un proyecto o una investigación pueden cumplir el mismo papel.'] },
        { q: '¿Qué escribo si todavía no tengo experiencia?', a: ['Describe lo que hiciste en el colegio y en tu casa: la tarea, tu parte y el resultado. El comité sabe que tienes 17 años y espera curiosidad y responsabilidad, no una carrera.'] },
        { q: '¿Puedo postular un año después de salir del colegio?', a: ['Depende del programa: muchos ponen un límite de edad o de año de egreso. Revísalo en los requisitos y explica en la carta qué hiciste ese año.'] },
      ],
    },
    master: {
      slug: 'magister',
      label: 'Magíster o maestría',
      teaser: 'Una historia coherente, experiencia, tesis y cartas según los criterios.',
      title: 'Portafolio para un magíster en el extranjero',
      description:
        'Cómo fortalecer tu portafolio para un magíster en el extranjero: qué evalúan Chevening, Erasmus Mundus y otros programas, y cómo mostrar tu experiencia.',
      h1: 'Cómo fortalecer tu portafolio para el magíster',
      lead: [
        'En el magíster se mira hacia dónde vas: qué estudiaste, qué has hecho y por qué necesitas ese programa. Los criterios cambian mucho: unos ponen primero las notas y otros la experiencia y el liderazgo. Abre tu programa y luego vuelve a los consejos generales.',
      ],
      sections: [
        {
          id: 'build',
          title: 'De qué se compone un buen portafolio',
          body: [
            {
              list: [
                ['Una historia coherente', 'Tu carrera, tu experiencia y el programa deben explicarse entre sí. Ponte a prueba: ¿se puede contar tu postulación en una frase?'],
                ['Ramos del área', 'Destaca en el currículum los cursos en que se apoya el programa. Si sabes tu lugar en la promoción, inclúyelo y pide un certificado.'],
                ['La tesis o un proyecto grande', 'Prepara media página: la pregunta, el método, la conclusión, tu parte. Te servirá para la carta y la entrevista.'],
                ['Experiencia con resultados', 'En vez de funciones, escribe resultados: cómo estaban las cosas, qué hiciste tú, qué cambió.'],
                ['Recomendaciones distintas', 'Si las reglas lo permiten, que una persona hable de tus estudios y otra de tu trabajo. Dos cartas iguales suman poco.'],
              ],
            },
          ],
        },
        {
          id: 'plan',
          title: 'Plan según el tiempo',
          body: [
            {
              steps: [
                ['Un año antes o más', 'Suma la experiencia que exige el programa y elige el tema en torno al cual se arma tu historia.'],
                ['Seis meses antes', 'Rinde el examen de idioma, pide las recomendaciones y escribe una o dos páginas sobre por qué quieres ese programa.'],
                ['Tres meses antes', 'Elige tus ejemplos para cada programa: un ejemplo por criterio.'],
                ['Un mes antes', 'Revisa los límites de palabras y el formato, y pide a un colega que te haga preguntas incómodas sobre tu postulación.'],
              ],
            },
          ],
        },
        {
          id: 'gaps',
          title: 'Si te falta algo',
          body: [
            {
              list: [
                ['Cambias de área', 'Muestra el puente: un curso con trabajo final, un proyecto entre ambas áreas, una práctica. Y di qué aportas desde tu carrera anterior.'],
                ['Un promedio modesto', 'Revisa el mínimo del programa. Si lo cumples, destaca los ramos del área, tu progreso y la tesis; explica un mal período en una frase, sin excusas.'],
                ['Poca experiencia', 'No cuenta solo el trabajo con contrato: también prácticas, voluntariado y proyectos propios. Pero revisa qué acepta tu programa.'],
                ['Diseño, arquitectura, informática', 'Adjunta un portafolio de trabajos: menos proyectos, cada uno con el problema, tu parte y el resultado. Para código, un repositorio abierto con una descripción clara.'],
              ],
            },
          ],
        },
      ],
      faq: [
        { q: '¿Qué pesa más, las notas o la experiencia?', a: ['Depende del programa. Chevening exige experiencia laboral, mientras que muchas becas universitarias parten por las notas. Por eso, lee primero los criterios y después decide en qué usar tu tiempo.'] },
        { q: '¿Sirven los cursos en línea?', a: ['Sí, si cubren un vacío concreto y terminan en un trabajo que puedas mostrar. Una lista larga de certificados sin resultados no suma casi nada.'] },
        { q: '¿Puedo usar la misma carta para todos los programas?', a: ['Los hechos, sí; la carta, no. Los programas tienen objetivos y criterios distintos, y tu respuesta debe hablar de ellos. Arma un conjunto de ejemplos propios y elige cada vez los adecuados.'] },
      ],
    },
    phd: {
      slug: 'doctorado',
      label: 'Doctorado e investigación',
      teaser: 'Proyecto de investigación, supervisor y huellas de tu trabajo.',
      title: 'Portafolio para un doctorado: cómo fortalecerlo',
      description:
        'Cómo fortalecer tu portafolio para un doctorado o postdoctorado: criterios de cada programa, proyecto, carta al supervisor y qué hacer sin publicaciones.',
      h1: 'Cómo fortalecer tu portafolio para el doctorado',
      lead: [
        'En doctorado y postdoctorado se busca a quien va a investigar: importan la pregunta que planteas y las pruebas de que puedes responderla. Abre tu programa para ver sus criterios; más abajo está lo que sirve para cualquiera.',
      ],
      sections: [
        {
          id: 'build',
          title: 'De qué se compone un buen portafolio',
          body: [
            {
              list: [
                ['El proyecto de investigación', 'Una pregunta clara, qué se sabe, qué falta, el método, un plan por año y los riesgos. Comprueba que lo entienda alguien de un área cercana.'],
                ['Huellas de tu trabajo', 'La tesis, un preprint, una ponencia, un conjunto de datos, código. Junto a cada una escribe qué hiciste tú.'],
                ['Dominio del método', 'Muestra que ya trabajaste con el método del que depende tu proyecto, o planifica cuándo y dónde lo aprenderás.'],
                ['El grupo adecuado', 'Explica por qué ese supervisor y ese laboratorio: datos, equipos, trabajos recientes.'],
                ['Recomendaciones de investigadores', 'Vale más quien trabajó contigo en un problema y puede contar cómo piensas que un nombre famoso sin detalles.'],
              ],
            },
          ],
        },
        {
          id: 'supervisor',
          title: 'Cómo escribir a un futuro supervisor',
          body: [
            {
              steps: [
                ['Lee dos o tres trabajos recientes', 'Y encuentra el punto en que tu pregunta los continúa.'],
                ['Escribe breve', 'Quién eres, cuál es tu pregunta, cómo se conecta con su trabajo y qué pides: una conversación, su acuerdo, una carta de aceptación.'],
                ['Adjunta tu currículum y una página del proyecto', 'Si el proyecto es más largo, envíalo cuando te lo pidan.'],
                ['Recuérdalo una vez', 'Espera unas dos semanas. Si no hay respuesta, escribe a otra persona: el silencio suele hablar de su carga de trabajo, no de ti.'],
              ],
            },
            'No mandes el mismo mensaje a decenas de personas: se nota en las primeras líneas.',
          ],
        },
        {
          id: 'gaps',
          title: 'Si te falta algo',
          body: [
            {
              list: [
                ['No tienes publicaciones', 'No todos los doctorados las exigen. Publica tu tesis o un preprint, presenta en un congreso de estudiantes, colabora en el proyecto de otra persona.'],
                ['Una tesis sobre otro tema', 'Muestra lo que tienen en común: el método, los datos, la forma de preguntar. Y di qué has leído y hecho ya sobre el tema nuevo.'],
                ['Una pausa en tu carrera', 'Di el motivo y las fechas. Algunos programas descuentan las pausas al contar los años de experiencia: revisa las reglas.'],
                ['Te falta un método', 'Una escuela de verano, una pasantía o un proyecto conjunto seis meses antes de postular convence más que la promesa de aprender.'],
              ],
            },
          ],
        },
      ],
      faq: [
        { q: '¿Necesito publicaciones para un doctorado?', a: ['A menudo no: pesan más la tesis, el proyecto y las recomendaciones. En un postdoctorado, la lista de publicaciones ya es uno de los argumentos principales. La respuesta exacta está en los criterios del programa.'] },
        { q: '¿Puedo cambiar de tema después de la admisión?', a: ['El proyecto suele afinarse con el supervisor, pero una beca puede pedir autorización para cambios grandes. Revisa sus reglas antes de postular.'] },
        { q: '¿Y si todavía ningún supervisor aceptó?', a: ['Revisa si necesitas su acuerdo al postular. Si es así, escribe a varios investigadores con meses de anticipación. Si no, nombra los grupos que te sirven y explica por qué.'] },
      ],
    },
    exchange,
    language,
    aid,
  },
};
