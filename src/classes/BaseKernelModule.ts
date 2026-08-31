import {
  CoreKernelModule,
  type IDataBase,
  CoreClient as BaseClient,
} from '@grandlinex/core';

import type { IBaseCache, IBaseKernelModule, IKernel } from '../lib/index';

export default abstract class BaseKernelModule<
    T extends IDataBase<any, any> | null,
    P extends BaseClient | null,
    C extends IBaseCache | null,
  >
  extends CoreKernelModule<IKernel, T, P, C, null>
  implements IBaseKernelModule<T | null, P | null, C | null> {}

export { BaseClient };
