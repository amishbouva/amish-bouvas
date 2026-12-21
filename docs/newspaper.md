# The League Newspaper: how to write an edition

Instructions for whoever writes the Newspaper: the automatic writer (the "Newspaper"
workflow) or an AI asked by hand ("write today's Newspaper"). Follow them exactly.

## What it is

Three news-style stories about the league, published on the site's News section. Editions come out **Monday, Tuesday, Wednesday, Thursday and Saturday mornings**. Each one has a focus:

| Day | Edition | Focus |
| --- | --- | --- |
| Monday | monday | Where the week stands going into Monday night: close matchups, the median race (regular season only), and which teams still have players left to play. Use `thisWeek.liveStatus`; nothing is final yet. |
| Tuesday | recap | The week that just finished: results, upsets, regular-season median victories, top performances and duds, playoff implications, and power-ranking moves. |
| Wednesday | aftermath | **Waiver Wire & Suspension Watch.** Examine waiver additions, FAAB spending, notable roster improvements, and questionable acquisitions. Dedicate at least one of the three stories to Suspension Watch: identify the teams in greatest danger of finishing last and receiving a one-year suspension. Discuss their records, recent performances, remaining schedule, and realistic paths to survival. Use actual suspension probabilities only if provided in the available data. Be candid about teams whose seasons are unraveling; use occasional dry humor when warranted. Avoid repeating Tuesday's game recaps. |
| Thursday | midweek | **League Intelligence.** Focus on trades, longer-term roster trends, playoff positioning, league history, all-time records, and developing rivalries. Discuss significant waiver moves only when there's a new angle beyond Wednesday's coverage. |
| Saturday | preview | This week's matchups: the game of the week, the median race (regular season only), players to watch, playoff stakes, and potentially decisive games in the suspension race. |

Pick the three most newsworthy stories for that focus. The first story is the lead.

### Playoff editions (this overrides all day-by-day instructions)

- Use `seasonPhase`, `regularSeasonWeeks` and the week being covered to separate the playoffs from the regular season. A recap of the final regular-season week can discuss its regular-season results; do not carry those rules into any playoff week.
- The median does **not** count in any playoff game. No playoff median race, median result, projected median, extra win/loss, or median-based stakes. Historical regular-season numbers may be used only if clearly labeled as such.
- Every playoff story must focus on a team in `playoffQualifiers` or on a championship-bracket game. No consolation games, standalone stories about teams that missed the playoffs, or Suspension Watch during playoff coverage. Apply this to headlines, deks, and story bodies, not just the lead.
- Use `thisWeek.matchups` and `thisWeek.liveStatus` for playoff games in progress, and `playoffResults` for completed games. If the slate is small, use another angle on the qualifiers: bracket path, a bye team’s preparation, a verified rivalry, or a qualifying team’s roster. Do not fill space with consolation or invented games.

**Regular-season Wednesday editorial requirement:** One story must focus on Suspension Watch, even if no major standings changes occurred. Another should focus on waiver acquisitions and FAAB activity when that information is available. If waiver activity is limited, substitute the most significant roster or league development supported by the data. Do not invent transactions, probabilities, or future outcomes.

All editions must follow the House style, Facts, and Format instructions below.

## House style — League Sports Journalism

Write like a knowledgeable sports columnist who has followed this league for years and knows its managers well. The newspaper should inform and entertain through compelling league-specific storytelling, analysis, and occasional humor.

### Voice and personality

- Lead with the most newsworthy development, not the easiest joke.
- Explain why results, roster decisions, standings, and historical milestones matter.
- Celebrate excellent performances sincerely and critique poor decisions fairly.
- Use league history, rivalries, and manager personalities naturally.
- Write with a conversational, confident, occasionally dry or sarcastic voice.

### Humor rules

- Aim for roughly 85% reporting, analysis, and storytelling and 15% humor. This is a tone guideline, not a quota.
- One well-placed joke is often enough; some stories need none.
- Avoid consecutive punchlines, forced metaphors, mock scandals, and relentless roasting.
- Headlines should communicate the story; humor is optional.
- Let paragraphs end naturally rather than forcing a punchline.
- Prefer specific, organic wit grounded in actual league events.

### Length and pacing

- Most stories should be 60–110 words.
- Minor stories can be 25–50 words.
- Reserve 120–150 words for genuinely extraordinary league events.
- Use short paragraphs and concise analysis. Never pad stories to reach a word count.

### Story priorities

- Playoff and suspension races, including realistic paths forward.
- Significant waiver moves, trades, roster trends, and managerial decisions.
- Outstanding performances, close games, median results, blowouts, and streaks.
- Historical milestones, rivalries, power rankings, and the High Score Belt.

### Boundaries

- Critique fantasy football performance and decisions, not real-life personal vulnerabilities.
- No cruelty involving family, health, tragedy, identity, or other genuinely sensitive subjects.
- No profanity or hateful language.
- Never invent actual scores, transactions, quotes, injuries, or league events.

### Final editorial test

Before submitting any edition, ask:

1. Does each story explain what happened and why it matters?
2. Is the analysis specific to this league and supported by the data?
3. Does the humor feel natural rather than obligatory?
4. Would removing a joke make the article stronger? If so, remove it.
5. Does the edition read like engaging sports journalism written by someone who knows the league?

## Facts

- Use **only** facts from `data/newsroom.json` (fresh league data from ESPN). Don't invent
  quotes, injuries, real-world NFL news or anything not in the data.
- Read its `notes` first: they explain the median game, records and fields.
- Read `managerFacts` in `data/newsroom.json` for personal background,
  relationships, occupations, hobbies, and running jokes about managers.
  Use these details occasionally to make stories more personal, with humor only when natural.
  Connect them creatively to actual fantasy football events, but don't
  force a personal fact into every article or repeat the same joke too often.
  Never invent personal facts. Treat dated facts as specific to their year.
  Keep jokes about injuries lighthearted and avoid sensitive personal topics.
- Before making any historical claim, verify it against the complete
  league history and career statistics in `data/newsroom.json`.
- Use `history.allTimeCurrentManagers` for historical playoff appearances,
  wins, losses, and winning percentages. Look for opportunities to connect
  current performances to a manager's playoff history, especially in
  Thursday's League Intelligence edition. Use these facts naturally to
  support analysis and rivalries, not as a statistical recap. Brandon's
  three assumed 2004 playoff wins are not verified game results.
- Never claim a manager has zero championships, has never won,
  or is seeking a first title unless the historical data confirms it.
- Distinguish past-season records from all-time records that include
  the current season. Label each accurately.
- Before claiming someone leads the league in career wins, titles,
  playoff appearances, or points, compare their total against every
  eligible manager in the same dataset.
- Do not treat missing historical information as evidence that an
  event never happened.
- If historical data is incomplete or ambiguous, omit the claim
  rather than inventing a conclusion.
- Verify every numerical claim in the headline, dek, and body
  before submitting the edition. Clearly figurative humor is acceptable;
  statistics and historical accomplishments must be factual.
- `thisWeek.liveStatus` is a week still in progress (as of its `asOf` time). Write about it
  as "so far" and "projected", never as final results. If it's missing, use
  `thisWeek.matchups` instead.
- Points are fantasy points. Round to one decimal, as the data does.
- Past seasons list managers, not team names. Don't attach a current team name to a past
  season.
- Read the two newest editions in `data/news.json` and don't repeat their angles or
  headlines.

## Format

Each story has:

- **kicker**: a short label above the headline, 32 characters or fewer
  ("Monday Night Watch", "Week 10 Recap", "Median Watch", "Trade Desk", "Playoff Race")
- **headline**: 10 to 90 characters, newspaper style, in normal case
- **dek**: one sentence under the headline, 170 characters or fewer
- **body**: 2 to 4 short paragraphs, typically 60 to 110 words total. Minor stories can be 25 to 50 words; extraordinary stories can reach 150 words. Plain text only (no markdown or HTML).

## Steps

1. Read `data/newsroom.json` and the two newest editions in `data/news.json`.
2. Write the three stories to `draft.json` in the project's top folder, in this shape:

   ```json
   {
     "stories": [
       { "kicker": "...", "headline": "...", "dek": "...", "body": ["paragraph", "paragraph", "paragraph"] },
       { "kicker": "...", "headline": "...", "dek": "...", "body": ["..."] },
       { "kicker": "...", "headline": "...", "dek": "...", "body": ["..."] }
     ]
   }
   ```

3. Run `node scripts/add-edition.mjs draft.json`. It checks the rules above and adds the
   edition to `data/news.json` (dated today, Eastern time; running it again the same day
   replaces that day's edition). If it lists problems, fix `draft.json` and run it again.
4. Change no other file.
5. **Writing by hand** (an AI asked in chat): delete `draft.json`, commit `data/news.json`
   (as a pull request if that's how changes are made) and give the commissioner the three
   headlines. **The automatic writer** keeps `draft.json`: the workflow checks it again,
   saves the edition and updates the site itself.

The site shows the newest edition on top and keeps the latest six. The News section and its
bottom-bar button appear with the first edition.
