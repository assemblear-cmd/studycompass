// Minimal auto-escaping HTML template tag.
// Every interpolated value is escaped unless it is itself the result of
// html`` or explicitly wrapped in raw(). Data files can therefore never
// inject markup into the page by accident.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

class Raw {
  constructor(string) {
    this.string = string;
  }
  toString() {
    return this.string;
  }
}

/** Mark a string as trusted markup. Only use with markup written in this repo. */
export const raw = (string) => new Raw(String(string));

function render(value) {
  if (value == null || value === false) return '';
  if (value instanceof Raw) return value.string;
  if (Array.isArray(value)) return value.map(render).join('');
  return esc(value);
}

export function html(strings, ...values) {
  let out = '';
  strings.forEach((chunk, i) => {
    out += chunk;
    if (i < values.length) out += render(values[i]);
  });
  return new Raw(out);
}

/** Serialise data for a <script type="application/json|ld+json"> block. */
export const jsonForScript = (data) =>
  raw(JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'));
