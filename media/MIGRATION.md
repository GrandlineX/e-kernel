# Migration

## From 3.0 to 4.0

Version 3.0 was not published on npm. If you come from 1.2, read the section below
as well.

- `@grandlinex/e-kernel/dev` no longer exists. It never contained a file.
- The preload script is now `dist/preload.cjs`. This only matters if you pointed to
  the file yourself. A script of your own in `GLX_PRELOAD_JS` still has priority.
- Without a script of your own, every page in a window can call `window.glxApi`, and
  with it all actions. If a window shows pages from the internet, set
  `GLX_PRELOAD_JS` to a script that exposes only what the page needs.

In an ES module, do not wait for `kernel.start()` at the top level. Electron is only
ready once your main file has run completely, so the app would wait forever:

```ts
// Hangs
await kernel.start();

// Works
kernel.start();
```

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
