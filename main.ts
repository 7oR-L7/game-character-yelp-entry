import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "★☆☆☆☆ He respawned me into the same boss 14 times,",
  "called it 'learning the pattern,'",
  "then left me AFK in a swamp while he went to make noodles.",
  "I died of old age at level 9.",
];
const review = parts.join(" ");

if (review.length < 1 || review.length > 199) {
  throw new Error(`review must be 1-199 chars, got ${review.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review);
console.log(`character review, ${review.length}/199 chars: ${review}`);
