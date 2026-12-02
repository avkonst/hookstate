---
"@hookstate/localstored": patch
---

Works where `localStorage` is not defined, such as server rendering in Next.js: without an `engine` option, it falls back to storage that keeps nothing.
