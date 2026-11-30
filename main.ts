// Entry: "Corgi Burrito" — a corgi puppy wrapped in a yellow knitted blanket.
// main.ts copies dog.png to $MAKEFUN_OUTPUT_DIR/entry.png after gate checks.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "dog.png"));

if (src.length > 1048576) {
  throw new Error(`entry.png is ${src.length} bytes, gate is at most 1048576`);
}
if (src.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("dog.png is not a PNG");
}
const width = src.readUInt32BE(16);
const height = src.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate is at most 1024x1024`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), src);
console.log(`wrote ${width}x${height} entry.png (${src.length} bytes) to ${join(outDir, "entry.png")}`);
