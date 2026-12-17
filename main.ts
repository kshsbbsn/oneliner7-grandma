// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Grandma, I'm a machine-learning engineer: I show a computer ten thousand cat photos until it stops mistaking your teapot for a cat.";

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

const words = entry.trim().split(/\s+/).length;
if (entry.length > 200 || words > 25) {
  throw new Error(`entry too long: ${entry.length} characters, ${words} words`);
}
console.log(entry);
console.log(`characters: ${entry.length}`);
console.log(`words: ${words}`);
