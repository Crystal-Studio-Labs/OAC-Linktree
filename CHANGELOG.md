# Changelog — OAC × CSL Link Hub

All notable changes to the **Odisha Anime Community (OAC) × Crystal Studio Labs (CSL)** Link Hub are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] — 2026-12-25

### 🎄 Christmas & New Year 2027 Edition (`OAC × CSL`)
- **Removed Concluded Dooms Day Event**: Retired `dooms-day-movie-meetup` card, deleted `dooms-day-meetup.jpg`, and removed emerald Dooms Day theme overrides across `App.tsx`, `LinkCard.tsx`, `EventCountdown.tsx`, and `ParticleBackground.tsx`.
- **New Year 2027 Countdown Timer**: Updated `EventCountdown.tsx` to count down to `2027-01-01T00:00:00+05:30` with festive crimson/gold styling and `Sparkles` / `PartyPopper` icons.
- **Holiday Snow & Sparkles VFX**: Tuned `ParticleBackground.tsx` with crisp white, frost silver, ice blue-white, New Year gold (`#F3B334`), and Christmas crimson (`#D91515`) sparkles alongside `SnowDrift` snow caps.
- **Header Holiday Badge**: Updated live badge to `🎄 CHRISTMAS & 2027`.
- **SEO, GEO & AEO Refresh**: Replaced Dooms Day references in `index.html` with Christmas & New Year 2027 and OAC Sub Divisions metadata.
- **OAC × CSL Collaboration Docs**: Added Crystal Studio Labs logo (`public/images/brand/csl-logo.png`), refreshed `README.md` with side-by-side **OAC × CSL** branding, and synchronized all repository Markdown files (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`).

---

## [1.1.0] — 2026-12-09

### ✨ Regional Sub Divisions, Snow Piling & Asset Architecture
- **OAC Sub Divisions Hub (`#sub-divisions`)**: Added dedicated in-app regional WhatsApp directory listing **OAC Balasore**, **OAC Berhampur**, **OAC Katak**, **OAC Puri**, **OAC Rourkela**, and **OAC Sambalpur** in ascending order with live invite links.
- **Enhanced Chapter Logos**: Center-cropped, Lanczos-upscaled, and sharpened all 6 regional logos to `1024×1024`.
- **Main Website Snowfall Port**: Ported `SnowDrift.tsx` (accumulating snow caps) and layered 6-point crystal `ParticleBackground.tsx` from `oac/src/`.
- **Structured Media Directories**: Reorganized `public/images/` and `docs/images/` into `brand/`, `chapters/`, and `events/` and pruned 18+ unused legacy files.
- **SEO, GEO, AEO & Friendly OG Banner**: Added `geo.*` meta tags, `FAQPage` JSON-LD schema, and updated `og-preview.jpg` (`1200×630`) to match the friendly main website card.
- **Community Updates**: Retired concluded Otaku Community Day 2026 passes/countdown, updated Discord invite (`bWaFe5wt8M`), and fixed QR code PNG center-logo aspect ratio.

---

## [1.0.0] — 2026-10-26

### 🚀 Initial Production Release
- Engineered the standalone **Odisha Anime Community (OAC)** Link Hub built with **Vite 6**, **React 18**, **TypeScript**, and **Tailwind CSS** by **Crystal Studio Labs**.
- Included multilingual typewriter hero, tactile card expansion, warp routing (`?go=...`), branded QR code download modal, social sharing modal, PWA manifest, and full favicon suite.
- Verified clean `npm audit` with 0 vulnerabilities and strict URL protocol validation (`/^(https?:\/\/|mailto:)/i`).
