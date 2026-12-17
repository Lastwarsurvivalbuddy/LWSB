// src/lib/lwtSeason7Data.ts
// Season 7 (Return to the Golden Realm).
// When the commander's season is 7, Buddy's prompt injects getSeason7Summary()
// as the current-season guide (same pattern as Seasons 1–6).
// For every other season, Buddy appends getSeason7UpcomingBlock() so a Season 7
// question still has this module. That block is not their current season.
//
// Last read from cpt-hedge.com: Dec 17, 2026.
// Dec 6–10, 2026 guides added from the Dec 17, 2026 public snapshot:
//   tactics cards, desert protectors, alliance center, profession skills,
//   faction war ranks. Label those facts REPORTED BY CPT-HEDGE (unofficial).
//
// Two kinds of source, kept apart:
//   1. Official FirstFun posts (the sections that are not titled REPORTED BY CPT-HEDGE).
//   2. REPORTED BY CPT-HEDGE (unofficial) sections. From cpt-hedge.com only.
//      Buddy must say so. Never call those facts confirmed.
//      Read Dec 3, 2026:
//      • https://cpt-hedge.com/guides/season-7-ultimate-guide
//      • https://cpt-hedge.com/guides/season-7-preseason
//      • https://cpt-hedge.com/guides/season-7-first-look
//      • https://cpt-hedge.com/guides/season-7-map-guide (page says updated Nov 26, 2026)
//      • https://cpt-hedge.com/guides/season-7-desert-storm-changes
//      • https://cpt-hedge.com/guides/season-7-combat-lab
//      • https://cpt-hedge.com/guides/season-7-season-summary
//      • https://cpt-hedge.com/guides/season-7-hero-awakening
//      • https://cpt-hedge.com/guides/season-7-carlie-awakening
//      • https://cpt-hedge.com/guides/season-7-mcgregor-awakening
//      • https://cpt-hedge.com/guides/season-7-murphy-awakening
//      • https://cpt-hedge.com/guides/season-7-hero-promotion
//      • https://cpt-hedge.com/guides/season-7-global-expedition
//      • https://cpt-hedge.com/guides/season-7-purge-action
//      • https://cpt-hedge.com/guides/season-7-digging-stronghold-clash
//      • https://cpt-hedge.com/guides/season-7-city-clash
//      • https://cpt-hedge.com/guides/season-7-return-of-the-dead
//      • https://cpt-hedge.com/guides/season-7-temple-conquest
//      • https://cpt-hedge.com/guides/season-7-trade-posts
//      • https://cpt-hedge.com/guides/season-7-worm-slayer
//      • https://cpt-hedge.com/guides/season-7-build-an-oasis
//      • https://cpt-hedge.com/guides/season-7-desert-treasure
//      • https://cpt-hedge.com/guides/season-7-war-merit-shop
//      • https://cpt-hedge.com/buildings/combat-lab
//      • https://cpt-hedge.com/buildings/curse-research-lab-s7
//      • https://cpt-hedge.com/buildings/blessing-fountain-s7
//      • https://cpt-hedge.com/buildings/protectors-field-s7
//      • https://cpt-hedge.com/buildings/tank-base-s7
//      • https://cpt-hedge.com/buildings/air-force-base-s7
//      • https://cpt-hedge.com/buildings/missile-vehicle-base-s7
//      • https://cpt-hedge.com/maps/season-7/interactive
//      • https://cpt-hedge.com/calculators/profession-skills/engineer/season-7
//      • https://cpt-hedge.com/calculators/profession-skills/warleader/season-7
//      Read Dec 17, 2026 (published Dec 6–10, 2026):
//      • https://cpt-hedge.com/guides/season-7-tactics-cards (Dec 10)
//      • https://cpt-hedge.com/guides/season-7-desert-protectors (Dec 10)
//      • https://cpt-hedge.com/guides/season-7-alliance-center (Dec 8)
//      • https://cpt-hedge.com/guides/season-7-profession-skills (Dec 6)
//      • https://cpt-hedge.com/guides/season-7-faction-war-ranks (Dec 6)
//   Earlier reads, still the source of the pre-season boost text: the same preseason,
//   first-look, map, and desert-storm pages as of Nov 9, 2026.
//   Do not move a fact reported by cpt-hedge.com into a confirmed section.
//   • Wiki 620 "Season 7: Return to the Golden Realm is coming soon!"
//     https://wiki.lastwar.com/en/show/620 — created 2026-10-18. Announcement image
//     file S_VII_Wiki620_20261027_EN.png, revision dated 2026-10-27.
//   • Wiki 623 "S VII Event Schedule"
//     https://wiki.lastwar.com/en/show/623 — created 2026-10-26.
//     Schedule image: https://wiki.lastwar.com/wiki/S_VII_Schedule_v5_EN.png
//   • Wiki 575 "Season 7 Progression Preview"
//     https://wiki.lastwar.com/en/show/575 — created 2026-08-03.
//     Later schedule (wiki 623) supersedes the August note on awakening order.
//   • @lastwarsurvival post, 2026-10-22 07:22 UTC, mirroring wiki 620:
//     https://x.com/lastwarsurvival/status/2113169065615523921
//   • Same announcement text mirrored on r/LastWarMobileGame around 2026-10-21/22.
//
// The official wiki says: if anything disagrees, use the event details shown in-game.
// The schedule image says some content is still in development and may change.
// Season days below (D3, D28, and so on) are counts from season start. They are
// not calendar dates. No official start date or server list exists in these sources.

export const SEASON7_EARLY_NOTE = `
SEASON 7 — EARLY INFO

Last read Dec 17, 2026. The publisher's October posts say some schedule content was still in development and may change. cpt-hedge.com says its Season 7 ultimate guide is based on the first batch of servers and that the in-game version is always leading.

HOW TO ANSWER A SEASON 7 QUESTION:
- Use only the facts in this module.
- If the question is on the Not yet confirmed list, or the answer is not written in this module, say you do not know. Do not guess.
- Season days (D3, D28, D49, and the rest) are counts from the day the season starts on that server. A calendar date reported by cpt-hedge.com is unofficial. Do not invent a date for a later server batch.
- If the player's in-game event calendar disagrees with this guide, the in-game calendar wins. Say that.
- Where the October 26, 2026 wiki schedule and a later cpt-hedge.com page disagree, say both, label the cpt-hedge.com line unofficial, and do not pick a winner.
- Use official names. If the player uses a community alias, answer with the official name and mention the alias (see Naming).
- Where sources differ (Thunder Feathers vs Tesla Coil, and any other pair called out below), say the sources differ. Do not pick a winner.
- Sections titled REPORTED BY CPT-HEDGE (unofficial) come from cpt-hedge.com, not from the publisher. When you use one, say it is reported by cpt-hedge.com and is unofficial. Never call it confirmed.
`;

export const SEASON7_NOT_YET_CONFIRMED = `
SEASON 7 — NOT YET CONFIRMED

If a player asks about any item on this list, say you do not know. Do not guess. Do not fill the gap with another season's numbers or with a community post.

Still unknown. If asked, say you do not know. Do not fill the gap from another season.

- Later server batches after servers 3-164, and any start date for them. cpt-hedge.com reports only the first batch.
- The item list and quantities inside most reward tiers. cpt-hedge.com reports Gold Dust cutoffs and rank bands (see REPORTED BY CPT-HEDGE (unofficial): Rewards) and says the tiers share the same reward types in larger amounts. It does not print those item lists.
- Exact daily capture caps for cities and strongholds. cpt-hedge.com says they are shown in-game under Alliance, Alliance Cities, and does not print the numbers.
- How Factions are grouped and matched. cpt-hedge.com says the warzones are expected to split into two factions ahead of Golddust Conquest, and that the details would be added once the first servers reach week 3. Those details are not in the guide.
- Whether the four Consoles run the Season 6 Console Contest. cpt-hedge.com says that is likely and not yet confirmed.
- Desert Storm rescue numbers (units restored, Battle Points, how often a Recon Plane can be sent) and what Battlefield Achievements pay. The desert-storm page still says those changes are not live yet.
- The Summon Protector base-skill effect.
- The Desert Protector conversion percent. Conversion is automatic with no ally help, and the skill unlocks are in the Desert Protectors section. The guide does not print what percent of fallen units convert.
- Season 7 Global Expedition area buffs other than round S7-1 Area 1, and the Season 7 shard payout table. The Nov 30 guide prints only that one buff and says the rest will be added as areas unlock. It points at the Season 6 guide for the older reward track. Do not copy Season 6 shard numbers onto Season 7.
- Season 7 Awakening Swap rules beyond the open day. cpt-hedge.com says it opens on day 29 and points at the Season 6 swap guide for how it worked last season.
- A calendar date for a season day on any server outside the first batch.
- Any profession-skill effect that is not written in the profession section below.
`;

export const SEASON7_NAMING = `
SEASON 7 — OFFICIAL NAMES AND COMMUNITY ALIASES

Always use the official name. If the player says the community alias, answer the question and mention that the alias is the community wording for the official name.

| Topic | Official name | Community alias |
|---|---|---|
| Season | Season 7: Return to the Golden Realm (wiki group name: Season VII: Return to the Golden Realm) | Return to the Golden Empire |
| Mid-season war | Goldust Conquest (the schedule image header spells it GOLDDUST) | Battle for the Golden Empire |
| Shard event | Global Expedition | World Expedition |

One returning Alliance Skill name is not settled. See Alliance Skills. Do not rename Thunder Feathers to Tesla Coil, and do not drop Thunder Feathers. Say the sources differ.
`;

export const SEASON7_OVERVIEW = `
SEASON 7 — RETURN TO THE GOLDEN REALM (overview)

Official name: Season 7: Return to the Golden Realm.
Status: the October official posts did not give a start date or a server list. Reported by cpt-hedge.com (unofficial), read Dec 3, 2026: the first batch, servers 3-164, started the pre-season on November 9, 2026 and started the season on November 23, 2026. Other servers follow later. No dates for them are on the pages. See REPORTED BY CPT-HEDGE (unofficial): Pre-season. Last read Dec 3, 2026.
Length: 8 weeks, labeled WK1 through WK8 on the official schedule. WK8 is the Season Summary.
Day counts on the schedule are season days (day 1 is the season's first day on that server).

Theme, from the official announcement: warzones return to the desert and pyramids of the earlier golden season. Official lines: "Warzones will return to the golden sands." "Old rivalries are about to reignite, while new battlefield rules are quietly reshaping the land." "Deep beneath the pyramids, something seems to be watching."

What is new, from the official announcement (wiki 620):
- More Alliance Skills. New skills join three returning skills. See Alliance Skills.
- Combat Plans, a new system used with Tactics Cards. See Combat Plans.
- A Desert Storm battlefield upgrade. See Desert Storm.

What returns:
- Goldust Conquest (declare war, organize the alliance, push and regroup), now with the new Alliance Skills and Combat Plans.
- Hero Awakening together with Global Expedition, for Carlie, McGregor, and Murphy.
- A Faction system (Faction Awards, then Faction Duel) and Temple Conquest as the source of Alliance Skills.
- War Merit, spent in the War Merit Shop. The shop refreshes weekly and runs WK1 through WK8.

Season currency shown on the official schedule: War Merit.

Do not describe a start date, a server batch, a reward table, or a new building. Those are not in the official posts. See Not yet confirmed.
`;

export const SEASON7_WEEKLY_SCHEDULE = `
SEASON 7 — SCHEDULE BY WEEK (official labels only)

The official calendar (wiki 623, posted 2026-10-26) spans WK1–WK8. Some content is still in development and may change. Confirm the live week in the in-game event calendar.

WK1
- Purge Action, lasting 7 days. Kill zombies for First Kill Rewards, raise Resistance, and climb rankings.
- Stronghold Conquest starts. It lasts 14 days and is labeled WK1–WK2. Occupy digging sites. Capturing higher-level sites faster pays Ranking Rewards.
- War Merit Shop opens (runs through WK8). Exchange War Merit for rewards. The shop refreshes weekly.
- Hero Awakening is highlighted. All three heroes are available to choose from; this is not limited to the highlighted weeks. See Hero Awakening.

WK2
- Stronghold Conquest continues (the 14-day event is labeled WK1–WK2).
- War Merit Shop remains open.
- The schedule does not give WK2 its own extra event name. Events that fall on season days during this part of the season are listed in the day-by-day section. Do not invent a WK2-only event.

WK3
- Worm Slayer begins and runs through WK7. Kill sandworms to finish missions and claim rewards.
- Faction Awards. Choose your Faction and lead it into a Duel to win the right to invade and fight for control of Goldust.
- Hero Awakening is highlighted again.

WK4 through WK7
- Goldust Conquest. Every Wednesday and Saturday the two Factions switch who attacks and who defends. Attackers declare war on the opposing Faction's Alliance Center. Winning secures Goldust. Official battle days: D24, D27, D31, D34, D38, D41, D45, D48.
- Worm Slayer continues through WK7.
- Hero Awakening is highlighted in WK5.
- Capitol Conquest is season day 28, described as the Capitol War on Sunday of the fourth week. See the day list.

WK8
- Season Summary. Rewards are distributed based on Alliance Goldust rankings.
- The reward list itself is not published. If asked what the rewards are, say you do not know.

Other systems run across multiple weeks and are timed by season day. Use the day list for City Clash, Return of the Dead, Global Expedition, Trade Posts, Temple Conquest, and Faction Duel. Do not move those onto a week the official schedule did not name.
`;

export const SEASON7_DAILY_SCHEDULE = `
SEASON 7 — SCHEDULE BY SEASON DAY (official day numbers only)

These are season days, not calendar dates. Do not convert them. If two events share a day, both are listed because the official schedule lists both on that day.

D3 — S7 City Clash, level 1 cities. Capture cities in this warzone.
D4 — Global Expedition Phase 1 opens (runs through D17).
D6 — S7 City Clash, level 2 cities.
D9 — Return of the Dead, mummy attack 1 of 6. Defend the Alliance Center. Rewards are paid per successful defense.
D10 — S7 City Clash, level 3 cities.
D12 — Return of the Dead, mummy attack 2 of 6.
D13 — S7 City Clash, level 4 cities.
D14 — Trade Posts level 1–2 open (first of the weekly batches).
D15 — Temple Conquest, level 1. This is how alliances gain Alliance Skills.
D16 — Return of the Dead, mummy attack 3 of 6.
D17 — S7 City Clash, level 5 cities. Global Expedition Phase 1 ends.
D18 — Global Expedition Phase 2 opens (runs through D31). Trade Posts level 3–4 open (first batch).
D19 — Return of the Dead, mummy attack 4 of 6.
D20 — S7 City Clash, level 6 cities.
D21 — Trade Posts level 1–2.
D22 — Temple Conquest, levels 1–2.
D23 — Return of the Dead, mummy attack 5 of 6.
D24 — Goldust Conquest.
D25 — Trade Posts level 3–4.
D26 — Return of the Dead, mummy attack 6 of 6. These six days (D9, D12, D16, D19, D23, D26) are the full official attack list.
D27 — Goldust Conquest.
D28 — Capitol Conquest. The schedule calls this the Capitol War on Sunday of the fourth week. Trade Posts level 1–2 also open this day.
D29 — Temple Conquest, levels 1–3.
D31 — Goldust Conquest. Global Expedition Phase 2 ends.
D32 — Global Expedition Phase 3 opens (runs through D49). Trade Posts level 3–4.
D34 — Goldust Conquest.
D35 — Trade Posts level 1–2.
D36 — Temple Conquest, levels 1–4.
D38 — Goldust Conquest.
D39 — Trade Posts level 3–4.
D41 — Goldust Conquest.
D42 — Trade Posts level 1–2.
D45 — Goldust Conquest.
D46 — Trade Posts level 3–4.
D48 — Goldust Conquest. Last Goldust battle day on the official list.
D49 — Faction Duel Battle Day, the final showdown of the Factions, to "decide the fate of the Golden Realm." Global Expedition Phase 3 ends.

City Clash level days, restated: Lv1 D3, Lv2 D6, Lv3 D10, Lv4 D13, Lv5 D17, Lv6 D20.
Trade Post level 1–2 days: D14, D21, D28, D35, D42.
Trade Post level 3–4 days: D18, D25, D32, D39, D46.
Goldust Conquest days: D24, D27, D31, D34, D38, D41, D45, D48 (weeks 4–7, every Wednesday and Saturday, sides switch each battle).
Temple Conquest: D15 level 1; D22 levels 1–2; D29 levels 1–3; D36 levels 1–4.
Global Expedition: Phase 1 D4–17, Phase 2 D18–31, Phase 3 D32–49.

Events that the schedule times by week, not by a single day, stay in the week section: Purge Action (WK1, 7 days), Stronghold Conquest (WK1–WK2, 14 days), Worm Slayer (WK3–WK7), Faction Awards (WK3), War Merit Shop (WK1–WK8), Season Summary (WK8), and the Hero Awakening highlights (WK1, WK3, WK5).
`;

export const SEASON7_HERO_AWAKENING = `
SEASON 7 — HERO AWAKENING (Carlie, McGregor, Murphy)

Official heroes: Carlie, McGregor, and Murphy.
First named in the August 3, 2026 Progression Preview (wiki 575). That preview said the listing order was not the release order, and that order and timing would be announced later.
The October 26, 2026 schedule (wiki 623) is the later announcement, and it replaces that open question: all three hero awakening options are available at the same time. The player chooses which hero to focus on.
Once the requirements are met, upgrade the chosen hero to red stars to unlock a powerful Awakened Skill.
The schedule highlights Hero Awakening in WK1, WK3, and WK5. That highlight is not a limit. The official text says all three are available together, and the player picks a focus.

What is not confirmed: shard counts, any star or Exclusive Weapon prerequisite beyond "red stars," and each hero's troop type. If asked, say you do not know. Do not copy Season 6 awakening costs onto these heroes.

Global Expedition is how Awakening Shards are earned. See Global Expedition.
`;

export const SEASON7_GLOBAL_EXPEDITION = `
SEASON 7 — GLOBAL EXPEDITION

Global Expedition returns. Official name: Global Expedition. Community posts sometimes call it World Expedition. Use Global Expedition.

All three featured heroes (Carlie, McGregor, Murphy) are available each round. Choose one to focus on.
Train the designated hero in each Global Expedition, meet the requirements, and earn that hero's Awakening Shards to advance step by step.
Official advice in the announcement: "Don't miss a single Global Expedition."

Phases, from the October 26 schedule:
- Phase 1: D4–17
- Phase 2: D18–31
- Phase 3: D32–49

Do not invent phase rewards, shard payouts, or a requirement number that is not written here.
`;

export const SEASON7_ALLIANCE_SKILLS = `
SEASON 7 — ALLIANCE SKILLS

The official announcement says more Alliance Skills are coming. New skills join three returning skills, and the timing and follow-up of how they are used matters.
Temple Conquest is the schedule's source of Alliance Skills:
- D15 — level 1
- D22 — levels 1–2
- D29 — levels 1–3
- D36 — levels 1–4
Those skills then matter in Goldust Conquest, which starts on D24.

Returning skills named on the official wiki 620 image (file revision dated 2026-10-27): Tranquil Rewind, Thunder Feathers, and Warlord Missile.

SOURCES DIFFER on one of those names. The latest official image lists Thunder Feathers. Other write-ups list Tesla Coil in that slot instead. Tell the player the sources do not agree. The latest official image says Thunder Feathers, together with Tranquil Rewind and Warlord Missile. Do not state Tesla Coil as the settled official name, and do not pretend the disagreement is not there.

The October official image names only those three returning skills. The seven temple skills reported later by cpt-hedge.com (Wormhole, Sandworm Nest, Targeted Strike, Building Maintenance, Thunder Pulse, Flame Storm, Lunar Inversion) are in REPORTED BY CPT-HEDGE (unofficial): Map. Those names are not the three on the October image. Say the sources differ. Do not invent a percentage the map section does not print.
`;

export const SEASON7_COMBAT_PLANS = `
SEASON 7 — COMBAT PLANS (new system)

Combat Plans are new in Season 7. Official description only — no plan names and no numbers have been published. If asked for a plan name, a category list, or a percentage, say you do not know.

What is confirmed:
- Choose a plan that fits your role and what the alliance needs.
- Pair the plan with Tactics Cards and the other seasonal abilities.
- The same Tactics Cards play differently under different plans.
- Which plans are available shifts with the day's activity. Development-focused options are for non-combat days. Combat-focused options are for battle days.
- The announcement also describes holding the line versus chaining offensive options. It does not name those options.

Do not present a plan name or effect from cpt-hedge.com as official. The later plan list, with unlock levels and effects, is in REPORTED BY CPT-HEDGE (unofficial): Combat Plans. Label it unofficial. Never call it confirmed.
`;

export const SEASON7_DESERT_STORM = `
SEASON 7 — DESERT STORM BATTLEFIELD CHANGES

Official announcement (wiki 620) of the Desert Storm upgrade:
- The map is more compact.
- Rallies and support are faster.
- There is a new mechanic to rescue wounded units.
- There is a battlefield achievements system.
- The roles shown are: lead the charge, garrison, move to the next objective, and rescue or reinforce.

That is the full official list. Do not add point values for rescues, and do not describe user-interface or deployment changes. Those are not in the official text. If asked for numbers, say you do not know.
`;

export const SEASON7_REWARDS = `
SEASON 7 — SEASON REWARDS

Week 8 is the Season Summary. Rewards are distributed based on Alliance Goldust rankings.
Goldust itself is won on the Goldust Conquest days (D24, D27, D31, D34, D38, D41, D45, D48), so those battles are what the ranking is built from. The schedule does not publish the ranking formula.

The official posts do not publish reward items, amounts, or rank cutoffs. cpt-hedge.com later reported tier cutoffs and shop items. Those are unofficial. See REPORTED BY CPT-HEDGE (unofficial): Rewards and War Merit. Do not call them confirmed. If a number is not in either place, say you do not know.

War Merit is the season currency shown on the official schedule. The War Merit Shop runs WK1–WK8 and refreshes weekly.
`;

export const SEASON7_OTHER_CONFIRMED = `
SEASON 7 — OTHER CONFIRMED CALENDAR FACTS

Purge Action (WK1, 7 days): kill zombies for First Kill Rewards, increase Resistance, climb rankings.
Stronghold Conquest (WK1–WK2, 14 days): occupy digging sites; capturing higher-level sites faster pays Ranking Rewards.
Return of the Dead: defend the Alliance Center against mummy attacks on D9, D12, D16, D19, D23, and D26. Rewards are paid per successful defense.
Worm Slayer (WK3–WK7): kill sandworms to complete missions and claim rewards.
S7 City Clash: capture cities in this warzone. Level 1 on D3, level 2 on D6, level 3 on D10, level 4 on D13, level 5 on D17, level 6 on D20.
Capitol Conquest: D28, "on Sunday of the fourth week."
Faction Awards: WK3. Choose a Faction and lead it into a Duel for the right to invade and fight for Goldust.
Faction Duel: D49 Battle Day. The schedule calls it the final showdown that will decide the fate of the Golden Realm.
Trade Posts open in weekly batches. Level 1–2 on D14, D21, D28, D35, D42. Level 3–4 on D18, D25, D32, D39, D46.

The August 3 preview also asked for feedback on Exclusive Weapons, Tactics Cards, and Global Expedition. It did not publish Season 7 numbers for those systems. Do not invent any.

A separate October 21, 2026 notice (wiki 621, Oct Week 4 Updates) added a Crystal Shop tab on the Shop building and a Limited Time Check-In for Oct 26–Nov 1, server time. That notice is not a Season 7 feature list. Do not describe the Crystal Shop or that check-in as part of Season 7.
`;


// ---------------------------------------------------------------------------
// REPORTED BY CPT-HEDGE (unofficial). Source: cpt-hedge.com public pages only.
// First read Nov 9, 2026. Re-read Dec 3, 2026. The Nov 26, 2026 map update and
// the post-launch guides replace the earlier "not yet reported" lines they cover.
// Buddy must label every fact below as reported by cpt-hedge.com and unofficial,
// never confirmed. If the in-game screen disagrees, the game wins.
// ---------------------------------------------------------------------------

export const SEASON7_COMMUNITY_PRESEASON = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): PRE-SEASON AND START

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. The ultimate guide says it is based on the first batch of servers and that some details may still change. If the player's game shows something different, the game wins.

- The pre-season lasts two weeks. Servers 3-164 started the pre-season on November 9, 2026.
- Those same servers started Season 7 on November 23, 2026, after that two-week pre-season. The season runs 8 weeks.
- Other servers follow later. No dates for them are on the pages. Do not invent one.
- cpt-hedge.com says day 1 of the season is a Monday, so the season-day numbers line up with in-game weekdays, and day 28 is the Sunday of week 4.
- The pre-season hub has three parts: Season VII (Grouping, Rules, and Rewards tabs), Season Boost (Pre-Season), and Season Preview.
- Season Preview is a 7-day event. A new task stage unlocks each day. Finishing a stage gives its rewards. A skipped stage still unlocks its preview the next day, but its rewards are missed.
- Players need to download the new season pack.
- Grouping and how Factions are matched are not reported. The Faction Awards sit in week 3. The ultimate guide says the warzones of the season group are expected to split into two factions ahead of Golddust Conquest, and that the details would be added once the first servers reach week 3. Those details are not in the guide.
`;

export const SEASON7_COMMUNITY_SCHEDULE = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): SCHEDULE DIFFERENCES

The October 26, 2026 wiki schedule is in the official sections above. cpt-hedge.com's later pages, read Dec 3, 2026, describe the live first-batch calendar. Where they disagree, say both and label this section unofficial. The in-game calendar wins.

Reported the same as the October schedule:
- Stronghold Conquest, days 1-14. In-game name: Digging Stronghold Clash.
- City Clash: Lv1 D3, Lv2 D6, Lv3 D10, Lv4 D13, Lv5 D17, Lv6 D20.
- Return of the Dead: D9, D12, D16, D19, D23, D26. cpt-hedge.com says those are Tuesdays and Fridays.
- Global Expedition: phase 1 D4-17 (14 days), phase 2 D18-31 (14 days), phase 3 D32-49 (18 days).
- Trade Posts: levels 1-2 on D14, D21, D28, D35, D42. Levels 3-4 on D18, D25, D32, D39, D46.
- Capitol Conquest on D28.
- Golddust Conquest: D24, D27, D31, D34, D38, D41, D45, D48.
- Faction Duel on D49.
- War Merit Shop, weeks 1-8.
- Hero Awakening highlighted in weeks 1, 3, and 5. cpt-hedge.com also says all three awakenings open on day 4.

Reported differently from the October wiki image:
- Purge Action: the October schedule says a 7-day week-1 event. cpt-hedge.com's calendar says days 1-9. The purge guide says the official schedule lists it as a week-1 event, but the in-game timer keeps it open until the end of day 9.
- Temple Conquest: the October image says D15 level 1, D22 levels 1-2, D29 levels 1-3, D36 levels 1-4. cpt-hedge.com says Lv1-2 on day 15, Lv1-4 on day 22, Lv1-6 on day 29, and all Lv1-7 on day 36. See the map section for which temple that is.
- Sandworm Crisis is days 1-14. Worm Slayer then runs weeks 3-7. The October schedule named only Worm Slayer for weeks 3-7.
- Season Summary: a mid-season settlement at the end of day 28, plus the final settlement in week 8. The October schedule named only the week-8 summary.

Week shape reported by the ultimate guide:
- Week 1: Purge Action, Stronghold Conquest, Sandworm Crisis, City Clash Lv1 on day 3 and Lv2 on day 6, Hero Awakening, Global Expedition phase 1 from day 4, War Merit Shop, Combat Lab.
- Week 2: Return of the Dead on days 9 and 12. City Clash Lv3 on day 10 and Lv4 on day 13. First Lv1-2 Trade Posts on day 14. Purge Action ends after day 9. Stronghold Conquest and Sandworm Crisis end after day 14.
- Week 3: Factions expected. Temple Conquest Lv1-2 on day 15. Worm Slayer replaces Sandworm Crisis. Second Hero Awakening week. Hero Promotion opens and stays to the end of the season. City Clash Lv5 on day 17 and Lv6 on day 20. Return of the Dead on days 16 and 19. Trade Posts Lv3-4 on day 18 and Lv1-2 on day 21. Global Expedition phase 2 opens on day 18.
- Week 4: Golddust Conquest on days 24 and 27. Temples through Lv4 on day 22. Return of the Dead on days 23 and 26. Capitol Conquest and the mid-season settlement at the end of day 28.
- Week 5: Golddust Conquest on days 31 and 34. Temples through Lv6 on day 29. Third Hero Awakening week. Global Expedition phase 3 from day 32 through day 49. Build an Oasis phase 2 starts.
- Week 6: Golddust Conquest on days 38 and 41. All temples, including Lv7, on day 36.
- Week 7: Golddust Conquest on days 45 and 48. Last Lv3-4 Trade Posts on day 46. Faction Duel on day 49.
- Week 8: rewards from Alliance Gold Dust rankings, the Faction Gold Dust ranking, and Faction War Rank.
`;

export const SEASON7_COMMUNITY_BOOSTS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): SEASON BOOSTS

Reported by cpt-hedge.com from the in-game pre-season screens, and restated in the ultimate guide. Unofficial. Never call it confirmed. The boosts unlock progressively as the season advances.

Meow-lody (base skin, returns from Season 3). The first-look page says staff confirmed it as the Season 7 base skin, the same base as Season 3. That report is unofficial. Never call it confirmed. If the commander still has it from Season 3, cpt-hedge.com says they are already set.
- Mummy Attack +5% (Holding In Stock Attributes).
- Unlocks the Summon Protector base skill (Holding In Stock Attributes). Its effect is not reported. cpt-hedge.com guesses it ties into Desert Protectors. That guess is not a fact. Do not describe an effect.
- When someone Likes the base, the commander who liked it gets a Desert Gift (1 claim per commander for the same base).

Warrior's Monument (decoration)
- Raises the chance of an S7 Gift Chest from Rallies: 1% at first, +1% per level, up to 5%.
- Comes from Taylor, a paid survivor.

Hospital Enhanced
- PvP unit death reduction +25% during the season. Applies automatically. It also tracks the total number of unit deaths reduced over the season.

Hero buffs during the season
- Murphy, Carlie, and McGregor each reduce Damage Taken from Monsters by 5%.
`;

export const SEASON7_COMMUNITY_RULES = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): SEASON RULES

Reported by cpt-hedge.com. Unofficial. Never call it confirmed.

Story: Captain Jones of the Scarlet Legion touched the Golden Necklace and became the vessel for a Pharaoh who slept for a thousand years. The Army of the Dead stirs, and the Golden Tribe, guardians of the Sacred Land, blame outsiders. Carlie and her vanguard head to the ruins. The ultimate guide shortens it to: the Pharaoh has returned through Captain Jones's body.

Gold Dust
- Produced over time in captured Cities. That is what the alliance ranking, the faction ranking, and almost all season rewards are built from.
- Capturing Cities turns sand into greenery (Build an Oasis). See that section.

Alliance Center
- REPORTED BY CPT-HEDGE (unofficial), Dec 8, 2026 guide. Built on day 2. Requires 20 members and 1.5B alliance power (Season 3 was 600M). R4 or R5 places it. Members garrison the build spot.
- Levels 1–20 follow Gold Dust held. There is no upgrade button. It starts at level 1. Level drops if Gold Dust is lost. Level 20 needs 3,165,000 Gold Dust. Production is 120 Gold Dust per level (2,400 at level 20). Durability 200,000. Garrison limit 100, including side buildings and Relocation Spots. Territory buffs: +250 durability damage and +10% march speed. Bases inside the territory cannot be blasted away by Large Sandworms. Lone commanders are more vulnerable. Keep the base inside Alliance Center range.
- Side buildings, one level each: level 5 Mithril Plant (27,000 Mithril per hour), level 10 War Merit Warehouse (90 War Merit per hour), level 15 Sacred Water Hut (8,640 Sacred Water per hour), level 20 Obelisk (6 Protector Horns per hour). The full Gold Dust table is in the Alliance Center section.

Desert Protectors
- REPORTED BY CPT-HEDGE (unofficial), Dec 10, 2026 guide. When troops die, a portion converts into Desert Protectors automatically. No ally help. The Pyramid decoration does not add conversion. The conversion percent is not published. Converted Protectors wait in the bubble above the Protector's Field. Tap the bubble to move them into the Field, up to its capacity. Protector Horns still grant Protectors instantly.
- Skills follow Protectors stationed in the base, and each tier keeps the skills below it. 500: Power of Adaptation, squads carrying Protectors get +250 Curse Resistance for the Protectors. 750: Giant Protector, +25% Protector Attack. 1,000: Blue Flame Spell, winning an attack on a base with Protectors sets it on fire with blue flames that cannot be put out. 1,250: Protector Rally, 1-minute rallies for squads carrying Protectors, with 3x march speed. Sending a large batch out can drop the base below a tier.
- Protector's Field has 30 levels. Capacity is 850 at level 1 and 2,600 at level 30. From level 11 it also gives +1% Protector HP, Attack, and Defense per level, up to +20% at level 30. The Altar is removed. Those boosts replace it, and they cap at +20% instead of the Season 3 Altar's +25%. Level 5 (1,250) is enough for every skill. The full level table is in the Desert Protectors section.
- Once they march, they are used up in the fight. They vanish at season end.

Sandworms
- They react to the noise of frequent battles. The worm guide calls that shock waves: alliance fights fill a shock-wave bar, and the commander who triggers the last shock wave attracts a sandworm. After it is defeated, that commander gets a bonus discovery reward by mail. Leaving the alliance stops shock-wave buildup.
- Small Sandworm: encircles bases near the noise. Those bases cannot send troops for a while. Rally marches already on the way can continue. A teleport escapes, but the sandworm flees and its rewards are lost. cpt-hedge.com says it is usually better to have the alliance kill it.
- Large Sandworm: appears as the event goes on. It blasts away the base that made the noise, unless the base is inside Alliance Center range.
- Giant Sandworm: ignores normal sounds. It can be found with a Trap Landmine, which unlocks on day 15. The War Merit Shop sells a Trap Landmine Refill from week 3 (1,000 War Merit, weekly limit 5, season max 25). Where the first landmines come from is not stated.
- The Dec 8 vs-Season-3 guide says sandworm chests give War Merit with a daily limit per type, and the first kill of the day gives 1,000 War Merit.
- Defeating Sandworms gives Sandworm Scales, exchanged at the Desert Bazaar.
- Sandworm Crisis is days 1-14. Two daily missions: deal damage to sandworms once (200 War Merit) and participate in a kill once (200 War Merit). The ultimate guide says that is 400 War Merit a day. One-time goals pay 300, then 500 War Merit at later milestones (damage counts, kill counts, total damage 100M and 500M, single-attack damage 1M and 5M). Worm Slayer is weeks 3-7.
`;

export const SEASON7_COMMUNITY_RESOURCES = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): RESOURCES AND BUILDINGS

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. The Dec 17, 2026 building pages and the Dec 6–8 guides agree that Blessing Fountains produce Sacred Water and are upgraded with Mithril. They still disagree on the Protector's Field cost (pre-season text says Sacred Water and Mithril; the building page says Food, Mithril, and Stone) and on the Curse Research Lab stat name (guides say Curse Resistance; the building-page column says Virus Resistance). Say so when those two come up. Do not pick a winner on the name or the Protector's Field cost.

Resources
- Sacred Water: builds and upgrades season buildings, mainly the Curse Research Lab.
- Mithril: the season guides say it builds and upgrades season buildings such as the Blessing Fountain. Strongholds produce it.
- Power Cell: upgrades the Combat Lab.
- Gold Dust is the ranking resource, produced by cities. It is not a construction resource.
- Unused Sacred Water, Mithril, and Power Cells convert into Profession EXP at season end. Season buildings are dismantled at season end. Desert Protectors also disappear.

Curse Research Lab (Sacred Water). Unlocks at headquarters level 10. Levels 1-30. The season guides call its stat Curse Resistance. The building page's column header says Virus Resistance. Same column. The full Sacred Water cost and that column are in the buildings section.
- Level 5 is required for the mid-season settlement rewards.
- Level 20 is required for the faction ranking rewards.
- The Weekly Pass adds +250 Curse Resistance and an extra Blessing Fountain.
- Desert Bosses are heavily cursed. Stronghold boss resistance reported by the stronghold guide: Lv1 5,000, Lv2 8,750, Lv3 10,000, Lv4 12,000, Lv5 14,250, Lv6 15,250. Boss levels on those strongholds: 80, 90, 100, 110, 120, 130. Match resistance before the attack. cpt-hedge.com points at its Virus Resistance calculator with Season 7 selected for the damage loss. This module does not include that calculator's formula. If asked for the damage-loss percent, say you do not know.

Blessing Fountain. The Dec 17 building page says it produces Sacred Water and is upgraded with Mithril. Four fountains, each unlocked when the previous one reaches level 10, plus one more from the Weekly Pass. Levels 1-30. Hourly output is 720 Sacred Water times the fountain's level (720 at level 1, 7,200 at level 10, 21,600 at level 30). Max production time on every listed row is 1 day. The Day 1 guide says bring every fountain to level 10 before pushing any of them past 10, and collect stored production after the upgrade, not before. Per-level Mithril costs are in the buildings section.

Protector's Field. The pre-season rules text says it costs Sacred Water and Mithril. The building page says Food, Mithril, and Stone, unlocks at headquarters level 10, levels 1-30. Say the two pages disagree on the cost. The Dec 10, 2026 Desert Protectors guide states the capacity and the boosts as percents: 850 at level 1 through 2,600 at level 30, and from level 11 +1% Protector HP, Attack, and Defense per level up to +20% at level 30. The full table is in the Desert Protectors section. The Altar is removed.

Combat Lab. See Combat Plans. Headquarters level 25. Upgraded with Power Cells. Levels 1-20. The building page's level-20 row: Power Cell cost 150 for that level, Compute Power storage 480, daily recovery 210, daily usage cap 250, 5-star plans.

Troop bases, each levels 1-30, upgraded with Sacred Water, and each requires Curse Research Lab level 30. The Tank, Air Force, and Missile Vehicle pages use the same cost and time rows. The boost column is labeled Boost Tank Hero Damage, Boost Aircraft Hero Damage, or Boost Missile Vehicle Hero Damage. The page does not say whether that number is a percent. Do not call it a percent. Level 1 is 0.5 and level 30 is 15, stepping by 0.5. The shared cost table is in the buildings section.

The season notes recommend prioritizing Season Specializations within the profession early.
`;

export const SEASON7_COMMUNITY_COMBAT_PLANS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): COMBAT PLANS

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. Some translations call the system Operational Strategy.

The first-look page previewed three plans: Sandworm Bomb, Call for Help, and Mummy Army, in categories Development, Support, and Attack. The later Combat Lab guide is the full list. It does not use the names Call for Help or Mummy Army. It lists United Bastion and Guardian Army instead, plus Sandworm Bomb. Do not tell the player those preview names and the later names are the same system entry unless they ask, and if they ask, say the preview names are not in the later list.

How it works, from the Combat Lab guide:
- The Combat Lab offers a fresh random set of plans every day at 00:00 server time. The system recommends plans for that day's play. Unused plans are replaced at the next refresh and do not carry over.
- Categories: Development (Farm), Support, and Offense (Attack). The ultimate-guide FAQ also says Farm, Attack, and Support.
- Using a plan costs Compute Power. Plans available at the start cost 50. Compute Power recovers daily and unused Compute Power carries over, up to the storage cap. At Combat Lab level 1 the storage cap is 240, daily recovery is 150, and the daily usage cap is 150. The daily usage cap does not carry over. Use it every day or the recovery is wasted once storage is full.
- Each plan can be used once per day. You cannot reactivate a plan while its previous effect is still running. Effects that span days stay active until they expire.
- One Support plan and one Offense plan can be active at the same time. A new plan of the same type replaces the previous one.
- From Combat Lab level 3, Targeted Swap replaces one unused plan with any unlocked plan that did not appear today, once per day.
- Star levels follow the lab, and every unlocked plan uses that star. Power Cells in total, if the only source is the 50 from the daily visitor: 1 star at lab level 1 (25 cells, day 1), 2 stars at level 6 (256, around day 6), 3 stars at level 10 (561, around day 12), 4 stars at level 15 (1,097, around day 22), 5 stars at level 20 (1,772, around day 36). A missed visitor day pushes the next star back.
- Most plans add a quarter of the 1-star value per star, so 5 stars is double 1 star. Duration and the number of uses do not change. Every plan pays 300 War Merit at any star, doubled on War Merit Surge days. Four plans do not scale: Temporary Resistance Boost (always +250), Precision Strike, Transposition, and Guardian Army. Where the guide prints a step that is not an even quarter, the five star values are listed below.

Plans, lab level, and stars 1 through 5. Dec 1, 2026 Combat Lab guide. Protector Supplies unlocks at lab level 4, not level 1.
- Lv1 Season Resource Supply: 30,000 / 37,500 / 45,000 / 52,500 / 60,000 Mithril.
- Lv1 Sacred Water Supply: for 60 minutes, the next 5 Mummy victories each give 6,000 / 7,500 / 9,000 / 10,500 / 12,000 extra Sacred Water. Five wins are 30,000 at 1 star and 60,000 at 5 stars.
- Lv1 Temporary Resistance Boost: for 60 minutes, all squads gain 250 temporary Resistance. No scaling.
- Lv3 Bounty Squad: for 60 minutes, the next victorious Doom Elite rally gives +200 / +250 / +300 / +350 / +400 Diamonds to every participant who fights, up to 5 times per player per day.
- Lv4 Protector Supplies: 50 / 60 / 75 / 85 / 100 Protector Horns.
- Lv6 Defense Counterstrike: for 3 minutes, your own base defense troops gain 15% / 18.75% / 22.5% / 26.25% / 30% Morale. Not allied garrisons.
- Lv6 Garrisoned Troops: for 5 minutes, the selected squad gains 20% / 25% / 30% / 35% / 40% Morale in its next 3 garrison battles against squads within 30% of your power.
- Lv7 Intercity Trade Supplies: trucks and Trade Contracts are 1 and 5 / 1 and 6 / 2 and 8 / 2 and 9 / 2 and 10.
- Lv7 Training Speed-up Supplies: 20 / 25 / 30 / 35 / 40 of the 1-hour training speed-ups.
- Lv8 Radar Supplies: 10 / 12 / 15 / 18 / 20 Radar Task attempts.
- Lv9 Building / Research Speed-up Supplies: 20 / 25 / 30 / 35 / 40 of the 1-hour building or research speed-ups. The star table lists those two tracks separately with the same counts.
- Lv10 Arms Race Point Supplies: 30,000 / 37,500 / 45,000 / 52,500 / 60,000 points on the current phase.
- Lv11 Preemptive Strike: for 5 minutes, the next 3 attacks on neutral buildings or Alliance Centers get +20% / +25% / +30% / +35% / +40% counter effect against enemy squads within 30% of your power.
- Lv11 Combat First Aid: for 10 minutes, the selected squad's Death Rate is reduced by 10% / 12.5% / 15% / 17.5% / 20% in its first 5 battles against players.
- Lv12 Targeted Blast: for 5 minutes, defeating 5 player squads in a row in a single march on a base or Alliance Center deals 1,000 / 1,250 / 1,500 / 1,750 / 2,000 bonus durability damage, up to 3 times, not in rallies.
- Lv12 Trench Warfare: for 10 minutes, in the next 3 victorious defense battles at a neutral building or Alliance Center, 30% / 38% / 45% / 53% / 60% of injured, wounded, and killed units revive immediately.
- Lv12 Oasis Raid: instantly greenify an 11 by 11 desert area where artifacts can be found, only on land that can be greenified, and get 4 / 5 / 6 / 7 / 8 items of 50 Stamina.
- Lv13 Precision Strike: for 10 minutes, the next 5 attacks on neutral buildings or Alliance Centers prioritize enemy squads up to 30% weaker than yours. No scaling.
- Lv13 Demolition Expert: for 10 minutes, extra ruin durability damage is 1,000 / 1,250 / 1,500 / 1,750 / 2,000, and allies who teleport onto the cleared territory gain 0.5% / 1% / 1.5% / 2% / 2.5% Hero Attack for 5 minutes.
- Lv13 Bug Hunt: instantly kill 1 Large or Giant Sandworm and get 4 / 5 / 6 / 7 / 8 UR Resource Choice Chests.
- Lv14 Prisoner Camp: for 15 minutes, 10% / 13% / 15% / 18% / 20% of enemy level-9-or-higher units and Protectors killed in the next 5 attacks become captives. Daily cap 500 / 625 / 750 / 875 / 1,000 per player. You keep 30% and the rest is split over 5 nearby allies. A battle has to yield at least 30 captives or it does not spend an attempt. Captives match the highest unit level the receiving player can train.
- Lv14 Siege Specialist: for 5 minutes, +500 durability damage and enemy bases below 4,000 durability are blasted away at every star. Morale on the first 3 attacks against burning bases is 5% / 6.25% / 7.5% / 8.75% / 10%.
- Lv14 Secret Task Supplies: tasks and Secret Orders are 2 and 4 / 2 and 5 / 3 and 6 / 3 and 7 / 4 and 8.
- Lv16 United Bastion: for 3 minutes, each allied squad garrisoned in your base restores 10 / 12 / 15 / 17 / 20 durability per second, up to 5 squads. Five squads at 5 stars restore 100 per second.
- Lv16 Golden Sandworm's Bounty: after 10 Radar rewards that day, summon a Golden Sandworm. 85% chance of a Small Sandworm you solo, 15% chance of a Large Sandworm that needs a rally. The chest can be claimed 20 times. Up to 5 Golden Sandworm chest claims per player per day. Solo Diamonds and Diamonds per chest claim: 400 and 200 / 500 and 250 / 600 and 300 / 700 and 350 / 800 and 400.
- Lv17 Sandworm Bomb: plant it on your own base or an alliance base within 6 tiles. If it is not disarmed within 3 minutes, it deals 1,000 / 1,250 / 1,500 / 1,750 / 2,000 durability damage to every enemy base within 3 tiles. Disarm only by blasting away or teleporting that base. Bases hit in the last 10 minutes are unaffected by a new bomb.
- Lv17 Diamond Bounty: 400-1,000 / 500-1,250 / 600-1,500 / 700-1,750 / 800-2,000 Diamonds. Above 800 at 1 star, or 1,600 at 5 stars, you also get a Lucky Gift of 2,000 to 4,000 Diamonds to share.
- Lv18 Bugle Call: for 5 minutes, defeating 5 player squads in a row while attacking a neutral building or Alliance Center gives you and all attacking allies +1% / +1.25% / +1.5% / +1.75% / +2% Morale for 5 minutes.
- Lv18 Temporary Protector Boost: for 5 minutes, the next 3 uses of Guardian troops get +5% / +6.25% / +7.5% / +8.75% / +10% Morale.
- Lv19 Transposition: send a base-swap request to an alliance member. If accepted within 120 seconds, the bases swap. No scaling.
- Lv19 Emergency Recovery: heal 3,000 / 3,750 / 4,500 / 5,250 / 6,000 wounded troops in the hospital.
- Lv20 Guardian Army: for 5 minutes, a squad that falls while attacking a building forms a Guardian Army that merges with allies and launches a rally after 30 seconds. No scaling.

Role notes from the same guide: Development plans (resource supplies, Bounty Squad, speed-ups, Radar, Arms Race, Oasis Raid, Bug Hunt, Diamond Bounty) for growth. Temporary Resistance Boost before a new Purge Action zombie level or a tough Desert Boss. Garrisoned Troops and Trench Warfare for Return of the Dead and for defending an Alliance Center in Golddust Conquest. United Bastion and Defense Counterstrike when your own base is attacked. Emergency Recovery after a big fight. Preemptive Strike, Precision Strike, and Bugle Call for City Clash and Capitol Conquest. Targeted Blast, Siege Specialist, Sandworm Bomb, and Guardian Army for enemy bases and Alliance Centers in Golddust Conquest. Combat First Aid to cut unit deaths in PvP sieges.
`;

export const SEASON7_COMMUNITY_MAP = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): MAP

cpt-hedge.com's map guide. Unofficial. Never call it confirmed. The page says it was updated November 26, 2026 with city names, city buffs, temple levels, and Mithril production, and that those match the official map data. Still label this section unofficial. An earlier reading of the pre-release map image on the same site had different temple levels (Starshimmer as a level-1 type, Moonlight as level 4). The November 26 update replaces that reading. Use the levels below.

- Not the 8-warzone combined map of Seasons 5 and 6. A square desert map like Season 3.
- Center: the level-7 Great Pyramid. It grants +10% march speed to its holder. It does not count toward a capture limit.
- 144 buildings in a 12 by 12 grid around the Great Pyramid. The map is point-symmetric.
- Cities: 100. They keep the Season 3 names and sit on the same spots as Season 3 cities of the same level. Lv1 Village, 32, outer ring. Lv2 Altar, 24. Lv3 Town, 16. Lv4 Temple of the Sun, 16. The Temple of the Sun is a city, not one of the new temples. Lv5 Ancient Tombs, 8. Lv6 Square of Judgement, 4, directly around the Great Pyramid.
- Strongholds: levels rise from Lv1 at the edge to Lv6 around the Great Pyramid, same rings as Season 3.
- Temples: 30, seven types. Levels do not match the city ring they sit in.
  - Lv1 Starlit Temple, 8, near the corners. The page says the level-1 Starshimmer Temple is called Starlit Temple in-game. Alliance Skill: Wormhole. Opens a wormhole so members can move to a designated area for rallies or relocation.
  - Lv2 Sandworm Temple, 8, near the corners. Sandworm Nest. Summons a nest that keeps sending sandworms at nearby enemy bases and leaves Contaminated Land that breaks shields.
  - Lv3 Tempest Temple, 4. Targeted Strike. Marks a map building and gives members a temporary troop boost when they attack it.
  - Lv4 Fountain Temple, 4. Building Maintenance. Puts an allied Alliance Center into Maintenance so its durability restores over time.
  - Lv5 Lightning Temple, 2. Thunder Pulse. After relocating to the designated area, repeatedly strikes nearby enemy bases with lightning.
  - Lv6 Inferno Temple, 2. Flame Storm. A fireball at a designated area that can displace bases, create Contaminated Land, and damage Alliance Centers.
  - Lv7 Moonlight Temple, 2, closest temples to the Great Pyramid. Lunar Inversion. Instantly refreshes one Alliance Skill that is on cooldown.
- An alliance cannot own a Sandworm Temple and an Inferno Temple at the same time.
- These seven skill names are not the three returning names on the October 27 official image (Tranquil Rewind, Thunder Feathers, Warlord Missile). Say the sources do not list the same names. The ultimate guide still mentions Warlord Missiles as something that scores Conquest contribution points. Do not drop either report.
- Trade Posts: 10, on the top-left to bottom-right diagonal. Lv1: 4, in those two corners. Lv2, Lv3, and Lv4: 2 each, closer to the pyramid. Alliances cannot own them. Season 3 had 20 trade posts. Season 7 has 10.
- Consoles: 4, in the top-right and bottom-left corners. Alliances cannot own them. cpt-hedge.com says they are most likely the Season 6 mini-game buildings and that this is not confirmed.
- Capture limits: 8 cities, 8 Digging Strongholds, and 3 temples. Temples do not count toward the city limit. The Great Pyramid, Trade Posts, and Consoles do not count toward those limits.
- Production per hour: stronghold Mithril Lv1 300, Lv2 360, Lv3 420, Lv4 480, Lv5 540, Lv6 600. City Gold Dust Lv1 100, Lv2 200, Lv3 300, Lv4 400, Lv5 500, Lv6 600.
- Stronghold buff: coin output, +1% per level.
- City buffs: Lv1, Lv3, and Lv5 boost food or iron output. Lv2 and Lv4 boost coin output or gathering speed. The four Lv6 Squares of Judgement are +5% training speed, +10% healing speed, +20% construction speed, and +20% research speed. cpt-hedge.com does not say which Square has which of those four.
- A city or stronghold buff applies only once that building's own area reaches 80% greenification. That 80% is per area, not server-wide.
`;

export const SEASON7_COMMUNITY_EVENTS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): EVENTS

Reported by cpt-hedge.com. Unofficial. Never call it confirmed.

Digging Stronghold Clash (Stronghold Conquest), days 1-14.
- Capture by defeating the Desert Boss on the stronghold. Rank is the highest level captured, earliest time wins a tie. Settled daily, rewards by mail.
- An alliance with no stronghold and no city must take a level-1 Digging Stronghold before it can expand. Territory connects, diagonals count, and you declare only on buildings that connect.
- Nothing else opens for the alliance until it owns one stronghold.

City Clash.
- R5 and R4 declare once territory connects, diagonals included. One city target at a time. Abandoning a city and declaring it again has a waiting period. The page does not give the length of that wait.
- During sieges, troops are affected by curses. A portion of units dies outright instead of going to the hospital. Each city shows its own ratio. The page does not print those ratios.
- First capture of a level-3 Town includes 2,000 War Merit for participants, plus recruitment tickets, Sacred Water, and speed-ups. The alliance also gets 20 Alliance Loot chests for a level-3 Town, which R5 or R4 hands out. Do not copy that 2,000 or that 20 onto other city levels.
- A freshly captured city, and a city taken from you, enters protection. Abandoning a city does not reset that countdown. The page does not give the length.
- There is a daily limit on city captures and a separate daily limit on stronghold captures. The numbers are in-game under Alliance, Alliance Cities. They are not printed.
- Siege contribution: 1,000 points for defeating a neutral city's default garrison, and 1 point per point of durability taken off a neutral city.
- The first captured city unlocks greening and turns the Contaminated Land around that city green.
- With 8 cities per alliance and only 12 cities at level 5 and level 6, the top alliances need to agree who goes where.

Return of the Dead. Desert Bosses under Dr. Nier attack the Alliance Center, 30 waves each attack.
- Each wave defended pays the members. A breakthrough damages the Alliance Center, and later waves still pay until durability hits 0 and it becomes ruins. No Alliance Center, or one already in ruins, when the warning goes out means the defense fails and there are no rewards.
- You can relocate the Alliance Center during the attack. The enemy keeps targeting it.
- Regular wave: 150 War Merit, five 1-minute construction speed-ups, five 1-minute training speed-ups, ten 1-minute healing speed-ups, and ten 6K coin items.
- Every fifth wave: 1,200 War Merit, one 5-minute healing speed-up, 1 recruitment ticket (2 on wave 30), three times 100 Diamonds, and three times 10 Stamina.
- All 30 waves: 10,800 War Merit and 1,800 Diamonds per attack, plus the speed-ups.

Build an Oasis, the whole season. Greenify sand that touches existing green land by sending a Recon Plane. Moving diagonally covers more ground for the stamina.
- Phase 1, weeks 1-4: only land around captured cities. Strongholds, Trade Posts, temples, mini-games, and the Capitol cannot be greenified yet.
- Phase 2, weeks 5-8: every region, from level 1 up through cities, strongholds, Trade Posts, temples, mini-games, and the level-7 Capitol. A level needs 80% greenification across the server before the next level unlocks. Commanders can greenify across all 8 warzones in the season group. Areas with Cannons and Missile Factories cannot be greenified.
- A region counts toward warzone progress only at 80%. Pushing it past 80% does not add more progress.
- Desert Artifacts are hidden at random this season. There is no artifact map. Season 3 had fixed spots and 10 per region. Dec 1 Build an Oasis guide, artifacts per region, then city/temple/other regions, stronghold regions, and the total:
  Lv1: 8. 48 regions (384) and 48 stronghold regions (384). Total 768.
  Lv2: 9. 34 (306) and 40 (360). Total 666.
  Lv3: 10. 22 (220) and 32 (320). Total 540.
  Lv4: 11. 22 (242) and 24 (264). Total 506.
  Lv5: 12, or 13 in a Lightning Temple. 10 (122) and 16 (192). Total 314.
  Lv6: 13, or 12 in an Inferno Temple. 6 (76) and 8 (104). Total 180.
  Lv7: 15. 3 regions (45), the two Moonlight Temples and the Great Pyramid. No stronghold row. Total 45.
  Grand total: 145 city/temple/other regions (1,395 artifacts), 168 stronghold regions (1,624), 3,019 artifacts. Cannon and Missile Factory areas around the Great Pyramid cannot be greenified, so their artifacts are left out. Strongholds can only be greenified from phase 2 (week 5).
- The first commander to reveal an artifact gets a Discovery Reward by mail. The first Recon Plane onto the artifact is a Golden Chest. A base, mine, or structure on the tile can hide it.
- A weekly greenification ranking settles every Monday at 00:00 server time.

Desert Treasure, the whole season. Same dig as Season 3. Break bricks in a Desert Vault with Archaeologist Hammers, one hammer per brick. Uncover every relic to claim the chest. New vaults unlock over time.
- A visitor brings hammers every day.
- From week 2 the War Merit Shop sells up to 20 hammers a week at 500 War Merit each. Unused weekly stock carries over. A Desert Compass is 2,000 War Merit, 1 per week. In Season 3 the compass revealed an extra alliance vault. The page does not say Season 7's compass does that. Do not state that it does.
- Alliance vaults: each member breaks 1 block. Each uncovered relic pays a reward.

Hero Promotion. No new hero this season. From week 3 (day 15) until the season ends, a commander can promote any earlier-season hero they have not promoted: Mason, Violet, Scarlett, Sarah, Venom, or Braz.
- Requirements match earlier seasons: the SSR hero at 5 stars, and one UR Hero Badge. No level requirement. Use the first two weeks to get the hero to 5 stars.
- Season 7 does not give a free UR Hero Badge. Badges left from earlier seasons can be used. The seasonal store sells at most 1 badge per season.
- After promotion the hero drops from 5 stars to 3 stars, skills reset to level 1, hero level stays, and the four skills become the UR skills. Skill Medals come back by mail. Wall of Honor shards come back as that hero's SSR shards. Shards spent going from 0 to 5 stars are not returned. Getting from 3 stars back to 5 costs 1,600 SSR shards (the hero's own or SSR universal). A level-160 Wall of Honor returns enough shards to go straight back to 5 stars.
- cpt-hedge.com says most promoted SSR heroes will not make a main squad by Season 7. It names Scarlett in a Tank squad with Adam, and Sarah in an Aircraft squad, as the two earlier exceptions, and says both mattered more in their own seasons. A promoted hero fits a 4th squad if that squad is unlocked.
- Because medals and Wall of Honor shards are refunded, spending them before the promotion and again after scores the hero day (Thursday) twice.

Alliance Contribution Ranking. Four tabs, each with daily, weekly, and season rankings.
- Exploration: greenifying, uncovering ruins, helping allies, trapping and killing sandworms. Uncovering a ruin by greenifying is 100,000 points.
- Siege: stronghold monsters and bosses, neutral cities, and Trade Posts.
- Conquest: damage to enemy faction buildings and bases, Warlord Missiles, and the mummy army.
- Enemy Kill: killing units from the enemy faction.

Trade Posts. The trade-post guide says the Shadow Base profession skill gives an Advanced Teleporter. In another warzone, teleporting home leaves a Shadow Base you can return to. That Shadow Base can be attacked during the Trade War. The page does not give the profession level for Shadow Base.

Global Expedition. In-game rounds are Global Expedition S7-1, S7-2, and S7-3. World Expedition is another translation of the same mode. Three rounds: days 4-17, 18-31, and 32-49. Each round is 14 days. Points stop when the round ends. 1 point per cleared stage, Challenge or Auto Challenge. Four areas unlock on days 1, 3, 5, and 7 of the round and stay open until the round ends. All three heroes (Carlie, McGregor, Murphy) are available every round. Pick one and stay with it. Non-Core Tactics Card upgrade level adds the expedition bonus. Auto Challenge keeps going until a loss. The guide's example cleared 760 stages in one Auto Challenge from stage 1 of Area 1 in the first round.
Area buffs change every round. The only buff printed so far is S7-1 Area 1: for the first 10 seconds, all heroes on both sides get +10% Attack. When that ends, all heroes take energy damage equal to 30% of the HP they have lost. The guide says the other area buffs will be added as those areas unlock. Do not invent them. The Season 7 shard payout table is not in the guide. Do not copy Season 6 shard numbers.
`;

export const SEASON7_COMMUNITY_AWAKENING = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): HERO AWAKENING DETAIL

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. The official sections above say red stars unlock the Awakened Skill and do not give shard counts. This section is the later cpt-hedge.com account. Say it is unofficial.

All three open on day 4. The player picks the order. The other two stay available all season. The Awakening Swap opens on day 29. Swap rules for Season 7 are not in the guide.

Unlock, the same three requirements for each hero: 5 stars, Exclusive Weapon level 20 or above, and 50 of that hero's Awakening Shards.

Awakening Boost is a 7-day login. The chests are Hero Awakening Shard Choice Chest II, and each chest is one shard for Carlie, McGregor, or Murphy. Days: day 1 gets 5, day 2 gets three 1K Diamond packs, day 3 gets 5, day 4 gets 24 of the 1-hour speed-ups, day 5 gets 5, day 6 gets 24 of the 1-hour speed-ups, day 7 gets 10. That is 25 choice chests. Put them all into the hero you finish first.
The War Merit Shop sells an item with the same chest name. Those shop chests are Season 6 shards: Kimberly, DVA, and Tesla. Not Carlie, McGregor, or Murphy. Say that before anyone opens one.

Other shards: Global Expedition, and Universal Awakening Shards. The S7: Legend Returns and S7: Weapons of Legends recruitment banners include new Exclusive Weapon shards. cpt-hedge.com says to keep some recruitment tickets for the season. It does not give the rates.

Troop types: Carlie Aircraft, McGregor Missile, Murphy Tank.
All three Awakened Skills are defensive. Each skill is used once per battle, and its cooldown is not reduced by skill-cooldown reduction. Each replaces that hero's Expertise skill (Super Sensing) and inherits its effects. The numbers below are at skill level 40. Stars raise the level cap: 1 star caps the skill at level 20, 5 stars at level 40. Upgraded with Skill Medals.

Carlie, Dawnbound Pact, a Debuffs skill. At the start of battle, summons Support Pebble, reducing Physical Damage taken by all allies by 12.00% for 12 seconds. Cooldown 0.2 seconds.
- 1 star: also summons Defense Pebble. While it is out, Carlie reduces the Physical Damage she takes by 20% for 12 seconds.
- 2 stars: Support Pebble lasts 4 seconds longer.
- 3 stars: summons Cooperative Pebble to follow an allied hero. It follows the highest-Attack Aircraft hero for 20 seconds, inherits Carlie's Attack, hits for 100% damage, and that hero is immune to Overwhelm while it is active. Faster attack speed makes it attack more often.
- 4 stars: Support Pebble lasts another 4 seconds.
- 5 stars: each Pebble summoned increases Attack Speed of your highest-Attack Aircraft hero by 10% for 10 seconds.
cpt-hedge.com says most of her value is at 3 stars and above, so an Aircraft squad should plan shards for stars, not just the unlock. Finish one hero before starting the next.

McGregor, Pinning Fire, an Energy Damage skill. Inflicts Tactics Taunt on the highest-Attack enemy hero and gains 25.00% Tactics Damage Reduction for 5 seconds. Cooldown 8 seconds. Tactics Taunt makes that enemy hero aim their Tactics skill at McGregor.
- 1 star: after the skill, reduces Auto Attack Damage taken by 10% for 10 seconds.
- 2 stars and 4 stars: each allied Missile hero further boosts the skill's Tactics Damage Reduction. The page does not give the percent per hero.
- 3 stars: grants All Damage Reduction to low-HP allies. The page does not give the percent.
- 5 stars: grants a Shield to low-HP allies. The page does not give the shield value.

Murphy, Dawnbreak Bulwark, a Physical Protection skill. Grants all allies 15.00% Tactics Damage Reduction for 5 seconds. Cooldown 8 seconds.
- 1 star: the highest-Attack allied hero gets 30% extra Tactics Damage Reduction.
- 2 stars and 4 stars: each allied Tank hero further boosts the skill's Tactics Damage Reduction. The page does not give the percent per hero.
- 3 stars: Murphy gets 30% extra Tactics Damage Reduction.
- 5 stars: each allied Tank hero grants Murphy additional Resist stacks, up to 5 stacks.
On unlock, the awakening screen shows Murphy +97,144 Hero HP, +701 Hero Attack, and +452 Hero Defense. Those grow with stars. The other two heroes' unlock stat lines are not in the pages that were read.

Pick the troop type of the main squad, and prefer the hero whose Exclusive Weapon is already raised. cpt-hedge.com's advice is to finish one awakening before starting the next.
`;

export const SEASON7_COMMUNITY_REWARDS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): REWARDS AND WAR MERIT

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. Buying in the shop does not lower Faction War Rank or the War Merit rankings. Both use War Merit earned, not War Merit left.

Mid-season settlement, end of day 28, the Capitol Conquest day. Tier is Alliance Gold Dust. Every member of the alliance gets that tier. Curse Research Lab level 5 is required.
- Tier 1: 1.8M or more.
- Tier 2: 1.5M to 1.8M.
- Tier 3: 1.2M to 1.5M.
- Tier 4: 800K to 1.2M.
- Tier 5: 600K to 800K.
Lower tiers exist below that. The page says every tier has the same reward types, including stamina, in larger amounts at higher tiers. It does not print the item list. City Clash in the first three weeks and the Golddust Conquest rounds on days 24 and 27 decide this tier.

Final alliance rewards, after the last events of week 7. Each tier has an Alliance Leader Reward and 4 Tactician Rewards. The leader assigns the Tactician rewards. Tier is Gold Dust rank, or a Total War Merit rank if the alliance also holds enough Gold Dust.
- Tier 1: Gold Dust rank 1. No War Merit alternate.
- Tier 2: Gold Dust rank 2-3, or Total War Merit rank 1 with 2,400,000 Gold Dust.
- Tier 3: Gold Dust rank 4-10, or War Merit rank 2-3 with 1,200,000 Gold Dust.
- Tier 4: Gold Dust rank 11-20, or War Merit rank 4-10 with 600,000 Gold Dust.
- Tier 5: Gold Dust rank 21-50, or War Merit rank 11-20 with 500,000 Gold Dust.
- Tier 6: Gold Dust rank 51-80, or War Merit rank 21-50 with 400,000 Gold Dust.
- Tier 7: Gold Dust rank 81-120, or War Merit rank 51-80 with 300,000 Gold Dust.
- Tier 8: Gold Dust rank 121-999, or successfully use any Alliance Skill 1 time.
The page shows pictures of the rank-1 chest and the rank-4-to-10 chest and does not transcribe the items. Do not invent them.

Faction rewards: the faction ranked 1 in Faction Gold Dust gets the No.1 member reward, the other faction gets No.2. Same item types, larger amounts for the winner. The item list is not printed. Curse Research Lab level 20 is required.

Faction War Rank — REPORTED BY CPT-HEDGE (unofficial), Dec 6, 2026 guide. 19 Golden ranks, from day 1. Ranks use War Merit earned, not the balance left, so shop spending does not lower rank. Hero Stat Boost raises Attack, Defense, and HP together. The first 15 ranks are War Merit thresholds. Golden Guard through Golden Supreme also require Golden Elite III (704,420) and a Total War Merit ranking place. Three ranks unlock extra War Merit Shop items: Golden Vanguard II, Golden Warrior I, and Golden Elite III. The shop guide's day gates for those unlocks (day 7, day 15, and days 29/36/43) are in the shop lines below.

Rank | Hero stats | Critically wounded ratio | Emergency Center capacity | Curse Resistance | Requirement | Shop unlock
Golden Recruit | 1% | 5% | 10% | — | start | 
Golden Scout I | 2% | 5% | 10% | — | 12,000 War Merit | 
Golden Scout II | 3% | 5% | 10% | — | 30,000 | 
Golden Vanguard I | 4% | 5% | 10% | 250 | 60,000 | 
Golden Vanguard II | 5% | 5% | 10% | 250 | 112,000 | yes
Golden Vanguard III | 6% | 5% | 10% | 250 | 166,000 | 
Golden Guardian I | 7% | 5% | 20% | 500 | 221,000 | 
Golden Guardian II | 8% | 5% | 20% | 500 | 277,000 | 
Golden Guardian III | 9% | 5% | 20% | 500 | 334,000 | 
Golden Warrior I | 10% | 5% | 20% | 500 | 392,000 | yes
Golden Warrior II | 11% | 5% | 20% | 500 | 452,000 | 
Golden Warrior III | 12% | 5% | 20% | 500 | 513,000 | 
Golden Elite I | 13% | 10% | 30% | 500 | 575,000 | 
Golden Elite II | 14% | 10% | 30% | 500 | 638,000 | 
Golden Elite III | 15% | 10% | 30% | 500 | 704,420 | yes
Golden Guard | 15% | 10% | 50% | 500 | top 100 Total War Merit | 
Golden Commander | 15% | 10% | 50% | 500 | top 60 | 
Golden General | 15% | 10% | 50% | 500 | top 30 | 
Golden Supreme | 15% | 10% | 50% | 500 | top 10 | 

Daily stipend, once per day. Columns are Drone Parts, Alliance Points (500), Resource Chest (SR), Diamonds (50), 5-minute speed-ups.
Golden Recruit 2 / 4 / 2 / 1 / 10
Golden Scout I 2 / 4 / 2 / 1 / 12
Golden Scout II 3 / 4 / 3 / 1 / 14
Golden Vanguard I 3 / 5 / 3 / 1 / 16
Golden Vanguard II 4 / 5 / 4 / 1 / 18
Golden Vanguard III 4 / 5 / 4 / 1 / 20
Golden Guardian I 5 / 6 / 5 / 2 / 22
Golden Guardian II 5 / 6 / 5 / 2 / 24
Golden Guardian III 6 / 6 / 6 / 2 / 26
Golden Warrior I 6 / 7 / 6 / 2 / 28
Golden Warrior II 7 / 7 / 7 / 2 / 30
Golden Warrior III 7 / 7 / 7 / 2 / 32
Golden Elite I 8 / 8 / 8 / 3 / 34
Golden Elite II 8 / 8 / 8 / 3 / 36
Golden Elite III 9 / 8 / 9 / 3 / 38
Golden Guard 9 / 9 / 9 / 3 / 40
Golden Commander 10 / 9 / 10 / 4 / 42
Golden General 10 / 9 / 10 / 4 / 44
Golden Supreme 12 / 10 / 12 / 5 / 50

Season settlement is mailed from the War Rank at the final settlement. You get that rank's package only, not a stack of lower ranks. Columns are 1-hour speed-ups, 1-hour research speed-ups, Coin Chests (SR), Gear Blueprints (MR).
Golden Recruit 8 / 8 / 10 / none
Golden Scout I 8 / 8 / 12 / none
Golden Scout II 8 / 8 / 14 / none
Golden Vanguard I 8 / 8 / 16 / none
Golden Vanguard II 8 / 8 / 18 / none
Golden Vanguard III 8 / 8 / 20 / none
Golden Guardian I 12 / 12 / 22 / none
Golden Guardian II 12 / 12 / 24 / none
Golden Guardian III 12 / 12 / 26 / none
Golden Warrior I 12 / 12 / 28 / none
Golden Warrior II 12 / 12 / 30 / none
Golden Warrior III 12 / 12 / 32 / none
Golden Elite I through Golden Supreme: 15 / 15, then Coin Chests 34, 36, 38, 40, 40, 40, 40 for Elite I, Elite II, Elite III, Guard, Commander, General, Supreme, and 10 Gear Blueprints (MR) from Golden Elite I upward.
Cosmetics in that same settlement: Golden Guard and Golden Commander get a title. Golden General gets a title and an avatar frame. Golden Supreme gets a title, an avatar frame, and a nameplate.
575,000 War Merit (Golden Elite I) is the gear-blueprint milestone.

Total War Merit rankings: individual and alliance. Individual rewards settle weekly for ranks 1 through 9,999. Diamonds run from 200 at rank 1 to 20 for ranks 1,001 to 9,999, plus healing speed-ups and other items. The full weekly table is not printed.

Purge Action daily War Merit, days 1-9, highest zombie level, earliest kill wins a tie, solo only: rank 1 is 56,000, rank 2 is 52,000, rank 3 is 48,000, ranks 4-10 are 40,000, ranks 11-50 are 32,000, ranks 51-200 are 16,000, ranks 201-1,000 are 8,000, ranks 1,001-9,999 are 4,000. The tickets are Legend's Return and Survivor recruitment tickets. Rank 1 also gets a title and a Treasure Map. Ranks 2 and 3 get titles. The chest and diamond columns: rank 1 is 40 chests and 400 diamonds, rank 2 is 30 and 300, rank 3 is 26 and 200, ranks 4-10 are 22 and 160, ranks 11-50 are 20 and 120, ranks 51-200 are 18 and 100, and from rank 201 down the page lists 16 then 14 chests and 100 diamonds. Ticket pairs: 20+20, 16+16, 14+14, 12+12, 10+10, 8+8, 6+6, 4+4.

War Merit Shop. Daily (Featured) items restock every day. Weekly (Fantastic) items restock weekly. Season items have one limit for the whole season and do not restock. Unused daily and weekly stock carries over. Prices are War Merit.
High-priority buys named by cpt-hedge.com:
- 10,000 Mithril, daily, price 100, limit 60 a day, season max 2,940 if bought from the start.
- 10,000 Sacred Water, from week 3, weekly, price 100, limit 300, season max 1,500.
- Tactics Card Pack (UR), price 12,500, limit 1, season refresh. Three of them across the season, behind the three Faction War Ranks above.
- Training Certificates (week 7, day 43, Golden Elite III, price 300, limit 100), Armament Cores (week 6, day 36, Golden Elite III, price 500, limit 50), and Universal Exclusive Weapon Shards (week 7, day 43, Golden Elite III, price 1,500, limit 40).
Other named items, not a full dump of every speed-up row:
- Week 1 daily: Tactics Card Pack (R) price 250, limit 5, season max 245. 20 Protector Horns, price 100, limit 3, season max 147.
- Week 1 weekly: Tactics Card Pack (SR) 3,000, limit 10, season max 70. Tactics Card Pack (SSR) 8,000, limit 3, season max 21. Hero Awakening Shard Choice Chest II, 1,500, limit 10, season max 70. Those chests are Season 6 shards.
- Week 1 day 7, Golden Vanguard II, season limit: UR pack as above, Overlord Supply Chest 6,000 limit 10, 1-hour speed-up 900 limit 10, 5-minute training speed-up 25 limit 500, 5-minute healing speed-up 25 limit 500.
- Week 2 weekly: Desert Compass 2,000 limit 1 season max 6. Archaeologist Hammer 500 limit 20 season max 120. Overlord Supply Chest 6,000 limit 5 season max 30. 5-minute construction speed-up 25 limit 200 season max 1,200. 5-minute research speed-up the same. Miniature Pyramid 1,000 limit 10 season max 60.
- Week 3 weekly: Sacred Water as above. UR Hero Universal Shard 750 limit 10 season max 50. 150 Skill Medals, price 950, limit 50, season max 250. Trap Landmine Refill 1,000 limit 5 season max 25.
- Week 3 day 15, Golden Warrior I: another UR pack, plus 5-minute training and healing speed-ups at 25 War Merit, limit 500, season refresh.
- Week 5 day 29, Golden Elite III: another UR pack. Skill Medal and Overlord Skill Badge Choice Chest, price 150, limit 200. Training Certificate as above.
- Week 6 day 36, Golden Elite III: Armament Core as above. Drone Parts, price 400, limit 100. Golden Scarab, price 1,000,000, limit 1. cpt-hedge.com says to buy the scarab only after the higher-priority items.
- Week 7 day 43, season limit, available to everyone: Iron, Food, and Coin chests (SSR), each price 4,000, limit 999. Behind Golden Elite III: Drone Combat Boost EXP Card 1,000 limit 50, the exclusive-weapon shards above, and Hero's Return Recruitment Ticket 1,000 limit 50.
5-minute speed-ups, 1-hour speed-ups, and the resource chests are the low-priority leftovers.
Using Season Resource Supply also pays 300 War Merit per use. City Clash first capture of a level-3 Town pays 2,000. Those are earn lines, not shop prices.
`;

export const SEASON7_COMMUNITY_DAY1 = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): DAY 1

Dec 6, 2026 Day 1 guide. Unofficial. Never call it confirmed.

Before the countdown ends: do not spend Hero's Return Recruitment Tickets, because S7: Legend Returns can also pay Mithril and Sacred Water. Do not kill a Doom Walker before the season starts. The season usually starts 5 to 30 minutes after the daily reset, and a kill in that window spends the day's first kill without the season Mithril. Do not schedule Alliance Events until the season has started. Stock stamina for Doom Walker, first-time zombie kills, and Purge Action.

Day 1 order:
- The season-start mail contains free passes for both Battle Pass tiers. Claim and activate them before anything else.
- Doom Walker (Wandering Mummy Warlord) pays 300,000 Mithril for the first kill of the day, the same at every level. Rally the lowest level. Repeat every day.
- Use Hero's Return tickets on Day 1 in S7: Legend Returns. Mithril and Sacred Water are among the pulls.
- The daily visitor gives 50 Power Cells, the only Combat Lab upgrade resource named here. Missed visitors queue. From week 2 the visitor also brings 20 Archaeologist Hammers.
- First seasonal skill: Building Inspiration I. Seasonal points are refunded at season end.
- If spending, Day 1 Mithril packs are in Hot Sale Packs. Each tier once. About $5 is 40,000 Mithril, 500 Diamonds, 100 of the 5-minute speed-ups, and 500 VIP points. About $10 is 80,000 Mithril, 1,000 Diamonds, 200 speed-ups, 1,000 VIP. About $20 is 160,000 Mithril, 2,000 Diamonds, 400 speed-ups, 2,000 VIP. About $50 is 400,000 Mithril, 5,000 Diamonds, 1,000 speed-ups, 5,000 VIP. Mithril scales with price. No tier is a better rate.
- Blessing Fountains produce 720 Sacred Water per hour per level and cost Mithril. Unlock the next fountain at level 10. Take every fountain, including the Weekly Pass fountain, to level 10 before pushing any past 10. Upgrade first, then collect the stored production.
- Curse Research Lab: level 5 for the mid-season settlement, level 20 for faction ranking rewards.
- Day 1 Combat Plans: Season Resource Supply (30,000 Mithril and 300 War Merit) and Sacred Water Supply. Plans refresh at 00:00 server time. Unused daily usage does not carry over.
- First-time zombie kills pay Mithril, Sacred Water, and War Merit. Purge Action is days 1-9. The Day 1 page says up to 56,000 War Merit a day for the top 10. The Purge Action rank table in the rewards section is the detailed split. Use that table when the ranks differ.
- War Merit Shop: 10,000 Mithril for 100 War Merit, up to 60 a day. Spending does not lower Faction War Rank.
- Alliance Center is built on day 2. Stay with the alliance. First cities are day 3.
`;

export const SEASON7_COMMUNITY_VS_S3 = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): VERSUS SEASON 3

Dec 8, 2026 comparison. Unofficial. Never call it confirmed. Day 1 is a Monday in both seasons. Both last 8 weeks.

Same: square map, Great Pyramid level 7, city names and spots (Village, Altar, Town, Temple of the Sun, Ancient Tombs, Square of Judgement), strongholds from level 1 at the edge to level 6 at the center, Curse Resistance from Sacred Water, Blessing Fountains from Mithril, Return of the Dead on days 9, 12, 16, 19, 23, and 26, Gold Dust Conquest Wednesday and Saturday in weeks 4-7, Capitol on day 28, Faction Duel on day 49, Desert Treasure vaults, and Meow-lody if the commander still owns it.

Different:
- Trade Posts: 20 on all four diagonals in Season 3, 10 on one diagonal in Season 7 (4 level 1, 2 each of levels 2-4). Season 3 contests were every day at 12:00 except Wednesday and Saturday from week 3. Season 7 opens level 1-2 on days 14, 21, 28, 35, and 42, and level 3-4 on days 18, 25, 32, 39, and 46. Governor perks drop the higher Desert Protector limit and add Camel Caravans. Golden Egg, exclusive items, and the alliance discount remain.
- Temples: none in Season 3. Season 7 has 30 temples of 7 types. Hold 3, on top of 8 cities and 8 strongholds.
- Personal progress: profession skills plus the Combat Lab. Power Cells come from the daily visitor (50). Each plan also pays 300 War Merit. Season 3 personal currency was Sandworm Scales at the Desert Bazaar. Season 7 adds War Merit and Faction War Ranks.
- Settlements: Season 3 was end of season only. Season 7 adds a mid-season Gold Dust settlement at the end of day 28. Curse Research Lab level 5 is required. Level 20 for faction ranking rewards is the same as Season 3.
- Heroes: Season 3 Exclusive Weapons were Marshall, Schuyler, and McGregor, with Hero Swap from week 2 to week 7. Season 7 is Hero Awakening for Carlie, McGregor, and Murphy, and Awakening Swap from day 29. No Exclusive Weapons this season. Promotion in Season 3 was Scarlett. Season 7 can promote Mason, Violet, Scarlett, Sarah, Venom, or Braz, and it does not give a free badge.
- Doom Walker first kill: Season 3 grew with level, about 207,000 Mithril at level 190. Season 7 is 300,000 Mithril at any level. Rally the lowest.
- Blessing Fountain unlock: previous fountain at level 15 in Season 3, level 10 in Season 7.
- Mithril packs: Season 3 was week 1 only, each pack about double the last. Season 7 is four tiers from about $5 to $50, once each, same Mithril per dollar.
- Weekly Pass: Season 3 was extra Sacred Water and a Curse Resistance bonus. Season 7 is an extra Blessing Fountain and +250 Curse Resistance.
- Sandworms: Season 3 could devour a base, and Giant Sandworms knocked bases back outside the territory. Season 7 Small Sandworms entangle, Large Sandworms blast a base away unless it is inside Alliance Center range, and Giant Sandworms need Trap Landmines from day 15. Chests pay War Merit. First kill of the day is 1,000 War Merit. Sandworm Crisis is days 1-14 (Season 3 was 1-13). Worm Slayer replaces Worm Expert in weeks 3-7.
- Artifacts: fixed spots and 10 per region in Season 3. Random, 8 to 15 by region level in Season 7, plus a weekly greenification ranking every Monday.
- Alliance Center power: 600M in Season 3, 1.5B in Season 7. Mithril Plant drops from 34,560 to 27,000 Mithril per hour. Exploratory Well is gone. War Merit Warehouse is new at level 10.
- Purge Action: days 1-7 in Season 3, days 1-9 in Season 7. Digging Stronghold Clash and Sandworm Crisis run through day 14 instead of day 13. Desert Treasure is the whole season, not from week 2 only. Temple Conquest days are 15, 22, 29, and 36.
`;

export const SEASON7_COMMUNITY_BUILDINGS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): BUILDING COSTS

Dec 17, 2026 building pages. Unofficial. Never call it confirmed. Costs are the base rows, before a commander's reduction bonus. The Curse Research Lab column is labeled Virus Resistance on the building page and Curse Resistance in the season guides.

Curse Research Lab. Unlocks at headquarters 10. Sacred Water, time, and the resistance column.
Lv1: 700, 4 seconds, 250. Lv2: 11,200, 12:30, 500. Lv3: 22,400, 18:45, 750. Lv4: 44,800, 28:08, 1,000. Lv5: 89,600, 42:12, 1,500. Lv6: 125,400, 1:03:17, 2,000. Lv7: 163,100, 1:34:56, 2,500. Lv8: 195,700, 2:22:23, 3,000. Lv9: 234,800, 3:33:35, 3,500. Lv10: 281,800, 5:20:22, 4,000.
Lv11: 338,100, 5:52:24, 4,500. Lv12: 405,800, 6:27:39, 5,000. Lv13: 486,900, 7:06:25, 5,500. Lv14: 584,300, 7:49:03, 6,000. Lv15: 701,200, 8:35:57, 6,500. Lv16: 771,300, 9:27:33, 7,000. Lv17: 848,400, 10:24:18, 7,500. Lv18: 933,300, 11:26:44, 8,000. Lv19: 1,030,000, 12:35:24, 8,500. Lv20: 1,130,000, 13:50:57, 9,000.
Lv21: 1,240,000, 15:14:02, 9,500. Lv22: 1,370,000, 16:45:26, 10,000. Lv23: 1,500,000, 18:25:59, 10,500. Lv24: 1,650,000, 20:16:35, 11,000. Lv25: 1,820,000, 22:18:14, 11,500. Lv26: 2,000,000, 1 day 0:32:04, 12,000. Lv27: 2,200,000, 1 day 2:59:16, 12,750. Lv28: 2,310,000, 1 day 5:41:11, 13,500. Lv29: 2,430,000, 1 day 8:39:19, 14,250. Lv30: 2,550,000, 1 day 11:55:14, 15,000.

Blessing Fountain. Produces Sacred Water. Upgraded with Mithril. Output per hour is 720 times the level. Max stored time is 1 day on every row. Mithril and time for that level:
Lv1: 700, 2 seconds. Lv2: 2,800, 6:15. Lv3: 11,200, 9:23. Lv4: 44,800, 14:04. Lv5: 67,200, 21:06. Lv6: 100,800, 31:39. Lv7: 110,900, 47:28. Lv8: 122,000, 1:11:12. Lv9: 134,200, 1:46:48. Lv10: 147,600, 2:40:11.
Lv11: 155,000, 2:56:12. Lv12: 162,700, 3:13:50. Lv13: 170,800, 3:33:13. Lv14: 179,400, 3:54:32. Lv15: 188,400, 4:17:59. Lv16: 197,800, 4:43:47. Lv17: 207,700, 5:12:09. Lv18: 218,000, 5:43:22. Lv19: 228,900, 6:17:42. Lv20: 240,400, 6:55:29.
Lv21: 252,400, 7:37:01. Lv22: 265,000, 8:22:43. Lv23: 278,300, 9:13:00. Lv24: 292,200, 10:08:18. Lv25: 306,800, 11:09:07. Lv26: 322,200, 12:16:02. Lv27: 338,300, 13:29:38. Lv28: 355,200, 14:50:36. Lv29: 372,900, 16:19:40. Lv30: 391,600, 17:57:37.

Tank Base, Air Force Base, and Missile Vehicle Base share one cost table. Each needs Curse Research Lab level 30 and Sacred Water. The boost number steps by 0.5 from 0.5 at level 1 to 15 at level 30. The page does not label that number as a percent. Sacred Water and time:
Lv1: 593,110, 6 seconds. Lv2: 622,750, 18:45. Lv3: 652,410, 28:08. Lv4: 682,070, 42:12. Lv5: 711,730, 1:03:17. Lv6: 741,380, 1:34:56. Lv7: 771,030, 2:22:23. Lv8: 800,690, 3:33:35. Lv9: 830,340, 5:20:22. Lv10: 860,000, 8:00:33.
Lv11: 889,660, 8:48:36. Lv12: 919,310, 9:41:28. Lv13: 948,970, 10:39:37. Lv14: 978,620, 11:43:34. Lv15: 1,010,000, 12:53:56. Lv16: 1,040,000, 14:11:19. Lv17: 1,070,000, 15:36:27. Lv18: 1,100,000, 17:10:06. Lv19: 1,130,000, 18:53:06. Lv20: 1,160,000, 20:46:25.
Lv21: 1,190,000, 22:51:03. Lv22: 1,220,000, 1 day 1:08:09. Lv23: 1,250,000, 1 day 3:38:58. Lv24: 1,280,000, 1 day 6:24:52. Lv25: 1,300,000, 1 day 9:27:21. Lv26: 1,330,000, 1 day 12:48:05. Lv27: 1,360,000, 1 day 16:28:54. Lv28: 1,390,000, 1 day 20:31:47. Lv29: 1,420,000, 2 days 0:58:58. Lv30: 1,450,000, 2 days 5:52:51.

Protector's Field. The building page costs Food, Mithril, and Stone and unlocks at headquarters 10. The pre-season text says Sacred Water and Mithril. Say both. Capacity and the percent boosts are in the Desert Protectors section. Building-page costs:
Levels 1-10 cost Food and Stone, no Mithril. Lv1: 10,500 and 10,500, 6 seconds. Lv2: 42,000. Lv3: 84,000. Lv4: 168,000. Lv5: 336,000. Lv6: 470,400. Lv7: 611,500. Lv8: 733,800. Lv9: 880,600. Lv10: 1,060,000 Food and the same Stone. Times match the troop-base times from level 2 through level 10 (18:45 up to 8:00:33).
Levels 11-30 cost Mithril only. Lv11: 3,080,000. Then 3,280,000, 3,490,000, 3,690,000, 3,900,000, 4,100,000, 4,310,000, 4,510,000, 4,720,000, 4,920,000 for levels 12-20. Lv21: 5,130,000. Then 5,330,000, 5,540,000, 5,740,000, 5,950,000, 6,150,000, 6,360,000, 6,560,000, 6,770,000, and Lv30 is 6,970,000. Times from level 11 match the troop-base times (8:48:36 at level 11 through 2 days 5:52:51 at level 30).
`;

export const SEASON7_COMMUNITY_TACTICS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): TACTICS CARDS

Dec 10, 2026 guide. Unofficial. Never call it confirmed. Regular cards, Core Cards, the random attribute pool, and card levels are unchanged from Season 6. The Hybrid Squad (4+1) card is still gone. Counter Reversal is still available. The three Season 6 Universal cards are replaced.

All three effects apply at the start of battle and last the whole fight.
- Counter Boost, Universal, Missile. Replaces Aftermath Burst. 2 front-row Missile Heroes gain +2.8% counterattack damage at level 1, +1% per level (3.8% at level 2). Put the Missile heroes you want buffed in the two front-row slots.
- Physical Defense, Universal, Aircraft. Replaces Frontal Suppression. 2 front-row Aircraft Heroes take 1.5% less Physical Damage at level 1, +0.5% per level (2% at level 2). Unlike Season 6 Frontal Suppression, row matters.
- Tactics Defense, Universal, Tank. Replaces Dimensional Crit. All Tank Heroes take 1.5% less Tactics Damage at level 1, +0.5% per level. This is the only one of the three that buffs every hero of its type, any row. A Lv.1+1 card (UR Tactics Card Level Up) shows the level 2 value of 2%. A plain level 1 card starts at 1.5%.

Random attributes, same pool as the Season 6 Universal cards: Tactics Card Level Up (UR, +1 level), PvP Defending Hero Defense / Attack / HP (SSR, 2.50%–3.00%), Reduces Damage Taken when countered (SSR, 0.50%), regular attributes (R, various, including Boost Load Capacity). An attribute can roll twice. Look for 3 attributes, preferably SSR or better.

SSR battle cards enhance to level 12 with tactical fragments. Resource cards stay at level 1. Up to 3 extra levels from UR Tactics Card Level Up, cap 15. Dismantle yields 500 fragments for SSR, 200 for SR, 100 for R. First-kill zombie rewards also give fragments. Fragment costs, and the running total: 1→2 is 500 (500), 2→3 is 1,000 (1,500), 3→4 is 1,500 (3,000), 4→5 is 2,000 (5,000), 5→6 is 2,500 (7,500), 6→7 is 3,000 (10,500), 7→8 is 4,000 (14,500), 8→9 is 5,000 (19,500), 9→10 is 10,000 (29,500), 10→11 is 15,000 (44,500), 11→12 is 20,000 (64,500).

Global Expedition uses the highest recorded total upgrade level of Non-Core Cards for its Tactics Card bonus. Core Cards still use profession experience, max level 10, 30,000,000 profession EXP per UR Core Card.

Starting setups swap only the type card: Missile uses Counter Boost, Aircraft uses Physical Defense, Tank uses Tactics Defense. Each also runs Counter Reversal, Quickstride Attribute Boost, and Quickstride Contaminated Land. Core cards: Quickstride Morale Boost, plus Quickstride Quick March or Battlestreak Morale Boost for Missile, and Quickstride Quick March or Garrison Defensive Regroup for Aircraft and Tank. Garrison defense (any type): the matching type card, Counter Reversal, Garrison Duration, Garrison Attribute Boost, and core Garrison Defensive Regroup plus Garrison Morale Boost.

Tactics Card Packs (R, SR, SSR, UR) are in the Season 7 War Merit Shop. UR packs unlock at Faction War Ranks. Spending War Merit does not lower Faction War Rank.
`;

export const SEASON7_COMMUNITY_PROTECTORS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): DESERT PROTECTORS

Dec 10, 2026 guide. Unofficial. Never call it confirmed. The conversion percent is not published. Do not invent it.

What changed from Season 3: conversion no longer needs allies. The Pyramid decoration does not add conversion. Power of Adaptation at 500 is +250 Curse Resistance only (Season 3 also had +25% Protector Attack on that tier). 750 is Giant Protector (+25% Protector Attack) instead of Death Shockwave. 1,000 is still Blue Flame Spell. 1,250 is still Protector Rally. Protector's Field is 30 levels, capacity 850–2,600, with stat boosts. The Altar is removed (Season 3 Altar was up to +25% Protector HP, Attack, and Defense).

Skills, by Protectors stationed in the base. Higher tiers keep the lower skills.
- 500 Power of Adaptation: squads carrying Protectors get +250 Curse Resistance for the Protectors.
- 750 Giant Protector: +25% Protector Attack.
- 1,000 Blue Flame Spell: winning an attack on a base with Protectors sets it on fire with blue flames that cannot be put out. Same as Season 3.
- 1,250 Protector Rally: 1-minute rallies for squads carrying Protectors, with 3x march speed. Same as Season 3.
Fragile Spell and Shrinking Spell return as profession skills, not as Protector-count skills.

Protector's Field capacity and Protector HP/Attack/Defense. Levels 1–10 have no stat boost. From level 11 the boost is +1% per level.
Lv1 850. Lv2 950. Lv3 1,050. Lv4 1,150. Lv5 1,250. Lv6 1,350. Lv7 1,450. Lv8 1,500. Lv9 1,550. Lv10 1,600.
Lv11 1,650 +1%. Lv12 1,700 +2%. Lv13 1,750 +3%. Lv14 1,800 +4%. Lv15 1,850 +5%. Lv16 1,900 +6%. Lv17 1,950 +7%. Lv18 2,000 +8%. Lv19 2,050 +9%. Lv20 2,100 +10%.
Lv21 2,150 +11%. Lv22 2,200 +12%. Lv23 2,250 +13%. Lv24 2,300 +14%. Lv25 2,350 +15%. Lv26 2,400 +16%. Lv27 2,450 +17%. Lv28 2,500 +18%. Lv29 2,550 +19%. Lv30 2,600 +20%.
Level 5 is enough for Protector Rally. Level 10 leaves room to send a batch out and stay above 1,250.

Protector Horns: Protector Supplies Combat Plan gives 50 at 1 star up to 100 at 5 stars. War Merit Shop sells 20 Horns for 100 War Merit, up to 3 times per day. The Obelisk (Alliance Center level 20) produces 6 Protector Horns per hour. Protector's Oath gives up to 100 Protectors instantly every 71.5 hours.

Save them for Digging Strongholds and Desert Bosses (Curse Resistance), Giant Sandworms, and City Clash, Temple Conquest, Gold Dust Conquest, and the Faction Duel.
`;

export const SEASON7_COMMUNITY_ALLIANCE_CENTER = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): ALLIANCE CENTER

Dec 8, 2026 guide. Unofficial. Never call it confirmed.

Built from day 2. Requirements: 20 members and 1.5B alliance power (Season 3 was 20 members and 600M). R4 or R5 places it. Members garrison the build spot.

Stats: levels 1–20 from the Gold Dust stockpile, no upgrade button. Production 120 Gold Dust per level (2,400 at level 20). Durability 200,000. Garrison limit 100 players, and the same limit on each side building and a Relocation Spot. Territory buffs for members inside the territory: +250 durability damage and +10% march speed. Bases in the territory cannot be blasted away by Large Sandworms. Small Sandworms can still entangle a base. All Gold Dust the alliance earns is held by the Alliance Center. Destroyed alliance buildings cost part of that Gold Dust, and the level can fall.

Gold Dust held to reach each level, the step from the previous level, production, and the unlock:
Lv1: 0 (the level when built), production 120.
Lv2: 15,000 (+15,000), 240.
Lv3: 45,000 (+30,000), 360.
Lv4: 90,000 (+45,000), 480.
Lv5: 150,000 (+60,000), 600, unlocks the Mithril Plant.
Lv6: 225,000 (+75,000), 720.
Lv7: 315,000 (+90,000), 840.
Lv8: 425,000 (+110,000), 960.
Lv9: 555,000 (+130,000), 1,080.
Lv10: 705,000 (+150,000), 1,200, unlocks the War Merit Warehouse.
Lv11: 905,000 (+200,000), 1,320.
Lv12: 1,115,000 (+210,000), 1,440.
Lv13: 1,335,000 (+220,000), 1,560.
Lv14: 1,565,000 (+230,000), 1,680.
Lv15: 1,805,000 (+240,000), 1,800, unlocks the Sacred Water Hut.
Lv16: 2,055,000 (+250,000), 1,920.
Lv17: 2,315,000 (+260,000), 2,040.
Lv18: 2,585,000 (+270,000), 2,160.
Lv19: 2,865,000 (+280,000), 2,280.
Lv20: 3,165,000 (+300,000), 2,400, unlocks the Obelisk.
The first 10 levels need 705,000 Gold Dust. The last 10 need another 2,460,000. Losing Gold Dust can drop a level and lock the side building until the stockpile climbs back. A Relocation Spot costs 1,000 Gold Dust and can drop you under a threshold the same way.

Side buildings, one level each. They pay in smaller steps every 10 minutes. The hourly totals:
- Mithril Plant, Alliance Center level 5: 27,000 Mithril per hour (Season 3 was 34,560).
- War Merit Warehouse, level 10: 90 War Merit per hour. New in Season 7. It replaces Season 3's Exploratory Well (600 Oil per hour), which is gone.
- Sacred Water Hut, level 15: 8,640 Sacred Water per hour (same as Season 3).
- Obelisk, level 20: 6 Protector Horns per hour (same as Season 3).

Relocation: R4 or R5 places a Relocation Spot for 1,000 Gold Dust. Members garrison it (up to 100). When it finishes, moving the Alliance Center onto it is free. Cooldown 4 hours. Up to 6 moves a day. Relocation Spot durability starts at 10,000 and goes up to 30,000. If the spot is destroyed while it is being built, the Alliance Center stays put. You also cannot move if the Alliance Center is damaged, during Gold Dust Conquest preparation or war, or during the Return of the Dead attack stage (moving then counts as a failed defense).
`;

export const SEASON7_COMMUNITY_PROFESSIONS = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): PROFESSION SKILLS

Dec 6, 2026 guide. Unofficial. Never call it confirmed. 21 seasonal skills. Profession level cap is 100. Seasonal skills reset at season end and the points spent on them are refunded. Maxing every seasonal skill costs 41 points as an Engineer and 42 as a Warleader. Season Goals no longer give extra skill points. Start as Engineer unless a Warleader partner is already arranged. From week 3, frontline fighters can switch with a Profession Skill Reset Book or a Profession Change Certificate. Season Goals give 2 Reset Books and 1 Change Certificate.

Three skills are date-locked even if the profession level is already high enough: Trap Landmine from day 15, Double Greenification from day 17, Nature's Touch from day 29. Field Combat Guard is Engineer only. Emergency Capacity Boost and Shadow Base are Warleader only.

- Combat Experience, level 1, max 3. Profession EXP from killing World Map monsters: +20% / +40% / +60%.
- Building Inspiration I, level 5, max 3. Profession EXP from upgrading Season Buildings: +5% / +10% / +15%.
- Double Exchange, level 10, max 3. Exchange two season resources at a 1:2 ratio, cooldown 47.5 hours. Level 1 is 5,000 into 10,000. Level 2 is 15,000 into 30,000. Level 3 is 25,000 into 50,000.
- Contaminated Land Teleport, level 15, max 1. One free Contaminated Land Teleport every 47.5 hours, up to 1 stored.
- Professional Insights, level 25, max 5. Instantly gain a percent of the current level's Profession EXP, cooldown 23.5 hours. 2% (max 20,000), 4% (max 40,000), 6% (max 60,000), 8% (max 80,000), 10% (max 100,000).
- Sand's Protection, level 30, max 5. While inside Alliance Center range, defending heroes in your base gain +1% Defense per point, up to +5%.
- Double Greenification, level 35, max 1, from day 17. Greenification covers 5 by 5 instead of 3 by 3.
- Fragile Spell, level 40, max 1. When Desert Protectors defeat an enemy base, reduce that base's max durability by 1,000, up to 5,000.
- Shrinking Spell, level 45, max 1. Requires Fragile Spell. When Desert Protectors defeat an enemy base, its visual size drops 15%, stacking up to 5 times. No combat effect.
- Protector's Oath, level 50, max 3. Instantly obtain highest-level Desert Protectors, cooldown 71.5 hours. 30, then 60, then 100.
- Sandstorm, level 55, max 1. A 10-minute sandstorm in a 9 by 9 area, -20% troop march speed, and the area becomes desert. Cooldown 47.5 hours.
- Nature's Touch, level 60, max 1, from day 29. Turn an 11 by 11 area into green land. May uncover artifacts. Only on greenifiable land. Does not stack. Cooldown 47.5 hours.
- Trap Landmine, level 65, max 1, from day 15. Deploy on vacant land to force underground creatures above ground. Lasts 10 minutes. Cooldown 11.5 hours. Up to 3 stored. Extra refills are in the War Merit Shop.
- Indomitable Will, level 70, max 3. When Desert Protectors die during a march, 3% / 6% / 10% regroup at the base.
- Explosive Enhancement, level 75, max 3. Guardian Attack +1% / +2% / +3%.
- Sandworm Trap, level 80, max 1. Deploy in your home warzone. A triggered target is entangled. Commanders from the same warzone and faction are immune. Lasts 24 hours. Cooldown 71.5 hours.
- Trade Discount, level 85, max 1. 10% discount at Trade Posts.
- Summon Mummies, level 90, max 1. Target an unshielded enemy commander. A mummy boss appears near your base and marches on them for 30 minutes. Cooldown 71.5 hours.
- Field Combat Guard, Engineer only, level 95, max 3. Damage taken from World Map monsters -3% / -6% / -10%.
- Emergency Capacity Boost, Warleader only, level 95, max 3. Emergency Center base capacity for Critically Wounded Units +200 / +400 / +600.
- Shadow Base, Warleader only, level 100, max 1. Activate for 1 Advanced Teleporter. Teleporting home from another warzone leaves a Shadow Base you can return to. The Shadow Base has a duration and durability and can be attacked during Trade War, Gold Dust Conquest, and Capitol War. Cooldown 71.5 hours.

cpt-hedge.com's point order, still unofficial: always take Building Inspiration I (max 3) and Double Greenification (1, from day 17). High priority: Professional Insights, Protector's Oath, Trap Landmine (from day 15), Trade Discount, Sandworm Trap, Summon Mummies, and Shadow Base for a Warleader. Skip Combat Experience and Shrinking Spell unless nothing else is left.
`;

export const SEASON7_COMMUNITY_DESERT_STORM = `
SEASON 7 — REPORTED BY CPT-HEDGE (unofficial): DESERT STORM

Reported by cpt-hedge.com. Unofficial. Never call it confirmed. The desert-storm page still says these changes are not live yet, that they come from the official preview, and that details may change. Do not describe them as live.

- More compact map. Shorter distances between key buildings.
- Recon Plane rescues: some badly wounded units wait in the main city instead of the hospital. Teammates send Recon Planes to restore some of them. The rescuer earns Battle Points. If the main city is in the Safe Area, they slowly Auto Repair.
- Faster garrison: extra march speed when garrisoning a friendly main city. Faster rally deployment and return.
- Battlefield Achievements cover offense, garrisoning, rescuing, healing, and support.
- Units restored per rescue, Battle Points per rescue, how often a Recon Plane can be sent, and achievement rewards: not reported.
`;

// SUMMARY ASSEMBLER — current-season guide when player.season === 7
export function getSeason7Summary(): string {
  return `## Season 7 Guide — Return to the Golden Realm

Last read Dec 17, 2026.
You have the Season 7 facts below. Sections that are not marked REPORTED BY CPT-HEDGE (unofficial) are the October 2026 official posts. Sections marked REPORTED BY CPT-HEDGE (unofficial) come from cpt-hedge.com and are unofficial. When you use one, say it is reported by cpt-hedge.com and is unofficial, never confirmed. If a fact is not written here, or it is on the Not yet confirmed list, say you do not know. Do not guess. Where the October schedule and a later cpt-hedge.com page disagree, say both. Where two cpt-hedge.com pages disagree, say so. If the in-game calendar disagrees, the game wins.

${SEASON7_EARLY_NOTE}

${SEASON7_NOT_YET_CONFIRMED}

${SEASON7_NAMING}

${SEASON7_OVERVIEW}

${SEASON7_WEEKLY_SCHEDULE}

${SEASON7_DAILY_SCHEDULE}

${SEASON7_HERO_AWAKENING}

${SEASON7_GLOBAL_EXPEDITION}

${SEASON7_ALLIANCE_SKILLS}

${SEASON7_COMBAT_PLANS}

${SEASON7_DESERT_STORM}

${SEASON7_REWARDS}

${SEASON7_OTHER_CONFIRMED}

${SEASON7_COMMUNITY_PRESEASON}

${SEASON7_COMMUNITY_SCHEDULE}

${SEASON7_COMMUNITY_BOOSTS}

${SEASON7_COMMUNITY_RULES}

${SEASON7_COMMUNITY_RESOURCES}

${SEASON7_COMMUNITY_BUILDINGS}

${SEASON7_COMMUNITY_DAY1}

${SEASON7_COMMUNITY_VS_S3}

${SEASON7_COMMUNITY_COMBAT_PLANS}

${SEASON7_COMMUNITY_MAP}

${SEASON7_COMMUNITY_EVENTS}

${SEASON7_COMMUNITY_AWAKENING}

${SEASON7_COMMUNITY_REWARDS}

${SEASON7_COMMUNITY_TACTICS}

${SEASON7_COMMUNITY_PROTECTORS}

${SEASON7_COMMUNITY_ALLIANCE_CENTER}

${SEASON7_COMMUNITY_PROFESSIONS}

${SEASON7_COMMUNITY_DESERT_STORM}

— End of Season 7 guide data. Last read Dec 17, 2026. —`;
}

// Returns the Season 7 summary when season === 7, otherwise an empty string.
export function getSeasonDataSummary7(season: number): string {
  return season === 7 ? getSeason7Summary() : '';
}

// Compact block for commanders who are not in Season 7.
// A Season 7 commander's current-season guide is getSeason7Summary(). Do not also append this block.
export function getSeason7UpcomingBlock(): string {
  return `## Season 7 — Return to the Golden Realm (for commanders not in Season 7)

Last read Dec 17, 2026. This block is not this commander's current season. Do not replace their season guide with it. Use it only for Season 7 questions.
Official name: Season 7: Return to the Golden Realm (also Season VII). Community alias: Return to the Golden Empire. Goldust Conquest's community alias is Battle for the Golden Empire. Global Expedition's alias is World Expedition. Use the official names.
If a fact is not in this block, say you do not know. Sections from cpt-hedge.com are unofficial. Say that when you use them. Never call them confirmed. If the in-game calendar disagrees, the game wins. Where the October 26, 2026 wiki schedule and cpt-hedge.com disagree, say both.

NOT YET KNOWN: later server batches after 3-164 and their dates; faction matchmaking; Console mini-game rules; Desert Storm rescue numbers (that page still says the changes are not live); Summon Protector's effect; the Desert Protector conversion percent (skills and the Protector's Field table are in the section below); Global Expedition area buffs other than S7-1 Area 1, and the Season 7 shard payout table; Season 7 Awakening Swap rules beyond the open day; the item contents of the reward-tier pictures.

REPORTED BY CPT-HEDGE (unofficial): servers 3-164 started the pre-season on November 9, 2026 and the season on November 23, 2026. Day 1 is a Monday. Eight weeks. Other servers later, no dates given. Theme: return to the golden sands. The Pharaoh returns through Captain Jones.

The October schedule (WK1 Purge for 7 days, Temple Conquest only through level 4, Worm Slayer in weeks 3-7, summary only in week 8) is still the official early calendar. cpt-hedge.com's later first-batch calendar says Purge Action runs days 1-9, Temple Conquest opens Lv1-2 on day 15, Lv1-4 on day 22, Lv1-6 on day 29, and Lv1-7 on day 36, Sandworm Crisis is days 1-14 before Worm Slayer, and there is a mid-season Gold Dust settlement at the end of day 28 plus the week-8 final. Shared dates: cities Lv1-Lv6 on days 3, 6, 10, 13, 17, 20. Strongholds days 1-14. Return of the Dead on days 9, 12, 16, 19, 23, 26 (30 waves, 10,800 War Merit and 1,800 Diamonds if all 30 are held). Global Expedition phases days 4-17, 18-31, 32-49. Trade Posts levels 1-2 on days 14, 21, 28, 35, 42 and levels 3-4 on days 18, 25, 32, 39, 46. Capitol on day 28. Golddust Conquest on days 24, 27, 31, 34, 38, 41, 45, 48. Faction Duel on day 49.

Map, unofficial: square desert, level-7 Great Pyramid in the center with +10% march speed. 100 cities, 30 temples, 10 trade posts, 4 Consoles. Capture limits 8 cities, 8 strongholds, 3 temples. An alliance cannot hold a Sandworm Temple and an Inferno Temple together. Cities produce 100 to 600 Gold Dust per hour from level 1 to 6. Strongholds produce 300 to 600 Mithril per hour. Buffs on a city or stronghold turn on only when that area is 80% green. Temple skills: Starlit Wormhole, Sandworm Nest, Tempest Targeted Strike, Fountain Building Maintenance, Lightning Thunder Pulse, Inferno Flame Storm, Moonlight Lunar Inversion. Those names are not the three on the October official image (Tranquil Rewind, Thunder Feathers, Warlord Missile). Say the sources differ.

Base skin, unofficial: Meow-lody. Mummy Attack +5%, Summon Protector (effect unknown), Desert Gift when the base is liked. Warrior's Monument up to +5% S7 Gift Chest chance from rallies. Hospital Enhanced is +25% PvP unit death reduction. Murphy, Carlie, and McGregor each take 5% less damage from monsters.

Heroes, unofficial: Carlie Aircraft (Dawnbound Pact), McGregor Missile (Pinning Fire), Murphy Tank (Dawnbreak Bulwark). All three open on day 4. Unlock is 5 stars, Exclusive Weapon level 20, and 50 shards. A 7-day login gives 25 choice chests for those three. The shop chest with the same name is Season 6 shards. No new UR promotion hero. From week 3 you can still promote Mason, Violet, Scarlett, Sarah, Venom, or Braz if you have not, using an older badge. Season 7 does not give a free badge. The seasonal store sells at most one.

Combat Lab, unofficial: headquarters 25, Power Cells, daily plans at 00:00 server time in Development, Support, and Offense. Compute Power, each plan once a day, one Support and one Offense active together. Targeted Swap from lab level 3. Stars at lab levels 1, 6, 10, 15, and 20. Protector Supplies unlocks at lab level 4. The Dec 1 guide also adds Oasis Raid, Bug Hunt, and Diamond Bounty. The full plan list with star values is in the combat plans section below. The October preview names Call for Help and Mummy Army are not in the later list. Day 1, the Season 3 comparison, and the building cost tables are in the sections below.

Rewards, unofficial: mid-season Gold Dust tiers start at 1.8M for tier 1, and the Curse Research Lab must be level 5. Final tiers can also be reached with Total War Merit plus a Gold Dust floor. Tier 8 is also unlocked by using any Alliance Skill once. Faction ranking rewards need Curse Research Lab level 20. The building page calls that stat Virus Resistance. The season guides call it Curse Resistance.

Professions, unofficial: 21 seasonal skills, profession cap 100, 41 points to max as Engineer and 42 as Warleader. The full list with effects is in the profession section below. Double Greenification is profession level 35 (5 by 5, from day 17). Nature's Touch is profession level 60 (11 by 11, 47.5-hour cooldown, from day 29). Shadow Base is Warleader only at level 100.

Desert Storm, unofficial and still described as not live: a tighter map, Recon Plane rescues, faster garrison, and battlefield achievements. No rescue numbers.

Tactics Cards, Desert Protectors, the Alliance Center, Faction War Ranks, profession skills, the Day 1 checklist, the Season 3 comparison, building costs, and Combat Plans below are REPORTED BY CPT-HEDGE (unofficial). Say that when you use them. The Faction War Rank table, daily stipend, and settlement packages are in the rewards section.

${SEASON7_COMMUNITY_DAY1}

${SEASON7_COMMUNITY_VS_S3}

${SEASON7_COMMUNITY_BUILDINGS}

${SEASON7_COMMUNITY_COMBAT_PLANS}

${SEASON7_COMMUNITY_REWARDS}

${SEASON7_COMMUNITY_TACTICS}

${SEASON7_COMMUNITY_PROTECTORS}

${SEASON7_COMMUNITY_ALLIANCE_CENTER}

${SEASON7_COMMUNITY_PROFESSIONS}

Do not describe the October 21, 2026 Crystal Shop or the October 26-November 1 check-in as Season 7 features.
`;
}
