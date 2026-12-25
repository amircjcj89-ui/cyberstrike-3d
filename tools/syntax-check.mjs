// Extracts the game's module script from index.html and syntax-checks it with
// `node --check`, so a broken edit fails CI instead of showing a blank screen.
// Usage: node tools/syntax-check.mjs
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const html = readFileSync("index.html", "utf8");
const match = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!match) {
  console.error("FATAL: no <script type=\"module\"> block found in index.html");
  process.exit(1);
}

const dir = mkdtempSync(join(tmpdir(), "cyberstrike-"));
const file = join(dir, "game.mjs");
writeFileSync(file, match[1]);

try {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
  console.log(`OK: module script parses (${match[1].split("\n").length} lines)`);
} catch {
  console.error("FAILED: syntax error in the game module script");
  process.exit(1);
}
