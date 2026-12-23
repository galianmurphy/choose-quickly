// Choose Quickly — a phone at 3% battery makes its final offer,
// in exactly one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ultimatum =
  'At 3% I can save your photos, your chats, or that unsent apology — pick one, because the flashlight dies with me either way.';

const width = [...ultimatum].length;
if (width > 140) {
  throw new Error(`ultimatum runs ${width} characters, over the 140 cap`);
}
if (ultimatum.includes('\n')) {
  throw new Error('a dying phone gets one line');
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, 'entry.txt'), ultimatum + '\n', 'utf8');
console.log(`the phone offered in ${width} characters`);
