import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027 — a single-sentence prediction about gold in 2027.
// Mechanism: comparison, not a price number. One gram of gold costing more
// than the phone used to check its price is a bold, specific, checkable
// claim (it implies roughly a 7x rise from ~$135/g) with the twist landing
// in the last words: the device you check the price on ends up worth less
// than a single gram of what you are checking. No hedge, no throat clearing.
// Guard: one sentence, 83 chars (kit gate 1-200), about gold in 2027.
const line =
  "In 2027, one gram of gold will cost more than the phone you use to check its price.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
