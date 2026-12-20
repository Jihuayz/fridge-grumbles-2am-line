// The fridge, awake again, saying what every fridge thinks at 2 AM.
// Gate: one line of 1..139 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 139;

// The joke is the role reversal: the human came down for a snack, but the
// fridge is the one who cannot sleep, and its famous hum becomes the
// lullaby it is begging to be left alone with. One cold breath, no shouting
// — a fridge grumbles, it never yells, and the light stays on either way.
const COMPLAINT =
  "It's 2 AM, the door's open again, and somehow I'm the one with " +
  "insomnia — take the leftovers and let me hum in peace.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("line must not contain a link");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(COMPLAINT);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`fridge complaint written (${Array.from(line).length} chars)`);
}

main();
