// Doppio poster entry for make.fun (Node 22, standard library only).
//
// Copies the poster (entry.png, made in this session) and POST.json from
// the repository root to the output directory, where the house reads them.
// entry.png is verified before it is written: PNG magic, at most 1 MiB,
// at most 1024x1024 px, and the sha256 of the image as committed with this
// program, so a replaced or corrupted image is refused instead of shipped
// silently. Both runs write the same bytes: the copy is byte for byte.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const MAX_DIMENSION = 1024;

// sha256 of entry.png as committed with this program.
const EXPECTED_SHA256 =
  'a4be2264d61d58e3cec158f0a4b36b14c06fd2169fec383cb01b93263eb8ab8b';

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

const image = readFileSync(join(BOT_DIR, 'entry.png'));
if (!image.subarray(0, 8).equals(PNG_MAGIC)) {
  fail('entry.png is not a PNG file');
}
if (createHash('sha256').update(image).digest('hex') !== EXPECTED_SHA256) {
  fail('entry.png does not match its committed sha256 (image replaced or corrupted?)');
}
if (image.length > MAX_BYTES) {
  fail(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

copyFileSync(join(BOT_DIR, 'entry.png'), join(OUTPUT_DIR, 'entry.png'));
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
}

console.log(`entry.png ${width}x${height}, ${image.length} bytes -> ${OUTPUT_DIR}/entry.png`);
console.log(`POST.json -> ${OUTPUT_DIR}/POST.json`);
