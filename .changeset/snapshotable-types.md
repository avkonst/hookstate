---
"@hookstate/snapshotable": minor
---

`snapshotExtensions` accepts extensions with methods of their own, such as `extend(identifiable(key), logged())`, with TypeScript's `strictFunctionTypes`. `snapshot()` and `rollback()` can be called on a state whose value type is generic; they no longer take a type argument, and their result is typed from the state as before.
