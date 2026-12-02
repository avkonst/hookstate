// Bundles one library package, run from its directory by its `build` script:
// src/index.ts becomes the CommonJS `main` and the ES module `module` that its
// package.json names. Peer dependencies stay imports; everything else,
// including `dependencies`, is bundled in, as the published 4.x packages are.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'rolldown';

const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
const peers = Object.keys(pkg.peerDependencies ?? {});

export default defineConfig({
    input: 'src/index.ts',
    external: id => peers.some(peer => id === peer || id.startsWith(`${peer}/`)),
    // Matches tsconfig.base.json. Hookstate needs Proxy, so ES2015 is the
    // floor anyway; ES2018 keeps optional chaining out of the output for
    // bundlers that cannot parse it, such as webpack 4.
    transform: { target: 'es2018' },
    output: [
        { file: pkg.main, format: 'cjs', exports: 'named', sourcemap: true },
        { file: pkg.module, format: 'esm', sourcemap: true },
    ],
});
