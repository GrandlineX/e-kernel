import { BaseAction } from '../../classes';
import { type IBaseKernelModule, KernelWindowName } from '../../lib';

export default class CloseWindowAction extends BaseAction {
  constructor(moduel: IBaseKernelModule<any, any, any>) {
    super('window-close', moduel);
    this.handler = this.handler.bind(this);
  }

  async handler() {
    const wm = this.getKernel().getWindowManager();
    wm.close(KernelWindowName.MAIN);
  }
}
