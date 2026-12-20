// Site-wide constants (texts are in src/i18n/). Change them here, then run `npm run build`.

export const site = {
  name: 'StudyCompass',
  url: 'https://studycompass.cl',
  // Requires Cloudflare Email Routing (free) to forward to a real inbox. See README.
  email: 'hola@studycompass.cl',
  themeColor: '#ffffff',
  // Google tag ID for Google Analytics 4: either a Tag Manager container ("GTM-XXXXXXX", the tag
  // and its GA4 settings then live in that container) or a GA4 Measurement ID ("G-XXXXXXXXXX").
  // Leave empty to build the site without analytics.
  googleTag: 'G-830ZPEQPY7',
  // Ownership codes for the search engines' webmaster tools, each rendered as a <meta> tag.
  // Paste only the code from the tag they give you (its "content" value), not the whole tag.
  // Leave empty when the domain is verified through a DNS record instead. See README, "SEO".
  verification: {
    google: '', // Google Search Console → <meta name="google-site-verification">
    yandex: '', // Yandex Webmaster → <meta name="yandex-verification">
    bing: '', // Bing Webmaster Tools → <meta name="msvalidate.01">
  },
};
