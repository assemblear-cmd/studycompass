#!/usr/bin/env node
// Tell Bing, Yandex and the other IndexNow search engines that pages were added or changed,
// so they crawl them now instead of on their own schedule. Google does not take part in IndexNow.
//   npm run indexnow                 → every page of the site
//   npm run indexnow -- /ru/ /en/    → only these pages
//   npm run indexnow -- --dry-run    → list what would be sent, send nothing
// Run it after the change is live: the engines first read the key file that the build publishes.

import { pathToFileURL } from 'node:url';

import { reviewed } from '../src/data/programs.mjs';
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
  const known = pageGroups({ reviewed }).flatMap((group) => group.paths.map((p) => p.path));
  const unknown = paths.filter((path) => !known.includes(path));
  if (unknown.length) throw new Error(`Not a page of this site: ${unknown.join(', ')}`);
  return {
    host: new URL(site.url).host,
    key: site.indexNowKey,
    keyLocation: `${site.url}/${site.indexNowKey}.txt`,
    urlList: (paths.length ? paths : known).map((path) => `${site.url}${path}`),
  };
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
  const keyFile = await fetch(request.keyLocation, { signal: AbortSignal.timeout(15000) });
  if (!keyFile.ok || (await keyFile.text()).trim() !== request.key) {
    throw new Error('The key file is not on the live site yet. Deploy the site, then run this again.');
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
    console.error(error.message);
    process.exitCode = 1;
  });
}
