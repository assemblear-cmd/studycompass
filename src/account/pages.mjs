// "My account" and the privacy policy. The account page works in three steps of ambition: without scripts it
// says so; with them it keeps the visitor's answers in the browser; and when `accounts` is set in
// src/site.mjs it also offers to sign in. Behaviour: src/account.js.

import { fill, localize } from '../i18n/index.mjs';
import { html } from '../lib/html.mjs';
import { inline } from '../lib/rich.mjs';
import { resolveLink } from '../guides/index.mjs';
import { INTERESTS } from '../match.js';
import {
  ACCOUNT, PRIVACY, countrySelect, document_, footer, head, header, longDate, matchData, stageSelect, trackButton, windowCaption,
} from '../page.mjs';
import { summaryPath } from '../paths.mjs';
import { accountsOn, site } from '../site.mjs';

/** The date the policy took effect: change it together with the text. */
export const privacyDate = '2026-12-24';

const signIn = (t, rich) => {
  const a = t.account;
  return html`<section class="section" data-auth aria-labelledby="auth-title" data-t-code="${a.errors.code}" data-t-wait="${a.errors.wait}" data-t-google="${a.errors.google}" data-t-network="${a.errors.network}" data-t-deleted="${a.deleted}" data-t-unsubscribed="${a.unsubscribed}">
      <h2 id="auth-title" data-t-out="${a.signInTitle}" data-t-in="${a.signedInTitle}">${a.signInTitle}</h2>
      <div data-view="out" class="auth" hidden>
        <button class="btn btn--main" type="button" data-google>${a.google}</button>
        <p>${a.or}</p>
        <form class="auth__form" data-email-form>
          <label class="field"><span>${a.email}</span><input type="email" name="email" autocomplete="email" required maxlength="254"></label>
          <button class="btn" type="submit">${a.sendCode}</button>
        </form>
        <p class="small">${rich(a.consent)}</p>
      </div>
      <div data-view="code" class="auth" hidden>
        <p data-code-sent data-t="${a.codeSent}"></p>
        <form class="auth__form" data-code-form>
          <label class="field"><span>${a.code}</span><input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required></label>
          <button class="btn btn--main" type="submit">${a.verify}</button>
        </form>
        <p><button class="link" type="button" data-other-email>${a.otherEmail}</button></p>
      </div>
      <div data-view="in" class="auth" hidden>
        <p data-signed-in data-t="${a.signedInAs}"></p>
        <p class="actions">
          <button class="btn" type="button" data-sign-out>${a.signOut}</button>
          <button class="link" type="button" data-delete>${a.delete}</button>
        </p>
        <div data-delete-confirm hidden>
          <p>${a.deleteAsk}</p>
          <p class="actions">
            <button class="btn" type="button" data-delete-yes>${a.deleteYes}</button>
            <button class="btn" type="button" data-delete-no>${a.cancel}</button>
          </p>
        </div>
      </div>
      <div data-unsubscribe class="auth" hidden>
        <p>${a.unsubscribeAsk}</p>
        <button class="btn" type="button" data-unsubscribe-yes>${a.unsubscribe}</button>
      </div>
      <p class="notice" data-auth-message role="status"></p>
    </section>`;
};

const profileForm = (t) => {
  const a = t.account;
  return html`<section class="section" aria-labelledby="profile-title">
      <h2 id="profile-title">${a.profileTitle}</h2>
      <form class="profile" data-profile>
        <label class="field"><span>${t.finder.country}</span>
          ${countrySelect(t, 'name="country" autocomplete="country" aria-describedby="country-hint"', a.any)}
        </label>
        <p class="small profile__hint" id="country-hint">${a.countryHint} <span data-guess hidden>${t.finder.guess}</span></p>
        <label class="field"><span>${t.finder.stage}</span>
          ${stageSelect(t, 'name="stage" aria-describedby="stage-hint"', a.any)}
        </label>
        <p class="small profile__hint" id="stage-hint">${a.stageHint}</p>
        <fieldset class="field">
          <legend>${a.interests}</legend>
          ${INTERESTS.map((id) => html`<label class="check"><input type="checkbox" name="interests" value="${id}"> <span>${t.interests[id]}</span></label>`)}
          <p class="small">${a.interestsHint}</p>
        </fieldset>
        ${accountsOn() ? html`<label class="check" data-remind hidden><input type="checkbox" name="remind"> <span>${a.remind}</span></label>` : ''}
        <p class="notice" data-saved data-t="${a.saved}" role="status"></p>
      </form>
    </section>`;
};

/** Every programme, compact. src/account.js shows the ones that match and copies the tracked ones to their list. */
const programItem = (source, t) => {
  const p = localize(source, t);
  const local = Object.entries(source.local ?? {}).filter(([, value]) => value.months);
  return html`<li data-item="${p.id}" ${matchData(p)}>
          <a href="${summaryPath(p.id, t)}">${p.name}</a>
          <span>${t.countries[p.dest]} · ${p.levels.map((id) => t.levels[id]).join(' · ')} · ${t.coverage.toLowerCase()}: ${t.fundings[p.funding].toLowerCase()}</span>
          <span data-state>${windowCaption(p, t)}</span>
          ${local.map(([code, value]) => html`<span data-local="${code}" data-months="${value.months.join(',')}" hidden></span>`)}
          <span>${trackButton(p, t)}</span>
        </li>`;
};

export function accountPage(data, assets, t) {
  const a = t.account;
  const rich = (text) => inline(text, (target) => resolveLink(target, t), t.newTab);
  return document_(
    t,
    // No analytics here: the address can carry a one-time sign-in code, and the page shows personal answers.
    head({ t, paths: ACCOUNT, title: a.title, description: a.description, assets, noindex: true, script: assets.account, analytics: false }),
    html`${header(t, ACCOUNT)}
  <main id="contenido">
    <div class="intro">
      <h1>${a.h1}</h1>
      <p>${accountsOn() ? a.introCloud : a.introLocal}</p>
      <noscript><p>${a.noscript}</p></noscript>
    </div>
    <div data-account data-t-open="${a.states.open}" data-t-last="${a.states.last}" data-t-closed="${a.states.closed}" data-t-varies="${a.states.varies}" hidden>
    ${accountsOn() ? signIn(t, rich) : ''}
    ${profileForm(t)}
    <section class="section" aria-labelledby="tracked-title">
      <h2 id="tracked-title">${a.trackedTitle}</h2>
      <p class="section__intro" data-tracked-empty>${a.trackedEmpty}</p>
      <ul class="plist" data-tracked></ul>
    </section>
    <section class="section" aria-labelledby="mine-title">
      <h2 id="mine-title">${a.mineTitle}</h2>
      <p class="section__intro" data-mine-count data-t="${a.mineCount}" data-t-empty="${a.mineEmpty}" role="status"></p>
      <ul class="plist" data-mine-list>
        ${data.programs.map((p) => programItem(p, t))}
      </ul>
      <p class="more"><a href="${t.home}#becas">${a.toCatalogue}</a></p>
    </section>
    </div>
  </main>
  ${footer(data.year, t)}`,
  );
}

export function privacyPage(data, assets, t) {
  const { title, description, h1, updated, sections } = t.privacy;
  // { accounts: 'text' } only holds while accounts are on.
  const shown = sections
    .map(([name, paragraphs]) => [name, paragraphs.filter((text) => typeof text === 'string' || accountsOn()).map((text) => text.accounts ?? text)])
    .filter(([, paragraphs]) => paragraphs.length);
  // The only link in these texts is the contact address.
  const rich = (text) => inline(fill(text, { email: site.email }), (target) => (target === 'mailto' ? { href: `mailto:${site.email}` } : resolveLink(target, t)), t.newTab);
  return document_(
    t,
    head({ t, paths: PRIVACY, title, description, assets, noindex: true, script: false }),
    html`${header(t, PRIVACY)}
  <main id="contenido">
    <div class="intro intro--guide">
      <h1>${h1}</h1>
      <p class="small">${updated} <time datetime="${privacyDate}">${longDate(privacyDate, t)}</time></p>
    </div>
    ${shown.map(([name, paragraphs]) => html`<section class="section prose">
      <h2>${name}</h2>
      ${paragraphs.map((text) => html`<p>${rich(text)}</p>`)}
    </section>`)}
  </main>
  ${footer(data.year, t)}`,
  );
}
