// @ts-nocheck
// Community-reported game data (unofficial).
// Saved snapshot. Do not treat this header as a live sync.
// Source: /api/data/buildings/core + /api/data/buildings/season-1 through season-5
// Refresh from in-game observation when values change.

// lwtBuildingCostData.ts
// Raw building upgrade costs. Strategic priority lives in lwtBuildingData.ts.

export interface BuildingLevel {
  level: number; rss: Record<string, number>; time: string; power: number;
  [key: string]: unknown;
}
export interface BuildingCostEntry { name: string; levels: BuildingLevel[]; }

// ─── CORE BUILDINGS (32 total) ───────────────────────────────────────────

export const CORE_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "alliance-center",
    "name": "Alliance Center",
    "description": "Allows you to join or create alliances. Higher levels increase the number of alliance helps you can receive.",
    "gameDescription": "Offer and receive alliance help",
    "unlockLevels": [
      4
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 90,
          "iron": 30,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 700,
        "help_received": 5
      },
      {
        "level": 2,
        "rss": {
          "food": 230,
          "iron": 75,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1400,
        "help_received": 5
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "help_received": 6
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "help_received": 6
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3500,
        "help_received": 7
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4200,
        "help_received": 7
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 4900,
        "help_received": 8
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 65000,
          "gold": 0
        },
        "time": "01:33:36",
        "power": 5600,
        "help_received": 8
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 100000,
          "gold": 100000
        },
        "time": "02:11:03",
        "power": 6400,
        "help_received": 9
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 120000,
          "gold": 120000
        },
        "time": "02:50:22",
        "power": 7300,
        "help_received": 9
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 310000,
          "gold": 300000
        },
        "time": "03:41:28",
        "power": 8700,
        "help_received": 10
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 530000,
          "gold": 510000
        },
        "time": "04:47:54",
        "power": 10500,
        "help_received": 10
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 580000,
          "gold": 560000
        },
        "time": "06:14:16",
        "power": 12300,
        "help_received": 11
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 810000,
          "gold": 780000
        },
        "time": "08:06:33",
        "power": 14500,
        "help_received": 11
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 1100000,
          "gold": 1100000
        },
        "time": "11:21:10",
        "power": 17100,
        "help_received": 12
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 2000000,
          "gold": 1900000
        },
        "time": "15:53:38",
        "power": 20500,
        "help_received": 12
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 2600000,
          "gold": 2500000
        },
        "time": "22:15:05",
        "power": 24400,
        "help_received": 13
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 4600000,
          "gold": 4400000
        },
        "time": "1d 07:09:07",
        "power": 29500,
        "help_received": 13
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 5500000,
          "gold": 5300000
        },
        "time": "1d 19:36:45",
        "power": 35100,
        "help_received": 14
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 10000000,
          "gold": 9600000
        },
        "time": "2d 13:03:27",
        "power": 42600,
        "help_received": 14
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 14000000,
          "gold": 13000000
        },
        "time": "3d 07:22:29",
        "power": 51500,
        "help_received": 15
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 18000000,
          "gold": 17000000
        },
        "time": "4d 07:11:13",
        "power": 61600,
        "help_received": 15
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 23000000,
          "gold": 22000000
        },
        "time": "5d 14:21:55",
        "power": 72900,
        "help_received": 16
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 28000000,
          "gold": 27000000
        },
        "time": "7d 16:01:21",
        "power": 85500,
        "help_received": 16
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 48000000,
          "gold": 46000000
        },
        "time": "10d 19:55:13",
        "power": 101800,
        "help_received": 17
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 67000000,
          "gold": 65000000
        },
        "time": "15d 08:31:58",
        "power": 121200,
        "help_received": 17
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 88000000,
          "gold": 84000000
        },
        "time": "21d 12:32:45",
        "power": 143300,
        "help_received": 18
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 120000000,
          "gold": 120000000
        },
        "time": "30d 01:33:50",
        "power": 169600,
        "help_received": 18
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 170000000,
          "gold": 170000000
        },
        "time": "39d 01:53:19",
        "power": 200800,
        "help_received": 19
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 240000000,
          "gold": 230000000
        },
        "time": "50d 19:15:19",
        "power": 237500,
        "help_received": 20
      },
      {
        "level": 31,
        "rss": {
          "food": 790000000,
          "iron": 260000000,
          "gold": 250000000,
          "oil": 202500
        },
        "time": "55d 21:10:50",
        "power": 275800,
        "help_received": 21
      },
      {
        "level": 32,
        "rss": {
          "food": 870000000,
          "iron": 290000000,
          "gold": 280000000,
          "oil": 324000
        },
        "time": "61d 11:17:55",
        "power": 316200,
        "help_received": 21
      },
      {
        "level": 33,
        "rss": {
          "food": 960000000,
          "iron": 320000000,
          "gold": 310000000,
          "oil": 550800
        },
        "time": "67d 14:49:43",
        "power": 358600,
        "help_received": 22
      },
      {
        "level": 34,
        "rss": {
          "food": 1000000000,
          "iron": 340000000,
          "gold": 320000000,
          "oil": 991440
        },
        "time": "70d 23:45:38",
        "power": 401900,
        "help_received": 22
      },
      {
        "level": 35,
        "rss": {
          "food": 1100000000,
          "iron": 350000000,
          "gold": 340000000,
          "oil": 1982880
        },
        "time": "74d 13:10:07",
        "power": 446900,
        "help_received": 23
      }
    ]
  },
  {
    "id": "headquarters",
    "name": "Headquarters",
    "description": "Your central building that defines your level. Upgrading this unlocks additional buildings, as well as general power increases and additional hero levels.",
    "unlockLevels": [
      0
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 0,
          "iron": 0,
          "gold": 0
        },
        "time": "00:00:03",
        "power": 900,
        "hero_level_cap": 5,
        "hero_hp": 500,
        "hero_attack": 23.8,
        "hero_defense": 4.8
      },
      {
        "level": 2,
        "rss": {
          "food": 68,
          "iron": 68,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 1800,
        "hero_level_cap": 10,
        "hero_hp": 1000,
        "hero_attack": 47.6,
        "hero_defense": 9.6
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2700,
        "hero_level_cap": 15,
        "hero_hp": 1500,
        "hero_attack": 71.4,
        "hero_defense": 14.3
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 3600,
        "hero_level_cap": 20,
        "hero_hp": 2000,
        "hero_attack": 95.2,
        "hero_defense": 19
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4500,
        "hero_level_cap": 25,
        "hero_hp": 2500,
        "hero_attack": 119,
        "hero_defense": 23.8
      },
      {
        "level": 6,
        "rss": {
          "food": 91000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 5400,
        "hero_level_cap": 30,
        "hero_hp": 3000,
        "hero_attack": 142.9,
        "hero_defense": 28.6
      },
      {
        "level": 7,
        "rss": {
          "food": 240000,
          "iron": 240000,
          "gold": 0
        },
        "time": "01:33:36",
        "power": 6300,
        "hero_level_cap": 35,
        "hero_hp": 3500,
        "hero_attack": 166.7,
        "hero_defense": 33.3
      },
      {
        "level": 8,
        "rss": {
          "food": 390000,
          "iron": 390000,
          "gold": 0
        },
        "time": "03:07:12",
        "power": 7200,
        "hero_level_cap": 40,
        "hero_hp": 4000,
        "hero_attack": 190.5,
        "hero_defense": 38.1
      },
      {
        "level": 9,
        "rss": {
          "food": 620000,
          "iron": 620000,
          "gold": 200000
        },
        "time": "04:22:05",
        "power": 8500,
        "hero_level_cap": 45,
        "hero_hp": 4500,
        "hero_attack": 214.3,
        "hero_defense": 42.9
      },
      {
        "level": 10,
        "rss": {
          "food": 750000,
          "iron": 750000,
          "gold": 240000
        },
        "time": "05:40:43",
        "power": 9900,
        "hero_level_cap": 50,
        "hero_hp": 5000,
        "hero_attack": 238.1,
        "hero_defense": 47.6
      },
      {
        "level": 11,
        "rss": {
          "food": 1900000,
          "iron": 1900000,
          "gold": 600000
        },
        "time": "07:22:55",
        "power": 12100,
        "hero_level_cap": 55,
        "hero_hp": 5500,
        "hero_attack": 261.9,
        "hero_defense": 52.4
      },
      {
        "level": 12,
        "rss": {
          "food": 3200000,
          "iron": 3200000,
          "gold": 1000000
        },
        "time": "09:35:48",
        "power": 15000,
        "hero_level_cap": 60,
        "hero_hp": 6000,
        "hero_attack": 285.7,
        "hero_defense": 57.1
      },
      {
        "level": 13,
        "rss": {
          "food": 3500000,
          "iron": 3500000,
          "gold": 1100000
        },
        "time": "12:28:32",
        "power": 18000,
        "hero_level_cap": 65,
        "hero_hp": 6500,
        "hero_attack": 309.5,
        "hero_defense": 61.9
      },
      {
        "level": 14,
        "rss": {
          "food": 4900000,
          "iron": 4900000,
          "gold": 1600000
        },
        "time": "16:13:06",
        "power": 21600,
        "hero_level_cap": 70,
        "hero_hp": 7000,
        "hero_attack": 333.3,
        "hero_defense": 66.7
      },
      {
        "level": 15,
        "rss": {
          "food": 6800000,
          "iron": 6800000,
          "gold": 2200000
        },
        "time": "22:42:20",
        "power": 25800,
        "hero_level_cap": 75,
        "hero_hp": 7500,
        "hero_attack": 357.1,
        "hero_defense": 71.4
      },
      {
        "level": 16,
        "rss": {
          "food": 12000000,
          "iron": 12000000,
          "gold": 3900000
        },
        "time": "01d 07:47:15",
        "power": 31400,
        "hero_level_cap": 80,
        "hero_hp": 8000,
        "hero_attack": 381,
        "hero_defense": 76.2
      },
      {
        "level": 17,
        "rss": {
          "food": 16000000,
          "iron": 16000000,
          "gold": 5100000
        },
        "time": "01d 20:30:09",
        "power": 37800,
        "hero_level_cap": 85,
        "hero_hp": 8500,
        "hero_attack": 404.8,
        "hero_defense": 81
      },
      {
        "level": 18,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 8900000
        },
        "time": "02d 14:18:13",
        "power": 46300,
        "hero_level_cap": 90,
        "hero_hp": 9000,
        "hero_attack": 428.6,
        "hero_defense": 85.7
      },
      {
        "level": 19,
        "rss": {
          "food": 33000000,
          "iron": 33000000,
          "gold": 11000000
        },
        "time": "03d 15:13:29",
        "power": 55500,
        "hero_level_cap": 95,
        "hero_hp": 9500,
        "hero_attack": 452.4,
        "hero_defense": 90.5
      },
      {
        "level": 20,
        "rss": {
          "food": 60000000,
          "iron": 60000000,
          "gold": 19000000
        },
        "time": "05d 02:06:53",
        "power": 67900,
        "hero_level_cap": 100,
        "hero_hp": 10000,
        "hero_attack": 476.2,
        "hero_defense": 95.2
      },
      {
        "level": 21,
        "rss": {
          "food": 84000000,
          "iron": 84000000,
          "gold": 27000000
        },
        "time": "06d 14:44:57",
        "power": 82500,
        "hero_level_cap": 105,
        "hero_hp": 10500,
        "hero_attack": 500,
        "hero_defense": 100
      },
      {
        "level": 22,
        "rss": {
          "food": 110000000,
          "iron": 110000000,
          "gold": 35000000
        },
        "time": "08d 14:22:26",
        "power": 99200,
        "hero_level_cap": 110,
        "hero_hp": 11000,
        "hero_attack": 523.8,
        "hero_defense": 104.8
      },
      {
        "level": 23,
        "rss": {
          "food": 140000000,
          "iron": 140000000,
          "gold": 44000000
        },
        "time": "11d 04:17:09",
        "power": 118000,
        "hero_level_cap": 115,
        "hero_hp": 11500,
        "hero_attack": 547.6,
        "hero_defense": 109.5
      },
      {
        "level": 24,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 54000000
        },
        "time": "15d 15:36:01",
        "power": 138800,
        "hero_level_cap": 120,
        "hero_hp": 12000,
        "hero_attack": 571.4,
        "hero_defense": 114.3
      },
      {
        "level": 25,
        "rss": {
          "food": 290000000,
          "iron": 290000000,
          "gold": 93000000
        },
        "time": "21d 21:50:25",
        "power": 166000,
        "hero_level_cap": 125,
        "hero_hp": 12500,
        "hero_attack": 595.2,
        "hero_defense": 119
      },
      {
        "level": 26,
        "rss": {
          "food": 400000000,
          "iron": 400000000,
          "gold": 130000000
        },
        "time": "30d 16:10:35",
        "power": 197900,
        "hero_level_cap": 130,
        "hero_hp": 13000,
        "hero_attack": 619,
        "hero_defense": 123.8
      },
      {
        "level": 27,
        "rss": {
          "food": 530000000,
          "iron": 530000000,
          "gold": 170000000
        },
        "time": "42d 22:38:49",
        "power": 234600,
        "hero_level_cap": 135,
        "hero_hp": 13500,
        "hero_attack": 642.9,
        "hero_defense": 128.6
      },
      {
        "level": 28,
        "rss": {
          "food": 740000000,
          "iron": 740000000,
          "gold": 240000000
        },
        "time": "60d 02:54:20",
        "power": 278000,
        "hero_level_cap": 140,
        "hero_hp": 14000,
        "hero_attack": 666.7,
        "hero_defense": 133.3
      },
      {
        "level": 29,
        "rss": {
          "food": 1000000000,
          "iron": 1000000000,
          "gold": 330000000
        },
        "time": "78d 03:46:37",
        "power": 328500,
        "hero_level_cap": 145,
        "hero_hp": 14500,
        "hero_attack": 690.5,
        "hero_defense": 138.1
      },
      {
        "level": 30,
        "rss": {
          "food": 1400000000,
          "iron": 1400000000,
          "gold": 460000000
        },
        "time": "101d 14:30:37",
        "power": 388300,
        "hero_level_cap": 150,
        "hero_hp": 15000,
        "hero_attack": 714.3,
        "hero_defense": 142.9
      },
      {
        "level": 31,
        "rss": {
          "food": 1600000000,
          "iron": 1600000000,
          "gold": 510000000,
          "oil": 1440000
        },
        "time": "111d 18:21:40",
        "power": 452000,
        "hero_level_cap": 155,
        "hero_hp": 16000,
        "hero_attack": 761.9,
        "hero_defense": 152.4
      },
      {
        "level": 32,
        "rss": {
          "food": 1700000000,
          "iron": 1700000000,
          "gold": 560000000,
          "oil": 2304000
        },
        "time": "122d 22:35:50",
        "power": 517900,
        "hero_level_cap": 160,
        "hero_hp": 17000,
        "hero_attack": 809.5,
        "hero_defense": 161.9
      },
      {
        "level": 33,
        "rss": {
          "food": 1900000000,
          "iron": 1900000000,
          "gold": 620000000,
          "oil": 3916800
        },
        "time": "135d 05:39:25",
        "power": 587500,
        "hero_level_cap": 165,
        "hero_hp": 18000,
        "hero_attack": 857.1,
        "hero_defense": 171.4
      },
      {
        "level": 34,
        "rss": {
          "food": 2000000000,
          "iron": 2000000000,
          "gold": 650000000,
          "oil": 7050240
        },
        "time": "141d 23:56:23",
        "power": 658800,
        "hero_level_cap": 170,
        "hero_hp": 19000,
        "hero_attack": 904.8,
        "hero_defense": 181
      },
      {
        "level": 35,
        "rss": {
          "food": 2100000000,
          "iron": 2100000000,
          "gold": 680000000,
          "oil": 14100840
        },
        "time": "149d 02:20:13",
        "power": 731900,
        "hero_level_cap": 175,
        "hero_hp": 20000,
        "hero_attack": 952.4,
        "hero_defense": 190.5
      }
    ]
  },
  {
    "id": "hospital",
    "name": "Hospital",
    "description": "Injured troops are sent here instead of being lost. Higher levels increase the number of troops that can be healed in your hospital before being full.",
    "gameDescription": "Heal severly wounded Units",
    "unlockLevels": [
      2,
      13
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 90,
          "iron": 30,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 700,
        "unit_limit": 650
      },
      {
        "level": 2,
        "rss": {
          "food": 230,
          "iron": 75,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1400,
        "unit_limit": 700
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "unit_limit": 750
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "unit_limit": 800
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3500,
        "unit_limit": 850
      },
      {
        "level": 6,
        "rss": {
          "food": 91000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 4200,
        "unit_limit": 900
      },
      {
        "level": 7,
        "rss": {
          "food": 180000,
          "iron": 61000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 4900,
        "unit_limit": 950
      },
      {
        "level": 8,
        "rss": {
          "food": 290000,
          "iron": 97000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 5600,
        "unit_limit": 1000
      },
      {
        "level": 9,
        "rss": {
          "food": 470000,
          "iron": 160000,
          "gold": 120000
        },
        "time": "03:16:34",
        "power": 6600,
        "unit_limit": 1050
      },
      {
        "level": 10,
        "rss": {
          "food": 560000,
          "iron": 190000,
          "gold": 150000
        },
        "time": "04:15:32",
        "power": 7600,
        "unit_limit": 1100
      },
      {
        "level": 11,
        "rss": {
          "food": 1400000,
          "iron": 470000,
          "gold": 370000
        },
        "time": "05:32:12",
        "power": 9200,
        "unit_limit": 1150
      },
      {
        "level": 12,
        "rss": {
          "food": 2400000,
          "iron": 790000,
          "gold": 630000
        },
        "time": "07:11:51",
        "power": 11300,
        "unit_limit": 1200
      },
      {
        "level": 13,
        "rss": {
          "food": 2600000,
          "iron": 870000,
          "gold": 700000
        },
        "time": "09:21:24",
        "power": 13500,
        "unit_limit": 1250
      },
      {
        "level": 14,
        "rss": {
          "food": 3700000,
          "iron": 1200000,
          "gold": 980000
        },
        "time": "12:09:49",
        "power": 16100,
        "unit_limit": 1300
      },
      {
        "level": 15,
        "rss": {
          "food": 5100000,
          "iron": 1700000,
          "gold": 1400000
        },
        "time": "17:01:45",
        "power": 19200,
        "unit_limit": 1350
      },
      {
        "level": 16,
        "rss": {
          "food": 9100000,
          "iron": 3000000,
          "gold": 2400000
        },
        "time": "23:50:27",
        "power": 23300,
        "unit_limit": 1400
      },
      {
        "level": 17,
        "rss": {
          "food": 12000000,
          "iron": 4000000,
          "gold": 3200000
        },
        "time": "1d 09:22:37",
        "power": 28000,
        "unit_limit": 1450
      },
      {
        "level": 18,
        "rss": {
          "food": 21000000,
          "iron": 6900000,
          "gold": 5500000
        },
        "time": "1d 22:43:40",
        "power": 34100,
        "unit_limit": 1500
      },
      {
        "level": 19,
        "rss": {
          "food": 25000000,
          "iron": 8300000,
          "gold": 6600000
        },
        "time": "2d 17:25:07",
        "power": 40800,
        "unit_limit": 1550
      },
      {
        "level": 20,
        "rss": {
          "food": 45000000,
          "iron": 15000000,
          "gold": 12000000
        },
        "time": "3d 19:35:10",
        "power": 49800,
        "unit_limit": 1600
      },
      {
        "level": 21,
        "rss": {
          "food": 63000000,
          "iron": 21000000,
          "gold": 17000000
        },
        "time": "4d 23:03:43",
        "power": 60400,
        "unit_limit": 1640
      },
      {
        "level": 22,
        "rss": {
          "food": 82000000,
          "iron": 27000000,
          "gold": 22000000
        },
        "time": "6d 10:46:49",
        "power": 72500,
        "unit_limit": 1680
      },
      {
        "level": 23,
        "rss": {
          "food": 100000000,
          "iron": 34000000,
          "gold": 27000000
        },
        "time": "8d 09:12:52",
        "power": 85900,
        "unit_limit": 1720
      },
      {
        "level": 24,
        "rss": {
          "food": 130000000,
          "iron": 43000000,
          "gold": 34000000
        },
        "time": "11d 17:42:01",
        "power": 101100,
        "unit_limit": 1760
      },
      {
        "level": 25,
        "rss": {
          "food": 220000000,
          "iron": 72000000,
          "gold": 58000000
        },
        "time": "16d 10:22:49",
        "power": 120900,
        "unit_limit": 1800
      },
      {
        "level": 26,
        "rss": {
          "food": 300000000,
          "iron": 100000000,
          "gold": 81000000
        },
        "time": "23d 01:47:56",
        "power": 144100,
        "unit_limit": 1840
      },
      {
        "level": 27,
        "rss": {
          "food": 390000000,
          "iron": 130000000,
          "gold": 110000000
        },
        "time": "32d 05:25:47",
        "power": 170700,
        "unit_limit": 1880
      },
      {
        "level": 28,
        "rss": {
          "food": 550000000,
          "iron": 180000000,
          "gold": 150000000
        },
        "time": "45d 02:10:45",
        "power": 202100,
        "unit_limit": 1920
      },
      {
        "level": 29,
        "rss": {
          "food": 770000000,
          "iron": 260000000,
          "gold": 210000000
        },
        "time": "58d 14:49:58",
        "power": 239300,
        "unit_limit": 1960
      },
      {
        "level": 30,
        "rss": {
          "food": 1100000000,
          "iron": 360000000,
          "gold": 290000000
        },
        "time": "76d 05:39:38",
        "power": 283400,
        "unit_limit": 2000
      },
      {
        "level": 31,
        "rss": {
          "food": 1200000000,
          "iron": 400000000,
          "gold": 320000000,
          "oil": 270000
        },
        "time": "83d 19:46:15",
        "power": 329600,
        "unit_limit": 2020
      },
      {
        "level": 32,
        "rss": {
          "food": 1300000000,
          "iron": 440000000,
          "gold": 350000000,
          "oil": 432000
        },
        "time": "92d 04:56:53",
        "power": 377900,
        "unit_limit": 2040
      },
      {
        "level": 33,
        "rss": {
          "food": 1400000000,
          "iron": 480000000,
          "gold": 380000000,
          "oil": 734400
        },
        "time": "101d 10:14:34",
        "power": 428100,
        "unit_limit": 2060
      },
      {
        "level": 34,
        "rss": {
          "food": 1500000000,
          "iron": 500000000,
          "gold": 400000000,
          "oil": 1321920
        },
        "time": "106d 11:57:18",
        "power": 479800,
        "unit_limit": 2080
      },
      {
        "level": 35,
        "rss": {
          "food": 1600000000,
          "iron": 530000000,
          "gold": 420000000,
          "oil": 2643840
        },
        "time": "111d 19:45:10",
        "power": 533000,
        "unit_limit": 2100
      }
    ]
  },
  {
    "id": "emergency-center",
    "name": "Emergency Center",
    "description": "The emergency center is an additional hospital that takes care of troops that would otherwise be lost. Higher levels increase the number of troops that can be healed in your emergency center before being full.",
    "gameDescription": "Rescue more fainted units",
    "unlockLevels": [
      22
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 500,
        "fainted_unit_ratio": "21%",
        "fainted_unit_capacity": 450,
        "rescue_cooldown": "2d 12h"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1000,
        "fainted_unit_ratio": "22%",
        "fainted_unit_capacity": 500,
        "rescue_cooldown": "2d 12h"
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1500,
        "fainted_unit_ratio": "23%",
        "fainted_unit_capacity": 550,
        "rescue_cooldown": "2d 12h"
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2000,
        "fainted_unit_ratio": "24%",
        "fainted_unit_capacity": 600,
        "rescue_cooldown": "2d 12h"
      },
      {
        "level": 5,
        "rss": {
          "food": 14000,
          "iron": 14000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 2500,
        "fainted_unit_ratio": "25%",
        "fainted_unit_capacity": 650,
        "rescue_cooldown": "2d 10h"
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 61000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 3000,
        "fainted_unit_ratio": "26%",
        "fainted_unit_capacity": 700,
        "rescue_cooldown": "2d 10h"
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 3500,
        "fainted_unit_ratio": "27%",
        "fainted_unit_capacity": 750,
        "rescue_cooldown": "2d 10h"
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 190000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 4200,
        "fainted_unit_ratio": "28%",
        "fainted_unit_capacity": 800,
        "rescue_cooldown": "2d 10h"
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 310000,
          "gold": 50000
        },
        "time": "03:16:34",
        "power": 5100,
        "fainted_unit_ratio": "29%",
        "fainted_unit_capacity": 850,
        "rescue_cooldown": "2d 10h"
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 370000,
          "gold": 60000
        },
        "time": "04:15:32",
        "power": 6100,
        "fainted_unit_ratio": "30%",
        "fainted_unit_capacity": 900,
        "rescue_cooldown": "2d 8h"
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 930000,
          "gold": 160000
        },
        "time": "05:32:12",
        "power": 7600,
        "fainted_unit_ratio": "31%",
        "fainted_unit_capacity": 950,
        "rescue_cooldown": "2d 8h"
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 1600000,
          "gold": 250000
        },
        "time": "07:11:51",
        "power": 9600,
        "fainted_unit_ratio": "32%",
        "fainted_unit_capacity": 1000,
        "rescue_cooldown": "2d 8h"
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 1700000,
          "gold": 280000
        },
        "time": "09:21:24",
        "power": 11600,
        "fainted_unit_ratio": "33%",
        "fainted_unit_capacity": 1050,
        "rescue_cooldown": "2d 8h"
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 2400000,
          "gold": 390000
        },
        "time": "12:09:49",
        "power": 14000,
        "fainted_unit_ratio": "34%",
        "fainted_unit_capacity": 1100,
        "rescue_cooldown": "2d 8h"
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 3400000,
          "gold": 550000
        },
        "time": "17:01:45",
        "power": 16800,
        "fainted_unit_ratio": "35%",
        "fainted_unit_capacity": 1150,
        "rescue_cooldown": "2d 6h"
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 6100000,
          "gold": 970000
        },
        "time": "23:50:27",
        "power": 20600,
        "fainted_unit_ratio": "36%",
        "fainted_unit_capacity": 1200,
        "rescue_cooldown": "2d 6h"
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 7900000,
          "gold": 1300000
        },
        "time": "1d 09:22:37",
        "power": 24900,
        "fainted_unit_ratio": "37%",
        "fainted_unit_capacity": 1250,
        "rescue_cooldown": "2d 6h"
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 2200000
        },
        "time": "1d 22:43:40",
        "power": 30600,
        "fainted_unit_ratio": "38%",
        "fainted_unit_capacity": 1300,
        "rescue_cooldown": "2d 6h"
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 17000000,
          "gold": 2700000
        },
        "time": "2d 17:25:07",
        "power": 36900,
        "fainted_unit_ratio": "39%",
        "fainted_unit_capacity": 1350,
        "rescue_cooldown": "2d 6h"
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 30000000,
          "gold": 4800000
        },
        "time": "3d 19:35:10",
        "power": 45200,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1400,
        "rescue_cooldown": "2d 4h"
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 42000000,
          "gold": 6700000
        },
        "time": "4d 23:03:43",
        "power": 55000,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1460,
        "rescue_cooldown": "2d 4h"
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 54000000,
          "gold": 8700000
        },
        "time": "6d 10:46:49",
        "power": 66100,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1520,
        "rescue_cooldown": "2d 4h"
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 68000000,
          "gold": 11000000
        },
        "time": "8d 09:12:52",
        "power": 78600,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1580,
        "rescue_cooldown": "2d 4h"
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 85000000,
          "gold": 14000000
        },
        "time": "11d 17:42:01",
        "power": 92600,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1640,
        "rescue_cooldown": "2d 4h"
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 140000000,
          "gold": 23000000
        },
        "time": "16d 10:22:49",
        "power": 110500,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1700,
        "rescue_cooldown": "2d 2h"
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 200000000,
          "gold": 32000000
        },
        "time": "23d 01:47:56",
        "power": 131800,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1760,
        "rescue_cooldown": "2d 2h"
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 260000000,
          "gold": 42000000
        },
        "time": "32d 05:25:47",
        "power": 156100,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1820,
        "rescue_cooldown": "2d 2h"
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 370000000,
          "gold": 59000000
        },
        "time": "45d 02:10:45",
        "power": 185100,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1880,
        "rescue_cooldown": "2d 2h"
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 520000000,
          "gold": 83000000
        },
        "time": "58d 14:49:58",
        "power": 219500,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 1940,
        "rescue_cooldown": "2d 2h"
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 720000000,
          "gold": 120000000
        },
        "time": "76d 05:39:38",
        "power": 260000,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2000,
        "rescue_cooldown": "2d"
      },
      {
        "level": 31,
        "rss": {
          "food": 790000000,
          "iron": 790000000,
          "gold": 130000000,
          "oil": 360000
        },
        "time": "83d 19:46:15",
        "power": 302400,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2020,
        "rescue_cooldown": "2d"
      },
      {
        "level": 32,
        "rss": {
          "food": 870000000,
          "iron": 870000000,
          "gold": 140000000,
          "oil": 576000
        },
        "time": "92d 04:56:53",
        "power": 346900,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2040,
        "rescue_cooldown": "2d"
      },
      {
        "level": 33,
        "rss": {
          "food": 960000000,
          "iron": 960000000,
          "gold": 150000000,
          "oil": 979200
        },
        "time": "101d 10:14:34",
        "power": 393500,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2060,
        "rescue_cooldown": "2d"
      },
      {
        "level": 34,
        "rss": {
          "food": 1000000000,
          "iron": 1000000000,
          "gold": 160000000,
          "oil": 1762560
        },
        "time": "106d 11:57:18",
        "power": 441200,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2080,
        "rescue_cooldown": "2d"
      },
      {
        "level": 35,
        "rss": {
          "food": 1100000000,
          "iron": 1100000000,
          "gold": 170000000,
          "oil": 3525120
        },
        "time": "111d 20:11:50",
        "power": 491100,
        "fainted_unit_ratio": "40%",
        "fainted_unit_capacity": 2100,
        "rescue_cooldown": "2d"
      }
    ]
  },
  {
    "id": "tech-center",
    "name": "Tech Center",
    "description": "With the tech center you can unlock a variety of researches that will all around improve your base. From buffs to reduce construction times to various attack and defense buffs.",
    "gameDescription": "Develop techs to boost power",
    "unlockLevels": [
      7,
      30
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 90,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 900,
        "research_speedup": "0.5%"
      },
      {
        "level": 2,
        "rss": {
          "food": 230,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1800,
        "research_speedup": "1%"
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2700,
        "research_speedup": "1.5%"
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 3600,
        "research_speedup": "2%"
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4500,
        "research_speedup": "2.5%"
      },
      {
        "level": 6,
        "rss": {
          "food": 91000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 5400,
        "research_speedup": "3%"
      },
      {
        "level": 7,
        "rss": {
          "food": 210000,
          "iron": 210000,
          "gold": 0
        },
        "time": "01:21:54",
        "power": 6300,
        "research_speedup": "3.5%"
      },
      {
        "level": 8,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 0
        },
        "time": "02:43:48",
        "power": 7200,
        "research_speedup": "4%"
      },
      {
        "level": 9,
        "rss": {
          "food": 540000,
          "iron": 540000,
          "gold": 170000
        },
        "time": "03:49:20",
        "power": 8400,
        "research_speedup": "4.5%"
      },
      {
        "level": 10,
        "rss": {
          "food": 650000,
          "iron": 650000,
          "gold": 210000
        },
        "time": "04:58:07",
        "power": 9700,
        "research_speedup": "5%"
      },
      {
        "level": 11,
        "rss": {
          "food": 1600000,
          "iron": 1600000,
          "gold": 520000
        },
        "time": "06:27:34",
        "power": 11800,
        "research_speedup": "5.5%"
      },
      {
        "level": 12,
        "rss": {
          "food": 2800000,
          "iron": 2800000,
          "gold": 890000
        },
        "time": "08:23:49",
        "power": 14500,
        "research_speedup": "6%"
      },
      {
        "level": 13,
        "rss": {
          "food": 3100000,
          "iron": 3100000,
          "gold": 980000
        },
        "time": "10:54:58",
        "power": 17300,
        "research_speedup": "6.5%"
      },
      {
        "level": 14,
        "rss": {
          "food": 4300000,
          "iron": 4300000,
          "gold": 1400000
        },
        "time": "14:11:27",
        "power": 20700,
        "research_speedup": "7%"
      },
      {
        "level": 15,
        "rss": {
          "food": 6000000,
          "iron": 6000000,
          "gold": 1900000
        },
        "time": "19:52:02",
        "power": 24600,
        "research_speedup": "7.5%"
      },
      {
        "level": 16,
        "rss": {
          "food": 11000000,
          "iron": 11000000,
          "gold": 3400000
        },
        "time": "1d 03:48:51",
        "power": 29900,
        "research_speedup": "8%"
      },
      {
        "level": 17,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 4400000
        },
        "time": "1d 14:56:23",
        "power": 35900,
        "research_speedup": "8.5%"
      },
      {
        "level": 18,
        "rss": {
          "food": 24000000,
          "iron": 24000000,
          "gold": 7800000
        },
        "time": "2d 06:30:56",
        "power": 43800,
        "research_speedup": "9%"
      },
      {
        "level": 19,
        "rss": {
          "food": 29000000,
          "iron": 29000000,
          "gold": 9300000
        },
        "time": "3d 04:19:18",
        "power": 52400,
        "research_speedup": "9.5%"
      },
      {
        "level": 20,
        "rss": {
          "food": 52000000,
          "iron": 52000000,
          "gold": 17000000
        },
        "time": "4d 10:51:02",
        "power": 64000,
        "research_speedup": "10%"
      },
      {
        "level": 21,
        "rss": {
          "food": 73000000,
          "iron": 73000000,
          "gold": 23000000
        },
        "time": "5d 19:01:00",
        "power": 77600,
        "research_speedup": "10.5%"
      },
      {
        "level": 22,
        "rss": {
          "food": 95000000,
          "iron": 95000000,
          "gold": 30000000
        },
        "time": "7d 12:41:18",
        "power": 93100,
        "research_speedup": "11%"
      },
      {
        "level": 23,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 38000000
        },
        "time": "9d 18:45:01",
        "power": 110600,
        "research_speedup": "11.5%"
      },
      {
        "level": 24,
        "rss": {
          "food": 150000000,
          "iron": 150000000,
          "gold": 48000000
        },
        "time": "13d 16:52:21",
        "power": 130100,
        "research_speedup": "12%"
      },
      {
        "level": 25,
        "rss": {
          "food": 250000000,
          "iron": 250000000,
          "gold": 81000000
        },
        "time": "19d 04:06:37",
        "power": 155300,
        "research_speedup": "12.5%"
      },
      {
        "level": 26,
        "rss": {
          "food": 350000000,
          "iron": 350000000,
          "gold": 110000000
        },
        "time": "26d 20:42:36",
        "power": 185100,
        "research_speedup": "13%"
      },
      {
        "level": 27,
        "rss": {
          "food": 460000000,
          "iron": 460000000,
          "gold": 150000000
        },
        "time": "37d 13:35:38",
        "power": 219400,
        "research_speedup": "13.5%"
      },
      {
        "level": 28,
        "rss": {
          "food": 640000000,
          "iron": 640000000,
          "gold": 210000000
        },
        "time": "52d 14:19:12",
        "power": 259800,
        "research_speedup": "14%"
      },
      {
        "level": 29,
        "rss": {
          "food": 900000000,
          "iron": 900000000,
          "gold": 290000000
        },
        "time": "68d 11:24:58",
        "power": 307600,
        "research_speedup": "14.5%"
      },
      {
        "level": 30,
        "rss": {
          "food": 1300000000,
          "iron": 1300000000,
          "gold": 400000000
        },
        "time": "88d 23:35:07",
        "power": 364800,
        "research_speedup": "15%"
      },
      {
        "level": 31,
        "rss": {
          "food": 1400000000,
          "iron": 1400000000,
          "gold": 440000000,
          "oil": 810000
        },
        "time": "97d 20:30:38",
        "power": 424300,
        "research_speedup": "15.5%"
      },
      {
        "level": 32,
        "rss": {
          "food": 1500000000,
          "iron": 1500000000,
          "gold": 490000000,
          "oil": 1296000
        },
        "time": "107d 13:46:21",
        "power": 486100,
        "research_speedup": "16%"
      },
      {
        "level": 33,
        "rss": {
          "food": 1700000000,
          "iron": 1700000000,
          "gold": 540000000,
          "oil": 2203200
        },
        "time": "118d 07:57:00",
        "power": 551700,
        "research_speedup": "16.5%"
      },
      {
        "level": 34,
        "rss": {
          "food": 1800000000,
          "iron": 1800000000,
          "gold": 570000000,
          "oil": 3965760
        },
        "time": "124d 05:10:11",
        "power": 619200,
        "research_speedup": "17%"
      },
      {
        "level": 35,
        "rss": {
          "food": 1900000000,
          "iron": 1900000000,
          "gold": 590000000,
          "oil": 7931520
        },
        "time": "130d 11:02:41",
        "power": 688400,
        "research_speedup": "17.5%"
      }
    ]
  },
  {
    "id": "drill-ground",
    "name": "Drill Ground",
    "description": "House your troops at the drill ground. Higher levels increase the number of troops that can be stationed here.",
    "gameDescription": "Unit assembly point",
    "unlockLevels": [
      1,
      15
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 60,
          "iron": 20,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 700,
        "unit_count": 2000
      },
      {
        "level": 2,
        "rss": {
          "food": 45,
          "iron": 15,
          "gold": 0
        },
        "time": "00:00:03",
        "power": 1400,
        "unit_count": 2250
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "unit_count": 2500
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "unit_count": 2750
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3500,
        "unit_count": 3000
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4200,
        "unit_count": 3200
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 4900,
        "unit_count": 3400
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 65000,
          "gold": 0
        },
        "time": "01:33:36",
        "power": 5600,
        "unit_count": 3600
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 100000,
          "gold": 83000
        },
        "time": "02:11:03",
        "power": 6400,
        "unit_count": 3800
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 120000,
          "gold": 100000
        },
        "time": "02:50:22",
        "power": 7300,
        "unit_count": 4000
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 310000,
          "gold": 250000
        },
        "time": "03:41:28",
        "power": 8600,
        "unit_count": 4200
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 530000,
          "gold": 420000
        },
        "time": "04:47:54",
        "power": 10300,
        "unit_count": 4400
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 580000,
          "gold": 470000
        },
        "time": "06:14:16",
        "power": 12100,
        "unit_count": 4600
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 810000,
          "gold": 650000
        },
        "time": "08:06:33",
        "power": 14200,
        "unit_count": 4800
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 1100000,
          "gold": 910000
        },
        "time": "11:21:10",
        "power": 16700,
        "unit_count": 5000
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 2000000,
          "gold": 1600000
        },
        "time": "15:53:38",
        "power": 20000,
        "unit_count": 5200
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 2600000,
          "gold": 2100000
        },
        "time": "22:15:05",
        "power": 23800,
        "unit_count": 5400
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 4600000,
          "gold": 3700000
        },
        "time": "1d 07:09:07",
        "power": 28800,
        "unit_count": 5600
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 5500000,
          "gold": 4400000
        },
        "time": "1d 19:36:45",
        "power": 34300,
        "unit_count": 5800
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 10000000,
          "gold": 8000000
        },
        "time": "2d 13:03:27",
        "power": 41700,
        "unit_count": 6000
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 14000000,
          "gold": 11000000
        },
        "time": "3d 07:22:29",
        "power": 50400,
        "unit_count": 6200
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 18000000,
          "gold": 15000000
        },
        "time": "4d 07:11:13",
        "power": 60300,
        "unit_count": 6400
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 23000000,
          "gold": 18000000
        },
        "time": "5d 14:21:55",
        "power": 71300,
        "unit_count": 6600
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 28000000,
          "gold": 23000000
        },
        "time": "7d 16:01:21",
        "power": 83700,
        "unit_count": 6800
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 48000000,
          "gold": 39000000
        },
        "time": "10d 19:55:13",
        "power": 99700,
        "unit_count": 7000
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 67000000,
          "gold": 54000000
        },
        "time": "15d 08:31:58",
        "power": 118600,
        "unit_count": 7200
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 88000000,
          "gold": 70000000
        },
        "time": "21d 12:32:45",
        "power": 140200,
        "unit_count": 7400
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 120000000,
          "gold": 98000000
        },
        "time": "30d 01:33:50",
        "power": 165800,
        "unit_count": 7600
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 170000000,
          "gold": 140000000
        },
        "time": "39d 01:53:19",
        "power": 196200,
        "unit_count": 7800
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 240000000,
          "gold": 190000000
        },
        "time": "50d 19:15:19",
        "power": 232000,
        "unit_count": 8000
      },
      {
        "level": 31,
        "rss": {
          "food": 790000000,
          "iron": 260000000,
          "gold": 210000000,
          "oil": 270000
        },
        "time": "55d 21:10:50",
        "power": 269500,
        "unit_count": 8100
      },
      {
        "level": 32,
        "rss": {
          "food": 870000000,
          "iron": 290000000,
          "gold": 230000000,
          "oil": 432000
        },
        "time": "61d 11:17:55",
        "power": 308800,
        "unit_count": 8200
      },
      {
        "level": 33,
        "rss": {
          "food": 960000000,
          "iron": 320000000,
          "gold": 260000000,
          "oil": 734400
        },
        "time": "67d 14:49:43",
        "power": 350200,
        "unit_count": 8300
      },
      {
        "level": 34,
        "rss": {
          "food": 1000000000,
          "iron": 340000000,
          "gold": 270000000,
          "oil": 1321920
        },
        "time": "70d 23:45:38",
        "power": 392600,
        "unit_count": 8400
      },
      {
        "level": 35,
        "rss": {
          "food": 1100000000,
          "iron": 350000000,
          "gold": 280000000,
          "oil": 2643840
        },
        "time": "74d 13:10:07",
        "power": 436400,
        "unit_count": 8500
      }
    ]
  },
  {
    "id": "barracks",
    "name": "Barracks",
    "description": "Train and upgrade your troops in the barracks. Higher levels unlock more advanced troop types and increase training amounts.",
    "gameDescription": "Train Units",
    "unlockLevels": [
      0,
      10
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 40,
          "iron": 40,
          "gold": 0
        },
        "time": "00:00:03",
        "power": 700,
        "unit_training_cap": 30,
        "unit_training_level": 1
      },
      {
        "level": 2,
        "rss": {
          "food": 30,
          "iron": 30,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 1400,
        "unit_training_cap": 50,
        "unit_training_level": 2
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "unit_training_cap": 100
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "unit_training_cap": 150
      },
      {
        "level": 5,
        "rss": {
          "food": 14000,
          "iron": 14000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3500,
        "unit_training_cap": 200
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 61000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 4200,
        "unit_training_cap": 250,
        "unit_training_level": 3
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 4900,
        "unit_training_cap": 300
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 190000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 5600,
        "unit_training_cap": 350
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 310000,
          "gold": 120000
        },
        "time": "03:16:34",
        "power": 6600,
        "unit_training_cap": 360
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 370000,
          "gold": 150000
        },
        "time": "04:15:32",
        "power": 7600,
        "unit_training_cap": 370,
        "unit_training_level": 4
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 930000,
          "gold": 370000
        },
        "time": "05:32:12",
        "power": 9200,
        "unit_training_cap": 380
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 1600000,
          "gold": 630000
        },
        "time": "07:11:51",
        "power": 11300,
        "unit_training_cap": 390
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 1700000,
          "gold": 700000
        },
        "time": "09:21:24",
        "power": 13500,
        "unit_training_cap": 400
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 2400000,
          "gold": 980000
        },
        "time": "12:09:49",
        "power": 16100,
        "unit_training_cap": 410,
        "unit_training_level": 5
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 3400000,
          "gold": 1400000
        },
        "time": "17:01:45",
        "power": 19200,
        "unit_training_cap": 420
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 6100000,
          "gold": 2400000
        },
        "time": "23:50:27",
        "power": 23300,
        "unit_training_cap": 430
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 7900000,
          "gold": 3200000
        },
        "time": "01d 09:22:37",
        "power": 27900,
        "unit_training_cap": 440,
        "unit_training_level": 6
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 5500000
        },
        "time": "01d 22:43:40",
        "power": 34000,
        "unit_training_cap": 450
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 17000000,
          "gold": 6600000
        },
        "time": "02d 17:25:07",
        "power": 40800,
        "unit_training_cap": 460
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 30000000,
          "gold": 12000000
        },
        "time": "03d 19:35:10",
        "power": 49800,
        "unit_training_cap": 470,
        "unit_training_level": 7
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 42000000,
          "gold": 17000000
        },
        "time": "04d 23:03:43",
        "power": 60400,
        "unit_training_cap": 480
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 54000000,
          "gold": 22000000
        },
        "time": "06d 10:46:49",
        "power": 72500,
        "unit_training_cap": 490
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 68000000,
          "gold": 27000000
        },
        "time": "08d 09:12:52",
        "power": 86000,
        "unit_training_cap": 500
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 85000000,
          "gold": 34000000
        },
        "time": "11d 17:42:01",
        "power": 101100,
        "unit_training_cap": 510,
        "unit_training_level": 8
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 140000000,
          "gold": 58000000
        },
        "time": "16d 10:22:49",
        "power": 120600,
        "unit_training_cap": 520
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 200000000,
          "gold": 81000000
        },
        "time": "23d 01:47:56",
        "power": 143800,
        "unit_training_cap": 530
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 260000000,
          "gold": 110000000
        },
        "time": "32d 05:25:47",
        "power": 170400,
        "unit_training_cap": 540,
        "unit_training_level": 9
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 370000000,
          "gold": 150000000
        },
        "time": "45d 02:10:45",
        "power": 201900,
        "unit_training_cap": 550
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 520000000,
          "gold": 210000000
        },
        "time": "58d 14:49:58",
        "power": 239200,
        "unit_training_cap": 560
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 720000000,
          "gold": 290000000
        },
        "time": "76d 05:39:38",
        "power": 283100,
        "unit_training_cap": 570,
        "unit_training_level": 10
      },
      {
        "level": 31,
        "rss": {
          "food": 790000000,
          "iron": 790000000,
          "gold": 320000000,
          "oil": 360000
        },
        "time": "83d 19:46:15",
        "power": 329100,
        "unit_training_cap": 575
      },
      {
        "level": 32,
        "rss": {
          "food": 870000000,
          "iron": 870000000,
          "gold": 350000000,
          "oil": 576000
        },
        "time": "92d 04:56:53",
        "power": 377400,
        "unit_training_cap": 580
      },
      {
        "level": 33,
        "rss": {
          "food": 960000000,
          "iron": 960000000,
          "gold": 380000000,
          "oil": 979200
        },
        "time": "101d 10:14:34",
        "power": 428000,
        "unit_training_cap": 585
      },
      {
        "level": 34,
        "rss": {
          "food": 1000000000,
          "iron": 1000000000,
          "gold": 400000000,
          "oil": 1762560
        },
        "time": "106d 11:57:18",
        "power": 479700,
        "unit_training_cap": 590
      },
      {
        "level": 35,
        "rss": {
          "food": 1100000000,
          "iron": 1100000000,
          "gold": 420000000,
          "oil": 3525120
        },
        "time": "111d 19:45:10",
        "power": 533600,
        "unit_training_cap": 600
      }
    ]
  },
  {
    "id": "tank-center",
    "name": "Tank Center",
    "description": "Increase your overall tank hero stats with the tank center. Upgrading this also gives you a larger march speed for the tank heroes.",
    "gameDescription": "Boosts Tanks' advantage over Missile Vehicle",
    "unlockLevels": [
      6
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 680,
        "tank_hero_march_size": 10,
        "tank_hero_hp": 500,
        "tank_hero_attack": 23.8,
        "tank_hero_defense": 4.7
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1360,
        "tank_hero_march_size": 13,
        "tank_hero_hp": 1000,
        "tank_hero_attack": 47.6,
        "tank_hero_defense": 9.5
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2040,
        "tank_hero_march_size": 16,
        "tank_hero_hp": 1500,
        "tank_hero_attack": 71.4,
        "tank_hero_defense": 14.3
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2720,
        "tank_hero_march_size": 19,
        "tank_hero_hp": 2000,
        "tank_hero_attack": 95.2,
        "tank_hero_defense": 19
      },
      {
        "level": 5,
        "rss": {
          "food": 10000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:17:33",
        "power": 3400,
        "tank_hero_march_size": 22,
        "tank_hero_hp": 2500,
        "tank_hero_attack": 119,
        "tank_hero_defense": 23.8
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 4080,
        "tank_hero_march_size": 25,
        "tank_hero_hp": 3000,
        "tank_hero_attack": 142.9,
        "tank_hero_defense": 28.6
      },
      {
        "level": 7,
        "rss": {
          "food": 61000,
          "iron": 180000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 4760,
        "tank_hero_march_size": 28,
        "tank_hero_hp": 3500,
        "tank_hero_attack": 166.7,
        "tank_hero_defense": 33.3
      },
      {
        "level": 8,
        "rss": {
          "food": 97000,
          "iron": 290000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 5440,
        "tank_hero_march_size": 31,
        "tank_hero_hp": 4000,
        "tank_hero_attack": 190.5,
        "tank_hero_defense": 38.1
      },
      {
        "level": 9,
        "rss": {
          "food": 160000,
          "iron": 470000,
          "gold": 100000
        },
        "time": "03:16:34",
        "power": 6420,
        "tank_hero_march_size": 34,
        "tank_hero_hp": 4500,
        "tank_hero_attack": 214.3,
        "tank_hero_defense": 42.2
      },
      {
        "level": 10,
        "rss": {
          "food": 190000,
          "iron": 560000,
          "gold": 120000
        },
        "time": "04:15:32",
        "power": 7400,
        "tank_hero_march_size": 37,
        "tank_hero_hp": 5000,
        "tank_hero_attack": 238.1,
        "tank_hero_defense": 47.6
      },
      {
        "level": 11,
        "rss": {
          "food": 470000,
          "iron": 1400000,
          "gold": 300000
        },
        "time": "05:32:12",
        "power": 8940,
        "tank_hero_march_size": 40,
        "tank_hero_hp": 6000,
        "tank_hero_attack": 261.9,
        "tank_hero_defense": 52.4
      },
      {
        "level": 12,
        "rss": {
          "food": 790000,
          "iron": 2400000,
          "gold": 510000
        },
        "time": "07:11:51",
        "power": 10980,
        "tank_hero_march_size": 43,
        "tank_hero_hp": 7000,
        "tank_hero_attack": 285.7,
        "tank_hero_defense": 57.1
      },
      {
        "level": 13,
        "rss": {
          "food": 870000,
          "iron": 2600000,
          "gold": 560000
        },
        "time": "09:21:24",
        "power": 13120,
        "tank_hero_march_size": 46,
        "tank_hero_hp": 8000,
        "tank_hero_attack": 309.5,
        "tank_hero_defense": 61.9
      },
      {
        "level": 14,
        "rss": {
          "food": 1200000,
          "iron": 3700000,
          "gold": 780000
        },
        "time": "12:09:49",
        "power": 15640,
        "tank_hero_march_size": 49,
        "tank_hero_hp": 9000,
        "tank_hero_attack": 333.3,
        "tank_hero_defense": 66.7
      },
      {
        "level": 15,
        "rss": {
          "food": 1700000,
          "iron": 5100000,
          "gold": 1100000
        },
        "time": "17:01:45",
        "power": 18660,
        "tank_hero_march_size": 52,
        "tank_hero_hp": 10000,
        "tank_hero_attack": 357.1,
        "tank_hero_defense": 71.4
      },
      {
        "level": 16,
        "rss": {
          "food": 3000000,
          "iron": 9100000,
          "gold": 1900000
        },
        "time": "23:50:27",
        "power": 22640,
        "tank_hero_march_size": 55,
        "tank_hero_hp": 12000,
        "tank_hero_attack": 381,
        "tank_hero_defense": 76.2
      },
      {
        "level": 17,
        "rss": {
          "food": 4000000,
          "iron": 12000000,
          "gold": 2500000
        },
        "time": "1d 09:22:37",
        "power": 27140,
        "tank_hero_march_size": 58,
        "tank_hero_hp": 14000,
        "tank_hero_attack": 404.8,
        "tank_hero_defense": 81
      },
      {
        "level": 18,
        "rss": {
          "food": 6900000,
          "iron": 21000000,
          "gold": 4400000
        },
        "time": "1d 22:43:40",
        "power": 33080,
        "tank_hero_march_size": 61,
        "tank_hero_hp": 16000,
        "tank_hero_attack": 428.6,
        "tank_hero_defense": 85.7
      },
      {
        "level": 19,
        "rss": {
          "food": 8300000,
          "iron": 25000000,
          "gold": 5300000
        },
        "time": "2d 17:25:07",
        "power": 39640,
        "tank_hero_march_size": 64,
        "tank_hero_hp": 18000,
        "tank_hero_attack": 452.4,
        "tank_hero_defense": 90.5
      },
      {
        "level": 20,
        "rss": {
          "food": 15000000,
          "iron": 45000000,
          "gold": 9600000
        },
        "time": "3d 19:35:10",
        "power": 48400,
        "tank_hero_march_size": 67,
        "tank_hero_hp": 20000,
        "tank_hero_attack": 476.2,
        "tank_hero_defense": 95.2
      },
      {
        "level": 21,
        "rss": {
          "food": 21000000,
          "iron": 63000000,
          "gold": 13000000
        },
        "time": "4d 23:03:43",
        "power": 58720,
        "tank_hero_march_size": 70,
        "tank_hero_hp": 22500,
        "tank_hero_attack": 500,
        "tank_hero_defense": 100
      },
      {
        "level": 22,
        "rss": {
          "food": 27000000,
          "iron": 82000000,
          "gold": 17000000
        },
        "time": "6d 10:46:49",
        "power": 70440,
        "tank_hero_march_size": 73,
        "tank_hero_hp": 25000,
        "tank_hero_attack": 523.8,
        "tank_hero_defense": 104.8
      },
      {
        "level": 23,
        "rss": {
          "food": 34000000,
          "iron": 100000000,
          "gold": 22000000
        },
        "time": "8d 09:12:52",
        "power": 83480,
        "tank_hero_march_size": 76,
        "tank_hero_hp": 27500,
        "tank_hero_attack": 547.6,
        "tank_hero_defense": 109.5
      },
      {
        "level": 24,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 27000000
        },
        "time": "11d 17:42:01",
        "power": 98260,
        "tank_hero_march_size": 79,
        "tank_hero_hp": 30000,
        "tank_hero_attack": 571.4,
        "tank_hero_defense": 114.3
      },
      {
        "level": 25,
        "rss": {
          "food": 72000000,
          "iron": 220000000,
          "gold": 46000000
        },
        "time": "16d 10:22:49",
        "power": 117400,
        "tank_hero_march_size": 82,
        "tank_hero_hp": 32500,
        "tank_hero_attack": 595.2,
        "tank_hero_defense": 119
      },
      {
        "level": 26,
        "rss": {
          "food": 100000000,
          "iron": 300000000,
          "gold": 65000000
        },
        "time": "23d 01:47:56",
        "power": 139860,
        "tank_hero_march_size": 85,
        "tank_hero_hp": 35000,
        "tank_hero_attack": 619,
        "tank_hero_defense": 123.8
      },
      {
        "level": 27,
        "rss": {
          "food": 130000000,
          "iron": 390000000,
          "gold": 84000000
        },
        "time": "32d 05:25:47",
        "power": 165940,
        "tank_hero_march_size": 88,
        "tank_hero_hp": 37500,
        "tank_hero_attack": 642.9,
        "tank_hero_defense": 128.6
      },
      {
        "level": 28,
        "rss": {
          "food": 180000000,
          "iron": 550000000,
          "gold": 120000000
        },
        "time": "45d 02:10:45",
        "power": 196220,
        "tank_hero_march_size": 92,
        "tank_hero_hp": 40000,
        "tank_hero_attack": 666.7,
        "tank_hero_defense": 133.3
      },
      {
        "level": 29,
        "rss": {
          "food": 260000000,
          "iron": 770000000,
          "gold": 170000000
        },
        "time": "58d 14:49:58",
        "power": 232400,
        "tank_hero_march_size": 96,
        "tank_hero_hp": 42500,
        "tank_hero_attack": 690.5,
        "tank_hero_defense": 138.1
      },
      {
        "level": 30,
        "rss": {
          "food": 360000000,
          "iron": 1100000000,
          "gold": 230000000
        },
        "time": "76d 05:39:38",
        "power": 275380,
        "tank_hero_march_size": 100,
        "tank_hero_hp": 45000,
        "tank_hero_attack": 714.3,
        "tank_hero_defense": 142.9
      },
      {
        "level": 31,
        "rss": {
          "food": 400000000,
          "iron": 1200000000,
          "gold": 250000000,
          "oil": 562500
        },
        "time": "83d 19:46:15",
        "power": 320300,
        "tank_hero_march_size": 103,
        "tank_hero_hp": 48000,
        "tank_hero_attack": 761.9,
        "tank_hero_defense": 152.4
      },
      {
        "level": 32,
        "rss": {
          "food": 440000000,
          "iron": 1300000000,
          "gold": 280000000,
          "oil": 900000
        },
        "time": "92d 04:56:53",
        "power": 367300,
        "tank_hero_march_size": 106,
        "tank_hero_hp": 51000,
        "tank_hero_attack": 809.5,
        "tank_hero_defense": 161.9
      },
      {
        "level": 33,
        "rss": {
          "food": 480000000,
          "iron": 1400000000,
          "gold": 310000000,
          "oil": 1530000
        },
        "time": "101d 10:14:34",
        "power": 416300,
        "tank_hero_march_size": 109,
        "tank_hero_hp": 54000,
        "tank_hero_attack": 857.1,
        "tank_hero_defense": 171.4
      },
      {
        "level": 34,
        "rss": {
          "food": 500000000,
          "iron": 1500000000,
          "gold": 320000000,
          "oil": 2754000
        },
        "time": "106d 11:57:18",
        "power": 466700,
        "tank_hero_march_size": 112,
        "tank_hero_hp": 57000,
        "tank_hero_attack": 904.8,
        "tank_hero_defense": 181
      },
      {
        "level": 35,
        "rss": {
          "food": 530000000,
          "iron": 1600000000,
          "gold": 340000000,
          "oil": 5508000
        },
        "time": "111d 19:45:10",
        "power": 518700,
        "tank_hero_march_size": 115,
        "tank_hero_hp": 60000,
        "tank_hero_attack": 952.4,
        "tank_hero_defense": 190.5
      }
    ]
  },
  {
    "id": "air-center",
    "name": "Air Center",
    "description": "Increase your overall aircraft hero stats with the air center. Upgrading this also gives you a larger march speed for the aircraft heroes.",
    "gameDescription": "Boosts Aircraft's advantage over Tank",
    "unlockLevels": [
      12
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 680,
        "aircraft_hero_march_size": 10,
        "aircraft_hero_hp": 500,
        "aircraft_hero_attack": 23.8,
        "aircraft_hero_defense": 4.7
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1360,
        "aircraft_hero_march_size": 13,
        "aircraft_hero_hp": 1000,
        "aircraft_hero_attack": 47.6,
        "aircraft_hero_defense": 9.5
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2040,
        "aircraft_hero_march_size": 16,
        "aircraft_hero_hp": 1500,
        "aircraft_hero_attack": 71.4,
        "aircraft_hero_defense": 14.3
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2720,
        "aircraft_hero_march_size": 19,
        "aircraft_hero_hp": 2000,
        "aircraft_hero_attack": 95.2,
        "aircraft_hero_defense": 19
      },
      {
        "level": 5,
        "rss": {
          "food": 10000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:17:33",
        "power": 3400,
        "aircraft_hero_march_size": 22,
        "aircraft_hero_hp": 2500,
        "aircraft_hero_attack": 119,
        "aircraft_hero_defense": 23.8
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 4080,
        "aircraft_hero_march_size": 25,
        "aircraft_hero_hp": 3000,
        "aircraft_hero_attack": 142.9,
        "aircraft_hero_defense": 28.6
      },
      {
        "level": 7,
        "rss": {
          "food": 61000,
          "iron": 180000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 4760,
        "aircraft_hero_march_size": 28,
        "aircraft_hero_hp": 3500,
        "aircraft_hero_attack": 166.7,
        "aircraft_hero_defense": 33.3
      },
      {
        "level": 8,
        "rss": {
          "food": 97000,
          "iron": 290000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 5440,
        "aircraft_hero_march_size": 31,
        "aircraft_hero_hp": 4000,
        "aircraft_hero_attack": 190.5,
        "aircraft_hero_defense": 38.1
      },
      {
        "level": 9,
        "rss": {
          "food": 160000,
          "iron": 470000,
          "gold": 100000
        },
        "time": "03:16:34",
        "power": 6420,
        "aircraft_hero_march_size": 34,
        "aircraft_hero_hp": 4500,
        "aircraft_hero_attack": 214.3,
        "aircraft_hero_defense": 42.2
      },
      {
        "level": 10,
        "rss": {
          "food": 190000,
          "iron": 560000,
          "gold": 120000
        },
        "time": "04:15:32",
        "power": 7400,
        "aircraft_hero_march_size": 37,
        "aircraft_hero_hp": 5000,
        "aircraft_hero_attack": 238.1,
        "aircraft_hero_defense": 47.6
      },
      {
        "level": 11,
        "rss": {
          "food": 470000,
          "iron": 1400000,
          "gold": 300000
        },
        "time": "05:32:12",
        "power": 8940,
        "aircraft_hero_march_size": 40,
        "aircraft_hero_hp": 6000,
        "aircraft_hero_attack": 261.9,
        "aircraft_hero_defense": 52.4
      },
      {
        "level": 12,
        "rss": {
          "food": 790000,
          "iron": 2400000,
          "gold": 510000
        },
        "time": "07:11:51",
        "power": 10980,
        "aircraft_hero_march_size": 43,
        "aircraft_hero_hp": 7000,
        "aircraft_hero_attack": 285.7,
        "aircraft_hero_defense": 57.1
      },
      {
        "level": 13,
        "rss": {
          "food": 870000,
          "iron": 2600000,
          "gold": 560000
        },
        "time": "09:21:24",
        "power": 13120,
        "aircraft_hero_march_size": 46,
        "aircraft_hero_hp": 8000,
        "aircraft_hero_attack": 309.5,
        "aircraft_hero_defense": 61.9
      },
      {
        "level": 14,
        "rss": {
          "food": 1200000,
          "iron": 3700000,
          "gold": 780000
        },
        "time": "12:09:49",
        "power": 15640,
        "aircraft_hero_march_size": 49,
        "aircraft_hero_hp": 9000,
        "aircraft_hero_attack": 333.3,
        "aircraft_hero_defense": 66.7
      },
      {
        "level": 15,
        "rss": {
          "food": 1700000,
          "iron": 5100000,
          "gold": 1100000
        },
        "time": "17:01:45",
        "power": 18660,
        "aircraft_hero_march_size": 52,
        "aircraft_hero_hp": 10000,
        "aircraft_hero_attack": 357.1,
        "aircraft_hero_defense": 71.4
      },
      {
        "level": 16,
        "rss": {
          "food": 3000000,
          "iron": 9100000,
          "gold": 1900000
        },
        "time": "23:50:27",
        "power": 22640,
        "aircraft_hero_march_size": 55,
        "aircraft_hero_hp": 12000,
        "aircraft_hero_attack": 381,
        "aircraft_hero_defense": 76.2
      },
      {
        "level": 17,
        "rss": {
          "food": 4000000,
          "iron": 12000000,
          "gold": 2500000
        },
        "time": "1d 09:22:37",
        "power": 27140,
        "aircraft_hero_march_size": 58,
        "aircraft_hero_hp": 14000,
        "aircraft_hero_attack": 404.8,
        "aircraft_hero_defense": 81
      },
      {
        "level": 18,
        "rss": {
          "food": 6900000,
          "iron": 21000000,
          "gold": 4400000
        },
        "time": "1d 22:43:40",
        "power": 33080,
        "aircraft_hero_march_size": 61,
        "aircraft_hero_hp": 16000,
        "aircraft_hero_attack": 428.6,
        "aircraft_hero_defense": 85.7
      },
      {
        "level": 19,
        "rss": {
          "food": 8300000,
          "iron": 25000000,
          "gold": 5300000
        },
        "time": "2d 17:25:07",
        "power": 39640,
        "aircraft_hero_march_size": 64,
        "aircraft_hero_hp": 18000,
        "aircraft_hero_attack": 452.4,
        "aircraft_hero_defense": 90.5
      },
      {
        "level": 20,
        "rss": {
          "food": 15000000,
          "iron": 45000000,
          "gold": 9600000
        },
        "time": "3d 19:35:10",
        "power": 48400,
        "aircraft_hero_march_size": 67,
        "aircraft_hero_hp": 20000,
        "aircraft_hero_attack": 476.2,
        "aircraft_hero_defense": 95.2
      },
      {
        "level": 21,
        "rss": {
          "food": 21000000,
          "iron": 63000000,
          "gold": 13000000
        },
        "time": "4d 23:03:43",
        "power": 58720,
        "aircraft_hero_march_size": 70,
        "aircraft_hero_hp": 22500,
        "aircraft_hero_attack": 500,
        "aircraft_hero_defense": 100
      },
      {
        "level": 22,
        "rss": {
          "food": 27000000,
          "iron": 82000000,
          "gold": 17000000
        },
        "time": "6d 10:46:49",
        "power": 70440,
        "aircraft_hero_march_size": 73,
        "aircraft_hero_hp": 25000,
        "aircraft_hero_attack": 523.8,
        "aircraft_hero_defense": 104.8
      },
      {
        "level": 23,
        "rss": {
          "food": 34000000,
          "iron": 100000000,
          "gold": 22000000
        },
        "time": "8d 09:12:52",
        "power": 83480,
        "aircraft_hero_march_size": 76,
        "aircraft_hero_hp": 27500,
        "aircraft_hero_attack": 547.6,
        "aircraft_hero_defense": 109.5
      },
      {
        "level": 24,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 27000000
        },
        "time": "11d 17:42:01",
        "power": 98260,
        "aircraft_hero_march_size": 79,
        "aircraft_hero_hp": 30000,
        "aircraft_hero_attack": 571.4,
        "aircraft_hero_defense": 114.3
      },
      {
        "level": 25,
        "rss": {
          "food": 72000000,
          "iron": 220000000,
          "gold": 46000000
        },
        "time": "16d 10:22:49",
        "power": 117400,
        "aircraft_hero_march_size": 82,
        "aircraft_hero_hp": 32500,
        "aircraft_hero_attack": 595.2,
        "aircraft_hero_defense": 119
      },
      {
        "level": 26,
        "rss": {
          "food": 100000000,
          "iron": 300000000,
          "gold": 65000000
        },
        "time": "23d 01:47:56",
        "power": 139860,
        "aircraft_hero_march_size": 85,
        "aircraft_hero_hp": 35000,
        "aircraft_hero_attack": 619,
        "aircraft_hero_defense": 123.8
      },
      {
        "level": 27,
        "rss": {
          "food": 130000000,
          "iron": 390000000,
          "gold": 84000000
        },
        "time": "32d 05:25:47",
        "power": 165940,
        "aircraft_hero_march_size": 88,
        "aircraft_hero_hp": 37500,
        "aircraft_hero_attack": 642.9,
        "aircraft_hero_defense": 128.6
      },
      {
        "level": 28,
        "rss": {
          "food": 180000000,
          "iron": 550000000,
          "gold": 120000000
        },
        "time": "45d 02:10:45",
        "power": 196220,
        "aircraft_hero_march_size": 92,
        "aircraft_hero_hp": 40000,
        "aircraft_hero_attack": 666.7,
        "aircraft_hero_defense": 133.3
      },
      {
        "level": 29,
        "rss": {
          "food": 260000000,
          "iron": 770000000,
          "gold": 170000000
        },
        "time": "58d 14:49:58",
        "power": 232400,
        "aircraft_hero_march_size": 96,
        "aircraft_hero_hp": 42500,
        "aircraft_hero_attack": 690.5,
        "aircraft_hero_defense": 138.1
      },
      {
        "level": 30,
        "rss": {
          "food": 360000000,
          "iron": 1100000000,
          "gold": 230000000
        },
        "time": "76d 05:39:38",
        "power": 275380,
        "aircraft_hero_march_size": 100,
        "aircraft_hero_hp": 45000,
        "aircraft_hero_attack": 714.3,
        "aircraft_hero_defense": 142.9
      },
      {
        "level": 31,
        "rss": {
          "food": 400000000,
          "iron": 1200000000,
          "gold": 250000000,
          "oil": 562500
        },
        "time": "83d 19:46:15",
        "power": 320300,
        "aircraft_hero_march_size": 103,
        "aircraft_hero_hp": 48000,
        "aircraft_hero_attack": 761.9,
        "aircraft_hero_defense": 152.4
      },
      {
        "level": 32,
        "rss": {
          "food": 440000000,
          "iron": 1300000000,
          "gold": 280000000,
          "oil": 900000
        },
        "time": "92d 04:56:53",
        "power": 367300,
        "aircraft_hero_march_size": 106,
        "aircraft_hero_hp": 51000,
        "aircraft_hero_attack": 809.5,
        "aircraft_hero_defense": 161.9
      },
      {
        "level": 33,
        "rss": {
          "food": 480000000,
          "iron": 1400000000,
          "gold": 310000000,
          "oil": 1530000
        },
        "time": "101d 10:14:34",
        "power": 416300,
        "aircraft_hero_march_size": 109,
        "aircraft_hero_hp": 54000,
        "aircraft_hero_attack": 857.1,
        "aircraft_hero_defense": 171.4
      },
      {
        "level": 34,
        "rss": {
          "food": 500000000,
          "iron": 1500000000,
          "gold": 320000000,
          "oil": 2754000
        },
        "time": "106d 11:57:18",
        "power": 466700,
        "aircraft_hero_march_size": 112,
        "aircraft_hero_hp": 57000,
        "aircraft_hero_attack": 904.8,
        "aircraft_hero_defense": 181
      },
      {
        "level": 35,
        "rss": {
          "food": 530000000,
          "iron": 1600000000,
          "gold": 340000000,
          "oil": 5508000
        },
        "time": "111d 19:45:10",
        "power": 518700,
        "aircraft_hero_march_size": 115,
        "aircraft_hero_hp": 60000,
        "aircraft_hero_attack": 952.4,
        "aircraft_hero_defense": 190.5
      }
    ]
  },
  {
    "id": "missile-center",
    "name": "Missile Center",
    "description": "Increase your overall missile hero stats with the missile center. Upgrading this also gives you a larger march speed for the missile heroes.",
    "gameDescription": "Boosts Missile Vehicle's advantage over Aircraft",
    "unlockLevels": [
      11
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 680,
        "missile_hero_march_size": 10,
        "missile_hero_hp": 500,
        "missile_hero_attack": 23.8,
        "missile_hero_defense": 4.7
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1360,
        "missile_hero_march_size": 13,
        "missile_hero_hp": 1000,
        "missile_hero_attack": 47.6,
        "missile_hero_defense": 9.5
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2040,
        "missile_hero_march_size": 16,
        "missile_hero_hp": 1500,
        "missile_hero_attack": 71.4,
        "missile_hero_defense": 14.3
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2720,
        "missile_hero_march_size": 19,
        "missile_hero_hp": 2000,
        "missile_hero_attack": 95.2,
        "missile_hero_defense": 19
      },
      {
        "level": 5,
        "rss": {
          "food": 10000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:17:33",
        "power": 3400,
        "missile_hero_march_size": 22,
        "missile_hero_hp": 2500,
        "missile_hero_attack": 119,
        "missile_hero_defense": 23.8
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 4080,
        "missile_hero_march_size": 25,
        "missile_hero_hp": 3000,
        "missile_hero_attack": 142.9,
        "missile_hero_defense": 28.6
      },
      {
        "level": 7,
        "rss": {
          "food": 61000,
          "iron": 180000,
          "gold": 0
        },
        "time": "01:10:12",
        "power": 4760,
        "missile_hero_march_size": 28,
        "missile_hero_hp": 3500,
        "missile_hero_attack": 166.7,
        "missile_hero_defense": 33.3
      },
      {
        "level": 8,
        "rss": {
          "food": 97000,
          "iron": 290000,
          "gold": 0
        },
        "time": "02:20:24",
        "power": 5440,
        "missile_hero_march_size": 31,
        "missile_hero_hp": 4000,
        "missile_hero_attack": 190.5,
        "missile_hero_defense": 38.1
      },
      {
        "level": 9,
        "rss": {
          "food": 160000,
          "iron": 470000,
          "gold": 100000
        },
        "time": "03:16:34",
        "power": 6420,
        "missile_hero_march_size": 34,
        "missile_hero_hp": 4500,
        "missile_hero_attack": 214.3,
        "missile_hero_defense": 42.2
      },
      {
        "level": 10,
        "rss": {
          "food": 190000,
          "iron": 560000,
          "gold": 120000
        },
        "time": "04:15:32",
        "power": 7400,
        "missile_hero_march_size": 37,
        "missile_hero_hp": 5000,
        "missile_hero_attack": 238.1,
        "missile_hero_defense": 47.6
      },
      {
        "level": 11,
        "rss": {
          "food": 470000,
          "iron": 1400000,
          "gold": 300000
        },
        "time": "05:32:12",
        "power": 8940,
        "missile_hero_march_size": 40,
        "missile_hero_hp": 6000,
        "missile_hero_attack": 261.9,
        "missile_hero_defense": 52.4
      },
      {
        "level": 12,
        "rss": {
          "food": 790000,
          "iron": 2400000,
          "gold": 510000
        },
        "time": "07:11:51",
        "power": 10980,
        "missile_hero_march_size": 43,
        "missile_hero_hp": 7000,
        "missile_hero_attack": 285.7,
        "missile_hero_defense": 57.1
      },
      {
        "level": 13,
        "rss": {
          "food": 870000,
          "iron": 2600000,
          "gold": 560000
        },
        "time": "09:21:24",
        "power": 13120,
        "missile_hero_march_size": 46,
        "missile_hero_hp": 8000,
        "missile_hero_attack": 309.5,
        "missile_hero_defense": 61.9
      },
      {
        "level": 14,
        "rss": {
          "food": 1200000,
          "iron": 3700000,
          "gold": 780000
        },
        "time": "12:09:49",
        "power": 15640,
        "missile_hero_march_size": 49,
        "missile_hero_hp": 9000,
        "missile_hero_attack": 333.3,
        "missile_hero_defense": 66.7
      },
      {
        "level": 15,
        "rss": {
          "food": 1700000,
          "iron": 5100000,
          "gold": 1100000
        },
        "time": "17:01:45",
        "power": 18660,
        "missile_hero_march_size": 52,
        "missile_hero_hp": 10000,
        "missile_hero_attack": 357.1,
        "missile_hero_defense": 71.4
      },
      {
        "level": 16,
        "rss": {
          "food": 3000000,
          "iron": 9100000,
          "gold": 1900000
        },
        "time": "23:50:27",
        "power": 22640,
        "missile_hero_march_size": 55,
        "missile_hero_hp": 12000,
        "missile_hero_attack": 381,
        "missile_hero_defense": 76.2
      },
      {
        "level": 17,
        "rss": {
          "food": 4000000,
          "iron": 12000000,
          "gold": 2500000
        },
        "time": "1d 09:22:37",
        "power": 27140,
        "missile_hero_march_size": 58,
        "missile_hero_hp": 14000,
        "missile_hero_attack": 404.8,
        "missile_hero_defense": 81
      },
      {
        "level": 18,
        "rss": {
          "food": 6900000,
          "iron": 21000000,
          "gold": 4400000
        },
        "time": "1d 22:43:40",
        "power": 33080,
        "missile_hero_march_size": 61,
        "missile_hero_hp": 16000,
        "missile_hero_attack": 428.6,
        "missile_hero_defense": 85.7
      },
      {
        "level": 19,
        "rss": {
          "food": 8300000,
          "iron": 25000000,
          "gold": 5300000
        },
        "time": "2d 17:25:07",
        "power": 39640,
        "missile_hero_march_size": 64,
        "missile_hero_hp": 18000,
        "missile_hero_attack": 452.4,
        "missile_hero_defense": 90.5
      },
      {
        "level": 20,
        "rss": {
          "food": 15000000,
          "iron": 45000000,
          "gold": 9600000
        },
        "time": "3d 19:35:10",
        "power": 48400,
        "missile_hero_march_size": 67,
        "missile_hero_hp": 20000,
        "missile_hero_attack": 476.2,
        "missile_hero_defense": 95.2
      },
      {
        "level": 21,
        "rss": {
          "food": 21000000,
          "iron": 63000000,
          "gold": 13000000
        },
        "time": "4d 23:03:43",
        "power": 58720,
        "missile_hero_march_size": 70,
        "missile_hero_hp": 22500,
        "missile_hero_attack": 500,
        "missile_hero_defense": 100
      },
      {
        "level": 22,
        "rss": {
          "food": 27000000,
          "iron": 82000000,
          "gold": 17000000
        },
        "time": "6d 10:46:49",
        "power": 70440,
        "missile_hero_march_size": 73,
        "missile_hero_hp": 25000,
        "missile_hero_attack": 523.8,
        "missile_hero_defense": 104.8
      },
      {
        "level": 23,
        "rss": {
          "food": 34000000,
          "iron": 100000000,
          "gold": 22000000
        },
        "time": "8d 09:12:52",
        "power": 83480,
        "missile_hero_march_size": 76,
        "missile_hero_hp": 27500,
        "missile_hero_attack": 547.6,
        "missile_hero_defense": 109.5
      },
      {
        "level": 24,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 27000000
        },
        "time": "11d 17:42:01",
        "power": 98260,
        "missile_hero_march_size": 79,
        "missile_hero_hp": 30000,
        "missile_hero_attack": 571.4,
        "missile_hero_defense": 114.3
      },
      {
        "level": 25,
        "rss": {
          "food": 72000000,
          "iron": 220000000,
          "gold": 46000000
        },
        "time": "16d 10:22:49",
        "power": 117400,
        "missile_hero_march_size": 82,
        "missile_hero_hp": 32500,
        "missile_hero_attack": 595.2,
        "missile_hero_defense": 119
      },
      {
        "level": 26,
        "rss": {
          "food": 100000000,
          "iron": 300000000,
          "gold": 65000000
        },
        "time": "23d 01:47:56",
        "power": 139860,
        "missile_hero_march_size": 85,
        "missile_hero_hp": 35000,
        "missile_hero_attack": 619,
        "missile_hero_defense": 123.8
      },
      {
        "level": 27,
        "rss": {
          "food": 130000000,
          "iron": 390000000,
          "gold": 84000000
        },
        "time": "32d 05:25:47",
        "power": 165940,
        "missile_hero_march_size": 88,
        "missile_hero_hp": 37500,
        "missile_hero_attack": 642.9,
        "missile_hero_defense": 128.6
      },
      {
        "level": 28,
        "rss": {
          "food": 180000000,
          "iron": 550000000,
          "gold": 120000000
        },
        "time": "45d 02:10:45",
        "power": 196220,
        "missile_hero_march_size": 92,
        "missile_hero_hp": 40000,
        "missile_hero_attack": 666.7,
        "missile_hero_defense": 133.3
      },
      {
        "level": 29,
        "rss": {
          "food": 260000000,
          "iron": 770000000,
          "gold": 170000000
        },
        "time": "58d 14:49:58",
        "power": 232400,
        "missile_hero_march_size": 96,
        "missile_hero_hp": 42500,
        "missile_hero_attack": 690.5,
        "missile_hero_defense": 138.1
      },
      {
        "level": 30,
        "rss": {
          "food": 360000000,
          "iron": 1100000000,
          "gold": 230000000
        },
        "time": "76d 05:39:38",
        "power": 275380,
        "missile_hero_march_size": 100,
        "missile_hero_hp": 45000,
        "missile_hero_attack": 714.3,
        "missile_hero_defense": 142.9
      },
      {
        "level": 31,
        "rss": {
          "food": 400000000,
          "iron": 1200000000,
          "gold": 250000000,
          "oil": 562500
        },
        "time": "83d 19:46:15",
        "power": 320300,
        "missile_hero_march_size": 103,
        "missile_hero_hp": 48000,
        "missile_hero_attack": 761.9,
        "missile_hero_defense": 152.4
      },
      {
        "level": 32,
        "rss": {
          "food": 440000000,
          "iron": 1300000000,
          "gold": 280000000,
          "oil": 900000
        },
        "time": "92d 04:56:53",
        "power": 367300,
        "missile_hero_march_size": 106,
        "missile_hero_hp": 51000,
        "missile_hero_attack": 809.5,
        "missile_hero_defense": 161.9
      },
      {
        "level": 33,
        "rss": {
          "food": 480000000,
          "iron": 1400000000,
          "gold": 310000000,
          "oil": 1530000
        },
        "time": "101d 10:14:34",
        "power": 416300,
        "missile_hero_march_size": 109,
        "missile_hero_hp": 54000,
        "missile_hero_attack": 857.1,
        "missile_hero_defense": 171.4
      },
      {
        "level": 34,
        "rss": {
          "food": 500000000,
          "iron": 1500000000,
          "gold": 320000000,
          "oil": 2754000
        },
        "time": "106d 11:57:18",
        "power": 466700,
        "missile_hero_march_size": 112,
        "missile_hero_hp": 57000,
        "missile_hero_attack": 904.8,
        "missile_hero_defense": 181
      },
      {
        "level": 35,
        "rss": {
          "food": 530000000,
          "iron": 1600000000,
          "gold": 340000000,
          "oil": 5508000
        },
        "time": "111d 19:45:10",
        "power": 518700,
        "missile_hero_march_size": 115,
        "missile_hero_hp": 60000,
        "missile_hero_attack": 952.4,
        "missile_hero_defense": 190.5
      }
    ]
  },
  {
    "id": "wall",
    "name": "Wall",
    "description": "The wall defines how quickly your base gets damaged when on fire and how quickly it can restore to full health. Higher levels also reduce the casualty rate of troops when breached.",
    "gameDescription": "Deploy defense troops",
    "unlockLevels": [
      0
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 0,
          "iron": 0,
          "gold": 0
        },
        "time": "0",
        "power": 600,
        "slower_durability_loss_when_burning": "1%",
        "faster_durability_restoration": "1%",
        "reduce_unit_losses_when_breached": null,
        "reduced_unit_casualty_in_pvp": null
      },
      {
        "level": 2,
        "rss": {
          "food": 23,
          "iron": 68,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 1200,
        "slower_durability_loss_when_burning": "2%",
        "faster_durability_restoration": "2%"
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1800,
        "slower_durability_loss_when_burning": "3%",
        "faster_durability_restoration": "3%"
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2400,
        "slower_durability_loss_when_burning": "4%",
        "faster_durability_restoration": "4%"
      },
      {
        "level": 5,
        "rss": {
          "food": 6800,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3000,
        "slower_durability_loss_when_burning": "5%",
        "faster_durability_restoration": "5%"
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06",
        "power": 3600,
        "slower_durability_loss_when_burning": "6%",
        "faster_durability_restoration": "6%"
      },
      {
        "level": 7,
        "rss": {
          "food": 81000,
          "iron": 240000,
          "gold": 0
        },
        "time": "01:33:36",
        "power": 4200,
        "slower_durability_loss_when_burning": "7%",
        "faster_durability_restoration": "7%"
      },
      {
        "level": 8,
        "rss": {
          "food": 130000,
          "iron": 390000,
          "gold": 0
        },
        "time": "03:07:12",
        "power": 5000,
        "slower_durability_loss_when_burning": "8%",
        "faster_durability_restoration": "8%"
      },
      {
        "level": 9,
        "rss": {
          "food": 210000,
          "iron": 620000,
          "gold": 130000
        },
        "time": "04:22:05",
        "power": 6100,
        "slower_durability_loss_when_burning": "9%",
        "faster_durability_restoration": "9%"
      },
      {
        "level": 10,
        "rss": {
          "food": 250000,
          "iron": 750000,
          "gold": 160000
        },
        "time": "05:40:43",
        "power": 7300,
        "slower_durability_loss_when_burning": "10%",
        "faster_durability_restoration": "10%"
      },
      {
        "level": 11,
        "rss": {
          "food": 620000,
          "iron": 1900000,
          "gold": 400000
        },
        "time": "07:22:55",
        "power": 9100,
        "slower_durability_loss_when_burning": "11%",
        "faster_durability_restoration": "11%"
      },
      {
        "level": 12,
        "rss": {
          "food": 1100000,
          "iron": 3200000,
          "gold": 680000
        },
        "time": "09:35:48",
        "power": 11500,
        "slower_durability_loss_when_burning": "12%",
        "faster_durability_restoration": "12%"
      },
      {
        "level": 13,
        "rss": {
          "food": 1200000,
          "iron": 3500000,
          "gold": 740000
        },
        "time": "12:28:32",
        "power": 14000,
        "slower_durability_loss_when_burning": "13%",
        "faster_durability_restoration": "13%"
      },
      {
        "level": 14,
        "rss": {
          "food": 1600000,
          "iron": 4900000,
          "gold": 1000000
        },
        "time": "16:13:06",
        "power": 16900,
        "slower_durability_loss_when_burning": "14%",
        "faster_durability_restoration": "14%"
      },
      {
        "level": 15,
        "rss": {
          "food": 2300000,
          "iron": 6800000,
          "gold": 1500000
        },
        "time": "22:42:20",
        "power": 20400,
        "slower_durability_loss_when_burning": "15%",
        "faster_durability_restoration": "15%"
      },
      {
        "level": 16,
        "rss": {
          "food": 4100000,
          "iron": 12000000,
          "gold": 2600000
        },
        "time": "01d 07:47:15",
        "power": 25000,
        "slower_durability_loss_when_burning": "16%",
        "faster_durability_restoration": "16%"
      },
      {
        "level": 17,
        "rss": {
          "food": 5300000,
          "iron": 16000000,
          "gold": 3400000
        },
        "time": "01d 20:30:09",
        "power": 30200,
        "slower_durability_loss_when_burning": "17%",
        "faster_durability_restoration": "17%"
      },
      {
        "level": 18,
        "rss": {
          "food": 9200000,
          "iron": 28000000,
          "gold": 5900000
        },
        "time": "02d 14:18:13",
        "power": 37100,
        "slower_durability_loss_when_burning": "18%",
        "faster_durability_restoration": "18%"
      },
      {
        "level": 19,
        "rss": {
          "food": 11000000,
          "iron": 33000000,
          "gold": 7100000
        },
        "time": "03d 15:13:29",
        "power": 44600,
        "slower_durability_loss_when_burning": "19%",
        "faster_durability_restoration": "19%"
      },
      {
        "level": 20,
        "rss": {
          "food": 20000000,
          "iron": 60000000,
          "gold": 13000000
        },
        "time": "05d 02:06:53",
        "power": 54700,
        "slower_durability_loss_when_burning": "20%",
        "faster_durability_restoration": "20%"
      },
      {
        "level": 21,
        "rss": {
          "food": 28000000,
          "iron": 84000000,
          "gold": 18000000
        },
        "time": "06d 14:44:57",
        "power": 66700,
        "slower_durability_loss_when_burning": "21%",
        "faster_durability_restoration": "21%"
      },
      {
        "level": 22,
        "rss": {
          "food": 36000000,
          "iron": 110000000,
          "gold": 23000000
        },
        "time": "08d 14:22:26",
        "power": 80300,
        "slower_durability_loss_when_burning": "22%",
        "faster_durability_restoration": "22%"
      },
      {
        "level": 23,
        "rss": {
          "food": 45000000,
          "iron": 140000000,
          "gold": 29000000
        },
        "time": "11d 04:17:09",
        "power": 95600,
        "slower_durability_loss_when_burning": "23%",
        "faster_durability_restoration": "23%"
      },
      {
        "level": 24,
        "rss": {
          "food": 57000000,
          "iron": 170000000,
          "gold": 36000000
        },
        "time": "15d 15:36:01",
        "power": 112600,
        "slower_durability_loss_when_burning": "24%",
        "faster_durability_restoration": "24%"
      },
      {
        "level": 25,
        "rss": {
          "food": 96000000,
          "iron": 290000000,
          "gold": 62000000
        },
        "time": "21d 21:50:25",
        "power": 134800,
        "slower_durability_loss_when_burning": "25%",
        "faster_durability_restoration": "25%"
      },
      {
        "level": 26,
        "rss": {
          "food": 130000000,
          "iron": 400000000,
          "gold": 86000000
        },
        "time": "30d 16:10:35",
        "power": 160800,
        "slower_durability_loss_when_burning": "26%",
        "faster_durability_restoration": "26%"
      },
      {
        "level": 27,
        "rss": {
          "food": 180000000,
          "iron": 530000000,
          "gold": 110000000
        },
        "time": "42d 22:38:49",
        "power": 190700,
        "slower_durability_loss_when_burning": "27%",
        "faster_durability_restoration": "27%"
      },
      {
        "level": 28,
        "rss": {
          "food": 250000000,
          "iron": 740000000,
          "gold": 160000000
        },
        "time": "60d 02:54:20",
        "power": 226200,
        "slower_durability_loss_when_burning": "28%",
        "faster_durability_restoration": "28%"
      },
      {
        "level": 29,
        "rss": {
          "food": 340000000,
          "iron": 1000000000,
          "gold": 220000000
        },
        "time": "78d 03:46:37",
        "power": 267600,
        "slower_durability_loss_when_burning": "29%",
        "faster_durability_restoration": "29%"
      },
      {
        "level": 30,
        "rss": {
          "food": 480000000,
          "iron": 1400000000,
          "gold": 310000000
        },
        "time": "101d 14:30:37",
        "power": 316600,
        "slower_durability_loss_when_burning": "30%",
        "faster_durability_restoration": "30%"
      },
      {
        "level": 31,
        "rss": {
          "food": 530000000,
          "iron": 1600000000,
          "gold": 340000000,
          "oil": 675000
        },
        "time": "111d 18:21:40",
        "power": 368600,
        "slower_durability_loss_when_burning": "31%",
        "faster_durability_restoration": "31%",
        "reduce_unit_losses_when_breached": "2%",
        "reduced_unit_casualty_in_pvp": "7%"
      },
      {
        "level": 32,
        "rss": {
          "food": 580000000,
          "iron": 1700000000,
          "gold": 370000000,
          "oil": 1080000
        },
        "time": "122d 22:35:50",
        "power": 422500,
        "slower_durability_loss_when_burning": "32%",
        "faster_durability_restoration": "32%",
        "reduce_unit_losses_when_breached": "4%",
        "reduced_unit_casualty_in_pvp": "9%"
      },
      {
        "level": 33,
        "rss": {
          "food": 640000000,
          "iron": 1900000000,
          "gold": 410000000,
          "oil": 1836000
        },
        "time": "135d 05:39:25",
        "power": 479300,
        "slower_durability_loss_when_burning": "33%",
        "faster_durability_restoration": "33%",
        "reduce_unit_losses_when_breached": "6%",
        "reduced_unit_casualty_in_pvp": "11%"
      },
      {
        "level": 34,
        "rss": {
          "food": 673000000,
          "iron": 2000000000,
          "gold": 430000000,
          "oil": 3304800
        },
        "time": "141d 23:56:23",
        "power": 537500,
        "slower_durability_loss_when_burning": "34%",
        "faster_durability_restoration": "34%",
        "reduce_unit_losses_when_breached": "8%",
        "reduced_unit_casualty_in_pvp": "13%"
      },
      {
        "level": 35,
        "rss": {
          "food": 710000000,
          "iron": 2100000000,
          "gold": 450000000,
          "oil": 6609600
        },
        "time": "149d 02:20:13",
        "power": 597200,
        "slower_durability_loss_when_burning": "35%",
        "faster_durability_restoration": "35%",
        "reduce_unit_losses_when_breached": "10%",
        "reduced_unit_casualty_in_pvp": "15%"
      }
    ]
  },
  {
    "id": "gold-mine",
    "name": "Gold Mine",
    "description": "Produces gold for you. Higher levels increase gold production rate.",
    "gameDescription": "For Mining Gold",
    "unlockLevels": [
      1,
      1,
      17
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 600,
        "coin_output_per_hour": 720
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "0",
        "power": 1200,
        "coin_output_per_hour": 1440
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "0",
        "power": 1800,
        "coin_output_per_hour": 2160
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "0",
        "power": 2400,
        "coin_output_per_hour": 2880
      },
      {
        "level": 5,
        "rss": {
          "food": 3400,
          "iron": 3400,
          "gold": 0
        },
        "time": "0",
        "power": 3000,
        "coin_output_per_hour": 3600
      },
      {
        "level": 6,
        "rss": {
          "food": 10000,
          "iron": 10000,
          "gold": 0
        },
        "time": "0",
        "power": 3600,
        "coin_output_per_hour": 4320
      },
      {
        "level": 7,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "coin_output_per_hour": 5040
      },
      {
        "level": 8,
        "rss": {
          "food": 32000,
          "iron": 32000,
          "gold": 0
        },
        "time": "0",
        "power": 4800,
        "coin_output_per_hour": 5760
      },
      {
        "level": 9,
        "rss": {
          "food": 52000,
          "iron": 52000,
          "gold": 17000
        },
        "time": "0",
        "power": 5400,
        "coin_output_per_hour": 6480
      },
      {
        "level": 10,
        "rss": {
          "food": 62000,
          "iron": 62000,
          "gold": 20000
        },
        "time": "0",
        "power": 6000,
        "coin_output_per_hour": 7200
      },
      {
        "level": 11,
        "rss": {
          "food": 160000,
          "iron": 160000,
          "gold": 50000
        },
        "time": "0",
        "power": 6700,
        "coin_output_per_hour": 7920
      },
      {
        "level": 12,
        "rss": {
          "food": 260000,
          "iron": 260000,
          "gold": 85000
        },
        "time": "0",
        "power": 7600,
        "coin_output_per_hour": 8640
      },
      {
        "level": 13,
        "rss": {
          "food": 290000,
          "iron": 290000,
          "gold": 93000
        },
        "time": "0",
        "power": 8500,
        "coin_output_per_hour": 9360
      },
      {
        "level": 14,
        "rss": {
          "food": 410000,
          "iron": 410000,
          "gold": 130000
        },
        "time": "0",
        "power": 9600,
        "coin_output_per_hour": 10080
      },
      {
        "level": 15,
        "rss": {
          "food": 570000,
          "iron": 570000,
          "gold": 180000
        },
        "time": "0",
        "power": 10800,
        "coin_output_per_hour": 10800
      },
      {
        "level": 16,
        "rss": {
          "food": 1000000,
          "iron": 1000000,
          "gold": 320000
        },
        "time": "0",
        "power": 12400,
        "coin_output_per_hour": 11520
      },
      {
        "level": 17,
        "rss": {
          "food": 1300000,
          "iron": 1300000,
          "gold": 420000
        },
        "time": "0",
        "power": 14300,
        "coin_output_per_hour": 12240
      },
      {
        "level": 18,
        "rss": {
          "food": 2300000,
          "iron": 2300000,
          "gold": 740000
        },
        "time": "0",
        "power": 16800,
        "coin_output_per_hour": 12960
      },
      {
        "level": 19,
        "rss": {
          "food": 2800000,
          "iron": 2800000,
          "gold": 890000
        },
        "time": "0",
        "power": 19500,
        "coin_output_per_hour": 13680
      },
      {
        "level": 20,
        "rss": {
          "food": 5000000,
          "iron": 5000000,
          "gold": 1600000
        },
        "time": "0",
        "power": 23100,
        "coin_output_per_hour": 14400
      },
      {
        "level": 21,
        "rss": {
          "food": 7000000,
          "iron": 7000000,
          "gold": 2200000
        },
        "time": "0",
        "power": 27400,
        "coin_output_per_hour": 15120
      },
      {
        "level": 22,
        "rss": {
          "food": 9100000,
          "iron": 9100000,
          "gold": 2900000
        },
        "time": "0",
        "power": 32200,
        "coin_output_per_hour": 15840
      },
      {
        "level": 23,
        "rss": {
          "food": 11000000,
          "iron": 11000000,
          "gold": 3600000
        },
        "time": "0",
        "power": 37500,
        "coin_output_per_hour": 16560
      },
      {
        "level": 24,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 4500000
        },
        "time": "0",
        "power": 43500,
        "coin_output_per_hour": 17280
      },
      {
        "level": 25,
        "rss": {
          "food": 24000000,
          "iron": 24000000,
          "gold": 7700000
        },
        "time": "2d 17:43:49",
        "power": 51300,
        "coin_output_per_hour": 18000
      },
      {
        "level": 26,
        "rss": {
          "food": 34000000,
          "iron": 34000000,
          "gold": 11000000
        },
        "time": "3d 20:01:20",
        "power": 60600,
        "coin_output_per_hour": 18720
      },
      {
        "level": 27,
        "rss": {
          "food": 44000000,
          "iron": 44000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 71200,
        "coin_output_per_hour": 19440
      },
      {
        "level": 28,
        "rss": {
          "food": 61000000,
          "iron": 61000000,
          "gold": 20000000
        },
        "time": "0",
        "power": 83700,
        "coin_output_per_hour": 20160
      },
      {
        "level": 29,
        "rss": {
          "food": 86000000,
          "iron": 86000000,
          "gold": 28000000
        },
        "time": "0",
        "power": 98500,
        "coin_output_per_hour": 20880
      },
      {
        "level": 30,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 39000000
        },
        "time": "0",
        "power": 116000,
        "coin_output_per_hour": 21600
      }
    ]
  },
  {
    "id": "smelter",
    "name": "Smelter",
    "description": "Generates ore for upgrading your hero gear. Higher levels increase ore production rate.",
    "gameDescription": "Generates Upgrade Ore",
    "unlockLevels": [
      6,
      11
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 700,
        "upgrade_ore_output_per_hour": 2
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "0",
        "power": 1400,
        "upgrade_ore_output_per_hour": 4
      },
      {
        "level": 3,
        "rss": {
          "food": 700,
          "iron": 700,
          "gold": 0
        },
        "time": "0",
        "power": 2100,
        "upgrade_ore_output_per_hour": 6
      },
      {
        "level": 4,
        "rss": {
          "food": 1800,
          "iron": 1800,
          "gold": 0
        },
        "time": "0",
        "power": 2800,
        "upgrade_ore_output_per_hour": 8
      },
      {
        "level": 5,
        "rss": {
          "food": 6700,
          "iron": 6700,
          "gold": 0
        },
        "time": "0",
        "power": 3500,
        "upgrade_ore_output_per_hour": 10
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "0",
        "power": 4200,
        "upgrade_ore_output_per_hour": 12
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "0",
        "power": 4900,
        "upgrade_ore_output_per_hour": 14
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "0",
        "power": 5600,
        "upgrade_ore_output_per_hour": 16
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "0",
        "power": 6300,
        "upgrade_ore_output_per_hour": 18
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "0",
        "power": 7000,
        "upgrade_ore_output_per_hour": 20
      },
      {
        "level": 11,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 160000
        },
        "time": "0",
        "power": 8000,
        "upgrade_ore_output_per_hour": 22
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "0",
        "power": 9300,
        "upgrade_ore_output_per_hour": 24
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "0",
        "power": 10600,
        "upgrade_ore_output_per_hour": 26
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "0",
        "power": 12200,
        "upgrade_ore_output_per_hour": 28
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "0",
        "power": 14000,
        "upgrade_ore_output_per_hour": 30
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "0",
        "power": 16400,
        "upgrade_ore_output_per_hour": 32
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "0",
        "power": 19200,
        "upgrade_ore_output_per_hour": 34
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "0",
        "power": 22800,
        "upgrade_ore_output_per_hour": 36
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "0",
        "power": 26800,
        "upgrade_ore_output_per_hour": 38
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "0",
        "power": 32100,
        "upgrade_ore_output_per_hour": 40
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "0",
        "power": 38400,
        "upgrade_ore_output_per_hour": 42
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "0",
        "power": 45600,
        "upgrade_ore_output_per_hour": 44
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "0",
        "power": 53700,
        "upgrade_ore_output_per_hour": 46
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 62700,
        "upgrade_ore_output_per_hour": 48
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "0",
        "power": 74300,
        "upgrade_ore_output_per_hour": 50
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "7d 16:02:39",
        "power": 88000,
        "upgrade_ore_output_per_hour": 52
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "0",
        "power": 103700,
        "upgrade_ore_output_per_hour": 54
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "0",
        "power": 122100,
        "upgrade_ore_output_per_hour": 56
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "0",
        "power": 144000,
        "upgrade_ore_output_per_hour": 58
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 240000000,
          "gold": 120000000
        },
        "time": "0",
        "power": 170100,
        "upgrade_ore_output_per_hour": 60
      },
      {
        "level": 31,
        "rss": {
          "food": 290000000,
          "iron": 290000000,
          "gold": 140000000
        },
        "time": "30d 17:38:58",
        "power": 198700,
        "upgrade_ore_output_per_hour": 62
      },
      {
        "level": 32,
        "rss": {
          "food": 350000000,
          "iron": 350000000,
          "gold": 170000000
        },
        "time": "36d 21:10:45",
        "power": 230100,
        "upgrade_ore_output_per_hour": 64
      },
      {
        "level": 33,
        "rss": {
          "food": 420000000,
          "iron": 420000000,
          "gold": 200000000
        },
        "time": "43d 22:50:19",
        "power": 264400,
        "upgrade_ore_output_per_hour": 66
      },
      {
        "level": 34,
        "rss": {
          "food": 470000000,
          "iron": 470000000,
          "gold": 230000000
        },
        "time": "49d 16:46:45",
        "power": 300800,
        "upgrade_ore_output_per_hour": 68
      },
      {
        "level": 35,
        "rss": {
          "food": 530000000,
          "iron": 530000000,
          "gold": 250000000
        },
        "time": "55d 21:52:35",
        "power": 339300,
        "upgrade_ore_output_per_hour": 70
      }
    ]
  },
  {
    "id": "material-workshop",
    "name": "Material Workshop",
    "description": "Produces screws which can be combined into other materials in your gear factory. Higher levels increase screw production rate.",
    "gameDescription": "Produces Gear crafting materials",
    "unlockLevels": [
      11
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 700,
        "screw_output_per_hour": 4
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "0",
        "power": 1400,
        "screw_output_per_hour": 6
      },
      {
        "level": 3,
        "rss": {
          "food": 700,
          "iron": 700,
          "gold": 0
        },
        "time": "0",
        "power": 2100,
        "screw_output_per_hour": 10
      },
      {
        "level": 4,
        "rss": {
          "food": 1800,
          "iron": 1800,
          "gold": 0
        },
        "time": "0",
        "power": 2800,
        "screw_output_per_hour": 12
      },
      {
        "level": 5,
        "rss": {
          "food": 6700,
          "iron": 6700,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3500,
        "screw_output_per_hour": 16
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "screw_output_per_hour": 18
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4900,
        "screw_output_per_hour": 22
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "0",
        "power": 5600,
        "screw_output_per_hour": 24
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "0",
        "power": 6300,
        "screw_output_per_hour": 28
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "0",
        "power": 7000,
        "screw_output_per_hour": 30
      },
      {
        "level": 11,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 160000
        },
        "time": "0",
        "power": 8000,
        "screw_output_per_hour": 34
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "0",
        "power": 9300,
        "screw_output_per_hour": 36
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "0",
        "power": 10600,
        "screw_output_per_hour": 40
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "0",
        "power": 12200,
        "screw_output_per_hour": 42
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "0",
        "power": 14000,
        "screw_output_per_hour": 46
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "0",
        "power": 16400,
        "screw_output_per_hour": 48
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "0",
        "power": 19200,
        "screw_output_per_hour": 52
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "0",
        "power": 22800,
        "screw_output_per_hour": 54
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "0",
        "power": 26800,
        "screw_output_per_hour": 58
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "1d 06:31:44",
        "power": 32100,
        "screw_output_per_hour": 60
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "1d 15:41:15",
        "power": 38400,
        "screw_output_per_hour": 64
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "0",
        "power": 45600,
        "screw_output_per_hour": 66
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "0",
        "power": 53700,
        "screw_output_per_hour": 70
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 62700,
        "screw_output_per_hour": 72
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "0",
        "power": 74300,
        "screw_output_per_hour": 76
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "0",
        "power": 88000,
        "screw_output_per_hour": 78
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "0",
        "power": 103700,
        "screw_output_per_hour": 82
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "0",
        "power": 122100,
        "screw_output_per_hour": 84
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "0",
        "power": 144000,
        "screw_output_per_hour": 88
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 240000000,
          "gold": 120000000
        },
        "time": "0",
        "power": 170100,
        "screw_output_per_hour": 90
      }
    ]
  },
  {
    "id": "component-factory",
    "name": "Component Factory",
    "description": "Produces drone components to upgrade your drone equipment. Higher levels increase component production rate.",
    "gameDescription": "Produces Lv. 1 Drone Component Chest",
    "unlockLevels": [
      15
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 700,
        "component_production_time": "4h"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1400,
        "component_production_time": "3h 58m"
      },
      {
        "level": 3,
        "rss": {
          "food": 700,
          "iron": 700,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "component_production_time": "3h 56m"
      },
      {
        "level": 4,
        "rss": {
          "food": 1800,
          "iron": 1800,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "component_production_time": "3h 54m"
      },
      {
        "level": 5,
        "rss": {
          "food": 6700,
          "iron": 6700,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3500,
        "component_production_time": "3h 52m"
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "component_production_time": "3h 50m"
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4900,
        "component_production_time": "3h 48m"
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 5600,
        "component_production_time": "3h 46m"
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "01:05:32",
        "power": 6300,
        "component_production_time": "3h 44m"
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "01:25:11",
        "power": 7000,
        "component_production_time": "3h 42m"
      },
      {
        "level": 11,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 160000
        },
        "time": "01:50:44",
        "power": 8000,
        "component_production_time": "3h 40m"
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "02:23:57",
        "power": 9300,
        "component_production_time": "3h 38m"
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "03:07:08",
        "power": 10600,
        "component_production_time": "3h 36m"
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "04:03:17",
        "power": 12200,
        "component_production_time": "3h 34m"
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "05:40:35",
        "power": 14000,
        "component_production_time": "3h 32m"
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "07:57:09",
        "power": 16400,
        "component_production_time": "3h 30m"
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "11:07:33",
        "power": 19200,
        "component_production_time": "3h 28m"
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "15:34:34",
        "power": 22800,
        "component_production_time": "3h 26m"
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "21:48:23",
        "power": 26800,
        "component_production_time": "3h 24m"
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "1d 06:31:44",
        "power": 32100,
        "component_production_time": "3h 22m"
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "1d 15:41:15",
        "power": 38400,
        "component_production_time": "3h 20m"
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "2d 03:46:09",
        "power": 45600,
        "component_production_time": "3h 18m"
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "2d 19:28:49",
        "power": 53700,
        "component_production_time": "3h 16m"
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "3d 21:54:01",
        "power": 62700,
        "component_production_time": "3h 14m"
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "5d 11:21:17",
        "power": 74300,
        "component_production_time": "3h 12m"
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "7d 16:02:39",
        "power": 88000,
        "component_production_time": "3h 10m"
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "10d 16:13:03",
        "power": 103700,
        "component_production_time": "3h 8m"
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "15d 00:50:15",
        "power": 122100,
        "component_production_time": "3h 6m"
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "19d 13:16:40",
        "power": 144000,
        "component_production_time": "3h 4m"
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 240000000,
          "gold": 120000000
        },
        "time": "25d 09:51:00",
        "power": 170100,
        "component_production_time": "3h 2m"
      },
      {
        "level": 31,
        "rss": {
          "food": 290000000,
          "iron": 290000000,
          "gold": 140000000
        },
        "time": "30d 17:38:58",
        "power": 198700,
        "component_production_time": "3h 0m"
      },
      {
        "level": 32,
        "rss": {
          "food": 350000000,
          "iron": 350000000,
          "gold": 170000000
        },
        "time": "36d 21:10:45",
        "power": 230100,
        "component_production_time": "2h 58m"
      },
      {
        "level": 33,
        "rss": {
          "food": 420000000,
          "iron": 420000000,
          "gold": 200000000
        },
        "time": "43d 22:50:19",
        "power": 264400,
        "component_production_time": "2h 56m"
      },
      {
        "level": 34,
        "rss": {
          "food": 443900000,
          "iron": 443900000,
          "gold": 217200000
        },
        "time": "49d 16:46:45",
        "power": 300800,
        "component_production_time": "2h 54m"
      },
      {
        "level": 35,
        "rss": {
          "food": 500500000,
          "iron": 500500000,
          "gold": 235000000
        },
        "time": "55d 21:52:35",
        "power": 339300,
        "component_production_time": "2h 52m"
      }
    ]
  },
  {
    "id": "builders-hut",
    "name": "Builder's Hut",
    "description": "A cosy home for your builders. Higher levels increase the default time reduction for building upgrades.",
    "gameDescription": "Extends free construction time",
    "unlockLevels": [
      2
    ],
    "specialThanks": "Thanks to #227 BADMAN for providing data for level 30+",
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 500,
        "free_speedup_time": "0s"
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1000,
        "free_speedup_time": "10s"
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1500,
        "free_speedup_time": "20s"
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2000,
        "free_speedup_time": "30s"
      },
      {
        "level": 5,
        "rss": {
          "food": 6800,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 2500,
        "free_speedup_time": "1m"
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 61000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 3000,
        "free_speedup_time": "1m 30s"
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 120000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 3500,
        "free_speedup_time": "2m"
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 190000,
          "gold": 0
        },
        "time": "01:33:36",
        "power": 4100,
        "free_speedup_time": "3m"
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 310000,
          "gold": 33000
        },
        "time": "02:11:03",
        "power": 4800,
        "free_speedup_time": "4m"
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 370000,
          "gold": 40000
        },
        "time": "02:50:22",
        "power": 5600,
        "free_speedup_time": "5m"
      },
      {
        "level": 11,
        "rss": {
          "food": 310000,
          "iron": 930000,
          "gold": 100000
        },
        "time": "03:41:28",
        "power": 6800,
        "free_speedup_time": "6m"
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 1600000,
          "gold": 170000
        },
        "time": "04:47:54",
        "power": 8400,
        "free_speedup_time": "7m"
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 1700000,
          "gold": 190000
        },
        "time": "06:14:16",
        "power": 10100,
        "free_speedup_time": "8m"
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 2400000,
          "gold": 260000
        },
        "time": "08:06:33",
        "power": 12100,
        "free_speedup_time": "9m"
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 3400000,
          "gold": 360000
        },
        "time": "11:21:10",
        "power": 14400,
        "free_speedup_time": "10m"
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 6100000,
          "gold": 650000
        },
        "time": "15:53:38",
        "power": 17500,
        "free_speedup_time": "11m"
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 7900000,
          "gold": 840000
        },
        "time": "22:15:05",
        "power": 21000,
        "free_speedup_time": "12m"
      },
      {
        "level": 18,
        "rss": {
          "food": 4300000,
          "iron": 13200000,
          "gold": 1400000
        },
        "time": "1d 07:09:07",
        "power": 25600,
        "free_speedup_time": "13m"
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 17000000,
          "gold": 1800000
        },
        "time": "1d 19:36:45",
        "power": 30700,
        "free_speedup_time": "14m"
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 30000000,
          "gold": 3200000
        },
        "time": "2d 13:03:27",
        "power": 37500,
        "free_speedup_time": "15m"
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 42000000,
          "gold": 4500000
        },
        "time": "3d 07:22:29",
        "power": 45500,
        "free_speedup_time": "16m"
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 54000000,
          "gold": 5800000
        },
        "time": "4d 07:11:13",
        "power": 54600,
        "free_speedup_time": "17m"
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 68000000,
          "gold": 7300000
        },
        "time": "5d 14:21:55",
        "power": 64800,
        "free_speedup_time": "18m"
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 85000000,
          "gold": 9100000
        },
        "time": "7d 16:01:21",
        "power": 76200,
        "free_speedup_time": "19m"
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 140000000,
          "gold": 15000000
        },
        "time": "10d 19:55:13",
        "power": 90800,
        "free_speedup_time": "20m"
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 200000000,
          "gold": 22000000
        },
        "time": "15d 08:31:58",
        "power": 108300,
        "free_speedup_time": "22m"
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 260000000,
          "gold": 28000000
        },
        "time": "21d 12:32:45",
        "power": 128200,
        "free_speedup_time": "24m"
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 370000000,
          "gold": 39000000
        },
        "time": "30d 01:33:50",
        "power": 151800,
        "free_speedup_time": "26m"
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 520000000,
          "gold": 55000000
        },
        "time": "39d 01:53:19",
        "power": 179800,
        "free_speedup_time": "28m"
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 720000000,
          "gold": 77000000
        },
        "time": "50d 19:15:19",
        "power": 212800,
        "free_speedup_time": "30m"
      },
      {
        "level": 31,
        "rss": {
          "food": 260000000,
          "iron": 790000000,
          "gold": 85000000
        },
        "time": "55d 21:10:50",
        "power": 247400,
        "free_speedup_time": "32m"
      },
      {
        "level": 32,
        "rss": {
          "food": 290000000,
          "iron": 870000000,
          "gold": 93000000
        },
        "time": "61d 11:17:55",
        "power": 283700,
        "free_speedup_time": "34m"
      },
      {
        "level": 33,
        "rss": {
          "food": 320000000,
          "iron": 960000000,
          "gold": 100000000
        },
        "time": "67d 14:49:43",
        "power": 321800,
        "free_speedup_time": "36m"
      },
      {
        "level": 34,
        "rss": {
          "food": 340000000,
          "iron": 1000000000,
          "gold": 110000000
        },
        "time": "70d 23:58:12",
        "power": 360900,
        "free_speedup_time": "38m"
      },
      {
        "level": 35,
        "rss": {
          "food": 350000000,
          "iron": 1100000000,
          "gold": 110000000
        },
        "time": "74d 13:10:07",
        "power": 401400,
        "free_speedup_time": "40m"
      }
    ]
  },
  {
    "id": "tavern",
    "name": "Tavern",
    "description": "Recruit heroes and survivors in the tavern. Higher levels decrease the time for free recruitments.",
    "gameDescription": "Upgrading it reduces free recruitment interval",
    "specialThanks": "Thanks to #227 BADMAN for providing data for level 30+",
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 700,
        "cooldown_for_free_recruitment": "3d"
      },
      {
        "level": 2,
        "rss": {
          "food": 45,
          "iron": 15,
          "gold": 0
        },
        "time": "0",
        "power": 1400,
        "cooldown_for_free_recruitment": "2d 23h"
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "0",
        "power": 2100,
        "cooldown_for_free_recruitment": "2d 22h"
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "0",
        "power": 2800,
        "cooldown_for_free_recruitment": "2d 21h"
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 3500,
        "cooldown_for_free_recruitment": "2d 20h"
      },
      {
        "level": 6,
        "rss": {
          "food": 110000,
          "iron": 35000,
          "gold": 0
        },
        "time": "0",
        "power": 4200,
        "cooldown_for_free_recruitment": "2d 19h"
      },
      {
        "level": 7,
        "rss": {
          "food": 210000,
          "iron": 71000,
          "gold": 0
        },
        "time": "0",
        "power": 4900,
        "cooldown_for_free_recruitment": "2d 18h"
      },
      {
        "level": 8,
        "rss": {
          "food": 340000,
          "iron": 110000,
          "gold": 0
        },
        "time": "0",
        "power": 5600,
        "cooldown_for_free_recruitment": "2d 17h"
      },
      {
        "level": 9,
        "rss": {
          "food": 540000,
          "iron": 180000,
          "gold": 170000
        },
        "time": "0",
        "power": 6700,
        "cooldown_for_free_recruitment": "2d 16h"
      },
      {
        "level": 10,
        "rss": {
          "food": 650000,
          "iron": 220000,
          "gold": 210000
        },
        "time": "0",
        "power": 7900,
        "cooldown_for_free_recruitment": "2d 15h"
      },
      {
        "level": 11,
        "rss": {
          "food": 1600000,
          "iron": 540000,
          "gold": 520000
        },
        "time": "0",
        "power": 9700,
        "cooldown_for_free_recruitment": "2d 14h"
      },
      {
        "level": 12,
        "rss": {
          "food": 2800000,
          "iron": 930000,
          "gold": 890000
        },
        "time": "0",
        "power": 12000,
        "cooldown_for_free_recruitment": "2d 13h"
      },
      {
        "level": 13,
        "rss": {
          "food": 3100000,
          "iron": 1000000,
          "gold": 980000
        },
        "time": "0",
        "power": 14400,
        "cooldown_for_free_recruitment": "2d 12h"
      },
      {
        "level": 14,
        "rss": {
          "food": 4300000,
          "iron": 1400000,
          "gold": 1400000
        },
        "time": "0",
        "power": 17300,
        "cooldown_for_free_recruitment": "2d 11h"
      },
      {
        "level": 15,
        "rss": {
          "food": 6000000,
          "iron": 2000000,
          "gold": 1900000
        },
        "time": "0",
        "power": 20700,
        "cooldown_for_free_recruitment": "2d 10h"
      },
      {
        "level": 16,
        "rss": {
          "food": 11000000,
          "iron": 3600000,
          "gold": 3400000
        },
        "time": "",
        "power": 25300,
        "cooldown_for_free_recruitment": "2d 9h"
      },
      {
        "level": 17,
        "rss": {
          "food": 13000000,
          "iron": 4200000,
          "gold": 4000000
        },
        "time": "1d 14:56:23",
        "power": 30400,
        "cooldown_for_free_recruitment": "2d 8h"
      },
      {
        "level": 18,
        "rss": {
          "food": 24000000,
          "iron": 8100000,
          "gold": 7800000
        },
        "time": "2d 06:30:56",
        "power": 37200,
        "cooldown_for_free_recruitment": "2d 7h"
      },
      {
        "level": 19,
        "rss": {
          "food": 29000000,
          "iron": 9700000,
          "gold": 9300000
        },
        "time": "3d 04:19:18",
        "power": 44600,
        "cooldown_for_free_recruitment": "2d 6h"
      },
      {
        "level": 20,
        "rss": {
          "food": 52000000,
          "iron": 17000000,
          "gold": 17000000
        },
        "time": "4d 10:51:02",
        "power": 54500,
        "cooldown_for_free_recruitment": "2d 5h"
      },
      {
        "level": 21,
        "rss": {
          "food": 73000000,
          "iron": 24000000,
          "gold": 23000000
        },
        "time": "5d 18:54:20",
        "power": 66200,
        "cooldown_for_free_recruitment": "2d 4h 30m"
      },
      {
        "level": 22,
        "rss": {
          "food": 95000000,
          "iron": 32000000,
          "gold": 30000000
        },
        "time": "7d 12:34:38",
        "power": 79600,
        "cooldown_for_free_recruitment": "2d 4h"
      },
      {
        "level": 23,
        "rss": {
          "food": 120000000,
          "iron": 40000000,
          "gold": 38000000
        },
        "time": "9d 18:45:01",
        "power": 94600,
        "cooldown_for_free_recruitment": "2d 3h 30m"
      },
      {
        "level": 24,
        "rss": {
          "food": 150000000,
          "iron": 50000000,
          "gold": 48000000
        },
        "time": "13d 16:39:01",
        "power": 111400,
        "cooldown_for_free_recruitment": "2d 3h"
      },
      {
        "level": 25,
        "rss": {
          "food": 250000000,
          "iron": 84000000,
          "gold": 81000000
        },
        "time": "19d 04:06:37",
        "power": 133100,
        "cooldown_for_free_recruitment": "2d 2h 30m"
      },
      {
        "level": 26,
        "rss": {
          "food": 350000000,
          "iron": 120000000,
          "gold": 110000000
        },
        "time": "26d 20:09:16",
        "power": 158700,
        "cooldown_for_free_recruitment": "2d 2h"
      },
      {
        "level": 27,
        "rss": {
          "food": 460000000,
          "iron": 150000000,
          "gold": 150000000
        },
        "time": "37d 13:48:58",
        "power": 188100,
        "cooldown_for_free_recruitment": "2d 1h 30m"
      },
      {
        "level": 28,
        "rss": {
          "food": 640000000,
          "iron": 210000000,
          "gold": 210000000
        },
        "time": "52d 14:32:32",
        "power": 222800,
        "cooldown_for_free_recruitment": "2d 1h"
      },
      {
        "level": 29,
        "rss": {
          "food": 900000000,
          "iron": 300000000,
          "gold": 290000000
        },
        "time": "68d 09:18:18",
        "power": 263900,
        "cooldown_for_free_recruitment": "2d 30m"
      },
      {
        "level": 30,
        "rss": {
          "food": 1300000000,
          "iron": 420000000,
          "gold": 400000000
        },
        "time": "88d 21:41:47",
        "power": 312800,
        "cooldown_for_free_recruitment": "2d"
      },
      {
        "level": 31,
        "rss": {
          "food": 1350000000,
          "iron": 470000000,
          "gold": 440000000
        },
        "time": "97d 19:03:58",
        "power": 363800,
        "cooldown_for_free_recruitment": "1d 23h 50m"
      },
      {
        "level": 32,
        "rss": {
          "food": 1400000000,
          "iron": 510000000,
          "gold": 490000000
        },
        "time": "107d 13:46:21",
        "power": 417000,
        "cooldown_for_free_recruitment": "1d 23h 40m"
      },
      {
        "level": 33,
        "rss": {
          "food": 1650000000,
          "iron": 560000000,
          "gold": 540000000
        },
        "time": "118d 07:57:00",
        "power": 473300,
        "cooldown_for_free_recruitment": "1d 23h 30m"
      },
      {
        "level": 34,
        "rss": {
          "food": 1750000000,
          "iron": 590000000,
          "gold": 570000000
        },
        "time": "124d 05:56:51",
        "power": 531100,
        "cooldown_for_free_recruitment": "1d 23h 20m"
      },
      {
        "level": 35,
        "rss": {
          "food": 1900000000,
          "iron": 620000000,
          "gold": 590000000
        },
        "time": "130d 11:02:41",
        "power": 590300,
        "cooldown_for_free_recruitment": "1d 23h 10m"
      }
    ]
  },
  {
    "id": "alert-tower",
    "name": "Alert Tower",
    "description": "Defines the level of your scout planes and what they will be able to see when scouting other commanders. Higher levels unlock more advanced scout reports.",
    "gameDescription": "An advanced radar weapon capable of detecting troops marching towards your base",
    "unlockLevels": [
      10
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 13,
          "iron": 13,
          "gold": 0
        },
        "time": "00:00:01",
        "power": 600,
        "anti_scout_probability": "0%",
        "hidden_info_count": 0,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 2,
        "rss": {
          "food": 49000,
          "iron": 49000,
          "gold": 0
        },
        "time": "00:52:00",
        "power": 1200,
        "anti_scout_probability": "40%",
        "hidden_info_count": 1,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 3,
        "rss": {
          "food": 66000,
          "iron": 66000,
          "gold": 0
        },
        "time": "01:01:06",
        "power": 1800,
        "anti_scout_probability": "60%",
        "hidden_info_count": 1,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 4,
        "rss": {
          "food": 89000,
          "iron": 89000,
          "gold": 0
        },
        "time": "01:21:54",
        "power": 2400,
        "anti_scout_probability": "80%",
        "hidden_info_count": 1,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 5,
        "rss": {
          "food": 160000,
          "iron": 160000,
          "gold": 0
        },
        "time": "01:48:14",
        "power": 3000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 1,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 6,
        "rss": {
          "food": 410000,
          "iron": 410000,
          "gold": 0
        },
        "time": "03:07:12",
        "power": 4000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 2,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 7,
        "rss": {
          "food": 660000,
          "iron": 660000,
          "gold": 0
        },
        "time": "05:04:12",
        "power": 5200,
        "anti_scout_probability": "100%",
        "hidden_info_count": 3,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 8,
        "rss": {
          "food": 730000,
          "iron": 730000,
          "gold": 0
        },
        "time": "07:01:12",
        "power": 6500,
        "anti_scout_probability": "100%",
        "hidden_info_count": 4,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 9,
        "rss": {
          "food": 910000,
          "iron": 910000,
          "gold": 120000
        },
        "time": "07:38:39",
        "power": 8000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 1,
        "scout_information": "Basic Scout Info"
      },
      {
        "level": 10,
        "rss": {
          "food": 1000000,
          "iron": 1000000,
          "gold": 130000
        },
        "time": "09:13:39",
        "power": 9500,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 2,
        "scout_information": "Squad Power"
      },
      {
        "level": 11,
        "rss": {
          "food": 2100000,
          "iron": 2100000,
          "gold": 270000
        },
        "time": "10:09:01",
        "power": 11700,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 3,
        "scout_information": "Gear Details"
      },
      {
        "level": 12,
        "rss": {
          "food": 3000000,
          "iron": 3000000,
          "gold": 380000
        },
        "time": "10:47:46",
        "power": 14300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 4,
        "scout_information": "Skill Details"
      },
      {
        "level": 13,
        "rss": {
          "food": 3100000,
          "iron": 3100000,
          "gold": 390000
        },
        "time": "13:05:58",
        "power": 17000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 5,
        "scout_information": "Wall of Honor Power"
      },
      {
        "level": 14,
        "rss": {
          "food": 3600000,
          "iron": 3600000,
          "gold": 460000
        },
        "time": "14:11:27",
        "power": 19900,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 6,
        "scout_information": "Wall of Honor Details"
      },
      {
        "level": 15,
        "rss": {
          "food": 5000000,
          "iron": 5000000,
          "gold": 640000
        },
        "time": "19:52:02",
        "power": 23300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 7,
        "scout_information": "Decoration Power"
      },
      {
        "level": 16,
        "rss": {
          "food": 8900000,
          "iron": 8900000,
          "gold": 1100000
        },
        "time": "1d 03:48:51",
        "power": 27800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 8,
        "scout_information": "Decoration Details"
      },
      {
        "level": 17,
        "rss": {
          "food": 12000000,
          "iron": 12000000,
          "gold": 1500000
        },
        "time": "1d 14:56:23",
        "power": 33000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 9,
        "scout_information": "Tech Power"
      },
      {
        "level": 18,
        "rss": {
          "food": 20000000,
          "iron": 20000000,
          "gold": 2600000
        },
        "time": "2d 06:30:56",
        "power": 39700,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 10,
        "scout_information": "Tech Progress"
      },
      {
        "level": 19,
        "rss": {
          "food": 24000000,
          "iron": 24000000,
          "gold": 3100000
        },
        "time": "3d 04:19:18",
        "power": 47000,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 11,
        "scout_information": "Drone Power"
      },
      {
        "level": 20,
        "rss": {
          "food": 44000000,
          "iron": 44000000,
          "gold": 5600000
        },
        "time": "4d 10:51:02",
        "power": 56900,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 12,
        "scout_information": "Drone Level"
      },
      {
        "level": 21,
        "rss": {
          "food": 61000000,
          "iron": 61000000,
          "gold": 7800000
        },
        "time": "5d 18:54:20",
        "power": 68600,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 13,
        "scout_information": "Drone Component Level"
      },
      {
        "level": 22,
        "rss": {
          "food": 79000000,
          "iron": 79000000,
          "gold": 10000000
        },
        "time": "7d 12:34:38",
        "power": 81900,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 14,
        "scout_information": "Drone Chip Type"
      },
      {
        "level": 23,
        "rss": {
          "food": 99000000,
          "iron": 99000000,
          "gold": 13000000
        },
        "time": "9d 18:45:01",
        "power": 96800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 15,
        "scout_information": "Drone Chip Level"
      },
      {
        "level": 24,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 16000000
        },
        "time": "13d 16:39:01",
        "power": 113200,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 16,
        "scout_information": "Drone Chip Star Level"
      },
      {
        "level": 25,
        "rss": {
          "food": 210000000,
          "iron": 210000000,
          "gold": 27000000
        },
        "time": "19d 04:06:37",
        "power": 134800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 17,
        "scout_information": "Exclusive Weapon Level"
      },
      {
        "level": 26,
        "rss": {
          "food": 300000000,
          "iron": 300000000,
          "gold": 38000000
        },
        "time": "26d 20:09:16",
        "power": 160600,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 18,
        "scout_information": "Total Unit Count"
      },
      {
        "level": 27,
        "rss": {
          "food": 380000000,
          "iron": 380000000,
          "gold": 49000000
        },
        "time": "37d 13:48:58",
        "power": 189700,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 19,
        "scout_information": "Unit Details"
      },
      {
        "level": 28,
        "rss": {
          "food": 540000000,
          "iron": 540000000,
          "gold": 69000000
        },
        "time": "52d 14:32:32",
        "power": 224300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 20,
        "scout_information": "Unit Buffs"
      },
      {
        "level": 29,
        "rss": {
          "food": 750000000,
          "iron": 750000000,
          "gold": 96000000
        },
        "time": "68d 09:18:18",
        "power": 265100,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 21,
        "scout_information": "Hospital Capacity"
      },
      {
        "level": 30,
        "rss": {
          "food": 1100000000,
          "iron": 1100000000,
          "gold": 130000000
        },
        "time": "88d 21:41:47",
        "power": 314300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      },
      {
        "level": 31,
        "rss": {
          "food": 1200000000,
          "iron": 1200000000,
          "gold": 150000000,
          "oil": 450000
        },
        "time": "97d 19:03:58",
        "power": 365800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      },
      {
        "level": 32,
        "rss": {
          "food": 1300000000,
          "iron": 1300000000,
          "gold": 160000000,
          "oil": 720000
        },
        "time": "107d 13:46:21",
        "power": 417300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      },
      {
        "level": 33,
        "rss": {
          "food": 1400000000,
          "iron": 1400000000,
          "gold": 180000000,
          "oil": 1200000
        },
        "time": "118d 07:57:00",
        "power": 468800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      },
      {
        "level": 34,
        "rss": {
          "food": 1500000000,
          "iron": 1500000000,
          "gold": 190000000,
          "oil": 2200000
        },
        "time": "124d 05:56:51",
        "power": 520300,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      },
      {
        "level": 35,
        "rss": {
          "food": 1500000000,
          "iron": 1500000000,
          "gold": 200000000,
          "oil": 4400000
        },
        "time": "130d 11:02:41",
        "power": 571800,
        "anti_scout_probability": "100%",
        "hidden_info_count": 5,
        "scout_level": 22,
        "scout_information": "Details of Units in Hospital"
      }
    ]
  },
  {
    "id": "gear-factory",
    "name": "Gear Factory",
    "description": "Craft gear for your heroes and merge materials into higher tier materials. Higher levels unlock better gear to be crafted.",
    "gameDescription": "Craft Gear",
    "unlockLevels": [
      9
    ],
    "specialThanks": "Thanks to #227 BADMAN for providing data for level 30+",
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 30,
          "iron": 90,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 500,
        "unlocks": "Rare Gear"
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1000
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1500
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2000
      },
      {
        "level": 5,
        "rss": {
          "food": 6800,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 2500,
        "unlocks": "Epic Gear"
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "0",
        "power": 3000
      },
      {
        "level": 7,
        "rss": {
          "food": 71000,
          "iron": 210000,
          "gold": 0
        },
        "time": "0",
        "power": 3600
      },
      {
        "level": 8,
        "rss": {
          "food": 110000,
          "iron": 340000,
          "gold": 0
        },
        "time": "0",
        "power": 4300
      },
      {
        "level": 9,
        "rss": {
          "food": 180000,
          "iron": 540000,
          "gold": 58000
        },
        "time": "0",
        "power": 5300
      },
      {
        "level": 10,
        "rss": {
          "food": 220000,
          "iron": 650000,
          "gold": 70000
        },
        "time": "0",
        "power": 6300,
        "unlocks": "Legendary Gear"
      },
      {
        "level": 11,
        "rss": {
          "food": 540000,
          "iron": 1600000,
          "gold": 170000
        },
        "time": "0",
        "power": 7900
      },
      {
        "level": 12,
        "rss": {
          "food": 930000,
          "iron": 2800000,
          "gold": 300000
        },
        "time": "0",
        "power": 10000
      },
      {
        "level": 13,
        "rss": {
          "food": 1000000,
          "iron": 3100000,
          "gold": 330000
        },
        "time": "0",
        "power": 12200
      },
      {
        "level": 14,
        "rss": {
          "food": 1400000,
          "iron": 4300000,
          "gold": 460000
        },
        "time": "0",
        "power": 14800
      },
      {
        "level": 15,
        "rss": {
          "food": 2000000,
          "iron": 6000000,
          "gold": 640000
        },
        "time": "0",
        "power": 17900
      },
      {
        "level": 16,
        "rss": {
          "food": 3600000,
          "iron": 11000000,
          "gold": 1100000
        },
        "time": "0",
        "power": 22000
      },
      {
        "level": 17,
        "rss": {
          "food": 4600000,
          "iron": 14000000,
          "gold": 1500000
        },
        "time": "0",
        "power": 26600
      },
      {
        "level": 18,
        "rss": {
          "food": 8100000,
          "iron": 24000000,
          "gold": 2600000
        },
        "time": "0",
        "power": 32700
      },
      {
        "level": 19,
        "rss": {
          "food": 9700000,
          "iron": 29000000,
          "gold": 3100000
        },
        "time": "0",
        "power": 39400
      },
      {
        "level": 20,
        "rss": {
          "food": 17000000,
          "iron": 52000000,
          "gold": 5600000
        },
        "time": "5d 18:54:20",
        "power": 48300,
        "unlocks": "Gear Promotion"
      },
      {
        "level": 21,
        "rss": {
          "food": 24000000,
          "iron": 73000000,
          "gold": 7800000
        },
        "time": "0",
        "power": 58800
      },
      {
        "level": 22,
        "rss": {
          "food": 32000000,
          "iron": 95000000,
          "gold": 10000000
        },
        "time": "0",
        "power": 70800
      },
      {
        "level": 23,
        "rss": {
          "food": 40000000,
          "iron": 120000000,
          "gold": 13000000
        },
        "time": "0",
        "power": 84300
      },
      {
        "level": 24,
        "rss": {
          "food": 50000000,
          "iron": 150000000,
          "gold": 16000000
        },
        "time": "0",
        "power": 99400
      },
      {
        "level": 25,
        "rss": {
          "food": 84000000,
          "iron": 250000000,
          "gold": 27000000
        },
        "time": "0",
        "power": 118900
      },
      {
        "level": 26,
        "rss": {
          "food": 120000000,
          "iron": 350000000,
          "gold": 38000000
        },
        "time": "0",
        "power": 142000
      },
      {
        "level": 27,
        "rss": {
          "food": 150000000,
          "iron": 460000000,
          "gold": 49000000
        },
        "time": "0",
        "power": 168300
      },
      {
        "level": 28,
        "rss": {
          "food": 210000000,
          "iron": 640000000,
          "gold": 69000000
        },
        "time": "0",
        "power": 199400
      },
      {
        "level": 29,
        "rss": {
          "food": 300000000,
          "iron": 900000000,
          "gold": 96000000
        },
        "time": "0",
        "power": 236300
      },
      {
        "level": 30,
        "rss": {
          "food": 420000000,
          "iron": 1300000000,
          "gold": 130000000
        },
        "time": "0",
        "power": 280400
      },
      {
        "level": 31,
        "rss": {
          "food": 460000000,
          "iron": 1400000000,
          "gold": 150000000
        },
        "time": "97d 20:30:38",
        "power": 326400
      },
      {
        "level": 32,
        "rss": {
          "food": 510000000,
          "iron": 1500000000,
          "gold": 160000000
        },
        "time": "107d 13:46:21",
        "power": 374200
      },
      {
        "level": 33,
        "rss": {
          "food": 560000000,
          "iron": 1650000000,
          "gold": 180000000
        },
        "time": "118d 07:57:00",
        "power": 424800
      },
      {
        "level": 34,
        "rss": {
          "food": 590000000,
          "iron": 1750000000,
          "gold": 190000000
        },
        "time": "124d 05:56:51",
        "power": 476900
      },
      {
        "level": 35,
        "power": 530400
      }
    ]
  },
  {
    "id": "iron-mine",
    "name": "Iron Mine",
    "description": "Generates iron for you. Higher levels increase iron production rate.",
    "gameDescription": "For Ectracting Iron",
    "unlockLevels": [
      0,
      0,
      12
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 60,
          "iron": 20,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 600,
        "iron_output_per_hour": 1440,
        "max_production_time": "8h 8m"
      },
      {
        "level": 2,
        "rss": {
          "food": 230,
          "iron": 75,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1200,
        "iron_output_per_hour": 2160,
        "max_production_time": "8h 16m"
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1800,
        "iron_output_per_hour": 3600,
        "max_production_time": "8h 24m"
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2400,
        "iron_output_per_hour": 4320,
        "max_production_time": "8h 32m"
      },
      {
        "level": 5,
        "rss": {
          "food": 5100,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:02:56",
        "power": 3000,
        "iron_output_per_hour": 5760,
        "max_production_time": "8h 40m"
      },
      {
        "level": 6,
        "rss": {
          "food": 15000,
          "iron": 5100,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3600,
        "iron_output_per_hour": 6480,
        "max_production_time": "8h 48m"
      },
      {
        "level": 7,
        "rss": {
          "food": 30000,
          "iron": 10000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "iron_output_per_hour": 7920,
        "max_production_time": "8h 56m"
      },
      {
        "level": 8,
        "rss": {
          "food": 49000,
          "iron": 16000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4800,
        "iron_output_per_hour": 9360,
        "max_production_time": "9h 4m"
      },
      {
        "level": 9,
        "rss": {
          "food": 78000,
          "iron": 26000,
          "gold": 17000
        },
        "time": "00:32:46",
        "power": 5400,
        "iron_output_per_hour": 10080,
        "max_production_time": "9h 12m"
      },
      {
        "level": 10,
        "rss": {
          "food": 93000,
          "iron": 31000,
          "gold": 20000
        },
        "time": "00:42:36",
        "power": 6000,
        "iron_output_per_hour": 11520,
        "max_production_time": "9h 20m"
      },
      {
        "level": 11,
        "rss": {
          "food": 230000,
          "iron": 78000,
          "gold": 50000
        },
        "time": "00:55:22",
        "power": 6700,
        "iron_output_per_hour": 12240,
        "max_production_time": "9h 28m"
      },
      {
        "level": 12,
        "rss": {
          "food": 400000,
          "iron": 130000,
          "gold": 85000
        },
        "time": "01:11:59",
        "power": 7600,
        "iron_output_per_hour": 13680,
        "max_production_time": "9h 36m"
      },
      {
        "level": 13,
        "rss": {
          "food": 440000,
          "iron": 150000,
          "gold": 93000
        },
        "time": "01:33:34",
        "power": 8500,
        "iron_output_per_hour": 14400,
        "max_production_time": "9h 44m"
      },
      {
        "level": 14,
        "rss": {
          "food": 610000,
          "iron": 200000,
          "gold": 130000
        },
        "time": "02:01:39",
        "power": 9600,
        "iron_output_per_hour": 15840,
        "max_production_time": "9h 52m"
      },
      {
        "level": 15,
        "rss": {
          "food": 860000,
          "iron": 290000,
          "gold": 180000
        },
        "time": "02:50:18",
        "power": 10900,
        "iron_output_per_hour": 17280,
        "max_production_time": "10h"
      },
      {
        "level": 16,
        "rss": {
          "food": 1500000,
          "iron": 510000,
          "gold": 320000
        },
        "time": "03:58:25",
        "power": 12500,
        "iron_output_per_hour": 18000,
        "max_production_time": "10h 8m"
      },
      {
        "level": 17,
        "rss": {
          "food": 2000000,
          "iron": 660000,
          "gold": 420000
        },
        "time": "05:33:47",
        "power": 14400,
        "iron_output_per_hour": 19440,
        "max_production_time": "10h 16m"
      },
      {
        "level": 18,
        "rss": {
          "food": 3500000,
          "iron": 1200000,
          "gold": 740000
        },
        "time": "07:47:17",
        "power": 16900,
        "iron_output_per_hour": 20160,
        "max_production_time": "10h 24m"
      },
      {
        "level": 19,
        "rss": {
          "food": 4200000,
          "iron": 1400000,
          "gold": 890000
        },
        "time": "10:54:12",
        "power": 19600,
        "iron_output_per_hour": 21600,
        "max_production_time": "10h 32m"
      },
      {
        "level": 20,
        "rss": {
          "food": 7500000,
          "iron": 2500000,
          "gold": 1600000
        },
        "time": "15:15:52",
        "power": 23200,
        "iron_output_per_hour": 23040,
        "max_production_time": "10h 40m"
      },
      {
        "level": 21,
        "rss": {
          "food": 10000000,
          "iron": 3500000,
          "gold": 2200000
        },
        "time": "19:50:38",
        "power": 27400,
        "iron_output_per_hour": 23760,
        "max_production_time": "10h 48m"
      },
      {
        "level": 22,
        "rss": {
          "food": 14000000,
          "iron": 4500000,
          "gold": 2900000
        },
        "time": "1d 01:47:49",
        "power": 32300,
        "iron_output_per_hour": 25200,
        "max_production_time": "10h 56m"
      },
      {
        "level": 23,
        "rss": {
          "food": 17000000,
          "iron": 5700000,
          "gold": 3600000
        },
        "time": "0",
        "power": 37700,
        "iron_output_per_hour": 25920,
        "max_production_time": "11h 4m"
      },
      {
        "level": 24,
        "rss": {
          "food": 21000000,
          "iron": 7100000,
          "gold": 4500000
        },
        "time": "0",
        "power": 43700,
        "iron_output_per_hour": 27360,
        "max_production_time": "11h 12m"
      },
      {
        "level": 25,
        "rss": {
          "food": 36000000,
          "iron": 12000000,
          "gold": 7700000
        },
        "time": "0",
        "power": 51500,
        "iron_output_per_hour": 28080,
        "max_production_time": "11h 20m"
      },
      {
        "level": 26,
        "rss": {
          "food": 51000000,
          "iron": 17000000,
          "gold": 11000000
        },
        "time": "0",
        "power": 60800,
        "iron_output_per_hour": 29520,
        "max_production_time": "11h 28m"
      },
      {
        "level": 27,
        "rss": {
          "food": 66000000,
          "iron": 22000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 71400,
        "iron_output_per_hour": 30960,
        "max_production_time": "11h 36m"
      },
      {
        "level": 28,
        "rss": {
          "food": 92000000,
          "iron": 31000000,
          "gold": 20000000
        },
        "time": "0",
        "power": 84000,
        "iron_output_per_hour": 31680,
        "max_production_time": "11h 44m"
      },
      {
        "level": 29,
        "rss": {
          "food": 130000000,
          "iron": 43000000,
          "gold": 28000000
        },
        "time": "0",
        "power": 98900,
        "iron_output_per_hour": 33120,
        "max_production_time": "11h 52m"
      },
      {
        "level": 30,
        "rss": {
          "food": 180000000,
          "iron": 60000000,
          "gold": 39000000
        },
        "time": "0",
        "power": 116400,
        "iron_output_per_hour": 33840,
        "max_production_time": "12h"
      },
      {
        "level": 31,
        "power": 136500,
        "iron_output_per_hour": 35280,
        "max_production_time": "12h"
      },
      {
        "level": 32,
        "power": 159300,
        "iron_output_per_hour": 36000,
        "max_production_time": "12h"
      },
      {
        "level": 33,
        "power": 184800,
        "iron_output_per_hour": 37440,
        "max_production_time": "12h"
      },
      {
        "level": 34,
        "power": 212400,
        "iron_output_per_hour": 38880,
        "max_production_time": "12h"
      },
      {
        "level": 35,
        "power": 242300,
        "iron_output_per_hour": 39600,
        "max_production_time": "12h"
      }
    ]
  },
  {
    "id": "chip-lab",
    "name": "Chip Lab",
    "description": "Allows you to craft drone skill chips from materials. Higher levels unlock legendary chips.",
    "gameDescription": "Using cutting-edge technology, you can now craft and dismantle skill chips.",
    "unlockLevels": [
      5
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "0",
        "power": 700,
        "unlocks": null
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1400
      },
      {
        "level": 3,
        "rss": {
          "food": 700,
          "iron": 700,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100
      },
      {
        "level": 4,
        "rss": {
          "food": 1800,
          "iron": 1800,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800
      },
      {
        "level": 5,
        "rss": {
          "food": 6700,
          "iron": 6700,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3500
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4900
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 5600
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "01:05:32",
        "power": 6300
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "01:25:11",
        "power": 7000
      },
      {
        "level": 11,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 160000
        },
        "time": "01:50:44",
        "power": 8000
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "02:23:57",
        "power": 9300
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "03:07:08",
        "power": 10600
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "04:03:17",
        "power": 12200
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "05:40:35",
        "power": 14000,
        "unlocks": "Initial legendary chip set"
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "07:57:09",
        "power": 16400
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "11:07:33",
        "power": 19200
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "15:34:34",
        "power": 22800
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "21:48:23",
        "power": 26800
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "1d 06:31:44",
        "power": 32100,
        "unlocks": "Remaining legendary chips"
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "1d 15:41:15",
        "power": 38400
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "2d 03:46:09",
        "power": 45600
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "2d 19:28:49",
        "power": 53700
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "3d 21:54:01",
        "power": 62700
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "5d 11:21:17",
        "power": 74300
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "7d 16:02:39",
        "power": 88000
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "10d 16:13:03",
        "power": 103700
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "15d 00:50:15",
        "power": 122100
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "19d 13:16:40",
        "power": 144000
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 240000000,
          "gold": 120000000
        },
        "time": "25d 09:51:00",
        "power": 170100
      },
      {
        "level": 31,
        "rss": {
          "food": 270000000,
          "iron": 270000000,
          "gold": 140000000,
          "oil": 405000
        },
        "time": "30d 17:05:38"
      },
      {
        "level": 32,
        "rss": {
          "food": 310000000,
          "iron": 310000000,
          "gold": 160000000,
          "oil": 648000
        },
        "time": "36d 23:06:21"
      },
      {
        "level": 33,
        "rss": {
          "food": 340000000,
          "iron": 340000000,
          "gold": 180000000,
          "oil": 1101600
        },
        "time": "43d 17:37:00"
      },
      {
        "level": 34,
        "rss": {
          "food": 380000000,
          "iron": 380000000,
          "gold": 200000000,
          "oil": 1982880
        },
        "time": "51d 13:37:11"
      },
      {
        "level": 35,
        "rss": {
          "food": 420000000,
          "iron": 420000000,
          "gold": 220000000,
          "oil": 3965760
        },
        "time": "60d 04:29:30"
      }
    ]
  },
  {
    "id": "farmland",
    "name": "Farmland",
    "description": "Produces food for you. Higher levels increase food production rate.",
    "gameDescription": "For Growing Wheat",
    "unlockLevels": [
      1,
      1,
      12
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 5,
          "iron": 15,
          "gold": 0
        },
        "time": "0",
        "power": 600,
        "food_output_per_hour": 1440,
        "max_production_time": "8h 8m"
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "0",
        "power": 1200,
        "food_output_per_hour": 2160,
        "max_production_time": "8h 16m"
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "0",
        "power": 1800,
        "food_output_per_hour": 3600,
        "max_production_time": "8h 24m"
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "0",
        "power": 2400,
        "food_output_per_hour": 4320,
        "max_production_time": "8h 32m"
      },
      {
        "level": 5,
        "rss": {
          "food": 1700,
          "iron": 5100,
          "gold": 0
        },
        "time": "0",
        "power": 3000,
        "food_output_per_hour": 5760,
        "max_production_time": "8h 40m"
      },
      {
        "level": 6,
        "rss": {
          "food": 5100,
          "iron": 15000,
          "gold": 0
        },
        "time": "0",
        "power": 3600,
        "food_output_per_hour": 6480,
        "max_production_time": "8h 48m"
      },
      {
        "level": 7,
        "rss": {
          "food": 10000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "food_output_per_hour": 7920,
        "max_production_time": "8h 56m"
      },
      {
        "level": 8,
        "rss": {
          "food": 16000,
          "iron": 49000,
          "gold": 0
        },
        "time": "0",
        "power": 4800,
        "food_output_per_hour": 9360,
        "max_production_time": "9h 4m"
      },
      {
        "level": 9,
        "rss": {
          "food": 26000,
          "iron": 78000,
          "gold": 17000
        },
        "time": "0",
        "power": 5400,
        "food_output_per_hour": 10080,
        "max_production_time": "9h 12m"
      },
      {
        "level": 10,
        "rss": {
          "food": 31000,
          "iron": 93000,
          "gold": 20000
        },
        "time": "0",
        "power": 6000,
        "food_output_per_hour": 11520,
        "max_production_time": "9h 20m"
      },
      {
        "level": 11,
        "rss": {
          "food": 78000,
          "iron": 230000,
          "gold": 50000
        },
        "time": "0",
        "power": 6700,
        "food_output_per_hour": 12240,
        "max_production_time": "9h 28m"
      },
      {
        "level": 12,
        "rss": {
          "food": 130000,
          "iron": 400000,
          "gold": 85000
        },
        "time": "0",
        "power": 7600,
        "food_output_per_hour": 13680,
        "max_production_time": "9h 36m"
      },
      {
        "level": 13,
        "rss": {
          "food": 150000,
          "iron": 440000,
          "gold": 93000
        },
        "time": "0",
        "power": 8500,
        "food_output_per_hour": 14400,
        "max_production_time": "9h 44m"
      },
      {
        "level": 14,
        "rss": {
          "food": 200000,
          "iron": 610000,
          "gold": 130000
        },
        "time": "0",
        "power": 9600,
        "food_output_per_hour": 15840,
        "max_production_time": "9h 52m"
      },
      {
        "level": 15,
        "rss": {
          "food": 290000,
          "iron": 860000,
          "gold": 180000
        },
        "time": "0",
        "power": 10900,
        "food_output_per_hour": 17280,
        "max_production_time": "10h"
      },
      {
        "level": 16,
        "rss": {
          "food": 510000,
          "iron": 1500000,
          "gold": 320000
        },
        "time": "0",
        "power": 12500,
        "food_output_per_hour": 18000,
        "max_production_time": "10h 8m"
      },
      {
        "level": 17,
        "rss": {
          "food": 660000,
          "iron": 2000000,
          "gold": 420000
        },
        "time": "0",
        "power": 14400,
        "food_output_per_hour": 19440,
        "max_production_time": "10h 16m"
      },
      {
        "level": 18,
        "rss": {
          "food": 1200000,
          "iron": 3500000,
          "gold": 740000
        },
        "time": "0",
        "power": 16900,
        "food_output_per_hour": 20160,
        "max_production_time": "10h 24m"
      },
      {
        "level": 19,
        "rss": {
          "food": 1400000,
          "iron": 4200000,
          "gold": 890000
        },
        "time": "0",
        "power": 19600,
        "food_output_per_hour": 21600,
        "max_production_time": "10h 32m"
      },
      {
        "level": 20,
        "rss": {
          "food": 2500000,
          "iron": 7500000,
          "gold": 1600000
        },
        "time": "0",
        "power": 23200,
        "food_output_per_hour": 23040,
        "max_production_time": "10h 40m"
      },
      {
        "level": 21,
        "rss": {
          "food": 3500000,
          "iron": 10000000,
          "gold": 2200000
        },
        "time": "19:50:38",
        "power": 27400,
        "food_output_per_hour": 23760,
        "max_production_time": "10h 48m"
      },
      {
        "level": 22,
        "rss": {
          "food": 4500000,
          "iron": 14000000,
          "gold": 2900000
        },
        "time": "0",
        "power": 32300,
        "food_output_per_hour": 25200,
        "max_production_time": "10h 56m"
      },
      {
        "level": 23,
        "rss": {
          "food": 5700000,
          "iron": 17000000,
          "gold": 3600000
        },
        "time": "1d 09:32:09",
        "power": 37700,
        "food_output_per_hour": 25920,
        "max_production_time": "11h 4m"
      },
      {
        "level": 24,
        "rss": {
          "food": 7100000,
          "iron": 21000000,
          "gold": 4500000
        },
        "time": "1d 22:57:01",
        "power": 43700,
        "food_output_per_hour": 27360,
        "max_production_time": "11h 12m"
      },
      {
        "level": 25,
        "rss": {
          "food": 12000000,
          "iron": 36000000,
          "gold": 7700000
        },
        "time": "0",
        "power": 51500,
        "food_output_per_hour": 28080,
        "max_production_time": "11h 20m"
      },
      {
        "level": 26,
        "rss": {
          "food": 17000000,
          "iron": 51000000,
          "gold": 11000000
        },
        "time": "0",
        "power": 60800,
        "food_output_per_hour": 29520,
        "max_production_time": "11h 28m"
      },
      {
        "level": 27,
        "rss": {
          "food": 22000000,
          "iron": 66000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 71400,
        "food_output_per_hour": 30960,
        "max_production_time": "11h 36m"
      },
      {
        "level": 28,
        "rss": {
          "food": 31000000,
          "iron": 92000000,
          "gold": 20000000
        },
        "time": "0",
        "power": 84000,
        "food_output_per_hour": 31680,
        "max_production_time": "11h 44m"
      },
      {
        "level": 29,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 28000000
        },
        "time": "0",
        "power": 98900,
        "food_output_per_hour": 33120,
        "max_production_time": "11h 52m"
      },
      {
        "level": 30,
        "rss": {
          "food": 60000000,
          "iron": 180000000,
          "gold": 39000000
        },
        "time": "0",
        "power": 116400,
        "food_output_per_hour": 33840,
        "max_production_time": "12h"
      },
      {
        "level": 31,
        "power": 136500,
        "food_output_per_hour": 35280,
        "max_production_time": "12h"
      },
      {
        "level": 32,
        "power": 159300,
        "food_output_per_hour": 36000,
        "max_production_time": "12h"
      },
      {
        "level": 33,
        "power": 184800,
        "food_output_per_hour": 37440,
        "max_production_time": "12h"
      },
      {
        "level": 34,
        "power": 212400,
        "food_output_per_hour": 38880,
        "max_production_time": "12h"
      },
      {
        "level": 35,
        "power": 242300,
        "food_output_per_hour": 39600,
        "max_production_time": "12h"
      }
    ]
  },
  {
    "id": "training-base",
    "name": "Training Base",
    "description": "Provides hero experience for your heroes. Higher levels increase the amount of experience gained.",
    "gameDescription": "Generates Hero EXP",
    "unlockLevels": [
      0,
      0,
      13
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 40,
          "iron": 40,
          "gold": 0
        },
        "time": "00:00:04",
        "power": 600,
        "exp_output_per_hour": 1440
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1200,
        "exp_output_per_hour": 3600
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 1800,
        "exp_output_per_hour": 5040
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2400,
        "exp_output_per_hour": 6480
      },
      {
        "level": 5,
        "rss": {
          "food": 3400,
          "iron": 3400,
          "gold": 0
        },
        "time": "00:02:56",
        "power": 3000,
        "exp_output_per_hour": 7920
      },
      {
        "level": 6,
        "rss": {
          "food": 10000,
          "iron": 10000,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3600,
        "exp_output_per_hour": 10080
      },
      {
        "level": 7,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "exp_output_per_hour": 11520
      },
      {
        "level": 8,
        "rss": {
          "food": 32000,
          "iron": 32000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4800,
        "exp_output_per_hour": 12960
      },
      {
        "level": 9,
        "rss": {
          "food": 52000,
          "iron": 52000,
          "gold": 17000
        },
        "time": "00:32:46",
        "power": 5400,
        "exp_output_per_hour": 16560
      },
      {
        "level": 10,
        "rss": {
          "food": 62000,
          "iron": 62000,
          "gold": 20000
        },
        "time": "00:42:36",
        "power": 6000,
        "exp_output_per_hour": 20880
      },
      {
        "level": 11,
        "rss": {
          "food": 160000,
          "iron": 160000,
          "gold": 50000
        },
        "time": "00:55:22",
        "power": 6700,
        "exp_output_per_hour": 25920
      },
      {
        "level": 12,
        "rss": {
          "food": 260000,
          "iron": 260000,
          "gold": 85000
        },
        "time": "01:11:59",
        "power": 7600,
        "exp_output_per_hour": 30960
      },
      {
        "level": 13,
        "rss": {
          "food": 290000,
          "iron": 290000,
          "gold": 93000
        },
        "time": "01:33:34",
        "power": 8500,
        "exp_output_per_hour": 35280
      },
      {
        "level": 14,
        "rss": {
          "food": 410000,
          "iron": 410000,
          "gold": 130000
        },
        "time": "02:01:39",
        "power": 9600,
        "exp_output_per_hour": 41040
      },
      {
        "level": 15,
        "rss": {
          "food": 570000,
          "iron": 570000,
          "gold": 180000
        },
        "time": "02:50:18",
        "power": 10800,
        "exp_output_per_hour": 48960
      },
      {
        "level": 16,
        "rss": {
          "food": 1000000,
          "iron": 1000000,
          "gold": 320000
        },
        "time": "03:58:25",
        "power": 12400,
        "exp_output_per_hour": 56880
      },
      {
        "level": 17,
        "rss": {
          "food": 1300000,
          "iron": 1300000,
          "gold": 420000
        },
        "time": "05:33:47",
        "power": 14300,
        "exp_output_per_hour": 66240
      },
      {
        "level": 18,
        "rss": {
          "food": 2300000,
          "iron": 2300000,
          "gold": 740000
        },
        "time": "07:47:17",
        "power": 16800,
        "exp_output_per_hour": 77760
      },
      {
        "level": 19,
        "rss": {
          "food": 2800000,
          "iron": 2800000,
          "gold": 890000
        },
        "time": "10:54:12",
        "power": 19500,
        "exp_output_per_hour": 92160
      },
      {
        "level": 20,
        "rss": {
          "food": 5000000,
          "iron": 5000000,
          "gold": 1600000
        },
        "time": "15:15:52",
        "power": 23100,
        "exp_output_per_hour": 108000
      },
      {
        "level": 21,
        "rss": {
          "food": 7000000,
          "iron": 7000000,
          "gold": 2200000
        },
        "time": "19:50:38",
        "power": 27400,
        "exp_output_per_hour": 118080
      },
      {
        "level": 22,
        "rss": {
          "food": 9100000,
          "iron": 9100000,
          "gold": 2900000
        },
        "time": "1d 01:47:49",
        "power": 32200,
        "exp_output_per_hour": 128160
      },
      {
        "level": 23,
        "rss": {
          "food": 11000000,
          "iron": 11000000,
          "gold": 3600000
        },
        "time": "1d 09:32:09",
        "power": 37500,
        "exp_output_per_hour": 138240
      },
      {
        "level": 24,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 4500000
        },
        "time": "1d 22:57:01",
        "power": 43500,
        "exp_output_per_hour": 148320
      },
      {
        "level": 25,
        "rss": {
          "food": 24000000,
          "iron": 24000000,
          "gold": 7700000
        },
        "time": "2d 17:43:49",
        "power": 51300,
        "exp_output_per_hour": 162000
      },
      {
        "level": 26,
        "rss": {
          "food": 34000000,
          "iron": 34000000,
          "gold": 11000000
        },
        "time": "3d 20:01:20",
        "power": 60600,
        "exp_output_per_hour": 175680
      },
      {
        "level": 27,
        "rss": {
          "food": 44000000,
          "iron": 44000000,
          "gold": 14000000
        },
        "time": "5d 08:51:32",
        "power": 71200,
        "exp_output_per_hour": 189360
      },
      {
        "level": 28,
        "rss": {
          "food": 61000000,
          "iron": 61000000,
          "gold": 20000000
        },
        "time": "7d 12:21:48",
        "power": 83700,
        "exp_output_per_hour": 211680
      },
      {
        "level": 29,
        "rss": {
          "food": 86000000,
          "iron": 86000000,
          "gold": 28000000
        },
        "time": "9d 18:01:40",
        "power": 98500,
        "exp_output_per_hour": 234720
      },
      {
        "level": 30,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 39000000
        },
        "time": "12d 16:42:10",
        "power": 116000,
        "exp_output_per_hour": 259200
      }
    ]
  },
  {
    "id": "oil-well",
    "name": "Oil Well",
    "description": "Generates oil for you. Higher levels increase oil production rate.",
    "gameDescription": "It produces oil",
    "levels": [
      {
        "level": 1,
        "power": 600,
        "oil_output_per_hour": 60,
        "max_production_time": "8h 8m"
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "0",
        "power": 1200,
        "oil_output_per_hour": 120,
        "max_production_time": "8h 16m"
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "0",
        "power": 1800,
        "oil_output_per_hour": 180,
        "max_production_time": "8h 24m"
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "0",
        "power": 2400,
        "oil_output_per_hour": 240,
        "max_production_time": "8h 32m"
      },
      {
        "level": 5,
        "rss": {
          "food": 1700,
          "iron": 5100,
          "gold": 0
        },
        "time": "0",
        "power": 3000,
        "oil_output_per_hour": 300,
        "max_production_time": "8h 40m"
      },
      {
        "level": 6,
        "rss": {
          "food": 5100,
          "iron": 15000,
          "gold": 0
        },
        "time": "0",
        "power": 3600,
        "oil_output_per_hour": 360,
        "max_production_time": "8h 48m"
      },
      {
        "level": 7,
        "rss": {
          "food": 10000,
          "iron": 30000,
          "gold": 0
        },
        "time": "0",
        "power": 4200,
        "oil_output_per_hour": 420,
        "max_production_time": "8h 56m"
      },
      {
        "level": 8,
        "rss": {
          "food": 16000,
          "iron": 49000,
          "gold": 0
        },
        "time": "0",
        "power": 4800,
        "oil_output_per_hour": 480,
        "max_production_time": "9h 4m"
      },
      {
        "level": 9,
        "rss": {
          "food": 26000,
          "iron": 78000,
          "gold": 0
        },
        "time": "0",
        "power": 5400,
        "oil_output_per_hour": 540,
        "max_production_time": "9h 12m"
      },
      {
        "level": 10,
        "rss": {
          "food": 31000,
          "iron": 93000,
          "gold": 20000
        },
        "time": "0",
        "power": 6000,
        "oil_output_per_hour": 600,
        "max_production_time": "9h 20m"
      },
      {
        "level": 11,
        "rss": {
          "food": 78000,
          "iron": 230000,
          "gold": 50000
        },
        "time": "0",
        "power": 6700,
        "oil_output_per_hour": 660,
        "max_production_time": "9h 28m"
      },
      {
        "level": 12,
        "rss": {
          "food": 130000,
          "iron": 400000,
          "gold": 85000
        },
        "time": "0",
        "power": 7600,
        "oil_output_per_hour": 720,
        "max_production_time": "9h 36m"
      },
      {
        "level": 13,
        "rss": {
          "food": 150000,
          "iron": 440000,
          "gold": 93000
        },
        "time": "0",
        "power": 8500,
        "oil_output_per_hour": 780,
        "max_production_time": "9h 44m"
      },
      {
        "level": 14,
        "rss": {
          "food": 200000,
          "iron": 610000,
          "gold": 130000
        },
        "time": "0",
        "power": 9600,
        "oil_output_per_hour": 840,
        "max_production_time": "9h 52m"
      },
      {
        "level": 15,
        "rss": {
          "food": 290000,
          "iron": 860000,
          "gold": 180000
        },
        "time": "0",
        "power": 10900,
        "oil_output_per_hour": 900,
        "max_production_time": "10h"
      },
      {
        "level": 16,
        "rss": {
          "food": 510000,
          "iron": 1430000,
          "gold": 320000
        },
        "time": "0",
        "power": 12500,
        "oil_output_per_hour": 960,
        "max_production_time": "10h 8m"
      },
      {
        "level": 17,
        "rss": {
          "food": 660000,
          "iron": 2000000,
          "gold": 420000
        },
        "time": "0",
        "power": 14400,
        "oil_output_per_hour": 1020,
        "max_production_time": "10h 16m"
      },
      {
        "level": 18,
        "rss": {
          "food": 1200000,
          "iron": 3440000,
          "gold": 740000
        },
        "time": "0",
        "power": 16900,
        "oil_output_per_hour": 1080,
        "max_production_time": "10h 24m"
      },
      {
        "level": 19,
        "rss": {
          "food": 1300000,
          "iron": 4200000,
          "gold": 890000
        },
        "time": "0",
        "power": 19600,
        "oil_output_per_hour": 1140,
        "max_production_time": "10h 32m"
      },
      {
        "level": 20,
        "rss": {
          "food": 2500000,
          "iron": 7450000,
          "gold": 1600000
        },
        "time": "0",
        "power": 23200,
        "oil_output_per_hour": 1200,
        "max_production_time": "10h 40m"
      },
      {
        "level": 21,
        "rss": {
          "food": 3400000,
          "iron": 10000000,
          "gold": 2100000
        },
        "time": "0",
        "power": 27400,
        "oil_output_per_hour": 1260,
        "max_production_time": "10h 48m"
      },
      {
        "level": 22,
        "rss": {
          "food": 4500000,
          "iron": 14000000,
          "gold": 2900000
        },
        "time": "0",
        "power": 32300,
        "oil_output_per_hour": 1320,
        "max_production_time": "10h 56m"
      },
      {
        "level": 23,
        "rss": {
          "food": 5600000,
          "iron": 17000000,
          "gold": 3600000
        },
        "time": "0",
        "power": 37700,
        "oil_output_per_hour": 1380,
        "max_production_time": "11h 4m"
      },
      {
        "level": 24,
        "rss": {
          "food": 7100000,
          "iron": 21000000,
          "gold": 4500000
        },
        "time": "0",
        "power": 43700,
        "oil_output_per_hour": 1440,
        "max_production_time": "11h 12m"
      },
      {
        "level": 25,
        "rss": {
          "food": 12000000,
          "iron": 36000000,
          "gold": 7700000
        },
        "time": "0",
        "power": 51500,
        "oil_output_per_hour": 1500,
        "max_production_time": "11h 20m"
      },
      {
        "level": 26,
        "rss": {
          "food": 17000000,
          "iron": 51000000,
          "gold": 11000000
        },
        "time": "0",
        "power": 60800,
        "oil_output_per_hour": 1560,
        "max_production_time": "11h 28m"
      },
      {
        "level": 27,
        "rss": {
          "food": 22000000,
          "iron": 66000000,
          "gold": 14000000
        },
        "time": "0",
        "power": 71400,
        "oil_output_per_hour": 1620,
        "max_production_time": "11h 36m"
      },
      {
        "level": 28,
        "rss": {
          "food": 31000000,
          "iron": 92000000,
          "gold": 20000000
        },
        "time": "0",
        "power": 84000,
        "oil_output_per_hour": 1680,
        "max_production_time": "11h 44m"
      },
      {
        "level": 29,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 28000000
        },
        "time": "0",
        "power": 98900,
        "oil_output_per_hour": 1740,
        "max_production_time": "11h 52m"
      },
      {
        "level": 30,
        "rss": {
          "food": 60000000,
          "iron": 180000000,
          "gold": 39000000
        },
        "time": "0",
        "power": 116400,
        "oil_output_per_hour": 1800,
        "max_production_time": "12h"
      },
      {
        "level": 31,
        "rss": {
          "food": 79000000,
          "iron": 240000000,
          "gold": 51000000
        },
        "time": "16d 18:21:15",
        "power": 136500,
        "oil_output_per_hour": 1860,
        "max_production_time": "12h"
      },
      {
        "level": 32,
        "rss": {
          "food": 100000000,
          "iron": 310000000,
          "gold": 65000000
        },
        "time": "21d 12:21:17",
        "power": 159300,
        "oil_output_per_hour": 1920,
        "max_production_time": "12h"
      },
      {
        "level": 33,
        "rss": {
          "food": 130000000,
          "iron": 380000000,
          "gold": 82000000
        },
        "time": "0",
        "power": 184800,
        "oil_output_per_hour": 1980,
        "max_production_time": "12h"
      },
      {
        "level": 34,
        "rss": {
          "food": 150000000,
          "iron": 450000000,
          "gold": 97000000
        },
        "time": "0",
        "power": 212400,
        "oil_output_per_hour": 2040,
        "max_production_time": "12h"
      },
      {
        "level": 35,
        "rss": {
          "food": 180000000,
          "iron": 530000000,
          "gold": 110000000
        },
        "time": "37d 06:35:04",
        "power": 242300,
        "oil_output_per_hour": 2100,
        "max_production_time": "12h"
      }
    ]
  },
  {
    "id": "armament-institute",
    "name": "Armament Institute",
    "description": "Allows you to research 4 Armaments for your troops to unlock T11 troops.",
    "gameDescription": "Research Armaments to unlock a higher-level unit",
    "unlockLevels": [
      27
    ],
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 0,
          "iron": 0,
          "gold": 0
        },
        "time": "6"
      }
    ]
  },
  {
    "id": "recon-plane",
    "name": "Recon Plane",
    "description": "Allows you to scout other players. Higher levels increase the speed at which your planes move.",
    "gameDescription": "Keep gathering data",
    "unlockLevels": [
      11
    ],
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 0,
          "iron": 0,
          "gold": 0
        },
        "time": "0"
      },
      {
        "level": 23,
        "rss": {
          "food": 34000000,
          "iron": 34000000,
          "gold": 5300000
        },
        "time": "8d 09:12:52"
      },
      {
        "level": 30,
        "rss": {
          "food": 340000000,
          "iron": 340000000,
          "gold": 54780000
        },
        "time": "76d 04:52:58"
      }
    ]
  },
  {
    "id": "squad",
    "name": "Squad",
    "description": "Allows you to create squads of heroes. Higher levels increase the march speed of the specific squad.",
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 40,
          "iron": 40,
          "gold": 0
        },
        "time": "00:00:04",
        "boost_squad_general_march_speed": "0.5%"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "boost_squad_general_march_speed": "1%"
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47",
        "boost_squad_general_march_speed": "1.5%"
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57",
        "boost_squad_general_march_speed": "2%"
      },
      {
        "level": 5,
        "rss": {
          "food": 14000,
          "iron": 14000,
          "gold": 0
        },
        "time": "00:11:42",
        "boost_squad_general_march_speed": "2.5%"
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 61000,
          "gold": 0
        },
        "time": "00:35:06",
        "boost_squad_general_march_speed": "3%"
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 0
        },
        "time": "01:10:12",
        "boost_squad_general_march_speed": "3.5%"
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 190000,
          "gold": 0
        },
        "time": "02:20:24",
        "boost_squad_general_march_speed": "4%"
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 310000,
          "gold": 50000
        },
        "time": "03:16:34",
        "boost_squad_general_march_speed": "4.5%"
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 370000,
          "gold": 60000
        },
        "time": "04:15:32",
        "boost_squad_general_march_speed": "5%"
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 930000,
          "gold": 150000
        },
        "time": "05:32:12",
        "boost_squad_general_march_speed": "5.5%"
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 1600000,
          "gold": 250000
        },
        "time": "07:11:51",
        "boost_squad_general_march_speed": "6%"
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 1700000,
          "gold": 280000
        },
        "time": "09:21:24",
        "boost_squad_general_march_speed": "6.5%"
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 2400000,
          "gold": 390000
        },
        "time": "12:09:49",
        "boost_squad_general_march_speed": "7%"
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 3400000,
          "gold": 550000
        },
        "time": "17:01:45",
        "boost_squad_general_march_speed": "7.5%"
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 6100000,
          "gold": 970000
        },
        "time": "23:50:27",
        "boost_squad_general_march_speed": "8%"
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 7900000,
          "gold": 1300000
        },
        "time": "1d 09:22:37",
        "boost_squad_general_march_speed": "8.5%"
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 2200000
        },
        "time": "1d 22:43:40",
        "boost_squad_general_march_speed": "9%"
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 17000000,
          "gold": 2700000
        },
        "time": "2d 17:25:07",
        "boost_squad_general_march_speed": "9.5%"
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 30000000,
          "gold": 4800000
        },
        "time": "3d 19:35:10",
        "boost_squad_general_march_speed": "10%"
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 42000000,
          "gold": 6700000
        },
        "time": "4d 23:03:43",
        "boost_squad_general_march_speed": "10.5%"
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 54000000,
          "gold": 8700000
        },
        "time": "6d 10:46:49",
        "boost_squad_general_march_speed": "11%"
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 68000000,
          "gold": 11000000
        },
        "time": "8d 09:12:52",
        "boost_squad_general_march_speed": "11.5%"
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 85000000,
          "gold": 14000000
        },
        "time": "11d 17:42:01",
        "boost_squad_general_march_speed": "12%"
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 140000000,
          "gold": 23000000
        },
        "time": "16d 10:22:49",
        "boost_squad_general_march_speed": "12.5%"
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 200000000,
          "gold": 32000000
        },
        "time": "23d 01:47:56",
        "boost_squad_general_march_speed": "13%"
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 260000000,
          "gold": 42000000
        },
        "time": "32d 05:25:47",
        "boost_squad_general_march_speed": "13.5%"
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 370000000,
          "gold": 59000000
        },
        "time": "45d 02:10:45",
        "boost_squad_general_march_speed": "14%"
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 520000000,
          "gold": 83000000
        },
        "time": "58d 14:49:58",
        "boost_squad_general_march_speed": "14.5%"
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 720000000,
          "gold": 120000000
        },
        "time": "76d 05:39:38",
        "boost_squad_general_march_speed": "15%"
      },
      {
        "level": 31,
        "rss": {
          "food": 746110000,
          "iron": 746110000,
          "gold": 122780000,
          "oil": 85000
        },
        "time": "83d 19:46:15",
        "boost_squad_general_march_speed": "15.5%"
      },
      {
        "level": 32,
        "rss": {
          "food": 821660000,
          "iron": 821660000,
          "gold": 132220000,
          "oil": 136000
        },
        "time": "92d 04:56:53",
        "boost_squad_general_march_speed": "16%"
      },
      {
        "level": 33,
        "rss": {
          "food": 960000000,
          "iron": 960000000,
          "gold": 150000000,
          "oil": 244800
        },
        "time": "101d 10:14:34",
        "boost_squad_general_march_speed": "16.5%"
      },
      {
        "level": 34,
        "rss": {
          "food": 1000000000,
          "iron": 1000000000,
          "gold": 160000000,
          "oil": 440640
        },
        "time": "106d 11:57:18",
        "boost_squad_general_march_speed": "17%"
      },
      {
        "level": 35,
        "rss": {
          "food": 1100000000,
          "iron": 1100000000,
          "gold": 170000000,
          "oil": 881280
        },
        "time": "111d 19:45:10",
        "boost_squad_general_march_speed": "17.5%"
      }
    ]
  },
  {
    "id": "tactical-institute",
    "name": "Tactical Institute",
    "description": "Produces training guidebooks for your overlord (gorilla). Higher levels increase the amount of training guidebooks produced.",
    "gameDescription": "Produces items for Overlord training levels",
    "requiresData": true,
    "specialThanks": "Thanks to #227 BADMAN for providing data for level 30+",
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 60,
          "iron": 60,
          "gold": 0
        },
        "time": "00:00:06"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12"
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47"
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57"
      },
      {
        "level": 5,
        "rss": {
          "food": 6800,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:05:51"
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42"
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:23:24"
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "00:46:48"
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "01:05:32"
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "01:25:11"
      },
      {
        "level": 11,
        "rss": {
          "food": 310000,
          "iron": 310000,
          "gold": 150000
        },
        "time": "01:50:44"
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "02:23:57"
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "03:07:08"
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "04:03:17"
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "05:40:35"
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "07:57:09"
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "11:07:33"
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "15:34:34"
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "21:48:23"
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "1d 06:31:44"
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "1d 15:41:15"
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "2d 03:46:09"
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "2d 19:28:49"
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "3d 21:54:01"
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "5d 11:21:17"
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "7d 16:02:39",
        "training_guidebook_output_hr": "52",
        "power": 88000,
        "max_production_time": "11:28:00"
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "10d 17:39:43",
        "training_guidebook_output_hr": "54",
        "power": 103700,
        "max_production_time": "11:36:00"
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "15d 00:50:15",
        "training_guidebook_output_hr": "56",
        "power": 0,
        "max_production_time": "11:44:00"
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "19d 13:16:40",
        "training_guidebook_output_hr": "58",
        "power": 0,
        "max_production_time": "11:52:00"
      },
      {
        "level": 30,
        "rss": {
          "food": 0,
          "iron": 0,
          "gold": 0
        },
        "time": "0",
        "training_guidebook_output_hr": "60",
        "power": 170100,
        "max_production_time": "12:00:00"
      },
      {
        "level": 31,
        "rss": {
          "food": 290000000,
          "iron": 290000000,
          "gold": 140000000
        },
        "time": "30d 17:38:58",
        "training_guidebook_output_hr": "62",
        "power": 198700,
        "max_production_time": "12:00:00"
      },
      {
        "level": 32,
        "rss": {
          "food": 350000000,
          "iron": 350000000,
          "gold": 170000000
        },
        "time": "36d 21:10:45",
        "training_guidebook_output_hr": "64",
        "power": 230100,
        "max_production_time": "12:00:00"
      },
      {
        "level": 33,
        "rss": {
          "food": 420000000,
          "iron": 420000000,
          "gold": 200000000
        },
        "time": "43d 22:50:19",
        "training_guidebook_output_hr": "66",
        "power": 264400,
        "max_production_time": "12:00:00"
      },
      {
        "level": 34,
        "rss": {
          "food": 470000000,
          "iron": 470000000,
          "gold": 230000000
        },
        "time": "49d 16:46:45",
        "training_guidebook_output_hr": "68",
        "power": 300800,
        "max_production_time": "12:00:00"
      },
      {
        "level": 35,
        "rss": {
          "food": 530000000,
          "iron": 530000000,
          "gold": 250000000
        },
        "time": "55d 21:52:35",
        "training_guidebook_output_hr": "70",
        "power": 339300,
        "max_production_time": "12:00:00"
      }
    ]
  },
  {
    "id": "drone-parts-workshop",
    "name": "Drone Parts Workshop",
    "description": "Produces drone parts for your drone. Higher levels increase the amount of drone parts produced.",
    "gameDescription": "It produces Drone Parts",
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 10,
          "iron": 10,
          "gold": 0
        },
        "time": "00:00:06",
        "power": 700,
        "parts_production_time": "5h 56m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12",
        "power": 1400,
        "parts_production_time": "5h 52m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 3,
        "rss": {
          "food": 700,
          "iron": 700,
          "gold": 0
        },
        "time": "00:00:47",
        "power": 2100,
        "parts_production_time": "5h 48m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 4,
        "rss": {
          "food": 1800,
          "iron": 1800,
          "gold": 0
        },
        "time": "00:01:57",
        "power": 2800,
        "parts_production_time": "5h 44m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 5,
        "rss": {
          "food": 6700,
          "iron": 6700,
          "gold": 0
        },
        "time": "00:05:51",
        "power": 3500,
        "parts_production_time": "5h 40m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 6,
        "rss": {
          "food": 20000,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42",
        "power": 4200,
        "parts_production_time": "5h 36m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 7,
        "rss": {
          "food": 41000,
          "iron": 41000,
          "gold": 0
        },
        "time": "00:23:24",
        "power": 4900,
        "parts_production_time": "5h 32m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 8,
        "rss": {
          "food": 65000,
          "iron": 65000,
          "gold": 0
        },
        "time": "00:46:48",
        "power": 5600,
        "parts_production_time": "5h 28m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 9,
        "rss": {
          "food": 100000,
          "iron": 100000,
          "gold": 50000
        },
        "time": "01:05:32",
        "power": 6300,
        "parts_production_time": "5h 24m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 10,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 60000
        },
        "time": "01:25:11",
        "power": 7000,
        "parts_production_time": "5h 20m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 11,
        "rss": {
          "food": 340000,
          "iron": 340000,
          "gold": 160000
        },
        "time": "01:50:44",
        "power": 8000,
        "parts_production_time": "5h 16m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 12,
        "rss": {
          "food": 530000,
          "iron": 530000,
          "gold": 250000
        },
        "time": "02:23:57",
        "power": 9300,
        "parts_production_time": "5h 12m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 13,
        "rss": {
          "food": 580000,
          "iron": 580000,
          "gold": 280000
        },
        "time": "03:07:08",
        "power": 10600,
        "parts_production_time": "5h 08m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 14,
        "rss": {
          "food": 810000,
          "iron": 810000,
          "gold": 390000
        },
        "time": "04:03:17",
        "power": 12200,
        "parts_production_time": "5h 04m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 15,
        "rss": {
          "food": 1100000,
          "iron": 1100000,
          "gold": 550000
        },
        "time": "05:40:35",
        "power": 14000,
        "parts_production_time": "4h 00m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 16,
        "rss": {
          "food": 2000000,
          "iron": 2000000,
          "gold": 970000
        },
        "time": "07:57:09",
        "power": 16400,
        "parts_production_time": "4h 56m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 17,
        "rss": {
          "food": 2600000,
          "iron": 2600000,
          "gold": 1300000
        },
        "time": "11:07:33",
        "power": 19200,
        "parts_production_time": "4h 52m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 18,
        "rss": {
          "food": 4600000,
          "iron": 4600000,
          "gold": 2200000
        },
        "time": "15:34:34",
        "power": 22800,
        "parts_production_time": "4h 48m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 19,
        "rss": {
          "food": 5500000,
          "iron": 5500000,
          "gold": 2700000
        },
        "time": "21:48:23",
        "power": 26800,
        "parts_production_time": "4h 44m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 20,
        "rss": {
          "food": 10000000,
          "iron": 10000000,
          "gold": 4800000
        },
        "time": "1d 06:31:44",
        "power": 32100,
        "parts_production_time": "4h 40m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 21,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6700000
        },
        "time": "1d 15:41:15",
        "power": 38400,
        "parts_production_time": "4h 36m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 22,
        "rss": {
          "food": 18000000,
          "iron": 18000000,
          "gold": 8700000
        },
        "time": "2d 03:46:09",
        "power": 45600,
        "parts_production_time": "4h 32m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 23,
        "rss": {
          "food": 23000000,
          "iron": 23000000,
          "gold": 11000000
        },
        "time": "2d 19:28:49",
        "power": 53700,
        "parts_production_time": "4h 28m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 24,
        "rss": {
          "food": 28000000,
          "iron": 28000000,
          "gold": 14000000
        },
        "time": "3d 21:54:01",
        "power": 62700,
        "parts_production_time": "4h 24m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 25,
        "rss": {
          "food": 48000000,
          "iron": 48000000,
          "gold": 23000000
        },
        "time": "5d 11:21:17",
        "power": 74300,
        "parts_production_time": "4h 20m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 26,
        "rss": {
          "food": 67000000,
          "iron": 67000000,
          "gold": 32000000
        },
        "time": "7d 16:02:39",
        "power": 88000,
        "parts_production_time": "4h 16m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 27,
        "rss": {
          "food": 88000000,
          "iron": 88000000,
          "gold": 42000000
        },
        "time": "10d 16:13:03",
        "power": 103700,
        "parts_production_time": "4h 12m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 28,
        "rss": {
          "food": 120000000,
          "iron": 120000000,
          "gold": 59000000
        },
        "time": "15d 00:50:15",
        "power": 122100,
        "parts_production_time": "4h 08m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 29,
        "rss": {
          "food": 170000000,
          "iron": 170000000,
          "gold": 83000000
        },
        "time": "19d 13:16:40",
        "power": 144000,
        "parts_production_time": "4h 04m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 30,
        "rss": {
          "food": 240000000,
          "iron": 240000000,
          "gold": 120000000
        },
        "time": "25d 09:51:00",
        "power": 170100,
        "parts_production_time": "4h 00m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 31,
        "rss": {
          "food": 290000000,
          "iron": 290000000,
          "gold": 140000000
        },
        "time": "30d 17:38:58",
        "power": 198700,
        "parts_production_time": "3h 56m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 32,
        "rss": {
          "food": 350000000,
          "iron": 350000000,
          "gold": 170000000
        },
        "time": "36d 21:10:45",
        "power": 230100,
        "parts_production_time": "3h 52m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 33,
        "rss": {
          "food": 420000000,
          "iron": 420000000,
          "gold": 200000000
        },
        "time": "43d 22:50:19",
        "power": 264400,
        "parts_production_time": "3h 48m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 34,
        "rss": {
          "food": 443900000,
          "iron": 443900000,
          "gold": 217200000
        },
        "time": "49d 16:46:45",
        "power": 300800,
        "parts_production_time": "3h 44m",
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 35,
        "rss": {
          "food": 500500000,
          "iron": 500500000,
          "gold": 235000000
        },
        "time": "55d 21:52:35",
        "power": 339300,
        "parts_production_time": "3h 40m",
        "max_production_time": "1d 00:00:00"
      }
    ]
  },
  {
    "id": "coin-vault",
    "name": "Coin Vault",
    "description": "Protects your coins from being stolen. Higher levels increase the amount of coins that can be protected.",
    "gameDescription": "Protect some coins from plundering",
    "unlockLevels": [
      15
    ],
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 60,
          "iron": 60,
          "gold": 0
        },
        "time": "00:00:06"
      },
      {
        "level": 2,
        "rss": {
          "food": 150,
          "iron": 150,
          "gold": 0
        },
        "time": "00:00:12"
      },
      {
        "level": 3,
        "rss": {
          "food": 680,
          "iron": 680,
          "gold": 0
        },
        "time": "00:00:47"
      },
      {
        "level": 4,
        "rss": {
          "food": 1700,
          "iron": 1700,
          "gold": 0
        },
        "time": "00:01:57"
      },
      {
        "level": 5,
        "rss": {
          "food": 14000,
          "iron": 14000,
          "gold": 0
        },
        "time": "00:11:42"
      },
      {
        "level": 6,
        "rss": {
          "food": 61000,
          "iron": 61000,
          "gold": 0
        },
        "time": "00:35:06"
      },
      {
        "level": 7,
        "rss": {
          "food": 120000,
          "iron": 120000,
          "gold": 0
        },
        "time": "01:10:12"
      },
      {
        "level": 8,
        "rss": {
          "food": 190000,
          "iron": 190000,
          "gold": 0
        },
        "time": "02:20:24"
      },
      {
        "level": 9,
        "rss": {
          "food": 310000,
          "iron": 310000,
          "gold": 150000
        },
        "time": "03:16:34"
      },
      {
        "level": 10,
        "rss": {
          "food": 370000,
          "iron": 370000,
          "gold": 180000
        },
        "time": "04:15:32"
      },
      {
        "level": 11,
        "rss": {
          "food": 930000,
          "iron": 930000,
          "gold": 450000
        },
        "time": "05:32:12"
      },
      {
        "level": 12,
        "rss": {
          "food": 1600000,
          "iron": 1600000,
          "gold": 760000
        },
        "time": "07:11:51"
      },
      {
        "level": 13,
        "rss": {
          "food": 1700000,
          "iron": 1700000,
          "gold": 840000
        },
        "time": "09:21:24"
      },
      {
        "level": 14,
        "rss": {
          "food": 2400000,
          "iron": 2400000,
          "gold": 1200000
        },
        "time": "12:09:49"
      },
      {
        "level": 15,
        "rss": {
          "food": 3400000,
          "iron": 3400000,
          "gold": 1600000
        },
        "time": "17:01:45"
      },
      {
        "level": 16,
        "rss": {
          "food": 6100000,
          "iron": 6100000,
          "gold": 2900000
        },
        "time": "23:50:27"
      },
      {
        "level": 17,
        "rss": {
          "food": 7900000,
          "iron": 7900000,
          "gold": 3800000
        },
        "time": "1d 09:22:37"
      },
      {
        "level": 18,
        "rss": {
          "food": 14000000,
          "iron": 14000000,
          "gold": 6600000
        },
        "time": "1d 22:43:40"
      },
      {
        "level": 19,
        "rss": {
          "food": 17000000,
          "iron": 17000000,
          "gold": 8000000
        },
        "time": "2d 17:25:07"
      },
      {
        "level": 20,
        "rss": {
          "food": 30000000,
          "iron": 30000000,
          "gold": 14000000
        },
        "time": "3d 19:35:10"
      },
      {
        "level": 21,
        "rss": {
          "food": 42000000,
          "iron": 42000000,
          "gold": 20000000
        },
        "time": "4d 23:03:43"
      },
      {
        "level": 22,
        "rss": {
          "food": 54000000,
          "iron": 54000000,
          "gold": 26000000
        },
        "time": "6d 10:46:49"
      },
      {
        "level": 23,
        "rss": {
          "food": 68000000,
          "iron": 68000000,
          "gold": 33000000
        },
        "time": "8d 09:12:52"
      },
      {
        "level": 24,
        "rss": {
          "food": 85000000,
          "iron": 85000000,
          "gold": 41000000
        },
        "time": "11d 17:42:01"
      },
      {
        "level": 25,
        "rss": {
          "food": 140000000,
          "iron": 140000000,
          "gold": 69000000
        },
        "time": "16d 10:22:49"
      },
      {
        "level": 26,
        "rss": {
          "food": 200000000,
          "iron": 200000000,
          "gold": 97000000
        },
        "time": "23d 01:47:56"
      },
      {
        "level": 27,
        "rss": {
          "food": 260000000,
          "iron": 260000000,
          "gold": 130000000
        },
        "time": "32d 05:25:47"
      },
      {
        "level": 28,
        "rss": {
          "food": 370000000,
          "iron": 370000000,
          "gold": 180000000
        },
        "time": "45d 02:10:45"
      },
      {
        "level": 29,
        "rss": {
          "food": 520000000,
          "iron": 520000000,
          "gold": 250000000
        },
        "time": "58d 14:49:58"
      },
      {
        "level": 30,
        "rss": {
          "food": 720000000,
          "iron": 720000000,
          "gold": 350000000
        },
        "time": "76d 05:39:38"
      },
      {
        "level": 31,
        "rss": {
          "food": 840000000,
          "iron": 840000000,
          "gold": 410000000,
          "oil": 810000
        },
        "time": "83d 19:46:15"
      },
      {
        "level": 32,
        "rss": {
          "food": 950000000,
          "iron": 950000000,
          "gold": 460000000,
          "oil": 1296000
        },
        "time": "92d 04:56:53"
      },
      {
        "level": 33,
        "rss": {
          "food": 1100000000,
          "iron": 1100000000,
          "gold": 530000000,
          "oil": 2203200
        },
        "time": "101d 10:14:34"
      },
      {
        "level": 34,
        "rss": {
          "food": 1200000000,
          "iron": 1200000000,
          "gold": 580000000,
          "oil": 3965760
        },
        "time": "106d 11:57:18"
      },
      {
        "level": 35,
        "rss": {
          "food": 1300000000,
          "iron": 1300000000,
          "gold": 640000000,
          "oil": 7931520
        },
        "time": "111d 20:11:50"
      }
    ]
  },
  {
    "id": "food-warehouse",
    "name": "Food Warehouse",
    "description": "Protects your food from being stolen. Higher levels increase the amount of food that can be protected.",
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 20,
          "iron": 60,
          "gold": 0
        },
        "time": "00:00:04"
      },
      {
        "level": 2,
        "rss": {
          "food": 75,
          "iron": 230,
          "gold": 0
        },
        "time": "00:00:12"
      },
      {
        "level": 3,
        "rss": {
          "food": 340,
          "iron": 1000,
          "gold": 0
        },
        "time": "00:00:47"
      },
      {
        "level": 4,
        "rss": {
          "food": 840,
          "iron": 2500,
          "gold": 0
        },
        "time": "00:01:57"
      },
      {
        "level": 5,
        "rss": {
          "food": 6800,
          "iron": 20000,
          "gold": 0
        },
        "time": "00:11:42"
      },
      {
        "level": 6,
        "rss": {
          "food": 30000,
          "iron": 91000,
          "gold": 0
        },
        "time": "00:35:06"
      },
      {
        "level": 7,
        "rss": {
          "food": 61000,
          "iron": 180000,
          "gold": 0
        },
        "time": "01:10:12"
      },
      {
        "level": 8,
        "rss": {
          "food": 97000,
          "iron": 290000,
          "gold": 0
        },
        "time": "02:20:24"
      },
      {
        "level": 9,
        "rss": {
          "food": 160000,
          "iron": 470000,
          "gold": 150000
        },
        "time": "03:16:34"
      },
      {
        "level": 10,
        "rss": {
          "food": 190000,
          "iron": 560000,
          "gold": 180000
        },
        "time": "04:15:32"
      },
      {
        "level": 11,
        "rss": {
          "food": 470000,
          "iron": 1400000,
          "gold": 450000
        },
        "time": "05:32:12"
      },
      {
        "level": 12,
        "rss": {
          "food": 790000,
          "iron": 2400000,
          "gold": 760000
        },
        "time": "07:11:51"
      },
      {
        "level": 13,
        "rss": {
          "food": 870000,
          "iron": 2600000,
          "gold": 840000
        },
        "time": "09:21:24"
      },
      {
        "level": 14,
        "rss": {
          "food": 1200000,
          "iron": 3700000,
          "gold": 1200000
        },
        "time": "12:09:49"
      },
      {
        "level": 15,
        "rss": {
          "food": 1700000,
          "iron": 5100000,
          "gold": 1600000
        },
        "time": "17:01:45"
      },
      {
        "level": 16,
        "rss": {
          "food": 3000000,
          "iron": 9100000,
          "gold": 2900000
        },
        "time": "23:50:27"
      },
      {
        "level": 17,
        "rss": {
          "food": 4000000,
          "iron": 12000000,
          "gold": 3800000
        },
        "time": "1d 09:22:37"
      },
      {
        "level": 18,
        "rss": {
          "food": 6900000,
          "iron": 21000000,
          "gold": 6600000
        },
        "time": "1d 22:43:40"
      },
      {
        "level": 19,
        "rss": {
          "food": 8300000,
          "iron": 25000000,
          "gold": 8000000
        },
        "time": "2d 17:25:07"
      },
      {
        "level": 20,
        "rss": {
          "food": 15000000,
          "iron": 45000000,
          "gold": 14000000
        },
        "time": "3d 19:35:10"
      },
      {
        "level": 21,
        "rss": {
          "food": 21000000,
          "iron": 63000000,
          "gold": 20000000
        },
        "time": "4d 23:03:43"
      },
      {
        "level": 22,
        "rss": {
          "food": 27000000,
          "iron": 82000000,
          "gold": 26000000
        },
        "time": "6d 10:46:49"
      },
      {
        "level": 23,
        "rss": {
          "food": 34000000,
          "iron": 100000000,
          "gold": 33000000
        },
        "time": "8d 09:12:52"
      },
      {
        "level": 24,
        "rss": {
          "food": 43000000,
          "iron": 130000000,
          "gold": 41000000
        },
        "time": "11d 17:42:01"
      },
      {
        "level": 25,
        "rss": {
          "food": 72000000,
          "iron": 220000000,
          "gold": 69000000
        },
        "time": "16d 10:22:49"
      },
      {
        "level": 26,
        "rss": {
          "food": 100000000,
          "iron": 300000000,
          "gold": 97000000
        },
        "time": "23d 01:47:56"
      },
      {
        "level": 27,
        "rss": {
          "food": 130000000,
          "iron": 390000000,
          "gold": 130000000
        },
        "time": "32d 05:25:47"
      },
      {
        "level": 28,
        "rss": {
          "food": 180000000,
          "iron": 550000000,
          "gold": 180000000
        },
        "time": "45d 02:10:45"
      },
      {
        "level": 29,
        "rss": {
          "food": 260000000,
          "iron": 770000000,
          "gold": 250000000
        },
        "time": "58d 14:49:58"
      },
      {
        "level": 30,
        "rss": {
          "food": 360000000,
          "iron": 1100000000,
          "gold": 350000000
        },
        "time": "76d 05:39:38"
      }
    ]
  },
  {
    "id": "iron-warehouse",
    "name": "Iron Warehouse",
    "description": "Protects your iron from being stolen. Higher levels increase the amount of iron that can be protected.",
    "gameDescription": "Protect some iron from plundering",
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "food": 60,
          "iron": 20,
          "gold": 0
        },
        "time": "00:00:04"
      },
      {
        "level": 2,
        "rss": {
          "food": 230,
          "iron": 75,
          "gold": 0
        },
        "time": "00:00:12"
      },
      {
        "level": 3,
        "rss": {
          "food": 1000,
          "iron": 340,
          "gold": 0
        },
        "time": "00:00:47"
      },
      {
        "level": 4,
        "rss": {
          "food": 2500,
          "iron": 840,
          "gold": 0
        },
        "time": "00:01:57"
      },
      {
        "level": 5,
        "rss": {
          "food": 20000,
          "iron": 6800,
          "gold": 0
        },
        "time": "00:11:42"
      },
      {
        "level": 6,
        "rss": {
          "food": 91000,
          "iron": 30000,
          "gold": 0
        },
        "time": "00:35:06"
      },
      {
        "level": 7,
        "rss": {
          "food": 180000,
          "iron": 61000,
          "gold": 0
        },
        "time": "01:10:12"
      },
      {
        "level": 8,
        "rss": {
          "food": 290000,
          "iron": 97000,
          "gold": 0
        },
        "time": "02:20:24"
      },
      {
        "level": 9,
        "rss": {
          "food": 470000,
          "iron": 160000,
          "gold": 150000
        },
        "time": "03:16:34"
      },
      {
        "level": 10,
        "rss": {
          "food": 560000,
          "iron": 190000,
          "gold": 180000
        },
        "time": "04:15:32"
      },
      {
        "level": 11,
        "rss": {
          "food": 1400000,
          "iron": 470000,
          "gold": 450000
        },
        "time": "05:32:12"
      },
      {
        "level": 12,
        "rss": {
          "food": 2400000,
          "iron": 790000,
          "gold": 760000
        },
        "time": "07:11:51"
      },
      {
        "level": 13,
        "rss": {
          "food": 2600000,
          "iron": 870000,
          "gold": 840000
        },
        "time": "09:21:24"
      },
      {
        "level": 14,
        "rss": {
          "food": 3700000,
          "iron": 1200000,
          "gold": 1200000
        },
        "time": "12:09:49"
      },
      {
        "level": 15,
        "rss": {
          "food": 5100000,
          "iron": 1700000,
          "gold": 1600000
        },
        "time": "17:01:45"
      },
      {
        "level": 16,
        "rss": {
          "food": 9100000,
          "iron": 3000000,
          "gold": 2900000
        },
        "time": "23:50:27"
      },
      {
        "level": 17,
        "rss": {
          "food": 12000000,
          "iron": 4000000,
          "gold": 3800000
        },
        "time": "1d 09:22:37"
      },
      {
        "level": 18,
        "rss": {
          "food": 21000000,
          "iron": 6900000,
          "gold": 6600000
        },
        "time": "1d 22:43:40"
      },
      {
        "level": 19,
        "rss": {
          "food": 25000000,
          "iron": 8300000,
          "gold": 8000000
        },
        "time": "2d 17:25:07"
      },
      {
        "level": 20,
        "rss": {
          "food": 45000000,
          "iron": 15000000,
          "gold": 14000000
        },
        "time": "3d 19:35:10"
      },
      {
        "level": 21,
        "rss": {
          "food": 63000000,
          "iron": 21000000,
          "gold": 20000000
        },
        "time": "4d 23:03:43"
      },
      {
        "level": 22,
        "rss": {
          "food": 82000000,
          "iron": 27000000,
          "gold": 26000000
        },
        "time": "6d 10:46:49"
      },
      {
        "level": 23,
        "rss": {
          "food": 100000000,
          "iron": 34000000,
          "gold": 33000000
        },
        "time": "8d 09:12:52"
      },
      {
        "level": 24,
        "rss": {
          "food": 130000000,
          "iron": 43000000,
          "gold": 41000000
        },
        "time": "11d 17:42:01"
      },
      {
        "level": 25,
        "rss": {
          "food": 220000000,
          "iron": 72000000,
          "gold": 69000000
        },
        "time": "16d 10:22:49"
      },
      {
        "level": 26,
        "rss": {
          "food": 300000000,
          "iron": 100000000,
          "gold": 97000000
        },
        "time": "23d 01:47:56"
      },
      {
        "level": 27,
        "rss": {
          "food": 390000000,
          "iron": 130000000,
          "gold": 130000000
        },
        "time": "32d 05:25:47"
      },
      {
        "level": 28,
        "rss": {
          "food": 550000000,
          "iron": 180000000,
          "gold": 180000000
        },
        "time": "45d 02:10:45"
      },
      {
        "level": 29,
        "rss": {
          "food": 770000000,
          "iron": 260000000,
          "gold": 250000000
        },
        "time": "58d 14:49:58"
      },
      {
        "level": 30,
        "rss": {
          "food": 1100000000,
          "iron": 360000000,
          "gold": 350000000
        },
        "time": "76d 05:39:38"
      }
    ]
  }
];

// ─── SEASON BUILDINGS ────────────────────────────────────────────────────────

export const SEASON_1_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "protein-farm",
    "name": "Protein Farm",
    "description": "Produces protein for you. Higher levels increase protein production rate. Protein is a seasonal resource used for building and upgrading seasonal buildings.",
    "season": 1,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "mutant crystals": 0
        },
        "time": "0",
        "power": 100,
        "protein_output_per_hour": 720,
        "season_xp": 6800
      },
      {
        "level": 2,
        "rss": {
          "mutant crystals": 1309
        },
        "time": "00:06:15",
        "power": 200,
        "protein_output_per_hour": 1440,
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "mutant crystals": 2618
        },
        "time": "00:09:23",
        "power": 400,
        "protein_output_per_hour": 2160,
        "season_xp": 7800
      },
      {
        "level": 4,
        "rss": {
          "mutant crystals": 5236
        },
        "time": "00:14:04",
        "power": 600,
        "protein_output_per_hour": 2880,
        "season_xp": 8900
      },
      {
        "level": 5,
        "rss": {
          "mutant crystals": 10472
        },
        "time": "00:21:06",
        "power": 900,
        "protein_output_per_hour": 3600,
        "season_xp": 10300
      },
      {
        "level": 6,
        "rss": {
          "mutant crystals": 15708
        },
        "time": "00:31:39",
        "power": 1300,
        "protein_output_per_hour": 4320,
        "season_xp": 11800
      },
      {
        "level": 7,
        "rss": {
          "mutant crystals": 23436
        },
        "time": "00:47:28",
        "power": 1800,
        "protein_output_per_hour": 5040,
        "season_xp": 13600
      },
      {
        "level": 8,
        "rss": {
          "mutant crystals": 35343
        },
        "time": "01:11:12",
        "power": 2400,
        "protein_output_per_hour": 5760,
        "season_xp": 15600
      },
      {
        "level": 9,
        "rss": {
          "mutant crystals": 53015
        },
        "time": "01:46:48",
        "power": 3200,
        "protein_output_per_hour": 6480,
        "season_xp": 18000
      },
      {
        "level": 10,
        "rss": {
          "mutant crystals": 79569
        },
        "time": "02:40:11",
        "power": 4200,
        "protein_output_per_hour": 7200,
        "season_xp": 20600
      },
      {
        "level": 11,
        "rss": {
          "mutant crystals": 87516
        },
        "time": "02:56:12",
        "power": 5200,
        "protein_output_per_hour": 7920,
        "season_xp": 23700
      },
      {
        "level": 12,
        "rss": {
          "mutant crystals": 96212
        },
        "time": "03:13:50",
        "power": 6300,
        "protein_output_per_hour": 8640,
        "season_xp": 26100
      },
      {
        "level": 13,
        "rss": {
          "mutant crystals": 105842
        },
        "time": "03:33:13",
        "power": 7400,
        "protein_output_per_hour": 9360,
        "season_xp": 28700
      },
      {
        "level": 14,
        "rss": {
          "mutant crystals": 116408
        },
        "time": "03:54:32",
        "power": 8600,
        "protein_output_per_hour": 10080,
        "season_xp": 31600
      },
      {
        "level": 15,
        "rss": {
          "mutant crystals": 128095
        },
        "time": "04:17:59",
        "power": 9900,
        "protein_output_per_hour": 10800,
        "season_xp": 34800
      },
      {
        "level": 16,
        "rss": {
          "mutant crystals": 140151
        },
        "time": "04:43:47",
        "power": 11200,
        "protein_output_per_hour": 11520,
        "season_xp": 38200
      },
      {
        "level": 17,
        "rss": {
          "mutant crystals": 154101
        },
        "time": "05:12:09",
        "power": 12600,
        "protein_output_per_hour": 12240,
        "season_xp": 42100
      },
      {
        "level": 18,
        "rss": {
          "mutant crystals": 169539
        },
        "time": "05:43:22",
        "power": 14100,
        "protein_output_per_hour": 12960,
        "season_xp": 46300
      },
      {
        "level": 19,
        "rss": {
          "mutant crystals": 186465
        },
        "time": "06:17:42",
        "power": 15700,
        "protein_output_per_hour": 13680,
        "season_xp": 50900
      },
      {
        "level": 20,
        "rss": {
          "mutant crystals": 205158
        },
        "time": "06:55:29",
        "power": 17400,
        "protein_output_per_hour": 14400,
        "season_xp": 56000
      },
      {
        "level": 21,
        "rss": {
          "mutant crystals": 215388
        },
        "time": "07:37:01",
        "power": 19100,
        "protein_output_per_hour": 15120,
        "season_xp": 61600
      },
      {
        "level": 22,
        "rss": {
          "mutant crystals": 226176
        },
        "time": "08:22:43",
        "power": 20900,
        "protein_output_per_hour": 15840,
        "season_xp": 64700
      },
      {
        "level": 23,
        "rss": {
          "mutant crystals": 237522
        },
        "time": "09:13:00",
        "power": 22700,
        "protein_output_per_hour": 16560,
        "season_xp": 67900
      },
      {
        "level": 24,
        "rss": {
          "mutant crystals": 249333
        },
        "time": "10:08:18",
        "power": 24600,
        "protein_output_per_hour": 17280,
        "season_xp": 71300
      },
      {
        "level": 25,
        "rss": {
          "mutant crystals": 261795
        },
        "time": "11:09:07",
        "power": 26500,
        "protein_output_per_hour": 18000,
        "season_xp": 74900
      },
      {
        "level": 26,
        "rss": {
          "mutant crystals": 274908
        },
        "time": "12:16:02",
        "power": 28500,
        "protein_output_per_hour": 18720,
        "season_xp": 78600
      },
      {
        "level": 27,
        "rss": {
          "mutant crystals": 288672
        },
        "time": "13:29:38",
        "power": 30500,
        "protein_output_per_hour": 19440,
        "season_xp": 82500
      },
      {
        "level": 28,
        "rss": {
          "mutant crystals": 301458
        },
        "time": "14:50:36",
        "power": 32600,
        "protein_output_per_hour": 20160,
        "season_xp": 86700
      },
      {
        "level": 29,
        "rss": {
          "mutant crystals": 316535
        },
        "time": "16:19:40",
        "power": 34700,
        "protein_output_per_hour": 20880,
        "season_xp": 91000
      },
      {
        "level": 30,
        "rss": {
          "mutant crystals": 332353
        },
        "time": "17:57:37",
        "power": 36900,
        "protein_output_per_hour": 21600,
        "season_xp": 95500
      }
    ]
  },
  {
    "id": "virus-research-institute",
    "name": "Virus Research Institute",
    "description": "Increases your virus resistance. Higher levels increase the amount of virus resistance.",
    "season": 1,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "immune protein": 0
        },
        "time": "0",
        "virus_resistance": 100,
        "season_xp": 5900
      },
      {
        "level": 2,
        "rss": {
          "immune protein": 10472
        },
        "time": "00:12:30",
        "virus_resistance": 200,
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "immune protein": 20944
        },
        "time": "00:18:45",
        "virus_resistance": 300,
        "season_xp": 31100
      },
      {
        "level": 4,
        "rss": {
          "immune protein": 41888
        },
        "time": "00:28:08",
        "virus_resistance": 400,
        "season_xp": 35700
      },
      {
        "level": 5,
        "rss": {
          "immune protein": 83776
        },
        "time": "00:42:12",
        "virus_resistance": 500,
        "season_xp": 41100
      },
      {
        "level": 6,
        "rss": {
          "immune protein": 117249
        },
        "time": "01:03:17",
        "virus_resistance": 750,
        "season_xp": 47200
      },
      {
        "level": 7,
        "rss": {
          "immune protein": 152499
        },
        "time": "01:34:56",
        "virus_resistance": 1000,
        "season_xp": 54300
      },
      {
        "level": 8,
        "rss": {
          "immune protein": 182980
        },
        "time": "02:22:23",
        "virus_resistance": 1250,
        "season_xp": 62500
      },
      {
        "level": 9,
        "rss": {
          "immune protein": 219538
        },
        "time": "03:33:35",
        "virus_resistance": 1500,
        "season_xp": 71800
      },
      {
        "level": 10,
        "rss": {
          "immune protein": 263483
        },
        "time": "05:20:22",
        "virus_resistance": 1750,
        "season_xp": 82600
      },
      {
        "level": 11,
        "rss": {
          "immune protein": 316124
        },
        "time": "05:52:24",
        "virus_resistance": 2000,
        "season_xp": 95000
      },
      {
        "level": 12,
        "rss": {
          "immune protein": 379423
        },
        "time": "06:27:39",
        "virus_resistance": 2250,
        "season_xp": 104500
      },
      {
        "level": 13,
        "rss": {
          "immune protein": 455252
        },
        "time": "07:06:25",
        "virus_resistance": 2500,
        "season_xp": 114900
      },
      {
        "level": 14,
        "rss": {
          "immune protein": 543399
        },
        "time": "07:49:03",
        "virus_resistance": 2750,
        "season_xp": 126400
      },
      {
        "level": 15,
        "rss": {
          "immune protein": 652116
        },
        "time": "08:35:57",
        "virus_resistance": 3000,
        "season_xp": 139100
      },
      {
        "level": 16,
        "rss": {
          "immune protein": 717309
        },
        "time": "09:27:33",
        "virus_resistance": 3400,
        "season_xp": 153000
      },
      {
        "level": 17,
        "rss": {
          "immune protein": 789012
        },
        "time": "10:24:18",
        "virus_resistance": 3800,
        "season_xp": 168300
      },
      {
        "level": 18,
        "rss": {
          "immune protein": 867969
        },
        "time": "11:26:44",
        "virus_resistance": 4200,
        "season_xp": 185100
      },
      {
        "level": 19,
        "rss": {
          "immune protein": 954738
        },
        "time": "12:35:24",
        "virus_resistance": 4600,
        "season_xp": 203600
      },
      {
        "level": 20,
        "rss": {
          "immune protein": 1050249
        },
        "time": "13:50:57",
        "virus_resistance": 5000,
        "season_xp": 224000
      },
      {
        "level": 21,
        "rss": {
          "immune protein": 1155246
        },
        "time": "15:14:02",
        "virus_resistance": 5500,
        "season_xp": 246400
      },
      {
        "level": 22,
        "rss": {
          "immune protein": 1270752
        },
        "time": "16:45:26",
        "virus_resistance": 6000,
        "season_xp": 258700
      },
      {
        "level": 23,
        "rss": {
          "immune protein": 1397790
        },
        "time": "18:25:59",
        "virus_resistance": 6500,
        "season_xp": 271600
      },
      {
        "level": 24,
        "rss": {
          "immune protein": 1537569
        },
        "time": "20:16:35",
        "virus_resistance": 7000,
        "season_xp": 285200
      },
      {
        "level": 25,
        "rss": {
          "immune protein": 1691391
        },
        "time": "22:18:14",
        "virus_resistance": 7500,
        "season_xp": 299500
      },
      {
        "level": 26,
        "rss": {
          "immune protein": 2008428
        },
        "time": "1d 00:32:04",
        "virus_resistance": 8000,
        "season_xp": 314400
      },
      {
        "level": 27,
        "rss": {
          "immune protein": 2317218
        },
        "time": "1d 02:59:16",
        "virus_resistance": 8500,
        "season_xp": 330100
      },
      {
        "level": 28,
        "rss": {
          "immune protein": 2641153
        },
        "time": "1d 05:41:11",
        "virus_resistance": 9000,
        "season_xp": 346700
      },
      {
        "level": 29,
        "rss": {
          "immune protein": 3201055
        },
        "time": "1d 08:39:19",
        "virus_resistance": 9500,
        "season_xp": 364000
      },
      {
        "level": 30,
        "rss": {
          "immune protein": 3997018
        },
        "time": "1d 11:55:14",
        "virus_resistance": 10000,
        "season_xp": 382200
      }
    ]
  },
  {
    "id": "air-force-base",
    "name": "Air Force Base",
    "description": "Provides additional stats to your aircraft heroes. It is an extension to your existing Air Center building.",
    "season": 1,
    "specialThanks": "Thanks to #1840 Tigraa for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {
          "immune protein": 4200,
          "mutant crystals": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "aircraft_hero_hp": 1,
        "aircraft_hero_attack": 1,
        "aircraft_hero_defense": 1,
        "season_xp": 6800
      },
      {
        "level": 2,
        "rss": {
          "immune protein": 14792,
          "mutant crystals": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "aircraft_hero_hp": 2,
        "aircraft_hero_attack": 2,
        "aircraft_hero_defense": 2,
        "season_xp": 31100
      },
      {
        "level": 3,
        "rss": {
          "immune protein": 31584,
          "mutant crystals": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "aircraft_hero_hp": 3,
        "aircraft_hero_attack": 3,
        "aircraft_hero_defense": 3,
        "season_xp": 35700
      },
      {
        "level": 4,
        "rss": {
          "immune protein": 63168,
          "mutant crystals": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "aircraft_hero_hp": 4,
        "aircraft_hero_attack": 4,
        "aircraft_hero_defense": 4,
        "season_xp": 41100
      },
      {
        "level": 5,
        "rss": {
          "immune protein": 126336,
          "mutant crystals": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "aircraft_hero_hp": 5,
        "aircraft_hero_attack": 5,
        "aircraft_hero_defense": 5,
        "season_xp": 47200
      },
      {
        "level": 6,
        "rss": {
          "immune protein": 176908,
          "mutant crystals": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "aircraft_hero_hp": 6,
        "aircraft_hero_attack": 6,
        "aircraft_hero_defense": 6,
        "season_xp": 54300
      },
      {
        "level": 7,
        "rss": {
          "immune protein": 229924,
          "mutant crystals": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "aircraft_hero_hp": 7,
        "aircraft_hero_attack": 7,
        "aircraft_hero_defense": 7,
        "season_xp": 62500
      },
      {
        "level": 8,
        "rss": {
          "immune protein": 275890,
          "mutant crystals": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "aircraft_hero_hp": 8,
        "aircraft_hero_attack": 8,
        "aircraft_hero_defense": 8,
        "season_xp": 71800
      },
      {
        "level": 9,
        "rss": {
          "immune protein": 331068,
          "mutant crystals": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "aircraft_hero_hp": 9,
        "aircraft_hero_attack": 9,
        "aircraft_hero_defense": 9,
        "season_xp": 82600
      },
      {
        "level": 10,
        "rss": {
          "immune protein": 397338,
          "mutant crystals": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "aircraft_hero_hp": 10,
        "aircraft_hero_attack": 10,
        "aircraft_hero_defense": 10,
        "season_xp": 95000
      },
      {
        "level": 11,
        "rss": {
          "immune protein": 475500,
          "mutant crystals": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "aircraft_hero_hp": 11,
        "aircraft_hero_attack": 11,
        "aircraft_hero_defense": 11,
        "season_xp": 104500
      },
      {
        "level": 12,
        "rss": {
          "immune protein": 570600,
          "mutant crystals": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "aircraft_hero_hp": 12,
        "aircraft_hero_attack": 12,
        "aircraft_hero_defense": 12,
        "season_xp": 114900
      },
      {
        "level": 13,
        "rss": {
          "immune protein": 684750,
          "mutant crystals": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "aircraft_hero_hp": 13,
        "aircraft_hero_attack": 13,
        "aircraft_hero_defense": 13,
        "season_xp": 126400
      },
      {
        "level": 14,
        "rss": {
          "immune protein": 835414,
          "mutant crystals": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "aircraft_hero_hp": 14,
        "aircraft_hero_attack": 14,
        "aircraft_hero_defense": 14,
        "season_xp": 139100
      },
      {
        "level": 15,
        "rss": {
          "immune protein": 1020516,
          "mutant crystals": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "aircraft_hero_hp": 15,
        "aircraft_hero_attack": 15,
        "aircraft_hero_defense": 15,
        "season_xp": 153000
      },
      {
        "level": 16,
        "rss": {
          "immune protein": 1405926,
          "mutant crystals": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "aircraft_hero_hp": 16,
        "aircraft_hero_attack": 16,
        "aircraft_hero_defense": 16,
        "season_xp": 168300
      },
      {
        "level": 17,
        "rss": {
          "immune protein": 1150840,
          "mutant crystals": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "aircraft_hero_hp": 17,
        "aircraft_hero_attack": 17,
        "aircraft_hero_defense": 17,
        "season_xp": 185100
      },
      {
        "level": 18,
        "rss": {
          "immune protein": 1305924,
          "mutant crystals": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "aircraft_hero_hp": 18,
        "aircraft_hero_attack": 18,
        "aircraft_hero_defense": 18,
        "season_xp": 203600
      },
      {
        "level": 19,
        "rss": {
          "immune protein": 1486508,
          "mutant crystals": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "aircraft_hero_hp": 19,
        "aircraft_hero_attack": 19,
        "aircraft_hero_defense": 19,
        "season_xp": 224000
      },
      {
        "level": 20,
        "rss": {
          "immune protein": 1566152,
          "mutant crystals": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "aircraft_hero_hp": 20,
        "aircraft_hero_attack": 20,
        "aircraft_hero_defense": 20,
        "season_xp": 246400
      },
      {
        "level": 21,
        "rss": {
          "immune protein": 1772432,
          "mutant crystals": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "aircraft_hero_hp": 21,
        "aircraft_hero_attack": 21,
        "aircraft_hero_defense": 21,
        "season_xp": 258700
      },
      {
        "level": 22,
        "rss": {
          "immune protein": 1889672,
          "mutant crystals": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "aircraft_hero_hp": 22,
        "aircraft_hero_attack": 22,
        "aircraft_hero_defense": 22,
        "season_xp": 271600
      },
      {
        "level": 23,
        "rss": {
          "immune protein": 2088100,
          "mutant crystals": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "aircraft_hero_hp": 23,
        "aircraft_hero_attack": 23,
        "aircraft_hero_defense": 23,
        "season_xp": 285200
      },
      {
        "level": 24,
        "rss": {
          "immune protein": 2299476,
          "mutant crystals": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "aircraft_hero_hp": 24,
        "aircraft_hero_attack": 24,
        "aircraft_hero_defense": 24,
        "season_xp": 299500
      },
      {
        "level": 25,
        "rss": {
          "immune protein": 2513980,
          "mutant crystals": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "aircraft_hero_hp": 25,
        "aircraft_hero_attack": 25,
        "aircraft_hero_defense": 25,
        "season_xp": 314400
      },
      {
        "level": 26,
        "rss": {
          "immune protein": 2731796,
          "mutant crystals": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "aircraft_hero_hp": 26,
        "aircraft_hero_attack": 26,
        "aircraft_hero_defense": 26,
        "season_xp": 330100
      },
      {
        "level": 27,
        "rss": {
          "immune protein": 2813100,
          "mutant crystals": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "aircraft_hero_hp": 27,
        "aircraft_hero_attack": 27,
        "aircraft_hero_defense": 27,
        "season_xp": 346700
      },
      {
        "level": 28,
        "rss": {
          "immune protein": 2986820,
          "mutant crystals": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "aircraft_hero_hp": 28,
        "aircraft_hero_attack": 28,
        "aircraft_hero_defense": 28,
        "season_xp": 364000
      },
      {
        "level": 29,
        "rss": {
          "immune protein": 3024912,
          "mutant crystals": 1879392
        },
        "time": "2d 00:58:58",
        "power": 164800,
        "aircraft_hero_hp": 29,
        "aircraft_hero_attack": 29,
        "aircraft_hero_defense": 29,
        "season_xp": 382200
      },
      {
        "level": 30,
        "rss": {
          "immune protein": 3250000,
          "mutant crystals": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "aircraft_hero_hp": 30,
        "aircraft_hero_attack": 30,
        "aircraft_hero_defense": 30,
        "season_xp": 401300
      }
    ]
  },
  {
    "id": "tank-base",
    "name": "Tank Base",
    "description": "Provides additional stats to your tank heroes. It is an extension to your existing Tank Center building.",
    "season": 1,
    "specialThanks": "Thanks to #1840 Tigraa for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {
          "immune protein": 4200,
          "mutant crystals": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "tank_hero_hp": 1,
        "tank_hero_attack": 1,
        "tank_hero_defense": 1
      },
      {
        "level": 2,
        "rss": {
          "immune protein": 14792,
          "mutant crystals": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "tank_hero_hp": 2,
        "tank_hero_attack": 2,
        "tank_hero_defense": 2
      },
      {
        "level": 3,
        "rss": {
          "immune protein": 31584,
          "mutant crystals": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "tank_hero_hp": 3,
        "tank_hero_attack": 3,
        "tank_hero_defense": 3
      },
      {
        "level": 4,
        "rss": {
          "immune protein": 63168,
          "mutant crystals": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "tank_hero_hp": 4,
        "tank_hero_attack": 4,
        "tank_hero_defense": 4
      },
      {
        "level": 5,
        "rss": {
          "immune protein": 126336,
          "mutant crystals": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "tank_hero_hp": 5,
        "tank_hero_attack": 5,
        "tank_hero_defense": 5
      },
      {
        "level": 6,
        "rss": {
          "immune protein": 176908,
          "mutant crystals": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "tank_hero_hp": 6,
        "tank_hero_attack": 6,
        "tank_hero_defense": 6
      },
      {
        "level": 7,
        "rss": {
          "immune protein": 229924,
          "mutant crystals": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "tank_hero_hp": 7,
        "tank_hero_attack": 7,
        "tank_hero_defense": 7
      },
      {
        "level": 8,
        "rss": {
          "immune protein": 275890,
          "mutant crystals": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "tank_hero_hp": 8,
        "tank_hero_attack": 8,
        "tank_hero_defense": 8
      },
      {
        "level": 9,
        "rss": {
          "immune protein": 331068,
          "mutant crystals": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "tank_hero_hp": 9,
        "tank_hero_attack": 9,
        "tank_hero_defense": 9
      },
      {
        "level": 10,
        "rss": {
          "immune protein": 397338,
          "mutant crystals": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "tank_hero_hp": 10,
        "tank_hero_attack": 10,
        "tank_hero_defense": 10
      },
      {
        "level": 11,
        "rss": {
          "immune protein": 475500,
          "mutant crystals": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "tank_hero_hp": 11,
        "tank_hero_attack": 11,
        "tank_hero_defense": 11
      },
      {
        "level": 12,
        "rss": {
          "immune protein": 570600,
          "mutant crystals": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "tank_hero_hp": 12,
        "tank_hero_attack": 12,
        "tank_hero_defense": 12
      },
      {
        "level": 13,
        "rss": {
          "immune protein": 684750,
          "mutant crystals": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "tank_hero_hp": 13,
        "tank_hero_attack": 13,
        "tank_hero_defense": 13
      },
      {
        "level": 14,
        "rss": {
          "immune protein": 835414,
          "mutant crystals": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "tank_hero_hp": 14,
        "tank_hero_attack": 14,
        "tank_hero_defense": 14
      },
      {
        "level": 15,
        "rss": {
          "immune protein": 1020516,
          "mutant crystals": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "tank_hero_hp": 15,
        "tank_hero_attack": 15,
        "tank_hero_defense": 15
      },
      {
        "level": 16,
        "rss": {
          "immune protein": 1405926,
          "mutant crystals": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "tank_hero_hp": 16,
        "tank_hero_attack": 16,
        "tank_hero_defense": 16
      },
      {
        "level": 17,
        "rss": {
          "immune protein": 1150840,
          "mutant crystals": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "tank_hero_hp": 17,
        "tank_hero_attack": 17,
        "tank_hero_defense": 17
      },
      {
        "level": 18,
        "rss": {
          "immune protein": 1305924,
          "mutant crystals": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "tank_hero_hp": 18,
        "tank_hero_attack": 18,
        "tank_hero_defense": 18
      },
      {
        "level": 19,
        "rss": {
          "immune protein": 1486508,
          "mutant crystals": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "tank_hero_hp": 19,
        "tank_hero_attack": 19,
        "tank_hero_defense": 19
      },
      {
        "level": 20,
        "rss": {
          "immune protein": 1566152,
          "mutant crystals": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "tank_hero_hp": 20,
        "tank_hero_attack": 20,
        "tank_hero_defense": 20
      },
      {
        "level": 21,
        "rss": {
          "immune protein": 1772432,
          "mutant crystals": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "tank_hero_hp": 21,
        "tank_hero_attack": 21,
        "tank_hero_defense": 21
      },
      {
        "level": 22,
        "rss": {
          "immune protein": 1889672,
          "mutant crystals": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "tank_hero_hp": 22,
        "tank_hero_attack": 22,
        "tank_hero_defense": 22
      },
      {
        "level": 23,
        "rss": {
          "immune protein": 2088100,
          "mutant crystals": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "tank_hero_hp": 23,
        "tank_hero_attack": 23,
        "tank_hero_defense": 23
      },
      {
        "level": 24,
        "rss": {
          "immune protein": 2299476,
          "mutant crystals": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "tank_hero_hp": 24,
        "tank_hero_attack": 24,
        "tank_hero_defense": 24
      },
      {
        "level": 25,
        "rss": {
          "immune protein": 2513980,
          "mutant crystals": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "tank_hero_hp": 25,
        "tank_hero_attack": 25,
        "tank_hero_defense": 25
      },
      {
        "level": 26,
        "rss": {
          "immune protein": 2731796,
          "mutant crystals": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "tank_hero_hp": 26,
        "tank_hero_attack": 26,
        "tank_hero_defense": 26
      },
      {
        "level": 27,
        "rss": {
          "immune protein": 2813100,
          "mutant crystals": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "tank_hero_hp": 27,
        "tank_hero_attack": 27,
        "tank_hero_defense": 27
      },
      {
        "level": 28,
        "rss": {
          "immune protein": 2986820,
          "mutant crystals": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "tank_hero_hp": 28,
        "tank_hero_attack": 28,
        "tank_hero_defense": 28
      },
      {
        "level": 29,
        "rss": {
          "immune protein": 3024912,
          "mutant crystals": 1879392
        },
        "time": "2d 00:58:58",
        "power": 164800,
        "tank_hero_hp": 29,
        "tank_hero_attack": 29,
        "tank_hero_defense": 29
      },
      {
        "level": 30,
        "rss": {
          "immune protein": 3250000,
          "mutant crystals": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "tank_hero_hp": 30,
        "tank_hero_attack": 30,
        "tank_hero_defense": 30
      }
    ]
  },
  {
    "id": "missile-base",
    "name": "Missile Base",
    "description": "Provides additional stats to your missile heroes. It is an extension to your existing Missile Center building.",
    "season": 1,
    "specialThanks": "Thanks to #1840 Tigraa for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {
          "immune protein": 4200,
          "mutant crystals": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "missile_hero_hp": 1,
        "missile_hero_attack": 1,
        "missile_hero_defense": 1
      },
      {
        "level": 2,
        "rss": {
          "immune protein": 14792,
          "mutant crystals": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "missile_hero_hp": 2,
        "missile_hero_attack": 2,
        "missile_hero_defense": 2
      },
      {
        "level": 3,
        "rss": {
          "immune protein": 31584,
          "mutant crystals": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "missile_hero_hp": 3,
        "missile_hero_attack": 3,
        "missile_hero_defense": 3
      },
      {
        "level": 4,
        "rss": {
          "immune protein": 63168,
          "mutant crystals": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "missile_hero_hp": 4,
        "missile_hero_attack": 4,
        "missile_hero_defense": 4
      },
      {
        "level": 5,
        "rss": {
          "immune protein": 126336,
          "mutant crystals": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "missile_hero_hp": 5,
        "missile_hero_attack": 5,
        "missile_hero_defense": 5
      },
      {
        "level": 6,
        "rss": {
          "immune protein": 176908,
          "mutant crystals": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "missile_hero_hp": 6,
        "missile_hero_attack": 6,
        "missile_hero_defense": 6
      },
      {
        "level": 7,
        "rss": {
          "immune protein": 229924,
          "mutant crystals": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "missile_hero_hp": 7,
        "missile_hero_attack": 7,
        "missile_hero_defense": 7
      },
      {
        "level": 8,
        "rss": {
          "immune protein": 275890,
          "mutant crystals": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "missile_hero_hp": 8,
        "missile_hero_attack": 8,
        "missile_hero_defense": 8
      },
      {
        "level": 9,
        "rss": {
          "immune protein": 331068,
          "mutant crystals": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "missile_hero_hp": 9,
        "missile_hero_attack": 9,
        "missile_hero_defense": 9
      },
      {
        "level": 10,
        "rss": {
          "immune protein": 397338,
          "mutant crystals": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "missile_hero_hp": 10,
        "missile_hero_attack": 10,
        "missile_hero_defense": 10
      },
      {
        "level": 11,
        "rss": {
          "immune protein": 475500,
          "mutant crystals": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "missile_hero_hp": 11,
        "missile_hero_attack": 11,
        "missile_hero_defense": 11
      },
      {
        "level": 12,
        "rss": {
          "immune protein": 570600,
          "mutant crystals": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "missile_hero_hp": 12,
        "missile_hero_attack": 12,
        "missile_hero_defense": 12
      },
      {
        "level": 13,
        "rss": {
          "immune protein": 684750,
          "mutant crystals": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "missile_hero_hp": 13,
        "missile_hero_attack": 13,
        "missile_hero_defense": 13
      },
      {
        "level": 14,
        "rss": {
          "immune protein": 835414,
          "mutant crystals": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "missile_hero_hp": 14,
        "missile_hero_attack": 14,
        "missile_hero_defense": 14
      },
      {
        "level": 15,
        "rss": {
          "immune protein": 1020516,
          "mutant crystals": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "missile_hero_hp": 15,
        "missile_hero_attack": 15,
        "missile_hero_defense": 15
      },
      {
        "level": 16,
        "rss": {
          "immune protein": 1405926,
          "mutant crystals": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "missile_hero_hp": 16,
        "missile_hero_attack": 16,
        "missile_hero_defense": 16
      },
      {
        "level": 17,
        "rss": {
          "immune protein": 1150840,
          "mutant crystals": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "missile_hero_hp": 17,
        "missile_hero_attack": 17,
        "missile_hero_defense": 17
      },
      {
        "level": 18,
        "rss": {
          "immune protein": 1305924,
          "mutant crystals": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "missile_hero_hp": 18,
        "missile_hero_attack": 18,
        "missile_hero_defense": 18
      },
      {
        "level": 19,
        "rss": {
          "immune protein": 1486508,
          "mutant crystals": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "missile_hero_hp": 19,
        "missile_hero_attack": 19,
        "missile_hero_defense": 19
      },
      {
        "level": 20,
        "rss": {
          "immune protein": 1566152,
          "mutant crystals": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "missile_hero_hp": 20,
        "missile_hero_attack": 20,
        "missile_hero_defense": 20
      },
      {
        "level": 21,
        "rss": {
          "immune protein": 1772432,
          "mutant crystals": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "missile_hero_hp": 21,
        "missile_hero_attack": 21,
        "missile_hero_defense": 21
      },
      {
        "level": 22,
        "rss": {
          "immune protein": 1889672,
          "mutant crystals": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "missile_hero_hp": 22,
        "missile_hero_attack": 22,
        "missile_hero_defense": 22
      },
      {
        "level": 23,
        "rss": {
          "immune protein": 2088100,
          "mutant crystals": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "missile_hero_hp": 23,
        "missile_hero_attack": 23,
        "missile_hero_defense": 23
      },
      {
        "level": 24,
        "rss": {
          "immune protein": 2299476,
          "mutant crystals": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "missile_hero_hp": 24,
        "missile_hero_attack": 24,
        "missile_hero_defense": 24
      },
      {
        "level": 25,
        "rss": {
          "immune protein": 2513980,
          "mutant crystals": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "missile_hero_hp": 25,
        "missile_hero_attack": 25,
        "missile_hero_defense": 25
      },
      {
        "level": 26,
        "rss": {
          "immune protein": 2731796,
          "mutant crystals": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "missile_hero_hp": 26,
        "missile_hero_attack": 26,
        "missile_hero_defense": 26
      },
      {
        "level": 27,
        "rss": {
          "immune protein": 2813100,
          "mutant crystals": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "missile_hero_hp": 27,
        "missile_hero_attack": 27,
        "missile_hero_defense": 27
      },
      {
        "level": 28,
        "rss": {
          "immune protein": 2986820,
          "mutant crystals": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "missile_hero_hp": 28,
        "missile_hero_attack": 28,
        "missile_hero_defense": 28
      },
      {
        "level": 29,
        "rss": {
          "immune protein": 3024912,
          "mutant crystals": 1879392
        },
        "time": "2d 00:58:58",
        "power": 64800,
        "missile_hero_hp": 29,
        "missile_hero_attack": 29,
        "missile_hero_defense": 29
      },
      {
        "level": 30,
        "rss": {
          "immune protein": 3250000,
          "mutant crystals": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "missile_hero_hp": 30,
        "missile_hero_attack": 30,
        "missile_hero_defense": 30
      }
    ]
  }
];

export const SEASON_2_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "high-heat-furnace",
    "name": "High-heat Furnace",
    "description": "Advanced thermal processing facility that generates extreme heat for industrial operations. Higher levels increase virus resistance and heat generation capabilities.",
    "season": 2,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "titanium alloy": 2800
        },
        "time": "00:00:04",
        "power": 400,
        "virus_resistance": 100,
        "activation_heat": 5.5,
        "overdrive_heat": 8,
        "season_xp": 5900
      },
      {
        "level": 2,
        "rss": {
          "titanium alloy": 11200
        },
        "time": "00:12:30",
        "power": 800,
        "virus_resistance": 200,
        "activation_heat": 6,
        "overdrive_heat": 9,
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "titanium alloy": 22400
        },
        "time": "00:18:45",
        "power": 1300,
        "virus_resistance": 300,
        "activation_heat": 6.5,
        "overdrive_heat": 9.5,
        "season_xp": 31100
      },
      {
        "level": 4,
        "rss": {
          "titanium alloy": 44800
        },
        "time": "00:28:08",
        "power": 2000,
        "virus_resistance": 400,
        "activation_heat": 7,
        "overdrive_heat": 10.5,
        "season_xp": 35700
      },
      {
        "level": 5,
        "rss": {
          "titanium alloy": 89600
        },
        "time": "00:34:56",
        "power": 3000,
        "virus_resistance": 500,
        "activation_heat": 7.5,
        "overdrive_heat": 11,
        "season_xp": 41100
      },
      {
        "level": 6,
        "rss": {
          "titanium alloy": 125400
        },
        "time": "00:42:12",
        "power": 4200,
        "virus_resistance": 750,
        "activation_heat": 8,
        "overdrive_heat": 12,
        "season_xp": 47200
      },
      {
        "level": 7,
        "rss": {
          "titanium alloy": 163100
        },
        "time": "00:42:12",
        "power": 5600,
        "virus_resistance": 1000,
        "activation_heat": 8.5,
        "overdrive_heat": 12.5,
        "season_xp": 54300
      },
      {
        "level": 8,
        "rss": {
          "titanium alloy": 195700
        },
        "time": "02:22:23",
        "power": 7100,
        "virus_resistance": 1250,
        "activation_heat": 9,
        "overdrive_heat": 13.5,
        "season_xp": 62500
      },
      {
        "level": 9,
        "rss": {
          "titanium alloy": 234800
        },
        "time": "03:33:35",
        "power": 8800,
        "virus_resistance": 1500,
        "activation_heat": 9.5,
        "overdrive_heat": 14,
        "season_xp": 71800
      },
      {
        "level": 10,
        "rss": {
          "titanium alloy": 281800
        },
        "time": "05:20:22",
        "power": 10700,
        "virus_resistance": 1750,
        "activation_heat": 10,
        "overdrive_heat": 15,
        "season_xp": 82600
      },
      {
        "level": 11,
        "rss": {
          "titanium alloy": 338100
        },
        "time": "05:52:24",
        "power": 12800,
        "virus_resistance": 2000,
        "activation_heat": 10.5,
        "overdrive_heat": 15.5,
        "season_xp": 95000
      },
      {
        "level": 12,
        "rss": {
          "titanium alloy": 405800
        },
        "time": "06:27:39",
        "power": 15200,
        "virus_resistance": 2250,
        "activation_heat": 11,
        "overdrive_heat": 16.5,
        "season_xp": 104500
      },
      {
        "level": 13,
        "rss": {
          "titanium alloy": 486900
        },
        "time": "07:06:25",
        "power": 17800,
        "virus_resistance": 2500,
        "activation_heat": 11.5,
        "overdrive_heat": 17,
        "season_xp": 114900
      },
      {
        "level": 14,
        "rss": {
          "titanium alloy": 584300
        },
        "time": "07:49:03",
        "power": 20700,
        "virus_resistance": 2750,
        "activation_heat": 12,
        "overdrive_heat": 18,
        "season_xp": 126400
      },
      {
        "level": 15,
        "rss": {
          "titanium alloy": 701200
        },
        "time": "08:35:57",
        "power": 24000,
        "virus_resistance": 3000,
        "activation_heat": 12.5,
        "overdrive_heat": 18.5,
        "season_xp": 139100
      },
      {
        "level": 16,
        "rss": {
          "titanium alloy": 771300
        },
        "time": "09:27:33",
        "power": 27500,
        "virus_resistance": 3400,
        "activation_heat": 13,
        "overdrive_heat": 19.5,
        "season_xp": 153000
      },
      {
        "level": 17,
        "rss": {
          "titanium alloy": 848400
        },
        "time": "10:24:18",
        "power": 31200,
        "virus_resistance": 3800,
        "activation_heat": 13.5,
        "overdrive_heat": 20,
        "season_xp": 168300
      },
      {
        "level": 18,
        "rss": {
          "titanium alloy": 933300
        },
        "time": "11:26:44",
        "power": 35100,
        "virus_resistance": 4200,
        "activation_heat": 14,
        "overdrive_heat": 21,
        "season_xp": 185100
      },
      {
        "level": 19,
        "rss": {
          "titanium alloy": 1026600
        },
        "time": "12:35:24",
        "power": 39200,
        "virus_resistance": 4600,
        "activation_heat": 14.5,
        "overdrive_heat": 21.5,
        "season_xp": 203600
      },
      {
        "level": 20,
        "rss": {
          "titanium alloy": 1129300
        },
        "time": "13:50:57",
        "power": 43500,
        "virus_resistance": 5000,
        "activation_heat": 15,
        "overdrive_heat": 22.5,
        "season_xp": 224000
      },
      {
        "level": 21,
        "rss": {
          "titanium alloy": 1242200
        },
        "time": "15:14:02",
        "power": 48100,
        "virus_resistance": 5500,
        "activation_heat": 15.5,
        "overdrive_heat": 23,
        "season_xp": 246400
      },
      {
        "level": 22,
        "rss": {
          "titanium alloy": 1366400
        },
        "time": "16:45:26",
        "power": 53000,
        "virus_resistance": 6000,
        "activation_heat": 16,
        "overdrive_heat": 24,
        "season_xp": 258700
      },
      {
        "level": 23,
        "rss": {
          "titanium alloy": 1503000
        },
        "time": "18:25:59",
        "power": 58100,
        "virus_resistance": 6500,
        "activation_heat": 16.5,
        "overdrive_heat": 24.5,
        "season_xp": 271600
      },
      {
        "level": 24,
        "rss": {
          "titanium alloy": 1653300
        },
        "time": "20:16:35",
        "power": 63500,
        "virus_resistance": 7000,
        "activation_heat": 17,
        "overdrive_heat": 25.5,
        "season_xp": 285200
      },
      {
        "level": 25,
        "rss": {
          "titanium alloy": 1818700
        },
        "time": "22:18:14",
        "power": 69200,
        "virus_resistance": 7500,
        "activation_heat": 17.5,
        "overdrive_heat": 26,
        "season_xp": 299500
      },
      {
        "level": 26,
        "rss": {
          "titanium alloy": 2159600
        },
        "time": "1d 00:32:04",
        "power": 75600,
        "virus_resistance": 8000,
        "activation_heat": 18,
        "overdrive_heat": 27,
        "season_xp": 314400
      },
      {
        "level": 27,
        "rss": {
          "titanium alloy": 2505100
        },
        "time": "1d 02:59:16",
        "power": 82600,
        "virus_resistance": 8500,
        "activation_heat": 18.5,
        "overdrive_heat": 27.5,
        "season_xp": 330100
      },
      {
        "level": 28,
        "rss": {
          "titanium alloy": 2855300
        },
        "time": "1d 05:41:11",
        "power": 90100,
        "virus_resistance": 9000,
        "activation_heat": 19,
        "overdrive_heat": 28.5,
        "season_xp": 346700
      },
      {
        "level": 29,
        "rss": {
          "titanium alloy": 3460600
        },
        "time": "1d 08:39:19",
        "power": 98500,
        "virus_resistance": 9500,
        "activation_heat": 19.5,
        "overdrive_heat": 29,
        "season_xp": 364000
      },
      {
        "level": 30,
        "rss": {
          "titanium alloy": 4321100
        },
        "time": "1d 11:55:14",
        "power": 108100,
        "virus_resistance": 10000,
        "activation_heat": 20,
        "overdrive_heat": 30,
        "season_xp": 382200
      }
    ]
  },
  {
    "id": "titanium-alloy-factory",
    "name": "Titanium Alloy Factory",
    "description": "Industrial facility that produces titanium alloy from coal resources. Higher levels increase titanium output rate for advanced construction projects.",
    "season": 2,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "coal": 700
        },
        "time": "00:00:02",
        "power": 100,
        "titanium_output_per_hour": 720,
        "season_xp": 6800
      },
      {
        "level": 2,
        "rss": {
          "coal": 1400
        },
        "time": "00:06:15",
        "power": 200,
        "titanium_output_per_hour": 1440,
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "coal": 2800
        },
        "time": "00:09:23",
        "power": 400,
        "titanium_output_per_hour": 2160,
        "season_xp": 7800
      },
      {
        "level": 4,
        "rss": {
          "coal": 5600
        },
        "time": "00:14:04",
        "power": 600,
        "titanium_output_per_hour": 2880,
        "season_xp": 8900
      },
      {
        "level": 5,
        "rss": {
          "coal": 11200
        },
        "time": "00:21:06",
        "power": 900,
        "titanium_output_per_hour": 3600,
        "season_xp": 10300
      },
      {
        "level": 6,
        "rss": {
          "coal": 16800
        },
        "time": "00:31:39",
        "power": 1300,
        "titanium_output_per_hour": 4320,
        "season_xp": 11800
      },
      {
        "level": 7,
        "rss": {
          "coal": 25200
        },
        "time": "00:47:28",
        "power": 1800,
        "titanium_output_per_hour": 5040,
        "season_xp": 13600
      },
      {
        "level": 8,
        "rss": {
          "coal": 37800
        },
        "time": "00:11:12",
        "power": 2400,
        "titanium_output_per_hour": 5760,
        "season_xp": 15600
      },
      {
        "level": 9,
        "rss": {
          "coal": 56700
        },
        "time": "00:46:48",
        "power": 3200,
        "titanium_output_per_hour": 6480,
        "season_xp": 18000
      },
      {
        "level": 10,
        "rss": {
          "coal": 85100
        },
        "time": "02:40:11",
        "power": 4200,
        "titanium_output_per_hour": 7200,
        "season_xp": 20600
      },
      {
        "level": 11,
        "rss": {
          "coal": 93600
        },
        "time": "02:56:12",
        "power": 5200,
        "titanium_output_per_hour": 7920,
        "season_xp": 23700
      },
      {
        "level": 12,
        "rss": {
          "coal": 102900
        },
        "time": "03:13:50",
        "power": 6300,
        "titanium_output_per_hour": 8640,
        "season_xp": 26100
      },
      {
        "level": 13,
        "rss": {
          "coal": 113200
        },
        "time": "03:33:13",
        "power": 7400,
        "titanium_output_per_hour": 9360,
        "season_xp": 28700
      },
      {
        "level": 14,
        "rss": {
          "coal": 124500
        },
        "time": "03:54:32",
        "power": 8600,
        "titanium_output_per_hour": 10080,
        "season_xp": 31600
      },
      {
        "level": 15,
        "rss": {
          "coal": 137000
        },
        "time": "04:17:59",
        "power": 9900,
        "titanium_output_per_hour": 10800,
        "season_xp": 34800
      },
      {
        "level": 16,
        "rss": {
          "coal": 150700
        },
        "time": "04:43:47",
        "power": 11200,
        "titanium_output_per_hour": 11520,
        "season_xp": 38200
      },
      {
        "level": 17,
        "rss": {
          "coal": 165600
        },
        "time": "05:12:09",
        "power": 12600,
        "titanium_output_per_hour": 12240,
        "season_xp": 42100
      },
      {
        "level": 18,
        "rss": {
          "coal": 182300
        },
        "time": "05:43:22",
        "power": 14100,
        "titanium_output_per_hour": 12960,
        "season_xp": 46300
      },
      {
        "level": 19,
        "rss": {
          "coal": 200500
        },
        "time": "06:17:42",
        "power": 15700,
        "titanium_output_per_hour": 13680,
        "season_xp": 50900
      },
      {
        "level": 20,
        "rss": {
          "coal": 220600
        },
        "time": "06:55:29",
        "power": 17400,
        "titanium_output_per_hour": 14400,
        "season_xp": 56000
      },
      {
        "level": 21,
        "rss": {
          "coal": 231600
        },
        "time": "07:37:00",
        "power": 19100,
        "titanium_output_per_hour": 15120,
        "season_xp": 61600
      },
      {
        "level": 22,
        "rss": {
          "coal": 243200
        },
        "time": "08:22:43",
        "power": 20900,
        "titanium_output_per_hour": 15840,
        "season_xp": 64700
      },
      {
        "level": 23,
        "rss": {
          "coal": 255400
        },
        "time": "09:13:00",
        "power": 22700,
        "titanium_output_per_hour": 16560,
        "season_xp": 67900
      },
      {
        "level": 24,
        "rss": {
          "coal": 268100
        },
        "time": "10:08:18",
        "power": 24600,
        "titanium_output_per_hour": 17280,
        "season_xp": 71300
      },
      {
        "level": 25,
        "rss": {
          "coal": 281500
        },
        "time": "11:09:07",
        "power": 26500,
        "titanium_output_per_hour": 18000,
        "season_xp": 74900
      },
      {
        "level": 26,
        "rss": {
          "coal": 295600
        },
        "time": "12:16:02",
        "power": 28500,
        "titanium_output_per_hour": 18720,
        "season_xp": 78600
      },
      {
        "level": 27,
        "rss": {
          "coal": 310400
        },
        "time": "13:29:38",
        "power": 30500,
        "titanium_output_per_hour": 19440,
        "season_xp": 82500
      },
      {
        "level": 28,
        "rss": {
          "coal": 325900
        },
        "time": "14:50:36",
        "power": 32600,
        "titanium_output_per_hour": 20160,
        "season_xp": 86700
      },
      {
        "level": 29,
        "rss": {
          "coal": 342200
        },
        "time": "16:19:40",
        "power": 34700,
        "titanium_output_per_hour": 20880,
        "season_xp": 91000
      },
      {
        "level": 30,
        "rss": {
          "coal": 359300
        },
        "time": "17:57:37",
        "power": 36900,
        "titanium_output_per_hour": 21600,
        "season_xp": 95500
      }
    ]
  },
  {
    "id": "air-force-base-s2",
    "name": "Air Force Base",
    "description": "Provides additional stats to your aircraft heroes. It is an extension to your existing Air Center building.",
    "season": 2,
    "levels": [
      {
        "level": 1,
        "rss": {
          "titanium alloy": 4200,
          "coal": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "boost air hero damage": 0.5,
        "season_xp": 42100
      },
      {
        "level": 2,
        "rss": {
          "titanium alloy": 14792,
          "coal": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "boost air hero damage": 1,
        "season_xp": 46600
      },
      {
        "level": 3,
        "rss": {
          "titanium alloy": 31584,
          "coal": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "boost air hero damage": 1.5,
        "season_xp": 53600
      },
      {
        "level": 4,
        "rss": {
          "titanium alloy": 63168,
          "coal": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "boost air hero damage": 2,
        "season_xp": 61600
      },
      {
        "level": 5,
        "rss": {
          "titanium alloy": 126336,
          "coal": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "boost air hero damage": 2.5,
        "season_xp": 70800
      },
      {
        "level": 6,
        "rss": {
          "titanium alloy": 176908,
          "coal": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "boost air hero damage": 3,
        "season_xp": 81500
      },
      {
        "level": 7,
        "rss": {
          "titanium alloy": 229924,
          "coal": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "boost air hero damage": 3.5,
        "season_xp": 93700
      },
      {
        "level": 8,
        "rss": {
          "titanium alloy": 275890,
          "coal": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "boost air hero damage": 4,
        "season_xp": 107700
      },
      {
        "level": 9,
        "rss": {
          "titanium alloy": 331068,
          "coal": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "boost air hero damage": 4.5,
        "season_xp": 123900
      },
      {
        "level": 10,
        "rss": {
          "titanium alloy": 397338,
          "coal": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "boost air hero damage": 5,
        "season_xp": 142500
      },
      {
        "level": 11,
        "rss": {
          "titanium alloy": 475500,
          "coal": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "boost air hero damage": 5.5,
        "season_xp": 156700
      },
      {
        "level": 12,
        "rss": {
          "titanium alloy": 570600,
          "coal": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "boost air hero damage": 6,
        "season_xp": 172400
      },
      {
        "level": 13,
        "rss": {
          "titanium alloy": 684750,
          "coal": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "boost air hero damage": 6.5,
        "season_xp": 189600
      },
      {
        "level": 14,
        "rss": {
          "titanium alloy": 835414,
          "coal": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "boost air hero damage": 7,
        "season_xp": 208600
      },
      {
        "level": 15,
        "rss": {
          "titanium alloy": 1020516,
          "coal": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "boost air hero damage": 7.5,
        "season_xp": 229500
      },
      {
        "level": 16,
        "rss": {
          "titanium alloy": 1405926,
          "coal": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "boost air hero damage": 8,
        "season_xp": 252400
      },
      {
        "level": 17,
        "rss": {
          "titanium alloy": 1150840,
          "coal": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "boost air hero damage": 8.5,
        "season_xp": 277600
      },
      {
        "level": 18,
        "rss": {
          "titanium alloy": 1305924,
          "coal": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "boost air hero damage": 9,
        "season_xp": 305400
      },
      {
        "level": 19,
        "rss": {
          "titanium alloy": 1486508,
          "coal": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "boost air hero damage": 9.5,
        "season_xp": 335900
      },
      {
        "level": 20,
        "rss": {
          "titanium alloy": 1566152,
          "coal": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "boost air hero damage": 10,
        "season_xp": 369500
      },
      {
        "level": 21,
        "rss": {
          "titanium alloy": 1772432,
          "coal": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "boost air hero damage": 10.5,
        "season_xp": 388000
      },
      {
        "level": 22,
        "rss": {
          "titanium alloy": 1889672,
          "coal": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "boost air hero damage": 11,
        "season_xp": 407400
      },
      {
        "level": 23,
        "rss": {
          "titanium alloy": 2088100,
          "coal": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "boost air hero damage": 11.5,
        "season_xp": 430200
      },
      {
        "level": 24,
        "rss": {
          "titanium alloy": 2299476,
          "coal": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "boost air hero damage": 12,
        "season_xp": 453000
      },
      {
        "level": 25,
        "rss": {
          "titanium alloy": 2513980,
          "coal": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "boost air hero damage": 12.5,
        "season_xp": 471600
      },
      {
        "level": 26,
        "rss": {
          "titanium alloy": 2731796,
          "coal": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "boost air hero damage": 13,
        "season_xp": 492000
      },
      {
        "level": 27,
        "rss": {
          "titanium alloy": 2813100,
          "coal": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "boost air hero damage": 13.5,
        "season_xp": 520000
      },
      {
        "level": 28,
        "rss": {
          "titanium alloy": 2986820,
          "coal": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "boost air hero damage": 14,
        "season_xp": 548000
      },
      {
        "level": 29,
        "rss": {
          "titanium alloy": 3024912,
          "coal": 1879392
        },
        "time": "2d 00:58:58",
        "power": 164800,
        "boost air hero damage": 14.5,
        "season_xp": 573300
      },
      {
        "level": 30,
        "rss": {
          "titanium alloy": 3250000,
          "coal": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "boost air hero damage": 15,
        "season_xp": 601900
      }
    ]
  },
  {
    "id": "tank-base-s2",
    "name": "Tank Base",
    "description": "Provides additional stats to your tank heroes. It is an extension to your existing Tank Center building.",
    "season": 2,
    "levels": [
      {
        "level": 1,
        "rss": {
          "titanium alloy": 4200,
          "coal": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "boost tank hero damage": 0.5,
        "season_xp": 42100
      },
      {
        "level": 2,
        "rss": {
          "titanium alloy": 14792,
          "coal": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "boost tank hero damage": 1,
        "season_xp": 46600
      },
      {
        "level": 3,
        "rss": {
          "titanium alloy": 31584,
          "coal": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "boost tank hero damage": 1.5,
        "season_xp": 53600
      },
      {
        "level": 4,
        "rss": {
          "titanium alloy": 63168,
          "coal": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "boost tank hero damage": 2,
        "season_xp": 61600
      },
      {
        "level": 5,
        "rss": {
          "titanium alloy": 126336,
          "coal": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "boost tank hero damage": 2.5,
        "season_xp": 70800
      },
      {
        "level": 6,
        "rss": {
          "titanium alloy": 176908,
          "coal": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "boost tank hero damage": 3,
        "season_xp": 81500
      },
      {
        "level": 7,
        "rss": {
          "titanium alloy": 229924,
          "coal": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "boost tank hero damage": 3.5,
        "season_xp": 93700
      },
      {
        "level": 8,
        "rss": {
          "titanium alloy": 275890,
          "coal": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "boost tank hero damage": 4,
        "season_xp": 107700
      },
      {
        "level": 9,
        "rss": {
          "titanium alloy": 331068,
          "coal": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "boost tank hero damage": 4.5,
        "season_xp": 123900
      },
      {
        "level": 10,
        "rss": {
          "titanium alloy": 397338,
          "coal": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "boost tank hero damage": 5,
        "season_xp": 142500
      },
      {
        "level": 11,
        "rss": {
          "titanium alloy": 475500,
          "coal": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "boost tank hero damage": 5.5,
        "season_xp": 156700
      },
      {
        "level": 12,
        "rss": {
          "titanium alloy": 570600,
          "coal": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "boost tank hero damage": 6,
        "season_xp": 172400
      },
      {
        "level": 13,
        "rss": {
          "titanium alloy": 684750,
          "coal": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "boost tank hero damage": 6.5,
        "season_xp": 189600
      },
      {
        "level": 14,
        "rss": {
          "titanium alloy": 835414,
          "coal": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "boost tank hero damage": 7,
        "season_xp": 208600
      },
      {
        "level": 15,
        "rss": {
          "titanium alloy": 1020516,
          "coal": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "boost tank hero damage": 7.5,
        "season_xp": 229500
      },
      {
        "level": 16,
        "rss": {
          "titanium alloy": 1405926,
          "coal": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "boost tank hero damage": 8,
        "season_xp": 252400
      },
      {
        "level": 17,
        "rss": {
          "titanium alloy": 1150840,
          "coal": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "boost tank hero damage": 8.5,
        "season_xp": 277600
      },
      {
        "level": 18,
        "rss": {
          "titanium alloy": 1305924,
          "coal": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "boost tank hero damage": 9,
        "season_xp": 305400
      },
      {
        "level": 19,
        "rss": {
          "titanium alloy": 1486508,
          "coal": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "boost tank hero damage": 9.5,
        "season_xp": 335900
      },
      {
        "level": 20,
        "rss": {
          "titanium alloy": 1566152,
          "coal": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "boost tank hero damage": 10,
        "season_xp": 369500
      },
      {
        "level": 21,
        "rss": {
          "titanium alloy": 1772432,
          "coal": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "boost tank hero damage": 10.5,
        "season_xp": 388000
      },
      {
        "level": 22,
        "rss": {
          "titanium alloy": 1889672,
          "coal": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "boost tank hero damage": 11,
        "season_xp": 407400
      },
      {
        "level": 23,
        "rss": {
          "titanium alloy": 2088100,
          "coal": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "boost tank hero damage": 11.5,
        "season_xp": 430200
      },
      {
        "level": 24,
        "rss": {
          "titanium alloy": 2299476,
          "coal": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "boost tank hero damage": 12,
        "season_xp": 453000
      },
      {
        "level": 25,
        "rss": {
          "titanium alloy": 2513980,
          "coal": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "boost tank hero damage": 12.5,
        "season_xp": 471600
      },
      {
        "level": 26,
        "rss": {
          "titanium alloy": 2731796,
          "coal": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "boost tank hero damage": 13,
        "season_xp": 492000
      },
      {
        "level": 27,
        "rss": {
          "titanium alloy": 2813100,
          "coal": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "boost tank hero damage": 13.5,
        "season_xp": 520000
      },
      {
        "level": 28,
        "rss": {
          "titanium alloy": 2986820,
          "coal": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "boost tank hero damage": 14,
        "season_xp": 548000
      },
      {
        "level": 29,
        "rss": {
          "titanium alloy": 3024912,
          "coal": 1879392
        },
        "time": "2d 00:58:58",
        "power": 164800,
        "boost tank hero damage": 14.5,
        "season_xp": 573300
      },
      {
        "level": 30,
        "rss": {
          "titanium alloy": 3250000,
          "coal": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "boost tank hero damage": 15,
        "season_xp": 601900
      }
    ]
  },
  {
    "id": "missile-base-s2",
    "name": "Missile Base",
    "description": "Provides additional stats to your missile heroes. It is an extension to your existing Missile Center building.",
    "season": 2,
    "levels": [
      {
        "level": 1,
        "rss": {
          "titanium alloy": 4200,
          "coal": 4200
        },
        "time": "00:00:06",
        "power": 600,
        "boost missile hero damage": 0.5,
        "season_xp": 42100
      },
      {
        "level": 2,
        "rss": {
          "titanium alloy": 14792,
          "coal": 7896
        },
        "time": "00:18:45",
        "power": 1200,
        "boost missile hero damage": 1,
        "season_xp": 46600
      },
      {
        "level": 3,
        "rss": {
          "titanium alloy": 31584,
          "coal": 15792
        },
        "time": "00:28:08",
        "power": 1900,
        "boost missile hero damage": 1.5,
        "season_xp": 53600
      },
      {
        "level": 4,
        "rss": {
          "titanium alloy": 63168,
          "coal": 31584
        },
        "time": "00:42:12",
        "power": 3000,
        "boost missile hero damage": 2,
        "season_xp": 61600
      },
      {
        "level": 5,
        "rss": {
          "titanium alloy": 126336,
          "coal": 63168
        },
        "time": "01:03:17",
        "power": 4600,
        "boost missile hero damage": 2.5,
        "season_xp": 70800
      },
      {
        "level": 6,
        "rss": {
          "titanium alloy": 176908,
          "coal": 94752
        },
        "time": "01:34:56",
        "power": 6500,
        "boost missile hero damage": 3,
        "season_xp": 81500
      },
      {
        "level": 7,
        "rss": {
          "titanium alloy": 229924,
          "coal": 142128
        },
        "time": "02:22:23",
        "power": 8800,
        "boost missile hero damage": 3.5,
        "season_xp": 93700
      },
      {
        "level": 8,
        "rss": {
          "titanium alloy": 275890,
          "coal": 213192
        },
        "time": "03:33:35",
        "power": 11500,
        "boost missile hero damage": 4,
        "season_xp": 107700
      },
      {
        "level": 9,
        "rss": {
          "titanium alloy": 331068,
          "coal": 319788
        },
        "time": "05:20:22",
        "power": 14700,
        "boost missile hero damage": 4.5,
        "season_xp": 123900
      },
      {
        "level": 10,
        "rss": {
          "titanium alloy": 397338,
          "coal": 479682
        },
        "time": "08:00:33",
        "power": 18600,
        "boost missile hero damage": 5,
        "season_xp": 142500
      },
      {
        "level": 11,
        "rss": {
          "titanium alloy": 475500,
          "coal": 526218
        },
        "time": "08:48:36",
        "power": 22800,
        "boost missile hero damage": 5.5,
        "season_xp": 156700
      },
      {
        "level": 12,
        "rss": {
          "titanium alloy": 570600,
          "coal": 578906
        },
        "time": "09:41:28",
        "power": 27300,
        "boost missile hero damage": 6,
        "season_xp": 172400
      },
      {
        "level": 13,
        "rss": {
          "titanium alloy": 684750,
          "coal": 636750
        },
        "time": "10:39:37",
        "power": 32200,
        "boost missile hero damage": 6.5,
        "season_xp": 189600
      },
      {
        "level": 14,
        "rss": {
          "titanium alloy": 835414,
          "coal": 712080
        },
        "time": "11:43:34",
        "power": 37600,
        "boost missile hero damage": 7,
        "season_xp": 208600
      },
      {
        "level": 15,
        "rss": {
          "titanium alloy": 1020516,
          "coal": 783278
        },
        "time": "12:53:56",
        "power": 43500,
        "boost missile hero damage": 7.5,
        "season_xp": 229500
      },
      {
        "level": 16,
        "rss": {
          "titanium alloy": 1405926,
          "coal": 861576
        },
        "time": "14:11:19",
        "power": 49700,
        "boost missile hero damage": 8,
        "season_xp": 252400
      },
      {
        "level": 17,
        "rss": {
          "titanium alloy": 1150840,
          "coal": 947184
        },
        "time": "15:36:27",
        "power": 56300,
        "boost missile hero damage": 8.5,
        "season_xp": 277600
      },
      {
        "level": 18,
        "rss": {
          "titanium alloy": 1305924,
          "coal": 1047180
        },
        "time": "17:10:06",
        "power": 63200,
        "boost missile hero damage": 9,
        "season_xp": 305400
      },
      {
        "level": 19,
        "rss": {
          "titanium alloy": 1486508,
          "coal": 1151892
        },
        "time": "18:53:06",
        "power": 70500,
        "boost missile hero damage": 9.5,
        "season_xp": 335900
      },
      {
        "level": 20,
        "rss": {
          "titanium alloy": 1566152,
          "coal": 1267080
        },
        "time": "20:46:25",
        "power": 78300,
        "boost missile hero damage": 10,
        "season_xp": 369500
      },
      {
        "level": 21,
        "rss": {
          "titanium alloy": 1772432,
          "coal": 1252396
        },
        "time": "22:51:03",
        "power": 86400,
        "boost missile hero damage": 10.5,
        "season_xp": 388000
      },
      {
        "level": 22,
        "rss": {
          "titanium alloy": 1889672,
          "coal": 1357634
        },
        "time": "1d 01:08:09",
        "power": 94900,
        "boost missile hero damage": 11,
        "season_xp": 407400
      },
      {
        "level": 23,
        "rss": {
          "titanium alloy": 2088100,
          "coal": 1460394
        },
        "time": "1d 03:38:58",
        "power": 103800,
        "boost missile hero damage": 11.5,
        "season_xp": 430200
      },
      {
        "level": 24,
        "rss": {
          "titanium alloy": 2299476,
          "coal": 1461120
        },
        "time": "1d 06:24:52",
        "power": 113100,
        "boost missile hero damage": 12,
        "season_xp": 453000
      },
      {
        "level": 25,
        "rss": {
          "titanium alloy": 2513980,
          "coal": 1562068
        },
        "time": "1d 09:27:21",
        "power": 122900,
        "boost missile hero damage": 12.5,
        "season_xp": 471600
      },
      {
        "level": 26,
        "rss": {
          "titanium alloy": 2731796,
          "coal": 1660428
        },
        "time": "1d 12:48:05",
        "power": 132900,
        "boost missile hero damage": 13,
        "season_xp": 492000
      },
      {
        "level": 27,
        "rss": {
          "titanium alloy": 2813100,
          "coal": 1676300
        },
        "time": "1d 16:28:54",
        "power": 143200,
        "boost missile hero damage": 13.5,
        "season_xp": 520000
      },
      {
        "level": 28,
        "rss": {
          "titanium alloy": 2986820,
          "coal": 1779516
        },
        "time": "1d 20:31:47",
        "power": 153800,
        "boost missile hero damage": 14,
        "season_xp": 548000
      },
      {
        "level": 29,
        "rss": {
          "titanium alloy": 3024912,
          "coal": 1879392
        },
        "time": "2d 00:58:58",
        "power": 164800,
        "boost missile hero damage": 14.5,
        "season_xp": 573300
      },
      {
        "level": 30,
        "rss": {
          "titanium alloy": 3250000,
          "coal": 1986000
        },
        "time": "2d 05:52:51",
        "power": 176100,
        "boost missile hero damage": 15,
        "season_xp": 601900
      }
    ]
  }
];

export const SEASON_3_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "curse-research-lab",
    "name": "Curse Research Lab",
    "description": "Your own labratory to research the mysterious curse that has taken over the world. Higher levels increase your curse resistance and unlocks further upgrades for other seasonal buildings.",
    "gameDescription": "Boost curse resistance",
    "season": 3,
    "levels": [
      {
        "level": 1,
        "rss": {
          "sacred water": 700
        },
        "time": "00:00:04",
        "power": 400,
        "curse_resistance": 100,
        "season_xp": 5900
      },
      {
        "level": 2,
        "rss": {
          "sacred water": 11200
        },
        "time": "00:12:30",
        "power": 800,
        "curse_resistance": 200,
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "sacred water": 22400
        },
        "time": "00:18:45",
        "power": 1300,
        "curse_resistance": 300,
        "season_xp": 31100
      },
      {
        "level": 4,
        "rss": {
          "sacred water": 44800
        },
        "time": "00:28:08",
        "power": 2000,
        "curse_resistance": 400,
        "season_xp": 35700
      },
      {
        "level": 5,
        "rss": {
          "sacred water": 89600
        },
        "time": "00:34:56",
        "power": 3000,
        "curse_resistance": 400,
        "season_xp": 41100
      },
      {
        "level": 6,
        "rss": {
          "sacred water": 125400
        },
        "time": "00:42:12",
        "power": 4200,
        "curse_resistance": 750,
        "season_xp": 47200
      },
      {
        "level": 7,
        "rss": {
          "sacred water": 163100
        },
        "time": "00:42:12",
        "power": 5600,
        "curse_resistance": 1000,
        "season_xp": 54300
      },
      {
        "level": 8,
        "rss": {
          "sacred water": 195700
        },
        "time": "02:22:23",
        "power": 7100,
        "curse_resistance": 1250,
        "season_xp": 62500
      },
      {
        "level": 9,
        "rss": {
          "sacred water": 234800
        },
        "time": "03:33:35",
        "power": 8800,
        "curse_resistance": 1500,
        "season_xp": 71800
      },
      {
        "level": 10,
        "rss": {
          "sacred water": 281800
        },
        "time": "05:20:22",
        "power": 10700,
        "curse_resistance": 1750,
        "season_xp": 82600
      },
      {
        "level": 11,
        "rss": {
          "sacred water": 338100
        },
        "time": "05:52:24",
        "power": 12800,
        "curse_resistance": 2000,
        "season_xp": 95000
      },
      {
        "level": 12,
        "rss": {
          "sacred water": 405800
        },
        "time": "06:27:39",
        "power": 15200,
        "curse_resistance": 2250,
        "season_xp": 104500
      },
      {
        "level": 13,
        "rss": {
          "sacred water": 486900
        },
        "time": "07:06:25",
        "power": 17800,
        "curse_resistance": 2500,
        "season_xp": 114900
      },
      {
        "level": 14,
        "rss": {
          "sacred water": 584300
        },
        "time": "07:49:03",
        "power": 20700,
        "curse_resistance": 2750,
        "season_xp": 126400
      },
      {
        "level": 15,
        "rss": {
          "sacred water": 700200
        },
        "time": "08:35:57",
        "power": 24000,
        "curse_resistance": 3000,
        "season_xp": 139100
      },
      {
        "level": 16,
        "rss": {
          "sacred water": 771300
        },
        "time": "09:27:33",
        "power": 27500,
        "curse_resistance": 3400,
        "season_xp": 153000
      },
      {
        "level": 17,
        "rss": {
          "sacred water": 848400
        },
        "time": "10:24:18",
        "power": 31200,
        "curse_resistance": 3800,
        "season_xp": 168300
      },
      {
        "level": 18,
        "rss": {
          "sacred water": 933300
        },
        "time": "11:26:44",
        "power": 35100,
        "curse_resistance": 4200,
        "season_xp": 185100
      },
      {
        "level": 19,
        "rss": {
          "sacred water": 1026600
        },
        "time": "12:35:24",
        "power": 39200,
        "curse_resistance": 4600,
        "season_xp": 203600
      },
      {
        "level": 20,
        "rss": {
          "sacred water": 1129300
        },
        "time": "13:50:57",
        "power": 43500,
        "curse_resistance": 5000,
        "season_xp": 224000
      },
      {
        "level": 21,
        "rss": {
          "sacred water": 1242200
        },
        "time": "15:14:02",
        "power": 48100,
        "curse_resistance": 5500,
        "season_xp": 246400
      },
      {
        "level": 22,
        "rss": {
          "sacred water": 1366400
        },
        "time": "16:45:26",
        "power": 53000,
        "curse_resistance": 6000,
        "season_xp": 258700
      },
      {
        "level": 23,
        "rss": {
          "sacred water": 1503000
        },
        "time": "18:25:59",
        "power": 58100,
        "curse_resistance": 6500,
        "season_xp": 271600
      },
      {
        "level": 24,
        "rss": {
          "sacred water": 1653300
        },
        "time": "20:16:35",
        "power": 63500,
        "curse_resistance": 7000,
        "season_xp": 285200
      },
      {
        "level": 25,
        "rss": {
          "sacred water": 1818700
        },
        "time": "22:18:14",
        "power": 69200,
        "curse_resistance": 7500,
        "season_xp": 299500
      },
      {
        "level": 26,
        "rss": {
          "sacred water": 2159600
        },
        "time": "1d 00:32:04",
        "power": 75600,
        "curse_resistance": 8000,
        "season_xp": 314400
      },
      {
        "level": 27,
        "rss": {
          "sacred water": 2505100
        },
        "time": "1d 02:59:16",
        "power": 82600,
        "curse_resistance": 8500,
        "season_xp": 330100
      },
      {
        "level": 28,
        "rss": {
          "sacred water": 2855300
        },
        "time": "1d 05:41:11",
        "power": 90100,
        "curse_resistance": 9000,
        "season_xp": 346700
      },
      {
        "level": 29,
        "rss": {
          "sacred water": 3460600
        },
        "time": "1d 08:39:19",
        "power": 98500,
        "curse_resistance": 9500,
        "season_xp": 364000
      },
      {
        "level": 30,
        "rss": {
          "sacred water": 4321100
        },
        "time": "1d 11:55:14",
        "power": 108100,
        "curse_resistance": 10000,
        "season_xp": 382200
      }
    ]
  },
  {
    "id": "blessing-fountain",
    "name": "Blessing Fountain",
    "description": "Provides you with sacred water for seasonal upgrades. Higher levels increase the amount of water produced per hour.",
    "gameDescription": "It produces sacred water",
    "season": 3,
    "levels": [
      {
        "level": 1,
        "rss": {
          "mithril": 700
        },
        "time": "00:00:02",
        "power": 100,
        "output_per_hour": 720,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6800
      },
      {
        "level": 2,
        "rss": {
          "mithril": 1400
        },
        "time": "00:06:15",
        "power": 200,
        "output_per_hour": 1440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6800
      },
      {
        "level": 3,
        "rss": {
          "mithril": 2800
        },
        "time": "00:09:23",
        "power": 400,
        "output_per_hour": 2160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 7800
      },
      {
        "level": 4,
        "rss": {
          "mithril": 5600
        },
        "time": "00:14:04",
        "power": 600,
        "output_per_hour": 2880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 8900
      },
      {
        "level": 5,
        "rss": {
          "mithril": 11200
        },
        "time": "00:21:06",
        "power": 900,
        "output_per_hour": 3600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 10300
      },
      {
        "level": 6,
        "rss": {
          "mithril": 16800
        },
        "time": "00:31:39",
        "power": 1300,
        "output_per_hour": 4320,
        "max_production_time": "1d 00:00:00",
        "season_xp": 11800
      },
      {
        "level": 7,
        "rss": {
          "mithril": 25200
        },
        "time": "00:47:28",
        "power": 1800,
        "output_per_hour": 5040,
        "max_production_time": "1d 00:00:00",
        "season_xp": 13600
      },
      {
        "level": 8,
        "rss": {
          "mithril": 37800
        },
        "time": "00:11:12",
        "power": 2400,
        "output_per_hour": 5760,
        "max_production_time": "1d 00:00:00",
        "season_xp": 15600
      },
      {
        "level": 9,
        "rss": {
          "mithril": 56700
        },
        "time": "00:46:48",
        "power": 3200,
        "output_per_hour": 6480,
        "max_production_time": "1d 00:00:00",
        "season_xp": 18000
      },
      {
        "level": 10,
        "rss": {
          "mithril": 85100
        },
        "time": "02:40:11",
        "power": 4200,
        "output_per_hour": 7200,
        "max_production_time": "1d 00:00:00",
        "season_xp": 20600
      },
      {
        "level": 11,
        "rss": {
          "mithril": 93600
        },
        "time": "02:56:12",
        "power": 5200,
        "output_per_hour": 7920,
        "max_production_time": "1d 00:00:00",
        "season_xp": 23700
      },
      {
        "level": 12,
        "rss": {
          "mithril": 102900
        },
        "time": "03:13:50",
        "power": 6300,
        "output_per_hour": 8640,
        "max_production_time": "1d 00:00:00",
        "season_xp": 26100
      },
      {
        "level": 13,
        "rss": {
          "mithril": 113200
        },
        "time": "03:33:13",
        "power": 7400,
        "output_per_hour": 9360,
        "max_production_time": "1d 00:00:00",
        "season_xp": 28700
      },
      {
        "level": 14,
        "rss": {
          "mithril": 124500
        },
        "time": "03:54:32",
        "power": 8600,
        "output_per_hour": 10080,
        "max_production_time": "1d 00:00:00",
        "season_xp": 31600
      },
      {
        "level": 15,
        "rss": {
          "mithril": 137000
        },
        "time": "04:17:59",
        "power": 9900,
        "output_per_hour": 10800,
        "max_production_time": "1d 00:00:00",
        "season_xp": 34800
      },
      {
        "level": 16,
        "rss": {
          "mithril": 150700
        },
        "time": "04:43:47",
        "power": 11200,
        "output_per_hour": 11520,
        "max_production_time": "1d 00:00:00",
        "season_xp": 38200
      },
      {
        "level": 17,
        "rss": {
          "mithril": 165700
        },
        "time": "05:12:09",
        "power": 12600,
        "output_per_hour": 12240,
        "max_production_time": "1d 00:00:00",
        "season_xp": 42100
      },
      {
        "level": 18,
        "rss": {
          "mithril": 182300
        },
        "time": "05:43:22",
        "power": 14100,
        "output_per_hour": 12960,
        "max_production_time": "1d 00:00:00",
        "season_xp": 46300
      },
      {
        "level": 19,
        "rss": {
          "mithril": 200500
        },
        "time": "06:17:42",
        "power": 15700,
        "output_per_hour": 13680,
        "max_production_time": "1d 00:00:00",
        "season_xp": 50900
      },
      {
        "level": 20,
        "rss": {
          "mithril": 220600
        },
        "time": "06:55:29",
        "power": 17400,
        "output_per_hour": 14400,
        "max_production_time": "1d 00:00:00",
        "season_xp": 56000
      },
      {
        "level": 21,
        "rss": {
          "mithril": 231600
        },
        "time": "07:37:00",
        "power": 19100,
        "output_per_hour": 15120,
        "max_production_time": "1d 00:00:00",
        "season_xp": 61600
      },
      {
        "level": 22,
        "rss": {
          "mithril": 243200
        },
        "time": "08:22:43",
        "power": 20900,
        "output_per_hour": 15840,
        "max_production_time": "1d 00:00:00",
        "season_xp": 64700
      },
      {
        "level": 23,
        "rss": {
          "mithril": 255400
        },
        "time": "09:13:00",
        "power": 22700,
        "output_per_hour": 16560,
        "max_production_time": "1d 00:00:00",
        "season_xp": 67900
      },
      {
        "level": 24,
        "rss": {
          "mithril": 268100
        },
        "time": "10:08:18",
        "power": 24600,
        "output_per_hour": 17280,
        "max_production_time": "1d 00:00:00",
        "season_xp": 71300
      },
      {
        "level": 25,
        "rss": {
          "mithril": 281500
        },
        "time": "11:09:07",
        "power": 26500,
        "output_per_hour": 18000,
        "max_production_time": "1d 00:00:00",
        "season_xp": 74900
      },
      {
        "level": 26,
        "rss": {
          "mithril": 295600
        },
        "time": "12:16:02",
        "power": 28500,
        "output_per_hour": 18720,
        "max_production_time": "1d 00:00:00",
        "season_xp": 78600
      },
      {
        "level": 27,
        "rss": {
          "mithril": 310400
        },
        "time": "13:29:38",
        "power": 30500,
        "output_per_hour": 19440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 82500
      },
      {
        "level": 28,
        "rss": {
          "mithril": 325900
        },
        "time": "14:50:36",
        "power": 32600,
        "output_per_hour": 20160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 86700
      },
      {
        "level": 29,
        "rss": {
          "mithril": 342200
        },
        "time": "16:19:40",
        "power": 34700,
        "output_per_hour": 20880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 91000
      },
      {
        "level": 30,
        "rss": {
          "mithril": 359300
        },
        "time": "17:57:37",
        "power": 36900,
        "output_per_hour": 21600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 95500
      },
      {
        "level": 31,
        "power": 39200,
        "output_per_hour": 22320,
        "max_production_time": "1d 00:00:00",
        "season_xp": 100300
      },
      {
        "level": 32,
        "power": 41500,
        "output_per_hour": 23040,
        "max_production_time": "1d 00:00:00",
        "season_xp": 0
      },
      {
        "level": 33,
        "power": 43900,
        "output_per_hour": 23760,
        "max_production_time": "1d 00:00:00",
        "season_xp": 0
      },
      {
        "level": 34,
        "power": 46400,
        "output_per_hour": 24480,
        "max_production_time": "1d 00:00:00",
        "season_xp": 0
      },
      {
        "level": 35,
        "power": 54200,
        "output_per_hour": 25200,
        "max_production_time": "1d 00:00:00",
        "season_xp": 0
      }
    ]
  },
  {
    "id": "altar",
    "name": "Altar",
    "description": "Once built it provides additional stats boosts to your protectors.",
    "gameDescription": "Strengthens desert protectors' stats",
    "season": 3,
    "levels": [
      {
        "level": 1,
        "rss": {
          "sacred water": 5169,
          "mithril": 4719
        },
        "time": "00:00:06",
        "reduced_damage_shockwave": 16,
        "protector_hp/atk/def_boost": "1%",
        "power": 700,
        "season_xp": 36000
      },
      {
        "level": 2,
        "rss": {
          "sacred water": 18500,
          "mithril": 8400
        },
        "time": "00:18:45",
        "reduced_damage_shockwave": 18,
        "protector_hp/atk/def_boost": "1.5%",
        "power": 1400,
        "season_xp": 41400
      },
      {
        "level": 3,
        "rss": {
          "sacred water": 37000,
          "mithril": 16800
        },
        "time": "00:28:08",
        "reduced_damage_shockwave": 20,
        "protector_hp/atk/def_boost": "2%",
        "power": 2100,
        "season_xp": 47600
      },
      {
        "level": 4,
        "rss": {
          "sacred water": 73900,
          "mithril": 33600
        },
        "time": "00:42:12",
        "reduced_damage_shockwave": 22,
        "protector_hp/atk/def_boost": "2.5%",
        "power": 3200,
        "season_xp": 54800
      },
      {
        "level": 5,
        "rss": {
          "sacred water": 147800,
          "mithril": 67200
        },
        "time": "01:03:17",
        "reduced_damage_shockwave": 24,
        "protector_hp/atk/def_boost": "3%",
        "power": 4800,
        "season_xp": 63000
      },
      {
        "level": 6,
        "rss": {
          "sacred water": 207000,
          "mithril": 100800
        },
        "time": "01:34:56",
        "reduced_damage_shockwave": 26,
        "protector_hp/atk/def_boost": "3.5%",
        "power": 6800,
        "season_xp": 72400
      },
      {
        "level": 7,
        "rss": {
          "sacred water": 269100,
          "mithril": 151200
        },
        "time": "02:22:23",
        "reduced_damage_shockwave": 28,
        "protector_hp/atk/def_boost": "4%",
        "power": 9200,
        "season_xp": 83300
      },
      {
        "level": 8,
        "rss": {
          "sacred water": 322900,
          "mithril": 226800
        },
        "time": "03:33:35",
        "reduced_damage_shockwave": 30,
        "protector_hp/atk/def_boost": "4.5%",
        "power": 12000,
        "season_xp": 95800
      },
      {
        "level": 9,
        "rss": {
          "sacred water": 387500,
          "mithril": 340200
        },
        "time": "05:20:22",
        "reduced_damage_shockwave": 32,
        "protector_hp/atk/def_boost": "5%",
        "power": 15300,
        "season_xp": 110100
      },
      {
        "level": 10,
        "rss": {
          "sacred water": 465000,
          "mithril": 510300
        },
        "time": "08:00:33",
        "reduced_damage_shockwave": 34,
        "protector_hp/atk/def_boost": "5.5%",
        "power": 19300,
        "season_xp": 126600
      },
      {
        "level": 11,
        "rss": {
          "sacred water": 557900,
          "mithril": 561300
        },
        "time": "08:48:36",
        "reduced_damage_shockwave": 36,
        "protector_hp/atk/def_boost": "6%",
        "power": 23600,
        "season_xp": 139300
      },
      {
        "level": 12,
        "rss": {
          "sacred water": 669500,
          "mithril": 617500
        },
        "time": "09:41:28",
        "reduced_damage_shockwave": 38,
        "protector_hp/atk/def_boost": "6.5%",
        "power": 28300,
        "season_xp": 153200
      },
      {
        "level": 13,
        "rss": {
          "sacred water": 803400,
          "mithril": 679200
        },
        "time": "10:39:37",
        "reduced_damage_shockwave": 40,
        "protector_hp/atk/def_boost": "7%",
        "power": 33400,
        "season_xp": 168600
      },
      {
        "level": 14,
        "rss": {
          "sacred water": 964100,
          "mithril": 747100
        },
        "time": "11:43:34",
        "reduced_damage_shockwave": 42,
        "protector_hp/atk/def_boost": "7.5%",
        "power": 38900,
        "season_xp": 185400
      },
      {
        "level": 15,
        "rss": {
          "sacred water": 1156900,
          "mithril": 821800
        },
        "time": "12:53:56",
        "reduced_damage_shockwave": 44,
        "protector_hp/atk/def_boost": "8%",
        "power": 44900,
        "season_xp": 204000
      },
      {
        "level": 16,
        "rss": {
          "sacred water": 1272600,
          "mithril": 904000
        },
        "time": "14:11:19",
        "reduced_damage_shockwave": 46,
        "protector_hp/atk/def_boost": "8.5%",
        "power": 51300,
        "season_xp": 224400
      },
      {
        "level": 17,
        "rss": {
          "sacred water": 1399900,
          "mithril": 994400
        },
        "time": "15:36:27",
        "reduced_damage_shockwave": 48,
        "protector_hp/atk/def_boost": "9%",
        "power": 58100,
        "season_xp": 246800
      },
      {
        "level": 18,
        "rss": {
          "sacred water": 1539900,
          "mithril": 1093900
        },
        "time": "17:10:06",
        "reduced_damage_shockwave": 50,
        "protector_hp/atk/def_boost": "9.5%",
        "power": 65300,
        "season_xp": 271500
      },
      {
        "level": 19,
        "rss": {
          "sacred water": 1693900,
          "mithril": 1123596
        },
        "time": "18:53:06",
        "reduced_damage_shockwave": 52,
        "protector_hp/atk/def_boost": "10%",
        "power": 72900,
        "season_xp": 298600
      },
      {
        "level": 20,
        "rss": {
          "sacred water": 1863300,
          "mithril": 1235955
        },
        "time": "20:46:25",
        "reduced_damage_shockwave": 54,
        "protector_hp/atk/def_boost": "10.5%",
        "power": 80900,
        "season_xp": 328500
      },
      {
        "level": 21,
        "rss": {
          "sacred water": 2049600,
          "mithril": 1348315
        },
        "time": "22:51:03",
        "reduced_damage_shockwave": 56,
        "protector_hp/atk/def_boost": "11%",
        "power": 89300,
        "season_xp": 344900
      },
      {
        "level": 22,
        "rss": {
          "sacred water": 2254600,
          "mithril": 1348315
        },
        "time": "1d 01:08:09",
        "reduced_damage_shockwave": 58,
        "protector_hp/atk/def_boost": "12%",
        "power": 98100,
        "season_xp": 362200
      },
      {
        "level": 23,
        "rss": {
          "sacred water": 2480000,
          "mithril": 1460674
        },
        "time": "1d 03:38:58",
        "reduced_damage_shockwave": 60,
        "protector_hp/atk/def_boost": "13%",
        "power": 107300,
        "season_xp": 380300
      },
      {
        "level": 24,
        "rss": {
          "sacred water": 2728000,
          "mithril": 1573034
        },
        "time": "1d 06:24:52",
        "reduced_damage_shockwave": 62,
        "protector_hp/atk/def_boost": "14%",
        "power": 117000,
        "season_xp": 399300
      },
      {
        "level": 25,
        "rss": {
          "sacred water": 3000800,
          "mithril": 1581921
        },
        "time": "1d 09:27:21",
        "reduced_damage_shockwave": 64,
        "protector_hp/atk/def_boost": "15%",
        "power": 127100,
        "season_xp": 419200
      },
      {
        "level": 26,
        "rss": {
          "sacred water": 3150901,
          "mithril": 1694915
        },
        "time": "1d 12:48:05",
        "reduced_damage_shockwave": 66,
        "protector_hp/atk/def_boost": "16%",
        "power": 137500,
        "season_xp": 440200
      },
      {
        "level": 27,
        "rss": {
          "sacred water": 3308400,
          "mithril": 1862400
        },
        "time": "1d 16:28:54",
        "reduced_damage_shockwave": 67,
        "protector_hp/atk/def_boost": "17%",
        "power": 148200,
        "season_xp": 462200
      },
      {
        "level": 28,
        "rss": {
          "sacred water": 3473800,
          "mithril": 1920904
        },
        "time": "1d 20:31:47",
        "reduced_damage_shockwave": 68,
        "protector_hp/atk/def_boost": "18%",
        "power": 159200,
        "season_xp": 485300
      },
      {
        "level": 29,
        "rss": {
          "sacred water": 3647501,
          "mithril": 2053301
        },
        "time": "2d 00:58:58",
        "reduced_damage_shockwave": 69,
        "protector_hp/atk/def_boost": "19%",
        "power": 170600,
        "season_xp": 509600
      },
      {
        "level": 30,
        "rss": {
          "sacred water": 3829901,
          "mithril": 2156000
        },
        "time": "2d 05:52:51",
        "reduced_damage_shockwave": 70,
        "protector_hp/atk/def_boost": "20%",
        "power": 182300,
        "season_xp": 535100
      },
      {
        "level": 31,
        "rss": {
          "sacred water": 4067797,
          "mithril": 2463800
        },
        "time": "2d 08:34:30",
        "reduced_damage_shockwave": 71,
        "protector_hp/atk/def_boost": "21%",
        "power": 194600,
        "season_xp": 561800
      },
      {
        "level": 32,
        "rss": {
          "sacred water": 4210526,
          "mithril": 2573099
        },
        "time": "2d 11:24:13",
        "reduced_damage_shockwave": 72,
        "protector_hp/atk/def_boost": "22%",
        "power": 207400,
        "season_xp": 589900
      },
      {
        "level": 33,
        "rss": {
          "sacred water": 4444444,
          "mithril": 2807018
        },
        "time": "2d 14:22:26",
        "reduced_damage_shockwave": 73,
        "protector_hp/atk/def_boost": "23%",
        "power": 220700,
        "season_xp": 619400
      },
      {
        "level": 34,
        "rss": {
          "sacred water": 4678363,
          "mithril": 3040936
        },
        "time": "2d 17:29:33",
        "reduced_damage_shockwave": 74,
        "protector_hp/atk/def_boost": "24%",
        "power": 234500,
        "season_xp": 650400
      },
      {
        "level": 35,
        "rss": {
          "sacred water": 5029240,
          "mithril": 3274854
        },
        "time": "2d 20:46:02",
        "reduced_damage_shockwave": 75,
        "protector_hp/atk/def_boost": "25%",
        "power": 248500,
        "season_xp": 682900
      }
    ]
  },
  {
    "id": "protectors-field",
    "name": "Protectors Field",
    "description": "Advanced defensive structure that houses and enhances protectors. Increases protector limits and provides combat bonuses.",
    "gameDescription": "Summon the desert protectors",
    "season": 3,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {
          "iron": 4252,
          "food": 3882
        },
        "time": "00:00:06",
        "protector_limit": 500,
        "power": 700,
        "season_xp": 36000
      },
      {
        "level": 2,
        "rss": {
          "iron": 18501,
          "food": 8400
        },
        "time": "00:18:45",
        "protector_limit": 600,
        "power": 1400,
        "season_xp": 41400
      },
      {
        "level": 3,
        "rss": {
          "iron": 37000,
          "food": 16800
        },
        "time": "00:28:08",
        "protector_limit": 700,
        "power": 2100,
        "season_xp": 47600
      },
      {
        "level": 4,
        "rss": {
          "iron": 73901,
          "food": 33600
        },
        "time": "00:42:12",
        "protector_limit": 800,
        "power": 2800,
        "season_xp": 54800
      },
      {
        "level": 5,
        "rss": {
          "iron": 147800,
          "food": 67200
        },
        "time": "01:03:17",
        "protector_limit": 900,
        "power": 3500,
        "season_xp": 63000
      },
      {
        "level": 6,
        "rss": {
          "iron": 207000,
          "food": 100800
        },
        "time": "01:34:56",
        "protector_limit": 1000,
        "power": 4200,
        "season_xp": 72400
      },
      {
        "level": 7,
        "rss": {
          "iron": 269101,
          "food": 140389
        },
        "time": "02:22:23",
        "protector_limit": 1100,
        "power": 4900,
        "season_xp": 83300
      },
      {
        "level": 8,
        "rss": {
          "iron": 323095,
          "food": 226800
        },
        "time": "03:33:35",
        "protector_limit": 1150,
        "power": 5600,
        "season_xp": 95800
      },
      {
        "level": 9,
        "rss": {
          "iron": 387501,
          "food": 340200
        },
        "time": "05:20:22",
        "protector_limit": 1200,
        "power": 6300,
        "season_xp": 110100
      },
      {
        "level": 10,
        "rss": {
          "iron": 465000,
          "food": 510301
        },
        "time": "08:00:33",
        "protector_limit": 1250,
        "power": 7000,
        "season_xp": 126600
      },
      {
        "level": 11,
        "rss": {
          "mithril": 561301,
          "sacred water": 557901
        },
        "time": "08:48:36",
        "protector_limit": 1300,
        "power": 11300,
        "season_xp": 139300
      },
      {
        "level": 12,
        "rss": {
          "sacred water": 669501,
          "mithril": 617501
        },
        "time": "09:41:28",
        "protector_limit": 1350,
        "power": 16000,
        "season_xp": 153200
      },
      {
        "level": 13,
        "rss": {
          "sacred water": 803400,
          "mithril": 679200
        },
        "time": "10:39:37",
        "protector_limit": 1400,
        "power": 21000,
        "season_xp": 168600
      },
      {
        "level": 14,
        "rss": {
          "sacred water": 964101,
          "mithril": 747101
        },
        "time": "11:43:34",
        "protector_limit": 1450,
        "power": 26600,
        "season_xp": 185400
      },
      {
        "level": 15,
        "rss": {
          "sacred water": 1156901,
          "mithril": 821800
        },
        "time": "12:53:56",
        "protector_limit": 1500,
        "power": 32600,
        "season_xp": 204000
      },
      {
        "level": 16,
        "rss": {
          "sacred water": 1242938,
          "mithril": 904000
        },
        "time": "14:11:19",
        "protector_limit": 1550,
        "power": 39000,
        "season_xp": 224400
      },
      {
        "level": 17,
        "rss": {
          "sacred water": 1355932,
          "mithril": 994400
        },
        "time": "15:36:27",
        "protector_limit": 1600,
        "power": 45800,
        "season_xp": 246800
      },
      {
        "level": 18,
        "rss": {
          "sacred water": 1468927,
          "mithril": 1093901
        },
        "time": "17:10:06",
        "protector_limit": 1650,
        "power": 53000,
        "season_xp": 271500
      },
      {
        "level": 19,
        "rss": {
          "sacred water": 1581921,
          "mithril": 1203301
        },
        "time": "18:53:06",
        "protector_limit": 1700,
        "power": 60600,
        "season_xp": 298600
      },
      {
        "level": 20,
        "rss": {
          "sacred water": 1863301,
          "mithril": 1323600
        },
        "time": "20:46:25",
        "protector_limit": 1750,
        "power": 68600,
        "season_xp": 328500
      },
      {
        "level": 21,
        "rss": {
          "sacred water": 2033898,
          "mithril": 1389800
        },
        "time": "22:51:03",
        "protector_limit": 1800,
        "power": 77000,
        "season_xp": 344900
      },
      {
        "level": 22,
        "rss": {
          "sacred water": 2146893,
          "mithril": 1459301
        },
        "time": "1d 01:08:09",
        "protector_limit": 1850,
        "power": 86800,
        "season_xp": 362200
      },
      {
        "level": 23,
        "rss": {
          "sacred water": 2372881,
          "mithril": 1468927
        },
        "time": "1d 03:38:58",
        "protector_limit": 1900,
        "power": 95000,
        "season_xp": 380300
      },
      {
        "level": 24,
        "rss": {
          "sacred water": 2711864,
          "mithril": 1608800
        },
        "time": "1d 06:24:52",
        "protector_limit": 1950,
        "power": 104700,
        "season_xp": 399300
      },
      {
        "level": 25,
        "rss": {
          "sacred water": 2937853,
          "mithril": 1581921
        },
        "time": "1d 09:27:21",
        "protector_limit": 2000,
        "power": 114800,
        "season_xp": 419200
      },
      {
        "level": 26,
        "rss": {
          "sacred water": 3150901,
          "mithril": 1773701
        },
        "time": "1d 12:48:05",
        "protector_limit": 2050,
        "power": 125200,
        "season_xp": 440200
      },
      {
        "level": 27,
        "rss": {
          "sacred water": 3308400,
          "mithril": 1862400
        },
        "time": "1d 16:28:54",
        "protector_limit": 2100,
        "power": 135900,
        "season_xp": 462200
      },
      {
        "level": 28,
        "rss": {
          "sacred water": 3389831,
          "mithril": 1920904
        },
        "time": "1d 20:31:47",
        "protector_limit": 2150,
        "power": 146900,
        "season_xp": 485300
      },
      {
        "level": 29,
        "rss": {
          "sacred water": 3615819,
          "mithril": 2033898
        },
        "time": "2d 00:58:58",
        "protector_limit": 2200,
        "power": 158300,
        "season_xp": 509600
      },
      {
        "level": 30,
        "rss": {
          "sacred water": 3728814,
          "mithril": 2146893
        },
        "time": "2d 05:52:51",
        "protector_limit": 2250,
        "power": 170000,
        "season_xp": 535100
      },
      {
        "level": 31,
        "rss": {
          "sacred water": 4000000,
          "mithril": 2352941
        },
        "time": "2d 08:34:30",
        "protector_limit": 2300,
        "power": 182300,
        "season_xp": 561800
      },
      {
        "level": 32,
        "rss": {
          "sacred water": 4235000,
          "mithril": 2588235
        },
        "time": "2d 11:24:13",
        "protector_limit": 2350,
        "power": 195100,
        "season_xp": 589900
      },
      {
        "level": 33,
        "rss": {
          "mithril": 0,
          "sacred water": 0
        },
        "time": "2d 14:22:26",
        "protector_limit": 2400,
        "power": 0,
        "season_xp": 619400
      },
      {
        "level": 34,
        "rss": {
          "mithril": 0,
          "sacred water": 0
        },
        "time": "2d 17:29:33",
        "protector_limit": 2450,
        "power": 0,
        "season_xp": 650400
      },
      {
        "level": 35,
        "rss": {
          "mithril": 0,
          "sacred water": 0
        },
        "time": "2d 20:46:02",
        "protector_limit": 2500,
        "power": 0,
        "season_xp": 682900
      }
    ]
  }
];

export const SEASON_4_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "quartz-workshop",
    "name": "Quartz Workshop",
    "description": "Produces quartz for upgrading season 4 buildings. Higher levels increase quartz production rate.",
    "season": 4,
    "levels": [
      {
        "level": 1,
        "rss": {
          "stone": 0
        },
        "time": "00:00:02",
        "power": 100,
        "output_per_hour": 720,
        "max_production_time": "1d 00:00:00"
      },
      {
        "level": 2,
        "rss": {
          "stone": 1400
        },
        "time": "00:06:15",
        "power": 200,
        "output_per_hour": 1440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 3000
      },
      {
        "level": 3,
        "rss": {
          "stone": 2800
        },
        "time": "00:09:23",
        "power": 400,
        "output_per_hour": 2160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 3500
      },
      {
        "level": 4,
        "rss": {
          "stone": 5600
        },
        "time": "00:14:04",
        "power": 600,
        "output_per_hour": 2880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 4000
      },
      {
        "level": 5,
        "rss": {
          "stone": 11200
        },
        "time": "00:21:06",
        "power": 900,
        "output_per_hour": 3600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 4600
      },
      {
        "level": 6,
        "rss": {
          "stone": 16800
        },
        "time": "00:31:39",
        "power": 1300,
        "output_per_hour": 4320,
        "max_production_time": "1d 00:00:00",
        "season_xp": 5200
      },
      {
        "level": 7,
        "rss": {
          "stone": 25200
        },
        "time": "00:47:28",
        "power": 1800,
        "output_per_hour": 5040,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6000
      },
      {
        "level": 8,
        "rss": {
          "stone": 37800
        },
        "time": "01:11:12",
        "power": 2400,
        "output_per_hour": 5760,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6900
      },
      {
        "level": 9,
        "rss": {
          "stone": 56700
        },
        "time": "01:46:48",
        "power": 3200,
        "output_per_hour": 6480,
        "max_production_time": "1d 00:00:00",
        "season_xp": 8000
      },
      {
        "level": 10,
        "rss": {
          "stone": 85100
        },
        "time": "02:40:11",
        "power": 4200,
        "output_per_hour": 7200,
        "max_production_time": "1d 00:00:00",
        "season_xp": 9200
      },
      {
        "level": 11,
        "rss": {
          "stone": 93600
        },
        "time": "02:56:12",
        "power": 5200,
        "output_per_hour": 7920,
        "max_production_time": "1d 00:00:00",
        "season_xp": 10600
      },
      {
        "level": 12,
        "rss": {
          "stone": 102900
        },
        "time": "03:13:50",
        "power": 6300,
        "output_per_hour": 8640,
        "max_production_time": "1d 00:00:00",
        "season_xp": 11600
      },
      {
        "level": 13,
        "rss": {
          "stone": 113200
        },
        "time": "03:33:13",
        "power": 7400,
        "output_per_hour": 9360,
        "max_production_time": "1d 00:00:00",
        "season_xp": 12800
      },
      {
        "level": 14,
        "rss": {
          "stone": 124500
        },
        "time": "03:54:32",
        "power": 8600,
        "output_per_hour": 10080,
        "max_production_time": "1d 00:00:00",
        "season_xp": 14000
      },
      {
        "level": 15,
        "rss": {
          "stone": 137000
        },
        "time": "04:17:59",
        "power": 9900,
        "output_per_hour": 10800,
        "max_production_time": "1d 00:00:00",
        "season_xp": 15500
      },
      {
        "level": 16,
        "rss": {
          "stone": 150700
        },
        "time": "04:43:47",
        "power": 11200,
        "output_per_hour": 11520,
        "max_production_time": "1d 00:00:00",
        "season_xp": 17000
      },
      {
        "level": 17,
        "rss": {
          "stone": 165700
        },
        "time": "05:12:09",
        "power": 12600,
        "output_per_hour": 12240,
        "max_production_time": "1d 00:00:00",
        "season_xp": 18700
      },
      {
        "level": 18,
        "rss": {
          "stone": 182300
        },
        "time": "05:43:22",
        "power": 14100,
        "output_per_hour": 12960,
        "max_production_time": "1d 00:00:00",
        "season_xp": 20600
      },
      {
        "level": 19,
        "rss": {
          "stone": 200500
        },
        "time": "06:17:42",
        "power": 15700,
        "output_per_hour": 13680,
        "max_production_time": "1d 00:00:00",
        "season_xp": 22600
      },
      {
        "level": 20,
        "rss": {
          "stone": 220600
        },
        "time": "06:55:29",
        "power": 17400,
        "output_per_hour": 14400,
        "max_production_time": "1d 00:00:00",
        "season_xp": 24900
      },
      {
        "level": 21,
        "rss": {
          "stone": 231600
        },
        "time": "07:37:01",
        "power": 19100,
        "output_per_hour": 15120,
        "max_production_time": "1d 00:00:00",
        "season_xp": 27400
      },
      {
        "level": 22,
        "rss": {
          "stone": 243200
        },
        "time": "08:22:43",
        "power": 20900,
        "output_per_hour": 15840,
        "max_production_time": "1d 00:00:00",
        "season_xp": 28700
      },
      {
        "level": 23,
        "rss": {
          "stone": 255400
        },
        "time": "09:13:00",
        "power": 22700,
        "output_per_hour": 16560,
        "max_production_time": "1d 00:00:00",
        "season_xp": 30200
      },
      {
        "level": 24,
        "rss": {
          "stone": 268100
        },
        "time": "10:08:18",
        "power": 24600,
        "output_per_hour": 17280,
        "max_production_time": "1d 00:00:00",
        "season_xp": 31700
      },
      {
        "level": 25,
        "rss": {
          "stone": 281500
        },
        "time": "11:09:07",
        "power": 26500,
        "output_per_hour": 18000,
        "max_production_time": "1d 00:00:00",
        "season_xp": 33300
      },
      {
        "level": 26,
        "rss": {
          "stone": 295600
        },
        "time": "12:16:02",
        "power": 28500,
        "output_per_hour": 18720,
        "max_production_time": "1d 00:00:00",
        "season_xp": 34900
      },
      {
        "level": 27,
        "rss": {
          "stone": 310400
        },
        "time": "13:29:38",
        "power": 30500,
        "output_per_hour": 19440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 36700
      },
      {
        "level": 28,
        "rss": {
          "stone": 325900
        },
        "time": "14:50:36",
        "power": 32600,
        "output_per_hour": 20160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 38500
      },
      {
        "level": 29,
        "rss": {
          "stone": 342200
        },
        "time": "16:19:40",
        "power": 34700,
        "output_per_hour": 20880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 40400
      },
      {
        "level": 30,
        "rss": {
          "stone": 359300
        },
        "time": "17:57:37",
        "power": 36900,
        "output_per_hour": 21600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 42500
      },
      {
        "level": 31,
        "rss": {
          "stone": 377300
        },
        "time": "18:51:30",
        "power": 39200,
        "output_per_hour": 22320,
        "max_production_time": "1d 00:00:00",
        "season_xp": 44600
      },
      {
        "level": 32,
        "rss": {
          "stone": 396200
        },
        "time": "19:48:05",
        "power": 41500,
        "output_per_hour": 23040,
        "max_production_time": "1d 00:00:00",
        "season_xp": 46800
      },
      {
        "level": 33,
        "rss": {
          "stone": 416000
        },
        "time": "20:47:29",
        "power": 43900,
        "output_per_hour": 23760,
        "max_production_time": "1d 00:00:00",
        "season_xp": 49200
      },
      {
        "level": 34,
        "rss": {
          "stone": 436800
        },
        "time": "21:49:51",
        "power": 46400,
        "output_per_hour": 24480,
        "max_production_time": "1d 00:00:00",
        "season_xp": 51600
      },
      {
        "level": 35,
        "rss": {
          "stone": 458600
        },
        "time": "22:55:21",
        "power": 54200,
        "output_per_hour": 25200,
        "max_production_time": "1d 00:00:00",
        "season_xp": 54200
      }
    ]
  },
  {
    "id": "optoelectronic-lab",
    "name": "Optoelectronic Lab",
    "description": "Advanced laboratory for optoelectronic research and development. Increases max brightness and virus resistance capabilities.",
    "season": 4,
    "levels": [
      {
        "level": 1,
        "rss": {
          "quartz": 0
        },
        "time": "0",
        "power": 400,
        "max_brightness": 1,
        "virus_resistance": 100
      },
      {
        "level": 2,
        "rss": {
          "quartz": 11200
        },
        "time": "00:09:23",
        "power": 800,
        "max_brightness": 1,
        "virus_resistance": 200,
        "season_xp": 9000
      },
      {
        "level": 3,
        "rss": {
          "quartz": 22400
        },
        "time": "00:14:04",
        "power": 1300,
        "max_brightness": 2,
        "virus_resistance": 300,
        "season_xp": 10400
      },
      {
        "level": 4,
        "rss": {
          "quartz": 44800
        },
        "time": "00:21:06",
        "power": 2000,
        "max_brightness": 2,
        "virus_resistance": 400,
        "season_xp": 11900
      },
      {
        "level": 5,
        "rss": {
          "quartz": 89600
        },
        "time": "00:31:39",
        "power": 3000,
        "max_brightness": 2,
        "virus_resistance": 500,
        "season_xp": 13700
      },
      {
        "level": 6,
        "rss": {
          "quartz": 125400
        },
        "time": "00:47:28",
        "power": 4200,
        "max_brightness": 2,
        "virus_resistance": 750,
        "season_xp": 15700
      },
      {
        "level": 7,
        "rss": {
          "quartz": 163100
        },
        "time": "01:11:12",
        "power": 5600,
        "max_brightness": 2,
        "virus_resistance": 1000,
        "season_xp": 18100
      },
      {
        "level": 8,
        "rss": {
          "quartz": 195700
        },
        "time": "01:46:48",
        "power": 7100,
        "max_brightness": 2,
        "virus_resistance": 1250,
        "season_xp": 20800
      },
      {
        "level": 9,
        "rss": {
          "quartz": 234800
        },
        "time": "02:40:11",
        "power": 8800,
        "max_brightness": 2,
        "virus_resistance": 1500,
        "season_xp": 23900
      },
      {
        "level": 10,
        "rss": {
          "quartz": 281800
        },
        "time": "04:00:17",
        "power": 10700,
        "max_brightness": 3,
        "virus_resistance": 1750,
        "season_xp": 27500
      },
      {
        "level": 11,
        "rss": {
          "quartz": 338100
        },
        "time": "04:24:18",
        "power": 12800,
        "max_brightness": 3,
        "virus_resistance": 2000,
        "season_xp": 31700
      },
      {
        "level": 12,
        "rss": {
          "quartz": 405800
        },
        "time": "04:50:44",
        "power": 15200,
        "max_brightness": 3,
        "virus_resistance": 2250,
        "season_xp": 34800
      },
      {
        "level": 13,
        "rss": {
          "quartz": 486900
        },
        "time": "05:19:49",
        "power": 17800,
        "max_brightness": 3,
        "virus_resistance": 2500,
        "season_xp": 38300
      },
      {
        "level": 14,
        "rss": {
          "quartz": 584300
        },
        "time": "05:51:47",
        "power": 20700,
        "max_brightness": 3,
        "virus_resistance": 2750,
        "season_xp": 42100
      },
      {
        "level": 15,
        "rss": {
          "quartz": 701200
        },
        "time": "06:26:58",
        "power": 24000,
        "max_brightness": 3,
        "virus_resistance": 3000,
        "season_xp": 46400
      },
      {
        "level": 16,
        "rss": {
          "quartz": 771300
        },
        "time": "07:05:40",
        "power": 27500,
        "max_brightness": 3,
        "virus_resistance": 3400,
        "season_xp": 51000
      },
      {
        "level": 17,
        "rss": {
          "quartz": 848400
        },
        "time": "07:48:14",
        "power": 31200,
        "max_brightness": 3,
        "virus_resistance": 3800,
        "season_xp": 56100
      },
      {
        "level": 18,
        "rss": {
          "quartz": 933300
        },
        "time": "08:35:03",
        "power": 35100,
        "max_brightness": 3,
        "virus_resistance": 4200,
        "season_xp": 61700
      },
      {
        "level": 19,
        "rss": {
          "quartz": 1026600
        },
        "time": "09:26:33",
        "power": 39200,
        "max_brightness": 3,
        "virus_resistance": 4600,
        "season_xp": 67900
      },
      {
        "level": 20,
        "rss": {
          "quartz": 1117318
        },
        "time": "10:23:13",
        "power": 43500,
        "max_brightness": 4,
        "virus_resistance": 5000,
        "season_xp": 74700
      },
      {
        "level": 21,
        "rss": {
          "quartz": 1242200
        },
        "time": "11:25:32",
        "power": 48100,
        "max_brightness": 4,
        "virus_resistance": 5500,
        "season_xp": 82100
      },
      {
        "level": 22,
        "rss": {
          "quartz": 1366400
        },
        "time": "12:34:05",
        "power": 53000,
        "max_brightness": 4,
        "virus_resistance": 6000,
        "season_xp": 86200
      },
      {
        "level": 23,
        "rss": {
          "quartz": 1460674
        },
        "time": "13:49:29",
        "power": 58100,
        "max_brightness": 4,
        "virus_resistance": 6500,
        "season_xp": 90500
      },
      {
        "level": 24,
        "rss": {
          "quartz": 1573035
        },
        "time": "15:12:26",
        "power": 63500,
        "max_brightness": 4,
        "virus_resistance": 7000,
        "season_xp": 95100
      },
      {
        "level": 25,
        "rss": {
          "quartz": 1818700
        },
        "time": "16:43:41",
        "power": 69200,
        "max_brightness": 4,
        "virus_resistance": 7500,
        "season_xp": 99800
      },
      {
        "level": 26,
        "rss": {
          "quartz": 2052800
        },
        "time": "18:24:03",
        "power": 75400,
        "max_brightness": 4,
        "virus_resistance": 8000,
        "season_xp": 104800
      },
      {
        "level": 27,
        "rss": {
          "quartz": 2247190
        },
        "time": "20:14:27",
        "power": 82000,
        "max_brightness": 4,
        "virus_resistance": 8500,
        "season_xp": 110000
      },
      {
        "level": 28,
        "rss": {
          "quartz": 2471910
        },
        "time": "22:15:54",
        "power": 89100,
        "max_brightness": 4,
        "virus_resistance": 9000,
        "season_xp": 115600
      },
      {
        "level": 29,
        "rss": {
          "quartz": 2873800
        },
        "time": "1d 00:29:29",
        "power": 96700,
        "max_brightness": 4,
        "virus_resistance": 9500,
        "season_xp": 121300
      },
      {
        "level": 30,
        "rss": {
          "quartz": 3133500
        },
        "time": "1d 02:56:26",
        "power": 104600,
        "max_brightness": 4,
        "virus_resistance": 10000,
        "season_xp": 127400
      },
      {
        "level": 31,
        "rss": {
          "quartz": 3229300
        },
        "time": "1d 04:17:15",
        "power": 112700,
        "max_brightness": 4,
        "virus_resistance": 10500,
        "season_xp": 133800
      },
      {
        "level": 32,
        "rss": {
          "quartz": 3326800
        },
        "time": "1d 05:42:07",
        "power": 120900,
        "max_brightness": 4,
        "virus_resistance": 11000,
        "season_xp": 140500
      },
      {
        "level": 33,
        "rss": {
          "quartz": 3425900
        },
        "time": "1d 07:11:13",
        "power": 129300,
        "max_brightness": 4,
        "virus_resistance": 11500,
        "season_xp": 147500
      },
      {
        "level": 34,
        "rss": {
          "quartz": 3483146
        },
        "time": "1d 08:44:47",
        "power": 137800,
        "max_brightness": 4,
        "virus_resistance": 12000,
        "season_xp": 154800
      },
      {
        "level": 35,
        "rss": {
          "quartz": 3629000
        },
        "time": "1d 10:23:01",
        "power": 146500,
        "max_brightness": 4,
        "virus_resistance": 13000,
        "season_xp": 162600
      }
    ]
  },
  {
    "id": "protectors-field-s4",
    "name": "Protector's Field",
    "description": "Advanced defensive structure that houses and enhances protectors. Increases protector limits and provides combat bonuses.",
    "season": 4,
    "isComingSoon": false,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "protector_limit": 850,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 800,
        "season_xp": 0
      },
      {
        "level": 2,
        "rss": {
          "iron": 42000,
          "food": 42000
        },
        "time": "00:12:30",
        "protector_limit": 950,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 1600,
        "season_xp": 18000
      },
      {
        "level": 3,
        "rss": {
          "iron": 84000,
          "food": 84000
        },
        "time": "00:18:45",
        "protector_limit": 1050,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 2400,
        "season_xp": 20700
      },
      {
        "level": 4,
        "rss": {
          "iron": 168000,
          "food": 168000
        },
        "time": "00:28:08",
        "protector_limit": 1150,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 3200,
        "season_xp": 23800
      },
      {
        "level": 5,
        "rss": {
          "iron": 336000,
          "food": 336000
        },
        "time": "00:42:12",
        "protector_limit": 1250,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 4000,
        "season_xp": 27400
      },
      {
        "level": 6,
        "rss": {
          "iron": 470400,
          "food": 470400
        },
        "time": "01:03:17",
        "protector_limit": 1350,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 4800,
        "season_xp": 31500
      },
      {
        "level": 7,
        "rss": {
          "iron": 611500,
          "food": 611500
        },
        "time": "01:34:56",
        "protector_limit": 1450,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 5600,
        "season_xp": 36200
      },
      {
        "level": 8,
        "rss": {
          "iron": 733800,
          "food": 733800
        },
        "time": "02:22:23",
        "protector_limit": 1500,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 6400,
        "season_xp": 41600
      },
      {
        "level": 9,
        "rss": {
          "iron": 880600,
          "food": 880600
        },
        "time": "03:33:35",
        "protector_limit": 1550,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 7200,
        "season_xp": 47900
      },
      {
        "level": 10,
        "rss": {
          "iron": 1000000,
          "food": 1000000
        },
        "time": "05:20:22",
        "protector_limit": 1600,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 8000,
        "season_xp": 55100
      },
      {
        "level": 11,
        "rss": {
          "quartz": 3804101
        },
        "time": "05:52:24",
        "protector_limit": 1650,
        "protector_hp_boost": 1,
        "protector_attack_boost": 1,
        "protector_defense_boost": 1,
        "power": 16900,
        "season_xp": 63300
      },
      {
        "level": 12,
        "rss": {
          "quartz": 3994400
        },
        "time": "06:27:39",
        "protector_limit": 1700,
        "protector_hp_boost": 2,
        "protector_attack_boost": 2,
        "protector_defense_boost": 2,
        "power": 26100,
        "season_xp": 69700
      },
      {
        "level": 13,
        "rss": {
          "quartz": 4108500
        },
        "time": "07:06:25",
        "protector_limit": 1750,
        "protector_hp_boost": 3,
        "protector_attack_boost": 3,
        "protector_defense_boost": 3,
        "power": 35400,
        "season_xp": 76600
      },
      {
        "level": 14,
        "rss": {
          "quartz": 4218000
        },
        "time": "07:49:03",
        "protector_limit": 1800,
        "protector_hp_boost": 4,
        "protector_attack_boost": 4,
        "protector_defense_boost": 4,
        "power": 44900,
        "season_xp": 84300
      },
      {
        "level": 15,
        "rss": {
          "quartz": 4272800
        },
        "time": "08:35:57",
        "protector_limit": 1850,
        "protector_hp_boost": 5,
        "protector_attack_boost": 5,
        "protector_defense_boost": 5,
        "power": 54500,
        "season_xp": 92700
      },
      {
        "level": 16,
        "rss": {
          "quartz": 4410900
        },
        "time": "09:27:33",
        "protector_limit": 1900,
        "protector_hp_boost": 6,
        "protector_attack_boost": 6,
        "protector_defense_boost": 6,
        "power": 64200,
        "season_xp": 102000
      },
      {
        "level": 17,
        "rss": {
          "quartz": 4533800
        },
        "time": "10:24:18",
        "protector_limit": 1950,
        "protector_hp_boost": 7,
        "protector_attack_boost": 7,
        "protector_defense_boost": 7,
        "power": 74100,
        "season_xp": 112200
      },
      {
        "level": 18,
        "rss": {
          "quartz": 4637200
        },
        "time": "11:26:44",
        "protector_limit": 2000,
        "protector_hp_boost": 8,
        "protector_attack_boost": 8,
        "protector_defense_boost": 8,
        "power": 84100,
        "season_xp": 123400
      },
      {
        "level": 19,
        "rss": {
          "quartz": 4715900
        },
        "time": "12:35:24",
        "protector_limit": 2050,
        "protector_hp_boost": 9,
        "protector_attack_boost": 9,
        "protector_defense_boost": 9,
        "power": 94200,
        "season_xp": 149300
      },
      {
        "level": 20,
        "rss": {
          "quartz": 4869900
        },
        "time": "13:50:57",
        "protector_limit": 2100,
        "protector_hp_boost": 10,
        "protector_attack_boost": 10,
        "protector_defense_boost": 10,
        "power": 104500,
        "season_xp": 164200
      },
      {
        "level": 21,
        "rss": {
          "quartz": 5000000
        },
        "time": "15:14:02",
        "protector_limit": 2150,
        "protector_hp_boost": 11,
        "protector_attack_boost": 11,
        "protector_defense_boost": 11,
        "power": 115000,
        "season_xp": 172500
      },
      {
        "level": 22,
        "rss": {
          "quartz": 5252100
        },
        "time": "16:45:26",
        "protector_limit": 2200,
        "protector_hp_boost": 12,
        "protector_attack_boost": 12,
        "protector_defense_boost": 12,
        "power": 125800,
        "season_xp": 181100
      },
      {
        "level": 23,
        "rss": {
          "quartz": 5495500
        },
        "time": "18:25:59",
        "protector_limit": 2250,
        "protector_hp_boost": 13,
        "protector_attack_boost": 13,
        "protector_defense_boost": 13,
        "power": 136900,
        "season_xp": 190100
      },
      {
        "level": 24,
        "rss": {
          "quartz": 5580000
        },
        "time": "20:16:35",
        "protector_limit": 2300,
        "protector_hp_boost": 14,
        "protector_attack_boost": 14,
        "protector_defense_boost": 14,
        "power": 148100,
        "season_xp": 199600
      },
      {
        "level": 25,
        "rss": {
          "quartz": 5626500
        },
        "time": "22:18:14",
        "protector_limit": 2350,
        "protector_hp_boost": 15,
        "protector_attack_boost": 15,
        "protector_defense_boost": 15,
        "power": 159400,
        "season_xp": 209600
      },
      {
        "level": 26,
        "rss": {
          "quartz": 5728800
        },
        "time": "1d 00:32:04",
        "protector_limit": 2400,
        "protector_hp_boost": 16,
        "protector_attack_boost": 16,
        "protector_defense_boost": 16,
        "power": 170800,
        "season_xp": 220100
      },
      {
        "level": 27,
        "rss": {
          "quartz": 5827300
        },
        "time": "1d 02:59:16",
        "protector_limit": 2450,
        "protector_hp_boost": 17,
        "protector_attack_boost": 17,
        "protector_defense_boost": 17,
        "power": 182300,
        "season_xp": 231100
      },
      {
        "level": 28,
        "rss": {
          "quartz": 5921300
        },
        "time": "1d 05:41:11",
        "protector_limit": 2500,
        "protector_hp_boost": 18,
        "protector_attack_boost": 18,
        "protector_defense_boost": 18,
        "power": 193900,
        "season_xp": 242700
      },
      {
        "level": 29,
        "rss": {
          "quartz": 6010100
        },
        "time": "1d 08:39:19",
        "protector_limit": 2550,
        "protector_hp_boost": 19,
        "protector_attack_boost": 19,
        "protector_defense_boost": 19,
        "power": 205600,
        "season_xp": 254800
      },
      {
        "level": 30,
        "rss": {
          "quartz": 6201800
        },
        "time": "1d 11:51:14",
        "protector_limit": 2600,
        "protector_hp_boost": 20,
        "protector_attack_boost": 20,
        "protector_defense_boost": 20,
        "power": 217500,
        "season_xp": 267500
      },
      {
        "level": 31,
        "rss": {
          "quartz": 6263794
        },
        "time": "1d 13:43:00",
        "protector_limit": 2650,
        "protector_hp_boost": 21,
        "protector_attack_boost": 21,
        "protector_defense_boost": 21,
        "power": 229500,
        "season_xp": 280900
      },
      {
        "level": 32,
        "rss": {
          "quartz": 6355324
        },
        "time": "1d 15:36:09",
        "protector_limit": 2700,
        "protector_hp_boost": 22,
        "protector_attack_boost": 22,
        "protector_defense_boost": 22,
        "power": 241600,
        "season_xp": 295000
      },
      {
        "level": 33,
        "rss": {
          "quartz": 6549600
        },
        "time": "1d 17:34:57",
        "protector_limit": 2750,
        "protector_hp_boost": 23,
        "protector_attack_boost": 23,
        "protector_defense_boost": 23,
        "power": 253900,
        "season_xp": 309700
      },
      {
        "level": 34,
        "rss": {
          "quartz": 6744800
        },
        "time": "1d 19:39:42",
        "protector_limit": 2800,
        "protector_hp_boost": 24,
        "protector_attack_boost": 24,
        "protector_defense_boost": 24,
        "power": 266500,
        "season_xp": 325200
      },
      {
        "level": 35,
        "rss": {
          "quartz": 6943200
        },
        "time": "1d 21:50:41",
        "protector_limit": 2850,
        "protector_hp_boost": 25,
        "protector_attack_boost": 25,
        "protector_defense_boost": 25,
        "power": 279300,
        "season_xp": 341400
      }
    ]
  },
  {
    "id": "lighthouse",
    "name": "Lighthouse",
    "description": "Strategic beacon that provides power capacity and assistance to your base operations. Essential for lighting the darkness on the isles.",
    "season": 4,
    "isComingSoon": false,
    "requiresData": true,
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "power": 400,
        "power_capacity": 110000,
        "power_assistance": 5
      },
      {
        "level": 2,
        "rss": {
          "iron": 22400,
          "food": 22400
        },
        "time": "00:09:23",
        "power": 800,
        "power_capacity": 120000,
        "power_assistance": 10,
        "season_xp": 9000
      },
      {
        "level": 3,
        "rss": {
          "iron": 44800,
          "food": 44800
        },
        "time": "00:14:04",
        "power": 1200,
        "power_capacity": 130000,
        "power_assistance": 10,
        "season_xp": 10400
      },
      {
        "level": 4,
        "rss": {
          "iron": 89600,
          "food": 89600
        },
        "time": "00:21:06",
        "power": 1600,
        "power_capacity": 140000,
        "power_assistance": 10,
        "season_xp": 11900
      },
      {
        "level": 5,
        "rss": {
          "iron": 179200,
          "food": 179200
        },
        "time": "00:31:39",
        "power": 2000,
        "power_capacity": 150000,
        "power_assistance": 10,
        "season_xp": 13700
      },
      {
        "level": 6,
        "rss": {
          "iron": 268800,
          "food": 268800
        },
        "time": "00:47:28",
        "power": 2400,
        "power_capacity": 160000,
        "power_assistance": 30,
        "season_xp": 15700
      },
      {
        "level": 7,
        "rss": {
          "iron": 403200,
          "food": 403200
        },
        "time": "01:11:12",
        "power": 2800,
        "power_capacity": 170000,
        "power_assistance": 30,
        "season_xp": 18100
      },
      {
        "level": 8,
        "rss": {
          "iron": 604800,
          "food": 604800
        },
        "time": "01:46:48",
        "power": 3200,
        "power_capacity": 180000,
        "power_assistance": 30,
        "season_xp": 20800
      },
      {
        "level": 9,
        "rss": {
          "iron": 907200,
          "food": 907200
        },
        "time": "02:40:11",
        "power": 3600,
        "power_capacity": 190000,
        "power_assistance": 30,
        "season_xp": 23900
      },
      {
        "level": 10,
        "rss": {
          "iron": 1313131,
          "food": 1313131
        },
        "time": "04:00:17",
        "power": 4000,
        "power_capacity": 200000,
        "power_assistance": 50,
        "season_xp": 27500
      },
      {
        "level": 11,
        "rss": {
          "stone": 1800000
        },
        "time": "04:24:18",
        "power": 9800,
        "power_capacity": 205000,
        "power_assistance": 50,
        "season_xp": 31700
      },
      {
        "level": 12,
        "rss": {
          "stone": 1900000
        },
        "time": "04:50:44",
        "power": 15800,
        "power_capacity": 210000,
        "power_assistance": 50,
        "season_xp": 34800
      },
      {
        "level": 13,
        "rss": {
          "stone": 2000000
        },
        "time": "05:19:49",
        "power": 22000,
        "power_capacity": 215000,
        "power_assistance": 50,
        "season_xp": 38300
      },
      {
        "level": 14,
        "rss": {
          "stone": 2100000
        },
        "time": "05:51:47",
        "power": 28400,
        "power_capacity": 220000,
        "power_assistance": 50,
        "season_xp": 42100
      },
      {
        "level": 15,
        "rss": {
          "stone": 2200000
        },
        "time": "06:26:58",
        "power": 35000,
        "power_capacity": 225000,
        "power_assistance": 50,
        "season_xp": 46400
      },
      {
        "level": 16,
        "rss": {
          "stone": 2400000
        },
        "time": "07:05:40",
        "power": 41800,
        "power_capacity": 230000,
        "power_assistance": 50,
        "season_xp": 51000
      },
      {
        "level": 17,
        "rss": {
          "stone": 2520000
        },
        "time": "07:48:14",
        "power": 48800,
        "power_capacity": 235000,
        "power_assistance": 50,
        "season_xp": 56100
      },
      {
        "level": 18,
        "rss": {
          "stone": 2580000
        },
        "time": "08:35:03",
        "power": 56000,
        "power_capacity": 240000,
        "power_assistance": 50,
        "season_xp": 61700
      },
      {
        "level": 19,
        "rss": {
          "stone": 2690000
        },
        "time": "09:26:33",
        "power": 63300,
        "power_capacity": 245000,
        "power_assistance": 50,
        "season_xp": 67900
      },
      {
        "level": 20,
        "rss": {
          "stone": 2823700
        },
        "time": "10:23:13",
        "power": 70800,
        "power_capacity": 250000,
        "power_assistance": 50,
        "season_xp": 74700
      },
      {
        "level": 21,
        "rss": {
          "stone": 2872200
        },
        "time": "11:25:32",
        "power": 78300,
        "power_capacity": 255000,
        "power_assistance": 50,
        "season_xp": 82100
      },
      {
        "level": 22,
        "rss": {
          "stone": 2918500
        },
        "time": "12:34:05",
        "power": 85900,
        "power_capacity": 260000,
        "power_assistance": 50,
        "season_xp": 86200
      },
      {
        "level": 23,
        "rss": {
          "stone": 3064400
        },
        "time": "13:49:29",
        "power": 93700,
        "power_capacity": 265000,
        "power_assistance": 50,
        "season_xp": 90500
      },
      {
        "level": 24,
        "rss": {
          "stone": 3217700
        },
        "time": "15:12:26",
        "power": 101800,
        "power_capacity": 270000,
        "power_assistance": 50,
        "season_xp": 95100
      },
      {
        "level": 25,
        "rss": {
          "stone": 3378500
        },
        "time": "16:43:41",
        "power": 110100,
        "power_capacity": 275000,
        "power_assistance": 50,
        "season_xp": 99800
      },
      {
        "level": 26,
        "rss": {
          "stone": 3488300
        },
        "time": "18:24:03",
        "power": 118600,
        "power_capacity": 277500,
        "power_assistance": 50,
        "season_xp": 104800
      },
      {
        "level": 27,
        "rss": {
          "stone": 3600700
        },
        "time": "20:14:27",
        "power": 127200,
        "power_capacity": 280000,
        "power_assistance": 50,
        "season_xp": 115600
      },
      {
        "level": 28,
        "rss": {
          "stone": 3715500
        },
        "time": "22:15:54",
        "power": 136000,
        "power_capacity": 282500,
        "power_assistance": 50,
        "season_xp": 121300
      },
      {
        "level": 29,
        "rss": {
          "stone": 3811765
        },
        "time": "1d 00:29:29",
        "power": 145000,
        "power_capacity": 285000,
        "power_assistance": 50,
        "season_xp": 127400
      },
      {
        "level": 30,
        "rss": {
          "stone": 3952600
        },
        "time": "1d 02:56:26",
        "power": 154100,
        "power_capacity": 287500,
        "power_assistance": 50,
        "season_xp": 133800
      },
      {
        "level": 31,
        "rss": {
          "stone": 4074800
        },
        "time": "1d 04:17:15",
        "power": 163400,
        "power_capacity": 290000,
        "power_assistance": 50,
        "season_xp": 140500
      },
      {
        "level": 32,
        "rss": {
          "stone": 4199300
        },
        "time": "1d 05:42:07",
        "power": 172900,
        "power_capacity": 292500,
        "power_assistance": 50,
        "season_xp": 147500
      },
      {
        "level": 33,
        "rss": {
          "stone": 4326100
        },
        "time": "1d 07:11:13",
        "power": 182500,
        "power_capacity": 295000,
        "power_assistance": 50,
        "season_xp": 154800
      },
      {
        "level": 34,
        "rss": {
          "stone": 0
        },
        "time": "0",
        "power": 192300,
        "power_capacity": 297500,
        "power_assistance": 50,
        "season_xp": 0
      },
      {
        "level": 35,
        "rss": {
          "stone": 4586100
        },
        "time": "1d 10:23:01",
        "power": 202300,
        "power_capacity": 300000,
        "power_assistance": 50,
        "season_xp": 170700
      }
    ]
  }
];

export const SEASON_5_BUILDINGS: BuildingCostEntry[] = [
  {
    "id": "coffee-factory",
    "name": "Coffee Factory",
    "description": "Produces coffee for upgrading season 5 buildings. Higher levels increase coffee production rate.",
    "season": 5,
    "specialThanks": "Thanks to #213 Atreus for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {
          "coffee bean": 700
        },
        "time": "00:04:10",
        "power": 100,
        "output_per_hour": 720,
        "max_production_time": "1d 00:00:00",
        "season_xp": 3000
      },
      {
        "level": 2,
        "rss": {
          "coffee bean": 1400
        },
        "time": "00:06:15",
        "power": 200,
        "output_per_hour": 1440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 3500
      },
      {
        "level": 3,
        "rss": {
          "coffee bean": 2800
        },
        "time": "00:09:23",
        "power": 400,
        "output_per_hour": 2160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 4000
      },
      {
        "level": 4,
        "rss": {
          "coffee bean": 5600
        },
        "time": "00:14:04",
        "power": 600,
        "output_per_hour": 2880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 4600
      },
      {
        "level": 5,
        "rss": {
          "coffee bean": 11200
        },
        "time": "00:21:06",
        "power": 900,
        "output_per_hour": 3600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 5200
      },
      {
        "level": 6,
        "rss": {
          "coffee bean": 16800
        },
        "time": "00:31:39",
        "power": 1300,
        "output_per_hour": 4320,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6000
      },
      {
        "level": 7,
        "rss": {
          "coffee bean": 25200
        },
        "time": "00:47:28",
        "power": 1800,
        "output_per_hour": 5040,
        "max_production_time": "1d 00:00:00",
        "season_xp": 6900
      },
      {
        "level": 8,
        "rss": {
          "coffee bean": 37800
        },
        "time": "01:11:12",
        "power": 2400,
        "output_per_hour": 5760,
        "max_production_time": "1d 00:00:00",
        "season_xp": 8000
      },
      {
        "level": 9,
        "rss": {
          "coffee bean": 56700
        },
        "time": "01:46:48",
        "power": 3200,
        "output_per_hour": 6480,
        "max_production_time": "1d 00:00:00",
        "season_xp": 9200
      },
      {
        "level": 10,
        "rss": {
          "coffee bean": 85100
        },
        "time": "02:40:11",
        "power": 4200,
        "output_per_hour": 7200,
        "max_production_time": "1d 00:00:00",
        "season_xp": 10600
      },
      {
        "level": 11,
        "rss": {
          "coffee bean": 119100
        },
        "time": "02:56:12",
        "power": 5200,
        "output_per_hour": 7920,
        "max_production_time": "1d 00:00:00",
        "season_xp": 11600
      },
      {
        "level": 12,
        "rss": {
          "coffee bean": 142900
        },
        "time": "03:13:50",
        "power": 6300,
        "output_per_hour": 8640,
        "max_production_time": "1d 00:00:00",
        "season_xp": 12800
      },
      {
        "level": 13,
        "rss": {
          "coffee bean": 157200
        },
        "time": "03:33:13",
        "power": 7400,
        "output_per_hour": 9360,
        "max_production_time": "1d 00:00:00",
        "season_xp": 14000
      },
      {
        "level": 14,
        "rss": {
          "coffee bean": 172900
        },
        "time": "03:54:32",
        "power": 8600,
        "output_per_hour": 10080,
        "max_production_time": "1d 00:00:00",
        "season_xp": 15500
      },
      {
        "level": 15,
        "rss": {
          "coffee bean": 190200
        },
        "time": "04:17:59",
        "power": 9900,
        "output_per_hour": 10800,
        "max_production_time": "1d 00:00:00",
        "season_xp": 17000
      },
      {
        "level": 16,
        "rss": {
          "coffee bean": 209200
        },
        "time": "04:43:47",
        "power": 11200,
        "output_per_hour": 11520,
        "max_production_time": "1d 00:00:00",
        "season_xp": 18700
      },
      {
        "level": 17,
        "rss": {
          "coffee bean": 230100
        },
        "time": "05:12:09",
        "power": 12600,
        "output_per_hour": 12240,
        "max_production_time": "1d 00:00:00",
        "season_xp": 20600
      },
      {
        "level": 18,
        "rss": {
          "coffee bean": 253100
        },
        "time": "05:43:22",
        "power": 14100,
        "output_per_hour": 12960,
        "max_production_time": "1d 00:00:00",
        "season_xp": 22600
      },
      {
        "level": 19,
        "rss": {
          "coffee bean": 278400
        },
        "time": "06:17:42",
        "power": 15700,
        "output_per_hour": 13680,
        "max_production_time": "1d 00:00:00",
        "season_xp": 24900
      },
      {
        "level": 20,
        "rss": {
          "coffee bean": 306300
        },
        "time": "06:55:29",
        "power": 17400,
        "output_per_hour": 14400,
        "max_production_time": "1d 00:00:00",
        "season_xp": 27400
      },
      {
        "level": 21,
        "rss": {
          "coffee bean": 336900
        },
        "time": "07:37:01",
        "power": 19100,
        "output_per_hour": 15120,
        "max_production_time": "1d 00:00:00",
        "season_xp": 28700
      },
      {
        "level": 22,
        "rss": {
          "coffee bean": 370600
        },
        "time": "08:22:43",
        "power": 20900,
        "output_per_hour": 15840,
        "max_production_time": "1d 00:00:00",
        "season_xp": 30200
      },
      {
        "level": 23,
        "rss": {
          "coffee bean": 407700
        },
        "time": "09:13:00",
        "power": 22700,
        "output_per_hour": 16560,
        "max_production_time": "1d 00:00:00",
        "season_xp": 31700
      },
      {
        "level": 24,
        "rss": {
          "coffee bean": 448400
        },
        "time": "10:08:18",
        "power": 24600,
        "output_per_hour": 17280,
        "max_production_time": "1d 00:00:00",
        "season_xp": 33300
      },
      {
        "level": 25,
        "rss": {
          "coffee bean": 493300
        },
        "time": "11:09:07",
        "power": 26500,
        "output_per_hour": 18000,
        "max_production_time": "1d 00:00:00",
        "season_xp": 34900
      },
      {
        "level": 26,
        "rss": {
          "coffee bean": 542600
        },
        "time": "12:16:02",
        "power": 28500,
        "output_per_hour": 18720,
        "max_production_time": "1d 00:00:00",
        "season_xp": 36700
      },
      {
        "level": 27,
        "rss": {
          "coffee bean": 596900
        },
        "time": "13:29:38",
        "power": 30500,
        "output_per_hour": 19440,
        "max_production_time": "1d 00:00:00",
        "season_xp": 38500
      },
      {
        "level": 28,
        "rss": {
          "coffee bean": 656500
        },
        "time": "14:50:36",
        "power": 32600,
        "output_per_hour": 20160,
        "max_production_time": "1d 00:00:00",
        "season_xp": 40400
      },
      {
        "level": 29,
        "rss": {
          "coffee bean": 722200
        },
        "time": "16:19:40",
        "power": 44100,
        "output_per_hour": 20880,
        "max_production_time": "1d 00:00:00",
        "season_xp": 42500
      },
      {
        "level": 30,
        "rss": {
          "coffee bean": 794400
        },
        "time": "17:57:37",
        "power": 47600,
        "output_per_hour": 21600,
        "max_production_time": "1d 00:00:00",
        "season_xp": 44600
      }
    ]
  },
  {
    "id": "caffeine-institute",
    "name": "Caffeine Institute",
    "description": "Institute for coffee research and development. Generates Special Coffee and increases virus resistance capabilities. Important: Virus Resistance and Coffee requirements differ for new (69+) and older (3-68) servers!",
    "season": 5,
    "specialThanks": "Thanks to #213 Atreus for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {
          "coffee": 700,
          "coffee old": 700
        },
        "time": "00:02:05",
        "power": 400,
        "virus_resistance": 100,
        "virus_resistance_old": 100,
        "season_xp": 3000
      },
      {
        "level": 2,
        "rss": {
          "coffee": 11200,
          "coffee old": 11200
        },
        "time": "00:04:23",
        "power": 800,
        "virus_resistance": 200,
        "virus_resistance_old": 200,
        "season_xp": 4800
      },
      {
        "level": 3,
        "rss": {
          "coffee": 22400,
          "coffee old": 22400
        },
        "time": "00:06:34",
        "power": 1300,
        "virus_resistance": 300,
        "virus_resistance_old": 300,
        "season_xp": 5600
      },
      {
        "level": 4,
        "rss": {
          "coffee": 44800,
          "coffee old": 44800
        },
        "time": "00:09:51",
        "power": 2000,
        "virus_resistance": 400,
        "virus_resistance_old": 400,
        "season_xp": 6400
      },
      {
        "level": 5,
        "rss": {
          "coffee": 89600,
          "coffee old": 89600
        },
        "time": "00:14:46",
        "power": 3000,
        "virus_resistance": 500,
        "virus_resistance_old": 500,
        "season_xp": 7300
      },
      {
        "level": 6,
        "rss": {
          "coffee": 125400,
          "coffee old": 125400
        },
        "time": "00:22:09",
        "power": 4200,
        "virus_resistance": 750,
        "virus_resistance_old": 750,
        "season_xp": 8400
      },
      {
        "level": 7,
        "rss": {
          "coffee": 150500,
          "coffee old": 150500
        },
        "time": "00:33:14",
        "power": 5600,
        "virus_resistance": 1000,
        "virus_resistance_old": 1000,
        "season_xp": 9700
      },
      {
        "level": 8,
        "rss": {
          "coffee": 180600,
          "coffee old": 180600
        },
        "time": "00:49:51",
        "power": 7100,
        "virus_resistance": 1250,
        "virus_resistance_old": 1250,
        "season_xp": 11100
      },
      {
        "level": 9,
        "rss": {
          "coffee": 216800,
          "coffee old": 216800
        },
        "time": "01:14:46",
        "power": 8800,
        "virus_resistance": 1500,
        "virus_resistance_old": 1500,
        "season_xp": 12800
      },
      {
        "level": 10,
        "rss": {
          "coffee": 260100,
          "coffee old": 260100
        },
        "time": "01:52:08",
        "power": 10700,
        "virus_resistance": 1750,
        "virus_resistance_old": 1750,
        "season_xp": 14800
      },
      {
        "level": 11,
        "rss": {
          "coffee": 312100,
          "coffee old": 312100
        },
        "time": "02:03:21",
        "power": 12800,
        "virus_resistance": 2000,
        "virus_resistance_old": 2000,
        "season_xp": 16300
      },
      {
        "level": 12,
        "rss": {
          "coffee": 403900,
          "coffee old": 403900
        },
        "time": "02:15:41",
        "power": 15200,
        "virus_resistance": 2250,
        "virus_resistance_old": 2250,
        "season_xp": 17900
      },
      {
        "level": 13,
        "rss": {
          "coffee": 444300,
          "coffee old": 444300
        },
        "time": "02:29:15",
        "power": 16800,
        "virus_resistance": 2500,
        "virus_resistance_old": 2500,
        "season_xp": 19700
      },
      {
        "level": 14,
        "rss": {
          "coffee": 488800,
          "coffee old": 488800
        },
        "time": "02:44:10",
        "power": 19200,
        "virus_resistance": 2750,
        "virus_resistance_old": 2750,
        "season_xp": 21600
      },
      {
        "level": 15,
        "rss": {
          "coffee": 537600,
          "coffee old": 537600
        },
        "time": "03:00:40",
        "power": 21700,
        "virus_resistance": 3000,
        "virus_resistance_old": 3000,
        "season_xp": 23800
      },
      {
        "level": 16,
        "rss": {
          "coffee": 591400,
          "coffee old": 591400
        },
        "time": "03:18:50",
        "power": 24400,
        "virus_resistance": 3250,
        "virus_resistance_old": 3250,
        "season_xp": 26200
      },
      {
        "level": 17,
        "rss": {
          "coffee": 650500,
          "coffee old": 650500
        },
        "time": "03:38:48",
        "power": 27200,
        "virus_resistance": 3500,
        "virus_resistance_old": 3500,
        "season_xp": 28800
      },
      {
        "level": 18,
        "rss": {
          "coffee": 715600,
          "coffee old": 715600
        },
        "time": "04:00:22",
        "power": 30000,
        "virus_resistance": 3750,
        "virus_resistance_old": 3750,
        "season_xp": 31700
      },
      {
        "level": 19,
        "rss": {
          "coffee": 787200,
          "coffee old": 787200
        },
        "time": "04:24:24",
        "power": 32900,
        "virus_resistance": 4000,
        "virus_resistance_old": 4000,
        "season_xp": 34800
      },
      {
        "level": 20,
        "rss": {
          "coffee": 865900,
          "coffee old": 865900
        },
        "time": "04:50:50",
        "power": 35900,
        "virus_resistance": 4250,
        "virus_resistance_old": 4250,
        "season_xp": 38300
      },
      {
        "level": 21,
        "rss": {
          "coffee": 874500,
          "coffee old": 874500
        },
        "time": "05:19:55",
        "power": 38900,
        "virus_resistance": 4500,
        "virus_resistance_old": 4500,
        "season_xp": 40200
      },
      {
        "level": 22,
        "rss": {
          "coffee": 883300,
          "coffee old": 883300
        },
        "time": "05:51:55",
        "power": 41900,
        "virus_resistance": 4750,
        "virus_resistance_old": 4750,
        "season_xp": 42300
      },
      {
        "level": 23,
        "rss": {
          "coffee": 892100,
          "coffee old": 892100
        },
        "time": "06:27:06",
        "power": 45000,
        "virus_resistance": 5000,
        "virus_resistance_old": 5000,
        "season_xp": 44400
      },
      {
        "level": 24,
        "rss": {
          "coffee": 901000,
          "coffee old": 901000
        },
        "time": "06:05:49",
        "power": 48100,
        "virus_resistance": 5250,
        "virus_resistance_old": 5250,
        "season_xp": 46600
      },
      {
        "level": 25,
        "rss": {
          "coffee": 910000,
          "coffee old": 910000
        },
        "time": "07:48:23",
        "power": 51200,
        "virus_resistance": 5500,
        "virus_resistance_old": 5500,
        "season_xp": 48900
      },
      {
        "level": 26,
        "rss": {
          "coffee": 919100,
          "coffee old": 919100
        },
        "time": "08:18:21",
        "power": 54300,
        "virus_resistance": 5750,
        "virus_resistance_old": 5750,
        "season_xp": 51400
      },
      {
        "level": 27,
        "rss": {
          "coffee": 928300,
          "coffee old": 928300
        },
        "time": "09:02:56",
        "power": 57400,
        "virus_resistance": 6000,
        "virus_resistance_old": 6000,
        "season_xp": 53900
      },
      {
        "level": 28,
        "rss": {
          "coffee": 937600,
          "coffee old": 937600
        },
        "time": "09:50:46",
        "power": 60600,
        "virus_resistance": 6250,
        "virus_resistance_old": 6250,
        "season_xp": 56600
      },
      {
        "level": 29,
        "rss": {
          "coffee": 947000,
          "coffee old": 947000
        },
        "time": "10:42:02",
        "power": 63800,
        "virus_resistance": 6500,
        "virus_resistance_old": 6500,
        "season_xp": 59500
      },
      {
        "level": 30,
        "rss": {
          "coffee": 956500,
          "coffee old": 956500
        },
        "time": "11:36:55",
        "power": 67000,
        "virus_resistance": 6750,
        "virus_resistance_old": 6750,
        "season_xp": 62400
      },
      {
        "level": 31,
        "rss": {
          "coffee": 966000,
          "coffee old": 966000
        },
        "time": "13:12:03",
        "power": 70200,
        "virus_resistance": 7000,
        "virus_resistance_old": 7000,
        "season_xp": 65500
      },
      {
        "level": 32,
        "rss": {
          "coffee": 975700,
          "coffee old": 975700
        },
        "time": "13:51:39",
        "power": 73400,
        "virus_resistance": 7250,
        "virus_resistance_old": 7250,
        "season_xp": 68800
      },
      {
        "level": 33,
        "rss": {
          "coffee": 985500,
          "coffee old": 985500
        },
        "time": "14:33:14",
        "power": 76700,
        "virus_resistance": 7500,
        "virus_resistance_old": 7500,
        "season_xp": 72300
      },
      {
        "level": 34,
        "rss": {
          "coffee": 995300,
          "coffee old": 995300
        },
        "time": "15:16:54",
        "power": 80000,
        "virus_resistance": 7750,
        "virus_resistance_old": 7750,
        "season_xp": 75900
      },
      {
        "level": 35,
        "rss": {
          "coffee": 1005300,
          "coffee old": 1005300
        },
        "time": "16:02:51",
        "power": 83300,
        "virus_resistance": 8000,
        "virus_resistance_old": 8000,
        "season_xp": 79700
      },
      {
        "level": 36,
        "rss": {
          "coffee": 1206300,
          "coffee old": 1015300
        },
        "time": "16:31:38",
        "power": 86600,
        "virus_resistance": 8250,
        "virus_resistance_old": 8250,
        "season_xp": 82100
      },
      {
        "level": 37,
        "rss": {
          "coffee": 1326900,
          "coffee old": 1025500
        },
        "time": "17:01:23",
        "power": 89900,
        "virus_resistance": 8400,
        "virus_resistance_old": 8500,
        "season_xp": 84500
      },
      {
        "level": 38,
        "rss": {
          "coffee": 1333600,
          "coffee old": 1035700
        },
        "time": "17:32:01",
        "power": 93200,
        "virus_resistance": 8550,
        "virus_resistance_old": 8750,
        "season_xp": 87100
      },
      {
        "level": 39,
        "rss": {
          "coffee": 1340200,
          "coffee old": 1046100
        },
        "time": "18:03:35",
        "power": 96600,
        "virus_resistance": 8700,
        "virus_resistance_old": 9000,
        "season_xp": 89700
      },
      {
        "level": 40,
        "rss": {
          "coffee": 1346900,
          "coffee old": 1056500
        },
        "time": "18:36:05",
        "power": 100000,
        "virus_resistance": 8850,
        "virus_resistance_old": 9250,
        "season_xp": 92400
      },
      {
        "level": 41,
        "rss": {
          "coffee": 1353700,
          "coffee old": 1067100
        },
        "time": "19:09:34",
        "power": 103400,
        "virus_resistance": 9000,
        "virus_resistance_old": 9500,
        "season_xp": 95100
      },
      {
        "level": 42,
        "rss": {
          "coffee": 1360400,
          "coffee old": 1077800
        },
        "time": "19:44:03",
        "power": 106800,
        "virus_resistance": 9200,
        "virus_resistance_old": 9750,
        "season_xp": 98000
      },
      {
        "level": 43,
        "rss": {
          "coffee": 1367300,
          "coffee old": 1088600
        },
        "time": "20:19:35",
        "power": 110200,
        "virus_resistance": 9400,
        "virus_resistance_old": 10000,
        "season_xp": 100900
      },
      {
        "level": 44,
        "rss": {
          "coffee": 1374100,
          "coffee old": 1099400
        },
        "time": "20:56:10",
        "power": 113700,
        "virus_resistance": 9600,
        "virus_resistance_old": 10250,
        "season_xp": 104000
      },
      {
        "level": 45,
        "rss": {
          "coffee": 1381000,
          "coffee old": 1110400
        },
        "time": "21:33:51",
        "power": 117200,
        "virus_resistance": 9900,
        "virus_resistance_old": 10500,
        "season_xp": 107100
      },
      {
        "level": 46,
        "rss": {
          "coffee": 1387900,
          "coffee old": 1121500
        },
        "time": "22:12:40",
        "power": 120700,
        "virus_resistance": 10200,
        "virus_resistance_old": 11000,
        "season_xp": 110300
      },
      {
        "level": 47,
        "rss": {
          "coffee": 1394800,
          "coffee old": 1132800
        },
        "time": "22:52:39",
        "power": 124200,
        "virus_resistance": 10500,
        "virus_resistance_old": 11500,
        "season_xp": 113600
      },
      {
        "level": 48,
        "rss": {
          "coffee": 1401800,
          "coffee old": 1144100
        },
        "time": "23:33:49",
        "power": 127800,
        "virus_resistance": 10700,
        "virus_resistance_old": 12000,
        "season_xp": 117000
      },
      {
        "level": 49,
        "rss": {
          "coffee": 1408800,
          "coffee old": 1155500
        },
        "time": "1d 00:16:14",
        "power": 131400,
        "virus_resistance": 10900,
        "virus_resistance_old": 12500,
        "season_xp": 120500
      },
      {
        "level": 50,
        "rss": {
          "coffee": 1415800,
          "coffee old": 1167100
        },
        "time": "1d 00:59:55",
        "power": 135000,
        "virus_resistance": 11200,
        "virus_resistance_old": 13000,
        "season_xp": 124100
      },
      {
        "level": 51,
        "rss": {
          "coffee": 1422900,
          "coffee old": 1178700
        },
        "time": "1d 01:14:55",
        "power": 138600,
        "virus_resistance": 11400,
        "virus_resistance_old": 14000,
        "season_xp": 125400
      },
      {
        "level": 52,
        "rss": {
          "coffee": 1430000,
          "coffee old": 1190500
        },
        "time": "1d 01:30:04",
        "power": 142200,
        "virus_resistance": 11600,
        "virus_resistance_old": 15000,
        "season_xp": 126600
      },
      {
        "level": 53,
        "rss": {
          "coffee": 1437200,
          "coffee old": 1202400
        },
        "time": "1d 01:45:22",
        "power": 145900,
        "virus_resistance": 11800,
        "virus_resistance_old": 16000,
        "season_xp": 127900
      },
      {
        "level": 54,
        "rss": {
          "coffee": 1444400,
          "coffee old": 1214400
        },
        "time": "1d 02:00:50",
        "power": 149600,
        "virus_resistance": 12000,
        "virus_resistance_old": 17000,
        "season_xp": 129200
      },
      {
        "level": 55,
        "rss": {
          "coffee": 1451600,
          "coffee old": 1226600
        },
        "time": "1d 02:16:26",
        "power": 153300,
        "virus_resistance": 12200,
        "virus_resistance_old": 18000,
        "season_xp": 130500
      },
      {
        "level": 56,
        "rss": {
          "coffee": 1458800,
          "coffee old": 1238900
        },
        "time": "1d 02:32:12",
        "power": 157000,
        "virus_resistance": 12400,
        "virus_resistance_old": 20000,
        "season_xp": 131800
      },
      {
        "level": 57,
        "rss": {
          "coffee": 1466100,
          "coffee old": 1251300
        },
        "time": "1d 02:48:07",
        "power": 160700,
        "virus_resistance": 13300,
        "virus_resistance_old": 22000,
        "season_xp": 133100
      },
      {
        "level": 58,
        "rss": {
          "coffee": 1473500,
          "coffee old": 1263800
        },
        "time": "1d 03:04:12",
        "power": 164500,
        "virus_resistance": 18000,
        "virus_resistance_old": 24000,
        "season_xp": 134400
      },
      {
        "level": 59,
        "rss": {
          "coffee": 1480800,
          "coffee old": 1276400
        },
        "time": "1d 03:20:27",
        "power": 168300,
        "virus_resistance": 23000,
        "virus_resistance_old": 26000,
        "season_xp": 135800
      },
      {
        "level": 60,
        "rss": {
          "coffee": 1488200,
          "coffee old": 1289200
        },
        "time": "1d 03:36:51",
        "power": 172100,
        "virus_resistance": 28000,
        "virus_resistance_old": 28000,
        "season_xp": 137100
      }
    ]
  },
  {
    "id": "protectors-field-s5",
    "name": "Protector's Field",
    "description": "Advanced defensive structure that houses and enhances protectors. Increases protector limits and provides combat bonuses.",
    "season": 5,
    "requiresData": true,
    "specialThanks": "Thanks to #163 kp7 for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "protector_limit": 850,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 800,
        "season_xp": 0
      },
      {
        "level": 2,
        "rss": {
          "iron": 42000,
          "food": 42000
        },
        "time": "00:09:23",
        "protector_limit": 950,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 1600,
        "season_xp": 10400
      },
      {
        "level": 3,
        "rss": {
          "iron": 84000,
          "food": 84000
        },
        "time": "00:14:04",
        "protector_limit": 1050,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 2400,
        "season_xp": 11900
      },
      {
        "level": 4,
        "rss": {
          "iron": 168000,
          "food": 168000
        },
        "time": "00:21:06",
        "protector_limit": 1150,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 3200,
        "season_xp": 13700
      },
      {
        "level": 5,
        "rss": {
          "iron": 336000,
          "food": 336000
        },
        "time": "00:31:09",
        "protector_limit": 1250,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 4000,
        "season_xp": 15700
      },
      {
        "level": 6,
        "rss": {
          "iron": 470400,
          "food": 470400
        },
        "time": "00:47:28",
        "protector_limit": 1350,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 4800,
        "season_xp": 18100
      },
      {
        "level": 7,
        "rss": {
          "iron": 611500,
          "food": 611500
        },
        "time": "01:11:12",
        "protector_limit": 1450,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 5600,
        "season_xp": 20800
      },
      {
        "level": 8,
        "rss": {
          "iron": 733800,
          "food": 733800
        },
        "time": "01:46:48",
        "protector_limit": 1500,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 6400,
        "season_xp": 23900
      },
      {
        "level": 9,
        "rss": {
          "iron": 880600,
          "food": 880600
        },
        "time": "02:40:11",
        "protector_limit": 1550,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 7200,
        "season_xp": 27500
      },
      {
        "level": 10,
        "rss": {
          "iron": 1000000,
          "food": 1000000
        },
        "time": "04:00:17",
        "protector_limit": 1600,
        "protector_hp_boost": 0,
        "protector_attack_boost": 0,
        "protector_defense_boost": 0,
        "power": 8000,
        "season_xp": 31700
      },
      {
        "level": 11,
        "rss": {
          "coffee bean": 5800
        },
        "time": "04:24:18",
        "protector_limit": 1650,
        "protector_hp_boost": 1,
        "protector_attack_boost": 1,
        "protector_defense_boost": 1,
        "power": 16900,
        "season_xp": 34800
      },
      {
        "level": 12,
        "rss": {
          "coffee bean": 23100
        },
        "time": "04:50:44",
        "protector_limit": 1700,
        "protector_hp_boost": 2,
        "protector_attack_boost": 2,
        "protector_defense_boost": 2,
        "power": 26100,
        "season_xp": 38300
      },
      {
        "level": 13,
        "rss": {
          "coffee bean": 46100
        },
        "time": "05:19:49",
        "protector_limit": 1750,
        "protector_hp_boost": 3,
        "protector_attack_boost": 3,
        "protector_defense_boost": 3,
        "power": 35400,
        "season_xp": 42100
      },
      {
        "level": 14,
        "rss": {
          "coffee bean": 92200
        },
        "time": "05:51:47",
        "protector_limit": 1800,
        "protector_hp_boost": 4,
        "protector_attack_boost": 4,
        "protector_defense_boost": 4,
        "power": 44900,
        "season_xp": 46400
      },
      {
        "level": 15,
        "rss": {
          "coffee bean": 166000
        },
        "time": "06:26:58",
        "protector_limit": 1850,
        "protector_hp_boost": 5,
        "protector_attack_boost": 5,
        "protector_defense_boost": 5,
        "power": 54500,
        "season_xp": 51000
      },
      {
        "level": 16,
        "rss": {
          "coffee bean": 298800
        },
        "time": "07:05:40",
        "protector_limit": 1900,
        "protector_hp_boost": 6,
        "protector_attack_boost": 6,
        "protector_defense_boost": 6,
        "power": 64200,
        "season_xp": 56100
      },
      {
        "level": 17,
        "rss": {
          "coffee bean": 448300
        },
        "time": "07:48:14",
        "protector_limit": 1950,
        "protector_hp_boost": 7,
        "protector_attack_boost": 7,
        "protector_defense_boost": 7,
        "power": 74100,
        "season_xp": 61700
      },
      {
        "level": 18,
        "rss": {
          "coffee bean": 672400
        },
        "time": "08:35:03",
        "protector_limit": 2000,
        "protector_hp_boost": 8,
        "protector_attack_boost": 8,
        "protector_defense_boost": 8,
        "power": 84100,
        "season_xp": 67900
      },
      {
        "level": 19,
        "rss": {
          "coffee bean": 1008600
        },
        "time": "09:26:33",
        "protector_limit": 2050,
        "protector_hp_boost": 9,
        "protector_attack_boost": 9,
        "protector_defense_boost": 9,
        "power": 94200,
        "season_xp": 74700
      },
      {
        "level": 20,
        "rss": {
          "coffee bean": 1412000
        },
        "time": "10:23:13",
        "protector_limit": 2100,
        "protector_hp_boost": 10,
        "protector_attack_boost": 10,
        "protector_defense_boost": 10,
        "power": 104500,
        "season_xp": 82100
      },
      {
        "level": 21,
        "rss": {
          "coffee bean": 2116800
        },
        "time": "11:25:32",
        "protector_limit": 2150,
        "protector_hp_boost": 11,
        "protector_attack_boost": 11,
        "protector_defense_boost": 11,
        "power": 115000,
        "season_xp": 86200
      },
      {
        "level": 22,
        "rss": {
          "coffee bean": 2712000
        },
        "time": "12:34:05",
        "protector_limit": 2200,
        "protector_hp_boost": 12,
        "protector_attack_boost": 12,
        "protector_defense_boost": 12,
        "power": 125800,
        "season_xp": 90500
      },
      {
        "level": 23,
        "rss": {
          "coffee bean": 3535000
        },
        "time": "13:49:29",
        "protector_limit": 2250,
        "protector_hp_boost": 13,
        "protector_attack_boost": 13,
        "protector_defense_boost": 13,
        "power": 136900,
        "season_xp": 95100
      },
      {
        "level": 24,
        "rss": {
          "coffee bean": 4590000
        },
        "time": "15:12:26",
        "protector_limit": 2300,
        "protector_hp_boost": 14,
        "protector_attack_boost": 14,
        "protector_defense_boost": 14,
        "power": 148100,
        "season_xp": 99800
      },
      {
        "level": 25,
        "rss": {
          "coffee bean": 5530000
        },
        "time": "16:43:41",
        "protector_limit": 2350,
        "protector_hp_boost": 15,
        "protector_attack_boost": 15,
        "protector_defense_boost": 15,
        "power": 159400,
        "season_xp": 104800
      },
      {
        "level": 26,
        "rss": {
          "coffee bean": 6590000
        },
        "time": "18:24:03",
        "protector_limit": 2400,
        "protector_hp_boost": 16,
        "protector_attack_boost": 16,
        "protector_defense_boost": 16,
        "power": 170800,
        "season_xp": 110000
      },
      {
        "level": 27,
        "rss": {
          "coffee bean": 8041000
        },
        "time": "20:14:27",
        "protector_limit": 2450,
        "protector_hp_boost": 17,
        "protector_attack_boost": 17,
        "protector_defense_boost": 17,
        "power": 182300,
        "season_xp": 115600
      },
      {
        "level": 28,
        "rss": {
          "coffee bean": 9649200
        },
        "time": "22:15:54",
        "protector_limit": 2500,
        "protector_hp_boost": 18,
        "protector_attack_boost": 18,
        "protector_defense_boost": 18,
        "power": 193900,
        "season_xp": 121400
      },
      {
        "level": 29,
        "rss": {
          "coffee bean": 11534000
        },
        "time": "1d 00:29:29",
        "protector_limit": 2550,
        "protector_hp_boost": 19,
        "protector_attack_boost": 19,
        "protector_defense_boost": 19,
        "power": 205600,
        "season_xp": 127400
      },
      {
        "level": 30,
        "rss": {
          "coffee bean": 12710000
        },
        "time": "1d 02:56:26",
        "protector_limit": 2600,
        "protector_hp_boost": 20,
        "protector_attack_boost": 20,
        "protector_defense_boost": 20,
        "power": 217500,
        "season_xp": 133800
      },
      {
        "level": 31,
        "rss": {
          "coffee bean": 0
        },
        "time": "0"
      },
      {
        "level": 32,
        "rss": {
          "coffee bean": 0
        },
        "time": "0"
      },
      {
        "level": 33,
        "rss": {
          "coffee bean": 0
        },
        "time": "0"
      },
      {
        "level": 34,
        "rss": {
          "coffee bean": 0
        },
        "time": "0"
      },
      {
        "level": 35,
        "rss": {
          "coffee bean": 0
        },
        "time": "0"
      }
    ]
  },
  {
    "id": "tanker-bar",
    "name": "Tanker Bar",
    "description": "Boosts your tank heroes' stats during Season 5.",
    "season": 5,
    "requiresData": true,
    "specialThanks": "Thanks to #213 Atreus for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "power": 300,
        "boost tank hero damage": 0.5,
        "season_xp": 3000
      },
      {
        "level": 2,
        "rss": {
          "coffee": 4300
        },
        "time": "00:06:15",
        "power": 600,
        "boost tank hero damage": 1,
        "season_xp": 3500
      },
      {
        "level": 3,
        "rss": {
          "coffee": 8600
        },
        "time": "00:09:23",
        "power": 900,
        "boost tank hero damage": 1.5,
        "season_xp": 4000
      },
      {
        "level": 4,
        "rss": {
          "coffee": 17100
        },
        "time": "00:14:04",
        "power": 1300,
        "boost tank hero damage": 2,
        "season_xp": 4600
      },
      {
        "level": 5,
        "rss": {
          "coffee": 34300
        },
        "time": "00:21:06",
        "power": 1800,
        "boost tank hero damage": 2.5,
        "season_xp": 5200
      },
      {
        "level": 6,
        "rss": {
          "coffee": 54800
        },
        "time": "00:31:39",
        "power": 2500,
        "boost tank hero damage": 3,
        "season_xp": 6000
      },
      {
        "level": 7,
        "rss": {
          "coffee": 87700
        },
        "time": "00:47:28",
        "power": 3400,
        "boost tank hero damage": 3.5,
        "season_xp": 6900
      },
      {
        "level": 8,
        "rss": {
          "coffee": 140300
        },
        "time": "01:11:12",
        "power": 4600,
        "boost tank hero damage": 4,
        "season_xp": 8000
      },
      {
        "level": 9,
        "rss": {
          "coffee": 210500
        },
        "time": "01:46:48",
        "power": 6100,
        "boost tank hero damage": 4.5,
        "season_xp": 9200
      },
      {
        "level": 10,
        "rss": {
          "coffee": 315700
        },
        "time": "02:40:11",
        "power": 8000,
        "boost tank hero damage": 5,
        "season_xp": 10600
      },
      {
        "level": 11,
        "rss": {
          "coffee": 378900
        },
        "time": "02:56:12",
        "power": 10100,
        "boost tank hero damage": 5.5,
        "season_xp": 11600
      },
      {
        "level": 12,
        "rss": {
          "coffee": 454700
        },
        "time": "03:13:50",
        "power": 12400,
        "boost tank hero damage": 6,
        "season_xp": 12800
      },
      {
        "level": 13,
        "rss": {
          "coffee": 545600
        },
        "time": "03:33:13",
        "power": 15000,
        "boost tank hero damage": 6.5,
        "season_xp": 14000
      },
      {
        "level": 14,
        "rss": {
          "coffee": 654700
        },
        "time": "03:54:32",
        "power": 17900,
        "boost tank hero damage": 7,
        "season_xp": 15500
      },
      {
        "level": 15,
        "rss": {
          "coffee": 785600
        },
        "time": "04:17:59",
        "power": 21100,
        "boost tank hero damage": 7.5,
        "season_xp": 17000
      },
      {
        "level": 16,
        "rss": {
          "coffee": 864200
        },
        "time": "04:43:47",
        "power": 24500,
        "boost tank hero damage": 8,
        "season_xp": 18700
      },
      {
        "level": 17,
        "rss": {
          "coffee": 950600
        },
        "time": "05:12:09",
        "power": 28100,
        "boost tank hero damage": 8.5,
        "season_xp": 20600
      },
      {
        "level": 18,
        "rss": {
          "coffee": 1045700
        },
        "time": "05:43:22",
        "power": 31900,
        "boost tank hero damage": 9,
        "season_xp": 22600
      },
      {
        "level": 19,
        "rss": {
          "coffee": 1150200
        },
        "time": "06:17:42",
        "power": 35900,
        "boost tank hero damage": 9.5,
        "season_xp": 24900
      },
      {
        "level": 20,
        "rss": {
          "coffee": 1265300
        },
        "time": "06:55:29",
        "power": 40100,
        "boost tank hero damage": 10,
        "season_xp": 27400
      },
      {
        "level": 21,
        "rss": {
          "coffee": 1391800
        },
        "time": "07:37:01",
        "power": 44600,
        "boost tank hero damage": 10.5,
        "season_xp": 28700
      },
      {
        "level": 22,
        "rss": {
          "coffee": 1531000
        },
        "time": "08:22:43",
        "power": 49300,
        "boost tank hero damage": 11,
        "season_xp": 30200
      },
      {
        "level": 23,
        "rss": {
          "coffee": 1684100
        },
        "time": "09:13:00",
        "power": 54300,
        "boost tank hero damage": 11.5,
        "season_xp": 31700
      },
      {
        "level": 24,
        "rss": {
          "coffee": 1852500
        },
        "time": "10:08:18",
        "power": 59600,
        "boost tank hero damage": 12,
        "season_xp": 33300
      },
      {
        "level": 25,
        "rss": {
          "coffee": 2037700
        },
        "time": "11:09:07",
        "power": 65200,
        "boost tank hero damage": 12.5,
        "season_xp": 34900
      },
      {
        "level": 26,
        "rss": {
          "coffee": 2241500
        },
        "time": "12:16:02",
        "power": 71100,
        "boost tank hero damage": 13,
        "season_xp": 36700
      },
      {
        "level": 27,
        "rss": {
          "coffee": 2465700
        },
        "time": "13:29:38",
        "power": 77400,
        "boost tank hero damage": 13.5,
        "season_xp": 38400
      },
      {
        "level": 28,
        "rss": {
          "coffee": 2712200
        },
        "time": "14:50:36",
        "power": 84000,
        "boost tank hero damage": 14,
        "season_xp": 40400
      },
      {
        "level": 29,
        "rss": {
          "coffee": 2983400
        },
        "time": "16:19:40",
        "power": 91000,
        "boost tank hero damage": 14.5,
        "season_xp": 42400
      },
      {
        "level": 30,
        "rss": {
          "coffee": 3246800
        },
        "time": "17:57:37",
        "power": 98400,
        "boost tank hero damage": 15,
        "season_xp": 44600
      }
    ]
  },
  {
    "id": "pilot-bar",
    "name": "Pilot Bar",
    "description": "Boosts your aircraft heroes' stats during Season 5.",
    "season": 5,
    "requiresData": true,
    "specialThanks": "Thanks to #213 Atreus for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "power": 300,
        "boost aircraft hero damage": 0.5,
        "season_xp": 3000
      },
      {
        "level": 2,
        "rss": {
          "coffee": 4300
        },
        "time": "00:06:15",
        "power": 600,
        "boost aircraft hero damage": 1,
        "season_xp": 3500
      },
      {
        "level": 3,
        "rss": {
          "coffee": 8600
        },
        "time": "00:09:23",
        "power": 900,
        "boost aircraft hero damage": 1.5,
        "season_xp": 4000
      },
      {
        "level": 4,
        "rss": {
          "coffee": 17100
        },
        "time": "00:14:04",
        "power": 1300,
        "boost aircraft hero damage": 2,
        "season_xp": 4600
      },
      {
        "level": 5,
        "rss": {
          "coffee": 34300
        },
        "time": "00:21:06",
        "power": 1800,
        "boost aircraft hero damage": 2.5,
        "season_xp": 5200
      },
      {
        "level": 6,
        "rss": {
          "coffee": 54800
        },
        "time": "00:31:39",
        "power": 2500,
        "boost aircraft hero damage": 3,
        "season_xp": 6000
      },
      {
        "level": 7,
        "rss": {
          "coffee": 87700
        },
        "time": "00:47:28",
        "power": 3400,
        "boost aircraft hero damage": 3.5,
        "season_xp": 6900
      },
      {
        "level": 8,
        "rss": {
          "coffee": 140300
        },
        "time": "01:11:12",
        "power": 4600,
        "boost aircraft hero damage": 4,
        "season_xp": 8000
      },
      {
        "level": 9,
        "rss": {
          "coffee": 210500
        },
        "time": "01:46:48",
        "power": 6100,
        "boost aircraft hero damage": 4.5,
        "season_xp": 9200
      },
      {
        "level": 10,
        "rss": {
          "coffee": 315700
        },
        "time": "02:40:11",
        "power": 8000,
        "boost aircraft hero damage": 5,
        "season_xp": 10600
      },
      {
        "level": 11,
        "rss": {
          "coffee": 378900
        },
        "time": "02:56:12",
        "power": 10100,
        "boost aircraft hero damage": 5.5,
        "season_xp": 11600
      },
      {
        "level": 12,
        "rss": {
          "coffee": 454700
        },
        "time": "03:13:50",
        "power": 12400,
        "boost aircraft hero damage": 6,
        "season_xp": 12800
      },
      {
        "level": 13,
        "rss": {
          "coffee": 545600
        },
        "time": "03:33:13",
        "power": 15000,
        "boost aircraft hero damage": 6.5,
        "season_xp": 14000
      },
      {
        "level": 14,
        "rss": {
          "coffee": 654700
        },
        "time": "03:54:32",
        "power": 17900,
        "boost aircraft hero damage": 7,
        "season_xp": 15500
      },
      {
        "level": 15,
        "rss": {
          "coffee": 785600
        },
        "time": "04:17:59",
        "power": 21100,
        "boost aircraft hero damage": 7.5,
        "season_xp": 17000
      },
      {
        "level": 16,
        "rss": {
          "coffee": 864200
        },
        "time": "04:43:47",
        "power": 24500,
        "boost aircraft hero damage": 8,
        "season_xp": 18700
      },
      {
        "level": 17,
        "rss": {
          "coffee": 950600
        },
        "time": "05:12:09",
        "power": 28100,
        "boost aircraft hero damage": 8.5,
        "season_xp": 20600
      },
      {
        "level": 18,
        "rss": {
          "coffee": 1045700
        },
        "time": "05:43:22",
        "power": 31900,
        "boost aircraft hero damage": 9,
        "season_xp": 22600
      },
      {
        "level": 19,
        "rss": {
          "coffee": 1150200
        },
        "time": "06:17:42",
        "power": 35900,
        "boost aircraft hero damage": 9.5,
        "season_xp": 24900
      },
      {
        "level": 20,
        "rss": {
          "coffee": 1265300
        },
        "time": "06:55:29",
        "power": 40100,
        "boost aircraft hero damage": 10,
        "season_xp": 27400
      },
      {
        "level": 21,
        "rss": {
          "coffee": 1391800
        },
        "time": "07:37:01",
        "power": 44600,
        "boost aircraft hero damage": 10.5,
        "season_xp": 28700
      },
      {
        "level": 22,
        "rss": {
          "coffee": 1531000
        },
        "time": "08:22:43",
        "power": 49300,
        "boost aircraft hero damage": 11,
        "season_xp": 30200
      },
      {
        "level": 23,
        "rss": {
          "coffee": 1684100
        },
        "time": "09:13:00",
        "power": 54300,
        "boost aircraft hero damage": 11.5,
        "season_xp": 31700
      },
      {
        "level": 24,
        "rss": {
          "coffee": 1852500
        },
        "time": "10:08:18",
        "power": 59600,
        "boost aircraft hero damage": 12,
        "season_xp": 33300
      },
      {
        "level": 25,
        "rss": {
          "coffee": 2037700
        },
        "time": "11:09:07",
        "power": 65200,
        "boost aircraft hero damage": 12.5,
        "season_xp": 34900
      },
      {
        "level": 26,
        "rss": {
          "coffee": 2241500
        },
        "time": "12:16:02",
        "power": 71100,
        "boost aircraft hero damage": 13,
        "season_xp": 36700
      },
      {
        "level": 27,
        "rss": {
          "coffee": 2465700
        },
        "time": "13:29:38",
        "power": 77400,
        "boost aircraft hero damage": 13.5,
        "season_xp": 38400
      },
      {
        "level": 28,
        "rss": {
          "coffee": 2712200
        },
        "time": "14:50:36",
        "power": 84000,
        "boost aircraft hero damage": 14,
        "season_xp": 40400
      },
      {
        "level": 29,
        "rss": {
          "coffee": 2983400
        },
        "time": "16:19:40",
        "power": 91000,
        "boost aircraft hero damage": 14.5,
        "season_xp": 42400
      },
      {
        "level": 30,
        "rss": {
          "coffee": 3246800
        },
        "time": "17:57:37",
        "power": 98400,
        "boost aircraft hero damage": 15,
        "season_xp": 44600
      }
    ]
  },
  {
    "id": "missileer-bar",
    "name": "Missileer Bar",
    "description": "Boosts your missile heroes' stats during Season 5.",
    "season": 5,
    "requiresData": true,
    "specialThanks": "Thanks to #213 Atreus for providing data for this building.",
    "levels": [
      {
        "level": 1,
        "rss": {},
        "time": "0",
        "power": 300,
        "boost missile hero damage": 0.5,
        "season_xp": 3000
      },
      {
        "level": 2,
        "rss": {
          "coffee": 4300
        },
        "time": "00:06:15",
        "power": 600,
        "boost missile hero damage": 1,
        "season_xp": 3500
      },
      {
        "level": 3,
        "rss": {
          "coffee": 8600
        },
        "time": "00:09:23",
        "power": 900,
        "boost missile hero damage": 1.5,
        "season_xp": 4000
      },
      {
        "level": 4,
        "rss": {
          "coffee": 17100
        },
        "time": "00:14:04",
        "power": 1300,
        "boost missile hero damage": 2,
        "season_xp": 4600
      },
      {
        "level": 5,
        "rss": {
          "coffee": 34300
        },
        "time": "00:21:06",
        "power": 1800,
        "boost missile hero damage": 2.5,
        "season_xp": 5200
      },
      {
        "level": 6,
        "rss": {
          "coffee": 54800
        },
        "time": "00:31:39",
        "power": 2500,
        "boost missile hero damage": 3,
        "season_xp": 6000
      },
      {
        "level": 7,
        "rss": {
          "coffee": 87700
        },
        "time": "00:47:28",
        "power": 3400,
        "boost missile hero damage": 3.5,
        "season_xp": 6900
      },
      {
        "level": 8,
        "rss": {
          "coffee": 140300
        },
        "time": "01:11:12",
        "power": 4600,
        "boost missile hero damage": 4,
        "season_xp": 8000
      },
      {
        "level": 9,
        "rss": {
          "coffee": 210500
        },
        "time": "01:46:48",
        "power": 6100,
        "boost missile hero damage": 4.5,
        "season_xp": 9200
      },
      {
        "level": 10,
        "rss": {
          "coffee": 315700
        },
        "time": "02:40:11",
        "power": 8000,
        "boost missile hero damage": 5,
        "season_xp": 10600
      },
      {
        "level": 11,
        "rss": {
          "coffee": 378900
        },
        "time": "02:56:12",
        "power": 10100,
        "boost missile hero damage": 5.5,
        "season_xp": 11600
      },
      {
        "level": 12,
        "rss": {
          "coffee": 454700
        },
        "time": "03:13:50",
        "power": 12400,
        "boost missile hero damage": 6,
        "season_xp": 12800
      },
      {
        "level": 13,
        "rss": {
          "coffee": 545600
        },
        "time": "03:33:13",
        "power": 15000,
        "boost missile hero damage": 6.5,
        "season_xp": 14000
      },
      {
        "level": 14,
        "rss": {
          "coffee": 654700
        },
        "time": "03:54:32",
        "power": 17900,
        "boost missile hero damage": 7,
        "season_xp": 15500
      },
      {
        "level": 15,
        "rss": {
          "coffee": 785600
        },
        "time": "04:17:59",
        "power": 21100,
        "boost missile hero damage": 7.5,
        "season_xp": 17000
      },
      {
        "level": 16,
        "rss": {
          "coffee": 864200
        },
        "time": "04:43:47",
        "power": 24500,
        "boost missile hero damage": 8,
        "season_xp": 18700
      },
      {
        "level": 17,
        "rss": {
          "coffee": 950600
        },
        "time": "05:12:09",
        "power": 28100,
        "boost missile hero damage": 8.5,
        "season_xp": 20600
      },
      {
        "level": 18,
        "rss": {
          "coffee": 1045700
        },
        "time": "05:43:22",
        "power": 31900,
        "boost missile hero damage": 9,
        "season_xp": 22600
      },
      {
        "level": 19,
        "rss": {
          "coffee": 1150200
        },
        "time": "06:17:42",
        "power": 35900,
        "boost missile hero damage": 9.5,
        "season_xp": 24900
      },
      {
        "level": 20,
        "rss": {
          "coffee": 1265300
        },
        "time": "06:55:29",
        "power": 40100,
        "boost missile hero damage": 10,
        "season_xp": 27400
      },
      {
        "level": 21,
        "rss": {
          "coffee": 1391800
        },
        "time": "07:37:01",
        "power": 44600,
        "boost missile hero damage": 10.5,
        "season_xp": 28700
      },
      {
        "level": 22,
        "rss": {
          "coffee": 1531000
        },
        "time": "08:22:43",
        "power": 49300,
        "boost missile hero damage": 11,
        "season_xp": 30200
      },
      {
        "level": 23,
        "rss": {
          "coffee": 1684100
        },
        "time": "09:13:00",
        "power": 54300,
        "boost missile hero damage": 11.5,
        "season_xp": 31700
      },
      {
        "level": 24,
        "rss": {
          "coffee": 1852500
        },
        "time": "10:08:18",
        "power": 59600,
        "boost missile hero damage": 12,
        "season_xp": 33300
      },
      {
        "level": 25,
        "rss": {
          "coffee": 2037700
        },
        "time": "11:09:07",
        "power": 65200,
        "boost missile hero damage": 12.5,
        "season_xp": 34900
      },
      {
        "level": 26,
        "rss": {
          "coffee": 2241500
        },
        "time": "12:16:02",
        "power": 71100,
        "boost missile hero damage": 13,
        "season_xp": 36700
      },
      {
        "level": 27,
        "rss": {
          "coffee": 2465700
        },
        "time": "13:29:38",
        "power": 77400,
        "boost missile hero damage": 13.5,
        "season_xp": 38400
      },
      {
        "level": 28,
        "rss": {
          "coffee": 2712200
        },
        "time": "14:50:36",
        "power": 84000,
        "boost missile hero damage": 14,
        "season_xp": 40400
      },
      {
        "level": 29,
        "rss": {
          "coffee": 2983400
        },
        "time": "16:19:40",
        "power": 91000,
        "boost missile hero damage": 14.5,
        "season_xp": 42400
      },
      {
        "level": 30,
        "rss": {
          "coffee": 3246800
        },
        "time": "17:57:37",
        "power": 98400,
        "boost missile hero damage": 15,
        "season_xp": 44600
      }
    ]
  }
];

// ─── LOOKUP HELPERS ──────────────────────────────────────────────────────────

export function getCoreBuilding(name: string): BuildingCostEntry | undefined {
  return CORE_BUILDINGS.find(b => b.name.toLowerCase().includes(name.toLowerCase()));
}

export function getBuildingLevelCost(buildingName: string, level: number): BuildingLevel | undefined {
  return getCoreBuilding(buildingName)?.levels.find(l => l.level === level);
}

export function buildingUpgradeCost(
  buildingName: string, fromLevel: number, toLevel: number
): { food: number; iron: number; gold: number } {
  const building = getCoreBuilding(buildingName);
  if (!building) return { food: 0, iron: 0, gold: 0 };
  return building.levels
    .filter(l => l.level > fromLevel && l.level <= toLevel)
    .reduce(
      (sum, l) => ({ food: sum.food + (l.rss.food ?? 0), iron: sum.iron + (l.rss.iron ?? 0), gold: sum.gold + (l.rss.gold ?? 0) }),
      { food: 0, iron: 0, gold: 0 }
    );
}

export function getBuildingCostSummary(): string {
  const coreNames = CORE_BUILDINGS.map(b => `  ${b.name} (${b.levels.length} levels)`).join('\n');
  const s1Names   = SEASON_1_BUILDINGS.map(b => `  ${b.name} (${b.levels.length} levels)`).join('\n');
  return `=== BUILDING COST DATA ===

Core buildings (${CORE_BUILDINGS.length}):
${coreNames}

Season 1 buildings:
${s1Names}

Use getBuildingLevelCost(name, level) for a specific level cost.
Use buildingUpgradeCost(name, from, to) for range totals.`;
}
