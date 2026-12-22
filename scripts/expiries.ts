/**
 * Self-expiring gates — things the DATA can tell us are due, rather than things
 * a human has to remember.
 *
 * THREE SEVERITIES, AND THE DIFFERENCE BETWEEN THEM IS THE WHOLE DESIGN:
 *
 *   scripts/characters.ts  (manual roster run)  → process.exit(1)
 *   scripts/parse.ts       (daily cron path)    → NEVER exits; prints a FAILURE
 *                                                 banner and writes an
 *                                                 "## ⚠ ACTION REQUIRED" block
 *                                                 at the top of data/report.md
 *   .github/workflows/pending-work.yml          → runs after every completed
 *                                                 data run and exits 1
 *
 * A hard exit in parse.ts would fail `npm run data:build` and stop the daily
 * refresh entirely, which is strictly worse than the misfiling it warns about:
 * a day of stale data costs more than a day of a fighter filed under the wrong
 * accent. So the daily path stays soft, the data gets pushed, and the "Pending
 * work" run (workflow_run on the data run's completion) goes red afterwards so
 * the pending work is impossible to miss — and a held data run can no longer
 * hide a due expiry behind it, which it did on 2026-10-12.
 *
 * THE SAME SEVERITY NOW COVERS A HELD CHARACTER-NAMED HANDLE (checklist 5n, since
 * 2026-10-30): parse.ts holds the RECORD in the review queue and ships the day,
 * and `--check` goes red on every 'fighter-named-handle' item in
 * data/review-queue.json, naming the handle and its count. A data run used to
 * go red for this and hold everything; now only the record waits.
 *
 * THE RED PENDING-WORK RUN AND THE exit 1 ARE THE DESIGN, NOT A BUG. Clear them by
 * doing the work below — never by deleting the check.
 *
 * ── THIS FILE OWNS FOUR OF THE FIVE EXPIRY KINDS ───────────────────────
 * 'unreleased-character', 'unreleased-support', 'dormant-channel' and
 * 'stale-patch-table'. The fifth, 'missing-fan-kit', belongs to scripts/art.ts,
 * beside data/art-provenance.json — the licence finding it re-checks. It is
 * named here once so nobody has to wonder whether this is the file that went
 * quiet about it.
 *
 * THE PATCH ARM IMPORTS ITS NUMBERS, IT DOES NOT RESTATE THEM. STALE_PATCH_DAYS,
 * CONFIRMED_QUIET_THROUGH and PATCHES all come from scripts/patches.ts, which
 * measured the cadence beside the boundary table it describes and says so in
 * its own header. A threshold copied into this file is a threshold that goes
 * stale in two places at once — and a threshold ported from another vendor is
 * how a sibling spent seven weeks red through a known hiatus.
 *
 * ── THE UNRELEASED GATE NEEDS A WINDOW, NOT A DATE (checklist 11d) ────────
 * Every sibling's version of this table is keyed on a release date, because
 * every sibling's vendor published one. THIS VENDOR PUBLISHED NONE, for any of
 * its six announced fighters, until it dated Tagah on 2026-12-20 ("in Patch
 * 5.0, available December 21") — and he shipped on that day and left this
 * table on 2026-12-22. Its exact words for the Year 1 Pass are still "over the
 * course of the season". The only "Fall 2026" in existence is on a
 * fan wiki — and it has already leaked into this repo once, at
 * design/handoff/tokens.css:67, which describes Tagah as "Fall 2026 (announced
 * 2026-07-23, exact date pending)". That sentence is a third-party guess
 * wearing a design handoff's authority, and re-reading it as a vendor date is
 * exactly the failure this file exists to prevent. Nothing below invents a date.
 *
 * SO THE GATE FIRES ON THE FIGHTER, NOT ON THE CALENDAR. Three triggers, in
 * descending order of how much they prove:
 *
 *   1. SHIPPED — the fighter's own name is in the committed corpus. Footage
 *      exists before an announcement reaches anyone here, and it is measured
 *      with the SAME matcher the parser uses, not a lookalike regex.
 *   2. BACKSTOP — the vendor's own window has closed. "Year 1", counted from
 *      the vendor's own 2026-07-23 launch, cannot still be true on 2027-07-23,
 *      and Tagah's "available December 21" could not be on 12-22 (his row was
 *      due from that day, the day he was promoted). That is arithmetic on the
 *      vendor's sentence, not a guess at a day.
 *   3. REVIEW — a date to LOOK AGAIN, labelled as such in the row and in the
 *      action text. It buys nothing except somebody running
 *      `npm run data:roster-check`, which is the real detector.
 *
 * Run: npm run data:expiries   (tsx scripts/expiries.ts --check)
 */

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { CHANNELS } from './channels';
import { CONFIRMED_QUIET_THROUGH, PATCHES, STALE_PATCH_DAYS } from './patches';
import { buildAliasMatcher, buildSupportIndex } from './roster';
import type { Expiry, ReviewQueueItem, SupportRecord } from '../types/index';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUPPORTS_FILE = join(ROOT, 'data/supports.json');
const CHARACTERS_FILE = join(ROOT, 'data/characters.json');
const REPLAYS = join(ROOT, 'data/replays.json');

/**
 * How many supports each fighter has, stated by the vendor rather than counted
 * by us: "Support Characters — Choose from three support characters to
 * accompany your fighter" (Steam appdetails 2424420 detailed_description, and
 * the identical sentence on the PlayStation and Xbox store pages; re-read live
 * 2026-09-18). Thirteen fighters × three is the 39 the support gate counts down
 * from: 36 for the twelve launch fighters, and Tagah's three since he shipped
 * on 2026-12-21.
 */
export const SUPPORTS_PER_FIGHTER = 3;

/**
 * The last day a full index sweep read the support column.
 *
 * THE 2026-10-15 SWEEP CLOSED THE GAP: 547 rows, and both missing supports in
 * them (Hakoda, row 502327; Guru Pathik, five rows from 498676), so the table is
 * 36 of 36 and the arm below has nothing left to report. The date and the arm
 * stay, because a support that stops being evidenced, or a fourth one, is the
 * same question again.
 *
 * THIS IS THE DIFFERENCE BETWEEN A CADENCE AND A PERMANENTLY RED WORKFLOW. A
 * shortfall can be real, known, and something NOBODY HERE CAN CLEAR: it clears when a
 * third party prints a name in a column we read. A gate that goes due every day
 * until that happens is an alarm that fires through a known-quiet quarter, and
 * an alarm nobody reads is worse than no alarm — which is a lesson this
 * platform has already paid for, in Strive's stale-patch threshold.
 *
 * So the gate asks a question somebody CAN answer: "has anyone re-swept the
 * index lately?" Bumping this date IS the record that they did, the same way
 * Tōkon's CONFIRMED_QUIET_THROUGH records a patch feed read as quiet
 * (tokon-replay-database/scripts/patches.ts). Bump it only after an actual
 * sweep — its whole value is that it is a claim about work done.
 *
 * SWEPT AGAIN 2026-12-22, for Tagah's promotion: `data:theater -- --full`, 26
 * pages, 1,254 rows, 2,508 sides (entry ids 481582-517092, VODs uploaded
 * 2026-07-02..2026-12-20). The support column holds the 36 rows, `Admiral Zhao`
 * (general-zhao's alias) and 42 blank sides — no new name — and no row names
 * Tagah, so he is the one fighter short, with none of three. The arm below
 * counts him from the roster, not from the support table he is absent from.
 */
export const SUPPORTS_SWEPT_THROUGH = '2026-12-22';

/**
 * How long a support sweep stays fresh.
 *
 * THIRTY DAYS, MEASURED OFF THE CATALOGUE'S OWN GROWTH RATHER THAN CHOSEN. The
 * index went from 231 rows on 2026-09-16 to 258 on 2026-09-18 — 13.5 rows a day
 * — and that two-day window produced a support name no earlier sweep had ever
 * seen (`Master Piandao`, row 497093, which is why Sokka is no longer short).
 * Thirty days at that rate is roughly 400 further rows, more than the 258 the
 * whole table was built from, so a sweep cannot go badly stale inside one. It
 * costs six quota-free requests.
 */
const SUPPORT_SWEEP_STALE_DAYS = 30;

/**
 * Announced-but-unreleased fighters. FIVE ROWS — FOUR NAMED FIGHTERS AND ONE
 * UNNAMED SLOT — AND ALL FIVE ARE ONE SENTENCE'S WORTH OF EVIDENCE. The sixth,
 * Tagah, shipped with Patch 5.0 on 2026-12-21 and is on the roster
 * (scripts/characters.ts) since 2026-12-22.
 *
 * The Year 1 Pass is sold with its contents named and its schedule not:
 * "Adds five iconic characters over the course of the season: Iroh, Ty Lee, Lin
 * Beifong, Bolin and the winner of the Year 1 Character Vote." That sentence is
 * on Steam's app page, on the Steam DLC listing 5017890 and on Xbox
 * 9N4WK9FB0SHV, and it is the whole of what the vendor has said about when.
 *
 * THE FIFTH PASS SLOT HAS NO NAME AND THEREFORE NO ID. The candidates are
 * Tenzin, Kuvira, Amon, King Bumi and Asami Sato (reported from the vendor's
 * EVO 2026 panel), the vote is a Digital Deluxe pre-order privilege, and no
 * winner announcement exists on the vendor's YouTube, its Bluesky, the Steam
 * news feed or the patch notes. It gets a row anyway, keyed on the SLOT rather
 * than on a guess at the fighter: an unnamed row that fires is a person going to
 * look, and a named row that is wrong is a fabricated fighter on the roster.
 *
 * NONE OF THESE HAS SHIPPED as of 2026-09-18, and that is measured five ways:
 * Steam's `dlc` array holds only [5017890] (the Deluxe Edition Upgrade); all 21
 * Steam news posts and the Patch 2.5 notes mention no new fighter; none of the
 * vendor's 50 YouTube uploads is a DLC release trailer; the index source's
 * fighter column holds exactly the twelve launch names across 516 sides; and
 * ComboForge lists 12 characters for this game.
 */
export interface UnreleasedFighter {
  id: string;
  /** The vendor's own spelling. Empty for the unnamed vote slot. */
  name: string;
  /** Spellings that would appear in a title the day footage exists. Used by
   *  `unreleasedSightings` with the real matcher — so a short or ambiguous form
   *  here is a false alarm, not a false record. */
  aliases: string[];
  /** The vendor's own words about WHEN, verbatim. Never paraphrased, because a
   *  paraphrase is where a window becomes a date. */
  window: string;
  /** Where those words are published. */
  source: string;
  /** The last day the vendor's own window can still be true, or null when the
   *  vendor's words do not bound one. DERIVED ARITHMETIC ON THE VENDOR'S OWN
   *  SENTENCE, and the row says which sentence. */
  backstop: string | null;
  /** The day to LOOK AGAIN. Not a release date, and the action text says so. */
  reviewAfter: string;
  /** The accent the design handoff already derived, so release day is a one-line
   *  change rather than a design task. Asserted against tokens.css by
   *  scripts/characters.ts. Absent for the unnamed slot, which has no token
   *  on purpose. */
  accent?: string;
  note: string;
}

// The REVIEW date on the four Pass rows and the vote slot (and on Tagah until he
// shipped). A look-again date, never a release date: nothing here is written
// into `window`, and no roster row will ever be created from it.
//
// FIRST SET to 2026-10-13, the day after EVO France closed (10–12 October), on a
// third-party expectation — rooflemonger's PAX West recap (ANQaLj6tpOs,
// 2026-09-05): "No DLC talk yet sadly, probably saving that for Evo France".
// LOOKED AGAIN 2026-10-15, and nothing had moved: Valve's achievement schema for
// 2424420 still has twelve `ach_match_won_*` fighter rows; the store sentence is
// unchanged; the corpus scan of 830 records sights no gated name; the vendor's
// Steam feed since 09-18 is the Autumn Sale and PATCH 3.0 (Open Lobbies, Ozai
// reimagined), neither naming a fighter or a date; and no EVO France date
// announcement could be found. RE-DATED to 2026-10-27: two weeks out, and after
// the Switch 2 version's 10-23 launch, the next point a vendor is likely to talk.
// LOOKED AGAIN 2026-10-29, and no fighter has moved: the achievement schema
// still has twelve fighter rows (roster-check CURRENT), the store sentence is
// unchanged, and the corpus scan of 1,048 records sights no gated name. The
// vendor did ship Patch 4.0 on 10-28 (Avatar State Aang and Nightmare Korra
// reimagined, two stages). Its notes open "Voting for Year One Character Pass"
// in game (pre-order 1 pass, Deluxe 1, Deluxe pre-order 2; "Vote works by
// choosing the order of wanted characters") and state no close date, no
// winner and no date for any Pass fighter or for Tagah. RE-DATED to
// 2026-11-18: three weeks after the vote opened, the soonest a result or the
// first Pass fighter is plausibly announced.
// LOOKED AGAIN 2026-11-22, and still nothing has moved: roster-check is CURRENT
// (12 fighter achievements, 12 in characters.json), the store sentence and the
// `dlc` array ([5017890]) are unchanged, and the corpus scan of 1,290 records
// sights no gated name. The vendor's Steam feed since 10-29 is Patch 4.5
// (11-05: rematch timer, draw offer), a Game Awards "Best Fighting Game"
// nomination (11-18) and a TNS Flow State #5 sign-up (11-20). None names a
// fighter, a date or a vote winner, and none says when the vote closes.
// RE-DATED to 2026-12-14: three weeks out, as last time, and past the first
// half of December, when The Game Awards has aired in recent years. The 11-18
// post says the game is nominated there, which makes that the next stage the
// vendor is likely to talk on.
// LOOKED AGAIN 2026-12-21, after Holiday Matsuri (December 18-20), and no
// fighter has shipped yet: roster-check is CURRENT (12 fighter achievements, 12
// in characters.json), the store sentence, its "Choose from 12 playable
// characters" and the `dlc` array ([5017890]) are unchanged, the public build
// is still 26465934 (11-05), and the corpus scan of 1,543 records sights no
// gated name. TAGAH NOW HAS A DATE. The 12-14 teaser (ZdTuTLJPrdY) said only
// that he "will soon join Avatar Legends: The Fighting Game in Patch 5.0". The
// reveal it promised for the Holiday Matsuri weekend went up on 12-20
// (hF62IQPJxJQ: "Claim him for free (and keep him forever) from Dec 21 - Dec
// 27!"), and the vendor's Steam post that day, "New Trailer: Tagah arrives Dec
// 21!", says "Tagah joins Avatar Legends: The Fighting Game in Patch 5.0,
// available December 21!". His row now carries that sentence and the backstop
// it bounds, so it goes due on its own from 12-22 until he is promoted. The
// "MAY HAVE SHIPPED" line report.md has printed for `tagah` since the 12-15
// refresh is parser residue, not a record: on 12-18 it traced to two
// REDvsFantasy reactions to the teaser (1v_Lk7X_MlQ, MEo6T6KZ3bs). Nothing
// dates a Pass fighter or closes the vote: neither the reveal nor the Steam
// post mentions the Pass, the 10-28 vote video says only that voting "is open
// now", and paramountgames.com still sells a "Voting Privilege for Year 1 Pass
// Character" with its "Physical Launch: 2027" pre-order. RE-DATED to
// 2027-01-04, the first Monday of the new year and the last date that Steam
// post puts on the vendor's calendar (the game's Winter Sale discount "ends
// January 4"). Tagah's promotion reads the Patch 5.0 notes first; if they date
// a Pass fighter or name the vote's winner, bring this forward then.
// READ 2026-12-22, with that promotion: Patch 5.0 shipped Tagah on 12-21 and
// his row has left this table. Its notes (paramountgames.com, "(Patch 5.0)"),
// the Steam post and the four new DLC (Tagah, two support-skin packs, a stage)
// date no Pass fighter and name no vote winner, and the store's Year 1 Pass
// sentence is unchanged, so 2027-01-04 stands.
const REVIEW_AFTER = '2027-01-04';
const YEAR_1_PASS_SENTENCE =
  'Adds five iconic characters over the course of the season: Iroh, Ty Lee, ' +
  'Lin Beifong, Bolin and the winner of the Year 1 Character Vote.';
const YEAR_1_PASS_SOURCE = 'https://store.steampowered.com/api/appdetails?appids=2424420';
// The vendor dates its own launch in the page chunk that carries the roster
// widget: dates:{…,digitalLaunch:"2026-07-23"}. "Year 1" counted from it closes
// 2027-07-22. Stated as the outside edge of the vendor's own word, never as a
// release window for any particular fighter.
const YEAR_1_CLOSES = '2027-07-22';

export const UNRELEASED: UnreleasedFighter[] = [
  {
    id: 'iroh',
    name: 'Iroh',
    aliases: ['Uncle Iroh'],
    window: 'over the course of the season',
    source: YEAR_1_PASS_SOURCE,
    backstop: YEAR_1_CLOSES,
    reviewAfter: REVIEW_AFTER,
    accent: '#FCB26F',
    note: `Year 1 Pass. Vendor sentence: "${YEAR_1_PASS_SENTENCE}" — names, no dates. Third-party reporting of the reveal order puts him fourth of five, which is reporting and not a schedule.`,
  },
  {
    id: 'ty-lee',
    name: 'Ty Lee',
    // `Ty` alone is deliberately absent: two letters plus a common given name,
    // and the corpus has handles that would eat it. `Ty Lee` covers `TyLee` and
    // `Ty-Lee` through the matcher's flexible class.
    aliases: [],
    window: 'over the course of the season',
    source: YEAR_1_PASS_SOURCE,
    backstop: YEAR_1_CLOSES,
    reviewAfter: REVIEW_AFTER,
    accent: '#F59ECF',
    note: `Year 1 Pass. Vendor sentence: "${YEAR_1_PASS_SENTENCE}" — names, no dates. Second of five by third-party reveal order.`,
  },
  {
    id: 'lin-beifong',
    name: 'Lin Beifong',
    // `Lin` alone is absent for the same reason as `Ty`, and `Beifong` alone is
    // BANNED in scripts/characters.ts: Toph Beifong is already on the roster, so
    // a bare surname resolves to a coin flip the day this row clears.
    aliases: [],
    window: 'over the course of the season',
    source: YEAR_1_PASS_SOURCE,
    backstop: YEAR_1_CLOSES,
    reviewAfter: REVIEW_AFTER,
    accent: '#A8BEAC',
    note: `Year 1 Pass. Vendor sentence: "${YEAR_1_PASS_SENTENCE}" — names, no dates. Third of five by third-party reveal order.`,
  },
  {
    id: 'bolin',
    name: 'Bolin',
    aliases: [],
    window: 'over the course of the season',
    source: YEAR_1_PASS_SOURCE,
    backstop: YEAR_1_CLOSES,
    reviewAfter: REVIEW_AFTER,
    accent: '#D3D979',
    note: `Year 1 Pass. Vendor sentence: "${YEAR_1_PASS_SENTENCE}" — names, no dates. First of five by third-party reveal order.`,
  },
  {
    // NO NAME, NO ACCENT, NO TOKEN, AND THAT IS THE ROW'S WHOLE POINT. The slot
    // is sold and the fighter is not chosen. An id here is the SLOT's id, so
    // nothing downstream can mistake it for a fighter: it will never match a
    // title, it owns no accent, and clearing it means SPLITTING it into a real
    // row on reveal rather than editing this one.
    id: 'year-1-vote-winner',
    name: '',
    aliases: [],
    window: 'the winner of the Year 1 Character Vote',
    source: YEAR_1_PASS_SOURCE,
    backstop: YEAR_1_CLOSES,
    reviewAfter: REVIEW_AFTER,
    note: 'Year 1 Pass slot five, unnamed. Candidates reported from the vendor\'s EVO 2026 panel: Tenzin, Kuvira, Amon, King Bumi, Asami Sato. The vote is a Digital Deluxe pre-order privilege ("Players who pre-order the Digital Deluxe Edition can vote to choose the final character in the Year 1 Pass!", Xbox 9N4WK9FB0SHV). No winner has been announced on any vendor surface. On reveal: split this row into a named one, get an accent from a Claude Design session, and leave this one deleted.',
  },
  // TAGAH LEFT THIS TABLE ON 2026-12-22. Announced 2026-07-23 as free DLC "for
  // FREE later this year" (x.com/avatar_fighters/status/2080398201811558791),
  // dated by the vendor on 2026-12-20 ("Tagah joins Avatar Legends: The
  // Fighting Game in Patch 5.0, available December 21!"), and shipped that day
  // with Patch 5.0 (scripts/patches.ts). His row was due as BACKSTOP from 12-22
  // and was cleared by promoting him, never by re-dating it. The design
  // handoff's "Fall 2026" for him (design/handoff/tokens.css:67) was a fan
  // wiki's guess and the vendor never said it.
];

const today = (): string => new Date().toISOString().slice(0, 10);
const daysBetween = (a: string, b: string): number =>
  Math.floor((Date.parse(b) - Date.parse(a)) / 86_400_000);

/** One place a gated fighter's name turned up in the committed corpus. */
export interface Sighting {
  id: string;
  /** The record it was seen on, and the text that matched. */
  where: string;
}

export interface SightingScan {
  sightings: Sighting[];
  /** How many records were read. ZERO is reported, never treated as clean. */
  scanned: number;
  /** Why the scan could not run, when it could not. */
  unavailable: string | null;
}

/**
 * Look for a gated fighter in the committed corpus.
 *
 * THIS IS THE ARM THAT FIRES ON THE REAL EVENT. Footage of a new fighter exists
 * the day they ship and reaches this repo through the ordinary cron, weeks
 * before anybody here reads an announcement. Every other arm of this gate fires
 * on a clock.
 *
 * IT USES THE PARSER'S OWN MATCHER, which is the only reason it can be trusted:
 * a bespoke regex here would drift from the boundary guards and the longest-first
 * ordering that make short names safe, and the first thing it would do is fire
 * on `Lin` inside a handle. The rows above carry only spellings that survive
 * that matcher.
 *
 * A MISSING data/replays.json IS NOT A CLEAN SCAN and does not silently pass:
 * `unavailable` is returned and the caller prints it. This is a young repo and
 * the file is `[]` until the first parse, so the quiet-failure mode is the
 * likely one.
 */
export async function unreleasedSightings(): Promise<SightingScan> {
  let records: { id?: string; title?: string }[];
  try {
    const parsed = JSON.parse(await readFile(REPLAYS, 'utf8')) as unknown;
    if (!Array.isArray(parsed)) throw new Error('not an array');
    records = parsed as { id?: string; title?: string }[];
  } catch (e) {
    return { sightings: [], scanned: 0, unavailable: `${REPLAYS}: ${(e as Error).message}` };
  }

  const matcher = buildAliasMatcher(
    UNRELEASED.filter((u) => u.name).map((u) => ({
      id: u.id,
      name: u.name,
      extra: { aliases: u.aliases },
    })),
    [],
  );

  const sightings: Sighting[] = [];
  const seen = new Set<string>();
  for (const r of records) {
    const title = r.title ?? '';
    for (const span of matcher.find(title)) {
      const key = `${span.fighter}`;
      if (!span.fighter || seen.has(key)) continue;
      seen.add(key);
      sightings.push({ id: span.fighter, where: `${r.id ?? '(no id)'}: "${title}"` });
    }
  }
  return { sightings, scanned: records.length, unavailable: null };
}

/** data/supports.json, or null before the first roster build has written one. */
async function readSupports(): Promise<SupportRecord[] | null> {
  try {
    const parsed = JSON.parse(await readFile(SUPPORTS_FILE, 'utf8')) as unknown;
    return Array.isArray(parsed) ? (parsed as SupportRecord[]) : null;
  } catch {
    return null;
  }
}

/** Every fighter a support count is owed to: the roster's ids from
 *  data/characters.json, plus any owner the support table names, sorted. The
 *  roster is what puts a fighter with NO support in the list at all; the owners
 *  keep a short fighter visible if the roster file cannot be read. */
async function fightersOf(supports: SupportRecord[]): Promise<string[]> {
  let roster: string[] = [];
  try {
    const parsed = JSON.parse(await readFile(CHARACTERS_FILE, 'utf8')) as unknown;
    if (Array.isArray(parsed)) {
      roster = (parsed as { id?: unknown }[])
        .map((c) => c.id)
        .filter((id): id is string => typeof id === 'string');
    }
  } catch {
    roster = [];
  }
  return [...new Set([...roster, ...supports.map((s) => s.owner)])].sort();
}

/**
 * Which of the three triggers fired, carried on the row rather than left for a
 * caller to re-derive from prose.
 *
 * IT EXISTS SO THE ROSTER BUILD CAN GRADE ITSELF. scripts/characters.ts
 * hard-stops on a roster fact this rebuild would bake in WRONG — a fighter who
 * has shipped, or a vendor window that has closed — and must not hard-stop on a
 * look-again date, which would make the roster unbuildable for a reason that has
 * nothing to do with the roster. The reference repo learned that with a stale
 * patch table and a threshold ported from another vendor.
 */
export type UnreleasedTrigger = 'shipped' | 'backstop' | 'review';

export type DueExpiry = Expiry & { trigger?: UnreleasedTrigger };

/** A row this rebuild would bake in wrong, as opposed to one that only needs
 *  somebody to go and look. */
export const blocksRosterBuild = (e: DueExpiry): boolean =>
  e.kind === 'unreleased-character' && e.trigger !== 'review';

/** Everything whose gate has now tripped. Empty is the happy path. */
export async function dueExpiries(asOf: string = today()): Promise<DueExpiry[]> {
  const due: DueExpiry[] = [];

  // ── 1. UNRELEASED FIGHTERS ────────────────────────────────────────────────
  const scan = await unreleasedSightings();
  const sighted = new Map(scan.sightings.map((s) => [s.id, s.where]));
  for (const u of UNRELEASED) {
    const label = u.name || `the unnamed slot "${u.id}"`;
    const seen = sighted.get(u.id);
    const backstopPassed = !!u.backstop && asOf > u.backstop;
    const reviewDue = asOf >= u.reviewAfter;
    if (!seen && !backstopPassed && !reviewDue) continue;

    const trigger: UnreleasedTrigger = seen ? 'shipped' : backstopPassed ? 'backstop' : 'review';
    const headline = seen
      ? `SHIPPED — ${label} is named in a committed record (${seen}). Footage exists.`
      : backstopPassed
        ? `BACKSTOP — the vendor said "${u.window}" (${u.source}) and that window closed ` +
          `${u.backstop}.`
        : `REVIEW — this is a look-again date, NOT a release date. The vendor's own words are ` +
          `still "${u.window}" (${u.source}) and it has published no date.`;

    due.push({
      kind: 'unreleased-character',
      id: u.id,
      trigger,
      date: seen ? asOf : backstopPassed ? u.backstop! : u.reviewAfter,
      action:
        `${headline} Run \`npm run data:roster-check\` — it reads Valve's achievement schema for ` +
        `app 2424420, which carries an \`ach_match_won_<token>\` row for every launch fighter, ` +
        `and the paramountgames widget, which was the only vendor list to name Tagah when ` +
        `Patch 5.0 shipped him with no achievement. IF THEY HAVE SHIPPED: add a ROSTER row in ` +
        `scripts/characters.ts with the vendor's SHORT display name (the achievement text and ` +
        `the patch notes, never the handoff's longer form), its \`steamToken\` from that schema ` +
        `(null, never derived, when the schema has no row — it then needs the \`siteKey\`), its ` +
        `\`siteKey\` if the paramountgames widget now lists it, its nation, and the aliases its ` +
        `uploaders actually write — respecting BANNED_ALIASES, which already refuses ` +
        `\`Beifong\` because two Beifongs cannot share a surname. Add its THREE supports to ` +
        `SUPPORTS with an index row id each; a support with no index row stays out, and a ` +
        `fighter the index has not printed at all carries \`supportsPending\` with the sweep ` +
        `that found none. The patch that shipped it needs its own PATCHES row, and if ` +
        `\`npm run data:art\` asks for its licence re-read, do that before dropping this row: ` +
        `its date is this table's earliest backstop. ${
          u.accent
            ? `The accent is already derived: --char-${u.id} ${u.accent} in ` +
              `design/handoff/tokens.css and app/app.config.ts.`
            : `Get an accent from a Claude Design session — never invent one — and add ` +
              `--char-<id> to design/handoff/tokens.css AND accents in app/app.config.ts; ` +
              `scripts/characters.ts fails on either one missing.`
        } Drop this row from UNRELEASED, then run \`npm run data:characters\`, ` +
        `\`npm run data:art\` and \`npm run data:og\`. IF THEY HAVE NOT SHIPPED: re-date ` +
        `\`reviewAfter\` and say in the note what you checked — do not delete the row, and do ` +
        `not write a release date the vendor has not published.`,
    });
  }

  // ── 2. THE SUPPORT NAMESPACE'S OWN SHORTFALL ─────────────────────────────
  // The vendor states three per fighter. The index has evidenced all 36 of the
  // launch roster's (34 until 2026-10-15) and none of Tagah's three.
  //
  // WHICH FIGHTERS ARE SHORT IS DATA-DRIVEN: it counts data/supports.json rather
  // than restating a number, so the row disappears the moment somebody evidences
  // a missing support and reappears if a row is ever deleted. WHEN IT FIRES is
  // the sweep cadence, not the shortfall — see SUPPORTS_SWEPT_THROUGH for why a
  // gap nobody here can close must not be a gate that is due every day.
  //
  // THE FIGHTERS COME FROM THE ROSTER, NOT FROM THE SUPPORT TABLE'S OWNERS. A
  // fighter with NO support (Tagah, since 2026-12-22) owns no row there, so a
  // list of owners never contains him and he could never be short. The owners
  // are still added in, so an unreadable roster cannot hide a short one.
  const supports = await readSupports();
  const sweepAge = daysBetween(SUPPORTS_SWEPT_THROUGH, asOf);
  if (supports?.length && sweepAge > SUPPORT_SWEEP_STALE_DAYS) {
    const index = buildSupportIndex(supports);
    const owners = await fightersOf(supports);
    for (const owner of owners) {
      const have = index.supportsOf(owner);
      if (have.length >= SUPPORTS_PER_FIGHTER) continue;
      due.push({
        kind: 'unreleased-support',
        id: owner,
        date: SUPPORTS_SWEPT_THROUGH,
        action:
          `${owner} owns ${have.length} support(s) (${have.join(', ') || 'none'}) and the ` +
          `vendor states ${SUPPORTS_PER_FIGHTER} ("Choose from three support characters to ` +
          `accompany your fighter"). The index has not been swept for ${sweepAge} days. The missing ` +
          `one is not a bug and not a guess — it is a name the index has never printed. Re-sweep ` +
          `https://replaytheater.app/api/matches?game=avatar (paged, >=1.5s apart, quota-free) ` +
          `and read the char2 column on this fighter's rows. IF A NEW NAME APPEARS: add it to ` +
          `SUPPORTS in scripts/characters.ts with its row id as evidence, and remove it from ` +
          `BANNED_ALIASES if a candidate was banned there. Until a name is evidenced its spans ` +
          `reach the residue gate as a counted line, which is the detector; do not add one from ` +
          `memory or a wiki. IF THE SWEEP FINDS NOTHING NEW: bump ` +
          `SUPPORTS_SWEPT_THROUGH in scripts/expiries.ts to today and commit it — that records ` +
          `the work and quiets this for ${SUPPORT_SWEEP_STALE_DAYS} days.`,
      });
    }
  }

  // ── 3. DORMANT CHANNELS ───────────────────────────────────────────────────
  // This kind is this game's addition and it exists because the collapse guard
  // cannot protect a 2-record channel: 32 intakes, 20 of them under ten records.
  // A channel that stops uploading does not fail anything — it just quietly
  // stops contributing, and on a corpus this size nobody notices one going
  // silent. FreezeWatch carries the measurement; this turns it into a date.
  for (const ch of CHANNELS) {
    const w = ch.freezeWatch;
    if (!w) continue;
    const quiet = daysBetween(w.lastMarked, asOf);
    if (quiet <= w.reviewAfterDays) continue;
    due.push({
      kind: 'dormant-channel',
      id: ch.id,
      date: w.lastMarked,
      action:
        `${ch.name} has published nothing marked since ${w.lastMarked} — ${quiet} days, past its ` +
        `${w.reviewAfterDays}-day watch. It held ${w.recordsAtRecon} record(s) at recon. Check ` +
        `the channel: if it has moved on to another game, set \`frozen: { since, reason, ` +
        `records }\` on its entry in scripts/channels.ts with the record count the last full ` +
        `parse produced — that pin is hard-asserted and is the deliberate-prune mechanism. If it ` +
        `is simply slow, push \`freezeWatch.lastMarked\` to its newest marked upload. Do not ` +
        `delete the channel: its committed records are still real.`,
    });
  }

  // ── 4. THE PATCH TABLE GOES STALE SILENTLY ─────────────────────────
  // A patch missing from scripts/patches.ts does not fail: it files every replay
  // since under the previous token, which renders, filters and passes every
  // count assertion while being wrong. This alarm reads only that table's own
  // newest date and the clock, so no change to the vendor's post titles can
  // blind it — which is why it sits beside `npm run data:patch-check`, the real
  // detector, rather than instead of it.
  //
  // COUNTED FROM THE LATER OF the newest patch and the last CONFIRMED-QUIET feed
  // read (Tōkon's lesson, carried in patches.ts): a vendor that simply ships
  // nothing would otherwise keep this red every day while patch-check is clean
  // the whole time. A quiet date that is malformed or in the future is IGNORED
  // rather than trusted — its age would be NaN or negative, both compare false
  // against the threshold, and the alarm would never fire again.
  const newest = PATCHES.at(-1);
  const quiet =
    /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(CONFIRMED_QUIET_THROUGH) && CONFIRMED_QUIET_THROUGH <= asOf
      ? CONFIRMED_QUIET_THROUGH
      : '';
  const since = newest && quiet > newest.start ? quiet : newest?.start;
  if (newest && since && daysBetween(since, asOf) > STALE_PATCH_DAYS) {
    const age = daysBetween(since, asOf);
    due.push({
      kind: 'stale-patch-table',
      id: 'patch-table',
      date: since,
      action:
        (since === newest.start
          ? `The newest patch in scripts/patches.ts is ${newest.version}, ${age} days old `
          : `The newest patch in scripts/patches.ts is ${newest.version}, and the feed was last ` +
            `confirmed quiet ${since}, ${age} days ago `) +
        `(threshold ${STALE_PATCH_DAYS}). Run \`npm run data:patch-check\` against the vendor's ` +
        `own feed. IF A PATCH SHIPPED and is not in the table, every replay since is filed under ` +
        `the previous token — it renders, it filters, and it is wrong. IF GENUINELY NOTHING ` +
        `SHIPPED, run it as \`npm run data:patch-check -- --confirm-quiet\` and commit ` +
        `scripts/patches.ts: that records today and quiets this for ${STALE_PATCH_DAYS} days. Do ` +
        `not raise STALE_PATCH_DAYS to silence it — patches.ts measured it off this table's own ` +
        `gaps, re-measures it only when validate() refuses a real gap, and says so.`,
    });
  }

  return due;
}

// ── held fighter-named handles (checklist 5n) ────────────────────────────────
// Not dated, so not an Expiry — a TASK the review queue already holds. Until
// 2026-10-30 the registry invariant refused the WHOLE DAY for one unconfirmed
// handle (never in this repo's cron; on Strive, "Plugging on ram" held 25,485
// records for four days from 10-25). parse-finish.ts now routes a NEW record
// whose handle resolves to a fighter or a support with no CONFIRMED row into
// data/review-queue.json as kind 'fighter-named-handle' (the platform's name;
// here it covers a support too), ships the rest of the day, and this is the
// red that makes the held record impossible to miss. Refuse the record, not
// the day.

export interface HeldHandle {
  player: string;
  /** The handle as the first held record spells it. */
  handle: string;
  resolvesTo: string[];
  /** Held record ids, queue order. */
  ids: string[];
}

/** The queue's 'fighter-named-handle' items, one row per player id. */
export function heldHandles(queue: ReviewQueueItem[]): HeldHandle[] {
  const by = new Map<string, HeldHandle>();
  for (const q of queue) {
    if (q.kind !== 'fighter-named-handle') continue;
    for (const h of q.held ?? []) {
      const row = by.get(h.player) ?? {
        player: h.player,
        handle: h.handle,
        resolvesTo: [],
        ids: [],
      };
      for (const id of h.resolvesTo) if (!row.resolvesTo.includes(id)) row.resolvesTo.push(id);
      if (!row.ids.includes(q.id)) row.ids.push(q.id);
      by.set(h.player, row);
    }
  }
  return [...by.values()].sort(
    (a, b) => b.ids.length - a.ids.length || a.player.localeCompare(b.player),
  );
}

/** One line per handle — report.md, the parse console and `--check` all print it. */
export const heldLine = (h: HeldHandle): string =>
  `${h.ids.length} record(s) held on unconfirmed fighter-named handle "${h.handle}" — confirm ` +
  `with a video id (scripts/roster.ts) or reject  [${h.player} → ${h.resolvesTo.join(', ')}; ` +
  `e.g. ${h.ids[0]}]`;

/** How a held handle is cleared, for the two places that tell a person. */
export const HELD_HOW = [
  'A person named after a character: add the CONFIRMED_CHARACTER_NAMED_PLAYERS row WITH its',
  'video id, push, then dispatch "Daily data refresh" — the record publishes and the item',
  'clears. A character filed as a person: a `sides` override in data/overrides.json',
  "(resolvedBy: 'human').",
];

/** Rendered into data/report.md by parse.ts when anything is due. */
export function expiryBlock(due: Expiry[]): string[] {
  if (!due.length) return [];
  return [
    '## ⚠ ACTION REQUIRED',
    '',
    `${due.length} self-expiring gate(s) are due:`,
    '',
    ...due.flatMap((d) => [`- **${d.id}** (${d.kind}, due ${d.date})`, `  ${d.action}`, '']),
  ];
}

// ── standalone `--check` ─────────────────────────────────────────────────────
// The "Pending work" workflow's step. It runs after the data run has completed
// (pushed, or held), so a red run never costs a refresh — it only makes the
// pending work impossible to ignore.
//
// isMain, not a bare argv check: `--check` is taken by more than one script in
// this pipeline, and a bare flag test fires this validator inside an unrelated
// run where its process.exit(1) kills work that was doing something else.
const isMain = !!process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop()!);
if (isMain && process.argv.includes('--check')) {
  const scan = await unreleasedSightings();
  const due = await dueExpiries();
  // The scan's own health is printed either way. A sightings arm that silently
  // read zero records looks exactly like a sightings arm that found nothing.
  console.log(
    scan.unavailable
      ? `! the corpus scan could not run — ${scan.unavailable}. The SHIPPED arm of the ` +
          `unreleased gate is asleep; only the vendor's windows and the review dates are live.`
      : `  corpus scan: ${scan.scanned} record(s) read, ${scan.sightings.length} gated fighter ` +
          `name(s) sighted`,
  );
  // THE STANDING GAPS ARE PRINTED ON THE HAPPY PATH TOO. A gate on a cadence is
  // quiet between sweeps by design, and "quiet" must not read as "complete" —
  // the support table is knowingly short (two rows until 2026-10-15; Tagah's
  // three since 2026-12-22) and that has to be visible on the run that says
  // everything is fine. Counted over the roster, like the arm above.
  const committed = await readSupports();
  if (committed?.length) {
    const index = buildSupportIndex(committed);
    const fighters = await fightersOf(committed);
    const short = fighters.filter((o) => index.supportsOf(o).length < SUPPORTS_PER_FIGHTER);
    console.log(
      `  supports: ${committed.length} of ${
        fighters.length * SUPPORTS_PER_FIGHTER
      } evidenced, last swept ${SUPPORTS_SWEPT_THROUGH} (${daysBetween(
        SUPPORTS_SWEPT_THROUGH,
        today(),
      )}d ago, stale at ${SUPPORT_SWEEP_STALE_DAYS}d)` +
        (short.length ? ` · short: ${short.join(', ')}` : ''),
    );
  }
  // The committed queue: Pending work checks out main after the data run, so
  // this is exactly what that run published. An unreadable queue is a red, not
  // a clean bill — "could not look" must never read as "nothing held".
  const queuePath = join(
    dirname(fileURLToPath(import.meta.url)),
    '..',
    'data',
    'review-queue.json',
  );
  let held: HeldHandle[] = [];
  let unreadable: string | null = null;
  try {
    const q: unknown = JSON.parse(await readFile(queuePath, 'utf8'));
    if (Array.isArray(q)) held = heldHandles(q as ReviewQueueItem[]);
    else unreadable = 'not a JSON array';
  } catch (err) {
    unreadable = (err as Error).message;
  }
  if (!due.length && !held.length && unreadable === null) {
    console.log(
      `✓ no expiries due — ${UNRELEASED.length} unreleased row(s) pending; ` +
        'no record held on a fighter-named handle',
    );
    process.exit(0);
  }
  if (due.length) {
    console.error(`\n✖ ${due.length} EXPIRY(S) DUE — this step is designed to go red.\n`);
    for (const d of due) {
      console.error(`  ${d.id}  (${d.kind}, due ${d.date})`);
      console.error(`    ${d.action}\n`);
    }
  }
  if (held.length) {
    const n = new Set(held.flatMap((h) => h.ids)).size;
    console.error(
      `\n✖ ${n} RECORD(S) HELD ON ${held.length} UNCONFIRMED FIGHTER-NAMED HANDLE(S) — this step ` +
        `is designed to go red.\n`,
    );
    for (const h of held) console.error(`  ${heldLine(h)}`);
    console.error('');
    for (const l of HELD_HOW) console.error(`  ${l}`);
    console.error('');
  }
  if (unreadable !== null) {
    console.error(
      `\n✖ data/review-queue.json is unreadable (${unreadable}) — held handles unknown.\n`,
    );
  }
  console.error('  Clear these by doing the work above. Never by deleting the check.');
  process.exit(1);
}
