---
"@hookstate/broadcasted": patch
---

Broadcasts a change of an object or array value. It was sent as the state's proxy, which a BroadcastChannel cannot copy, so the browser failed with "could not be cloned" and other tabs missed the change (#406).
