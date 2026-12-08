# 0001: Thin routes, one folder per feature, two themes that never meet

Date: 2026-12-08. Status: accepted.

## Context

The app serves three audiences with two visual worlds: a warm patient theme and a cool staff theme (see the design document). The design has 43 pages. One person builds and debugs it.

## Decision

- Files under `app/` only route. Each calls into a feature under `features/`.
- A feature is imported only through its `index.ts`, so removing or changing a feature touches one folder.
- Patient and staff components, features and styles cannot import each other.
- Both rules are ESLint `no-restricted-imports` patterns, not a plugin.

## Consequences

- Removing a page is deleting two folders; lint lists anything left over.
- Inside a feature, imports are relative.
- A third theme (for example the console's darker rail) would need its own rule.
