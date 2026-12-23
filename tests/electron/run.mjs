// Starts the built package in a real Electron, once as ES module and once as
// CommonJS. Run `npm run build` first. On Linux no screen is needed.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import electron from 'electron';

const linux = process.platform === 'linux';

function start(file) {
  const home = mkdtempSync(path.join(tmpdir(), 'glx-electron-'));
  return new Promise((resolve) => {
    let output = '';
    const env = { ...process.env, GLX_TEST_HOME: home };
    if (linux) {
      delete env.DISPLAY;
      delete env.WAYLAND_DISPLAY;
    }
    const child = spawn(
      electron,
      [
        ...(linux ? ['--ozone-platform=headless', '--disable-gpu'] : []),
        `--user-data-dir=${path.join(home, 'electron')}`,
        path.join(import.meta.dirname, file),
      ],
      { env, timeout: 25_000 },
    );
    const collect = (chunk) => {
      output += chunk;
    };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.on('error', (error) => collect(error.stack));
    child.on('close', (code) => {
      rmSync(home, { recursive: true, force: true });
      const ok = code === 0 && output.includes('electron test ok');
      console.log(`${ok ? 'ok    ' : 'FAILED'} ${file}`);
      if (!ok) {
        console.log(`exit code ${code}\n${output}`);
      }
      resolve(ok);
    });
  });
}

const results = await Promise.all(['app.mjs', 'app.cjs'].map(start));
process.exitCode = results.every(Boolean) ? 0 : 1;
