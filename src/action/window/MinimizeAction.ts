import { BaseAction } from '../../classes';
import type { IBaseKernelModule } from '../../lib';

export default class MinimizeAction extends BaseAction {
  constructor(moduel: IBaseKernelModule<any, any, any>) {
    super('window-minimize', moduel);
    this.handler = this.handler.bind(this);
  }

  async handler() {
    const window = this.getKernel().getMainWindow();
    window?.minimize();
  }
}
