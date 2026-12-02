---
"@hookstate/core": minor
---

`state.get({ noproxy: true })` is typed as the state's own type `S` instead of `Immutable<S>`, so the raw object it returns can be passed where `S` is expected without a cast (#413, #421). Other reads, `state.value` and `state.get()`, stay `Immutable<S>`.
