# afya-poa-web

The web app for Afya Poa, a multi-clinic telehealth platform for Kenya. Next.js with TypeScript.

**Status:** skeleton only. The Next.js app has not been scaffolded yet.

## Shape

Three route groups: `(patient)` for the patient path, `(staff)` for the doctor's desk and the clinic office, `(console)` for the platform console. Two visual themes that never mix: a warm patient theme and a cool staff theme.

## Rules for this repo

- Patient pages: server components, system fonts, no third-party scripts, and a first-load size target of about 100 KB on weak 3G. Measure it before building on it.
- Staff pages: Barlow Condensed for numerals, self-hosted, never loaded from Google Fonts.
- Synthetic data only. No secrets in git: copy `.env.example` to `.env.local` (untracked).
- `main` always builds. Work on short branches and merge through a pull request so CI runs.
