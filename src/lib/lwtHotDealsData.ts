// lwtHotDealsData.ts
// Hot Deals spend intelligence
// Schedule and current rotation: public cpt-hedge.com hot deals guide, 2026-12-17.
// REPORTED BY CPT-HEDGE (unofficial).

export const REMOVED_HOT_DEALS = [
  {
    name: 'Custom Weekly Pass',
    removed: true,
    note: 'Removed from the game. Do not recommend it or include it in a spend plan.',
  },
  {
    name: 'Special Training Pass',
    removed: true,
    note: 'Removed from the game. Do not recommend it or include it in a spend plan.',
  },
  {
    name: 'Decorate Your Dreams',
    removed: true,
    note: 'Removed from the game. Do not recommend it as a decoration or component source.',
  },
] as const;

export const HOT_DEAL_SCHEDULE = {
  source: 'REPORTED BY CPT-HEDGE (unofficial)',
  verified: '2026-12-17',
  appliesFrom: 'Season 1 onward. A new season resets this schedule to Week 1, even if the previous week was mid-cycle.',
  seasonNote:
    'Season 1 and Season 2 can swap some weeks. The published table has been checked for Seasons 3 and 4. Hero Shard Spin and Roulette alternate by season: Season 1 and Season 3 use Roulette, Season 2 and Season 4 use Spin.',
  offSeasonNote:
    'Off-season repeats a 4-week cycle until the next season. It matches the season schedule without the Hero Exclusive Weapon Battle Pass. Minimum length is 4 weeks. If the gap is longer, the cycle repeats.',
  seasonWeeks: [
    { week: 1, events: ['Hero Exclusive Weapon Battle Pass', 'Hero Shard Spin/Roulette', 'Energy Loot Quest'] },
    { week: 2, events: ['Hero Exclusive Weapon Battle Pass', 'Bounty Hunter', 'Hero Growth Battle Pass', 'Moonstone Blessing'] },
    { week: 3, events: ['Hero Exclusive Weapon Battle Pass', 'Hero Shard Spin/Roulette', 'Glittering Market', 'Overlord Training Battle Pass', 'Energy Loot Quest'] },
    { week: 4, events: ['Hero Exclusive Weapon Battle Pass', 'Bullseye Loot + Ammo Bonanza', 'Drone Training Pass', 'Moonstone Blessing'] },
    { week: 5, events: ['Total Mobilization', 'Energy Loot Quest'] },
    { week: 6, events: ['Hero Exclusive Weapon Battle Pass', 'Hero Shard Spin/Roulette', 'Bounty Hunter', 'Hero Growth Battle Pass', 'Moonstone Blessing'] },
    { week: 7, events: ['Hero Exclusive Weapon Battle Pass', 'Glittering Market', 'Overlord Training Battle Pass', 'Energy Loot Quest'] },
    { week: 8, events: ['Bullseye Loot + Ammo Bonanza', 'Drone Training Pass', 'Moonstone Blessing'] },
  ],
  offSeasonWeeks: [
    { week: 1, events: ['Total Mobilization', 'Energy Loot Quest'] },
    { week: 2, events: ['Bounty Hunter', 'Hero Growth Battle Pass', 'Moonstone Blessing'] },
    { week: 3, events: ['Glittering Market', 'Overlord Training Battle Pass', 'Energy Loot Quest'] },
    { week: 4, events: ['Bullseye Loot + Ammo Bonanza', 'Drone Training Pass', 'Moonstone Blessing'] },
  ],
} as const;

export const HOT_DEALS = [
  {
    name: 'Glittering Market',
    type: 'recurring',
    currency: 'Glittering Coins',
    schedule: 'Season weeks 3 and 7. Off-season week 3.',
    summary: 'Premium shop. Mythic Gear Blueprints, drone upgrades, skill chips, and decoration pieces. Coins come from packs and from a daily free pack.',
    topItems: [
      { item: 'Daily Freebie', value: '100 Glittering Coins, once per day, free. F2P players can collect and save these.' },
      { item: 'Mythic Gear Blueprints', value: 'Gear Blueprint (MR) is a rare event listing, 5 per event.' },
      { item: 'Gear Blueprint (UR)', value: '600 bricks, up to 50 per event.' },
    ],
    spendAdvice: 'Collect the Daily Freebie (100 coins) every day. The Daily Mega Sale is 60 coins for Diamonds. Paid Premium, Luxury, and Supreme packs are per event. Value Pack II and III are Silver Brick packs.',
    f2pValue: 'Daily Freebie: 100 Glittering Coins once per day. Save them between events.',
  },
  {
    name: 'Total Mobilization',
    type: 'recurring_7day',
    schedule: 'Season week 5. Off-season week 1.',
    tiers: [
      { name: 'Preparation Value / Premium / Rare', price: '500 / 1,000 / 2,000 bricks', summary: '10 / 20 / 40 coupons, once per event' },
      { name: 'Preparation Deluxe / Super', price: '5,000 / 10,000 bricks', summary: '100 / 200 coupons, twice per event' },
    ],
    summary: 'Buy Preparation packs for Mobilization Coupons, then spend the coupons in the store. Packs are per event. The old Daily names and the Supreme ×3 limit are gone. There is no free coupon pack.',
    mechanics: [
      'Preparation Value, Premium, and Rare are ×1 per event',
      'Preparation Deluxe and Preparation Super are ×2 per event',
      'Milestones: 20 coupons at 20 spent, 40 at 70, 100 at 200, 5 Gear Blueprint (MR) at 400, 300 coupons at 600',
    ],
    spendAdvice: 'Spender event. Focus on the items you are short on. The Mythic blueprint milestone is 5 Gear Blueprint (MR) at 400 coupons spent.',
    f2pValue: 'None — no free coupon pack',
  },
  {
    name: 'Energy Loot Quest',
    type: 'recurring_weekly',
    schedule: 'Season weeks 1, 3, 5, and 7. Off-season weeks 1 and 3.',
    summary: 'Pack purchases during this week grant Energy Badges. Badges expire weekly. It alternates with Moonstone Blessing and is not a separate store.',
    spendAdvice: 'No extra purchase. Claim the badge milestones if you are already buying packs that week.',
    f2pValue: 'None — badges come from pack purchases',
  },
  {
    name: 'Moonstone Blessing',
    type: 'recurring_weekly',
    schedule: 'Season weeks 2, 4, 6, and 8. Off-season weeks 2 and 4.',
    summary: 'Alternates with Energy Loot Quest. Pack purchases grant Moonstone, which unlocks milestone rewards. It is not a separate store.',
    spendAdvice: 'No extra purchase. Claim the Moonstone milestones if you are already buying packs that week.',
    f2pValue: 'None — Moonstone comes from pack purchases',
  },
  {
    name: 'Hero Growth Battle Pass',
    type: 'recurring_7day',
    schedule: 'Season weeks 2 and 6. Off-season week 2.',
    tiers: [
      { name: 'Free tier', price: 'Free', summary: 'Claim the free track' },
      { name: 'Advanced Battle Pass', price: '500 bricks', summary: 'Hero shard and exclusive weapon choice chest, recruitment tickets, skill medals' },
      { name: 'Premium Battle Pass', price: '2,000 bricks', summary: 'Larger hero and skill-medal payout' },
    ],
    summary: 'Hero-focused battle pass on the Hot Deals rotation. Advanced is 500 bricks and Premium is 2,000 bricks.',
    spendAdvice: 'Claim the free track. Advanced is the low-spend hero pass. Premium is for players already buying hero materials.',
    f2pValue: 'Claim the free track',
  },
  {
    name: 'Drone Training Pass',
    type: 'recurring_7day',
    schedule: 'Season weeks 4 and 8. Off-season week 4. Runs with Bullseye Loot + Ammo Bonanza.',
    tiers: [
      { name: 'Free tier', price: 'Free', summary: 'Claim the free track' },
      { name: 'Advanced Battle Pass', price: '500 bricks', summary: 'Drone skill chips, chip materials, and Drone Combat Boost EXP' },
      { name: 'Premium Battle Pass', price: '2,000 bricks', summary: 'Larger drone material payout, including a UR skill chip choice chest' },
    ],
    summary: 'Drone-focused battle pass. Pairs with Bullseye Loot and Moonstone Blessing.',
    spendAdvice: 'Claim the free track. Buy Advanced or Premium only when drone materials are the current bottleneck.',
    f2pValue: 'Claim the free track',
  },
  {
    name: 'Overlord Training Battle Pass',
    type: 'recurring_7day',
    schedule: 'Season weeks 3 and 7. Off-season week 3. Unlocks after Season 2.',
    summary: 'Overlord training items. Runs with Glittering Market and Energy Loot Quest once the Overlord is unlocked.',
    spendAdvice: 'Skip it before the Overlord unlocks. After that, treat it like the other battle passes: free track always, paid tiers only if Overlord materials are the bottleneck.',
    f2pValue: 'Claim the free track after it unlocks',
  },
  {
    name: 'Hero Exclusive Weapon Battle Pass',
    type: 'season_only',
    schedule: 'Season only. Opens in weeks 1, 3, and 6, and each pass runs from Thursday into the following Thursday (weeks 1–2, 3–4, and 6–7).',
    summary: 'Paid and free battle pass for one hero exclusive weapon. Each season unlocks exclusive weapons for 3 heroes. The free track does not include that hero\'s exclusive weapon shards. The paid track is what unlocks the weapon early.',
    spendAdvice: 'Spenders who want the weapon during the season buy the pass for their main squad type. F2P players use the free track. Do not send anyone to the Black Market unless they ask about it.',
    f2pValue: 'Free track only. It does not include the hero-specific exclusive weapon shards.',
  },
  {
    name: 'Hero Shard Spin/Roulette',
    type: 'season_only',
    schedule: 'Season weeks 1, 3, and 6. Seasons alternate between Spin and Roulette.',
    summary: 'Random hero shards for the hero on the current exclusive weapon battle pass. These are hero shards, not weapon shards. Season 1 and Season 3 use Roulette. Season 2 and Season 4 use Spin.',
    spendAdvice: 'F2P and low spenders can save tokens across events to hit a later milestone. Spenders should not chase this once the featured hero is already 5 stars.',
    f2pValue: 'Save tokens instead of spending them every time the event appears.',
  },
  {
    name: 'Bounty Hunter',
    type: 'recurring',
    schedule: 'Season weeks 2 and 6. Off-season week 2. Runs with Hero Growth Battle Pass and Moonstone Blessing.',
    summary: 'Replaced Summon Supplies. Bullets are spent on zombies for Bounty Vouchers. Daily free bullets and a diamond bullet pack exist. Wandering Merchant sells 120 vouchers for 1,000 bricks.',
    mechanics: [
      'Daily Free Bounty Bullet Pack: 10 bullets, twice per day',
      'Daily Mega Sale: 20 bullets, four times per day, for Diamonds',
      'Bounty Bullet Value Pack II and III are Silver Brick packs, six times per event',
      'Milestones pay Luxury Choice Chests and Decoration Chests at 300, 1,000, 1,800, 3,000, and 5,000 vouchers',
    ],
    spendAdvice: 'Use free bullets first. Must-buy store rows are the Lv 5 Drone Component Chest (daily) and Bond Badges (×2 per event). Vouchers carry over after the event.',
    f2pValue: 'GOOD — free bullets and the diamond bullet pack do not cost bricks',
  },
  {
    name: 'Bullseye Loot + Ammo Bonanza',
    type: 'recurring',
    schedule: 'Season weeks 4 and 8. Off-season week 4. Runs with Drone Training Pass and Moonstone Blessing.',
    summary: 'Bullseye Loot is 5 rounds of 20 levels. Each round pays Upgrade Ore at level 5, an Upgrade Ore Lucky Chest at level 10, a Gear Boost Choice Chest at level 15, and 2 Gear Blueprint (MR) at level 20. The only ammo pack is Loot Special Ammo Pack II.',
    spendAdvice: 'The ammo pack is 10 ammo for 5,000 Silver Bricks, up to 5 per event. Do not look for the old Daily Sale Ammo Pack or the old 100-level milestone track.',
    f2pValue: 'Play with ammo earned in the event. The Silver Brick ammo pack is optional.',
  },
];

export const HOT_DEALS_GENERAL_STRATEGY = `
HOT DEALS STRATEGY BY SPEND TIER:

F2P / Budget players:
- Claim free tracks on Hero Growth, Drone Training, and Overlord Training (once it is unlocked)
- Glittering Market Daily Freebie: 100 coins, once per day. Save them.
- Bounty Hunter free bullets, and Bullseye Loot with earned ammo
- Skip paid Preparation packs and Silver Brick value packs unless you already hold Silver Bricks you intend to spend

Moderate spenders:
- Hero Growth Advanced and Drone Training Advanced when those tracks match the current bottleneck
- Glittering Market Offer rows and the free daily coins
- Bounty Hunter must-buy drone chest when the event is up

Investor:
- Glittering Market Gear Blueprint (UR) and the Mythic blueprint listing
- Total Mobilization Preparation packs, with the 400-coupon Gear Blueprint (MR) milestone in view
- Hero Exclusive Weapon Battle Pass for the main squad type during season weeks 1, 3, and 6

REMOVED — DO NOT RECOMMEND:
- Custom Weekly Pass
- Special Training Pass
- Decorate Your Dreams
These three were removed from the game. Do not put them in a weekly spend plan.

TIMING:
- Season schedule is 8 weeks and resets to week 1 when a season starts
- Off-season is a 4-week cycle: Total Mobilization, Bounty Hunter, Glittering Market, Bullseye Loot + Ammo Bonanza
- Moonstone Blessing alternates with Energy Loot Quest. Neither one is a separate purchase.
`;

function formatWeek(row: { week: number; events: readonly string[] }): string {
  return `Week ${row.week}: ${row.events.join(', ')}`;
}

export function getHotDealsSummary(): string {
  const season = HOT_DEAL_SCHEDULE.seasonWeeks.map(formatWeek).join('\n');
  const offSeason = HOT_DEAL_SCHEDULE.offSeasonWeeks.map(formatWeek).join('\n');
  const removed = REMOVED_HOT_DEALS.map(d => `- ${d.name}: ${d.note}`).join('\n');

  return `
## Hot Deals — Spend Intelligence
REPORTED BY CPT-HEDGE (unofficial). Schedule checked 2026-12-17.

### Season schedule (8 weeks)
${season}

${HOT_DEAL_SCHEDULE.seasonNote}
${HOT_DEAL_SCHEDULE.appliesFrom}

### Off-season schedule (4-week cycle)
${offSeason}

${HOT_DEAL_SCHEDULE.offSeasonNote}

### Current rotation
**Glittering Market** — Daily Freebie is 100 coins, once per day, and it is free. F2P players can collect it. Daily Mega Sale is 60 coins for Diamonds. Value Pack II (80 coins, 5,000 Silver Bricks, ×6) and Value Pack III (100 coins, 10,000 Silver Bricks, ×15) are the Silver Brick packs. Premium ×5, Luxury ×2, and Supreme ×2 are per event.

**Total Mobilization** — Preparation Value / Premium / Rare are ×1 per event. Preparation Deluxe / Super are ×2 per event. No daily pack names and no Supreme ×3. Mythic blueprint milestone is 5 Gear Blueprint (MR) at 400 coupons.

**Energy Loot Quest** — Season weeks 1, 3, 5, 7 and off-season weeks 1 and 3. Badges come from pack purchases and expire weekly.

**Moonstone Blessing** — Alternates with Energy Loot Quest. Season weeks 2, 4, 6, 8 and off-season weeks 2 and 4. Same idea: pack purchases grant Moonstone for milestones.

**Hero Exclusive Weapon Battle Pass** — Season only. Weeks 1, 3, and 6, each running into the next week. Free track has no hero-specific exclusive weapon shards.

**Hero Shard Spin/Roulette** — Season weeks 1, 3, and 6. Season 1 and 3 are Roulette. Season 2 and 4 are Spin. Rewards are hero shards, not weapon shards.

**Bullseye Loot + Ammo Bonanza** — Season weeks 4 and 8, off-season week 4. Five rounds of 20 levels. Only ammo pack: Loot Special Ammo Pack II, 10 ammo for 5,000 Silver Bricks, ×5 per event.

**Bounty Hunter** — Free bullets twice a day and a diamond bullet pack. Wandering Merchant is one pack: 120 vouchers for 1,000 bricks. Value Pack II and III are Silver Bricks, ×6 each.

**Hero Growth Battle Pass / Drone Training Pass / Overlord Training Battle Pass** — Claim free tracks. Overlord Training unlocks after Season 2.

### By Spend Tier
F2P: Daily Freebie (100 Glittering Coins), free battle-pass tracks, free Bounty Hunter bullets, earned Bullseye ammo. Do not buy paid packs.
Budget: Free tracks plus Hero Growth or Drone Training Advanced only when that resource is the bottleneck.
Investor: Glittering Market blueprints, Total Mobilization Preparation packs, and the season exclusive-weapon pass for the main squad.

### Removed — do not recommend
${removed}

### BLACK MARKET — BUDDY RULE (DO NOT VIOLATE)
The Black Market is a LIMITED, SEASONAL store — it is NOT always available. It appeared in specific post-season windows and Armament items were only available through Season 4. After that it may not exist or may have different inventory.
- NEVER proactively recommend the Black Market or suggest players look there for specific items.
- NEVER say "check the Black Market for cores" or similar — it may be closed on the player's server.
- IF a player directly asks about the Black Market: acknowledge it exists as a seasonal/post-season feature, tell them to check if it is currently active on their server, and note that availability and inventory varies by server season phase.
- Treat the Black Market like a feature that may or may not be live — never assume it is open.
`;
}
