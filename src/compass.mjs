// Server-side rendering of the hero compass and the star field.
// Everything is plain SVG with presentation attributes (no inline styles),
// so it works under a strict Content-Security-Policy.

import { html, raw } from './lib/html.mjs';

const C = 200; // centre of the 400×400 dial
const round = (n) => Math.round(n * 100) / 100;
const polar = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return [round(C + r * Math.sin(a)), round(C - r * Math.cos(a))];
};

function ticks() {
  const out = [];
  for (let a = 0; a < 360; a += 5) {
    const major = a % 45 === 0;
    const mid = a % 15 === 0;
    const inner = major ? 158 : mid ? 165 : 170;
    const cls = major ? 'dial__tick dial__tick--major' : mid ? 'dial__tick dial__tick--mid' : 'dial__tick';
    out.push(html`<line class="${cls}" x1="200" y1="24" x2="200" y2="${C - inner}" transform="rotate(${a} 200 200)"/>`);
  }
  return out;
}

function degreeLabels() {
  const out = [];
  for (let a = 30; a < 360; a += 30) {
    if (a % 90 === 0) continue;
    const [x, y] = polar(a, 143);
    out.push(html`<text class="dial__deg" x="${x}" y="${y + 3}" text-anchor="middle">${String(a).padStart(3, '0')}</text>`);
  }
  return out;
}

function cardinals() {
  return [
    ['N', 0],
    ['E', 90],
    ['S', 180],
    ['O', 270],
  ].map(([letter, a]) => {
    const [x, y] = polar(a, 139);
    return html`<text class="dial__cardinal" x="${x}" y="${y + 7}" text-anchor="middle">${letter}</text>`;
  });
}

// Classic two-tone rose: four long points on the cardinals, four short ones between.
function rosePoint(angle, length, shoulder, cls) {
  const s = round(shoulder / Math.SQRT2);
  const tip = `${C},${C - length}`;
  return html`<g class="${cls}" transform="rotate(${angle} 200 200)">
    <polygon class="rose__light" points="${tip} ${C},${C} ${C + s},${C - s}"/>
    <polygon class="rose__dark" points="${tip} ${C},${C} ${C - s},${C - s}"/>
  </g>`;
}

function rose() {
  return [
    ...[45, 135, 225, 315].map((a) => rosePoint(a, 74, 20, 'rose rose--minor')),
    ...[0, 90, 180, 270].map((a) => rosePoint(a, 122, 26, 'rose rose--major')),
  ];
}

function markers(stops) {
  return stops.map((stop, i) => {
    const [x, y] = polar(stop.bearing, 186);
    const [lx, ly] = polar(stop.bearing, 204);
    const right = stop.bearing > 10 && stop.bearing < 170;
    const left = stop.bearing > 190 && stop.bearing < 350;
    const anchor = right ? 'start' : left ? 'end' : 'middle';
    const dy = stop.bearing <= 10 || stop.bearing >= 350 ? -4 : stop.bearing >= 170 && stop.bearing <= 190 ? 14 : 4;
    return html`<g class="dial__stop${i === 0 ? ' is-active' : ''}" data-stop="${i}">
      <circle class="dial__stop-halo" cx="${x}" cy="${y}" r="9"/>
      <circle class="dial__stop-dot" cx="${x}" cy="${y}" r="3.5"/>
      <text class="dial__stop-label" x="${lx}" y="${ly + dy}" text-anchor="${anchor}">${stop.city}</text>
    </g>`;
  });
}

/**
 * @param {Array<{city:string, bearing:number}>} stops destinations, already sorted
 */
export function compassSvg(stops) {
  const first = stops[0]?.bearing ?? 0;
  return html`<svg class="dial" viewBox="0 0 400 400" role="img" aria-labelledby="dial-title" focusable="false">
    <title id="dial-title">Brújula con los rumbos desde Santiago de Chile hacia cada destino de estudio</title>
    <defs>
      <radialGradient id="dial-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#1B3A6B" stop-opacity=".55"/>
        <stop offset="1" stop-color="#1B3A6B" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="200" cy="200" r="198" fill="url(#dial-glow)"/>
    <circle class="dial__ring dial__ring--outer" cx="200" cy="200" r="186"/>
    <circle class="dial__ring" cx="200" cy="200" r="176"/>
    <circle class="dial__ring dial__ring--inner" cx="200" cy="200" r="124"/>
    <g>${ticks()}</g>
    <g>${degreeLabels()}</g>
    <g>${cardinals()}</g>
    <g>${rose()}</g>
    <g>${markers(stops)}</g>
    <g transform="translate(200 200)">
      <g class="dial__needle" data-needle transform="rotate(${round(first)})">
        <polygon class="needle__north" points="0,-148 7.5,0 -7.5,0"/>
        <polygon class="needle__south" points="0,148 7.5,0 -7.5,0"/>
        <line class="needle__ridge" x1="0" y1="-142" x2="0" y2="142"/>
      </g>
    </g>
    <circle class="dial__pivot" cx="200" cy="200" r="10"/>
    <circle class="dial__pivot-dot" cx="200" cy="200" r="3"/>
  </svg>`;
}

// --- Star field -----------------------------------------------------------

// Deterministic PRNG so every build renders the same sky.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The Southern Cross (Crux), as seen upright from Chile.
const CRUX = [
  { name: 'Gacrux', x: 0, y: -62, r: 2.3 },
  { name: 'Acrux', x: 9, y: 64, r: 2.8 },
  { name: 'Mimosa', x: -44, y: -4, r: 2.6 },
  { name: 'Imai', x: 35, y: -17, r: 2 },
  { name: 'Ginan', x: 19, y: 21, r: 1.3 },
];

export function skySvg() {
  const rand = mulberry32(20261219);
  const stars = [];
  for (let i = 0; i < 130; i += 1) {
    const x = round(rand() * 1600);
    const y = round(rand() ** 1.35 * 900);
    const r = round(0.45 + rand() ** 3 * 1.5);
    const o = round(0.18 + rand() * 0.62);
    const twinkle = i % 11 === 0 ? ` class="sky__twinkle sky__twinkle--${i % 3}"` : '';
    stars.push(raw(`<circle cx="${x}" cy="${y}" r="${r}" opacity="${o}"${twinkle}/>`));
  }
  const ox = 1010;
  const oy = 150;
  const at = (name) => {
    const s = CRUX.find((star) => star.name === name);
    return [ox + s.x, oy + s.y];
  };
  const [gx, gy] = at('Gacrux');
  const [ax, ay] = at('Acrux');
  const [mx, my] = at('Mimosa');
  const [ix, iy] = at('Imai');
  return html`<svg class="sky" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
    <g fill="#fff">${stars}</g>
    <g class="sky__crux">
      <line x1="${gx}" y1="${gy}" x2="${ax}" y2="${ay}"/>
      <line x1="${mx}" y1="${my}" x2="${ix}" y2="${iy}"/>
      ${CRUX.map((s) => raw(`<circle cx="${ox + s.x}" cy="${oy + s.y}" r="${s.r}"/>`))}
    </g>
  </svg>`;
}
