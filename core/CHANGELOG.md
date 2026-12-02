# @hookstate/core

## 4.3.2

### Patch Changes

- f503d34: A state holding an instance of a class, rather than a plain object, renders only the components that used the changed property. Reaching a property's state, `state.a`, marked the whole instance used, so any change rendered every component that reached into it (#371). Reading the instance itself, `state.get()`, still uses it entirely.
- 30906a8: The callbacks of `Extension` are declared as methods, so an extension with methods of its own can be passed where any extension is accepted (`ExtensionFactory<S, I, StateExtensionUnknown>`), also with TypeScript's `strictFunctionTypes`.
- df90c30: `state.nested(key)` with a symbol key throws HOOKSTATE-112, and TypeScript rejects it, as it does a symbol-keyed property of a state. It returned a state of the symbol's description as a string key, which held nothing (#374). Symbol keys stay on the value: `state.get({ noproxy: true })[key]`.

## 4.3.1

### Patch Changes

- 77bbd32: `state.value` of an object or array is the same object across renders until the state changes. It was a new object on every render, so an effect with `state.value` in its dependency list ran on every render, and looped when the effect caused another render (#420).

## 4.3.0

### Minor Changes

- 4604132: Setting or merging a value that holds a value read from a state, such as `state.set({ ...state.value, x: 1 })` on a state with nested objects, throws HOOKSTATE-102 with the nested path. Before, the value was stored, and the next read of the state overflowed the call stack (#384). The properties of the new value are always checked; in development mode, so are the plain objects and arrays nested in it at any depth. To change one property, use `state.set(p => ({ ...p, x: 1 }))`, `merge`, or the nested state.

### Patch Changes

- 24ecfc8: `State` keeps properties typed `any` as nested states. They were taken for functions and left off, so reading a property typed `any`, or any key of a `Record<string, any>`, failed to type check (#394).

## 4.2.1

### Patch Changes

- dac75f2: A component that switches the state it passes to `useHookstate`, from one global state or parent state to another, no longer leaves a subscription behind on every render. The previous state's subscription ends at the switch, and the last one when the component unmounts. Before, each leftover subscription rerendered the component when that old state changed, and kept its objects in memory (#424).

## 4.2.0

### Minor Changes

- 30dc05b: `state.get({ noproxy: true })` is typed as the state's own type `S` instead of `Immutable<S>`, so the raw object it returns can be passed where `S` is expected without a cast (#413, #421). Other reads, `state.value` and `state.get()`, stay `Immutable<S>`.

## 4.1.0

### Minor Changes

- daceac8: Supports React 19: the React peer range now includes `^19.0.0`.
  
  `suspend(state)` no longer fails when a renderer waits for the suspended element to load, as React's streaming server rendering does: the element now renders nothing once the state's promise settles, instead of an undefined component.
  
  The package is built with a new toolchain (Rolldown and TypeScript 7). The bundles now target ES2018 instead of ES5; Hookstate already needed `Proxy`, so this drops no environment it ran in before. The exports and type declarations are unchanged.
