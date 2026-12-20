// Google Analytics 4. Loaded only when `ga4` is set in src/site.mjs; the Measurement ID
// arrives in this script's data-ga4 attribute, so no inline script is needed (strict CSP).
// Advertising features stay off, and visitors who send Global Privacy Control or
// Do Not Track are not measured at all.

(() => {
  'use strict';

  const id = document.currentScript?.dataset.ga4 ?? '';
  if (!/^G-[A-Z0-9]{4,20}$/.test(id)) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the `arguments` objects themselves, so this must stay a plain function.
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('js', new Date());
  gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_flags: 'SameSite=Lax;Secure',
  });

  const loader = document.createElement('script');
  loader.async = true;
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(loader);

  // --- Events ---------------------------------------------------------------
  // Values come from data attributes written at build time, never from free text.

  document.addEventListener('change', (event) => {
    const select = event.target instanceof Element ? event.target.closest('[data-filter]') : null;
    if (!select) return;
    gtag('event', 'filter_use', { filter_name: select.dataset.filter, filter_value: select.value || 'all' });
  });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target?.closest('.card__link');
    if (link) {
      const card = link.closest('[data-card]');
      gtag('event', 'program_click', {
        program_id: card?.dataset.id ?? '',
        program_country: card?.dataset.country ?? '',
        link_domain: link.hostname,
      });
    } else if (target?.closest('[data-more-button]')) {
      gtag('event', 'show_all_programs');
    }
  });
})();
