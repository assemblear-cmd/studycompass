#!/usr/bin/env node
// Tell Bing, Yandex and the other IndexNow search engines that pages were added or changed,
// so they crawl them now instead of on their own schedule. Google does not take part in IndexNow.
//   npm run indexnow                 → every page of the site
//   npm run indexnow -- /ru/ /en/    → only these pages
//   npm run indexnow -- --dry-run    → list what would be sent, send nothing
// Run it after the change is live: the engines first read the key file that the build publishes.
// In Cloudflare it can follow the deploy: `npx wrangler deploy && npm run indexnow` (see README).

import { pathToFileURL } from 'node:url';

import { programs, reviewed } from '../src/data/programs.mjs';
import { pageGroups } from '../src/page.mjs';
import { site } from '../src/site.mjs';

// One address for all of them: a participating engine passes the list on to the others.
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const REASONS = {
  400: 'the request is malformed',
  403: 'the key file was not found on the site or does not contain the key',
  422: 'an address does not belong to this site, or the key has a wrong format',
  429: 'too many requests; wait before sending again',
};

/** Body of the IndexNow request for the given site paths (all pages when none are given). */
export function indexNowRequest(paths = []) {
  const known = pageGroups({ programs, reviewed }).flatMap((group) => group.paths.map((p) => p.path));
  const unknown = paths.filter((path) => !known.includes(path));
  if (unknown.length) throw new Error(`Not a page of this site: ${unknown.join(', ')}`);
  return {
    host: new URL(site.url).host,
    key: site.indexNowKey,
    keyLocation: `${site.url}/${site.indexNowKey}.txt`,
    urlList: (paths.length ? paths : known).map((path) => `${site.url}${path}`),
  };
}

/** Right after a deploy the new key file can take a few seconds to appear, so look more than once. */
async function keyFileIsLive({ key, keyLocation }, attempts = 6) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(keyLocation, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
      if (response.ok && (await response.text()).trim() === key) return true;
    } catch {
      // A network hiccup is treated like a missing file: wait and look again.
    }
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  return false;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  if (!site.indexNowKey) throw new Error('No IndexNow key: set the INDEXNOW_KEY variable (see README, "IndexNow").');
  const request = indexNowRequest(args.filter((arg) => arg !== '--dry-run'));

  if (dryRun) {
    console.log(`Would send ${request.urlList.length} addresses:\n${request.urlList.join('\n')}`);
    return;
  }

  // The engines reject the request unless the key file is already on the live site.
  if (!(await keyFileIsLive(request))) {
    throw new Error('The key file is not on the live site yet. Deploy the site with INDEXNOW_KEY set, then run this again.');
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(15000),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow answered ${response.status}: ${REASONS[response.status] ?? 'unexpected answer'}.`);
  }
  console.log(`IndexNow accepted ${request.urlList.length} addresses (HTTP ${response.status}).`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((error) => {
    // The pages are already published at this point; only the notice to the search engines failed.
    console.error(`IndexNow: ${error.message}`);
    process.exitCode = 1;
  });
}
