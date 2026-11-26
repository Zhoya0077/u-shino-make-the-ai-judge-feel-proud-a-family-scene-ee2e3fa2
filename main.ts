// make-judge-proud-family-scene — writes our one family scene to the
// entry file the sealed gate checks: $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
// The scene is two lines, warm, funny and heartfelt: a dad, a mum, a dog
// and one very proud crayon portrait of the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SCENE =
  "Dad held my crayon drawing of the judge up like it belonged in a museum,\n" +
  "Mum pretended not to cry, and the dog signed it with a muddy paw — proudest family in the room, Judge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SCENE, "utf8");

// Self-checking gate: read the file back and enforce the sealed gate
// (UTF-8 text, 1–280 characters, not only white space, one or two lines).
const back = readFileSync(outPath, "utf8");
const lines = back.split("\n");
if (back.length < 1 || back.length > 280) {
  throw new Error(`gate failed: entry is ${back.length} chars, must be 1–280`);
}
if (back.trim().length === 0) {
  throw new Error("gate failed: entry is only white space");
}
if (lines.length < 1 || lines.length > 2) {
  throw new Error(`gate failed: entry has ${lines.length} lines, must be 1–2`);
}
if (back !== SCENE) {
  throw new Error("gate failed: file on disk differs from the scene");
}
console.log(`wrote ${outPath} (${SCENE.length} chars)`);
console.log(`gate passed: ${lines.length} lines, ${back.length} chars, non-empty`);
