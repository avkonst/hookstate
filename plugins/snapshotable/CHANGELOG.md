# @hookstate/snapshotable

## 4.1.0

### Minor Changes

- 30906a8: `snapshotExtensions` accepts extensions with methods of their own, such as `extend(identifiable(key), logged())`, with TypeScript's `strictFunctionTypes`. `snapshot()` and `rollback()` can be called on a state whose value type is generic; they no longer take a type argument, and their result is typed from the state as before.

## 4.0.1

### Patch Changes

- Rebuilt with the new toolchain: the bundles target ES2018 instead of ES5, and the package no longer contains stray declaration files from earlier builds.
