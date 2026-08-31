import type { IDataBase } from '@grandlinex/core';
import { BaseAction, type XActionEvent } from '../../classes/index';
import type { IBaseKernelModule } from '../../lib/index';

export default class ConfigSetAction extends BaseAction<IDataBase<any, any>> {
  constructor(module: IBaseKernelModule<any, any, any>) {
    super('config-get', module);
    this.handler = this.handler.bind(this);
  }

  async handler({ args }: XActionEvent<{ key: string }>) {
    return this.getModule().getDb().getConfig(args.key);
  }
}
