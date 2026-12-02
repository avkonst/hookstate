# @hookstate/core

## 4.2.0

### Minor Changes

- 30dc05b: `state.get({ noproxy: true })` is typed as the state's own type `S` instead of `Immutable<S>`, so the raw object it returns can be passed where `S` is expected without a cast (#413, #421). Other reads, `state.value` and `state.get()`, stay `Immutable<S>`.

## 4.1.0

### Minor Changes

- daceac8: Supports React 19: the React peer range now includes `^19.0.0`.
  
  `suspend(state)` no longer fails when a renderer waits for the suspended element to load, as React's streaming server rendering does: the element now renders nothing once the state's promise settles, instead of an undefined component.
  
  The package is built with a new toolchain (Rolldown and TypeScript 7). The bundles now target ES2018 instead of ES5; Hookstate already needed `Proxy`, so this drops no environment it ran in before. The exports and type declarations are unchanged.
