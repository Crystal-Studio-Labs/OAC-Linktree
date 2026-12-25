# Contributing to OAC × CSL Link Hub

Thank you for contributing to the **Odisha Anime Community (OAC) × Crystal Studio Labs (CSL)** Official Link Hub!

---

## Scope of Contributions

### What You May Contribute
1. **Updating Links & Social Channels**: Edit `LINK_ITEMS`, `SUB_DIVISION_LINKS`, or `SOCIAL_LINKS` in [`src/data/links.ts`](src/data/links.ts).
2. **Adding Organized Image Assets**:
   - Brand & OG banners → `public/images/brand/`
   - Regional chapter emblems (`1024×1024`) → `public/images/chapters/`
   - Event banners & backdrops → `public/images/events/`
3. **Seasonal Updates**: Updating `EventCountdown.tsx` schedule entries and documentation when events conclude or new seasons begin.

### Conventions
- Keep `oac/Links/` and `OAC-Linktree/` synchronized (`oac/Links/` is the primary source of truth).
- Keep `SUB_DIVISION_LINKS` sorted in ascending alphabetical order by chapter title.
- Do not introduce `javascript:`, `data:`, or unvalidated URI schemes.

---

## Local Development Workflow

```bash
git clone https://github.com/Crystal-Studio-Labs/OAC-Linktree.git
cd OAC-Linktree
npm ci
npm run dev
npm run build
```

---

## `LinkItem` Schema

```typescript
export interface LinkItem {
  id: string;               // Unique kebab-case slug
  title: string;            // Card heading
  subtitle?: string;        // Short 1–2 sentence description
  url: string;              // https://, http://, mailto:, or internal #route
  isFeatured?: boolean;     // true = 16:9 hero banner | false = compact row card
  badge?: string;           // Pill badge label
  badgeColor?: 'red' | 'gold' | 'emerald' | 'purple' | 'blue';
  thumbnailUrl?: string;    // e.g. '/images/chapters/oac-puri.jpg'
  highlightGlow?: boolean;  // Pulsing crimson/gold aura
  actionText?: string;      // Button label
  iconName?: string;        // Lucide icon fallback name
}
```

## Pull Request Checklist
1. Use conventional commit messages (`feat(...)`, `fix(...)`, `chore(...)`, `docs(...)`).
2. Confirm `npm run build` exits cleanly with zero TypeScript or Vite errors.
3. Confirm `docs/assets/` does not retain obsolete hashed bundles.
4. Ensure contributions follow the **Source-Available Restricted License** ([`LICENSE`](LICENSE)).
