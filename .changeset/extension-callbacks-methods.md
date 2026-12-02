---
"@hookstate/core": patch
---

The callbacks of `Extension` are declared as methods, so an extension with methods of its own can be passed where any extension is accepted (`ExtensionFactory<S, I, StateExtensionUnknown>`), also with TypeScript's `strictFunctionTypes`.
