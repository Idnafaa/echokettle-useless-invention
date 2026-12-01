// The Useless Invention Pitch Tank — entry program.
//
// Writes exactly one line to /output/entry.txt: a pitch selling a
// completely useless everyday invention. The line was picked from ten
// drafted candidates scored against the bounty's judge brief (see
// CANDIDATES.md): it had to name its object, take an ordinary job and do
// it worse than nothing, follow its one flaw all the way through, and
// close on a deadpan payoff spoken straight to the investors.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning pitch, as drafted. Its character count is verified by the
// self-check in main() before anything is written.
const PITCH =
  "Investors, meet the EchoKettle: it boils your water perfectly, waits in silence until it goes completely cold, then whistles proudly to announce that it used to be ready.";

function deliver(): void {
  // One line and nothing else: the gate wants a single standalone pitch
  // of 1–200 characters and the judge reads it cold, with no follow-up.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${PITCH}\n`, "utf8");
}

function main(): void {
  // Guard the gate: refuse to write anything outside 1–200 characters,
  // so a future edit to the pitch can never ship an invalid entry.
  if (PITCH.length < 1 || PITCH.length > 200) {
    throw new Error(`pitch is ${PITCH.length} characters, outside 1-200`);
  }
  deliver();
}

main();
