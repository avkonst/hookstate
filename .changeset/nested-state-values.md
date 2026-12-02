---
"@hookstate/core": minor
---

Setting or merging a value that holds a value read from a state, such as `state.set({ ...state.value, x: 1 })` on a state with nested objects, throws HOOKSTATE-102 with the nested path. Before, the value was stored, and the next read of the state overflowed the call stack (#384). The properties of the new value are always checked; in development mode, so are the plain objects and arrays nested in it at any depth. To change one property, use `state.set(p => ({ ...p, x: 1 }))`, `merge`, or the nested state.
