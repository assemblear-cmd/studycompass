// Stipendium Hungaricum. Formato: src/becas/index.mjs.

export default {
  name: 'Beca Stipendium Hungaricum',
  short: 'Stipendium Hungaricum',
  year: 2027,
  description:
    'Stipendium Hungaricum desde Chile, con plazo extendido al 1 de febrero de 2027: requisitos, copia obligatoria a AGCID, qué cubre, documentos y calendario.',
  checked: '2026-12-24',
  published: '2026-12-24',
  lead: [
    'Stipendium Hungaricum es la beca del gobierno de Hungría para estudiar pregrado, magíster o doctorado en sus universidades. No pagas arancel y recibes una asignación, aunque modesta. Desde Chile hay que hacer dos envíos: la postulación en línea a Hungría y una copia completa a AGCID, que nomina.',
  ],
  applyAt: 'En línea en apply.stipendiumhungaricum.hu y, el mismo día o antes, copia por correo a AGCID',
  calls: [
    { name: 'Pregrado y magíster 2027/28', opens: '2026-12-15', closes: '2027-02-01', dates: 'Hasta el 1 de febrero de 2027. AGCID indica las 08:00 de Chile' },
    { name: 'Doctorado 2027/28', opens: '2026-12-15', closes: '2027-02-01', dates: 'Hasta el 1 de febrero de 2027 en Hungría; la ficha de AGCID aún dice 15 de enero' },
  ],
  status: [
    'El 22 de diciembre Hungría extendió el cierre del 15 de enero al **1 de febrero de 2027 a las 14:00 de Europa central**, las 10:00 en Chile. AGCID pide su copia hasta las 08:00. Si postulas a **doctorado**, su ficha todavía muestra el 15 de enero: envía la copia antes de esa fecha o pide a AGCID que te confirme la nueva.',
    '**Una advertencia para Chile:** AGCID avisa que la entrega de becas depende de que se firme un nuevo memorando entre Chile y Hungría. No encontramos confirmación de que ya esté firmado.',
    'El sitio informativo del programa está fuera de línea hasta el 4 de enero, pero la plataforma de postulación sigue funcionando.',
  ],
  who: [
    {
      list: [
        ['Nacionalidad', 'Chilena. Cuenta la nacionalidad, no dónde vives.'],
        ['Edad', 'Tener 18 años al 31 de agosto de 2027. No hay un máximo.'],
        ['Estudios', 'Los que dan acceso al nivel al que postulas: enseñanza media, pregrado o magíster.'],
        ['Idioma', 'Cada programa indica su examen y puntaje en la plataforma. A veces basta acreditar estudios previos en ese idioma.'],
        ['Notas y experiencia', 'No hay un mínimo general.'],
        ['Nominación', 'Sin la nominación de un socio, Hungría no evalúa la postulación.'],
      ],
    },
    'AGCID ordena las candidaturas con un puntaje que favorece a mujeres (30 puntos, frente a 25), a residentes en regiones (30, frente a 20 en la Metropolitana) y al sector público central y las universidades del CRUCH (30, frente a 10 en el sector privado).',
    'Los chilenos también pueden postular por el marco de la SEGIB, abierto a todas las áreas, o por el de la Alianza del Pacífico, solo para agricultura y agua. **Elige uno**: postular por más de uno elimina tu candidatura.',
  ],
  covers: [
    {
      list: [
        ['Arancel', 'Exención completa.'],
        ['Asignación en pregrado y magíster', '43.700 florines al mes, unos 120 €.'],
        ['Asignación en doctorado', '140.000 florines al mes los dos primeros años y 180.000 después (unos 385 y 495 €).'],
        ['Alojamiento', 'Residencia gratuita o un aporte de 40.000 florines al mes, unos 110 €.'],
        ['Salud', 'Atención pública y un seguro complementario.'],
      ],
    },
    'No paga pasajes, y la propia convocatoria advierte que no alcanza para vivir: en pregrado y magíster necesitarás ahorros o apoyo familiar. Puedes trabajar hasta 30 horas semanales en período de clases.',
  ],
  steps: [
    {
      steps: [
        ['Elige hasta dos programas', 'En la plataforma, ordenados por preferencia y del mismo nivel. Mira qué idioma, examen de ingreso y documentos pide cada uno.'],
        ['Elige bien el marco', 'Para la vía de AGCID, el socio es Chile. No se puede cambiar después.'],
        ['Completa la postulación en inglés', 'Es gratis y no necesitas agencias.'],
        ['Envía la copia a AGCID', 'Toda la documentación más la Hoja de Registro AGCID, solo en digital, al correo que figura en la convocatoria. Sin este paso no hay nominación.'],
        ['Rinde el examen de ingreso', 'Las universidades evalúan a los nominados entre marzo y mediados de mayo. Se necesitan al menos 56 puntos de 100.'],
        ['Espera el resultado', 'Decide el directorio de la fundación Tempus y no hay apelación.'],
      ],
    },
  ],
  documents: [
    {
      list: [
        'Carta de motivación de una página como mínimo.',
        'Licencia de enseñanza media o certificado de título, según el nivel.',
        'Concentración de notas de todos los semestres. **No se puede agregar después del cierre.**',
        'Certificado de idioma.',
        'Pasaporte o cédula.',
        'Hoja de Registro AGCID; para posgrado pide la nota de titulación o egreso.',
        'Doctorado: plan de investigación de dos páginas, carta de recomendación y, si la universidad lo exige, declaración del supervisor.',
      ],
    },
    'Cada archivo puede pesar hasta 4 MB. Si estás en el último semestre, el título, el certificado de idioma y el pasaporte pueden llegar hasta el 1 de agosto con una declaración firmada.',
    'Lo que no esté en inglés, en húngaro o en el idioma del programa va traducido. La guía del postulante pide traducción oficial y notarial. No hay una regla general de apostilla, pero algunos programas la exigen: revisa la ficha del tuyo.',
  ],
  calendar: [
    {
      table: {
        head: ['Etapa', 'Ciclo 2027/28'],
        rows: [
          ['Cierre', '1 de febrero de 2027'],
          ['Nominación de AGCID', 'Hasta el 28 de febrero'],
          ['Exámenes de ingreso', 'De marzo a mediados de mayo'],
          ['Resultados', 'Fines de junio a mediados de julio'],
          ['Aceptar y completar documentos', 'Hasta el 1 de agosto'],
          ['Llegada y matrícula', 'Hasta el 30 de septiembre de 2027'],
        ],
      },
    },
    'Salvo el cierre, estas fechas son las de la convocatoria original. Hungría no ha publicado otras después de la extensión.',
  ],
  compatibility: [
    {
      list: [
        ['Volver a Chile', 'Las reglas del programa no lo exigen. No encontramos condiciones propias de AGCID.'],
        ['Otras becas', 'No puedes tener otra beca del Estado húngaro. Sobre Becas Chile no hay respuesta oficial: consulta a ANID.'],
        ['Curso de húngaro', 'Es obligatorio el primer año si tu pregrado o magíster es en otro idioma. Si no asistes, no recibes la asignación.'],
        ['Créditos', 'En pregrado y magíster debes aprobar un promedio de 18 por semestre.'],
        ['Visa', 'Para estudiar necesitas un permiso de residencia, que es gratuito para becarios. Confirma el trámite con la Embajada de Hungría en Santiago.'],
      ],
    },
  ],
  faq: [
    { q: '¿Hasta cuándo se postula a Stipendium Hungaricum 2027?', a: ['Hasta el 1 de febrero de 2027. AGCID pide la copia a más tardar a las 08:00 de ese día, y para doctorado su ficha aún indica el 15 de enero.'] },
    { q: '¿Cuántas becas hay para Chile?', a: ['No encontramos el cupo actual. En los procesos 2021/22 y 2022/23 hubo 47 postulaciones en total y AGCID preseleccionó 15 candidaturas por año.'] },
    { q: '¿Tengo que saber húngaro?', a: ['No para postular a un programa en inglés. Durante el primer año asistes a un curso obligatorio de húngaro.'] },
    { q: '¿Alcanza el dinero para vivir?', a: ['En pregrado y magíster, no: son unos 120 € al mes más la residencia o un aporte de unos 110 €. El doctorado paga más.'] },
    { q: '¿Hay límite de edad?', a: ['Solo un mínimo de 18 años. Ni el programa ni AGCID fijan un máximo.'] },
  ],
  related: ['erasmus-mundus', 'csc', 'gks', 'mext'],
  guide: 'free',
  sources: [
    ['Tempus: extensión del plazo al 1 de febrero de 2027', 'https://apply.stipendiumhungaricum.hu/news/new/142-application-deadline-extended-1-february-2027-important-updates-applicants'],
    ['Convocatoria 2027/28 de pregrado y magíster (PDF)', 'https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/BA_MA_OTM_Call_for_Applications_2027_28.pdf'],
    ['Convocatoria 2027/28 de doctorado (PDF)', 'https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/PhD_Call_for_Applications_2027_28.pdf'],
    ['Guía del postulante 2027/28 (PDF)', 'https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/Application_Guide_for_the_Stipendium_Hungaricum_Programme_2027_28.pdf'],
    ['Marcos SEGIB y Alianza del Pacífico (PDF)', 'https://stipendiumhungaricum.hu/wp-content/uploads/2026/12/SEGIB_Pacific_KRG_framework_guide.pdf'],
    ['AGCID: convocatorias vigentes', 'https://www.agcid.gob.cl/becas/becas-para-chilenos/convocatorias-vigentes'],
    ['AGCID: acuerdo Chile–Hungría de 2023', 'https://www.agcid.gob.cl/noticias/2398-chile-y-hungria-firman-acuerdo-para-dar-continuidad-a-becas-stipendium-hungaricum'],
  ],
};
