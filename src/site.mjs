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
  // Accounts: the Supabase project that signs people in and keeps their answers, see README, "Аккаунты".
  // `url` is "https://<project>.supabase.co" and `key` its publishable key ("sb_publishable_…"). Both are
  // public by design: they end up in the browser, and row-level security protects the data. Never put a
  // secret or service_role key here. While they are empty, everything works in the browser without sign-in.
  accounts: {
    url: process.env.SUPABASE_URL || '',
    key: process.env.SUPABASE_PUBLISHABLE_KEY || '',
  },
  // IndexNow: lets `npm run indexnow` tell Bing, Yandex and other search engines which pages changed.
  // The key is an ownership token: the build publishes it at /<key>.txt, where the engines read it,
  // and all it allows is asking them to crawl pages of this site. It is taken from the INDEXNOW_KEY
  // build variable, so it stays out of the repository; without it the site builds with IndexNow off.
  indexNowKey: process.env.INDEXNOW_KEY || '',
};

export const accountsOn = () => Boolean(site.accounts.url && site.accounts.key);

/** A key that must stay secret would be published with the site, so the build refuses anything but a publishable one. */
export function accountsErrors({ url, key }) {
  if (!url && !key) return [];
  const errors = [];
  if (!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(url)) errors.push('site.accounts.url (SUPABASE_URL) must look like "https://<project>.supabase.co", without a path');
  if (!/^sb_publishable_[A-Za-z0-9_-]{10,}$/.test(key)) errors.push('site.accounts.key (SUPABASE_PUBLISHABLE_KEY) must be the publishable key, "sb_publishable_…". Never use a secret or service_role key');
  return errors;
}
