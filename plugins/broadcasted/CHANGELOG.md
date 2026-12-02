# @hookstate/broadcasted

## 4.0.2

### Patch Changes

- a8fbc13: Broadcasts a change of an object or array value. It was sent as the state's proxy, which a BroadcastChannel cannot copy, so the browser failed with "could not be cloned" and other tabs missed the change (#406).

## 4.0.1

### Patch Changes

- daceac8: The type declarations resolve on case-sensitive file systems: 4.0.0 shipped `Broadcasted.d.ts` for an import of `./broadcasted`.
