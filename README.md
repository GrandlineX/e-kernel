# GrandLineX Electron Kernel

> The module system of GrandLineX for Electron desktop apps

[![npm](https://img.shields.io/npm/v/@grandlinex/e-kernel?logo=npm)](https://www.npmjs.com/package/@grandlinex/e-kernel)
[![GitHub](https://img.shields.io/badge/GitHub-e--kernel-181717?logo=github)](https://github.com/GrandlineX/e-kernel)
[![License](https://img.shields.io/npm/l/@grandlinex/e-kernel)](LICENSE)

**[Documentation](https://www.grandlinex.com/docs/packages/e-kernel/)** · [API reference](https://www.grandlinex.com/e-kernel/) · [Changelog](CHANGELOG.md) · [Migration](MIGRATION.md)

Part of [GrandLineX](https://www.grandlinex.com/), a modular TypeScript framework for servers and desktop apps.

> **Version 4 is an alpha version.** Install it with the tag `alpha`, without it npm installs
> the latest stable version. All GrandLineX packages need the same major and minor version.

## Install

```sh
npm install @grandlinex/e-kernel@alpha
npm install -D electron@44.0.0
```

## Usage

An action answers a call from a window:

```ts
import {
  BaseAction,
  BaseKernelModule,
  ElectronKernel,
  type XActionEvent,
} from '@grandlinex/e-kernel';

class HelloAction extends BaseAction {
  async handler({ args }: XActionEvent<{ name: string }>) {
    return `Hello ${args.name}`;
  }
}

class HelloModule extends BaseKernelModule<null, null, null> {
  async initModule() {
    this.addAction(new HelloAction('hello', this));
  }
}

const kernel = new ElectronKernel({
  appName: 'Hello',
  appCode: 'hello',
  appRoot: '/path/to/index.html',
});
kernel.addModule(new HelloModule('hello', kernel));
kernel.start();
```

Do not wait for `kernel.start()` at the top level of an ES module: Electron is only ready
once your main file has run. [Build a desktop app](https://www.grandlinex.com/docs/start/desktop/)
shows the complete app with its window and preload script.

## License

[BSD-3-Clause](LICENSE)
