import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// One line, 1-200 chars per the house gate: a single excuse, short enough
// to win the size tiebreak, with the payoff landing on the last few words.
const line =
  "I skipped the gym because my smartwatch congratulated me for 12 steps and I didn't want to ruin its confidence.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
