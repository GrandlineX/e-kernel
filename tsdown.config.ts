import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    platform: 'node',
    dts: true,
    fixedExtension: true,
    // __dirname in the ES module
    shims: true,
  },
  {
    // Loaded by the WindowManager. Electron needs CommonJS here.
    entry: ['src/classes/preload.ts'],
    format: ['cjs'],
    platform: 'node',
    dts: false,
    fixedExtension: true,
  },
]);
