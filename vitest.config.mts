import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const source = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
    resolve: {
        // Tests import the @hookstate packages from source, so they run
        // without a build, as tsconfig.json type checks them.
        alias: [
            { find: /^@hookstate\/core$/, replacement: source('./core/src/index.ts') },
            { find: /^@hookstate\/([a-z]+)$/, replacement: source('./plugins/$1/src/index.ts') },
        ],
        // One React for core, the tests and the renderer.
        dedupe: ['react', 'react-dom'],
    },
    test: {
        environment: 'jsdom',
        globals: true,
        include: ['core/src/__tests__/*.tsx', 'plugins/*/src/**/*.test.ts'],
        coverage: {
            include: ['core/src', 'plugins/*/src'],
        },
    },
});
