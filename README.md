<h1 align="center">
  Hookstate
</h1>

<p align="center">
  The most straightforward, extensible and incredibly fast state management that is based on React state hook.
</p>
<br/>

<p align="center">
  <a href="https://hookstate.js.org">Why?</a> •
  <a href="https://hookstate.js.org/docs/getting-started">Docs / Samples</a> •
  <a href="https://github.com/avkonst/hookstate/tree/master/docs/demos/todolist">Demo application</a> •
  <a href="https://hookstate.js.org/docs/extensions-overview">Extensions</a> •
  <a href="https://github.com/avkonst/hookstate/blob/master/core/CHANGELOG.md">Release notes</a>
</p>

<p align="center">
  <a href="./">
    <img src="https://badgen.net/badge/icon/typescript/green?icon=typescript&label">
  </a>
  <a href="https://www.npmjs.com/package/@hookstate/core">
      <img src="https://badgen.net/bundlephobia/minzip/@hookstate/core?label=size&color=green" />
  </a>
  <a href="https://www.npmjs.com/package/@hookstate/core">
    <img src="https://badgen.net/badge/dependencies/none/green" />
  </a>
  <a href="./LICENSE">
    <img src="https://badgen.net/github/license/avkonst/hookstate?color=green" />
  </a>
  <a href="https://github.com/avkonst/hookstate/actions/workflows/ci.yml">
    <img src="https://github.com/avkonst/hookstate/actions/workflows/ci.yml/badge.svg?branch=master" />
  </a>
  <a href="https://www.npmjs.com/package/@hookstate/core">
    <img src="https://img.shields.io/npm/v/@hookstate/core.svg?maxAge=300&label=version&colorB=007ec6" />
  </a>
</p>

## Preface

Hookstate is a modern alternative to Redux, Mobx, Recoil, etc. It is simple to learn, easy to use, extensible, very flexible and capable to address all state management needs of large scalable applications. It has got impressive performance and predictable behavior.

**Any questions? Just ask by raising a GitHub ticket.**

## Why Hookstate

[hookstate.js.org](https://hookstate.js.org)

## Migrating to version 4

[hookstate.js.org/docs/migrating-to-v4](https://hookstate.js.org/docs/migrating-to-v4)

## Documentation / Code samples / Demo applications

[hookstate.js.org/docs/getting-started](https://hookstate.js.org/docs/getting-started)

## Demo application

- Running: [https://hookstate.js.org/docs/getting-started](https://hookstate.js.org/docs/getting-started)
- Source code: [https://github.com/avkonst/hookstate/tree/master/docs/demos/todolist](https://github.com/avkonst/hookstate/tree/master/docs/demos/todolist)

## Development tools

[hookstate.js.org/docs/devtools](https://hookstate.js.org/docs/devtools)

## Plugins / Extensions

[hookstate.js.org/docs/extensions-overview](https://hookstate.js.org/docs/extensions-overview)

## API reference

[hookstate.js.org/docs/typedoc-hookstate-core](https://hookstate.js.org/docs/typedoc-hookstate-core)

## Hookstate developers workflow

This is the mono repository, which combines the Hookstate core package, extensions, docs and demo applications in one pnpm workspace.

It needs Node.js and the pnpm version that `package.json` names in `packageManager`. With Nix, `flake.nix` provides both: run `nix develop`, or `direnv allow` once to load them whenever you enter the directory.

From the repository root directory:

- `pnpm install` - install node_modules for all packages
- `pnpm test` - run the tests of the core package and the extensions (`pnpm test:watch` reruns them on changes)
- `pnpm typecheck` - type check the packages and their tests
- `pnpm build` - build the core package and the extensions
- `pnpm docs:start` - run the documentation site locally
- `pnpm docs:build` - build the documentation site, including the API reference generated from the core package
- `pnpm --filter @hookstate/todolist start` - run the demo application, after `pnpm build`

A change to a published package adds a changeset with `pnpm changeset`. CI publishes releases to npm; see [.changeset/README.md](.changeset/README.md).

Turn on the repository's git hooks once per clone with `git config core.hooksPath .githooks`. Its pre-push hook refuses commits with a Claude `Co-authored-by` trailer.
