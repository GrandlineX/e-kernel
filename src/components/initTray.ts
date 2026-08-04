import { Menu, Tray } from 'electron';
import createWindow from './createWindow.js';
import { ElectronGlobals, IKernel } from '../lib/index.js';

export default function initTray(kernel: IKernel) {
  if (kernel.getTray() !== null) {
    return;
  }
  const path = kernel.getConfigStore().get(ElectronGlobals.GLX_IMG_THUMP);

  const tray = new Tray(path as string);

  const rows: Electron.MenuItemConstructorOptions[] = [
    {
      label: 'Open',
      type: 'normal',
      click: () => {
        kernel.closeAllWindows();
        createWindow(kernel);
      },
    },
  ];
  if (kernel.getDevMode()) {
    rows.push({
      label: 'Dev Mode',
      type: 'normal',
      click: () => {
        kernel.getMainWindow()?.webContents.openDevTools();
      },
    });
  }

  rows.push({
    label: 'Exit',
    type: 'normal',
    click: () => {
      process.exit(0);
    },
  });

  const contextMenu = Menu.buildFromTemplate(rows);

  tray.setToolTip(kernel.getAppName());
  tray.setContextMenu(contextMenu);
  kernel.setTray(tray);
}
