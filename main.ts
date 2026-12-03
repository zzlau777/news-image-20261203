// THE WORLD TODAY — Thursday 3 December 2026, in one image.
//
// Entry program for the make.fun news-image-20261203 bounty. The artwork
// (entry.png, a one-page broadsheet summing up the day's world news) is
// stored in this repository; this program audits it against the bounty's
// hard rules and then delivers it to the output directory, verifying the
// delivered copy byte for byte.
//
// The audit runs in three stages:
//   stage 1 — signature: the file must open with the eight PNG magic
//             bytes (the bounty sniffs the format from the leading
//             bytes) and its first chunk must be an IHDR header;
//   stage 2 — geometry: the IHDR must declare exactly 1024 x 1024;
//   stage 3 — size: the file must not exceed 1 MiB (1048576 bytes).
// Delivery then writes the bytes to <output>/entry.png, reads them
// back, and compares SHA-256 digests with the stored original.
//
// Only the Node.js standard library is used. The program reads no
// clock, no network and no randomness, so two runs in the same
// environment produce byte-identical output.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB bounty cap
const FRAME = 1024; // required width and height, in pixels
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(stage: string, message: string): never {
  console.error(`entry audit failed at ${stage}: ${message}`);
  process.exit(1);
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// Stage 1+2+3: audit the stored bytes, returning the declared frame.
function audit(png: Buffer): { width: number; height: number } {
  if (png.length === 0) fail("signature", "entry.png is empty");
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (png[i] !== PNG_MAGIC[i]) {
      fail("signature", "entry.png does not start with the PNG signature");
    }
  }
  // The first chunk after the 8-byte signature must be IHDR (13 bytes).
  const firstChunkType = png.toString("ascii", 12, 16);
  const firstChunkLength = png.readUInt32BE(8);
  if (firstChunkType !== "IHDR" || firstChunkLength !== 13) {
    fail("signature", `first chunk is ${firstChunkType}/${firstChunkLength}, not IHDR/13`);
  }
  // IHDR payload: width and height are big-endian uint32s at 16 and 20.
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== FRAME || height !== FRAME) {
    fail("geometry", `entry.png is ${width}x${height}, not the required ${FRAME}x${FRAME}`);
  }
  if (png.length > MAX_BYTES) {
    fail("size", `entry.png is ${png.length} bytes, over the ${MAX_BYTES}-byte cap`);
  }
  return { width, height };
}

function main(): void {
  // Locate the stored artwork next to this file (never via the cwd).
  const here = dirname(fileURLToPath(import.meta.url));
  const png = readFileSync(join(here, "entry.png"));

  const { width, height } = audit(png);
  const digest = sha256(png);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  writeFileSync(outPath, png);

  const delivered = readFileSync(outPath);
  if (sha256(delivered) !== digest) {
    fail("delivery", "delivered copy does not match the stored entry.png");
  }

  console.log(`entry.png audited: ${width}x${height}, ${png.length} bytes`);
  console.log(`sha256 ${digest}`);
  console.log(`delivered to ${outPath} and verified`);
}

main();
