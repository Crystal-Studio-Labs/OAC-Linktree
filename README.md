<div align="center">

<table>
  <tr>
    <td align="center" width="220">
      <a href="https://joinoac.in" target="_blank" rel="noopener noreferrer">
        <img src="./public/images/brand/oac-logo-transparent.png" alt="Odisha Anime Community Official Logo" width="180" />
      </a>
    </td>
    <td align="center" width="60">
      <h1>×</h1>
    </td>
    <td align="center" width="220">
      <a href="https://github.com/Crystal-Studio-Labs" target="_blank" rel="noopener noreferrer">
        <img src="./public/images/brand/csl-logo.png" alt="Crystal Studio Labs Official Logo" width="120" />
      </a>
    </td>
  </tr>
</table>

# ⛩️ OAC × CSL — Odisha Anime Community Official Link Hub

**An ongoing open collaboration between [Odisha Anime Community (OAC)](https://joinoac.in) and [Crystal Studio Labs (CSL)](https://github.com/Crystal-Studio-Labs).**

[![Vite](https://img.shields.io/badge/Vite-6.4.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Collab](https://img.shields.io/badge/Collab-OAC_%C3%97_CSL-D91515?style=for-the-badge)](https://github.com/Crystal-Studio-Labs/OAC-Linktree)
[![Security](https://img.shields.io/badge/Vulnerabilities-0_Audit_Clean-success?style=for-the-badge&logo=securityscorecard&logoColor=white)](SECURITY.md)

<br />

*Crafted with ❤️ and ☕ by **Odisha Anime Community** × **Crystal Studio Labs**.*

[Live Link Hub](https://joinoac.in/links/) • [Main Website](https://joinoac.in) • [Regional Sub Divisions](https://joinoac.in/links/#sub-divisions) • [Changelog](CHANGELOG.md) • [Contributing](CONTRIBUTING.md) • [Security](SECURITY.md)

</div>

---

## 🤝 About This Collaboration (`OAC × CSL`)

The **Odisha Anime Community (OAC) Link Hub** is an active collaborative project engineered by **Crystal Studio Labs** in partnership with **Odisha Anime Community**. It serves as a fast, custom-built, mobile-first link portal and regional chapter directory replacing third-party link-in-bio platforms.

### ✨ Highlights
- **Christmas & New Year 2027 Holiday Edition**: Festive obsidian `#0C0C0C`, crimson `#D91515`, and solar gold `#F3B334` styling with a live **Countdown to 2027** ticker (`EventCountdown.tsx`).
- **60 FPS Snowfall & Drifting Caps**: Layered 6-point crystal snowfall (`ParticleBackground.tsx`) with cursor breeze interaction and accumulating `SnowDrift` snow caps across cards (ported from the main OAC site).
- **OAC Sub Divisions Directory (`#sub-divisions`)**: Dedicated in-app regional view connecting fans to city-based WhatsApp chapters across Odisha (Balasore, Berhampur, Katak, Puri, Rourkela, Sambalpur) with sharpened `1024×1024` chapter emblems.
- **Branded QR Code & Share Suite**: Interactive QR modal with custom border, centered aspect-ratio-preserving OAC logo PNG export, and quick social sharing (WhatsApp, X, Telegram, Snapchat, clipboard copy).
- **SEO, GEO & AEO Ready**: Structured Schema.org JSON-LD (`Organization`, `WebSite`, `FAQPage`), Odisha geographic meta tags (`IN-OR`), and a friendly `1200×630` Open Graph / Twitter Card banner.
- **Direct Warp Routing**: Supports shortcut query routing (`?go=...`) and in-tab hash navigation (`#sub-divisions`, `#coming-soon`).
- **Structured Media Architecture**: Cleanly organized image subdirectories (`public/images/brand/`, `chapters/`, `events/`).
- **Hardened Static Security**: Strict protocol validation (`/^(https?:\/\/|mailto:)/i` + safe internal `#` hashes), `rel="noopener noreferrer"`, and zero known vulnerabilities.

---

## 🔗 Active Links & Regional Chapters

### Main Hub (`LINK_ITEMS` in `src/data/links.ts`)
- **📍 Join Your Region Whatsapp Group** (`#sub-divisions`) — Opens the OAC Sub Divisions city chapter directory.
- **🎉 Countdown to 2027** — Live New Year 2027 countdown banner linking to [joinoac.in](https://joinoac.in).

### OAC Sub Divisions (`SUB_DIVISION_LINKS` in ascending order)
| Chapter | Region | Logo Asset |
| :--- | :--- | :--- |
| **OAC Balasore** | Balasore, Odisha | `public/images/chapters/oac-balasore.jpg` |
| **OAC Berhampur** | Berhampur, Odisha | `public/images/chapters/oac-berhampur.jpg` |
| **OAC Katak** | Katak (Cuttack), Odisha | `public/images/chapters/oac-katak.jpg` |
| **OAC Puri** | Puri, Odisha | `public/images/chapters/oac-puri.jpg` |
| **OAC Rourkela** | Rourkela, Odisha | `public/images/chapters/oac-rourkela.jpg` |
| **OAC Sambalpur** | Sambalpur, Odisha | `public/images/chapters/oac-sambalpur.jpg` |

### Official Social Channels (`SOCIAL_LINKS`)
Website (`joinoac.in`) • Instagram (`@odisha.anime.community`) • WhatsApp Community • Discord (`discord.gg/bWaFe5wt8M`) • YouTube (`@OdishaAnimeClub`) • Email (`info@joinoac.in`)

---

## 🎨 Design System & Palette

| Token | Hex Value | Semantic Application |
| :--- | :--- | :--- |
| **OAC Void Black** | `#0C0C0C` | Master background, card depths, and modal overlays |
| **OAC Surface Dark** | `#121212` | Elevated card surfaces and navigation containers |
| **OAC Crimson Red** | `#D91515` | Holiday accents, CTAs, pulsing radar beacons, and glows |
| **OAC Solar Gold** | `#F3B334` | Headings, countdown highlights, badges, and hover borders |
| **Emerald Green** | `#10B981` | Regional WhatsApp community badges and chapter links |
| **Discord Blurple** | `#5865F2` | Discord community action icon |

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- **Node.js**: `v18.0.0` or higher (Node 20+ LTS recommended)
- **npm**: `v9.0.0` or higher

```bash
# 1. Clone repository
git clone https://github.com/Crystal-Studio-Labs/OAC-Linktree.git
cd OAC-Linktree

# 2. Install dependencies
npm ci

# 3. Start local development server
npm run dev -- --host 127.0.0.1

# 4. Build production bundle (dist/ + docs/)
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 📁 Repository Structure

```
OAC-Linktree/
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/deploy.yml          # GitHub Pages CI/CD
├── public/
│   ├── images/
│   │   ├── brand/                    # oac-logo-badge.png, oac-logo-transparent.png, csl-logo.png, og-preview.jpg
│   │   ├── chapters/                 # 1024×1024 OAC Sub Divisions logos (Balasore–Sambalpur)
│   │   └── events/                   # akihabara-bg.jpg & active event banners
│   ├── favicon.* / apple-touch-icon.png / icon-*.png / site.webmanifest
├── docs/                             # Compiled static release for GitHub Pages (/docs)
├── src/
│   ├── components/
│   │   ├── EventCountdown.tsx        # Live New Year 2027 countdown banner
│   │   ├── Footer.tsx                # OAC × CSL attribution footer
│   │   ├── LinkCard.tsx              # Responsive card with tactile expand & snow cap
│   │   ├── ParticleBackground.tsx    # Layered 6-point snow & holiday sparkle VFX
│   │   ├── ProfileHero.tsx           # Multilingual typewriter hero & action bar
│   │   ├── QRCodeModal.tsx           # Branded QR generator with OAC logo PNG download
│   │   ├── ShareModal.tsx            # Social share modal (WhatsApp, X, Telegram, Snapchat)
│   │   ├── SnowDrift.tsx             # Accumulating winter snow caps on cards
│   │   ├── SocialLinks.tsx           # Quick-action official social icon bar
│   │   └── Toast.tsx                 # Floating toast notifications
│   ├── data/links.ts                 # Master registry (OFFICIAL_PROFILE, SOCIAL_LINKS, LINK_ITEMS, SUB_DIVISION_LINKS)
│   ├── types/index.ts                # TypeScript interfaces
│   ├── utils/assets.ts               # Subpath-safe asset helper
│   ├── App.tsx                       # Root layout, hash routing (#sub-divisions, #coming-soon)
│   ├── index.css                     # Design tokens & keyframes
│   └── main.tsx                      # React 18 entry point
├── AGENTS.md / CLAUDE.md / CHANGELOG.md / CODE_OF_CONDUCT.md / CONTRIBUTING.md / SECURITY.md
├── index.html                        # SEO, GEO, AEO (FAQPage), Open Graph & Twitter Card
└── package.json / tailwind.config.js / tsconfig.json / vite.config.ts
```

---

## 🔒 Security & License

- **Security**: 0 known vulnerabilities (`npm audit` clean). See [`SECURITY.md`](SECURITY.md).
- **License**: Source-Available Restricted License — see [`LICENSE`](LICENSE).

```
Copyright (c) 2020–2026 Odisha Anime Community & Crystal Studio Labs.
All rights reserved.
```
