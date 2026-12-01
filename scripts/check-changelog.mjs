// Checks that CHANGELOG.md has an entry for the version the repo carries, and fails loudly if not.
//   node scripts/check-changelog.mjs [--dir <repo>]
// The version comes from manifest.json (package.json when there is none). CHANGELOG.md needs a heading for it,
// `## [1.2.3]` or `## 1.2.3`, optionally followed by ` - <date>`, with at least one line of text under it.
// CI runs this on every push and pull request, so changing the version without writing its changelog entry fails.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dirAt = args.indexOf("--dir");
const root = dirAt >= 0 ? path.resolve(args[dirAt + 1]) : path.resolve(import.meta.dirname, "..");

const at = (name) => path.join(root, name);
const source = existsSync(at("manifest.json")) ? "manifest.json" : "package.json";
const version = JSON.parse(readFileSync(at(source), "utf8")).version;
if (!version) {
  console.error(`✗ ${source} has no version`);
  process.exit(2);
}
if (!existsSync(at("CHANGELOG.md"))) {
  console.error(`✗ CHANGELOG.md is missing; add it with a "## [${version}]" entry`);
  process.exit(1);
}

const lines = readFileSync(at("CHANGELOG.md"), "utf8").split(/\r?\n/);
const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const heading = new RegExp(`^##\\s+\\[?${escaped}\\]?(\\s|$)`);
const start = lines.findIndex((l) => heading.test(l));
if (start < 0) {
  console.error(`✗ CHANGELOG.md has no entry for ${version} (the version in ${source}).`);
  console.error(`  Add a "## [${version}] - YYYY-MM-DD" section that says what changed.`);
  process.exit(1);
}
const end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
const body = lines.slice(start + 1, end < 0 ? undefined : end).filter((l) => l.trim() && !/^\[[^\]]+\]:\s/.test(l));
if (body.length === 0) {
  console.error(`✗ The CHANGELOG.md entry for ${version} is empty; say what changed.`);
  process.exit(1);
}
console.log(`✓ CHANGELOG.md has an entry for ${version}`);
