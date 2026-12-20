// Languages of the site. The first one is the default and is served at the root.

import es from './es.mjs';
import en from './en.mjs';
import ru from './ru.mjs';

export const locales = [es, en, ru];

/** Replace {name} placeholders in a UI string. */
export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));

/** A programme with its texts in the given language (Spanish is stored in the data file itself). */
export const localize = (program, t) => ({ ...program, ...(t.programs?.[program.id] ?? {}) });
