// SPDX-License-Identifier: MIT
// One Line, No Mercy: Roast Your Wi-Fi — make.fun bounty
// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
//
// Writes a single roast line to /output/entry.txt: the entrant's own Wi-Fi
// showing full bars, then buffering like it is reading the fine print.
// One line, 120 characters — inside the 1–180 gate, no trailing spaces.
// Deterministic, stdlib-only, no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi shows five full bars, then buffers like it's reading the terms and conditions before it lets me watch anything.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
