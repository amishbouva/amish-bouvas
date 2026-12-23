import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import assert from "node:assert/strict";

const template = readFileSync(new URL("../site/template.html", import.meta.url), "utf8");
const start = template.indexOf("// High Score Belt Holder: highest single-week team score,");
const end = template.indexOf("  // Playoff odds: a second view", start);
assert.ok(start >= 0 && end > start);
const renderScript = template.slice(start, end);

const league = { seasonSuspension: { season: 2027, team: "The Pig Killers", rejoining: "Reggie Fisher" } };
const teams = [{id: 8, name: "VillageRd Buttkickers"}, {id: 14, name: "The Pig Killers"}];
const data = {
  season: 2026, regSeasonWeeks: 2, teams,
  games: [
    {p:1,h:[8,100.24],a:[14,90.1]},
    {p:2,h:[14,95.3],a:[8,100.25]},
    {p:3,h:[14,500],a:[8,100]},
  ],
};

function render(E, L=league) {
  const nodes = new Map();
  function el(tag, cls, text) {
    return { tag, cls, textContent: text, hidden: true, children: [], append(...items) { this.children.push(...items); } };
  }
  const document = { getElementById(id) { if (!nodes.has(id)) nodes.set(id, el("div")); return nodes.get(id); } };
  runInNewContext(renderScript, { E, L, document, el });
  return nodes;
}

test("Regular-season leader excludes playoff scores and duplicate matchups", () => {
  const E = structuredClone(data);
  E.games.push(E.games[0]);
  const holder = render(E).get("regular-season-points-content").children[0];
  assert.equal(holder.children[0].textContent, "VillageRd Buttkickers");
  assert.equal(holder.children[1].textContent, "200.49 points");
  assert.equal(holder.children[3].textContent, "2nd place: The Pig Killers · 185.40 points");
});

test("Confirmed suspension shows for the announcing and suspended seasons only", () => {
  for (const season of [2026,2027]) {
    const nodes = render({...data,season});
    assert.equal(nodes.get("season-suspension").hidden, false);
    assert.equal(nodes.get("h-season-suspension").textContent,"Suspended for 2027");
    assert.equal(nodes.get("season-suspension-content").children[0].children[0].textContent,"The Pig Killers");
    assert.equal(nodes.get("season-suspension-content").children[0].children[3].textContent,"Rejoining the league: Reggie Fisher");
  }
  assert.equal(render({...data,season:2028}).has("season-suspension-content"),false);
});


test("High Score Belt runner-up includes playoffs and excludes a duplicate current-week result", () => {
  const E = structuredClone(data);
  E.currentWeek = 3;
  E.current = [E.games[2]];
  const holder = render(E).get("high-score-belt-content").children[0];
  assert.equal(holder.children[0].textContent, "The Pig Killers");
  assert.equal(holder.children[1].textContent, "500.00 points");
  assert.equal(holder.children[3].textContent, "2nd place: VillageRd Buttkickers · 100.25 points · Week 2");
});
