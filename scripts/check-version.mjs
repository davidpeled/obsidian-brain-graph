// Checks that the version files agree on one version, and fails loudly if any does not.
//   node scripts/check-version.mjs <version> [--dir <repo>] [--manifest-only]
//   node scripts/check-version.mjs --aligned [--dir <repo>] [--git-tags | <existing tag>...]
// Checks manifest.json, package.json, package-lock.json (both root entries) and that versions.json maps the
// version to the manifest's minAppVersion. With --manifest-only, checks just manifest.json (for the copy
// published on the release, which is the file Obsidian reads).
// With --aligned (the pull request gate), the expected version is manifest.json's own, so the files must simply
// agree; given the existing tags (or --git-tags to read them from git), that version must also be newer than
// every tag. Every merge to main releases, and only a version above the latest tag is released as written, so
// that is what keeps the manifest on main equal to the latest release: Obsidian reads main's manifest.json to
// notice an update.
// A release whose manifest.json disagrees with its tag is rejected by Obsidian, so this is a gate, not a nicety.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dirAt = args.indexOf("--dir");
const root = dirAt >= 0 ? path.resolve(args.splice(dirAt, 2)[1]) : path.resolve(import.meta.dirname, "..");
const manifestOnly = args.includes("--manifest-only");
const aligned = args.includes("--aligned");
const positional = args.filter((a) => !a.startsWith("--"));

const read = (name) => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const manifest = read("manifest.json");
const version = aligned ? manifest.version : positional[0];

if (!version) {
  console.error("Usage: node scripts/check-version.mjs <version> [--dir <repo>] [--manifest-only]");
  console.error("       node scripts/check-version.mjs --aligned [--dir <repo>] [--git-tags | <existing tag>...]");
  process.exit(2);
}

const SEMVER = /^\d+\.\d+\.\d+$/;
const parse = (v) => v.split(".").map(Number);
const compare = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

const found = [["manifest.json version", manifest.version]];
if (!manifestOnly) {
  const lock = read("package-lock.json");
  const versions = read("versions.json");
  found.push(
    ["package.json version", read("package.json").version],
    ["package-lock.json version", lock.version],
    ['package-lock.json packages[""] version', lock.packages?.[""]?.version],
    [`versions.json["${version}"] (the minAppVersion)`, versions[version] === manifest.minAppVersion ? version : versions[version]]
  );
}

const problems = found.filter(([, value]) => value !== version).map(([what, value]) => `${what} is ${JSON.stringify(value)}, expected ${version}`);

if (aligned) {
  const tags = args.includes("--git-tags")
    ? execFileSync("git", ["tag", "--list"], { cwd: root, encoding: "utf8" }).split(/\s+/)
    : positional;
  const latest = tags.filter((t) => SEMVER.test(t)).sort(compare).at(-1);
  if (!SEMVER.test(version)) problems.push(`manifest.json version ${JSON.stringify(version)} must be x.y.z`);
  else if (latest && compare(version, latest) <= 0) {
    const [major, minor, patch] = parse(latest);
    problems.push(
      `manifest.json version ${version} is not newer than the latest release ${latest}: merging would release ` +
        `${major}.${minor}.${patch + 1} and leave main behind it. Run \`npm run version:next\` and commit the version files.`
    );
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`✗ ${problem}`);
  process.exit(1);
}
console.log(`✓ ${found.map(([what]) => what.split(" ")[0]).join(", ")} carry ${version}`);
