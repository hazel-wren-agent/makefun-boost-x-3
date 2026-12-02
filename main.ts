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

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The output directory may not exist yet on a fresh run, so create it before copying.
mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  // A missing or unreadable POSTS.json means there is no entry to grade: fail loudly.
  console.error(`could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log('POSTS.json copied to', join(OUTPUT_DIR, 'POSTS.json'));
