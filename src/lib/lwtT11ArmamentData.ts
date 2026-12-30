// @ts-nocheck
// Community-reported game data (unofficial).
// Saved snapshot. Do not treat this header as a live sync.
// Source: /api/data/units/t11
// Refresh from in-game observation when values change.

// lwtT11ArmamentData.ts
// Raw T11 armament upgrade costs per piece and star tier.
// Strategic guide lives in lwtT11Data.ts — do not merge.

export interface ArmamentLevel {
  level: number; materials: number; cores: number; oil?: number;
}
export interface ArmamentStarTier {
  levelStep: number; levels: ArmamentLevel[];
}
export interface ArmamentPiece {
  base: ArmamentStarTier;
  star1: ArmamentStarTier | null;
  star2: ArmamentStarTier | null;
  star3: ArmamentStarTier | null;
  star4: ArmamentStarTier | null;
}

export const T11_ARMAMENT_PIECES: Record<string, ArmamentPiece> = {
  "helmet": {
    "base": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 2,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 4,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 6,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 8,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 10,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 11,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 12,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 14,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 16,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 18,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 20,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 21,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 22,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 24,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 26,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 28,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 30,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 31,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 32,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 34,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 36,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 38,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 40,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 41,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 42,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 44,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 6000,
          "cores": 10
        },
        {
          "level": 46,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 48,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 6000,
          "cores": 0
        },
        {
          "level": 50,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 51,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 52,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 54,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 56,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 58,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 60,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 61,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 62,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 64,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 66,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 68,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 70,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 71,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 72,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 74,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 76,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 78,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 80,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 81,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 82,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 84,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 86,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 88,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 90,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 91,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 92,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 94,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 8000,
          "cores": 15
        },
        {
          "level": 96,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 98,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 8000,
          "cores": 0
        },
        {
          "level": 100,
          "materials": 8000,
          "cores": 15,
          "oil": 1200000
        }
      ]
    },
    "star1": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 2,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 4,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 6,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 8,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 10,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 11,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 12,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 14,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 16,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 18,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 20,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 21,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 22,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 24,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 26,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 28,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 30,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 31,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 32,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 34,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 36,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 38,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 40,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 41,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 42,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 44,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 46,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 48,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 50,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 51,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 52,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 54,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 58,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 60,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 61,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 62,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 64,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 68,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 70,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 71,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 72,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 74,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 78,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 80,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 81,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 82,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 84,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 88,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 90,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 91,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 92,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 94,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 98,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 100,
          "materials": 30000,
          "cores": 40,
          "oil": 3200000
        }
      ]
    },
    "star2": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 4,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 6,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 8,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 10,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 12,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 14,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 16,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 18,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 20,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 22,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 24,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 26,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 28,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 30,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 32,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 34,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 36,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 38,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 40,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 42,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 44,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 46,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 48,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 50,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 52,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 54,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 56,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 58,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 60,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 62,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 64,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 66,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 68,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 70,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 72,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 74,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 76,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 78,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 80,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 82,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 84,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 86,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 88,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 90,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 92,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 94,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 96,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 98,
          "materials": 50000,
          "cores": 45
        },
        {
          "level": 100,
          "materials": 50000,
          "cores": 45,
          "oil": 3600000
        }
      ]
    },
    "star3": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 50,
          "oil": 3600000
        }
      ]
    },
    "star4": null
  },
  "bodyArmor": {
    "base": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 2,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 4,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 6,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 8,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 10,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 11,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 12,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 14,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 16,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 18,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 20,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 21,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 22,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 24,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 26,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 28,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 30,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 31,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 32,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 34,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 36,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 38,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 40,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 41,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 42,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 44,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 10000,
          "cores": 20
        },
        {
          "level": 46,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 48,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 10000,
          "cores": 0
        },
        {
          "level": 50,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 51,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 52,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 54,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 56,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 58,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 60,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 61,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 62,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 64,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 66,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 68,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 70,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 71,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 72,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 74,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 76,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 78,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 80,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 81,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 82,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 84,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 86,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 88,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 90,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 91,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 92,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 94,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 12000,
          "cores": 25
        },
        {
          "level": 96,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 98,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 12000,
          "cores": 0
        },
        {
          "level": 100,
          "materials": 12000,
          "cores": 25,
          "oil": 1200000
        }
      ]
    },
    "star1": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 2,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 4,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 6,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 8,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 10,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 11,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 12,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 14,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 16,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 18,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 20,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 21,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 22,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 24,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 26,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 28,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 30,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 31,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 32,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 34,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 36,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 38,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 40,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 41,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 42,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 44,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 46,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 48,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 50,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 51,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 52,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 54,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 58,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 60,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 61,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 62,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 64,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 68,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 70,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 71,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 72,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 74,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 78,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 80,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 81,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 82,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 84,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 88,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 90,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 91,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 92,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 94,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 98,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 100,
          "materials": 30000,
          "cores": 40,
          "oil": 3200000
        }
      ]
    },
    "star2": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 45,
          "oil": 3600000
        }
      ]
    },
    "star3": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 50,
          "oil": 3600000
        }
      ]
    },
    "star4": null
  },
  "accessories": {
    "base": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 2,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 4,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 6,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 8,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 10,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 11,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 12,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 14,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 16,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 18,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 20,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 21,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 22,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 24,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 26,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 28,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 30,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 31,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 32,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 34,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 36,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 38,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 40,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 41,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 42,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 44,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 16000,
          "cores": 30
        },
        {
          "level": 46,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 48,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 16000,
          "cores": 0
        },
        {
          "level": 50,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 51,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 52,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 54,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 58,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 60,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 61,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 62,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 64,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 68,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 70,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 71,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 72,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 74,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 78,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 80,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 81,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 82,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 84,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 88,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 90,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 91,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 92,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 94,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 20000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 98,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 20000,
          "cores": 0
        },
        {
          "level": 100,
          "materials": 20000,
          "cores": 40,
          "oil": 1200000
        }
      ]
    },
    "star1": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 2,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 4,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 6,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 8,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 10,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 11,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 12,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 14,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 16,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 18,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 20,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 21,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 22,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 24,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 26,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 28,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 30,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 31,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 32,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 34,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 36,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 38,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 40,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 41,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 42,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 44,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 46,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 48,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 50,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 51,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 52,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 54,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 58,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 60,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 61,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 62,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 64,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 68,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 70,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 71,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 72,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 74,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 78,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 80,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 81,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 82,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 84,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 88,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 90,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 91,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 92,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 94,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 98,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 100,
          "materials": 30000,
          "cores": 40,
          "oil": 3200000
        }
      ]
    },
    "star2": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 45,
          "oil": 3600000
        }
      ]
    },
    "star3": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 50,
          "oil": 3600000
        }
      ]
    },
    "star4": null
  },
  "weapon": {
    "base": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 2,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 4,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 6,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 7,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 8,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 10,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 11,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 12,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 13,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 14,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 16,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 18,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 19,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 20,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 21,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 22,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 24,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 25,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 26,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 28,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 30,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 31,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 32,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 34,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 36,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 37,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 38,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 40,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 41,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 42,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 43,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 44,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 46,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 48,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 49,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 50,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 51,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 52,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 54,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 58,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 60,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 61,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 62,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 64,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 68,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 70,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 71,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 72,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 74,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 78,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 80,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 81,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 82,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 84,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 88,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 90,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 91,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 92,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 94,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 98,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 100,
          "materials": 30000,
          "cores": 40,
          "oil": 1200000
        }
      ]
    },
    "star1": {
      "levelStep": 1,
      "levels": [
        {
          "level": 1,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 2,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 3,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 4,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 5,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 6,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 7,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 8,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 9,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 10,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 11,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 12,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 13,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 14,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 15,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 16,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 17,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 18,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 19,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 20,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 21,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 22,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 23,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 24,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 25,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 26,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 27,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 28,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 29,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 30,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 31,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 32,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 33,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 34,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 35,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 36,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 37,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 38,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 39,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 40,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 41,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 42,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 43,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 44,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 45,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 46,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 47,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 48,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 49,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 50,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 51,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 52,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 53,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 54,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 55,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 56,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 57,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 58,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 59,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 60,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 61,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 62,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 63,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 64,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 65,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 66,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 67,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 68,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 69,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 70,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 71,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 72,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 73,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 74,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 75,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 76,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 77,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 78,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 79,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 80,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 81,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 82,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 83,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 84,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 85,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 86,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 87,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 88,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 89,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 90,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 91,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 92,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 93,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 94,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 95,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 96,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 97,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 98,
          "materials": 30000,
          "cores": 0
        },
        {
          "level": 99,
          "materials": 30000,
          "cores": 40
        },
        {
          "level": 100,
          "materials": 30000,
          "cores": 40,
          "oil": 3200000
        }
      ]
    },
    "star2": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 45
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 45,
          "oil": 3600000
        }
      ]
    },
    "star3": {
      "levelStep": 2,
      "levels": [
        {
          "level": 2,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 4,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 6,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 8,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 10,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 12,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 14,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 16,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 18,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 20,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 22,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 24,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 26,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 28,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 30,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 32,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 34,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 36,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 38,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 40,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 42,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 44,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 46,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 48,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 50,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 52,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 54,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 56,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 58,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 60,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 62,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 64,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 66,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 68,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 70,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 72,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 74,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 76,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 78,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 80,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 82,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 84,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 86,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 88,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 90,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 92,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 94,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 96,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 98,
          "materials": 60000,
          "cores": 50
        },
        {
          "level": 100,
          "materials": 60000,
          "cores": 50,
          "oil": 3600000
        }
      ]
    },
    "star4": null
  }
};

export const T11_ARMAMENT_UNLOCK_REQUIREMENTS: Record<string, { materials: number; cores: number; oil: number } | null> = {
  "base": {
    "materials": 120000,
    "cores": 200,
    "oil": 1200000
  },
  "star1": {
    "materials": 140000,
    "cores": 225,
    "oil": 3200000
  },
  "star2": {
    "materials": 160000,
    "cores": 250,
    "oil": 3600000
  },
  "star3": null,
  "star4": null
};

export const T11_ARMAMENT_META = {
  "note": "Each piece has up to 5 star tiers (base, star1–star4). null means data is not yet available. 'levelStep' is the % increment per level (1 for base/star1, 2 for star2+). 'oil' only appears at level 100 (the final unlock step). 'unlockRequirements' are the one-time costs applied once all four pieces reach 100% for a given star tier.",
  "pieces": [
    "helmet",
    "bodyArmor",
    "accessories",
    "weapon"
  ],
  "starTiers": [
    "base",
    "star1",
    "star2",
    "star3",
    "star4"
  ]
};

// ─── AGGREGATE HELPERS ───────────────────────────────────────────────────────

type StarTier = 'base' | 'star1' | 'star2' | 'star3' | 'star4';
const STAR_TIERS = ['base', 'star1', 'star2', 'star3', 'star4'] as const;
const PIECE_NAMES = ['helmet', 'bodyArmor', 'accessories', 'weapon'] as const;

export function pieceResearchCost(pieceName: string): { materials: number; cores: number } {
  const piece = T11_ARMAMENT_PIECES[pieceName];
  if (!piece) return { materials: 0, cores: 0 };
  let materials = 0, cores = 0;
  for (const star of STAR_TIERS) {
    const tier = piece[star];
    if (!tier) continue;
    for (const lvl of tier.levels) { materials += lvl.materials; cores += lvl.cores; }
  }
  return { materials, cores };
}

export function allPiecesStarCost(star: StarTier): { materials: number; cores: number } {
  let materials = 0, cores = 0;
  for (const name of PIECE_NAMES) {
    const tier = T11_ARMAMENT_PIECES[name]?.[star];
    if (!tier) continue;
    for (const lvl of tier.levels) { materials += lvl.materials; cores += lvl.cores; }
  }
  return { materials, cores };
}

export function getT11ArmamentSummary(): string {
  const pieceRows = PIECE_NAMES.map(name => {
    const cost = pieceResearchCost(name);
    return `  ${name}: ${cost.materials.toLocaleString()} materials + ${cost.cores.toLocaleString()} cores (all stars)`;
  }).join('\n');
  const starRows = STAR_TIERS.map(star => {
    const unlock = T11_ARMAMENT_UNLOCK_REQUIREMENTS[star];
    const research = allPiecesStarCost(star);
    if (!research.materials && !unlock) return null;
    const unlockStr = unlock
      ? ` + one-time unlock: ${unlock.materials.toLocaleString()} mats, ${unlock.cores} cores, ${(unlock.oil ?? 0).toLocaleString()} oil`
      : '';
    return `  ${star}: all 4 pieces = ${research.materials.toLocaleString()} mats + ${research.cores} cores${unlockStr}`;
  }).filter(Boolean).join('\n');
  return `=== T11 ARMAMENT COST DATA ===

Research cost by piece (all stars combined):
${pieceRows}

Research + unlock cost by star tier:
${starRows}

NOTE: star3 and star4 unlock data not yet available in the saved community-reported data.`;
}
