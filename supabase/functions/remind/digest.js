// What goes into a reminder e-mail. Pure functions, tested by test/accounts.test.mjs.
// `programs` is https://studycompass.cl/programs.json, written by scripts/build.mjs from the catalogue.

const TEXTS = {
  es: {
    subject: 'Tus becas en {month}: qué abre y qué cierra',
    hello: 'Estos programas que sigues tienen novedades en {month}:',
    opens: 'Suele abrir este mes',
    only: 'Suele recibir postulaciones solo este mes',
    last: 'Suele ser el último mes para postular',
    link: 'Requisitos y sitio oficial',
    check: 'Son los meses habituales. Las fechas exactas cambian cada año: confírmalas en el sitio oficial.',
    why: 'Recibes este correo, uno al mes como máximo, porque sigues estos programas en StudyCompass.',
    stop: 'Dejar de recibir recordatorios',
  },
  en: {
    subject: 'Your scholarships in {month}: what opens and what closes',
    hello: 'These programmes you track have news in {month}:',
    opens: 'Usually opens this month',
    only: 'Usually takes applications this month only',
    last: 'Usually the last month to apply',
    link: 'Requirements and official site',
    check: 'These are the usual months. Exact dates change every year: confirm them on the official site.',
    why: 'You get this e-mail, one a month at most, because you track these programmes on StudyCompass.',
    stop: 'Stop these reminders',
  },
  ru: {
    subject: 'Ваши стипендии, {month}: что открывается и что закрывается',
    hello: 'Новости программ, которые вы отслеживаете, — {month}:',
    opens: 'Обычно в этом месяце открывается приём заявок',
    only: 'Обычно принимает заявки только в этом месяце',
    last: 'Обычно это последний месяц приёма заявок',
    link: 'Требования и официальный сайт',
    check: 'Это обычные месяцы приёма. Точные даты меняются каждый год: сверьте их на официальном сайте.',
    why: 'Вы получаете это письмо, не чаще раза в месяц, потому что отслеживаете эти программы в StudyCompass.',
    stop: 'Отключить напоминания',
  },
};

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

/** The tracked programmes whose call usually opens in `month` (1–12) or closes after it: [{ program, event }]. */
export function due(programs, person, month) {
  const before = ((month + 10) % 12) + 1;
  const after = (month % 12) + 1;
  return programs.flatMap((program) => {
    if (!person.tracked.includes(program.id)) return [];
    const months = program.local?.[person.country] ?? program.months;
    if (!months.includes(month) || months.length === 12) return [];
    const opens = !months.includes(before);
    const last = !months.includes(after);
    if (!opens && !last) return [];
    return [{ program, event: opens && last ? 'only' : opens ? 'opens' : 'last' }];
  });
}

/** { subject, text, html, stopUrl } for one person. */
export function message(person, items, month, site) {
  const lang = TEXTS[person.lang] ? person.lang : 'es';
  const t = TEXTS[lang];
  const name = new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, month - 1, 1)));
  const fill = (text) => text.replace('{month}', name);
  const stopUrl = `${site.accounts[lang]}?unsubscribe=${encodeURIComponent(person.unsubscribe_token)}`;
  const lines = items.map(({ program, event }) => ({ name: program.names[lang], event: t[event], url: program.pages[lang] }));

  return {
    subject: fill(t.subject),
    stopUrl,
    text: [
      fill(t.hello),
      ...lines.map((line) => `${line.name}\n${line.event}\n${t.link}: ${line.url}`),
      t.check,
      `${t.why}\n${t.stop}: ${stopUrl}`,
    ].join('\n\n'),
    html: `<!doctype html><html lang="${lang}"><body style="font:16px/1.5 system-ui,sans-serif;color:#000;background:#fff;max-width:36em;margin:0 auto;padding:16px">
<p>${esc(fill(t.hello))}</p>
${lines.map((line) => `<p><strong>${esc(line.name)}</strong><br>${esc(line.event)}<br><a href="${esc(line.url)}" style="color:#000">${esc(t.link)}</a></p>`).join('\n')}
<p>${esc(t.check)}</p>
<p style="font-size:14px;border-top:1px solid #000;padding-top:12px">${esc(t.why)}<br><a href="${esc(stopUrl)}" style="color:#000">${esc(t.stop)}</a></p>
</body></html>`,
  };
}
