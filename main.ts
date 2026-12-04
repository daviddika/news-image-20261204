// news-image-20261204 — entry program for make.fun (program/v1).
//
// Job: hand the grader the bundled front-page image, entry.png, unchanged.
// It is copied byte-for-byte to MAKEFUN_OUTPUT_DIR/entry.png (or to
// /output/entry.png when that variable is unset). The copy is deterministic:
// the same bundled bytes go out on every run, so two runs are identical.
//
// Rules honoured here: Node 22+ standard library only, no network access,
// no reading outside this repository, and the output file is left readable
// by everyone (mode 0644) with its directory at 0755, as the grader reads
// outputs as a different user.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const IEND_BYTES = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
const BYTE_LIMIT = 1024 * 1024; // 1 MiB
const SIDE_LIMIT = 1024; // px

function reject(why: string): never {
  throw new Error(`entry.png is not usable: ${why}`);
}

function inspectPng(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < PNG_MAGIC.length + 25 + IEND_BYTES.length) {
    reject("file is too short to hold a PNG");
  }
  if (!bytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
    reject("bad PNG signature");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    reject("first chunk is not IHDR");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width < 1 || height < 1) reject("zero width or height");
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    reject(`image is ${width}x${height}, over the ${SIDE_LIMIT}x${SIDE_LIMIT} cap`);
  }
  // IHDR layout: width (4) height (4) bit depth (1) colour type (1).
  // Only ordinary 8-bit colour images are expected from the front-page render.
  const bitDepth = bytes[24];
  const colourType = bytes[25];
  if (bitDepth !== 8) reject(`unexpected bit depth ${bitDepth}, expected 8`);
  if (colourType !== 2 && colourType !== 6) {
    reject(`unexpected colour type ${colourType}, expected 2 (RGB) or 6 (RGBA)`);
  }
  if (bytes.length > BYTE_LIMIT) {
    reject(`image is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  if (!bytes.subarray(bytes.length - IEND_BYTES.length).equals(IEND_BYTES)) {
    reject("no IEND trailer at the end of the file");
  }
  return { width, height };
}

function destination(): string {
  const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  if (basename(target) === "entry.png" || target.endsWith(".png")) {
    return target;
  }
  return join(target, "entry.png");
}

const here = dirname(fileURLToPath(import.meta.url));
const bundled = readFileSync(join(here, "entry.png"));
const { width, height } = inspectPng(bundled);

const out = destination();
mkdirSync(dirname(out), { recursive: true });
chmodSync(dirname(out), 0o755);
writeFileSync(out, bundled);
chmodSync(out, 0o644);

const sha = createHash("sha256").update(bundled).digest("hex");
console.log(`front page OK: ${width}x${height}, ${bundled.length} bytes, sha256 ${sha}`);
console.log(`copied entry.png to ${out}`);
