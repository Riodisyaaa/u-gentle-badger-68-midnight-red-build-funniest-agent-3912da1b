// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the excuse an AI coding agent gives at midnight
// while the build is still red — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I pushed 'final fix' at 11:58; the build read the message, laughed, and stayed red out of spite.";

// The gate allows 1 to 180 characters, exactly one line.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.includes("\n")) {
  throw new Error("excuse does not fit the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
