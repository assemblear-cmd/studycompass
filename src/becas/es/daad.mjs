// DAAD, becas para Alemania. Formato: src/becas/index.mjs.

export default {
  name: 'Beca DAAD',
  short: 'Beca DAAD (Alemania)',
  year: 2027,
  description:
    'Becas DAAD 2027 para Alemania desde Chile: doctorado con 1.400 € al mes, estadías, concurso con ANID y por qué EPOS y Helmut Schmidt no aceptan chilenos.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'El DAAD es el servicio alemán de intercambio académico. Para Chile, sus becas son sobre todo de doctorado: la propia del DAAD, la que ofrece junto con ANID y las estadías de investigación. En magíster solo hay para arquitectura y artes.',
    '**EPOS y Helmut Schmidt, dos becas de magíster del DAAD muy conocidas, no están abiertas a personas chilenas.** Chile salió de la lista de países receptores de ayuda al desarrollo de la OCDE en 2018, y ambos programas usan esa lista.',
  ],
  applyAt: 'En el portal del DAAD; en el concurso con ANID, además en el sistema de postulación de ANID',
  calls: [
    { name: 'Estadías de investigación (Research Grants)', state: 'soon', closes: '2027-03-11', dates: 'Cierre el 11 de marzo de 2027; empiezan en septiembre' },
    { name: 'Doctorado completo en Alemania', state: 'soon', dates: 'La última cerró el 6 de agosto de 2026. Las postulaciones abren cada 1 de junio' },
    { name: 'Doctorado en cotutela', state: 'soon', dates: 'La última cerró el 6 de agosto de 2026' },
    { name: 'Concurso ANID–DAAD', state: 'soon', dates: 'El de 2026 cerró el 1 de octubre. El de 2027 no tiene fecha' },
  ],
  status: [
    '**El portal del DAAD está fuera de línea.** El 17 de diciembre de 2026 sufrió un ciberataque y, al 21 de diciembre, no se podía enviar ninguna postulación. El DAAD anunció que extenderá los plazos que vencían antes del 10 de enero. Informa las novedades en un sitio provisional, enlazado en las fuentes. No abras correos sospechosos en su nombre ni entregues contraseñas.',
    'Las fechas cambian según el país. Usa solo las que muestra el buscador de DAAD Chile: las de otros sitios suelen ser para otra nacionalidad.',
  ],
  who: [
    {
      list: [
        ['Doctorado completo', 'Magíster terminado o, en algunos casos, licenciatura. El último título no puede tener más de seis años.'],
        ['Tiempo en Alemania', 'No más de 15 meses viviendo allá al momento de postular.'],
        ['Edad y notas', 'Por lo general no hay límite de edad ni promedio mínimo.'],
        ['Idioma', 'Un certificado del idioma en que harás el doctorado, inglés o alemán, de hasta tres años de antigüedad.'],
        ['Estadías de investigación', 'Estudiantes de doctorado y personas con doctorado reciente. No sirven si haces el doctorado completo en Alemania.'],
        ['Cotutela', 'Estar matriculado en un doctorado en Chile.'],
      ],
    },
    'El **concurso ANID–DAAD** tiene reglas propias: nacionalidad chilena, promedio de 5,0 o estar en el 30 % superior de tu generación, y una carta de aceptación de la universidad o del profesor guía en Alemania. La carta solo puede estar condicionada al idioma, al financiamiento o a terminar el magíster.',
    'Para magíster, el DAAD financia arquitectura, música, artes escénicas, y bellas artes, diseño y cine. No tiene becas para una carrera de pregrado completa.',
  ],
  covers: [
    {
      table: {
        head: ['', 'Doctorado DAAD', 'ANID–DAAD (2026)', 'Estadía de investigación'],
        rows: [
          ['Al mes', '1.400 €', 'US$1.562 de ANID, según la ciudad, más 100 € del DAAD', '1.400 €'],
          ['Duración', 'Hasta 4 años', 'Hasta 4 años', '2 a 12 meses; 2 a 6 con doctorado'],
          ['Arancel', 'No lo paga', 'Lo paga ANID', 'No lo paga'],
          ['Viaje', 'Ayuda de viaje', 'Pasajes, también para la familia', 'Ayuda de viaje'],
          ['Seguro', 'Salud, accidentes y responsabilidad civil', 'Lo paga el DAAD', 'Incluido'],
        ],
      },
    },
    'El doctorado del DAAD suma 460 € al año para investigación, un curso de alemán de hasta seis meses y ayudas por pareja e hijos. Las becas de magíster en arte y arquitectura pagan 992 € al mes y no cubren el arancel.',
  ],
  steps: [
    {
      steps: [
        ['Consigue un profesor guía', 'O la admisión a un programa de doctorado. Sin esa carta no hay postulación.'],
        ['Decide en qué concurso entras', 'La beca propia del DAAD y la de ANID–DAAD tienen fechas, montos y obligaciones distintos.'],
        ['Regístrate en el portal del DAAD', 'Desde el 1 de junio para el doctorado. Elige la convocatoria que aparece para Chile.'],
        ['Pide la carta de recomendación', 'El portal genera el formulario que debe usar quien te recomienda.'],
        ['En ANID–DAAD, postula dos veces', 'En el portal del DAAD y en el sistema de ANID. Si falta una, quedas fuera.'],
        ['Envía antes de la medianoche alemana', 'En agosto son las 18:00 en Chile, y en marzo, las 20:00.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Currículum de hasta tres páginas y lista de publicaciones, si tienes.',
        'Carta de motivación, de una a dos páginas.',
        'Proyecto de investigación, de hasta diez páginas, con cronograma.',
        'Carta de quien dirigirá tu tesis en Alemania.',
        'Títulos y concentraciones de notas.',
        'Una carta de recomendación de un académico; en ANID–DAAD son dos.',
        'Certificado de idioma.',
      ],
    },
    '**No necesitas apostilla para postular.** El DAAD acepta copias simples al inicio, y puedes traducir tú los documentos al alemán o al inglés. Si usas inteligencia artificial en la postulación, debes declararlo.',
  ],
  calendar: [
    {
      table: {
        head: ['Beca', 'Cierre', 'Resultado', 'Inicio'],
        rows: [
          ['Estadía de investigación', '11 de marzo de 2027', 'Junio de 2027', 'Septiembre de 2027'],
          ['Doctorado completo', '6 de agosto de 2026 (última)', 'Febrero de 2027', 'Octubre de 2027'],
          ['Cotutela', '6 de agosto de 2026 (última)', 'Febrero de 2027', 'Octubre de 2027'],
          ['ANID–DAAD', '1 de octubre de 2026 (última)', 'Febrero de 2027', 'Hasta octubre de 2027, o abril de 2028 con curso de idioma'],
        ],
      },
    },
    'ANID–DAAD cambia de mes cada año: en 2024 cerró el 6 de agosto, en 2025 el 1 de septiembre y en 2026 el 1 de octubre. Revisa el sitio de ANID desde junio.',
  ],
  compatibility: [
    {
      list: [
        ['Volver a Chile', 'Con ANID–DAAD es obligatorio: tienes hasta cuatro años para regresar y debes quedarte el doble de lo que duró la beca, o el mismo tiempo fuera de la Región Metropolitana. En la beca propia del DAAD no encontramos esa obligación.'],
        ['Otras becas', 'El DAAD descuenta lo que otra beca te pague por sobre 603 € al mes y no admite una segunda beca pública alemana.'],
        ['Becas Chile', 'Puedes postular a varios concursos de ANID a la vez, pero firmar convenio por uno solo.'],
        ['Trabajar', 'Necesitas la autorización del DAAD.'],
      ],
    },
  ],
  faq: [
    { q: '¿Puedo postular a la beca DAAD EPOS desde Chile?', a: ['Con nacionalidad chilena, no. La lista de países de EPOS no incluye a Chile. Las páginas que dicen lo contrario son antiguas: Chile participaba antes de 2018.'] },
    { q: '¿Y a la beca Helmut Schmidt?', a: ['Tampoco. Usa la lista de receptores de ayuda de la OCDE, donde Chile ya no figura.'] },
    { q: '¿Qué becas de magíster en Alemania hay para chilenos?', a: ['Del DAAD, solo las de arquitectura, música, artes escénicas, y bellas artes, diseño y cine. Para otras áreas mira [Erasmus Mundus](beca:erasmus-mundus), que incluye universidades alemanas, o el arancel cero de la mayoría de las universidades públicas, explicado en [estudiar gratis en el extranjero](guide:free).'] },
    { q: '¿Necesito tener magíster para el doctorado?', a: ['No siempre. DAAD Chile dice que por regla general se reconoce la licenciatura, pero muchas universidades alemanas piden el magíster.'] },
    { q: '¿Cuáles son los requisitos de la beca DAAD de doctorado?', a: ['Un título de los últimos seis años, un profesor guía o programa en Alemania, un proyecto de investigación y el certificado de idioma. No suele haber límite de edad.'] },
    { q: '¿Cuántos cupos tiene ANID–DAAD?', a: ['En el concurso 2025 fueron 20. El DAAD no publica un cupo para Chile en sus propias becas.'] },
  ],
  related: ['becas-chile-doctorado', 'swiss-excellence', 'erasmus-mundus', 'eiffel'],
  guide: 'free',
  sources: [
    ['DAAD: sitio provisional tras el ciberataque', 'https://www.daad-interim.de/en/'],
    ['DAAD Chile: buscador de becas con fechas', 'https://www.daad.cl/es/programas-de-becas/base-de-datos-de-becas/'],
    ['DAAD Chile: doctorado e investigación', 'https://www.daad.cl/es/programas-de-becas/becas-doctorado-e-investigacion/'],
    ['DAAD: reglas generales de postulación', 'https://www.daad.de/en/studying-in-germany/scholarships/information-for-scholarship-applicants/'],
    ['DAAD: países de EPOS (PDF)', 'https://static.daad.de/media/daad_de/pdfs_nicht_barrierefrei/in-deutschland-studieren-forschen-lehren/dac_laenderliste_epos.pdf'],
    ['DAAD: países de Helmut Schmidt (PDF)', 'https://static.daad.de/media/daad_de/pdfs_nicht_barrierefrei/in-deutschland-studieren-forschen-lehren/daad_helmut_schmidt_programme_list_of_countries.pdf'],
    ['ANID: concurso ANID–DAAD 2026', 'https://anid.cl/concursos/doctorado-becas-chile-anid-daad-2026/'],
  ],
};
