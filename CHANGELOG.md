# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/).

Every merge to `main` publishes the next patch release, so each version below lists the pull requests merged since the one before it.

## [Unreleased]

## [0.1.15] - 2026-12-30

### Security
- Development dependency minimatch updated to 11.0.31 (GHSA-p9q2-3w37-w9wr). The plugin itself does not include it.

## [0.1.14] - 2026-12-30

### Changed
- Dependencies: globals 17.15.0 → 17.15.1, typescript-eslint 8.76 → 8.77 (#28).

## [0.1.13] - 2026-12-25

### Changed
- Dependencies: typescript-eslint 8.75 → 8.76 (#26).

## [0.1.12] - 2026-12-16

### Changed
- Dependencies: obsidian 1.14.4 → 1.16.0, eslint 10.16 → 10.17, typescript-eslint 8.74 → 8.75, @types/node 22 → 26.
- Replaces Dependabot PRs #23 and #24 (one release instead of two).

## [0.1.10] - 2026-12-02

### Changed
- Dependencies: three and @types/three 0.169 → 0.187, eslint 9 → 10, globals 16 → 17, eslint-plugin-obsidianmd 0.5 → 0.6.
- CI: actions/checkout v7, setup-node v6, upload-artifact v7, dependency-review-action v5.
- Replaces Dependabot PRs #12 to #18 (one release instead of seven).

## [0.1.9] - 2026-12-02

### Added
- `.github/dependabot.yml`: weekly npm updates (minor and patch grouped) and monthly GitHub Actions updates (#11).

## [0.1.8] - 2026-12-01

### Added
- `CHANGELOG.md`, built from the merged pull request history.
- CI check `npm run check:changelog`: a pull request fails when `CHANGELOG.md` has no entry for the version in `manifest.json`.

## [0.1.7] - 2026-11-30

### Fixed
- `manifest.json`, `package.json`, `package-lock.json` and `versions.json` now carry the released version, so Obsidian sees new releases on `main` ([#9]).

### Changed
- CI fails a pull request when the version files disagree or are not above the latest release tag (`npm run check:version`); `npm run version:next` stamps the next patch version into all four files ([#9]).
- The release workflow checks the manifest version before tagging and after publishing ([#9]).

## [0.1.6] - 2026-11-30

### Security
- Fixed all 16 `npm audit` findings in dev tooling (2 critical, 1 high, 13 moderate): vitest 5.1.2, esbuild 0.28.2, typescript-eslint 8.74.0, and an override for `eslint-plugin-n`. The runtime dependency `three` was unaffected ([#8]).
- New Security workflow: npm audit, PR dependency review and CodeQL, on pushes, pull requests and weekly ([#8]).

## [0.1.5] - 2026-11-11

### Changed
- Version bump in `manifest.json` ([#7]).

## [0.1.4] - 2026-11-11

### Added
- **Timeline**: the ◷ toolbar button opens a timeline bar that replays the vault from its first note to today, with play and a scrubber. It appears when notes have at least two different creation dates ([#6]).
- A "watch your brain grow" recording in the README ([#6]).

### Changed
- The settings tab is now built from grouped sections with headings ([#6]).

## [0.1.3] - 2026-11-09

### Changed
- Version bump in `manifest.json` ([#5]).

## [0.1.2] - 2026-11-09

### Fixed
- Fixes from the Obsidian community plugin review ([#4]).

### Changed
- The release workflow takes the next patch version from the git tags and stamps it into the version files.

## [0.1.1] - 2026-11-09

### Changed
- Renamed the plugin to **PARA Brain** (id `para-brain`) for clarity and to avoid a name conflict ([#3]).

## [0.1.0] - 2026-11-09

### Added
- First release: your vault's graph as a brain of firing neurons, with PARA folders mapped to cortical lobes.
- Phone and tablet support: pinch to zoom, two-finger pan, tap to select and tap again to open, long-press for the menu, larger touch targets, a lighter mesh and a compact toolbar and legend on narrow screens ([#2]).
- Release workflow that tags and publishes each version ([#2]).

[Unreleased]: https://github.com/davidpeled/obsidian-brain-graph/compare/0.1.8...HEAD
[0.1.8]: https://github.com/davidpeled/obsidian-brain-graph/compare/0.1.7...0.1.8
[0.1.7]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.7
[0.1.6]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.6
[0.1.5]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.5
[0.1.4]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.4
[0.1.3]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.3
[0.1.2]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.2
[0.1.1]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.1
[0.1.0]: https://github.com/davidpeled/obsidian-brain-graph/releases/tag/0.1.0
[#2]: https://github.com/davidpeled/obsidian-brain-graph/pull/2
[#3]: https://github.com/davidpeled/obsidian-brain-graph/pull/3
[#4]: https://github.com/davidpeled/obsidian-brain-graph/pull/4
[#5]: https://github.com/davidpeled/obsidian-brain-graph/pull/5
[#6]: https://github.com/davidpeled/obsidian-brain-graph/pull/6
[#7]: https://github.com/davidpeled/obsidian-brain-graph/pull/7
[#8]: https://github.com/davidpeled/obsidian-brain-graph/pull/8
[#9]: https://github.com/davidpeled/obsidian-brain-graph/pull/9
