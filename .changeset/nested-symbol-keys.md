---
"@hookstate/core": patch
---

`state.nested(key)` with a symbol key throws HOOKSTATE-112, and TypeScript rejects it, as it does a symbol-keyed property of a state. It returned a state of the symbol's description as a string key, which held nothing (#374). Symbol keys stay on the value: `state.get({ noproxy: true })[key]`.
