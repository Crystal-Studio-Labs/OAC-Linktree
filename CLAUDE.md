# CLAUDE CODE INSTRUCTIONS — OAC × CSL LINK HUB

This repository is an active **Odisha Anime Community (OAC) × Crystal Studio Labs (CSL)** collaborative project.

## Core Guidelines

- **Source-of-Truth Precedence**: Edit `oac/Links/` first, verify with `node oac/scripts/publish-links.mjs`, and mirror to `OAC-Linktree/`.
- **Primary Data File**: `src/data/links.ts` (`OFFICIAL_PROFILE`, `SOCIAL_LINKS`, `LINK_ITEMS`, `SUB_DIVISION_LINKS`).
- **Organized Images**: Store assets under `public/images/brand/`, `public/images/chapters/`, or `public/images/events/`.
- **Footer Attribution**: `"Made with ❤️ and ☕ by Odisha Anime Community and Crystal Studio Labs"` and `"© 2020–2026 Odisha Anime Community. All rights reserved."`.
- **URL Safety**: Outbound URLs must start with `https://`, `http://`, or `mailto:` (internal hash routes: `#sub-divisions`, `#coming-soon`).
- **Verification**: Run `npm run build` (must exit with code `0`) and keep `docs/assets/` free of stale hashed bundles.

See [README.md](./README.md) and [AGENTS.md](./AGENTS.md) for full details.
