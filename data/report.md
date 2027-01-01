## ⚠ ACTION REQUIRED

1 self-expiring gate(s) are due:

- **mysteryRacer21** (dormant-channel, due 2026-09-30)
  MysteryRacer21 has published nothing marked since 2026-09-30 — 93 days, past its 90-day watch. It held 6 record(s) at recon. Check the channel: if it has moved on to another game, set `frozen: { since, reason, records }` on its entry in scripts/channels.ts with the record count the last full parse produced — that pin is hard-asserted and is the deliberate-prune mechanism. If it is simply slow, push `freezeWatch.lastMarked` to its newest marked upload. Do not delete the channel: its committed records are still real.


# Avatar Legends pipeline report

- **1678** published record(s) · **747** player(s) · **13** fighter(s) · **36** support(s)
- **1298** record(s) state at least one support (77.4%) — the support is a SECOND NAMESPACE and never enters `Side.characters` (checklist 13)
- **136** mirror match(es) (8.1%)
- **154** pending review item(s) — absent from the site, never guessed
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
| still | still | 203 | 123 | 62 | 62 | 8 (120s) | 0 (—) | 0 | 29 |
| ndyTv | ndyTv | 4185 | 75 | 42 | 42 | 0 (120s) | 0 (—) | 0 | 0 |
| toledoLocals | toledoLocals | 982 | 46 | 46 | 46 | 0 (120s) | 0 (—) | 0 | 0 |
| arinKarin | arinKarin | 207 | 23 | 10 | 10 | 0 (120s) | 0 (—) | 0 | 1 |
| cow | cow | 101 | 36 | 26 | 26 | 0 (120s) | 0 (—) | 0 | 2 |
| saltyRecoveryCenter | saltyRecoveryCenter | 212 | 20 | 19 | 19 | 0 (120s) | 0 (—) | 0 | 0 |
| skeet | skeet | 138 | 22 | 18 | 18 | 0 (120s) | 0 (—) | 0 | 0 |
| unrivaledTournaments | unrivaledTournaments | 232 | 15 | 15 | 15 | 0 (120s) | 0 (—) | 0 | 0 |
| normalMs | normalMs | 496 | 32 | 22 | 22 | 0 (120s) | 0 (—) | 0 | 0 |
| rood | rood | 67 | 33 | 32 | 32 | 0 (120s) | 0 (—) | 0 | 1 |
| an11Mo | an11Mo | 58 | 35 | 33 | 33 | 1 (120s) | 0 (—) | 0 | 0 |
| natsuXenoblade _(watch)_ | natsuXenoblade | 186 | 20 | 6 | 6 | 0 (120s) | 0 (—) | 0 | 1 |
| takeANappa | takeANappa | 339 | 48 | 11 | 11 | 18 (120s) | 0 (—) | 0 | 7 |
| versusFestival | versusFestival | 528 | 8 | 8 | 8 | 0 (120s) | 0 (—) | 0 | 0 |
| avianZebra | avianZebra | 43 | 10 | 10 | 10 | 0 (120s) | 0 (—) | 0 | 0 |
| kmlTournaments | kmlTournaments | 2053 | 7 | 7 | 7 | 0 (120s) | 0 (—) | 0 | 0 |
| teo1029 | teo1029 | 17 | 13 | 11 | 11 | 0 (120s) | 0 (—) | 0 | 1 |
| mysteryRacer21 _(watch)_ | mysteryRacer21 | 315 | 7 | 7 | 7 | 0 (120s) | 0 (—) | 0 | 0 |
| xcaliburBladez _(frozen)_ | xcaliburBladez | — | — | — | 6 | — | — | — | — |
| schoolBus | schoolBus | 308 | 12 | 6 | 6 | 0 (120s) | 0 (—) | 0 | 4 |
| superSalemFighters | superSalemFighters | 364 | 13 | 13 | 13 | 0 (120s) | 0 (—) | 0 | 0 |
| redVsFantasy | redVsFantasy | 617 | 114 | 10 | 10 | 0 (120s) | 0 (—) | 0 | 44 |
| mikeyChiFgc | mikeyChiFgc | 23 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| kang | kang | 3 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| phoenixWrong | phoenixWrong | 26 | 5 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 2 |
| kovac _(frozen)_ | kovac | — | — | — | 2 | — | — | — | — |
| atma00 | atma00 | 16 | 3 | 3 | 3 | 0 (120s) | 0 (—) | 0 | 0 |
| towito _(frozen)_ | towito | — | — | — | 2 | — | — | — | — |
| redblade | redblade | 52 | 2 | 1 | 1 | 0 (120s) | 0 (—) | 0 | 0 |
| saxxiefone | saxxiefone | 16 | 4 | 2 | 2 | 0 (120s) | 0 (—) | 0 | 2 |
| drewShoto _(frozen)_ | drewShoto | — | — | — | 3 | — | — | — | — |
| replayTheater _(index, cursor)_ | replayTheater | — | — | — | 1160 | — | — | — | — |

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

Rebuilt from a **cursor delta**: 1 built this run, 1159 carried (add-only), **1160** total; pin 1160. "Not in this pull" is withheld: on a cursor morning it is every record older than the pages read and means nothing.

Rows the build refused, counted never guessed: 0 placeholder handle(s), 0 before the 2026-07-23 floor, 0 live, 0 whole-video row(s) under 120s, 0 excluded by hand, 0 duplicate record id(s) inside the dump. Rows whose own game label is not this game's are refused one stage earlier, by the fetcher, and counted as 0 above (checklist 12a).

Segment ids: **0** row(s) took a `videoId@startSeconds` id and **1** took the bare YouTube id. The boundary is `segmentOffsetMinShare` on a SINGLE-row video (types/index.ts: 26 of 29 single-row offsets are 5-51s intro skips, and the two real segments sit at 50% and 56% of their VOD) and "every row" on a multi-row one, where a t=0 first segment is still a segment.

Character or support strings the roster could not resolve EXACTLY (an alias-table
candidate, or a name the vendor has shipped since):
- 1× `Sonam`

## Match identity — a REPORT-ONLY tier (checklist 2b)

A signature is normalized handle pair × fighter pair × played-on day. It is a HYPOTHESIS
about footage identity, not a verdict: the RUNBACK is a legitimate collision — same two
players, same two fighters, same day, winners final then grand final — so nothing is dropped
on it. Composite segment ids stay the mechanism for index-within-VOD.

- **94** signature(s) cover more than one record, **190** record(s) in all (11.3% of the archive)
- **0** of those span more than one intake — the case the intake key cannot see
- every one is queued as `duplicate-candidate` and every one is still published

- `eutro vs roadery` on `kyoshi / sokka`, 2026-12-22: `40TMx0NBM_s@2353` (replayTheater), `40TMx0NBM_s@3673` (replayTheater)
- `eutro vs gracialchasm` on `sokka / sokka`, 2026-12-22: `40TMx0NBM_s@3335` (replayTheater), `40TMx0NBM_s@802` (replayTheater)
- `solve vs toonie03` on `nightmare-korra / sokka`, 2026-12-21: `31qt2sHHodc@11235` (replayTheater), `31qt2sHHodc@3452` (replayTheater)
- `biscuit vs shimmy-hendricks` on `aang / azula`, 2026-12-20: `2-Qo0BjjUu8@6799` (replayTheater), `2-Qo0BjjUu8@8108` (replayTheater)
- `fuerte vs kenecr-t` on `ozai / toph`, 2026-12-20: `8XOazPtOG5E@2306` (replayTheater), `8XOazPtOG5E@5908` (replayTheater)
- `gonemad vs zane` on `kyoshi / zaheer`, 2026-12-20: `WcH2RAOmueo@6391` (replayTheater), `WcH2RAOmueo@8510` (replayTheater)
- `cow vs solve` on `nightmare-korra / toph`, 2026-12-14: `9rdlLOCQyB4@10314` (replayTheater), `9rdlLOCQyB4@9085` (replayTheater)
- `guessing-game vs inahk` on `kyoshi / ozai`, 2026-12-07: `IlDHNVty54I@3052` (replayTheater), `IlDHNVty54I@7194` (replayTheater)
- `adisan vs guessing-game` on `ozai / zuko`, 2026-12-07: `IlDHNVty54I@5859` (replayTheater), `IlDHNVty54I@9300` (replayTheater)
- `adisan vs moldynugget` on `kyoshi / zuko`, 2026-12-07: `IlDHNVty54I@8116` (replayTheater), `IlDHNVty54I@9639` (replayTheater)
- `k7-showoff vs ryuki` on `aang / zaheer`, 2026-12-07: `T_Hh-ajOymg@10921` (replayTheater), `T_Hh-ajOymg@6859` (replayTheater)
- `kreation vs lapulga` on `kyoshi / toph`, 2026-12-05: `hif2X4bGRn4@4381` (replayTheater), `hif2X4bGRn4@5592` (replayTheater)
- … 82 more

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
| still | 80 | 0 | 0 | 8 | 0 | 32 | 0 | 18 | 2 | 0 | 0 | 1 | 0 |
| ndyTv | 4110 | 0 | 0 | 0 | 0 | 0 | 0 | 33 | 0 | 0 | 0 | 0 | 0 |
| toledoLocals | 936 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| arinKarin | 184 | 11 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| cow | 65 | 1 | 0 | 0 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| saltyRecoveryCenter | 192 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| skeet | 116 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| unrivaledTournaments | 217 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| normalMs | 464 | 8 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| rood | 34 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| an11Mo | 23 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| natsuXenoblade | 166 | 10 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| takeANappa | 291 | 0 | 0 | 18 | 0 | 17 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| versusFestival | 520 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| avianZebra | 33 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kmlTournaments | 2046 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| teo1029 | 4 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| mysteryRacer21 | 308 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| schoolBus | 296 | 2 | 0 | 0 | 0 | 3 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| superSalemFighters | 351 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redVsFantasy | 503 | 0 | 0 | 0 | 0 | 102 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| mikeyChiFgc | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| kang | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| phoenixWrong | 21 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| atma00 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redblade | 50 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| saxxiefone | 12 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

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
| redVsFantasy | handle-outside | 18 | 0 | 2 | 0 | 0 (0.0%) | 0 | 20 |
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
| redVsFantasy | 3 | 3 | 0 | 0 | 0 |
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

- **still**: 75 marked upload(s) dated from the title, 8 token(s) refused as outside the 26-day bound, 40 carrying no token at all; largest lag used 26 day(s)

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
| still · other misses | 0 | 4 | 4 | 3 | 5 | 14 | 19 | 12 |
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
| cow · other misses | 0 | 0 | 0 | 0 | 1 | 1 | 2 | 6 |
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
| an11Mo · other misses | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| natsuXenoblade · records | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| natsuXenoblade · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| natsuXenoblade · other misses | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 8 |
| takeANappa · records | 0 | 0 | 0 | 0 | 3 | 5 | 1 | 2 |
| takeANappa · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| takeANappa · other misses | 0 | 5 | 13 | 0 | 0 | 0 | 0 | 19 |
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
| redVsFantasy · records | 0 | 0 | 0 | 0 | 3 | 1 | 5 | 1 |
| redVsFantasy · match-shaped misses | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| redVsFantasy · other misses | 0 | 0 | 0 | 0 | 11 | 21 | 25 | 47 |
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

- word count per side: 1 → 935 · 2 → 57 · 3 → 10 · 4 → 3 · 5 → 5 — the cap is 5 words (parse.ts MAX_HANDLE_WORDS). The real 4- and 5-word handles measured here are "OneDrive Isnt Signed In" and "Data Xigbar In Real Life"; a bump at 5 is where decoration leaks show first.
- 39 player(s) seen under more than one spelling; the display casing is the majority spelling, tie-broken toward mixed case, and the rest are kept as aliases
- placeholder handles refused: 0 on the channels, 0 in the catalogue. The predicate refuses by NAME only — `♱` (U+2671) is a REAL handle on arinKarin and in the catalogue, and the shared all-punctuation rule would delete it (checklist 12k).

## Registry invariant — no player is a fighter OR a support

Every handle in players.json was resolved through the roster matcher at parse time, across BOTH namespaces. 0 resolve to a character and are on the confirmed list (scripts/roster.ts): —.
Held for review: none.

## Tournament placements — Liquipedia Tier 1–2, CC BY-SA 3.0

2 events with placements read; 3 of 747 registry players carry a title (2 wins). 1 placed names are not in the registry yet — they are featured the day a replay of theirs is ingested, unless listed below as needing a human.

**Titled:** `precho` 1W/0R · `sachio` 0W/1R · `xcaliburbladez` 1W/0R

**Waiting for footage** (1): Doza

## Rejects — titles that name a character but did not parse, per intake

Grammar variants are found by reading REJECTS, not successes (checklist 5e). Ten samples per
intake; the count is the whole population. A `matchup-only` refusal is excluded by
construction — it names two fighters by definition and would drown the table.

**still** — 29

- `Sahw27_KRQk` no-vs: Nightmare Korra Flow Reactions. guess more | AvatarLegends guides
- `mgxGwnd8VQA` no-char: RANKED VS M3RCY AVATAR LEGENDS KYOSHI VS KATARA
- `V705I9vp5DU` no-vs: HIPPO TOPH "JiGGYNYC" MEGA SET | AVATAR LEGENDS | 10.06.26
- `sonBZGpEVCY` no-vs: THIS AANG PLAYER TAPPED IN | Sand(AANG) AVATAR LEGENDS MEGA SET | 10.06.2026
- `nw95XL29HfE` support-overlap: K7 ShowOff (Zaheer x Zuko) V.S. STiLL (Katara x Norra x Ozai) | AVATAR LEGENDS MEGA SET | 10.06.2026
- `Ac2f5AsTrk0` no-vs: Rookie Ranked 2 Chosen w/ Norra | Nightmare Korra First Ranked Matches | Avatar Legends
- `Bi-HvGJpGwY` no-vs: VOD Review Flow State #2: Korra/Zaheer CHEAP|Flow drain combo| Sozin Crit| Patch Talk|Avatar Legends
- `J1mJ6BVbfgc` no-handle: Avatar Legends Replay Takeover: Katara vs Korra Flow Dodge Nuance + Oki, Punishes & Spacing
- `-FeIkwePQZY` no-char: Kanna vs Master Pakku: Which Katara Support Is Actually Best? | Avatar Legends | 09.30.26
- `Q_tyc48-Y3I` no-vs: Reviewing the Evo France Avatar Legends Top 8 Live: Toph, Zaheer, Ozai, Azula

**arinKarin** — 1

- `xBEhibYPh-U` no-handle: Avatar Legends - ArinKarin (Ozai) Vs ♱ (Azula)

**cow** — 2

- `yTBz__jjlSQ` no-vs: A Streamed Analysis of Toph's Nerfs in Patch 5.0 | Avatar Legends: The Fighting Game
- `sboJvXMQbsI` no-vs: Toph Universal Combo Video | Avatar Legends: The Fighting Game

**rood** — 1

- `zGRzZENO9N8` support-overlap: Rood (Aang / Katara / Zuko) vs Nasty_Attack (Ozai/Grappler) -  Avatar Legends  The Fighting Game

**natsuXenoblade** — 1

- `eat7lh5Rt_0` no-vs: Avatar Legends - Zuko [Mai] Day 1 Bread & Butter Combos

**takeANappa** — 7

- `fjUYO9xSkyw` no-vs: Is Tagah really that bad? - Avatar Legends Ranked Matches
- `tmT0pxd24oI` no-vs: WHERE WERE YOU??? - Avatar Legends Tagah Gameplay! (Part 1/2)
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

**redVsFantasy** — 44

- `KcMYlsS9TNE` no-vs: Korra + Zuko Guide LIVE (Sponsored by STG and !CORSAIR) | Avatar Legends TFG
- `OfQG6Y-S3Aw` no-char: The King of Zaheer's has RETURNED... XcaliburBladez vs RED FT5 | Avatar Legends the Fighting Game
- `Aq-wOqnDggo` no-vs: How Korra Tonraq Won Me Aegis... | Avatar Legends the Fighting Game
- `WiiRb0v2Bjw` no-vs: Tagah Preview Looks INSANE... | Avatar Legends the Fighting Game
- `XYz_lTfAWV8` no-vs: Zuko Mastery... (Sponsored by STG and !CORSAIR) | Avatar Legends TFG
- `JKlzz42Gk0k` no-vs: Brazilian Kyoshi BODIES USA... | Avatar Legends the Fighting Game
- `8OBanHF2MC8` no-vs: "Computa Take Away Kyoshi's Flow" (Sponsored by STG and !CORSAIR) | Avatar Legends TFG
- `ghZ7t85CFeE` no-vs: Reacting to Tagah Preview + TNS Top 8 | Avatar Legends TFG
- `_vibzwKA84c` no-vs: Is This Toph's Worst Nightmare...? | Avatar Legends the Fighting Game
- `MEo6T6KZ3bs` no-vs: What Tagah's Trailer Actually REVEALS... | Avatar Legends the Fighting Game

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
- 1× `Brazilian BODIES USA`
- 1× `Bread Butter`
- 1× `call me great Houzini way I make my flow gauge disappear`
- 1× `Can Brazilian Secure Bending Circuit Spot`
- 1× `Can I get with Week`
- 1× `Can I win FOUR Tournaments in row`
- 1× `Changes EVERYTHING`
- 1× `Characters in TFG`
- 1× `CHRONICLES PART ROAD TO CHOSEN`
- 1× `closest KOTH event EVER`
- 1× `Computa Take Away s Flow Sponsored by STG CORSAIR TFG`
- 1× `Cow Coaching Example Analyzing in`
- 1× `DRAGO SUPREMO MLM pm EST Sponsored by STG CORSAIR TFG`
- 1× `DRAGO SUPREMO TNS Time Sponsored by STG CORSAIR TFG`
- 1× `Europe has VERY strong Reacting to Mix Masters EU TFG`
- … 195 more

> xcaliburBladez: frozen since 2026-08-23, 6 record(s) carried.
> kovac: frozen since 2026-08-08, 2 record(s) carried.
> towito: frozen since 2026-08-15, 2 record(s) carried.
> drewShoto: frozen since 2026-09-07, 3 record(s) carried.

_Generated 2027-01-01T17:24:37.291Z_
