// Where a visitor can be from: ISO 3166-1 codes (XK is the usual code for Kosovo). Names come from the
// Unicode data built into Node.js, in the language of the page; the list is only used to match programmes.

export const countryCodes = (
  'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD ' +
  'CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR ' +
  'IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA ' +
  'MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK ' +
  'SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN XK YE ZM ZW'
).split(' ');

// Where the built-in short name is an abbreviation or not the usual one.
const OVERRIDES = {
  es: { US: 'Estados Unidos', GB: 'Reino Unido', CI: 'Costa de Marfil', SA: 'Arabia Saudita', MM: 'Myanmar', CG: 'República del Congo' },
  en: { US: 'United States', GB: 'United Kingdom', BA: 'Bosnia & Herzegovina', CG: 'Republic of the Congo', CD: 'DR Congo' },
  ru: {
    GB: 'Великобритания', KR: 'Южная Корея', KP: 'Северная Корея', ZA: 'ЮАР', MM: 'Мьянма', FM: 'Микронезия',
    CG: 'Республика Конго', CD: 'ДР Конго', MH: 'Маршалловы Острова', SC: 'Сейшельские Острова', SB: 'Соломоновы Острова',
  },
};

const cache = new Map();

/** { CL: 'Чили', … } in the language of the page. */
export function countryNames(t) {
  if (!cache.has(t.code)) {
    const names = new Intl.DisplayNames(t.code, { type: 'region', style: 'short' });
    cache.set(t.code, Object.fromEntries(countryCodes.map((code) => [code, OVERRIDES[t.code]?.[code] ?? names.of(code)])));
  }
  return cache.get(t.code);
}

/** [[code, name], …] in alphabetical order for the language of the page. */
export const countryOptions = (t) =>
  Object.entries(countryNames(t)).sort((a, b) => a[1].localeCompare(b[1], t.code));

/** A `from` rule split into { mode: '*' | '+' | '-', codes }. See acceptsFrom() in src/match.js. */
export const parseFrom = (rule) => ({ mode: rule[0], codes: rule === '*' ? [] : rule.slice(1).split(' ') });

/** The countries a rule lets in, as codes. */
export function acceptedCountries(rule) {
  const { mode, codes } = parseFrom(rule);
  return mode === '+' ? codes : countryCodes.filter((code) => !codes.includes(code));
}

export function fromErrors(rule) {
  if (rule === '*') return [];
  if (typeof rule !== 'string' || !/^[+-][A-Z]{2}( [A-Z]{2})*$/.test(rule)) return ['must be "*", "+CL PE" or "-GB"'];
  const { codes } = parseFrom(rule);
  return [
    ...codes.filter((code) => !countryCodes.includes(code)).map((code) => `unknown country "${code}"`),
    ...(new Set(codes).size === codes.length ? [] : ['repeated country']),
  ];
}

