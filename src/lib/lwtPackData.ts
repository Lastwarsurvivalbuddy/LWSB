// @ts-nocheck
// Community-reported game data (unofficial).
// Saved snapshot. Do not treat this header as a live sync.
// Source: /api/data/stores/packs + /api/data/stores/passes + /api/data/stores/currencies
// Refresh from in-game observation when values change.
//
// Aligned to community-reported store pages on 2026-12-17.
// COMMUNITY-REPORTED (unofficial).
//   community-reported store guide: tiered packs
//   community-reported store guide: other packs
//   community-reported store guide: passes
//   community-reported store guide: bullseye loot
// Day-of-week packs are a single free tier. Drone Combat Boost EXP Pack is 2 tiers
// (500 / 1,000). Overlord one-time packs stay at 5 tiers. Mega Express Contract unchanged.
// Battle passes on the public passes page are unchanged and kept as-is.
// Bullseye ammo pack is Loot Special Ammo Pack II (Silver Bricks).

// lwtPackData.ts
// Tiered daily packs, one-time packs, battle passes, brick-to-fiat currency table.

// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface PackItem { name: string; amount: number; }
export interface PackTier { priceInBricks: number; items: PackItem[]; }
export interface TieredPack {
  id: string; name: string; availability: string; availabilityType: string;
  tiers: PackTier[];
}
export interface FlatPack {
  id: string; name: string; availability: number | string;
  priceInBricks: number; priceCurrency?: string; items: PackItem[];
  _note?: string;
}
export interface PassTier { name: string; priceInBricks: number; items: PackItem[]; }
export interface BattlePass { id: string; name: string; rotation: string; tiers: PassTier[]; }
export interface BrickCurrency { currency: string; bricksPerUnit: number; unitsPerBrick: number; }

// ─── TIERED DAILY / ONE-TIME PACKS ───────────────────────────────────────────

export const TIERED_PACKS: TieredPack[] = [
  {
    "id": "monday-drone-great-value",
    "name": "Drone Great Value Pack",
    "availability": "Monday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "Drone Parts",
            "amount": 20
          },
          {
            "name": "Battle Data 10K",
            "amount": 4
          },
          {
            "name": "Skill Chip Chest (SR)",
            "amount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "tuesday-armament-research",
    "name": "Armament Research Special",
    "availability": "Tuesday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "Armament Core",
            "amount": 15
          },
          {
            "name": "Armament Materials",
            "amount": 25000
          },
          {
            "name": "Resource Choice Chest (UR)",
            "amount": 5
          }
        ]
      }
    ]
  },
  {
    "id": "wednesday-research-speed-up",
    "name": "Research Speed-Up Pack",
    "availability": "Wednesday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "1h Research Speed-up",
            "amount": 25
          },
          {
            "name": "Coin Chest (UR)",
            "amount": 5
          }
        ]
      }
    ]
  },
  {
    "id": "thursday-hero-shard-choice",
    "name": "Hero Shard/Exclusive Weapon Shard Choice Pack",
    "availability": "Thursday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "UR Hero Shard Choice Box",
            "amount": 10
          },
          {
            "name": "Skill Medal",
            "amount": 500
          }
        ]
      }
    ]
  },
  {
    "id": "friday-overlord-training-value",
    "name": "Overlord Training Value Pack",
    "availability": "Friday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 30
          },
          {
            "name": "Training Guidebook",
            "amount": 3000
          }
        ]
      }
    ]
  },
  {
    "id": "saturday-military-training",
    "name": "Military Training Pack",
    "availability": "Saturday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "5m Speed-up",
            "amount": 200
          },
          {
            "name": "Iron Chest (UR)",
            "amount": 1
          },
          {
            "name": "Food Chest (UR)",
            "amount": 1
          },
          {
            "name": "Coin Chest (UR)",
            "amount": 1
          }
        ]
      }
    ]
  },
  {
    "id": "sunday-gear-master",
    "name": "Gear Master Pack",
    "availability": "Sunday",
    "availabilityType": "daily",
    "tiers": [
      {
        "priceInBricks": 0,
        "items": [
          {
            "name": "Upgrade Ore Lucky Chest",
            "amount": 1
          },
          {
            "name": "Upgrade Ore",
            "amount": 1500
          }
        ]
      }
    ]
  },
  {
    "id": "drone-combat-boost-exp",
    "name": "Drone Combat Boost EXP Pack",
    "availability": "Every Day",
    "availabilityType": "every-day",
    "tiers": [
      {
        "priceInBricks": 500,
        "items": [
          {
            "name": "Drone Combat Boost EXP Card",
            "amount": 4
          }
        ]
      },
{
        "priceInBricks": 1000,
        "items": [
          {
            "name": "Drone Combat Boost EXP Card",
            "amount": 8
          }
        ]
      }
    ]
  },
  {
    "id": "overlord-training-special-offer",
    "name": "Overlord Training Special Offer Pack",
    "availability": "One-time",
    "availabilityType": "one-time",
    "tiers": [
      {
        "priceInBricks": 500,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 30
          },
          {
            "name": "Training Guidebook",
            "amount": 4000
          }
        ]
      },
      {
        "priceInBricks": 1000,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 50
          },
          {
            "name": "Training Guidebook",
            "amount": 8000
          }
        ]
      },
      {
        "priceInBricks": 2000,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 100
          },
          {
            "name": "Training Guidebook",
            "amount": 16000
          }
        ]
      },
      {
        "priceInBricks": 5000,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 200
          },
          {
            "name": "Training Guidebook",
            "amount": 32000
          }
        ]
      },
      {
        "priceInBricks": 10000,
        "items": [
          {
            "name": "Training Certificate",
            "amount": 400
          },
          {
            "name": "Training Guidebook",
            "amount": 64000
          }
        ]
      }
    ]
  },
  {
    "id": "overlord-promotion-special-offer",
    "name": "Overlord Promotion Special Offer Pack",
    "availability": "One-time",
    "availabilityType": "one-time",
    "tiers": [
      {
        "priceInBricks": 500,
        "items": [
          {
            "name": "Gorilla Overlord Shard",
            "amount": 10
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 500
          }
        ]
      },
      {
        "priceInBricks": 1000,
        "items": [
          {
            "name": "Gorilla Overlord Shard",
            "amount": 20
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 1000
          }
        ]
      },
      {
        "priceInBricks": 2000,
        "items": [
          {
            "name": "Gorilla Overlord Shard",
            "amount": 40
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 2000
          }
        ]
      },
      {
        "priceInBricks": 5000,
        "items": [
          {
            "name": "Gorilla Overlord Shard",
            "amount": 80
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 5000
          }
        ]
      },
      {
        "priceInBricks": 10000,
        "items": [
          {
            "name": "Gorilla Overlord Shard",
            "amount": 160
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 10000
          }
        ]
      }
    ]
  }
];

// ─── FLAT / MISCELLANEOUS PACKS ──────────────────────────────────────────────

export const FLAT_PACKS: FlatPack[] = [
  {
    "id": "mega-express-contract-train",
    "name": "Mega Express Contract (Train)",
    "availability": 2,
    "priceInBricks": 10000,
    "items": [
      {
        "name": "Valor Badge",
        "amount": 1000
      },
      {
        "name": "5m Speed-up",
        "amount": 600
      },
      {
        "name": "Food Chest (UR)",
        "amount": 10
      },
      {
        "name": "Iron Chest (UR)",
        "amount": 10
      },
      {
        "name": "Coin Chest (UR)",
        "amount": 40
      }
    ]
  },
  {
    "id": "loot-special-ammo-pack-ii",
    "name": "Loot Special Ammo Pack II",
    "availability": "5 per event",
    "priceInBricks": 5000,
    "priceCurrency": "Silver Bricks",
    "items": [
      {
        "name": "Ammo",
        "amount": 10
      }
    ],
    "_note": "Bullseye Loot ammo pack. 10 ammo for 5,000 Silver Bricks, up to 5 per event. COMMUNITY-REPORTED (unofficial)."
  }
];

// ─── BATTLE PASSES ────────────────────────────────────────────────────────────

export const BATTLE_PASSES: BattlePass[] = [
  {
    "id": "hero-growth-battle-pass",
    "name": "Hero Growth Battle Pass",
    "rotation": "event",
    "tiers": [
      {
        "name": "Advanced Battle Pass",
        "priceInBricks": 500,
        "items": [
          {
            "name": "Hero Shard and Exclusive Weapon Choice Chest",
            "amount": 20
          },
          {
            "name": "Hero Recruitment Ticket",
            "amount": 15
          },
          {
            "name": "Skill Medal",
            "amount": 3000
          }
        ]
      },
      {
        "name": "Premium Battle Pass",
        "priceInBricks": 2000,
        "items": [
          {
            "name": "Hero Shard and Exclusive Weapon Choice Chest",
            "amount": 55
          },
          {
            "name": "Skill Medal Lucky Chest",
            "amount": 1
          },
          {
            "name": "Hero Recruitment Ticket",
            "amount": 30
          },
          {
            "name": "Skill Medal",
            "amount": 7000
          }
        ]
      }
    ]
  },
  {
    "id": "drone-training-pass",
    "name": "Drone Training Pass",
    "rotation": "event",
    "tiers": [
      {
        "name": "Advanced Battle Pass",
        "priceInBricks": 500,
        "items": [
          {
            "name": "Skill Chip Chest (SSR)",
            "amount": 3
          },
          {
            "name": "Premium Chip Material",
            "amount": 300
          },
          {
            "name": "Basic Chip Material",
            "amount": 1100
          },
          {
            "name": "Skill Chip Chest (SR)",
            "amount": 8
          },
          {
            "name": "Drone Combat Boost EXP Card",
            "amount": 12
          }
        ]
      },
      {
        "name": "Premium Battle Pass",
        "priceInBricks": 2000,
        "items": [
          {
            "name": "Skill Chip Chest (SSR)",
            "amount": 6
          },
          {
            "name": "Premium Chip Material",
            "amount": 800
          },
          {
            "name": "Basic Chip Material",
            "amount": 1600
          },
          {
            "name": "Skill Chip Choice Chest (UR)",
            "amount": 1
          },
          {
            "name": "Drone Combat Boost EXP Card",
            "amount": 19
          }
        ]
      }
    ]
  },
  {
    "id": "overlord-training-battle-pass",
    "name": "Overlord Training Battle Pass",
    "rotation": "event",
    "tiers": [
      {
        "name": "Advanced Battle Pass",
        "priceInBricks": 500,
        "items": [
          {
            "name": "Bond Badge",
            "amount": 3
          },
          {
            "name": "Training Certificate",
            "amount": 50
          },
          {
            "name": "Training Guidebook",
            "amount": 15000
          },
          {
            "name": "Training Guidebook Chest",
            "amount": 60
          }
        ]
      },
      {
        "name": "Premium Battle Pass",
        "priceInBricks": 2000,
        "items": [
          {
            "name": "Bond Badge",
            "amount": 9
          },
          {
            "name": "Training Certificate",
            "amount": 120
          },
          {
            "name": "Training Guidebook Chest",
            "amount": 600
          }
        ]
      }
    ]
  },
  {
    "id": "overlord-growth-handbook",
    "name": "Overlord Growth Handbook",
    "rotation": "event",
    "_note": "Appears approximately every 2 months and runs for 30 days. Single-tier pass.",
    "tiers": [
      {
        "name": "Pass",
        "priceInBricks": 2500,
        "items": [
          {
            "name": "Overlord Skill Badge 10K",
            "amount": 1
          },
          {
            "name": "Gorilla Overlord Shard",
            "amount": 130
          },
          {
            "name": "Overlord Skill Badge",
            "amount": 11000
          }
        ]
      }
    ]
  },
  {
    "id": "hero-exclusive-weapon-battle-pass",
    "name": "Hero Exclusive Weapon Battle Pass",
    "rotation": "event",
    "_note": "Available in-season only.",
    "tiers": [
      {
        "name": "Pass",
        "priceInBricks": 2000,
        "items": [
          {
            "name": "UR Hero Universal Shard",
            "amount": 30
          },
          {
            "name": "Skill Medal Lucky Chest",
            "amount": 4
          },
          {
            "name": "Resource Choice Chest (UR)",
            "amount": 4
          },
          {
            "name": "Hero Exclusive Weapon Shard",
            "amount": 70
          },
          {
            "name": "Resource Choice Chest (SSR)",
            "amount": 16
          },
          {
            "name": "Skill Medal",
            "amount": 7000
          }
        ]
      }
    ]
  },
  {
    "id": "warriors-battle-pass",
    "name": "Warrior's Battle Pass",
    "rotation": "event",
    "_note": "Available pre-season only.",
    "tiers": [
      {
        "name": "Pass",
        "priceInBricks": 2000,
        "items": [
          {
            "name": "UR Hero Universal Shard",
            "amount": 130
          },
          {
            "name": "Hero Recruitment Ticket",
            "amount": 70
          },
          {
            "name": "Synthetic Resin",
            "amount": 400
          },
          {
            "name": "1h Speed-up",
            "amount": 34
          },
          {
            "name": "Resource Choice Chest (SR)",
            "amount": 435
          },
          {
            "name": "Hero EXP",
            "amount": 1400000
          }
        ]
      }
    ]
  }
];

// ─── BRICK-TO-FIAT CURRENCY TABLE ────────────────────────────────────────────

export const BRICK_CURRENCIES: BrickCurrency[] = [];

// ─── SUMMARY FOR BUDDY SYSTEM PROMPT ─────────────────────────────────────────

function formatBrickPrice(price, currency) {
  if (price === 0) return 'Free';
  return `${price} ${currency || 'bricks'}`;
}

export function getPackDataSummary(): string {
  const tiered = TIERED_PACKS.map(p => {
    const tierLines = p.tiers.map((t, i) =>
      `  Tier ${i + 1} (${formatBrickPrice(t.priceInBricks)}): ${t.items.map(it => `${it.amount}x ${it.name}`).join(', ')}`
    ).join('\n');
    return `[${p.name}] (${p.availability})\n${tierLines}`;
  }).join('\n\n');

  const flat = FLAT_PACKS.map(p =>
    `[${p.name}] (avail: ${p.availability}) ${formatBrickPrice(p.priceInBricks, p.priceCurrency)}: ${p.items.map(it => `${it.amount}x ${it.name}`).join(', ')}`
  ).join('\n');

  const passList = BATTLE_PASSES.map(p => {
    const tierLines = p.tiers.map(t =>
      `  ${t.name} (${t.priceInBricks} bricks): ${t.items.map(it => `${it.amount}x ${it.name}`).join(', ')}`
    ).join('\n');
    return `[${p.name}] (${p.rotation})\n${tierLines}`;
  }).join('\n\n');

  return `=== PACK DATA ===

--- TIERED DAILY / ONE-TIME PACKS ---
${tiered}

--- FLAT PACKS ---
${flat}

--- BATTLE PASSES ---
${passList}`;
}