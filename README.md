# afya-poa-web

The web app for Afya Poa, a multi-clinic telehealth platform for Kenya. Next.js with TypeScript.

**Status:** skeleton. The folder structure, the two theme token files and the import rules are in place. The only route is a placeholder at `/c/[clinic]` (P1, clinic entry).

## Where things are

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the layout and rules, and [docs/adr](docs/adr) for why.

## Commands

```
npm ci            # install
npm run dev       # development server
npm run lint      # includes the architecture rules
npm run build     # production build; also type-checks
```

## Rules for this repo

- Patient pages: server components, system fonts, no third-party scripts. The 100 KB first-load target was dropped on 4 Dec 2026 (the Next.js baseline is about 135 KB gzipped for an empty page).
- Staff pages: Barlow Condensed for numerals, self-hosted, never loaded from Google Fonts.
- Synthetic data only. No secrets in git: copy `.env.example` to `.env.local` (untracked).
- `main` always builds. Work on short branches and merge through a pull request so CI runs.
