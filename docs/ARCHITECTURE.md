# Architecture rules

Next.js with the App Router. Route files are thin; the logic lives in features.

## Layout

```
app/                routes only
  (public)/         no sign-in: prescription check, opt-out link, review landing, closed-clinic pages
  (patient)/        patient theme; c/[clinic]/... holds P1 to P14
  (staff)/          staff theme; doctor/... (D1 to D9) and clinic/... (A1 to A10)
  (console)/        console/... (C1 to C9); served on its own hostname later
features/           one folder per feature; all the logic
  patient/ staff/ console/
    <feature>/      index.ts is the only file other code may import
components/         patient/, staff/ and shared/ (non-visual)
lib/                api (generated client), auth, clinic, copy, env, log
content/            the copy deck as data: en/ and sw/, keyed
styles/             patient.css and staff.css: the two themes' tokens
e2e/                browser tests
docs/adr/           one short record per technical choice
```

## Rules (enforced by `npm run lint`, see `eslint.config.mjs`)

1. A feature is imported only through its `index.ts`: `@/features/patient/payment`, never a file inside it. Inside a feature, use relative imports.
2. The two themes never meet. Patient code cannot import staff code (components, features, styles) and the reverse.

## Rules kept by habit (not yet enforced)

3. Route files stay a few lines long and call into a feature.
4. Patient pages are server components. A client component needs a stated reason.
5. No user-facing text typed into a component: every string is a copy key in `content/`.
6. Files that read data or secrets import `server-only`.
7. The generated API client in `lib/api` is never edited; change the server's spec instead.

## Adding a page

A route folder under the right group, a feature folder with an `index.ts`, copy keys in `content/`, a navigation entry and a browser test. Removing a page is deleting the route folder and the feature folder; lint and the type checker list anything left over.
