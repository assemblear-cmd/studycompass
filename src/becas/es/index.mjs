// Scholarship section in Spanish, served under /becas/. A programme gets its page by being listed here.

import ui from './ui.mjs';
import hubs from './hubs.mjs';
import becasChileDoctorado from './becas-chile-doctorado.mjs';
import chevening from './chevening.mjs';
import csc from './csc.mjs';
import daad from './daad.mjs';
import eiffel from './eiffel.mjs';
import elap from './elap.mjs';
import erasmusMundus from './erasmus-mundus.mjs';
import fulbright from './fulbright.mjs';
import fundacionCarolina from './fundacion-carolina.mjs';
import gks from './gks.mjs';
import mext from './mext.mjs';
import oea from './oea.mjs';
import stipendiumHungaricum from './stipendium-hungaricum.mjs';
import swissExcellence from './swiss-excellence.mjs';
import turkiyeBurslari from './turkiye-burslari.mjs';

export default {
  root: '/becas/',
  country: 'CL',
  /** Last edit of the hubs and the full list. */
  updated: '2026-12-24',
  ui,
  hubs,
  programs: {
    'becas-chile-doctorado': becasChileDoctorado,
    fulbright,
    chevening,
    'erasmus-mundus': erasmusMundus,
    'swiss-excellence': swissExcellence,
    'stipendium-hungaricum': stipendiumHungaricum,
    mext,
    gks,
    csc,
    oea,
    eiffel,
    daad,
    'fundacion-carolina': fundacionCarolina,
    'turkiye-burslari': turkiyeBurslari,
    elap,
  },
};
