# AGENT INSTRUCTIONS — OAC × CSL LINK HUB

This repository is an ongoing collaboration between **Odisha Anime Community (OAC)** and **Crystal Studio Labs (CSL)**. All AI coding agents and assistants should follow these guidelines:

## Core Boundaries

1. **Source-of-Truth Precedence**:
   - `oac/Links/` is the primary source of truth. Apply link/hub updates in `oac/Links/` first, run `node oac/scripts/publish-links.mjs`, and mirror changes to `OAC-Linktree/`.

2. **Permitted Scope**:
   - Primary data file: `src/data/links.ts` (`OFFICIAL_PROFILE`, `SOCIAL_LINKS`, `LINK_ITEMS`, `SUB_DIVISION_LINKS`).
   - Organized media assets:
     - `public/images/brand/` — OAC & CSL logos, `og-preview.jpg`
     - `public/images/chapters/` — `1024×1024` regional OAC Sub Divisions logos
     - `public/images/events/` — Event banners and background artwork
   - Avoid altering core layout architecture unless explicitly requested.

3. **Authorized Footer Attribution**:
   - `"Made with ❤️ and ☕ by Odisha Anime Community and Crystal Studio Labs"`
   - `"© 2020–2026 Odisha Anime Community. All rights reserved."`

4. **URL Protocol Safety**:
   - Every outbound URL must strictly use `https://`, `http://`, or `mailto:` (internal app routes use `#sub-divisions` or `#coming-soon`). Never insert `javascript:` or `data:` URIs.

5. **Verification**:
   - Run `npm run build` after changes; ensure TypeScript and Vite succeed with exit code `0`.
   - Prune obsolete hashed bundles in `docs/assets/` when copying `dist/` to `docs/`.
