const lib = require('@grandlinex/e-kernel');

import('./check.mjs').then(({ default: check }) => check(lib));
