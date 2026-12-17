// Verifies Season 7 is in Buddy's knowledge path.
// Run: npx tsx scripts/verify-season7-knowledge.ts
// Does not call Supabase, Stripe, or any network.

import { buildSeasonPromptSections } from '../src/lib/seasonPrompt';
import { SEASON_LABELS, type Season } from '../src/lib/profileTypes';
import { EXCLUSIVE_WEAPONS } from '../src/lib/lwtHeroData';
import { HERO_TIERS } from '../src/lib/lwtHeroTierData';
import { getEventDataSummary } from '../src/lib/lwtEventData';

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
  'Counter Boost',
  '3,165,000',
  'Golden Scout I',
  'Power of Adaptation',
  'Building Inspiration I',
  'Protector Rally',
  'Mithril Plant',
  '300,000 Mithril',
  'Oasis Raid',
  'S7-1 Area 1',
  'Lv6: 13',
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
for (const needle of ['Counter Boost', 'Golden Scout I', '3,165,000', 'Power of Adaptation', 'Building Inspiration I', '300,000 Mithril', 'Oasis Raid']) {
  if (!forSeason6.season7Upcoming.includes(needle)) {
    throw new Error(`Season 7 block for other seasons is missing: ${needle}`);
  }
}
if (!forSeason6.seasonGuide.includes('+0.72% Attack Boost')) {
  throw new Error('Season 6 tactics cards are missing the Aftermath Burst attack boost');
}
if (!forSeason6.seasonGuide.includes('ALL Aircraft Heroes')) {
  throw new Error('Season 6 Frontal Suppression was not updated to all Aircraft heroes');
}
if (forSeason6.seasonGuide.includes('PvP + Global Expedition')) {
  throw new Error('Season 6 still says the new Universal cards apply in Global Expedition');
}
if (!forSeason6.seasonGuide.includes('PvP battles only')) {
  throw new Error('Season 6 tactics cards do not say they are PvP only');
}

const s4Weeks = Object.fromEntries(
  EXCLUSIVE_WEAPONS.filter((w) => w.season === 4).map((w) => [w.hero, w.week])
);
if (s4Weeks.Lucius !== 1 || s4Weeks.Adam !== 3 || s4Weeks.Williams !== 6) {
  throw new Error(`S4 exclusive weapon weeks are wrong: ${JSON.stringify(s4Weeks)}`);
}

const tierNames = HERO_TIERS.flatMap((tier) => tier.heroes.map((hero) => hero.name));
if (tierNames.includes('Blaz')) {
  throw new Error('Hero tier list still names Blaz');
}
if (!tierNames.includes('Braz')) {
  throw new Error('Hero tier list is missing Braz');
}

const events = getEventDataSummary();
if (!events.includes('80 Bounty Bullets') || !events.includes('5,000 Silver Bricks')) {
  throw new Error('Bounty Blitz daily rewards are missing from event data');
}
if (!events.includes('REPORTED BY CPT-HEDGE (unofficial)')) {
  throw new Error('Bounty Blitz is not labeled as reported by cpt-hedge');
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
