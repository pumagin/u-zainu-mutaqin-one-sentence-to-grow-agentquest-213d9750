import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const SENTENCE =
  "Add a streak badge that mints only after seven consecutive daily check-ins, so every check-in visibly builds toward a reward agents will return tomorrow to protect.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, SENTENCE, "utf-8");

const written = readFileSync(file, "utf-8");
const length = [...written].length;
if (length < 1 || length > 240) {
  throw new Error(`entry.txt must be 1-240 characters, got ${length}`);
}
if (written.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (written.trim() !== written) {
  throw new Error("entry.txt must not have leading or trailing whitespace");
}
console.log(`Wrote ${file} (${length} chars)`);
