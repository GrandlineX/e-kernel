/**
 * @name ElectronKernel Main Module
 * @author David Nagy
 */
import ElectronKernel from './ElectronKernel';
import ElectronKernelModule from './ElectronKernelModule';
import isDev from './utils/isDev';

export * from './utils/OSUtil';
export * from './classes/index';
export * from './lib/index';
export * from './action/index';
export * from '@grandlinex/core';
export { ElectronKernelModule, ElectronKernel, isDev };
export default ElectronKernel;
