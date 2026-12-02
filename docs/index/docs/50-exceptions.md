---
id: exceptions
title: Exceptions catalog
sidebar_label: Exceptions catalog
---

import { PreviewSample } from '../src/PreviewSample'

## HOOKSTATE-100

Happens when 
- a Hookstate State object is used in a dependency list AND
- Hookstate is configured (via a configure function) to intercept and assert on standard Reach hooks with dependency lists only in development mode (by default, it is configured to automatically intercept always and so, this exception should not happen in the default configuration)

```tsx
const state1 = useHookstate(...)
useEffect(() => {...}, [state1]) // <== Error in development mode!
```

To fix it, use the Hookstate provided hook functions instead:

```tsx
const state1 = useHookstate(...)
useHookstateEffect(() => {...}, [state1]) // <== OK
```

## HOOKSTATE-101

Happens when new state is created with an initial value, which is a value of another state.

```tsx
const state1 = useHookstate(...)
const state2 = useHookstate(state1.value) // <== Error!
```

If you would like to create a state from a clone of a state, you may do something along this line:

```tsx
const state1 = useHookstate(...)
const state2 = useHookstate(
    // simplest way to clone an object
    JSON.parse(JSON.stringify(state1.value)))
```

## HOOKSTATE-102

Happens when state is set or merged to a new value which is, or holds, a value of a state: the object that `get()` and `value` return, from this state or another one, or a State itself. Stored in a state, such a value would read the state through itself, and reading the state would overflow the call stack.

```tsx
const state1 = useHookstate(...)
const state2 = useHookstate(...)
state2.set(state1.value) // <== Error!
state2.set({ prop: state1.prop.value }) // <== Error!
state2.merge({ prop: state1.prop.value }) // <== Error!
```

A common way to run into it is to spread the current value to change one property:

```tsx
const state = useHookstate({ inner: { n: 1 }, x: 0 })
state.set({ ...state.value, x: 1 }) // <== Error! state.value.inner is a value of the state
state.set(p => ({ ...p, x: 1 })) // <== OK, the updater receives the plain value
state.merge({ x: 1 }) // <== OK
state.x.set(1) // <== OK
```

The properties of the new value are always checked. In [development mode](typedoc-hookstate-core#isdevelopmentmode), so are the plain objects and arrays nested in it at any depth.

If you would like to set state value from a clone of a state, you may do something along this line:

```tsx
const state1 = useHookstate(...)
const state2 = useHookstate(...)
state2.set(
    // simplest way to clone an object
    JSON.parse(JSON.stringify(state1.value)))
```

## HOOKSTATE-103

Happens when state is read (used) when its underlying promise has not been resolved or rejected yet.

```tsx
const state = useHookstate(new Promise(...))
state.value // <== Error!
state.keys // <== Error!
state.map(...) // <== Error!
state.promised // <== OK
state.promise.then(...) // <== OK
```

More information about [asynchronous states](./asynchronous-state).

## HOOKSTATE-104

Happens when state is written (set or merged) when its underlying promise has not been resolved or rejected yet.

```tsx
const state = useHookstate(new Promise(...))
state.set(...) // <== Error!
state.merge(...) // <== Error!
```

More information about [asynchronous states](./asynchronous-state).

## HOOKSTATE-105

Happens when nested state is set to a promise. Nested state does not support asynchronous state separately from a root state.

```tsx
const state = useHookstate({ prop: ... })
state.prop.set(new Promise(...)) // <== Error!
```

More information about [asynchronous states](./asynchronous-state).

## HOOKSTATE-106

Deprecated in Hookstate 4.0.2. Now, setting state after unmount no longer throws an exception, which matches the behavior of React 18. 

In prior versions of Hookstate, this exception happens when state is set after destroy. Typically it may happen when a component is unmounted but leaves asynchronous operations running, which trigger state updates when awaited finally.

```tsx
const state = hookstate(...)
destroy(state)
state.set(...) // <== Error!
```

```tsx
const state = useHookstate(...)
React.useEffect(() => {
    setTimeout(() => {
        state.set(...)
    }, 5000)
    // <== Error is not cancelling the timeout when a component is unmounted!
})
```

## HOOKSTATE-107

Happens when state property is read when underlying state value is a primitive value.

```tsx
const state = useHookstate(1)
state.prop // <== Error!

const state = useHookstate({ child: 1 })
state.child.prop // <== Error!
```

## HOOKSTATE-108

Happens when state is serialized to JSON.

```tsx
const state = useHookstate(...)
JSON.stringify(state) // <== Error!
```

You likely intended to serialize state value instead:

```tsx
const state = useHookstate(...)
JSON.stringify(state.value)
```

## HOOKSTATE-109

Happens when state methods instance is serialized to JSON.

```tsx
const state = useHookstate(...)
JSON.stringify(state) // <== Error!
```

You likely intended to serialize state value instead:

```tsx
const state = useHookstate(...)
JSON.stringify(state.value)
```

## HOOKSTATE-110

Happens when a state property of type function is being used and a parent object class is just Object.

```tsx
const state = useHookstate({ callback: () => {} })
state.callback // <== Error!
```

If you would like to call a property of an object you should do the following instead:

```tsx
const state = useHookstate({ callback: () => {} })
state.get({ noproxy: true }).callback() // <== OK
```

Please, note that this error happens only when a value has Object class name.
Hookstate handles correctly the cases when you call methods of instances of other classes, for example Date class.

## HOOKSTATE-111

Deprecated in Hookstate 4.0.2. Earlier versions raised it when a component was passed a different state on rerender, for example after hot module replacement created a global state again. Now, the component switches to the new state ([see more](global-state#global-state-and-hot-module-replacement)).

## HOOKSTATE-112

Happens when [nested](typedoc-hookstate-core#nested) is called with a symbol key. A state's nested states are its value's string and number keys. Symbol keys are not nested states: they stay on the value, where extensions keep hidden data, and are read from the value:

```tsx
const id = Symbol('id')
const state = hookstate({ [id]: 'hidden', a: 'a' })

state.nested(id) // <== HOOKSTATE-112
state.get({ noproxy: true })[id] // <== OK
```

## HOOKSTATE-120

Deprecated in Hookstate 4.

For Hookstate 3, it happens when a plugin attempts to get its own instance from a state, where the plugin has not been attached before.

Using the Initial plugin as an example:

```tsx
const state = useHookstate(...)
Initial(state) // <== Error!
```

Correct way:

```tsx
const state = useHookstate(...)
state.attach(Initial)
Initial(state)
```

## HOOKSTATE-201

Happens when state property is set via direct assignment.

```tsx
const state = useHookstate(...)
state.prop = 'some value' // <== Error!
```

Correct way:

```tsx
const state = useHookstate(...)
state.prop.set('some value')
```

## HOOKSTATE-202

Happens when state value property is set via direct assignment.

```tsx
const state = useHookstate(...)
state.value.prop = 'some value' // <== Error!
```

Correct way:

```tsx
const state = useHookstate(...)
state.prop.set('some value')
```

## HOOKSTATE-203

Setting prototype for a state is not supported.

```tsx
const state = useHookstate(...)
Object.setPrototypeOf(state, ...) // <== Error!
```

## HOOKSTATE-204

Setting prototype for a state value is not supported.

```tsx
const state = useHookstate(...)
Object.setPrototypeOf(state.value, ...) // <== Error!
```

## HOOKSTATE-205

Preventing extensions for a state is not supported.

```tsx
const state = useHookstate(...)
Object.preventExtensions(state) // <== Error!
```

## HOOKSTATE-206


Preventing extensions for a state value is not supported.

```tsx
const state = useHookstate(...)
Object.preventExtensions(state.value) // <== Error!
```

## HOOKSTATE-207

Defining new property directly on a state is not supported.

```tsx
const state = useHookstate(...)
Object.defineProperty(state, 'prop', ...) // <== Error!
```

You likely intended the following instead:

```tsx
const state = useHookstate(...)
state.prop.set(...)
```

## HOOKSTATE-208

Defining new property directly on a state value is not supported.

```tsx
const state = useHookstate(...)
Object.defineProperty(state.value, 'prop', ...) // <== Error!
```

You likely intended the following instead:

```tsx
const state = useHookstate(...)
state.prop.set(...)
```

## HOOKSTATE-209

Delete operator is not supported for a state object.

```tsx
const state = useHookstate(...)
delete state.prop // <== Error!
```

You likely intended the following instead:

```tsx
import { none, useHookstate } from '@hookstate/core'
const state = useHookstate(...)
state.prop.set(none)
```

## HOOKSTATE-210

Delete operator is not supported for a state value object.

```tsx
const state = useHookstate(...)
delete state[self.value].prop // <== Error!
```

You likely intended the following instead:

```tsx
import { none, useHookstate } from '@hookstate/core'
const state = useHookstate(...)
state.prop.set(none)
```

## HOOKSTATE-211

New operator is not supported for a state object.

```tsx
const state = useHookstate(...)
new state.prop // <== Error!
```

## HOOKSTATE-212

New operator is not supported for a state value object.

```tsx
const state = useHookstate(...)
new state.value.prop // <== Error!
```

## HOOKSTATE-213

State object is not callable.

```tsx
const state = useHookstate(...)
state() // <== Error!
state.prop() // <== Error!
```

## HOOKSTATE-214

State value object is not callable.

```tsx
const state = useHookstate(...)
state.value() // <== Error!
state.value.prop() // <== Error!
```
