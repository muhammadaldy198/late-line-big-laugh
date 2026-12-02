import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// One line, straight-faced: the excuse a boss could almost believe.
const line = "Sorry I'm late — I held the door for the CEO, followed her in, and sat through the wrong company's standup.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
