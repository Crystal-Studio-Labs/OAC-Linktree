# GitHub Copilot Instructions — OAC × CSL Link Hub

This repository is an active collaboration between **Odisha Anime Community (OAC)** and **Crystal Studio Labs (CSL)**.

1. **Source of Truth**: Edit `oac/Links/` first, verify with `node oac/scripts/publish-links.mjs`, then mirror to `OAC-Linktree/`.
2. **Primary Data File**: `src/data/links.ts` (`OFFICIAL_PROFILE`, `SOCIAL_LINKS`, `LINK_ITEMS`, `SUB_DIVISION_LINKS`).
3. **Organized Media Paths**: Use `public/images/brand/`, `public/images/chapters/`, and `public/images/events/`.
4. **URL Security**: Outbound URLs must enforce `https://`, `http://`, or `mailto:` (internal routes: `#sub-divisions`, `#coming-soon`).
5. **Verification**: Run `npm run build` and ensure exit code `0`.

See [README.md](../README.md) and [AGENTS.md](../AGENTS.md) for full details.
