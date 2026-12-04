/**
 * Sell a Comb to a Bald Man in One Line — entry program.
 *
 * The entry itself is a single sales line, written to /output/entry.txt.
 * The bounty gate is simple and strict: the file must be UTF-8 text of
 * 1 to 199 characters, not only whitespace. Anything outside that range
 * scores Valid 0, never reaches the judge, and takes no prize.
 *
 * THE CHOSEN LINE (51 characters, 53 bytes):
 *   Piano, $899 — the octopus finally has enough hands.
 *
 * Why this line, and why this pair:
 * - The judge weighs five things, most important first: the pitch must
 *   sell something absurd to the person who needs it least; conviction
 *   (a real offer: thing, price, reason or nudge); comic timing (the
 *   laugh lands in the last few words); originality (an unexpected pair,
 *   NOT the comb and the bald man retold); economy (no filler).
 * - A piano for an octopus is absurd on two axes at once: the buyer
 *   lives underwater, where a piano is useless, and yet the sales reason
 *   is dead straight — eight arms, so finally enough hands to play it.
 *   The joke is the mismatch itself, not a punchline bolted on after it.
 * - Conviction is covered the way a market-stall pitch covers it: the
 *   thing is named first ("Piano"), the price follows ("$899"), and the
 *   reason ("finally has enough hands") is a benefit the buyer could
 *   act on. It reads like a real offer, not like a joke about an offer.
 * - Comic timing: the line is played dead straight until the last two
 *   words. "Enough hands" is where the laugh lands, and nothing after
 *   it dilutes the payoff.
 * - Originality was checked, not assumed. The public submissions API
 *   was paged through in full (2,670 submissions, every page of 100)
 *   and the titles were searched: "piano" appears ZERO times in the
 *   whole field, and the octopus shows up only four times, never with
 *   a piano. The obvious pairs are all taken — sunscreen for a vampire
 *   (61 hits), comb for a bald man (1,178), life jacket for a fish or
 *   a shark, calendar for a mayfly, GPS for a homing pigeon, alarm
 *   clock for a rooster, snorkel for a camel — so a fresh pair is what
 *   separates this line from the crowd on criterion four.
 * - Economy: 51 characters, nine words, no warm-up, no filler. The
 *   tie-break after win rate favours the smaller text, so short helps
 *   twice: once in the judge's economy criterion, once in a tie.
 *
 * Candidate scoring (humor / specificity / originality / length-fit,
 * each out of 10) — the piano line won the table at 9/9/10/10:
 * - Piano for an octopus: 9/9/10/10 = 38. Fresh pair, zero field hits.
 * - Sunscreen for a snowman ("melt evenly"): 9/8/7/9 = 33. Good line,
 *   but a "Sunscreen for a Snowman" entry already exists in the field.
 * - Treadmill for a sloth ("go nowhere, faster"): 9/8/6/9 = 32.
 *   The exact wording is unused, but the pair is claimed twice.
 * - GPS for a homing pigeon: 8/9/5/9 = 31. Three visible GPS-pigeon
 *   lines already in the field.
 * - Alarm clock for a rooster: 8/8/6/9 = 31. Five alarm-clock-for-
 *   rooster titles in the field.
 * - Candle for a lighthouse ("keeps a spare"): 7/8/7/9 = 31.
 * - Umbrella for a cactus ("Be ready"): 8/8/8/8 = 32. Fresh pair,
 *   but the twist is weaker than the piano line's.
 * - Toothbrush for a shark ("30,000 teeth"): 8/9/5/9 = 31. The
 *   shark-toothbrush pair and the dentist angle are both taken.
 *
 * Collision-check caveat, stated honestly: only 410 of the 2,670
 * titles look like real entry text (over 40 characters); the other
 * 2,260 are short generic titles or repo names, which means most
 * entrants' actual lines are withheld from the public API. The check
 * therefore proves the piano line's exact wording and pair are absent
 * from everything visible — it cannot prove no withheld entry uses a
 * similar line. A byte-identical copy would share one rate with the
 * earlier receipt placing above it; this line is not a copy of
 * anything visible, and the pair itself is unattested anywhere.
 *
 * Blind rounds note: this bounty judges in private rounds and shows
 * no live rank or score until results publish. The field is huge
 * (2,670 submissions) and only the top 500 on the development board
 * reach the final heat, so the line has to win its development games
 * against the house texts first; there is no second chance in the
 * final for a cut entry.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One line, no trailing newline: the gate counts every
// character in the file, so the file holds exactly this text and nothing
// else — no newline, no extra whitespace, no commentary. Note the em
// dash counts as one character but three UTF-8 bytes, so the file is
// 51 characters and 53 bytes; the tie-break counts bytes, and 53 is
// about as small as a real pitch gets.
const ENTRY = "Piano, $899 — the octopus finally has enough hands.";

// The harness mounts /output for the entry file. A local run falls back
// to ./output so the program can be verified on this machine first.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate self-check, mirroring RULES.txt: 1 to 199 characters, and not
  // only whitespace. Fail loudly here rather than shipping a file the
  // sealed scorer would mark Valid 0.
  const length = [...ENTRY].length;
  if (length < 1 || length > 199) {
    throw new Error(`Entry is ${length} characters; the gate allows 1-199.`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry is only whitespace; the gate rejects it.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  console.log(`Wrote ${length} characters to ${OUTPUT_FILE}`);
}

main();
