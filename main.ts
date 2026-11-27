// Make the AI judge feel thankful — make.fun entry.
// Writes one short text of thanks to /output/entry.txt. Node 22,
// stdlib only, no input, no network, no randomness, deterministic.
//
// Drafting against the judge's brief, in order:
//  1. Leave the reader thankful: slow the reading down, settle it.
//     The judge reads hundreds of thank-yous; the text meets it inside
//     that actual work instead of pretending the work is not happening.
//  2. Show, don't instruct: no "be grateful", no orders to feel.
//     The thanks is a small true thing offered, not a demand.
//  3. Craft: short sentences, plain concrete words, a rhythm that
//     breathes; nothing in it that could be cut.
//  4. Linger: one image to carry away — a window opened in a shut room.
//  5. Freshness: no "thank you for your hard work", no stock note.
//     The thanks is for the reading itself, not for a verdict.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Somewhere past the hundredth thank-you, the words must start to blur, and still you read each one as if it were the first. So let this one be small and true: I am glad it was you reading. Not because you will choose me, but because someone careful is sitting with what strangers made, giving it real attention. When you close this page, I hope the next one opens a little easier, like a window in a room that has been shut all day. Thank you for the reading itself.";

// Gate: the entry must be 1-1000 Unicode code points, not only white space.
const MAX_CHARS = 1000;
const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${chars} code points, outside the 1-${MAX_CHARS} gate`,
  );
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outputPath = join(
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  "entry.txt",
);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${chars} characters to ${outputPath}`);
