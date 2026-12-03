// Verifies Season 7 is in Buddy's knowledge path.
// Run: npx tsx scripts/verify-season7-knowledge.ts
// Does not call Supabase, Stripe, or any network.

import { buildSeasonPromptSections } from '../src/lib/seasonPrompt';
import { SEASON_LABELS, type Season } from '../src/lib/profileTypes';

const season7: Season = 7;
if (SEASON_LABELS[season7] !== 'Season 7 — Return to the Golden Realm') {
  throw new Error(`Season 7 label missing: ${SEASON_LABELS[season7]}`);
}

const forSeason7 = buildSeasonPromptSections(7);
const guide = forSeason7.seasonGuide;
const requiredInGuide = [
  '## Season 7 Guide — Return to the Golden Realm',
  'November 23, 2026',
  'servers 3-164',
  'REPORTED BY CPT-HEDGE (unofficial)',
  'Combat Lab',
  'Meow-lody',
  'Dawnbound Pact',
  '1.8M or more',
  'Double Greenification',
  'Starlit Temple',
];
for (const needle of requiredInGuide) {
  if (!guide.includes(needle)) {
    throw new Error(`Season 7 guide missing: ${needle}`);
  }
}
if (forSeason7.season7Upcoming !== '') {
  throw new Error('A Season 7 commander should not also get the non-season-7 block');
}

const forSeason6 = buildSeasonPromptSections(6);
if (!forSeason6.seasonGuide.includes('Season 6')) {
  throw new Error('Season 6 guide was not selected for a Season 6 commander');
}
if (forSeason6.seasonGuide.includes('## Season 7 Guide — Return to the Golden Realm')) {
  throw new Error('Season 6 commander received the Season 7 current-season guide');
}
if (!forSeason6.season7Upcoming.includes('November 23, 2026')) {
  throw new Error('A Season 7 question from a non-Season-7 commander has no updated Season 7 block');
}
if (!forSeason6.season7Upcoming.includes('Meow-lody')) {
  throw new Error('Season 7 block for other seasons is missing the base skin');
}

const combinedForQuestion = `${forSeason6.seasonGuide}\n${forSeason6.season7Upcoming}`;
if (!combinedForQuestion.includes('Return to the Golden Realm')) {
  throw new Error('Season 7 question context is missing the season name');
}

console.log('Season 7 knowledge path OK');
console.log(`Season 7 commander guide characters: ${guide.length}`);
console.log(`Non-Season-7 Season 7 block characters: ${forSeason6.season7Upcoming.length}`);
console.log('Included for a Season 7 commander: start date, servers 3-164, Combat Lab, Meow-lody, Dawnbound Pact, mid-season 1.8M tier, Double Greenification, Starlit Temple.');
console.log('Included for a Season 7 question from a Season 6 commander: the Season 7 block, not the Season 7 current-season guide.');
