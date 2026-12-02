---
"@hookstate/core": patch
---

A state holding an instance of a class, rather than a plain object, renders only the components that used the changed property. Reaching a property's state, `state.a`, marked the whole instance used, so any change rendered every component that reached into it (#371). Reading the instance itself, `state.get()`, still uses it entirely.
