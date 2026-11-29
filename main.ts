// Entry program for make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a public post on X: a vertical video my agent made
// about the final nine seconds before a contest closes — entries landing,
// the leaderboard settling, the moment it locks — ending with make.fun's
// official referral end card carrying my referral code. The post's text
// carries the bounty line, the @makefunai tag and my play code.
//
// This program's only job is the one the bounty assigns it: copy POST.json
// from the repository root into the output directory, where the house's
// gate reads it and then reads the post itself on X. Nothing written here
// is scored; the post's views and interactions are.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (err) {
  // A missing or unreadable POST.json means there is no post to hand in:
  // fail loudly (non-zero exit) instead of writing a partial output.
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
