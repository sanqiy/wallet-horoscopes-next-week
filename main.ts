// Wallet Horoscopes for Next Week — one-line horoscope writer.
//
// The entry is a single fixed line: a horoscope for a crypto wallet's week
// ahead, written to be funny first and painfully true second. The program
// validates the line against the competition gate before writing it, so a
// bad edit fails loudly here instead of silently scoring zero.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Next week: the coin you sold moons, the coin you kept rugs, and your gas fees quietly file for divorce.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) throw new Error("horoscope is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`horoscope is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (/\r|\n/.test(line)) throw new Error("horoscope must be a single line");
  const words = trimmed.split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`horoscope is ${words} words, over the ${MAX_WORDS} limit`);
  }
}

function resolveOutputDir(): string {
  // The harness writes to /output by default; accept either env name so the
  // entry also works when run locally with MAKEFUN_OUTPUT=out.
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_OUTPUT ??
    "/output"
  );
}

function main(): void {
  validate(HOROSCOPE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, HOROSCOPE, "utf8");
  // Read back what landed on disk and re-validate it, so a filesystem or
  // encoding surprise fails here instead of at the gate.
  validate(readFileSync(target, "utf8"));
  console.log(`wrote ${target} (${HOROSCOPE.length} chars)`);
}

main();
