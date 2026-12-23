// Entry for make.fun "Your Phone at 3%: A One-Line Comedy Contest".
// Writes exactly one funny line (<=140 chars), spoken by a phone whose
// battery has just hit 3%, to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `At 3% I can save your photos, your chats, or that unsent apology — pick one, because the flashlight dies with me either way.`;

if ([...line].length > 140) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
