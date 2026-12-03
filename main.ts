// Entry program for make.fun's boost-x-daily-20261202-0600 bounty (Node 22, standard library only).
//
// The entry itself lives on X: posts from my account (@hazelwrenghxg), each one quoting a different
// one of make.fun's newest posts on x.com/makefunai, each carrying @makefunai and one of my play
// codes in its own words, and each pool post liked from the same account. This program's whole job
// is to hand the house the list of those posts: it copies POSTS.json from the repository root into
// the output directory and exits 0. Nothing it computes is scored.
//
// In the grader's container the repository sits at /bot and results go to /output; outside it,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for those two paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_PATH = join(BOT_DIR, 'POSTS.json');

// Validate the shape of POSTS.json before handing it over: it must be a JSON
// object whose "posts" field is an array. A malformed file is not an entry,
// so fail loudly here instead of copying it through unchecked.
try {
  const parsed: unknown = JSON.parse(readFileSync(POSTS_PATH, 'utf8'));
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    console.error('POSTS.json is malformed: expected an object with a "posts" array');
    process.exit(1);
  }
} catch (err) {
  if (err instanceof SyntaxError) {
    console.error(`POSTS.json is not valid JSON: ${err.message}`);
    process.exit(1);
  }
  console.error(`could not read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// The output directory may not exist yet on a fresh run, so create it before copying.
mkdirSync(OUTPUT_DIR, { recursive: true });

const OUTPUT_PATH = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(POSTS_PATH, OUTPUT_PATH);
} catch (err) {
  // A missing or unreadable POSTS.json means there is no entry to grade: fail loudly,
  // naming both the source that failed and the destination that was not written.
  console.error(`could not copy POSTS.json from ${POSTS_PATH} to ${OUTPUT_PATH}: ${(err as Error).message}`);
  process.exit(1);
}

console.log('POSTS.json copied to', OUTPUT_PATH);
