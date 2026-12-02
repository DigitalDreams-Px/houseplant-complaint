// Entry: one-line complaint from a neglected houseplant.
// Second message: small edit to record the line's intent and keep the output unchanged.
// The Houseplant's Complaint, One Line — a make.fun bounty entry.
//
// One text message, one line: what a houseplant sends its owner after
// a week without water. Writes the line to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Seven days, no water, and you just watered the plastic plant. It's not me, it's you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
