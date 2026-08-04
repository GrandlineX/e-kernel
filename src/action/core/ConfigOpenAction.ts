import { openConfigFolder } from '../../utils/fsUtil.js';
import { IBaseKernelModule } from '../../lib/index.js';
import { BaseAction } from '../../classes/index.js';

export default class ConfigOpenAction extends BaseAction {
  constructor(module: IBaseKernelModule<any, any, any>) {
    super('open-config-folder', module);
    this.handler = this.handler.bind(this);
  }

  async handler() {
    return openConfigFolder(this.getKernel());
  }
}
