// Entry for make.fun's "The Alarm Clock's Funniest Excuse" bounty
// (u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3), Node 22,
// standard library only.
//
// The task: one line, at most 100 characters, spoken by the alarm clock
// itself — the excuse it gives for letting its owner sleep in. It has to
// be the excuse, not a description of one, and it has to sound like a
// clock with a personality of its own.
//
// The line below turns the blame around. Every sleeper knows the ritual:
// the clock rings, the hand slaps it, the snooze button gets five rounds,
// and then the human blames the clock. The joke lands because the clock
// is right — it did ring, on time, and the human is the unreliable one.
// Short, first-person, and it reads as a clock talking, not a narrator.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 100 characters, not only whitespace,
// one line). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The clock's own excuse, exactly as the judge will read it — the
// trailing newline the program adds is the file's line ending, not part
// of the excuse.
const EXCUSE =
  "I rang. You slapped me, swore at me, and went back to sleep. I did my job — you didn't do yours.";

const MAX_CHARS = 100;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

main();

function main(): void {
  const problems = validate(EXCUSE);
  if (problems.length > 0) {
    for (const p of problems) console.error(p);
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), EXCUSE + '\n', 'utf8');
  console.log(`wrote ${join(outDir, 'entry.txt')} (${EXCUSE.length} chars)`);
}

/** Every gate limit the excuse breaks, one message each. */
function validate(line: string): string[] {
  const found: string[] = [];
  if (line.trim().length === 0) found.push('empty: the excuse is only whitespace');
  if (line.length > MAX_CHARS) {
    found.push(`too long: the excuse is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) found.push('not one line: the excuse contains a newline');
  return found;
}
