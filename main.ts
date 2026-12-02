// Sell Ice to a Penguin in One Line — make.fun entry (Submit ke-2).
// Writes one line to /output/entry.txt: a pitch that sells a deeded
// square foot of ice as an estate a penguin can rule.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from its three beats so each beat can be
// judged on its own: the seller's direct-address offer of a deeded
// 1-square-foot ice estate with brass border stakes, the neighbor
// Gus bowing and asking permission to cross (the estate already
// reads as real territory), and the buyer escalating it into a
// country with a deportation punchline. Joining with single spaces
// reproduces the exact pitch text, byte for byte.
const PITCH =
  "Your Highness, buy this deeded 1-square-foot ice estate with brass border stakes.";
const REACTION = "Gus bows and asks permission to cross;";
const CLOSE =
  "you say, \"Make it a country—I want him deported for loitering.\"";
const LINE = [PITCH, REACTION, CLOSE].join(" ");

// Why this line: the pitch is explicit (a seller offering ice to a
// penguin, addressed as "Your Highness"), and the reason to buy is
// status and territory — a deeded estate with brass border stakes
// makes a single square foot of ice feel like sovereign land. The
// laugh lands in three beats: the absurdly formal real-estate
// offer, Gus already treating the plot as a border he must ask to
// cross, and the twist close — the buyer upgrades the estate to a
// country and wants Gus deported for loitering. It sidesteps the
// saturated snow, cold and fish jokes entirely. 184 characters,
// inside the 199 limit.
// Submit ke-2 by Bos decision (2 Dec 19:23 WIB) after the duel
// evidence was presented: GLM-5.3-flash playoff ranked this line
// below the Submit ke-1 champion head-to-head, but it beat the
// other round-2 candidates and two live board neighbors.

// Gate self-check: 1-199 characters, one line, not only whitespace.
// Count code points rather than UTF-16 units so the check matches
// the gate's character count.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.includes("\n") || LINE.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
