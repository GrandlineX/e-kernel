import { CoreKernelModule, IDataBase } from '@grandlinex/core';

import { IBaseCache, IBaseKernelModule, IKernel } from '../lib/index.js';
import { BaseClient } from './index.js';

export default abstract class BaseKernelModule<
    T extends IDataBase<any, any> | null,
    P extends BaseClient | null,
    C extends IBaseCache | null,
  >
  extends CoreKernelModule<IKernel, T, P, C, null>
  implements IBaseKernelModule<T | null, P | null, C | null> {}
