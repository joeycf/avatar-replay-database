## ⚠ ACTION REQUIRED

7 self-expiring gate(s) are due:

- **iroh** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "over the course of the season" (https://store.steampowered.com/api/appdetails?appids=2424420) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. The accent is already derived: --char-iroh #FCB26F in design/handoff/tokens.css and app/app.config.ts. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **ty-lee** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "over the course of the season" (https://store.steampowered.com/api/appdetails?appids=2424420) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. The accent is already derived: --char-ty-lee #F59ECF in design/handoff/tokens.css and app/app.config.ts. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **lin-beifong** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "over the course of the season" (https://store.steampowered.com/api/appdetails?appids=2424420) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. The accent is already derived: --char-lin-beifong #A8BEAC in design/handoff/tokens.css and app/app.config.ts. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **bolin** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "over the course of the season" (https://store.steampowered.com/api/appdetails?appids=2424420) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. The accent is already derived: --char-bolin #D3D979 in design/handoff/tokens.css and app/app.config.ts. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **year-1-vote-winner** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "the winner of the Year 1 Character Vote" (https://store.steampowered.com/api/appdetails?appids=2424420) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. Get an accent from a Claude Design session — never invent one — and add --char-<id> to design/handoff/tokens.css AND accents in app/app.config.ts; scripts/characters.ts fails on either one missing. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **tagah** (unreleased-character, due 2026-12-14)
  REVIEW — this is a look-again date, NOT a release date. The vendor's own words are still "for FREE later this year" (https://x.com/avatar_fighters/status/2080398201811558791) and it has published no date. Run `npm run data:roster-check` — it reads Valve's achievement schema for app 2424420, which gains an `ach_match_won_<token>` row the day a fighter ships and is the only complete machine-readable enumeration of this roster. IF THEY HAVE SHIPPED: add a ROSTER row in scripts/characters.ts with the vendor's SHORT display name (the achievement text and the patch notes, never the handoff's longer form), its `steamToken` from that schema, its `siteKey` if the paramountgames widget now lists it, its nation, and the aliases its uploaders actually write — respecting BANNED_ALIASES, which already refuses `Beifong` because two Beifongs cannot share a surname. Add its THREE supports to SUPPORTS with an index row id each; a support with no index row stays out. The accent is already derived: --char-tagah #F7E6C3 in design/handoff/tokens.css and app/app.config.ts. Drop this row from UNRELEASED, then run `npm run data:characters` and `npm run data:art`. IF THEY HAVE NOT SHIPPED: re-date `reviewAfter` and say in the note what you checked — do not delete the row, and do not write a release date the vendor has not published.

- **patch-table** (stale-patch-table, due 2026-11-05)
  The newest patch in scripts/patches.ts is 2026-11-05, 42 days old (threshold 40). Run `npm run data:patch-check` against the vendor's own feed. IF A PATCH SHIPPED and is not in the table, every replay since is filed under the previous token — it renders, it filters, and it is wrong. IF GENUINELY NOTHING SHIPPED, run it as `npm run data:patch-check -- --confirm-quiet` and commit scripts/patches.ts: that records today and quiets this for 40 days. Do not raise STALE_PATCH_DAYS to silence it — patches.ts measured it off this table's own gaps (6, 8 and 27 days) at n = 3 and says so.


## ⚠ AN UNRELEASED FIGHTER MAY HAVE SHIPPED

- **tagah** appears in parser residue. Promote it — see scripts/expiries.ts.

# Avatar Legends pipeline report

- **1537** published record(s) · **720** player(s) · **12** fighter(s) · **36** support(s)
- **1157** record(s) state at least one support (75.3%) — the support is a SECOND NAMESPACE and never enters `Side.characters` (checklist 13)
- **124** mirror match(es) (8.1%)
- **145** pending review item(s) — absent from the site, never guessed
- **0** duplicate id(s) resolved by intake precedence
- **0** of 0 confirmed character-named player(s) present; every other handle resolves to no fighter and no support
- **0** record(s) held on 0 unconfirmed fighter- or support-named handle(s) — absent from the site until confirmed (checklist 5n)

## Per intake

The corpus unit is the SET, not the game: durations run 184s to 7,112s and the whole-video
records on these channels are sets. `too-short` is judged against the floor in brackets and
`too-long` against the ceiling — set on aegisEsports alone, where six whole-tournament VODs
of 4,840-7,112s would each become ONE record standing for a whole bracket (checklist 5t).

| intake | source | raw | marked | parsed | published | too-short (floor) | too-long (ceil) | live | rejects naming a character |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aegisEsports | aegisEsports | 407 | 92 | 76 | 76 | 0 (120s) | 16 (3600s) | 0 | 0 |
| still | still | 201 | 122 | 62 | 62 | 8 (120s) | 0 (—) | 0 | 28 |
| ndyTv | ndyTv | 3997 | 75 | 42 | 42 | 0 (120s) | 0 (—) | 0 | 0 |
| toledoLocals | toledoLocals | 982 | 46 | 46 | 46 | 0 (120s) | 0 (—) | 0 | 0 |
| arinKarin | arinKarin | 205 | 23 | 10 | 10 | 0 (120s) | 0 (—) | 0 | 1 |
| cow | cow | 100 | 35 | 26 | 26 | 0 (120s) | 0 (—) | 0 | 1 |
| saltyRecoveryCenter | saltyRecoveryCenter | 212 | 20 | 19 | 19 | 0 (120s) | 0 (—) | 0 | 0 |
| skeet | skeet | 138 | 22 | 18 | 18 | 0 (120s) | 0 (—) | 0 | 0 |
| unrivaledTournaments | unrivaledTournaments | 216 | 15 | 15 | 15 | 0 (120s) | 0 (—) | 0 | 0 |
| normalMs | normalMs | 496 | 32 | 22 | 22 | 0 (120s) | 0 (—) | 0 | 0 |
| rood | rood | 59 | 33 | 32 | 32 | 0 (120s) | 0 (—) | 0 | 1 |
| an11Mo | an11Mo | 57 | 34 | 33 | 33 | 1 (120s) | 0 (—) | 0 | 0 |
| natsuXenoblade _(watch)_ | natsuXenoblade | 183 | 20 | 6 | 6 | 0 (120s) | 0 (—) | 0 | 1 |
| takeANappa | takeANappa | 334 | 43 | 11 | 11 | 17 (120s) | 0 (—) | 0 | 5 |
| versusFestival | versusFestival | 526 | 8 | 8 | 8 | 0 (120s) | 0 (—) | 0 | 0 |
| avianZebra | avianZebra | 43 | 10 | 10 | 10 | 0 (120s) | 0 (—) | 0 | 0 |
| kmlTournaments | kmlTournaments | 1846 | 7 | 7 | 7 | 0 (120s) | 0 (—) | 0 | 0 |
| teo1029 | teo1029 | 17 | 13 | 11 | 11 | 0 (120s) | 0 (—) | 0 | 1 |
| mysteryRacer21 _(watch)_ | mysteryRacer21 | 315 | 7 | 7 | 7 | 0 (120s) | 0 (—) | 0 | 0 |
| xcaliburBladez _(frozen)_ | xcaliburBladez | — | — | — | 6 | — | — | — | — |
| schoolBus | schoolBus | 308 | 12 | 6 | 6 | 0 (120s) | 0 (—) | 0 | 4 |
| superSalemFighters | superSalemFighters | 347 | 13 | 13 | 13 | 0 (120s) | 0 (—) | 0 | 0 |
| redVsFantasy | redVsFantasy | 601 | 98 | 9 | 9 | 0 (120s) | 0 (—) | 0 | 33 |
| mikeyChiFgc | mikeyChiFgc | 23 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| kang | kang | 3 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| phoenixWrong | phoenixWrong | 26 | 5 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 2 |
| kovac _(frozen)_ | kovac | — | — | — | 2 | — | — | — | — |
| atma00 | atma00 | 16 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| towito _(frozen)_ | towito | — | — | — | 2 | — | — | — | — |
| redblade | redblade | 52 | 2 | 1 | 1 | 0 (120s) | 0 (—) | 0 | 0 |
| saxxiefone | saxxiefone | 15 | 4 | 2 | 2 | 0 (120s) | 0 (—) | 0 | 2 |
| drewShoto _(frozen)_ | drewShoto | — | — | — | 3 | — | — | — | — |
| replayTheater _(index, cursor)_ | replayTheater | — | — | — | 1020 | — | — | — | — |

_The collapse guard needs a per-intake loss of >10% AND >20 records. 9 of 33 intake(s)_
_with records commit more than 20, so on the other 24 its second arm cannot fire at all_
_(checklist 7b). For those the live protection is the freeze pin, the freezeWatch rows and_
_this table — so every loss the guard cannot refuse is printed below._

✓ no intake lost a record this run.

### Index intake — Replay Theater

Fetched by the daily cron and ADD-ONLY: a committed record is carried whether or not the
catalogue still lists it, so this count can only rise. The cron does not depend on the pull
succeeding — on any failure there is no dump, the committed records are carried against the
pin, and the run stays green (checklist 12d, 9c).

Rebuilt from a **cursor delta**: 0 built this run, 1020 carried (add-only), **1020** total; pin 1020. "Not in this pull" is withheld: on a cursor morning it is every record older than the pages read and means nothing.

Rows the build refused, counted never guessed: 0 placeholder handle(s), 0 before the 2026-07-23 floor, 0 live, 0 whole-video row(s) under 120s, 0 excluded by hand, 0 duplicate record id(s) inside the dump. Rows whose own game label is not this game's are refused one stage earlier, by the fetcher, and counted as 0 above (checklist 12a).

Segment ids: **0** row(s) took a `videoId@startSeconds` id and **0** took the bare YouTube id. The boundary is `segmentOffsetMinShare` on a SINGLE-row video (types/index.ts: 26 of 29 single-row offsets are 5-51s intro skips, and the two real segments sit at 50% and 56% of their VOD) and "every row" on a multi-row one, where a t=0 first segment is still a segment.

## Match identity — a REPORT-ONLY tier (checklist 2b)

A signature is normalized handle pair × fighter pair × played-on day. It is a HYPOTHESIS
about footage identity, not a verdict: the RUNBACK is a legitimate collision — same two
players, same two fighters, same day, winners final then grand final — so nothing is dropped
on it. Composite segment ids stay the mechanism for index-within-VOD.

- **86** signature(s) cover more than one record, **174** record(s) in all (11.3% of the archive)
- **0** of those span more than one intake — the case the intake key cannot see
- every one is queued as `duplicate-candidate` and every one is still published

- `guessing-game vs inahk` on `kyoshi / ozai`, 2026-12-07: `IlDHNVty54I@3052` (replayTheater), `IlDHNVty54I@7194` (replayTheater)
- `adisan vs guessing-game` on `ozai / zuko`, 2026-12-07: `IlDHNVty54I@5859` (replayTheater), `IlDHNVty54I@9300` (replayTheater)
- `adisan vs moldynugget` on `kyoshi / zuko`, 2026-12-07: `IlDHNVty54I@8116` (replayTheater), `IlDHNVty54I@9639` (replayTheater)
- `k7-showoff vs ryuki` on `aang / zaheer`, 2026-12-07: `T_Hh-ajOymg@10921` (replayTheater), `T_Hh-ajOymg@6859` (replayTheater)
- `kreation vs lapulga` on `kyoshi / toph`, 2026-12-05: `hif2X4bGRn4@4381` (replayTheater), `hif2X4bGRn4@5592` (replayTheater)
- `awanderingtanuki vs guessing-game` on `ozai / toph`, 2026-12-03: `W0y_Xk3_NNU@5535` (replayTheater), `W0y_Xk3_NNU@7025` (replayTheater)
- `kitoro vs roadery` on `nightmare-korra / zaheer`, 2026-12-02: `Hts5Xwla4ws@1676` (replayTheater), `Hts5Xwla4ws@5942` (replayTheater)
- `eutro vs roadery` on `nightmare-korra / sokka`, 2026-12-02: `Hts5Xwla4ws@4720` (replayTheater), `Hts5Xwla4ws@6592` (replayTheater)
- `arthurcartasx vs kreation` on `kyoshi / toph`, 2026-11-28: `rFookjpejZQ@448` (replayTheater), `rFookjpejZQ@5223` (replayTheater)
- `dabna vs liamgrayson` on `kyoshi / ozai`, 2026-11-27: `tWcjPzfq5Tw@1068` (replayTheater), `tWcjPzfq5Tw@4830` (replayTheater)
- `1999-honda-civic vs cow` on `sokka / toph`, 2026-11-23: `p7aQo5wUkl4@10528` (replayTheater), `p7aQo5wUkl4@9386` (replayTheater)
- `crocks vs receita-federal` on `kyoshi / zaheer`, 2026-11-20: `bVdSwrnEShc@30707` (replayTheater), `bVdSwrnEShc@32829` (replayTheater)
- … 74 more

## Misses, per intake

Most of the miss rate is the gate working: 45,992 uploads carry 454 marked titles, so
`no-marker` is the whole of the other 45,538 and is correct on every one. The columns that
name a PARSER problem are `no-char`, `no-handle`, `slot-ambiguous` and `support-overlap`.
`matchup-only` is checklist 5r: both sides named a fighter and NEITHER named a person, which
is CPU or arcade footage rather than a match — it is refused, never queued, because there is
no player to complete.

| intake | no-marker | before-floor | live | too-short | too-long | no-vs | vs-count | no-char | no-handle | matchup-only | slot-ambiguous | support-overlap | excluded |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aegisEsports | 315 | 0 | 0 | 0 | 16 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| still | 79 | 0 | 0 | 8 | 0 | 31 | 0 | 18 | 2 | 0 | 0 | 1 | 0 |
| ndyTv | 3922 | 0 | 0 | 0 | 0 | 0 | 0 | 33 | 0 | 0 | 0 | 0 | 0 |
| toledoLocals | 936 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| arinKarin | 182 | 11 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| cow | 65 | 1 | 0 | 0 | 0 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| saltyRecoveryCenter | 192 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| skeet | 116 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unrivaledTournaments | 201 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| normalMs | 464 | 8 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| rood | 26 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| an11Mo | 23 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| natsuXenoblade | 163 | 10 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| takeANappa | 291 | 0 | 0 | 17 | 0 | 13 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| versusFestival | 518 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| avianZebra | 33 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kmlTournaments | 1839 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| teo1029 | 4 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| mysteryRacer21 | 308 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| schoolBus | 296 | 2 | 0 | 0 | 0 | 3 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| superSalemFighters | 334 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redVsFantasy | 503 | 0 | 0 | 0 | 0 | 88 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| mikeyChiFgc | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kang | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| phoenixWrong | 21 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| atma00 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redblade | 50 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| saxxiefone | 11 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Slot order, per intake — both sides tallied

The parser resolves by roster membership and only RECORDS which slot held the fighter
(types/index.ts SlotOrder). `tie-broken` is the one branch where the declared order decided:
both readings of a bracketed side resolved. Stage 0 measured that branch at ZERO sides after
the decoration strips and FIVE before them, so a rising rate means the strips have stopped
covering a channel — which is why this is printed rather than merely collected.

| intake | declared | handle-outside | chars-outside | handle-first-bare | pair-chars-outside | tie-broken | overlap | sides |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aegisEsports | pair-chars-outside | 0 | 0 | 0 | 152 | 0 (0.0%) | 0 | 152 |
| still | handle-outside | 120 | 1 | 3 | 0 | 1 (0.8%) | 1 | 124 |
| ndyTv | handle-outside | 84 | 0 | 0 | 0 | 0 (0.0%) | 0 | 84 |
| toledoLocals | handle-outside | 92 | 0 | 0 | 0 | 0 (0.0%) | 0 | 92 |
| arinKarin | handle-outside | 20 | 0 | 0 | 0 | 0 (0.0%) | 0 | 20 |
| cow | handle-outside | 52 | 0 | 0 | 0 | 0 (0.0%) | 0 | 52 |
| saltyRecoveryCenter | handle-outside | 38 | 0 | 0 | 0 | 0 (0.0%) | 0 | 38 |
| skeet | handle-outside | 36 | 0 | 0 | 0 | 0 (0.0%) | 0 | 36 |
| unrivaledTournaments | handle-outside | 30 | 0 | 0 | 0 | 0 (0.0%) | 0 | 30 |
| normalMs | handle-outside | 44 | 0 | 0 | 0 | 0 (0.0%) | 0 | 44 |
| rood | handle-outside | 44 | 0 | 20 | 0 | 0 (0.0%) | 1 | 64 |
| an11Mo | handle-outside | 66 | 0 | 0 | 0 | 0 (0.0%) | 0 | 66 |
| natsuXenoblade | handle-outside | 12 | 0 | 0 | 0 | 0 (0.0%) | 0 | 12 |
| takeANappa | chars-outside | 8 | 14 | 0 | 0 | 0 (0.0%) | 0 | 22 |
| versusFestival | handle-outside | 16 | 0 | 0 | 0 | 0 (0.0%) | 0 | 16 |
| avianZebra | handle-outside | 20 | 0 | 0 | 0 | 0 (0.0%) | 0 | 20 |
| kmlTournaments | handle-outside | 14 | 0 | 0 | 0 | 0 (0.0%) | 0 | 14 |
| teo1029 | handle-outside | 22 | 0 | 0 | 0 | 0 (0.0%) | 0 | 22 |
| mysteryRacer21 | handle-outside | 14 | 0 | 0 | 0 | 0 (0.0%) | 0 | 14 |
| schoolBus | handle-first-bare | 8 | 4 | 0 | 0 | 0 (0.0%) | 0 | 12 |
| superSalemFighters | handle-outside | 26 | 0 | 0 | 0 | 0 (0.0%) | 0 | 26 |
| redVsFantasy | handle-outside | 16 | 0 | 2 | 0 | 0 (0.0%) | 0 | 18 |
| mikeyChiFgc | handle-outside | 6 | 0 | 0 | 0 | 0 (0.0%) | 0 | 6 |
| kang | handle-outside | 6 | 0 | 0 | 0 | 0 (0.0%) | 0 | 6 |
| phoenixWrong | handle-outside | 6 | 0 | 0 | 0 | 0 (0.0%) | 0 | 6 |
| atma00 | handle-outside | 6 | 0 | 0 | 0 | 0 (0.0%) | 0 | 6 |
| redblade | handle-outside | 2 | 0 | 0 | 0 | 0 (0.0%) | 0 | 2 |
| saxxiefone | handle-first-bare | 0 | 0 | 4 | 0 | 0 (0.0%) | 0 | 4 |

_A `chars-outside` share on a channel declared `handle-first-bare` is that channel reading its_
_own inconsistency rather than the parser guessing — schoolBus flips orientation inside one_
_title and the tally is where that shows._

## The support namespace (checklist 13)

A support is not a second character: it has no page, no usage share and no presence in
`Side.characters`. The two vocabularies OVERLAP — `Katara` is a launch fighter AND Avatar
Aang's support — so a span that resolves in both beside another character span is queued as
`support-overlap` and never guessed. `owner mismatch` is the partition invariant firing: every
attested support appears under exactly one fighter across all 516 catalogue sides, so a
support on a side whose fighter does not own it is a parse error, and the support is dropped
while the record is kept.

| intake | sides with a support | kept | owner mismatch | overlaps queued | description-tier records |
| --- | ---: | ---: | ---: | ---: | ---: |
| still | 0 | 0 | 0 | 1 | 0 |
| cow | 50 | 50 | 0 | 0 | 0 |
| skeet | 2 | 2 | 0 | 0 | 0 |
| normalMs | 28 | 28 | 0 | 0 | 0 |
| rood | 32 | 32 | 0 | 1 | 0 |
| an11Mo | 64 | 64 | 0 | 0 | 0 |
| natsuXenoblade | 10 | 9 | 1 | 0 | 0 |
| takeANappa | 22 | 22 | 0 | 0 | 0 |
| avianZebra | 20 | 20 | 0 | 0 | 0 |
| teo1029 | 20 | 20 | 0 | 0 | 0 |
| redVsFantasy | 1 | 1 | 0 | 0 | 0 |
| mikeyChiFgc | 6 | 6 | 0 | 0 | 0 |
| kang | 6 | 6 | 0 | 0 | 0 |
| phoenixWrong | 6 | 6 | 0 | 0 | 0 |
| atma00 | 6 | 6 | 0 | 0 | 0 |
| saxxiefone | 2 | 2 | 0 | 0 | 0 |

## Played-on dates (checklist 5s)

Where a channel titles a set with the day it was PLAYED, that day is the record date and
`publishedAt` is kept beside it. Keyed on publishedAt instead, that channel's whole corpus
is misdated AND its backlog is credited to the weeks it was uploaded in — which is how a
corpus looks like it is accelerating while ambient volume is flat.

- **still**: 75 marked upload(s) dated from the title, 8 token(s) refused as outside the 26-day bound, 39 carrying no token at all; largest lag used 26 day(s)

## Duration histogram, per intake

Both edges are re-derived from this table rather than from a comment: the floor (120s
default) and the ceiling (declared on one channel). `match-shaped misses` are uploads whose
TITLE parsed as a matchup and whose duration refused them — the population a different floor
or ceiling would admit.

| intake · population | 0 (live/unknown) | 1–29s | 30–119s | 120–299s | 300–899s | 900–1799s | 1800–3599s | 3600s+ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| aegisEsports · records | 0 | 0 | 0 | 9 | 63 | 4 | 0 | 0 |
| aegisEsports · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| aegisEsports · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 16 |
| still · records | 0 | 0 | 0 | 1 | 38 | 4 | 12 | 7 |
| still · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| still · other misses | 0 | 4 | 4 | 2 | 5 | 14 | 19 | 12 |
| ndyTv · records | 0 | 0 | 0 | 5 | 36 | 1 | 0 | 0 |
| ndyTv · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ndyTv · other misses | 0 | 0 | 0 | 2 | 31 | 0 | 0 | 0 |
| toledoLocals · records | 0 | 0 | 0 | 22 | 24 | 0 | 0 | 0 |
| toledoLocals · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| toledoLocals · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| arinKarin · records | 0 | 0 | 0 | 1 | 6 | 3 | 0 | 0 |
| arinKarin · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| arinKarin · other misses | 0 | 0 | 0 | 0 | 9 | 2 | 1 | 1 |
| cow · records | 0 | 0 | 0 | 0 | 3 | 6 | 10 | 7 |
| cow · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| cow · other misses | 0 | 0 | 0 | 0 | 1 | 1 | 2 | 5 |
| saltyRecoveryCenter · records | 0 | 0 | 0 | 7 | 12 | 0 | 0 | 0 |
| saltyRecoveryCenter · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| saltyRecoveryCenter · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| skeet · records | 0 | 0 | 0 | 8 | 2 | 0 | 6 | 2 |
| skeet · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| skeet · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 0 |
| unrivaledTournaments · records | 0 | 0 | 0 | 0 | 15 | 0 | 0 | 0 |
| unrivaledTournaments · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unrivaledTournaments · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| normalMs · records | 0 | 0 | 0 | 0 | 13 | 6 | 3 | 0 |
| normalMs · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| normalMs · other misses | 0 | 0 | 2 | 0 | 3 | 3 | 2 | 0 |
| rood · records | 0 | 0 | 0 | 2 | 19 | 8 | 3 | 0 |
| rood · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| rood · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| an11Mo · records | 0 | 0 | 0 | 0 | 1 | 11 | 14 | 7 |
| an11Mo · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| an11Mo · other misses | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| natsuXenoblade · records | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| natsuXenoblade · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| natsuXenoblade · other misses | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 8 |
| takeANappa · records | 0 | 0 | 0 | 0 | 3 | 5 | 1 | 2 |
| takeANappa · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| takeANappa · other misses | 0 | 5 | 12 | 0 | 0 | 0 | 0 | 15 |
| versusFestival · records | 0 | 0 | 0 | 1 | 7 | 0 | 0 | 0 |
| versusFestival · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| versusFestival · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| avianZebra · records | 0 | 0 | 0 | 0 | 0 | 1 | 8 | 1 |
| avianZebra · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| avianZebra · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kmlTournaments · records | 0 | 0 | 0 | 0 | 7 | 0 | 0 | 0 |
| kmlTournaments · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kmlTournaments · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| teo1029 · records | 0 | 0 | 0 | 0 | 0 | 1 | 10 | 0 |
| teo1029 · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| teo1029 · other misses | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |
| mysteryRacer21 · records | 0 | 0 | 0 | 0 | 0 | 4 | 3 | 0 |
| mysteryRacer21 · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| mysteryRacer21 · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| schoolBus · records | 0 | 0 | 0 | 0 | 1 | 0 | 4 | 1 |
| schoolBus · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| schoolBus · other misses | 0 | 0 | 0 | 0 | 2 | 1 | 3 | 0 |
| superSalemFighters · records | 0 | 0 | 0 | 6 | 6 | 1 | 0 | 0 |
| superSalemFighters · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| superSalemFighters · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redVsFantasy · records | 0 | 0 | 0 | 0 | 3 | 1 | 4 | 1 |
| redVsFantasy · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redVsFantasy · other misses | 0 | 0 | 0 | 0 | 11 | 18 | 24 | 36 |
| mikeyChiFgc · records | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 |
| mikeyChiFgc · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| mikeyChiFgc · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kang · records | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 |
| kang · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kang · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| phoenixWrong · records | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 |
| phoenixWrong · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| phoenixWrong · other misses | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| atma00 · records | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| atma00 · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| atma00 · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redblade · records | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| redblade · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redblade · other misses | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| saxxiefone · records | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| saxxiefone · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| saxxiefone · other misses | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |

## Handles

- word count per side: 1 → 933 · 2 → 57 · 3 → 10 · 4 → 3 · 5 → 5 — the cap is 5 words (parse.ts MAX_HANDLE_WORDS). The real 4- and 5-word handles measured here are "OneDrive Isnt Signed In" and "Data Xigbar In Real Life"; a bump at 5 is where decoration leaks show first.
- 38 player(s) seen under more than one spelling; the display casing is the majority spelling, tie-broken toward mixed case, and the rest are kept as aliases
- placeholder handles refused: 0 on the channels, 0 in the catalogue. The predicate refuses by NAME only — `♱` (U+2671) is a REAL handle on arinKarin and in the catalogue, and the shared all-punctuation rule would delete it (checklist 12k).

## Registry invariant — no player is a fighter OR a support

Every handle in players.json was resolved through the roster matcher at parse time, across BOTH namespaces. 0 resolve to a character and are on the confirmed list (scripts/roster.ts): —.
Held for review: none.

## Tournament placements — Liquipedia Tier 1–2, CC BY-SA 3.0

2 events with placements read; 3 of 720 registry players carry a title (2 wins). 1 placed names are not in the registry yet — they are featured the day a replay of theirs is ingested, unless listed below as needing a human.

**Titled:** `precho` 1W/0R · `sachio` 0W/1R · `xcaliburbladez` 1W/0R

**Waiting for footage** (1): Doza

## Rejects — titles that name a character but did not parse, per intake

Grammar variants are found by reading REJECTS, not successes (checklist 5e). Ten samples per
intake; the count is the whole population. A `matchup-only` refusal is excluded by
construction — it names two fighters by definition and would drown the table.

**still** — 28

- `mgxGwnd8VQA` no-char: RANKED VS M3RCY AVATAR LEGENDS KYOSHI VS KATARA
- `V705I9vp5DU` no-vs: HIPPO TOPH "JiGGYNYC" MEGA SET | AVATAR LEGENDS | 10.06.26
- `sonBZGpEVCY` no-vs: THIS AANG PLAYER TAPPED IN | Sand(AANG) AVATAR LEGENDS MEGA SET | 10.06.2026
- `nw95XL29HfE` support-overlap: K7 ShowOff (Zaheer x Zuko) V.S. STiLL (Katara x Norra x Ozai) | AVATAR LEGENDS MEGA SET | 10.06.2026
- `Ac2f5AsTrk0` no-vs: Rookie Ranked 2 Chosen w/ Norra | Nightmare Korra First Ranked Matches | Avatar Legends
- `Bi-HvGJpGwY` no-vs: VOD Review Flow State #2: Korra/Zaheer CHEAP|Flow drain combo| Sozin Crit| Patch Talk|Avatar Legends
- `J1mJ6BVbfgc` no-handle: Avatar Legends Replay Takeover: Katara vs Korra Flow Dodge Nuance + Oki, Punishes & Spacing
- `-FeIkwePQZY` no-char: Kanna vs Master Pakku: Which Katara Support Is Actually Best? | Avatar Legends | 09.30.26
- `Q_tyc48-Y3I` no-vs: Reviewing the Evo France Avatar Legends Top 8 Live: Toph, Zaheer, Ozai, Azula
- `KkOTy8K7qmU` no-vs: AVATAR STATE BATTLES NORRA(STiLL) x AANGRY(KidKuroo) | AVATAR LEGENDS MEGA SET 09.22.26

**arinKarin** — 1

- `xBEhibYPh-U` no-handle: Avatar Legends - ArinKarin (Ozai) Vs ♱ (Azula)

**cow** — 1

- `sboJvXMQbsI` no-vs: Toph Universal Combo Video | Avatar Legends: The Fighting Game

**rood** — 1

- `zGRzZENO9N8` support-overlap: Rood (Aang / Katara / Zuko) vs Nasty_Attack (Ozai/Grappler) -  Avatar Legends  The Fighting Game

**natsuXenoblade** — 1

- `eat7lh5Rt_0` no-vs: Avatar Legends - Zuko [Mai] Day 1 Bread & Butter Combos

**takeANappa** — 5

- `lam4pjP0kS8` no-vs: Learning to endure the nightmare! Happy Halloween! - Avatar Legends Nightmare Korra Combo Trials!!
- `BEpnueLt0Ec` no-vs: I fear the Ozai reimagining was greatly over exaggerated..! - Avatar Legends Ranked Matches!
- `W1_-G1lVsGs` no-vs: 2000MR OZAI GAMEPLAY - Avatar Legends Ranked!
- `PGUYXwHR_x8` no-char: Ozai / Sozin Vs Paragon #6! Avatar Legends Tournament!
- `mGiMDzaWAIk` no-char: Ozai / Sozin VS PARAGON #5 Avatar Legends Tournament!

**teo1029** — 1

- `R7vv2xndExE` no-vs: [OUTDATED] Avatar Legends | Ozai/Sozin BnB and Advanced Combos

**schoolBus** — 4

- `ZLvvc1Hk7H8` no-char: [Avatar Legends] High Level FT10 SchoolBus (Korra) vs Monty's Mystery Mix (Norra)
- `ITxeAWOBB9g` no-vs: [Avatar Legends] Paragon Online Tournament #4 to Top8 with Korra (SchoolBus)
- `9sUXgo-WLyo` no-vs: [Avatar Legends] Paragon Online Tournament #4 run with Korra (SchoolBus)
- `SAPklV2CGKk` no-vs: [Avatar Legends] HIGH LEVEL KORRA MIRROR (SchoolBus vs Dinotail)

**redVsFantasy** — 33

- `dcy4oWsQ7lY` no-vs: How Kaiji Wins With Zuko's "Weakest" Support | Avatar Legends the Fighting Game
- `2eRqJQwKQ_A` no-vs: Learning Korra Tonraq from Solvé... | Avatar Legends the Fighting Game
- `kBOJzmIDu6U` no-vs: Reacting to - "Avatar Aang is Conceptually BROKEN" | Avatar Legends the Fighting Game
- `yVNQ6fyCBas` no-vs: How Many Zuko's Does it Take for RED to Learn a Combo...? | Avatar Legends the Fighting Game
- `8uO0BpxK_1c` no-vs: Can Brazilian Zaheer Secure a Pro Bending Circuit Spot...? | Avatar Legends the Fighting Game
- `g_p3WP3ikMA` no-vs: Korra Basics/Moveset Guide! (Part 1 of 2) | Avatar Legends the Fighting Game
- `J2C-6kUbLGg` no-vs: What LOCKED IN Korra gameplay looks like... | Avatar Legends the Fighting Game
- `iEBN4mUEUW4` no-vs: Is Hakoda a Top Tier Support??? | Avatar Legends the Fighting Game (MPGame Katara)
- `dPKAh1E13NM` no-vs: Ryuki on BUFFED Aang looks unstoppable... | Avatar Legends the Fighting Game
- `4fEUlWI3ssY` no-vs: Can I get Top 8 with a Week 1 Zuko..? | Avatar Legends the Fighting Game

**phoenixWrong** — 2

- `KFeJVJfVjBQ` no-vs: Optimizing Boomerang in Corner Combos (Sokka Guide, Avatar Legends)
- `w88a3uin2vo` no-vs: Learning Sokka from Avatar Legends in 7 Days

**saxxiefone** — 2

- `hK0PHTEZiEo` no-vs: The viewers PAID for this match in Avatar Legends to be streamed… | Saxxie (Zuko) highlights
- `mKKKAksBoTQ` no-vs: Saxxie (Zuko) Tournament Highlights! Fire Nation Fridays via @ShiraiRyuTV | Avatar Legends

## Residue — text no roster span covered

A new nickname, a DLC fighter, an unverified support or an uploader typo surfaces here as a
counted line with its literal text instead of vanishing into a silently shorter side. One
name is known to be waiting in it: `Grappler` (once), which may not be added to
data/supports.json without footage — a support nobody has verified is a support nobody should
be able to parse into a record. `Hakoda` waited here until the index printed it (2026-10-15).

- 3× `OS NYC TAKEOVER Pool Paramount Studios`
- 2× `Aegis Esports run`
- 2× `Indie Slop Sponsored by STG CORSAIR TFG`
- 2× `Moscow Slam OhDatsApplesMate Donteyyy`
- 2× `run big chillin Sponsored by STG CORSAIR`
- 2× `Small Breakdown MU`
- 2× `Tier List`
- 2× `Water Whippin Wednesday v VOD`
- 1× `Aeduo UnsafeonHit Mix Masters`
- 1× `Aegis Esports Run`
- 1× `Aegis Run Sponsored by STG CORSAIR TFG`
- 1× `Aegis Run using Sponsored by STG CORSAIR TFG`
- 1× `Aegis with Ryuki`
- 1× `Agni Kai Arena League Trolli k Prize Pool Run October`
- 1× `Air Hoemads V S Pass Da Fist W W W v`
- 1× `ArinKarin`
- 1× `ASSUMING POSITION POWER`
- 1× `Back on MR Demon`
- 1× `Basic Movement`
- 1× `Basics Moveset Part`
- 1× `Big Mondays Sponsored by STG CORSAIR TFG`
- 1× `Biscuit BigBlack Mix Masters`
- 1× `Biscuit Kilo Quarter Mix Masters`
- 1× `Biscuit STiLL Mix Masters`
- 1× `Bohío Nexus REBORN Robin ft Punguinz Natsu Fooly Gh uly`
- 1× `Bread Butter`
- 1× `call me great Houzini way I make my flow gauge disappear`
- 1× `Can Brazilian Secure Bending Circuit Spot`
- 1× `Can I get with Week`
- 1× `Can I win FOUR Tournaments in row`
- 1× `Characters in TFG`
- 1× `CHRONICLES PART ROAD TO CHOSEN`
- 1× `closest KOTH event EVER`
- 1× `Cow Coaching Example Analyzing in`
- 1× `Europe has VERY strong Reacting to Mix Masters EU TFG`
- 1× `Every this was way too CLOSE`
- 1× `F L O W Z I`
- 1× `FACING MIGHTY SWEG JUST BEFORE CLOCKIN IN MEGA`
- 1× `FASTEST on Netplay Swergin`
- 1× `Featuring RED Princess Slim LKBlue DrsxDragon`
- … 173 more

> xcaliburBladez: frozen since 2026-08-23, 6 record(s) carried.
> kovac: frozen since 2026-08-08, 2 record(s) carried.
> towito: frozen since 2026-08-15, 2 record(s) carried.
> drewShoto: frozen since 2026-09-07, 3 record(s) carried.

_Generated 2026-12-17T15:50:28.251Z_
