---
"@hookstate/core": patch
---

`State` keeps properties typed `any` as nested states. They were taken for functions and left off, so reading a property typed `any`, or any key of a `Record<string, any>`, failed to type check (#394).
