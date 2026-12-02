---
"@hookstate/core": patch
---

`state.value` of an object or array is the same object across renders until the state changes. It was a new object on every render, so an effect with `state.value` in its dependency list ran on every render, and looped when the effect caused another render (#420).
