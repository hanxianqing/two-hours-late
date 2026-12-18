// The excuse text to the boss after waking up two hours late: a named
// culprit (a goose), an exact timestamp (6:12 AM), and a twist — the car
// keys had to be bought back with half a sandwich.
// Gate: 1 to 180 characters, at most 25 words; this line is 107 characters
// and 23 words, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm two hours late: a goose stole my car keys at 6:12 AM and I bought them back with half a sandwich.";

const charLimit = 180;
const wordLimit = 25;
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > charLimit) {
  throw new Error(`line is ${chars} characters; the gate allows 1 to ${charLimit}`);
}
if (words > wordLimit) {
  throw new Error(`line is ${words} words; the task allows at most ${wordLimit}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
console.error(`entry.txt: ${chars} characters, ${words} words`);
