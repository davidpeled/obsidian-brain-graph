/**
 * scripts/check-changelog.mjs, run for real against scratch folders: CI fails when CHANGELOG.md has no entry,
 * or an empty one, for the version in manifest.json, so a version change can't ship without its notes.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const REPO = path.resolve(import.meta.dirname, "..");
let dir: string;
beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "changelog-"));
  writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ version: "0.2.0" }));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const check = (changelog?: string) => {
  if (changelog !== undefined) writeFileSync(path.join(dir, "CHANGELOG.md"), changelog);
  return spawnSync("node", [path.join(REPO, "scripts/check-changelog.mjs"), "--dir", dir], { encoding: "utf8" });
};

describe("check-changelog", () => {
  it("passes when the manifest's version has an entry", () => {
    expect(check("# Changelog\n\n## [0.2.0] - 2026-12-01\n\n- New thing.\n\n## [0.1.0]\n\n- First.\n").status).toBe(0);
    expect(check("# Changelog\n\n## 0.2.0\n- New thing.\n").status).toBe(0);
  });

  it("fails when the version was bumped without an entry", () => {
    const r = check("# Changelog\n\n## [0.1.0]\n\n- First.\n");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("no entry for 0.2.0");
  });

  it("fails on an empty entry, and does not match a longer version", () => {
    expect(check("# Changelog\n\n## [0.2.0]\n\n[0.2.0]: https://example.com\n\n## [0.1.0]\n- First.\n").status).toBe(1);
    expect(check("# Changelog\n\n## [0.2.01]\n- Other.\n").status).toBe(1);
  });

  it("fails when there is no CHANGELOG.md", () => {
    expect(check().status).toBe(1);
  });
});
