// One-Line Language Roast — entry for make.fun
// Writes a single-line roast of the Rust programming language to
// /output/entry.txt. The line targets Rust's lifetime system: the
// compiler will not let a reference be borrowed unless its lifetime
// is proven, in annotations, against the life of what it points to.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Final: the librarian metaphor, sharpened after local duels against
// five strong archetype roasts. "In triplicate" adds the bureaucracy
// beat that lifetime annotations deserve, and the line is tightened so
// the whole punch lands on the final word: the death date a Rust
// reference must, in effect, declare before it may borrow anything.
const ROAST =
  "Rust's compiler is a librarian who won't let you borrow a value until you sign, in triplicate, the exact date you plan to die.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ROAST, "utf8");
}

main();
