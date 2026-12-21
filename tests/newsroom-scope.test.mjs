import test from "node:test";
import assert from "node:assert/strict";
import { isPostseason, newspaperMatchup } from "../scripts/newsroom-scope.mjs";

const qualifiers = new Set([1, 2, 3, 4, 5, 6]);
const matchup = (week, home, away, playoffTierType) => ({
  matchupPeriodId: week, home: { teamId: home },
  away: away == null ? null : { teamId: away }, playoffTierType,
});
const covers = (m) => newspaperMatchup(m, 14, qualifiers);
test("the final regular-season week still covers all teams", () => {
  assert.equal(isPostseason(14, 14), false);
  assert.equal(covers(matchup(14, 7, 8, "NONE")), true);
});
test("playoff coverage starts just after the configured regular season", () => {
  assert.equal(isPostseason(15, 14), true);
  assert.equal(isPostseason(15, 15), false);
  assert.equal(covers(matchup(15, 4, 5, "WINNERS_BRACKET")), true);
  assert.equal(covers(matchup(15, 3, 6)), true);
});
test("playoff coverage excludes non-qualifiers, consolation, and bye matchups", () => {
  assert.equal(covers(matchup(15, 7, 8, "NONE")), false);
  assert.equal(covers(matchup(15, 4, 8, "WINNERS_BRACKET")), false);
  assert.equal(covers(matchup(16, 5, 6, "LOSERS_CONSOLATION_LADDER")), false);
  assert.equal(covers(matchup(15, 1, null, "WINNERS_BRACKET")), false);
});
