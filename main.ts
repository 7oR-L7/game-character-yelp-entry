import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He respawned me into the same boss 14 times, called it 'learning the pattern,' then left me AFK in a swamp while he went to make noodles. I died of old age at level 9.";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`line must be 1-199 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`entry (${line.length} chars): ${line}`);
