// France Excellence Eiffel. Formato: src/becas/index.mjs.

export default {
  name: 'Beca Eiffel',
  short: 'Beca Eiffel (Francia)',
  year: 2027,
  description:
    'Beca Eiffel 2027 desde Chile: 1.200 € al mes en magíster y 2.000 € en doctorado, requisitos de edad y por qué te postula la universidad francesa.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'France Excellence Eiffel es la beca del Ministerio de Asuntos Exteriores de Francia para magíster y doctorado. Da una asignación mensual, pasajes y seguro, y tiene una particularidad: **no postulas tú**. Te presenta la universidad o escuela francesa, que primero hace su propia selección.',
    'Por eso la fecha que importa no es la de Campus France en enero, sino la que cada institución fija entre octubre y diciembre.',
  ],
  applyAt: 'En la universidad o escuela francesa, que envía la candidatura a Campus France',
  calls: [
    { name: 'Sesión 2027: plazos internos para estudiantes', state: 'closed', dates: 'Los que encontramos vencieron entre el 2 de noviembre y el 11 de diciembre de 2026' },
    { name: 'Sesión 2027: envío de las instituciones a Campus France', opens: '2026-10-02', closes: '2027-01-06', dates: '2 de octubre de 2026 al 6 de enero de 2027' },
    { name: 'Sesión 2028', state: 'soon', dates: 'Sin publicar. Las dos últimas abrieron a comienzos de octubre' },
  ],
  status: [
    'Si aún no entregaste tu candidatura a una institución francesa, la sesión 2027 está prácticamente cerrada para ti. La única salida es que una escuela te confirme por escrito que todavía puede presentarte antes del 6 de enero.',
    'Los resultados se publican a partir del 12 de abril de 2027. Para la sesión 2028, empieza a escribir a las universidades en septiembre.',
  ],
  who: [
    {
      list: [
        ['Nacionalidad', 'Cualquiera, menos la francesa. Con doble nacionalidad chilena y francesa no puedes postular.'],
        ['Edad en magíster', 'Hasta 29 años. En la sesión 2027, nacidos después del 31 de marzo de 1997.'],
        ['Edad en doctorado', 'Hasta 35 años: nacidos después del 31 de marzo de 1991.'],
        ['Residencia', 'Para magíster no puedes estar ya estudiando en Francia. En doctorado se puede, pero tienen prioridad quienes están fuera.'],
        ['Idioma', 'No hay un mínimo nacional. La institución revisa que tu nivel de francés o inglés sirva para el programa.'],
        ['Notas', 'Tampoco hay un mínimo nacional, aunque algunas universidades lo fijan: Sorbonne Université pidió 15 sobre 20.'],
        ['Áreas', 'Biología y salud, transición ecológica, matemáticas y digital, ingeniería, historia, lengua y civilización francesa, derecho y ciencia política, y economía y gestión.'],
      ],
    },
    '**Una sola institución.** Si dos te presentan, se rechaza la candidatura. Y si Campus France no te elige, no puedes volver a postular al mismo nivel, ni siquiera con otra universidad o en otra área, salvo que hayas quedado en la lista de reserva. Conviene presentarse cuando el expediente esté realmente listo.',
  ],
  covers: [
    {
      table: {
        head: ['', 'Magíster', 'Doctorado'],
        rows: [
          ['Asignación mensual', '1.200 €', '2.000 €'],
          ['Duración', '12 meses si entras a M2, 24 a M1 y 36 en un título de ingeniero', '12 o 18 meses en cotutela o codirección; 36 meses, en número limitado'],
          ['Pasajes', 'Ida y regreso final', 'Ida y regreso final'],
          ['Salud', 'Seguridad social y seguro complementario', 'Seguridad social y seguro complementario'],
        ],
      },
    },
    '**El arancel, en dos partes.** La beca no lo paga. Pero, por ley, quienes tienen una beca del gobierno francés quedan exentos de los derechos de inscripción de los diplomas nacionales en instituciones públicas. En 2026-27 eso equivale a 3.950 € al año en un magíster para estudiantes de fuera de la Unión Europea. En escuelas privadas de negocios o ingeniería pagas tú, salvo que la escuela te exima: pregunta antes de elegir.',
    'La ayuda incluye apoyo para buscar vivienda, pero el arriendo corre por tu cuenta. El primer pago llega cuando ya estás en Francia y empezaron las clases, así que viaja con ahorros.',
  ],
  steps: [
    {
      steps: [
        ['Elige un programa en septiembre', 'Uno solo, en una sola institución. Para el doctorado, primero consigue director de tesis y acuerda la cotutela.'],
        ['Pregunta si presenta candidatos Eiffel', 'Escribe a la oficina internacional o al director del programa y pide la fecha interna y el formato.'],
        ['Entrega tu expediente a la institución', 'Entre octubre y comienzos de diciembre. Cada una puede presentar un número limitado de candidatos.'],
        ['Postula aparte a la admisión', 'La beca no la reemplaza. Para magísteres en universidades públicas se usa Études en France, con plazo del 1 de octubre de 2026 al 2 de febrero de 2027.'],
        ['Espera el resultado', 'La institución sube la candidatura, la evalúan expertos y Campus France publica la lista en abril.'],
        ['Tramita la visa', 'Quienes tienen una beca del gobierno francés no pagan el servicio de Campus France Chile ni pasan por la entrevista, pero sí deben crear su expediente.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Copia del pasaporte o documento de identidad.',
        'Currículum en francés o inglés, de dos páginas como máximo.',
        'Títulos, ranking y notas de los últimos tres años.',
        'Proyecto profesional en francés o inglés, de una a dos páginas.',
        'Declaración del candidato, firmada.',
        'Certificado de idioma, si el programa lo pide.',
      ],
    },
    'Para el doctorado se suman el proyecto de tesis, de hasta cinco páginas, el plan de financiamiento, el documento de cotutela o codirección y la opinión de un experto externo. **Ese experto no puede ser chileno ni trabajar en Chile.**',
    'La guía de 2027 no menciona apostilla. Pregunta a la institución si necesita traducir las notas, porque la admisión puede pedir más que la beca.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Sesión 2027'],
        rows: [
          ['Contacto con la institución', 'Septiembre de 2026'],
          ['Apertura en Campus France', '2 de octubre de 2026'],
          ['Plazos internos', 'Por ejemplo, Paris Cité el 3 de noviembre en magíster, Grenoble Alpes el 16 y Paris-Saclay el 26'],
          ['Cierre para las instituciones', '6 de enero de 2027, 19:59 en Chile'],
          ['Resultados', 'Desde el 12 de abril de 2027'],
          ['Inicio en Francia', '1 de septiembre al 30 de noviembre de 2027'],
        ],
      },
    },
    'Sciences Po no participa en la sesión 2027. La Universidad de Toulouse adelantó su cierre al 13 de noviembre por la cantidad de interesados: no dejes el envío para el último día.',
  ],
  compatibility: [
    {
      list: [
        ['Otras becas', 'No se suma a otra beca del gobierno francés, a una Erasmus+ ni a una de la Agencia Universitaria de la Francofonía.'],
        ['Contrato de doctorado', 'Es incompatible con un contrato doctoral asalariado.'],
        ['Becas Chile', 'Las bases no la mencionan. Pide la confirmación por escrito a Campus France y a ANID.'],
        ['Aplazar', 'No se puede: la beca parte el año en que la ganas.'],
        ['Volver a Chile', 'Las bases no lo exigen.'],
      ],
    },
  ],
  faq: [
    { q: '¿Qué requisitos tiene la beca Eiffel?', a: ['No ser francés, tener hasta 29 años para magíster o 35 para doctorado, y que una sola institución francesa te presente. Tampoco puedes haber sido rechazado antes en el mismo nivel, salvo que hayas quedado en la lista de reserva.'] },
    { q: '¿Todavía puedo postular a la beca Eiffel 2027?', a: ['En la práctica, no. El 6 de enero vence el plazo de las instituciones, y los plazos internos que encontramos terminaron el 11 de diciembre. La próxima debería abrir en octubre de 2027.'] },
    { q: '¿La beca Eiffel paga el arancel?', a: ['No, pero en una institución pública quedas exento de los derechos de inscripción por ser becario del gobierno francés. En una privada los pagas, salvo que la escuela te exima.'] },
    { q: '¿Cómo funciona para el doctorado?', a: ['Son 2.000 € al mes. Lo habitual es una estadía de 12 o 18 meses con cotutela o codirección entre una universidad francesa y otra extranjera. También hay becas de 36 meses para hacer todo el doctorado en Francia, en número limitado.'] },
    { q: '¿Necesito hablar francés?', a: ['Depende del programa. Hay magísteres en inglés y la beca no pide un puntaje mínimo.'] },
    { q: '¿Qué tan difícil es ganarla?', a: ['En 2025 hubo 433 becas para 1.763 candidaturas de todo el mundo, cerca de una de cada cuatro. Ese número engaña: son personas que ya habían pasado la selección de su institución.'] },
  ],
  related: ['erasmus-mundus', 'daad', 'chevening', 'swiss-excellence'],
  guide: 'admission',
  sources: [
    ['Campus France: programa Eiffel para estudiantes', 'https://www.campusfrance.org/es/el-programa-de-becas-france-excellence-eiffel'],
    ['Campus France: calendario 2027 para instituciones', 'https://www.campusfrance.org/es/el-programa-de-becas-france-excellence-eiffel-0'],
    ['Campus France: reglamento 2027 (PDF)', 'https://www.campusfrance.org/system/files/medias/documents/2026-10/reglementation_bourse_eiffel_2027_ES.pdf'],
    ['Campus France: guía de candidaturas 2027, en francés (PDF)', 'https://www.campusfrance.org/system/files/medias/documents/2026-10/guide_depot_candidatures_eiffel_2027_V2.pdf'],
    ['Campus France: resultados 2025', 'https://www.campusfrance.org/es/actu/resultados-programa-becas-france-excellence-eiffel'],
    ['Campus France Chile: postular a una formación', 'https://www.chili.campusfrance.org/postular-a-una-formacion'],
  ],
};
