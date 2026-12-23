import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { app, ipcMain } from 'electron';

async function run({ ElectronGlobals, ElectronKernel }) {
  const home = process.env.GLX_TEST_HOME;
  const kernel = new ElectronKernel({
    appName: 'ElectronTest',
    appCode: 'electron-test',
    pathOverride: home,
    envFilePath: home,
  });
  const store = kernel.getConfigStore();
  for (const file of [
    kernel.getAppRoot(),
    kernel.getPreloadRoot(),
    store.get(ElectronGlobals.GLX_IMG_ICON),
    store.get(ElectronGlobals.GLX_IMG_THUMP),
  ]) {
    assert.ok(existsSync(file), `${file} is missing`);
  }

  // Windows without a screen
  const windows = kernel.getWindowManager();
  const create = windows.create.bind(windows);
  windows.create = (key, build) =>
    create(key, (conf) =>
      build({
        ...conf,
        show: false,
        webPreferences: { ...conf.webPreferences, offscreen: true },
      }),
    );
  // The menu of the tray needs a screen, the kernel keeps an existing tray
  kernel.setTray({});
  const errors = [];
  app.on('web-contents-created', (_, contents) => {
    contents.on('preload-error', (event, file, error) => {
      errors.push(`${file}: ${error.message}`);
    });
  });
  ipcMain.handle('hello', (_, name) => `Hello ${name}`);

  // An app may do other things first, Electron is ready by then.
  await app.whenReady();
  await kernel.start();

  assert.deepEqual(errors, []);
  const page = kernel.getMainWindow().webContents;
  const js = (code) => page.executeJavaScript(code);
  assert.equal(await js(`window.glxApi.invoke('hello', 'Ada')`), 'Hello Ada');
  assert.equal(await js('typeof window.glxApi.windowFunctions.close'), 'function');
  assert.equal(await js('typeof window.glxApi.coreFunctions.alert'), 'function');
  assert.equal(await js('typeof window.require'), 'undefined');
}

export default function check(lib) {
  run(lib).then(
    () => {
      console.log('electron test ok');
      app.exit(0);
    },
    (error) => {
      console.error(error);
      app.exit(1);
    },
  );
}
