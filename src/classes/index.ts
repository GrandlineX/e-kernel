import {
  CoreBridge as BaseBridge,
  CoreCache as BaseCache,
  CoreElement as BaseElement,
  CoreLoopService as BaseLoopService,
  CoreService as BaseService,
} from '@grandlinex/core';
import WindowManager from './WindowManager';
import BaseKernelModule, { BaseClient } from './BaseKernelModule';
import type {
  GLXElectronAPI,
  ICoreFunctions,
  IWindowFunctions,
} from './preload';

export * from './BaseAction';

export {
  WindowManager,
  BaseLoopService,
  BaseKernelModule,
  BaseService,
  BaseElement,
  BaseCache,
  BaseClient,
  BaseBridge,
};
export type { GLXElectronAPI, ICoreFunctions, IWindowFunctions };
