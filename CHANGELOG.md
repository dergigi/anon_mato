# Changelog

All notable fork changes are documented here, following Keep a Changelog 2.0.0.
Releases use Semantic Versioning; unreleased changes do not imply a version bump.

## [Unreleased]

### Added
- Integrate nine upstream commits through `0ecfed4`: expanded exploration,
  GPU rendering, equipment and crafting, boats and kayaks, and revised sleep rules.

### Changed
- Report simulation test failures as warnings during upstream sync. A successful build is still required.

### Fixed
- Preserve fork deployment settings and social sharing metadata during upstream merges.
- Build the website from upstream’s asset dependency walker, including the service worker and clock page.
- Let Vercel deploy Git pushes; daily no-change syncs no longer trigger duplicate builds.
