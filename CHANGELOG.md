# Change log
All notable changes to this project will be documented in this file.

## [Unreleased]
### Changed
- The npm package no longer contains `MIGRATION.md`, it is in the repository

## [4.0.0-alpha.1] - Unreleased
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Added
- `npm run test-electron`: starts the build in a real Electron, as ES module and as CommonJS
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
- The README describes installation, use and settings, and links to the new documentation
### Fixed
- The preload script is part of the package again, so `window.glxApi` is available without a script of your own
- The kernel starts from an ES module, before it stopped with `__dirname is not defined`
- The start no longer hangs if Electron is ready before `kernel.start()` is called
### Removed
- Breaking: the export `@grandlinex/e-kernel/dev`, it never contained a file

## [3.0.0] - 2026-08-31
Not published on npm, part of version 4.
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Changed
- Breaking: update Electron from 38 to 44
- Breaking: update core from 1.2 to 3.0.0
- The package can be used as ES module and as CommonJS

## [1.2.0] - 2025-11-07
### Added
- `WindowManager.sendMessage`: sends a message to a window
### Changed
- Breaking: actions receive an `XActionEvent` instead of single arguments
- Breaking: `openNewWindow` returns a promise
### Removed
- Breaking: `getEKernel` in actions, use `getKernel`

## [1.0.2] - 2025-04-30
### Changed
- Update dependencies
### Fixed
- Reading a setting in the preload script called the action for writing

## [1.0.0 - 1.0.1] - 2024-08-04
### Changed
- Update dependencies

## [0.30.7]
### Fixed
- Fix the WindowManager`window:close` action not working properly
### Changed
- Update dependencies

## [0.30.6]

### Added
- Bind the core actions to the preload context
- Add basic window actions for the primary window
