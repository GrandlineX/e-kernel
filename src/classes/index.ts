import {
  CoreBridge as BaseBridge,
  CoreCache as BaseCache,
  CoreClient as BaseClient,
  CoreElement as BaseElement,
  CoreLoopService as BaseLoopService,
  CoreService as BaseService,
} from '@grandlinex/core';
import WindowManager from './WindowManager.js';
import BaseKernelModule from './BaseKernelModule.js';
import { GLXElectronAPI, ICoreFunctions, IWindowFunctions } from './preload.js';

export * from './BaseAction.js';

export {
  WindowManager,
  BaseLoopService,
  BaseKernelModule,
  BaseService,
  BaseElement,
  BaseCache,
  BaseClient,
  BaseBridge,
  GLXElectronAPI,
  ICoreFunctions,
  IWindowFunctions,
};
