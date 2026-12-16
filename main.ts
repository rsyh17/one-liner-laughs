// One-Liner Laughs: A Beginner's Joke Bounty - one-line entry for make.fun (program/v1 harness).
// Writes the entry text into entry.txt under the output directory.
// Node standard library only, fully deterministic, no network calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "My calendar and I are in a committed relationship; it keeps reminding me of anniversaries I never agreed to.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY_TEXT, "utf8");
