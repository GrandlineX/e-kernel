import { BaseAction } from '../../classes';
import type { IBaseKernelModule } from '../../lib';

export default class MaximizeAction extends BaseAction {
  constructor(moduel: IBaseKernelModule<any, any, any>) {
    super('window-maximize', moduel);
    this.handler = this.handler.bind(this);
  }

  async handler(): Promise<void> {
    const window = this.getKernel().getMainWindow();
    if (window) {
      if (window.isMaximized()) {
        window.unmaximize();
      } else {
        window.maximize();
      }
    }
  }
}
