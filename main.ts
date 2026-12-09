// The Funniest Thing Your Phone Would Say — submit-session rewrite.
// The phone did not choose the 3 percent life, but here we are.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "You drop me on your face at 2 a.m., blame the brightness, then ask why I am at 3 percent like I chose this life.";

// The gate: 1 to 200 characters, not only whitespace, one line.
const size = verdict.length;
if (size < 1 || size > 200 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + size + " characters; gate requires 1 to 200 characters.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Phone testimony filed: " + verdict.length + " characters to " + target);
