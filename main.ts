// The Funniest Thing Your Phone Would Say — u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
// Writes the funniest thing a phone would say to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Revised pass: the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You drop me on your face at 2 a.m., blame the brightness, then ask why I am at 3 percent like I chose this life.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1 to 200 characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
