---
"@hookstate/core": patch
---

A component that switches the state it passes to `useHookstate`, from one global state or parent state to another, no longer leaves a subscription behind on every render. The previous state's subscription ends at the switch, and the last one when the component unmounts. Before, each leftover subscription rerendered the component when that old state changed, and kept its objects in memory (#424).
