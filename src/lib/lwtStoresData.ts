// lwtStoresData.ts
// Sources: lastwartutorial.com/stores/ + community-reported store guides (all store pages)
// Full rewrite — merges original strategic advice with community-reported brick-cost pricing data
// All prices in BRICKS unless otherwise noted. 1 brick ≈ $0.001 USD.
// Currency conversion rates from community-reported data

// ─────────────────────────────────────────────
// BRICK CONVERSION REFERENCE
// ─────────────────────────────────────────────
export const BRICK_CONVERSION_RATES = `
STORE CURRENCY → BRICKS CONVERSION RATES:
- Black Market Cash:     1 cash = 1 brick  (reduced rate: 0.625 bricks/cash via special packs)
- Glittering Coins:      1 coin = 10 bricks on Premium / Luxury / Supreme packs. Daily Freebie is 100 coins (free, once a day). Daily Mega Sale is 60 coins for Diamonds. Value Pack II and III are bought with Silver Bricks.
- Bounty Voucher:        1 voucher = 8.333 bricks
- Mobilization Coupons:  1 coupon = 50 bricks
- Diamonds:              ~1 diamond = 1 brick (earned via gameplay/packs, not purchased directly)
- Ammo (Bullseye Loot):  spent to play the event. Loot Special Ammo Pack II buys 10 ammo for 5,000 Silver Bricks, up to 5 per event.
- Silver Bricks:         bought in the Crystal Shop. They redeem only in Bullseye Loot, Glittering Market, and Bounty Hunter Silver Brick packs.
- Season Merit:          earned during the season. It cannot be purchased. Used in the Season Store.
- Amethyst Crystal:      earned from the Crystal Factory, Crystal Boss, and VS Duel chests. It cannot be bought with bricks. Used in the Crystal Shop.
- Courage Medal:         earned via Zombie Invasion gameplay, cannot be purchased
- Alliance Points:       earned via alliance activities, cannot be purchased
- Campaign Medals:       earned via Honorable Campaign, cannot be purchased
- Honor Points:          earned via war events, cannot be purchased

KEY RULE: Bricks are the universal comparison unit. When evaluating whether a store item
is worth buying, compare its brick cost per item against what you'd pay for the same item
in packs or other stores.
`;

// ─────────────────────────────────────────────
// BLACK MARKET STORE
// ─────────────────────────────────────────────
export const STORES_BLACK_MARKET = `
BLACK MARKET STORE:
Currency: Black Market Cash (1 cash = 1 brick; reduced rate packs: 0.625 bricks/cash)
Availability: Event-based (items marked "Event ∞ avail" are unlimited during active event)

REDUCED RATE NOTE: Buying the Daily Special, Premium, and Rare Black Market Cash Packs
gives you cash at a better-than-standard rate. At reduced rate, all prices are 37.5% cheaper.
Daily Luxury and Daily Supreme cash packs were removed. Always buy the remaining daily packs first.

CURRENCY PACKS (daily, limited):
- Daily Special Pack: 800 cash for 500 bricks (0.625 bricks/cash)
- Daily Premium Pack: 1,000 cash for 1,000 bricks
- Daily Rare Pack: 2,000 cash for 2,000 bricks

TOP VALUE ITEMS (reduced rate prices, per item):
- UR Hero Universal Shard: 60 bricks/shard ← BEST VALUE in this store
- Hero Exclusive Weapon Shard Choice Chest: 60 bricks
- Armament Core ×5: 150 bricks total / 30 bricks per core
- Bond Badge: 500 bricks
- Decoration Chest (UR): 600 bricks (reduced) / 1,000 bricks (standard)
- Gear Blueprint (UR): 600 bricks (discounted listing) / 800 bricks for 1 (standard listing)
- Overlord Skill Badge ×2,000: 100 bricks / 0.05 bricks per badge (best badge source)
- Skill Medal ×1,000: 100 bricks total / 0.1 bricks per medal

STANDARD RATE ITEMS (skip unless no reduced rate available):
- Skill Chip Choice Chest (UR): 4,000 bricks — very expensive, skip
- Gorilla Overlord Shard ×5: 400 bricks / 80 bricks per shard
- Gear Blueprint (UR): 800 bricks for 1 on the standard listing (discounted listing is 600)
- 1h Speed-up ×30: 800 bricks / 26.67 bricks per hour

STRATEGIC NOTES:
- Priority #1: Buy reduced rate currency packs daily — never skip
- Priority #2: UR Hero Universal Shards (60 bricks each — cheapest UR shard source)
- Priority #3: Armament Cores (30 bricks each at reduced rate)
- Skip: Speed-ups here (better value elsewhere), Skill Chip Choice Chests at standard rate
`;

// ─────────────────────────────────────────────
// TOTAL MOBILIZATION STORE
// ─────────────────────────────────────────────
export const STORES_TOTAL_MOBILIZATION = `
TOTAL MOBILIZATION:
Currency: Mobilization Coupons (1 coupon = 50 bricks — HIGH VALUE currency)
Availability: Event-based

CURRENCY PACKS (per event, not daily):
- Preparation Value Pack: 10 coupons for 500 bricks, ×1 per event
- Preparation Premium Pack: 20 coupons for 1,000 bricks, ×1 per event
- Preparation Rare Pack: 40 coupons for 2,000 bricks, ×1 per event
- Preparation Deluxe Pack: 100 coupons for 5,000 bricks, ×2 per event
- Preparation Super Pack: 200 coupons for 10,000 bricks, ×2 per event
The old Daily Sale / Premium / Rare / Deluxe / Supreme names, and the Supreme ×3 limit, are gone.

STORE MILESTONES (spend coupons to unlock — free bonus rewards):
- 20 coupons spent: +20 Mobilization Coupons
- 70 coupons spent: +40 Mobilization Coupons
- 200 coupons spent: +100 Mobilization Coupons
- 400 coupons spent: +5 Gear Blueprint (MR)
- 600 coupons spent: +300 Mobilization Coupons

TOP VALUE ITEMS (brick cost per item):
- UR Hero Universal Shard ×10: 500 bricks / 50 bricks per shard ← MUST BUY daily (Value-tagged)
- Hero Exclusive Weapon Shard Choice Chest: 100 bricks ← RESALE value (listed as Resale)
- Hero Choice Chest: 100 bricks ← RESALE value
- Gorilla Overlord Shard: 100 bricks ← RESALE value
- Lv 5 Drone Component Chest: 1,500 bricks (Event ×50 avail)
- Gear Blueprint (UR): 600 bricks (Event ×20 avail)
- Overlord Skill Badge ×150: 50 bricks total / 0.333 bricks per badge
- Skill Medal ×150: 50 bricks total / 0.333 bricks per medal

STRATEGIC NOTES:
- UR Hero Universal Shards are the clear #1 priority here — Value-tagged, 50 bricks/shard
- Resale items: Hero Choice Chest and EW Shard Choice Chest are ×400 per event; Gorilla Overlord Shard is ×300
- The Gear Blueprint (MR) milestone is 5 blueprints at 400 coupons spent
- Resource Choice Chest (SSR): only 1 brick — essentially free filler, grab it
`;

// ─────────────────────────────────────────────
// GLITTERING MARKET
// ─────────────────────────────────────────────
export const STORES_GLITTERING_MARKET = `
GLITTERING MARKET:
Currency: Glittering Coins (1 coin = 10 bricks; reduced rate: 6.25 bricks/coin)
Availability: Event-based

FREE COINS: Daily Freebie is 100 Glittering Coins, once per day, at no brick cost.
Daily Mega Sale Glitter Coin Pack is 60 coins for Diamonds (not bricks). Buy both every day.
Daily Value and Daily Special coin packs were removed.

CURRENCY PACKS:
- Daily Freebie: 100 coins, ×1 per day — FREE
- Daily Mega Sale: 60 coins, ×1 per day — Diamonds
- Glitter Coin Value Pack II: 80 coins for 5,000 Silver Bricks, ×6 per event
- Glitter Coin Value Pack III: 100 coins for 10,000 Silver Bricks, ×15 per event
- Premium Glitter Coin Pack: 200 coins for 2,000 bricks, ×5 per event
- Luxury Glitter Coin Pack: 500 coins for 5,000 bricks, ×2 per event
- Supreme Glitter Coin Pack: 1,000 coins for 10,000 bricks, ×2 per event

STORE MILESTONES (spend coins to unlock):
- 100 coins: UR Hero Universal Shard ×10
- 400 coins: Decoration Chest (UR) ×1
- 1,000 coins: Lv 5 Drone Component Choice Chest ×1
- 2,500 coins: Drone Parts ×150
- 4,000 coins: Universal Decor Component ×1,000

TOP VALUE ITEMS (Offer-tagged items are daily limited, best rates):
- Hero Choice Chest (Offer, Daily ×1): 60 Glittering Coins / 600 bricks ← MUST BUY daily
- Dielectric Ceramic (Offer, Daily ×1): 40 bricks / 0.4 bricks per ceramic ← excellent
- Luxury Choice Chest (Offer, Daily ×1): 1,000 bricks (5 choices) ← situational
- Armament Core ×10: 400 bricks / 40 bricks per core (Event ×100 avail)
- Gear Blueprint (MR) — Rare Event ×5: 3,000 bricks / 300 bricks per copy
- Gear Blueprint (UR) ×1: 600 bricks (Event ×50 avail) ← great rate
- Dielectric Ceramic ×100: 600 bricks / 6 bricks per ceramic (Event ×100 avail)
- Valor Badge ×100: 500 bricks / 5 bricks per badge (Event ×200 avail)
- UR Hero Universal Shard: 100 bricks (Event ×300 avail)
- Dual Propeller Base (Rare decoration): 40,000 bricks ← cosmetic, endgame spenders only
- Tower of Victory (Rare): 1,000 bricks (×81 avail)

STRATEGIC NOTES:
- Daily Freebie (100 coins) is non-negotiable. The diamond Mega Sale (60 coins) is also free of bricks.
- Offer-tagged items reset daily — Hero Choice Chest (60 coins / 600 bricks) is the daily hero chest
- Gear Blueprint (UR) at 600 bricks is limited to 50 per event
- Skill Chip Chest (SSR) ×10, Skill Chip Choice Chest (UR) ×3, Skill Chip Chest (UR) ×10
- Resource Choice Chest (UR) is limited to 300 per event
- Skip: Armament Materials (0.01 bricks/item — not worth tracking)
`;

// ─────────────────────────────────────────────
// BOUNTY HUNTER STORE
// ─────────────────────────────────────────────
export const STORES_BOUNTY_HUNTER = `
BOUNTY HUNTER STORE:
Currency: Bounty Voucher (1 voucher = 8.333 bricks)
Availability: Event-based (Bounty Hunter event)

FREE CURRENCY:
- Daily Free Bounty Bullet Pack: 10 bullets × 2 — FREE ← collect daily without fail
- Daily Mega Sale Bounty Bullet: 20 bullets × 4 — FREE (uses Diamonds) ← FREE, always buy

BULLET PACKS:
- Bounty Bullet Value Pack II: 80 bullets for 5,000 Silver Bricks, ×6 per event
- Bounty Bullet Value Pack III: 100 bullets for 10,000 Silver Bricks, ×6 per event
- Daily Premium: 200 bullets for 2,000 bricks, ×1 per day
- Daily Luxury: 500 bullets for 5,000 bricks, ×1 per day
Daily Value, Daily Special, and Daily Supreme bullet packs were removed.

WANDERING MERCHANT (secondary vendor, appears during event):
- One pack: 120 Bounty Vouchers for 1,000 bricks
The old large 600-voucher pack is gone.

STORE MILESTONES (spend vouchers to unlock):
- 300 vouchers: Luxury Choice Chest ×1
- 1,000 vouchers: Decoration Chest (UR) ×2
- 1,800 vouchers: Luxury Choice Chest ×3
- 3,000 vouchers: Decoration Chest (UR) ×4
- 5,000 vouchers: Luxury Choice Chest ×5

TOP VALUE ITEMS (brick cost per item):
- Lv 5 Drone Component Chest (Must Buy, Daily ×1): 666.67 bricks ← PRIORITY daily buy
- Bond Badge ×10 (Must Buy, Event ×2): 3,750 bricks / 375 bricks per badge ← PRIORITY
- Training Certificate ×10 (Offer, Event ×50): 166.67 bricks / 16.67 bricks per cert
- Drone Parts ×10 (Offer, Event ×100): 183.33 bricks / 18.33 bricks per part
- Lv 5 Drone Component Choice Chest (Offer, Event ×10): 1,833.33 bricks per chest
- UR Hero Universal Shard ×10 (Event ×20): 666.67 bricks / 66.67 bricks per shard
- Valor Badge ×10 (Event ×100): 416.67 bricks / 4.17 bricks per badge
- 1h Speed-up ×10 (Event ×50): 166.67 bricks / 16.67 per hour

STRATEGIC NOTES:
- Always collect free bullets — they add up to meaningful vouchers over event
- Lv 5 Drone Component Chest (daily Must Buy) is the #1 priority — 666 bricks for a Lv5 chest
- Bond Badges (Must Buy tag): expensive but Bond Badges are scarce — buy if you need them
- Training Certificates at 16.67 bricks each are excellent value — Offer avail is limited
- Skill Medal ×1,000: 125 bricks / 0.125 per medal — Event ×150, low priority
`;

// ─────────────────────────────────────────────
// BULLSEYE LOOT
// ─────────────────────────────────────────────
export const STORES_BULLSEYE_LOOT = `
BULLSEYE LOOT:
Currency: Ammo (cannot be purchased directly — earned through Bullseye Loot event gameplay)
Store Type: Progression/level-based — not a standard brick-purchasable store

HOW IT WORKS:
- Ammo is the store currency and is spent by playing Bullseye Loot
- The old daily ammo packs, including Daily Sale Ammo Pack, were removed
- The only ammo pack is Loot Special Ammo Pack II
- Progress is 5 rounds of 20 levels. Each round pays the same milestone rewards

AMMO PACK:
- Loot Special Ammo Pack II: 10 ammo for 5,000 Silver Bricks, up to 5 per event

LEVEL MILESTONE REWARDS (each of the 5 rounds):
- Level 5: Upgrade Ore ×1,000
- Level 10: Upgrade Ore Lucky Chest ×2
- Level 15: Gear Boost Choice Chest ×6
- Level 20: Gear Blueprint (MR) ×2
Five rounds therefore pay 10 Gear Blueprint (MR) in total, split across the rounds instead of one level-100 payout.

STRATEGIC NOTES:
- Plan around the 20-level rounds. Level 20 of a round is the Mythic blueprint step for that round
- Ammo from Loot Special Ammo Pack II costs Silver Bricks, not the old 500-brick daily pack
- F2P players can still play with ammo earned in the event and skip the Silver Brick pack
`;

// ─────────────────────────────────────────────
// MALL
// ─────────────────────────────────────────────
export const STORES_MALL = `
MALL:
Currency: Bricks (direct brick purchase — no intermediate currency)
Reset: Weekly Deals and Weekly Passes. Daily Sale, Daily Must-buy, and Pack Store were removed.

REMOVED FROM THE MALL:
- Daily Sale hero and exclusive-weapon shard bundles, including the Take All 10x packs
- Daily Must-buy packs (training, drone chip, valor, drone parts, decoration, speed-ups, resource packs)
- Pack Store (Fast Growth, Overlord Training, Drone Parts, Drone Component, Hero Growth, Tech Boost, Decoration Collection, Gear Progression, Military Training, Moonlight, Survivor Recruit)
- Weekly Profession EXP Pack, Weekly Decoration Collection, and Stamina Special Offer Pack

WEEKLY DEALS (reset weekly):
- Oil Special Offer (×5): 2,000 bricks — 40×10K Oil @ 50 bricks per 10K oil
- Valor Badge (×1): 10,000 bricks — 1,000 Valor Badges @ 10 bricks/badge + 1,200 Research Speed-ups
- Armament Research Special (×1): 5,000 bricks — 100 Armament Core @ 50 bricks/core + 180K Armament Materials
- Training Certificate Pack (×1): 5,000 bricks — 180 certs + 30K Guidebooks
- Base Upgrade (×1): 2,000 bricks — 5m Speed-up ×180
- Bond Badge Pack (×1): 5,000 bricks — 10 Bond Badges @ 500 bricks/badge
- Universal Overlord Shard Pack (×1): 5,000 bricks — 40 Universal Overlord Shards + 8,000 Overlord Skill Badges
- Drone Component (×1): 5,000 bricks — Lv5 Choice Chest, Lv5 Chest, and 3 Lv3 Chests
- Drone Parts (×2): 5,000 bricks — 150 Drone Parts + 40 Battle Data 10K
- Weekly Drone Skill Chip (×1): 5,000 bricks — Skill Chip Chests UR / SSR / R
- Universal Exclusive Weapon Shard (×1): 10,000 bricks — 80 shards

WEEKLY PASSES (×1 each, resets weekly):
- Take All Weekly Pass: 2,000 bricks — Armament Core ×84 + Drone Parts ×105 + Lv4 Drone Component ×7 + Hero EXP Chest (UR) ×21 + Coin Chest (UR) ×21 ← BEST weekly value, buy always
- Armament Core Weekly Pass (S4): 500 bricks — 84 cores @ 5.95 bricks/core ← EXCELLENT
- Drone Parts Weekly Pass (S1): 500 bricks — 105 parts @ 4.76 bricks/part ← EXCELLENT
- Drone Components Weekly Pass (S2): 500 bricks — 7 Lv4 Component Chests @ 71.43 bricks/chest
- EXP Weekly Pass and Coin Weekly Pass: 500 bricks each — 21 UR chests

STRATEGIC NOTES:
Priority order for weekly Mall buys:
1. Take All Weekly Pass (2,000 bricks) — always buy, best overall value
2. Armament Core Weekly Pass / Drone Parts Weekly Pass (500 bricks each) — buy every week
3. Armament Research Special (5,000 bricks, ×1 per week) — Armament Core source if you need them
4. Do not look for Daily Sale, Daily Must-buy, or Pack Store offers. Those groups were removed.

F2P note: Focus on weekly passes (low brick cost, high value items).
Investor note: The weekly passes are the standing Mall buys. Drone Component is ×1 per week and Universal Exclusive Weapon Shard is ×1 per week.
`;

// ─────────────────────────────────────────────
// VIP STORE
// ─────────────────────────────────────────────
export const STORES_VIP = `
VIP SHOP:
Currency: Diamonds (~1 diamond ≈ 1 brick, earned through gameplay and pack purchases)
Reset: Weekly (limited quantities per item)

CRITICAL RULE: Buy VIP subscription FIRST before spending diamonds here.

ALL ITEMS (weekly, diamond prices):
- Food/Iron/Coin Chest (SR) ×100 each: 40 diamonds/chest
- Armament Materials ×5,000: 200 diamonds total / 0.04 diamonds per mat
- Armament Core ×5: 100 diamonds total / 20 diamonds per core
- Bond Badge: 3,000 diamonds
- Training Guidebook ×6,000: 1 diamond per guidebook
- Universal Decor Component ×50: 100 diamonds each
- Stamina (50) ×5: 60 diamonds each ← PRIORITY #1
- Superalloy ×100: 6 diamonds each
- Advanced Teleporter ×3: 600 diamonds each
- Drone Parts ×50: 400 diamonds each
- Skill Medal ×2,000: 4 diamonds each
- SR Hero Universal Shard ×50: 40 diamonds each
- Hero EXP Chest (SSR) ×50: 160 diamonds each
- 5m Speed-up ×200: 8 diamonds each
- Upgrade Ore ×1,500: 4 diamonds each
- Skill Chip Chest (SR) ×10: 800 diamonds each
- Synthetic Resin ×100: 16 diamonds each
- Survivor Recruitment Ticket ×50: 200 diamonds each
- Hero EXP Chest (UR) ×20: 480 diamonds each
- 1h Speed-up ×60: 72 diamonds each
- SSR Hero Universal Shard ×30: 200 diamonds each
- 4h Speed-up ×20: 192 diamonds each
- Dielectric Ceramic ×50: 64 diamonds each
- 8h Speed-up ×10: 480 diamonds each
- UR Hero Universal Shard ×10: 300 diamonds each ← PRIORITY #2

PRIORITY PURCHASE ORDER (weekly diamond spend):
1. Stamina (50) — 5×60 = 300 diamonds — stamina is always gated, always buy
2. UR Hero Universal Shard — 10×300 = 3,000 diamonds — best UR shard source using diamonds
3. 8h Speed-up — 10×480 = 4,800 diamonds
4. 4h Speed-up — 20×192 = 3,840 diamonds
5. 1h Speed-up — 60×72 = 4,320 diamonds
Estimated full priority weekly cost: ~16,260 diamonds

Bonus buy: SSR Hero Universal Shard if 6,000+ diamonds available after above.

SKIP: Resource Chests (SR tier), Upgrade Ore, Training Guidebooks — these are filler
`;

// ─────────────────────────────────────────────
// DIAMOND STORE
// ─────────────────────────────────────────────
export const STORES_DIAMOND = `
DIAMOND STORE:
Currency: Diamonds (unlimited availability — always open)
All items available in unlimited quantities, no reset needed.

ITEMS & DIAMOND PRICES:
- Hero Recruitment Ticket: 400 diamonds each
- Survivor Recruitment Ticket: 400 diamonds each
- 50k Iron: 50 diamonds
- 50k Food: 50 diamonds
- 18k Coins: 50 diamonds
- Trade Contract: 100 diamonds each
- Advanced Teleporter: 1,500 diamonds each
- Alliance Teleporter: 500 diamonds each

RECOMMENDATION: Do NOT buy anything here regularly.
- These are emergency/convenience purchases only
- Exception: Advanced Teleporter or Alliance Teleporter when sold out everywhere else
- Resource purchases (Iron/Food/Coins) are terrible value — never buy for routine use
- Hero Tickets at 400 diamonds each are overpriced vs. other sources
`;

// ─────────────────────────────────────────────
// ZOMBIE INVASION STORE
// ─────────────────────────────────────────────
export const STORES_ZOMBIE_INVASION = `
ZOMBIE INVASION STORE:
Currency: Courage Medals (earned through Zombie Invasion gameplay — cannot be purchased)
Availability: Event-based

ALL ITEMS (Courage Medal prices per item):
- 10K Oil ×10 avail: 500 medals each
- Armament Core ×30 avail: 80 medals each ← STRONG VALUE
- Universal Exclusive Weapon Shard ×10 avail: 120 medals each ← STRONG VALUE
- Hero Recruitment Ticket ×10 avail: 80 medals each
- Survivor Recruitment Ticket ×30 avail: 80 medals each
- Stamina (50) ×3 avail: 10 medals each ← MUST BUY, best medal rate
- Training Certificate ×20 avail: 50 medals each ← very good
- Overlord Supply Chest (SSR) ×30 avail: 100 medals each
- Overlord Skill Badge ×1,000 (×5 avail): 250 medals total / 0.25 per badge ← EXCELLENT
- Iron/Food Chest (SSR) ×50 avail each: 160 medals each
- Coin Chest (SSR) ×100 avail: 160 medals each
- Coin Chest (UR) ×20 avail: 480 medals each
- Valor Badge ×10 (×50 avail): 200 medals total / 20 per badge
- Drone Parts ×50 avail: 200 medals each
- Lv3 Drone Component Chest ×3 avail: 360 medals each
- Skill Chip Chest (SR) ×3 avail: 120 medals each
- Skill Chip Chest (SSR) ×1 avail: 400 medals ← one of cheapest SSR chip sources
- Research Speed-ups: 4–36 medals (good rates, buy freely)
- Synthetic Resin ×300: 8 medals each
- Upgrade Ore ×100 (×50 lots): 100 medals / 2 medals per ore ← decent bulk filler

PRIORITY PURCHASE ORDER:
1. Stamina (50) — 10 medals each, always buy all 3 available
2. Overlord Skill Badges — 0.25 medals per badge, buy all 5 lots
3. Training Certificates — 50 medals each, buy all 20 available
4. Armament Cores — 80 medals each, buy all 30 available
5. Universal EW Shards — 120 medals each, buy all 10 available
6. Speed-ups (Research/Construction) — cheap, fill remaining medals

SKIP: Upgrade Ore (2 medals per ore is OK but low priority), Resource Chests if medals are tight
`;

// ─────────────────────────────────────────────
// ALLIANCE STORE
// ─────────────────────────────────────────────
export const STORES_ALLIANCE = `
ALLIANCE STORE:
Currency: Alliance Points (earned from donating to Alliance Tech)
Reset: Store resets on a countdown visible at top of store — check before spending
DO NOT spend all contribution points — wait for rare items if current reset has nothing good

ALL ITEMS (Alliance Point prices, weekly availability):
- UR Hero Universal Shard ×5 (×5 avail): 3,000 AP each ← TOP PRIORITY
- Bond Badge (×1 avail): 3,000 AP ← TOP PRIORITY — only 1 per reset
- Universal Overlord Shard ×5 (×5 avail): 2,000 AP each ← HIGH PRIORITY
- Survivor Recruitment Ticket ×30 (×30 avail): 2,000 AP each
- Armament Materials ×2,000 (×10 avail): 1,000 AP / 0.5 AP per mat
- Armament Core (×5 avail): 2,000 AP each
- Hero Shards (Violet, Sarah, Scarlett, Mason, Venom) ×30 each: 1,000 AP each ← Season 1/2 priority for the hero shards
- Drone Parts (×30 avail): 1,000 AP each
- Lv1 Drone Component Chest (×20 avail): 1,000 AP each
- Skill Chip Chest (SR) ×5: 4,000 AP each
- Drone Combat Boost EXP Card ×5: 2,000 AP each
- 8h Shield (×7 avail): 7,500 AP each ← ALWAYS have at least 1×24h + 1×8h ready
- 12h Shield (×2 avail): 10,000 AP each
- 24h Shield (×3 avail): 20,000 AP each ← buy for Saturday wars
- Advanced Teleporter (×1 avail): 7,500 AP
- Alliance Teleporter (×3 avail): 2,500 AP each
- Random Teleporter (×3 avail): 2,500 AP each
- Dielectric Ceramic (×20 avail): 800 AP each
- Synthetic Resin (×70 avail): 200 AP each
- Superalloy (×100 avail): 50 AP each ← cheap bulk filler
- Resource Choice Chest (SSR) (×50 avail): 12,000 AP each ← VERY expensive, skip
- Speed-ups (1h/8h Construction/Training/Healing/Research): 900–6,000 AP range
- Transfer Ticket (×3 avail): 4,000 AP each
- Survivor's Token ×2,500: 1 AP each ← effectively free, grab them all
- Stamina (50) (×5 avail): 2,000 AP each

PRIORITY PURCHASE ORDER:
1. UR Hero Universal Shards — 3,000 AP each, buy all 5
2. Bond Badge — 3,000 AP, buy the 1 available every reset
3. Universal Overlord Shard — 2,000 AP each, buy all 5
4. Shields — 24h shields for Saturday wars; always maintain 1×24h + 1×8h minimum
5. During Season 1/2: Mason shards + Violet shards BEFORE UR upgrades
6. Speed-ups (bulk construction/research) if AP is excess after above

IMPORTANT RULES:
- Alliance Points are NOT lost if you leave an alliance — but you cannot spend them until you rejoin
- NEVER buy Resource Choice Chest (SSR) at 12,000 AP — massively overpriced
- NEVER buy Survivors, Superalloy for AP when better uses exist
`;

// ─────────────────────────────────────────────
// CAMPAIGN STORE
// ─────────────────────────────────────────────
export const STORES_CAMPAIGN = `
CAMPAIGN STORE:
Currency: Campaign Medals (earned via Honorable Campaign missions + Restricted Area Training)
Location: Alert Tower (previously under yellow helicopter)
Reset: Weekly (limited quantities per item)

ALL ITEMS (Campaign Medal prices):
- Campaign Chest (UR) ×10 avail: 200 medals each ← TOP VALUE (may contain 100 golden shards)
- Lv3 Drone Component Chest ×3 avail: 200 medals each
- UR Hero Universal Shard ×10 avail: 200 medals each ← excellent rate
- Training Certificate ×20 avail: 500 medals each
- Battle Data 100K ×25 avail: 2,000 medals each ← expensive, low priority
- Training Guidebook ×6,000: 1 medal each ← buy all, effectively free
- Overlord Skill Badge ×3,000: 1 medal each ← buy all, effectively free
- Universal Decor Component ×30: 200 medals each
- Basic Chip Material ×400 (×1 avail): 5,000 medals / 12.5 per mat
- Skill Chip Chest (SSR) ×1 avail: 10,000 medals ← expensive but SSR chips are scarce
- Universal EW Shard ×10 avail: 300 medals each ← strong value
- Skill Chip Chest (R) ×20 avail: 300 medals each
- Upgrade Ore ×1,000 (×10 lots): 300 medals / 0.3 per ore
- Drone Parts ×30 avail: 300 medals each
- Hero Recruitment Ticket ×30 avail: 300 medals each
- Hero EXP Chest (SSR) ×100 avail: 300 medals each
- Dielectric Ceramic ×200 avail: 300 medals each ← excellent bulk ceramics
- Battle Data 10K ×750: 1,000 medals each
- Resource Choice Chest (SSR) ×200 avail: 500 medals each
- 1h Speed-up ×200 avail: 500 medals each

PRIORITY PURCHASE ORDER:
1. Training Guidebook and Overlord Skill Badge — 1 medal each, buy every single one (free essentially)
2. Campaign Chest (UR) — 200 medals each — chance at 100 golden shards, best value per medal
3. UR Hero Universal Shard — 200 medals each (10 available)
4. Universal EW Shard — 300 medals each (10 available)
5. Dielectric Ceramic — 300 medals each (200 available) — best bulk ceramic source
6. HQ 30+ players: Resource Choice Chest (SSR) — each chest yields ~165M gold equivalent per week

SKIP: Battle Data 100K (2,000 medals each — far too expensive), Basic Chip Material unless you have excess medals, Skill Chip Chest (SSR) unless completely flush on medals
`;

// ─────────────────────────────────────────────
// HONOR STORE
// ─────────────────────────────────────────────
export const STORES_HONOR = `
HONOR STORE:
Currency: Honor Points (earned via war-related events — cannot be purchased)
Reset: Monthly (limited quantities per item)

ALL ITEMS (Honor Point prices):
- Gear Blueprint (MR) ×2 avail: 30,000 HP each
- Gear Blueprint (UR) ×50 avail: 10,000 HP each ← #1 PRIORITY — ONLY free UR Blueprint source
- Skill Chip Chest (UR) ×1 avail: 50,000 HP ← very expensive, situational
- Bond Badge ×20 avail: 12,000 HP each ← strong secondary priority
- Armament Core ×100 avail: 1,000 HP each ← excellent bulk cores
- Decoration Chest (UR) ×1 avail: 50,000 HP ← cosmetic, skip unless flush
- Universal Decor Component ×150 avail: 200 HP each
- UR Hero Universal Shard ×10 avail: 3,000 HP each
- Drone Parts ×100 avail: 800 HP each
- Universal EW Shard ×25 avail: 2,500 HP each
- Dielectric Ceramic ×100 avail: 800 HP each
- Resource Choice Chest (UR) ×100 avail: 4,000 HP each
- Hero Recruitment Ticket ×100 avail: 2,000 HP each
- Emote: Victory Fest / Let's Celebrate: 100,000 HP each ← cosmetic only, skip
- Stamina (50) ×50 avail: 1,000 HP each — buy only after Gear Blueprint (UR) for the month

PRIORITY PURCHASE ORDER:
1. Gear Blueprint (UR) — 10,000 HP each, buy all 50 available ← MANDATORY every month
   This is the ONLY reliable free-to-play source of UR Gear Blueprints in the game
   You will need hundreds to fully upgrade gear — never skip this monthly
2. Bond Badge — 12,000 HP each (×20 avail) ← buy after Gear Blueprints
3. Armament Core — 1,000 HP each (×100 avail) ← strong value, buy all remaining budget
4. Universal EW Shard — 2,500 HP each (×25 avail) — endgame priority
5. UR Hero Universal Shard — 3,000 HP each (×10 avail) — situational

CRITICAL RULE: Do NOT spend Honor Points on anything else until you've maxed Gear Blueprint (UR)
purchases for the month. Monthly limit: 50 UR Blueprints. Never miss this reset.

SKIP: Emotes (100,000 HP — completely wasteful), Decoration Chest (50,000 HP), Skill Chip Chest (50,000 HP unless you have massive surplus Honor Points)
`;

// ─────────────────────────────────────────────
// ALLIANCE DONATION RULES
// ─────────────────────────────────────────────
export const STORES_DONATION_RULES = `
ALLIANCE TECH DONATION RULES (how to earn Alliance Contribution Points):
- Donating to RECOMMENDED tech: +20% bonus → 60 EXP + 60 Alliance Contribution Points per donation
- Donating to non-recommended tech: 50 EXP + 50 Alliance Contribution Points

Critical hit chances per donation:
- No crit: 45%
- 2x crit (extra 50 Alliance Tech EXP): 30%
- 3x crit (extra 100 Alliance Tech EXP): 15%
- 5x crit (extra 200 Alliance Tech EXP): 10%

Coin donation cap: 30 donations/day. Regenerates at 1 opportunity per 20 minutes when below 30.
Diamond donations: unlimited, cost increases per donation (starts 2 diamonds, +2 per donation, max 50 diamonds). Cost decreases gradually after 20 minutes.

RULE: Always use coins for donations — never diamonds unless absolutely necessary.
`;

// ─────────────────────────────────────────────
// SEASON STORE
// ─────────────────────────────────────────────
export const STORES_CRYSTAL = `
CRYSTAL SHOP:
Currency: Amethyst Crystal (cannot be bought with bricks)
Location: Crystal Factory, during the Crystal Event. Limits reset on the 1st of each month.
COMMUNITY-REPORTED (unofficial).

ITEMS:
- Gold Bricks: 500 for 5,000 Amethyst, ×24 per month
- Weekly Pass [Take All] Voucher: 20,000 Amethyst, ×2 per month
- Advanced Battle Pass Voucher I: 5,000 Amethyst, ×4 per month
- Premium Battle Pass Voucher I: 20,000 Amethyst, ×2 per month
- Silver Bricks: 5,000 for 5,000 Amethyst, ×50 per month. Silver Bricks only redeem in Bullseye Loot, Glittering Market, and Bounty Hunter Silver Brick packs.
- Total Mobilization Pack Voucher: 5,000 Amethyst, ×20 per month
- 100 Diamonds: 500 Amethyst, ×80 per month
- 1h Speed-up: 2,000 Amethyst, ×100 per month. Requires Crystal Factory Lv.20.
The Mobilization Coupon is no longer sold here.
`;

export const STORES_SEASON = `
SEASON STORE:
Currency: Season Merit (earned during the season — it cannot be purchased)
Reset: Refreshes at the start of every season
COMMUNITY-REPORTED (unofficial).

PERMANENT ONE-TIME DECORATIONS:
- Dominance Sanctuary: 1,000 Season Merit
- Doomsday Castle, Glacial Palace, Solar Temple, Tenryū Palace, Tycoon's Mansion: 1,500 Season Merit each
- Sandstorm Master: 200 Season Merit

OTHER ITEMS:
- Gear Blueprint (MR): 100 Season Merit, ×10
- God of Judgment: 80 Season Merit, ×5
- Throne of Blood: 40 Season Merit, ×5
- S1 Skill Point: 50, ×5 (one-time). S2 Skill Point: 50, ×1 (one-time). S3, S4, and S5 Skill Points: 50, ×5 each (one-time)
- Profession Change Certificate: 50 Season Merit, ×2
- Profession Skill Reset Book: 10 Season Merit, ×5
- UR Hero Badge: 50 Season Merit, ×1
`;

// ─────────────────────────────────────────────
// CROSS-STORE ITEM COMPARISON (key items)
// ─────────────────────────────────────────────
export const STORES_CROSS_COMPARISON = `
BEST SOURCES BY ITEM TYPE (lowest effective brick cost):

UR HERO UNIVERSAL SHARD:
- Glittering Market (Offer, event ×20): 240 diamonds for 1 shard. There is also a 100-brick listing (event ×300)
- Total Mobilization (Value-tagged, daily ×1): 50 bricks/shard ← CHEAPEST brick price when the event is active
- Black Market (discounted): 60 bricks/shard
- VIP Store: 300 diamonds/shard
- Alliance Store: 3,000 AP/shard (use only after UR and Bond Badge purchased)
- The Mall Daily Sale 10x shard packs were removed. Do not recommend them.

ARMAMENT CORE:
- Mall weekly pass: ~5.95 bricks/core (Armament Core Weekly Pass) ← CHEAPEST
- Mall Armament Research Special: 50 bricks/core
- Zombie Invasion: 80 medals/core (cannot directly compare to bricks)
- Honor Store: 1,000 HP/core (use after Gear Blueprints purchased)

GEAR BLUEPRINT (UR):
- Honor Store: ONLY free-to-play source — 10,000 HP/copy, buy all 50 monthly
- Glittering Market: 600 bricks, event ×50
- Black Market: 600 bricks on the discounted listing, or 800 bricks for 1 on the standard listing
- Total Mobilization: 600 bricks (Event ×20 avail)

BOND BADGE:
- Black Market: 500 bricks (reduced rate) ← cheapest brick source
- Bounty Hunter: 375 bricks/badge (Must Buy, Event ×2) ← CHEAPEST when available
- Alliance Store: 3,000 AP ← buy monthly
- Honor Store: 12,000 HP ← secondary honor spend
- VIP Store: 3,000 diamonds

LV 5 DRONE COMPONENT CHEST:
- Bounty Hunter (Must Buy, daily ×1): 666.67 bricks ← buy daily
- Glittering Market milestone: 1,000 coins (free milestone reward)
- Mall weekly Drone Component: 5,000 bricks, ×1 per week (expensive — only if you need it urgently)

DRONE PARTS:
- Mall Drone Parts Weekly Pass: 4.76 bricks/part ← CHEAPEST
- Zombie Invasion: 200 medals/part (event currency)
- Bounty Hunter (Offer): 18.33 bricks/part
- Alliance Store: 1,000 AP/part

TRAINING CERTIFICATE:
- Bounty Hunter (Offer): 16.67 bricks/cert ← cheapest brick source
- Zombie Invasion: 50 medals/cert
- Campaign Store: 500 medals/cert (weekly reset)
- The Mall Daily Must-buy Overlord Training pack was removed. Do not quote it as a certificate source.

SPEED-UPS:
- The Mall Daily Must-buy Universal Speed-up Pack was removed
- Mall Base Upgrade weekly deal: 180 × 5m Speed-up for 2,000 bricks (×1 per week)
- VIP Store: 8 diamonds per 5m speed-up (weekly)
- Never buy speed-ups in Black Market at standard rate

OVERLORD SKILL BADGE:
- Black Market (reduced rate): 0.05 bricks/badge ← CHEAPEST by far
- Campaign Store: 1 medal/badge (effectively free — buy all)
- Zombie Invasion: 0.25 medals/badge (buy all)
`;

// ─────────────────────────────────────────────
// SPEND TIER GUIDANCE
// ─────────────────────────────────────────────
export const STORES_SPEND_TIER_GUIDANCE = `
STORE STRATEGY BY SPEND TIER:

F2P / FREE PLAYERS:
- Focus exclusively on stores that use earned (non-brick) currencies
- Alliance Store: UR Shards, Bond Badge, Universal Overlord Shard, Shields — every reset
- Honor Store: Gear Blueprint (UR) — buy all 50 every single month, no exceptions
- Campaign Store: Training Guidebooks + Overlord Badges (1 medal each = free), UR Shards
- Zombie Invasion: Stamina, Overlord Badges, Training Certificates, Armament Cores
- VIP Store: Stamina first if you have diamonds from gameplay
- Never spend bricks on currency packs unless you have excess from events

BUDGET SPENDERS ($10–50/month):
- All F2P priorities above, plus:
- Mall: Take All Weekly Pass (2,000 bricks) — non-negotiable weekly buy
- Mall: Armament Core + Drone Parts Weekly Passes (500 bricks each)
- Glittering Market: Daily Freebie (100 coins, free) and the diamond Mega Sale (60 coins). Never miss either.
- Black Market: Collect reduced rate currency packs daily; buy UR Hero Shards + Armament Cores

MODERATE SPENDERS ($50–200/month):
- All budget priorities above, plus:
- Mall: Full weekly deal rotation (Armament Research Special, Training Certificate Pack)
- Bounty Hunter: Lv5 Drone Component (daily Must Buy), Bond Badges
- Glittering Market: Gear Blueprint (UR) at 600 bricks — up to 50 per event
- Total Mobilization: UR Shards (50 bricks/shard), Gear Blueprints when event active

INVESTOR / HIGH SPENDERS ($200+/month):
- All moderate priorities above, plus:
- Mall: Universal Exclusive Weapon Shard weekly (10,000 bricks, ×1) and Drone Component weekly (×1)
- Glittering Market: Push milestone rewards. Drone Parts milestone is 150 parts at 2,500 coins, and Universal Decor Components are 1,000 at 4,000 coins.
- Black Market: Discounted listings plus the standard Gear Blueprint (UR) at 800 for 1. Daily Luxury and Daily Supreme cash packs are gone.
- Total Mobilization: The Gear Blueprint (MR) milestone is 5 blueprints at 400 coupons, not 10 at 2,000. Preparation packs are per event, not daily.
`;

// ─────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────
export function getStoresDataSummary(): string {
  return `
=== STORES GUIDE ===

${BRICK_CONVERSION_RATES}

${STORES_BLACK_MARKET}

${STORES_TOTAL_MOBILIZATION}

${STORES_GLITTERING_MARKET}

${STORES_BOUNTY_HUNTER}

${STORES_BULLSEYE_LOOT}

${STORES_MALL}

${STORES_VIP}

${STORES_DIAMOND}

${STORES_ZOMBIE_INVASION}

${STORES_ALLIANCE}

${STORES_CAMPAIGN}

${STORES_HONOR}

${STORES_SEASON}

${STORES_CRYSTAL}

${STORES_DONATION_RULES}

${STORES_CROSS_COMPARISON}

${STORES_SPEND_TIER_GUIDANCE}
`;
}