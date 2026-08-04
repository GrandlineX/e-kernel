/**
 * @name ElectronKernel Main Module
 * @author David Nagy
 */
import ElectronKernel from './ElectronKernel.js';
import ElectronKernelModule from './ElectronKernelModule.js';
import isDev from './utils/isDev.js';

export * from './utils/OSUtil.js';
export * from './classes/index.js';
export * from './lib/index.js';
export * from './action/index.js';
export * from '@grandlinex/core';
export { ElectronKernelModule, ElectronKernel, isDev };
export default ElectronKernel;
