import { BaseAction, type XActionEvent } from '../../classes/index';
import type { IBaseKernelModule } from '../../lib/index';
import showNotification from '../../utils/showNotification';

export default class AlertAction extends BaseAction {
  constructor(module: IBaseKernelModule<any, any, any>) {
    super('alert', module);
    this.handler = this.handler.bind(this);
  }

  async handler({ args }: XActionEvent<{ title: string; body: string }>) {
    const { title, body } = args;
    showNotification(title, body);
    return null;
  }
}
