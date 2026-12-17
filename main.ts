// A pillow that has been slept on for 214 nights finally texts back.
// The evidence is physical and specific: an ear parked on its left
// corner, and a drool puddle timestamped 12:04. Instead of a soft
// complaint, it escalates like a fed-up spouse and files for
// separation. The last beat flips the oldest pillow cliche: the cool
// side is normally what the human hunts for at 2 a.m., but here the
// pillow claims it as its share of the divorce settlement. Only a
// pillow could send this message, and the closing full stop lands
// like a door shutting.

import { accessSync, constants, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const MIDNIGHT_TEXT =
  "Day 214 of your ear on my left corner and the drool puddle at 12:04: I have filed for separation, but I get the cool side in the divorce.";

// Where entry.txt belongs, in order of preference:
//   1. MAKEFUN_OUTPUT_DIR, when the runner sets it.
//   2. A shared /output, but only if it already exists and is
//      writable -- never create that directory ourselves.
//   3. A plain ./output folder under the current working directory.
function chooseOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) return resolve(fromEnv);

  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return resolve("output");
  }
}

// Gate check before anything touches disk: the text must be
// 1-140 characters and finish with a full stop, so the final
// beat snaps shut instead of trailing off.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry text is ${text.length} chars, gate is 1-140`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry text must end with a period");
  }
}

function main(): void {
  checkGate(MIDNIGHT_TEXT);
  const dir = chooseOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, MIDNIGHT_TEXT, "utf8");
  console.log(`wrote ${target} (${MIDNIGHT_TEXT.length} chars)`);
}

main();
