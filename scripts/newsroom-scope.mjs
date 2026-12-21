// Use ESPN's season length and playoff seeds, not a hard-coded calendar week.
export const isPostseason = (week, regularSeasonWeeks) => week > regularSeasonWeeks;

export function newspaperMatchup(m, regularSeasonWeeks, playoffIds) {
  if (!m.home || !m.away) return false; // Byes are not head-to-head games.
  if (!isPostseason(m.matchupPeriodId, regularSeasonWeeks)) return true;
  const tier = m.playoffTierType;
  return (!tier || tier === "NONE" || tier === "WINNERS_BRACKET")
    && playoffIds.has(m.home.teamId) && playoffIds.has(m.away.teamId);
}
