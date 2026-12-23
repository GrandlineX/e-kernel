# Migration

## From 1.2 to 3.0

There is no version 2. `e-kernel` itself has no changed functions, but its two main
dependencies made large steps.

### core

`core` moves from 1.2 to 3.0.0, and `e-kernel` exports everything from it. Read both
sections of its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md). The most
important change for desktop apps is the new default data folder: it is now in the
working directory. Set `pathOverride` to the old place, otherwise the
app starts without the existing data.

Bundles need version 3.0.0 as well.

### Electron

Electron moves from 38 to 44. Read its
[breaking changes](https://www.electronjs.org/docs/latest/breaking-changes) and
rebuild native packages such as `better-sqlite3`.

### Imports

Imports below `dist/` do not work any more. Import everything from
`@grandlinex/e-kernel`.
