// Picks the season guide Buddy injects, the same way for seasons 0–7.
// Season 7 commanders get the Season 7 guide as their current season.
// Every other season still gets the Season 7 block, because players ask about it
// before their own server arrives. That block says it is not their current season.

import { getSeasonDataSummary } from '@/lib/lwtSeasonData';
import { getSeasonDataSummary45 } from '@/lib/lwtSeason45Data';
import { getSeasonDataSummary6 } from '@/lib/lwtSeason6Data';
import { getSeason7UpcomingBlock, getSeasonDataSummary7 } from '@/lib/lwtSeason7Data';

export function buildSeasonPromptSections(seasonNumber: number): {
  seasonGuide: string;
  season7Upcoming: string;
} {
  const seasonGuide =
    seasonNumber === 7
      ? getSeasonDataSummary7(seasonNumber)
      : seasonNumber === 6
        ? getSeasonDataSummary6(seasonNumber)
        : seasonNumber >= 4
          ? getSeasonDataSummary45(seasonNumber)
          : getSeasonDataSummary(seasonNumber);

  const season7Upcoming = seasonNumber === 7 ? '' : getSeason7UpcomingBlock();
  return { seasonGuide, season7Upcoming };
}
