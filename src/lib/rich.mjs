// Inline markup for the long texts in src/guides/: links and bold, nothing else.
//   [label](target)   link — see `resolveLink` for the targets that exist
//   **text**          <strong>
// Everything else is escaped by html``, so these texts can never inject markup.

import { html } from './html.mjs';

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** The same text without markup, for <meta> and JSON-LD. */
export const plain = (text) => text.replace(TOKEN, (_, label, _target, bold) => label ?? bold);

/**
 * Render a text with inline markup. `link(target)` returns { href, external } or throws,
 * `newTab` is the screen-reader note for links that open in a new tab.
 */
export function inline(text, link, newTab = '') {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [whole, label, target, bold] = match;
    parts.push(text.slice(last, match.index));
    if (bold) {
      parts.push(html`<strong>${bold}</strong>`);
    } else {
      const { href, external } = link(target);
      parts.push(
        external
          ? html`<a href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${newTab}</span></a>`
          : html`<a href="${href}">${label}</a>`,
      );
    }
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return parts;
}
