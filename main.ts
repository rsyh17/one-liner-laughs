// Beginner's joke bounty entry, authored for make.fun program/v1.
// The whole program does one thing: drop the joke into entry.txt
// inside whichever output folder the harness points us at.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My calendar and I are in a committed relationship; it keeps reminding me of anniversaries I never agreed to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

// Deterministic by design: every run writes exactly the same bytes,
// so the judge reads the joke exactly as authored, with no trailing
// newline or decoration that could blunt the punchline.
