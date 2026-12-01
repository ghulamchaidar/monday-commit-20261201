// The Monday Morning Commit Message — make.fun program/v1 entry.
// Writes the one-sentence commit message to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry is one sentence in commit-message voice: the Friday 5pm
// deploy sailed through review because its approver had already left.
const ENTRY =
  "fix: production broke Monday because Friday's 5pm deploy was approved by someone already halfway out the door.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
